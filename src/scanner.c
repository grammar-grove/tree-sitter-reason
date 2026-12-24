#include <string.h>
#include <tree_sitter/parser.h>
#include <wctype.h>

enum TokenType {
    NEWLINE,
    COMMENT,
    NEWLINE_AND_COMMENT,
    QUOTE,
    JS_STRING_CLOSE,
    JS_STRING_OPEN,
    TEMPLATE_CHARS,
    L_PAREN,
    R_PAREN,
    QUOTED_STRING_OPEN,
    QUOTED_STRING_CONTENT,
    QUOTED_STRING_CLOSE,
};

#define MAX_QUOTE_ID 16

typedef struct ScannerState {
    int parens_nesting;
    bool in_quotes;
    bool in_backticks;
    bool eof_reported;
    bool in_quoted;
    uint8_t quote_id_length;
    char quote_id[MAX_QUOTE_ID];
} ScannerState;

void *tree_sitter_reason_external_scanner_create() {
    void *state = malloc(sizeof(ScannerState));
    memset(state, 0, sizeof(ScannerState));
    return state;
}

void tree_sitter_reason_external_scanner_destroy(void *state) {
    free(state);
}

void tree_sitter_reason_external_scanner_reset(void *state) {
    memset(state, 0, sizeof(ScannerState));
}

unsigned tree_sitter_reason_external_scanner_serialize(void *state, char *buffer) {
    memcpy(buffer, state, sizeof(ScannerState));
    return sizeof(ScannerState);
}

void tree_sitter_reason_external_scanner_deserialize(void *state, const char *buffer,
                                                     unsigned n_bytes) {
    // ~keep Zero bytes means a fresh state, not "keep the previous one".
    memset(state, 0, sizeof(ScannerState));
    if (n_bytes > 0)
        memcpy(state, buffer, n_bytes);
}

static void advance(TSLexer *lexer) {
    lexer->advance(lexer, false);
}

static void scan_whitespace(TSLexer *lexer, bool skip) {
    while (iswspace(lexer->lookahead) && !lexer->eof(lexer)) {
        lexer->advance(lexer, skip);
    }
}

static void scan_multiline_comment(TSLexer *lexer) {
    int level = 1;
    advance(lexer);
    while (level > 0 && !lexer->eof(lexer)) {
        switch (lexer->lookahead) {
        case '/':
            advance(lexer);
            if (lexer->lookahead == '*')
                ++level;
            else
                continue;

            break;

        case '*':
            advance(lexer);
            if (lexer->lookahead == '/')
                --level;
            else
                continue;

            break;
        }

        advance(lexer);
    }
}

static bool scan_comment(TSLexer *lexer) {
    if (lexer->lookahead != '/')
        return false;

    advance(lexer);
    switch (lexer->lookahead) {
    case '/':
        // Single-line comment
        do {
            advance(lexer);
        } while (lexer->lookahead != '\n' && !lexer->eof(lexer));
        return true;

    case '*':
        // Multi-line comment
        scan_multiline_comment(lexer);
        return true;

    default:
        // Division, etc
        return false;
    }
}

// ~keep `slash` reports a consumed `/` that opened no comment: a division.
static bool scan_whitespace_and_comments(TSLexer *lexer, bool *slash) {
    bool has_comments = false;
    while (!lexer->eof(lexer)) {
        // Once a comment is found, the subsequent whitespace should not be marked
        // as skipped to keep the correct range of the comment node if it will be
        // marked so.
        bool skip_whitespace = !has_comments;
        scan_whitespace(lexer, skip_whitespace);
        if (lexer->lookahead != '/')
            break;
        if (!scan_comment(lexer)) {
            *slash = true;
            break;
        }
        has_comments = true;
    }

    return has_comments;
}

static bool is_identifier_start(char c) {
    return c == '_' || (c >= 'a' && c <= 'z');
}

// ~keep Consumes the rest of a delimiter after its first character: `j|`, `js|`
// or `json|` when opening, the same names followed by `}` when closing. On a mismatch the matched
// characters stay consumed, which is fine inside a string and is rewound by
// tree-sitter when the scan fails.
static bool scan_js_delimiter_tail(TSLexer *lexer, int32_t last) {
    if (lexer->lookahead != 'j')
        return false;
    advance(lexer);
    if (lexer->lookahead == 's') {
        advance(lexer);
        if (lexer->lookahead == 'o') {
            advance(lexer);
            if (lexer->lookahead != 'n')
                return false;
            advance(lexer);
        }
    }
    if (lexer->lookahead != last)
        return false;
    advance(lexer);
    return true;
}

static bool scan_template_chars(ScannerState *state, TSLexer *lexer) {
    lexer->result_symbol = TEMPLATE_CHARS;
    for (bool has_content = false;; has_content = true) {
        lexer->mark_end(lexer);
        switch (lexer->lookahead) {
        case '|':
            advance(lexer);
            if (!scan_js_delimiter_tail(lexer, '}'))
                break;
            if (!has_content) {
                lexer->mark_end(lexer);
                lexer->result_symbol = JS_STRING_CLOSE;
                state->in_backticks = false;
            }
            return true;
        case '\0':
            return false;
        case '$':
            advance(lexer);
            if (lexer->lookahead == '{' || is_identifier_start(lexer->lookahead))
                return has_content;
            break;
        case '\\':
            return has_content;
        default:
            advance(lexer);
        }
    }
}

static bool is_quote_id_char(int32_t c) {
    return c == '_' || (c >= 'a' && c <= 'z');
}

// ~keep `{id|…|id}` strings, and `{%ext id|…|id}` quoted extensions. `j`, `js`
// and `json` are the BuckleScript strings, which have their own tokens because
// they interpolate.
static bool scan_quoted_open(ScannerState *state, TSLexer *lexer, const bool *valid_symbols) {
    char id[MAX_QUOTE_ID];
    uint8_t length = 0;
    advance(lexer);
    if (lexer->lookahead == '%') {
        while (lexer->lookahead == '%')
            advance(lexer);
        while (is_quote_id_char(lexer->lookahead) || iswalnum(lexer->lookahead) || lexer->lookahead == '.')
            advance(lexer);
        while (lexer->lookahead == ' ' || lexer->lookahead == '\t')
            advance(lexer);
    }
    while (is_quote_id_char(lexer->lookahead) && length < MAX_QUOTE_ID) {
        id[length++] = (char)lexer->lookahead;
        advance(lexer);
    }
    if (lexer->lookahead != '|')
        return false;
    advance(lexer);
    bool is_js = (length == 1 && memcmp(id, "j", 1) == 0) || (length == 2 && memcmp(id, "js", 2) == 0) ||
                 (length == 4 && memcmp(id, "json", 4) == 0);
    lexer->mark_end(lexer);
    if (is_js && valid_symbols[JS_STRING_OPEN]) {
        state->in_backticks = true;
        lexer->result_symbol = JS_STRING_OPEN;
        return true;
    }
    if (!valid_symbols[QUOTED_STRING_OPEN])
        return false;
    state->in_quoted = true;
    state->quote_id_length = length;
    memcpy(state->quote_id, id, length);
    lexer->result_symbol = QUOTED_STRING_OPEN;
    return true;
}

static bool scan_quoted_body(ScannerState *state, TSLexer *lexer) {
    lexer->result_symbol = QUOTED_STRING_CONTENT;
    for (bool has_content = false;; has_content = true) {
        lexer->mark_end(lexer);
        if (lexer->eof(lexer))
            return false;
        if (lexer->lookahead != '|') {
            advance(lexer);
            continue;
        }
        advance(lexer);
        uint8_t matched = 0;
        while (matched < state->quote_id_length && lexer->lookahead == state->quote_id[matched]) {
            advance(lexer);
            ++matched;
        }
        if (matched == state->quote_id_length && lexer->lookahead == '}') {
            if (!has_content) {
                advance(lexer);
                lexer->mark_end(lexer);
                lexer->result_symbol = QUOTED_STRING_CLOSE;
                state->in_quoted = false;
            }
            return true;
        }
    }
}

// ~keep Consumes `word` and reports whether it ends there.
static bool scan_word(TSLexer *lexer, const char *word) {
    for (; *word; ++word) {
        if (lexer->lookahead != *word)
            return false;
        advance(lexer);
    }
    return !iswalnum(lexer->lookahead) && lexer->lookahead != '_' && lexer->lookahead != '\'';
}

// ~keep Reason ends statements with `;`, so a line that starts with something that can only follow an
// expression continues it.
static bool newline_continues_statement(TSLexer *lexer) {
    switch (lexer->lookahead) {
    // ~keep Variant cases, ternaries, block closings and infix operators.
    case '|':
    case '?':
    case ':':
    case '}':
    case '=':
    case '*':
    case '&':
    case '@':
    case '^':
    case '>':
    case ')':
    case ']':
    case ',':
        return true;
    case '+':
        advance(lexer);
        // ~keep `+1` starts a statement; `++`, `+.` and `+ x` continue one.
        return lexer->lookahead == '+' || lexer->lookahead == '.' || iswspace(lexer->lookahead);
    case '-':
        advance(lexer);
        // ~keep `-1` and `-x` start a statement; `->` and `- x` continue one.
        if (lexer->lookahead == '.') {
            advance(lexer);
        }
        return lexer->lookahead == '>' || iswspace(lexer->lookahead);
    case '<':
        advance(lexer);
        // ~keep `<div>` and `<>` start a JSX element.
        return iswspace(lexer->lookahead) || lexer->lookahead == '=' || lexer->lookahead == '*' ||
               lexer->lookahead == '$' || lexer->lookahead == '|' || lexer->lookahead == '+';
    case '!':
        advance(lexer);
        return lexer->lookahead == '=';
    case '.':
        advance(lexer);
        // ~keep `...spread` starts an element.
        return lexer->lookahead != '.';
    case 'a':
        // ~keep `and` continues a recursive definition.
        return scan_word(lexer, "and");
    case 'e':
        return scan_word(lexer, "else");
    default:
        return false;
    }
}

// ~keep EOF supplies one final statement-delimiting newline. Physical newlines
// can instead be formatting inside a statement. NEWLINE_AND_COMMENT preserves
// both statement-boundary semantics and comment highlighting when they
// coincide.
static bool scan_newline(ScannerState *state, TSLexer *lexer, const bool *valid_symbols) {
    if (lexer->eof(lexer) && !state->eof_reported) {
        lexer->result_symbol = NEWLINE;
        state->eof_reported = true;
        return true;
    }
    if (lexer->lookahead != '\n')
        return false;
    lexer->result_symbol = NEWLINE;
    lexer->advance(lexer, true);
    lexer->mark_end(lexer);
    bool slash = false;
    bool has_comment = scan_whitespace_and_comments(lexer, &slash);
    if (has_comment && valid_symbols[NEWLINE_AND_COMMENT]) {
        lexer->result_symbol = NEWLINE_AND_COMMENT;
        lexer->mark_end(lexer);
    }
    if (!slash && !newline_continues_statement(lexer))
        return true;
    if (has_comment && valid_symbols[COMMENT]) {
        lexer->result_symbol = COMMENT;
        return true;
    }
    return false;
}

static bool scan_delimiter(ScannerState *state, TSLexer *lexer, const bool *valid_symbols) {
    if (valid_symbols[QUOTE] && lexer->lookahead == '"') {
        state->in_quotes = !state->in_quotes;
        lexer->result_symbol = QUOTE;
    } else if (valid_symbols[L_PAREN] && lexer->lookahead == '(') {
        ++state->parens_nesting;
        lexer->result_symbol = L_PAREN;
    } else if (valid_symbols[R_PAREN] && lexer->lookahead == ')') {
        --state->parens_nesting;
        lexer->result_symbol = R_PAREN;
    } else {
        return false;
    }
    lexer->advance(lexer, false);
    lexer->mark_end(lexer);
    return true;
}

bool tree_sitter_reason_external_scanner_scan(void *payload, TSLexer *lexer,
                                              const bool *valid_symbols) {
    ScannerState *state = (ScannerState *)payload;
    const bool in_string = state->in_quotes || state->in_backticks;
    if (valid_symbols[TEMPLATE_CHARS])
        return scan_template_chars(state, lexer);
    if (state->in_quoted && (valid_symbols[QUOTED_STRING_CONTENT] || valid_symbols[QUOTED_STRING_CLOSE]))
        return scan_quoted_body(state, lexer);
    if (valid_symbols[NEWLINE] && scan_newline(state, lexer, valid_symbols))
        return true;
    if (!in_string)
        scan_whitespace(lexer, true);
    if (valid_symbols[COMMENT] && lexer->lookahead == '/' && !in_string) {
        lexer->result_symbol = COMMENT;
        if (scan_comment(lexer)) {
            lexer->mark_end(lexer);
            return true;
        }
        return false;
    }
    if (scan_delimiter(state, lexer, valid_symbols))
        return true;
    // ~keep Checked last because a failed match leaves characters consumed.
    if ((valid_symbols[JS_STRING_OPEN] || valid_symbols[QUOTED_STRING_OPEN]) && lexer->lookahead == '{')
        return scan_quoted_open(state, lexer, valid_symbols);
    lexer->advance(lexer, iswspace(lexer->lookahead));
    return false;
}

// vim:sw=2
