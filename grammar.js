module.exports = grammar({
  name: "reason",

  externals: ($) => [
    $._newline,
    $.comment,
    $._newline_and_comment,
    '"',
    $._js_string_close,
    $._js_string_open,
    $._template_chars,
    $._lparen,
    $._rparen,
    $._quoted_string_open,
    $._quoted_string_content,
    $._quoted_string_close,
  ],

  extras: ($) => [$.comment, /[\s\uFEFF\u2060\u200B\u00A0]/],

  supertypes: ($) => [$.statement, $.declaration, $.expression, $.primary_expression, $._type, $.module_expression],

  precedences: ($) => [
    [
      "unary_not",
      "member",
      "call",
      $.spread_element,
      $.await_expression,
      "binary_times",
      "binary_pow",
      "binary_plus",
      "binary_compare",
      "binary_relation",
      "binary_and",
      "binary_or",
      "coercion_relation",
      $.expression,
      $.primary_expression,
      $.ternary_expression,
      $.mutation_expression,
      $.function,
      $.let_binding,
    ],
    [$._jsx_attribute_value, $.pipe_expression],
    [$.function_type_parameters, $.function_type],
    [$.module_identifier_path, $.module_type_of],
  ],

  conflicts: ($) => [
    [$._type_argument, $.function_type_parameter],
    [$.module_unpack_pattern],
    [$.aliased_type, $._type],
    [$.type_annotation, $.aliased_type],
    [$.module_unpack_pattern, $.module_expression, $.module_type_constraint],
    [$.module_expression, $.module_type_constraint],
    [$.module_unpack_pattern, $.module_expression],
    [$.unit, $.formal_parameters],
    [$.pipe_expression, $.expression],
    [$.primary_expression, $._pattern],
    [$.primary_expression, $.record_pattern],
    [$.primary_expression, $.spread_pattern],
    [$.primary_expression, $._literal_pattern],
    [$.primary_expression, $._jsx_child],
    [$.tuple_pattern, $.parameter],
    [$.primary_expression, $.parameter],
    [$.primary_expression, $.record_field],
    [$.module_identifier_path, $.module_expression],
    [$.tuple_type, $.function_type_parameter],
    [$.list, $.list_pattern],
    [$.array, $.array_pattern],
    [$.record_field, $.record_pattern],
    [$.expression_statement, $.ternary_expression],
    [$._type_declaration],
    [$._let_binding],
    [$.let_binding, $.ternary_expression],
    [$.variant_identifier, $.module_identifier],
    [$.variant],
    [$.variant, $.variant_pattern],
    [$.variant_declaration, $.function_type_parameter],
    [$.polyvar],
    [$.polyvar, $.polyvar_pattern],
    [$._pattern],
    [$._record_element, $.jsx_expression],
    [$._record_element, $._record_single_field],
    [$._record_pun_field, $._record_single_pun_field],
    [$._record_field_name, $.record_pattern],
    [$.decorator],
    [$._statement, $._one_or_more_statements],
    [$._simple_extension],
    [$._inline_type, $.function_type_parameters],
    [$.primary_expression, $.parameter, $._pattern],
    [$.parameter, $._pattern],
    [$.parameter, $._parenthesized_pattern],
    [$._switch_value_pattern, $._parenthesized_pattern],
    [$.variant_declaration],
  ],

  rules: {
    source_file: ($) => seq(repeat($._statement_delimeter), repeat($._statement), optional($.decorator)),

    _statement: ($) =>
      choice(
        seq($.statement, repeat($.decorator_statement), repeat1($._statement_delimeter)),
        // A floating attribute needs `;`: accepting a newline here would split it from the item it decorates.
        seq($.decorator, ";", repeat($._statement_delimeter)),
      ),

    _statement_delimeter: ($) => choice(";", $._newline, alias($._newline_and_comment, $.comment)),

    _one_or_more_statements: ($) =>
      seq(repeat($._statement), $.statement, repeat($.decorator_statement), optional($._statement_delimeter)),

    statement: ($) =>
      choice(
        alias($._decorated_statement, $.decorated),
        $.decorator_statement,
        $.expression_statement,
        $.declaration,
        $.open_statement,
        $.include_statement,
      ),

    _decorated_statement: ($) =>
      seq(repeat1($.decorator), choice($.declaration, $.open_statement, $.include_statement, $.expression_statement)),

    decorator_statement: ($) =>
      seq(choice("[@@", "[@@@"), $.decorator_identifier, optional($.decorator_arguments), "]"),

    block: ($) => prec.right(seq("{", optional($._one_or_more_statements), "}")),

    open_statement: ($) =>
      seq("open", optional($._extension_suffix), optional("!"), choice($.module_expression, $.block)),

    include_statement: ($) =>
      seq("include", choice($.module_expression, $.module_type_with, seq("(", $.module_expression, ")"))),

    declaration: ($) =>
      choice($.type_declaration, $.let_binding, $.module_declaration, $.external_declaration, $.exception_declaration),

    module_declaration: ($) =>
      seq(
        "module",
        optional($._extension_suffix),
        optional("rec"),
        optional("type"),
        field("name", choice($.module_identifier, $._type_identifier)),
        optional(seq(":", field("signature", $._module_type))),
        optional(seq("=", field("definition", $._module_definition))),
      ),

    _module_definition: ($) => choice($.block, $.module_expression, $.functor, $.extension_expression),

    _module_type: ($) =>
      choice($.block, $.module_expression, $.functor, $.module_type_with, seq("(", $.module_type_with, ")")),

    // `S with type t = int and module M = N`
    module_type_with: ($) => prec.right(seq($.module_expression, "with", sep1("and", $._with_constraint))),

    _with_constraint: ($) =>
      choice(
        seq("type", $._type_identifier, optional($.type_arguments), choice("=", ":="), $._inline_type),
        seq("module", $.module_expression, choice("=", ":="), $.module_expression),
      ),

    module_unpack: ($) =>
      choice(seq("unpack", $.call_arguments), seq("(", "val", $.expression, optional(seq(":", $._module_type)), ")")),

    functor: ($) =>
      seq(
        field("parameters", $.functor_parameters),
        optional(field("return_module_type", $.module_type_annotation)),
        "=>",
        field("body", choice($._module_definition, $.module_type_with)),
      ),

    functor_parameters: ($) => seq("(", optional(commaSep1t($.functor_parameter)), ")"),

    functor_parameter: ($) => choice(seq($.module_identifier, $.module_type_annotation), $.unit),

    module_type_annotation: ($) => seq(":", $._module_type),

    external_declaration: ($) =>
      seq(
        "external",
        $.value_identifier,
        $.type_annotation,
        optional(seq("=", repeat1(choice($.string, $.quoted_string)))),
      ),

    exception_declaration: ($) =>
      seq(
        "exception",
        $.variant_identifier,
        optional($.variant_parameters),
        optional(seq("=", choice($.variant_identifier, $.nested_variant_identifier))),
      ),

    type_declaration: ($) =>
      seq(
        optional("export"),
        "type",
        optional($._extension_suffix),
        optional(choice("rec", "nonrec")),
        $._type_declaration,
      ),

    _type_declaration: ($) =>
      seq(
        $.type_identifier,
        optional($.type_parameters),
        optional(
          seq(
            choice("=", "+="),
            optional(choice("private", "pri")),
            $._type,
            // a re-exported definition: `type t = M.t = | A | B`
            optional(seq("=", optional("private"), choice($.variant_type, $.record_type))),
            repeat(alias($._type_declaration_and, $.type_declaration)),
          ),
        ),
      ),

    _type_declaration_and: ($) =>
      seq(
        // New line here not necessary terminates the statement,
        // show this doubt to the parser
        repeat($._newline),
        repeat($.decorator),
        "and",
        $._type_declaration,
      ),

    type_parameters: ($) => seq("(", commaSep1t(seq(optional(choice("+", "-")), $.type_identifier)), ")"),

    type_annotation: ($) =>
      seq(
        ":",
        repeat($.decorator),
        choice($._inline_type, $.polymorphic_type, $.aliased_type, alias($._bare_module_pack, $.module_pack_type)),
      ),

    // `'a 'b. ('a, 'b) => 'a` and `type a. a => a`
    polymorphic_type: ($) =>
      seq(choice(repeat1($.type_identifier), seq("type", repeat1($.type_identifier))), ".", $._inline_type),

    aliased_type: ($) => prec.left(seq($._inline_type, "as", $.type_identifier)),

    _type: ($) => choice($._inline_type, $.variant_type, $.record_type, $.aliased_type),

    _inline_type: ($) => choice($._non_function_inline_type, $.function_type),

    _non_function_inline_type: ($) =>
      choice(
        $._type_identifier,
        $.tuple_type,
        $.polyvar_type,
        $.object_type,
        $.generic_type,
        $.unit_type,
        $.module_pack_type,
      ),

    module_pack_type: ($) =>
      seq(
        choice(seq("module", "("), seq("(", "module")),
        choice($.module_identifier, $._type_identifier),
        optional(seq("with", sep1("and", seq("type", $._type_identifier, "=", $._inline_type)))),
        ")",
      ),

    tuple_type: ($) => prec.dynamic(-1, seq("(", commaSep1t($._type_argument), ")")),

    variant_type: ($) => prec.left(seq(optional("|"), barSep1($.variant_declaration))),

    variant_declaration: ($) =>
      prec.right(
        seq(
          repeat($.decorator),
          $.variant_identifier,
          optional($.variant_parameters),
          optional($.type_annotation),
          repeat($.decorator),
        ),
      ),

    variant_parameters: ($) => seq("(", commaSep1t($._type_argument), ")"),

    // `([@opaque] t)`
    _type_argument: ($) => seq(repeat($.decorator), choice($._type, alias($._bare_module_pack, $.module_pack_type))),

    // `list(module S)`
    _bare_module_pack: ($) =>
      prec.right(
        seq(
          "module",
          choice($.module_identifier, $._type_identifier),
          optional(seq("with", sep1("and", seq("type", $._type_identifier, "=", $._inline_type)))),
        ),
      ),

    polyvar_type: ($) =>
      prec.right(
        seq(
          choice("[", "[>", "[<"),
          optional("|"),
          barSep1($.polyvar_declaration),
          "]",
          optional(seq("as", $.type_identifier)),
        ),
      ),

    polyvar_declaration: ($) =>
      prec.right(
        choice(seq(optional($.decorator), $.polyvar_identifier, optional($.polyvar_parameters)), $._type_identifier),
      ),

    polyvar_parameters: ($) => seq("(", commaSep1t($._type_argument), ")"),

    record_type: ($) => seq("{", commaSep1t($.record_type_field), "}"),

    record_type_field: ($) =>
      seq(
        repeat($.decorator),
        optional("mutable"),
        alias($.value_identifier, $.property_identifier),
        optional("?"),
        optional($.type_annotation),
      ),

    object_type: ($) =>
      seq(
        "{",
        choice(
          commaSep1t($._object_type_field),
          seq(".", commaSept($._object_type_field)),
          seq("..", commaSept($._object_type_field)),
        ),
        "}",
      ),

    _object_type_field: ($) => alias($.object_type_field, $.field),

    object_type_field: ($) =>
      choice(
        seq("...", choice($.type_identifier, $.type_identifier_path)),
        seq(repeat($.decorator), alias($.string, $.property_identifier), ":", $._type),
      ),

    generic_type: ($) => seq($._type_identifier, $.type_arguments),

    type_arguments: ($) => seq("(", commaSep1t($._type_argument), ")"),

    function_type: ($) => prec.left(seq($.function_type_parameters, "=>", repeat($.decorator), $._type)),

    function_type_parameters: ($) => choice($._non_function_inline_type, $._function_type_parameter_list),

    _function_type_parameter_list: ($) => seq("(", commaSept(alias($.function_type_parameter, $.parameter)), ")"),

    function_type_parameter: ($) =>
      seq(optional($.uncurry), repeat($.decorator), choice($._type, seq($.uncurry, $._type), $.labeled_parameter)),

    _let_custom: ($) => seq("let.", $._word),

    _let_keyword: ($) => seq("let", optional($._extension_suffix)),

    // `let%lwt`, `switch%x`, `if%x`
    _extension_suffix: ($) =>
      seq(token.immediate("%"), alias(token.immediate(/[a-zA-Z0-9_\.]+/), $.extension_identifier)),

    let_binding: ($) => seq(choice("export", $._let_keyword, $._let_custom), optional("rec"), $._let_binding),

    _let_binding: ($) =>
      seq(
        $._binding_pattern,
        optional($.as_aliasing),
        optional($.type_annotation),
        optional(seq("=", repeat($.decorator), $.expression, repeat(alias($._let_binding_and, $.let_binding)))),
      ),

    _let_binding_and: ($) =>
      seq(
        // New line here not necessary terminates the statement,
        // show this doubt to the parser
        repeat($._newline),
        repeat($.decorator),
        choice("and", seq("and.", $._word)),
        $._let_binding,
      ),

    _binding_pattern: ($) =>
      choice(
        $.value_identifier,
        $.tuple_pattern,
        $.record_pattern,
        $.array_pattern,
        $.list_pattern,
        $.module_unpack_pattern,
        $.unit,
        // `let%test "name" = …`
        $.string,
        $.variant_pattern,
        $.polyvar_pattern,
      ),

    expression_statement: ($) => $.expression,

    expression: ($) =>
      choice(
        $.primary_expression,
        $._jsx_element,
        $.jsx_fragment,
        $.unary_expression,
        $.binary_expression,
        $.coercion_expression,
        $.ternary_expression,
        $.for_expression,
        $.while_expression,
        $.mutation_expression,
        $.await_expression,
        $.block,
        $.assert_expression,
      ),

    // `M.(…)`, `M.[…]`, `M.{…}` and `M.[|…|]`
    local_open_expression: ($) =>
      prec(
        "member",
        seq(
          repeat1(seq($.module_identifier, ".")),
          choice($.parenthesized_expression, $.tuple, $.unit, $.list, $.array, $.record, $.object),
        ),
      ),

    primary_expression: ($) =>
      choice(
        $.parenthesized_expression,
        $.value_identifier_path,
        $.value_identifier,
        $.reference_access,
        $.number,
        $.string,
        $.template_string,
        $.quoted_string,
        $.character,
        $.true,
        $.false,
        $.function,
        $.fun_expression,
        $.unit,
        $.record,
        $.object,
        $.tuple,
        $.array,
        $.extension_expression,
        $.list,
        $.variant,
        $.polyvar,
        $.if_expression,
        $.switch_expression,
        $.try_expression,
        $.call_expression,
        $.pipe_expression,
        $.subscript_expression,
        $.member_expression,
        $.js_member_expression,
        $.module_pack_expression,
        $.local_open_expression,
      ),

    parenthesized_expression: ($) =>
      seq("(", repeat($.decorator), $.expression, optional(seq($.type_annotation, optional($._coercion))), ")"),

    _coercion: ($) => seq(":>", $._inline_type),

    value_identifier_path: ($) => seq(repeat1(seq($.module_identifier, ".")), $.value_identifier),

    function: ($) =>
      prec.left(
        seq(
          optional("async"),
          choice(field("parameter", $.value_identifier), $._definition_signature),
          "=>",
          repeat($.decorator),
          field("body", $.expression),
        ),
      ),

    fun_expression: ($) =>
      prec.right(
        seq(
          "fun",
          optional($._extension_suffix),
          choice(
            repeat1(alias($._fun_match, $.switch_match)),
            seq(
              repeat1(field("parameter", choice($.value_identifier, $.formal_parameters))),
              optional(field("return_type", alias($._return_type_annotation, $.type_annotation))),
              "=>",
              field("body", $.expression),
            ),
          ),
        ),
      ),

    // An expression body, not statements: a `fun` has no closing brace to end them.
    _fun_match: ($) => prec.right(-1, seq("|", $._switch_pattern, "=>", $.expression)),

    record: ($) =>
      seq("{", choice($._record_single_field, $._record_single_pun_field, commaSep2t($._record_element)), "}"),

    _record_element: ($) => choice($.spread_element, $.record_field, alias($._record_pun_field, $.record_field)),

    record_field: ($) => seq($._record_field_name, ":", optional("?"), $.expression),

    _record_pun_field: ($) => seq(optional("?"), $._record_field_name),

    _record_single_field: ($) => seq($.record_field, optional(",")),

    _record_single_pun_field: ($) => seq("?", $._record_field_name, optional(",")),

    _record_field_name: ($) =>
      choice(alias($.value_identifier, $.property_identifier), alias($.value_identifier_path, $.property_identifier)),

    object: ($) =>
      seq(
        "{",
        choice(
          commaSep1t($._object_field),
          seq(".", commaSept($._object_field)),
          seq("..", commaSept($._object_field)),
        ),
        "}",
      ),

    _object_field: ($) => alias($.object_field, $.field),

    object_field: ($) => seq(alias($.string, $.property_identifier), ":", $.expression),

    tuple: ($) => seq("(", commaSep2t($.expression), ")"),

    array: ($) => seq("[|", commaSept($.expression), "|]"),

    list: ($) => seq("[", optional(commaSep1t($._list_element)), "]"),

    _list_element: ($) => choice($.expression, $.spread_element),

    if_expression: ($) =>
      seq(
        "if",
        optional($._extension_suffix),
        $.expression,
        $.block,
        repeat($.else_if_clause),
        optional($.else_clause),
      ),

    else_if_clause: ($) => seq("else", "if", $.expression, $.block),

    else_clause: ($) => seq("else", $.block),

    switch_expression: ($) =>
      seq("switch", optional($._extension_suffix), $.expression, "{", repeat($.switch_match), "}"),

    switch_match: ($) => prec.dynamic(-1, seq("|", $._switch_pattern, "=>", $._one_or_more_statements)),

    _switch_pattern: ($) =>
      barSep1(
        choice(
          alias($._switch_exception_pattern, $.exception),
          $._parenthesized_switch_pattern,
          $._switch_value_pattern,
          $._switch_range_pattern,
        ),
      ),

    _switch_exception_pattern: ($) => seq("exception", $._switch_value_pattern),

    _parenthesized_switch_pattern: ($) => seq("(", $._switch_pattern, ")"),

    _switch_value_pattern: ($) => seq($._pattern, optional($.switch_pattern_condition)),

    switch_pattern_condition: ($) => seq(choice("if", "when"), $.expression),

    _switch_range_pattern: ($) => seq($._literal_pattern, "..", $._literal_pattern),

    polyvar_type_pattern: ($) => choice(seq("`", "...", $._type_identifier), seq("#", $._type_identifier)),

    try_expression: ($) =>
      seq(
        "try",
        optional($._extension_suffix),
        choice($.block, $.primary_expression),
        optional("catch"),
        "{",
        repeat($.switch_match),
        "}",
      ),

    as_aliasing: ($) => prec.left(seq("as", $._pattern, optional($.type_annotation))),

    assert_expression: ($) => prec.left(seq("assert", $.expression)),

    call_expression: ($) =>
      prec(
        "call",
        seq(field("function", $.primary_expression), field("arguments", alias($.call_arguments, $.arguments))),
      ),

    pipe_expression: ($) =>
      prec.left(
        seq(
          choice($.primary_expression, $.block),
          choice("->", "|>", "|."),
          choice(
            $.value_identifier,
            $.value_identifier_path,
            $.variant_identifier,
            $.polyvar_identifier,
            $.nested_variant_identifier,
            $.parenthesized_expression,
            $.block,
            $.fun_expression,
            $.function,
          ),
        ),
      ),

    module_pack_expression: ($) =>
      seq(
        choice(seq("module", "("), seq("(", "module")),
        choice($.module_expression, $.block),
        optional(seq(":", $._module_type)),
        ")",
      ),

    call_arguments: ($) => seq("(", optional($.uncurry), optional(commaSep1t($._call_argument)), ")"),

    _call_argument: ($) =>
      choice(seq(repeat($.decorator), $.expression, optional($.type_annotation)), $.labeled_argument),

    labeled_argument: ($) =>
      seq(
        "~",
        field("label", $.value_identifier),
        optional(
          choice(
            "?",
            seq(
              "=",
              optional("?"),
              repeat($.decorator),
              field("value", $.expression),
              optional(field("type", $.type_annotation)),
            ),
          ),
        ),
      ),

    _definition_signature: ($) =>
      seq(
        field("parameters", $.formal_parameters),
        optional(field("return_type", alias($._return_type_annotation, $.type_annotation))),
      ),

    _return_type_annotation: ($) => seq(":", $._non_function_inline_type),

    formal_parameters: ($) => seq("(", optional(choice($.uncurry, commaSep1t($.parameter))), ")"),

    parameter: ($) => seq(optional($.uncurry), choice($._pattern, $.labeled_parameter, $.unit, $.type_parameter)),

    labeled_parameter: ($) =>
      seq(
        "~",
        $.value_identifier,
        optional($.as_aliasing),
        optional($.type_annotation),
        optional(field("default_value", $._labeled_parameter_default_value)),
      ),

    type_parameter: ($) => seq("type", repeat1($.type_identifier)),

    _labeled_parameter_default_value: ($) => seq("=", choice("?", $.expression)),

    // This negative dynamic precedence ensures that during error recovery,
    // unfinished constructs are generally treated as literal expressions,
    // not patterns.
    _pattern: ($) =>
      prec.dynamic(
        -1,
        seq(
          barSep1(
            choice(
              $.value_identifier,
              $._literal_pattern,
              $._destructuring_pattern,
              $.polyvar_type_pattern,
              $.extension_expression,
              $.unit,
              $._parenthesized_pattern,
            ),
          ),
          optional($.type_annotation),
          optional($.as_aliasing),
        ),
      ),

    _parenthesized_pattern: ($) => seq("(", $._pattern, ")"),

    _destructuring_pattern: ($) =>
      choice(
        $.variant_pattern,
        $.polyvar_pattern,
        $.record_pattern,
        $.tuple_pattern,
        $.array_pattern,
        $.list_pattern,
        $.module_unpack_pattern,
      ),

    _literal_pattern: ($) =>
      choice($.string, $.template_string, $.quoted_string, $.character, $.number, $.true, $.false),

    variant_pattern: ($) =>
      seq(
        choice($.variant_identifier, $.nested_variant_identifier),
        optional(alias($._variant_pattern_parameters, $.formal_parameters)),
      ),

    _variant_pattern_parameters: ($) => seq("(", commaSep1t($._variant_pattern_parameter), ")"),

    _variant_pattern_parameter: ($) => seq(barSep1($._pattern), optional($.type_annotation)),

    polyvar_pattern: ($) =>
      seq($.polyvar_identifier, optional(alias($._variant_pattern_parameters, $.formal_parameters))),

    record_pattern: ($) =>
      seq(
        repeat(seq($.module_identifier, ".")),
        "{",
        commaSep1t(
          seq(
            choice($.value_identifier, $.value_identifier_path),
            optional(seq(":", barSep1($._pattern))),
            optional($.as_aliasing),
          ),
        ),
        "}",
      ),

    tuple_pattern: ($) => seq("(", commaSep2t(alias($._pattern, $.tuple_item_pattern)), ")"),

    array_pattern: ($) => seq("[|", optional(commaSep1t($._collection_element_pattern)), "|]"),

    list_pattern: ($) => seq("[", optional(commaSep1t($._collection_element_pattern)), "]"),

    _collection_element_pattern: ($) => seq(choice($._pattern, $.spread_pattern), optional($.as_aliasing)),

    spread_pattern: ($) => seq("...", choice($.value_identifier, $.list_pattern, $.array_pattern)),

    module_unpack_pattern: ($) =>
      seq(
        choice(
          seq(
            choice(seq("module", "("), seq("(", "module")),
            $.module_identifier,
            optional($.module_type_annotation),
            ")",
          ),
          // a first-class module parameter: `(module M: S) => …`
          seq("module", $.module_identifier, optional($.module_type_annotation)),
        ),
      ),

    _jsx_element: ($) => choice($.jsx_element, $.jsx_self_closing_element),

    jsx_element: ($) =>
      seq(field("open_tag", $.jsx_opening_element), repeat($._jsx_child), field("close_tag", $.jsx_closing_element)),

    jsx_fragment: ($) => seq("<", ">", repeat($._jsx_child), "<", "/", ">"),

    jsx_expression: ($) => seq("{", optional(choice($._one_or_more_statements, $.spread_element)), "}"),

    _jsx_child: ($) =>
      choice(
        $.value_identifier,
        $.value_identifier_path,
        $.number,
        $.string,
        $.template_string,
        $.character,
        $._jsx_element,
        $.jsx_fragment,
        $.block,
        $.spread_element,
        $.member_expression,
        $.js_member_expression,
        $.parenthesized_expression,
      ),

    jsx_opening_element: ($) =>
      prec.dynamic(-1, seq("<", field("name", $._jsx_element_name), repeat(field("attribute", $.jsx_attribute)), ">")),

    _jsx_identifier: ($) => alias(choice($.value_identifier, $.module_identifier), $.jsx_identifier),

    nested_jsx_identifier: ($) =>
      prec("member", seq(choice($._jsx_identifier, $.nested_jsx_identifier), ".", $._jsx_identifier)),

    _jsx_element_name: ($) => choice($._jsx_identifier, $.nested_jsx_identifier),

    jsx_closing_element: ($) => seq("<", "/", field("name", $._jsx_element_name), ">"),

    jsx_self_closing_element: ($) =>
      seq("<", field("name", $._jsx_element_name), repeat(field("attribute", $.jsx_attribute)), "/", ">"),

    _jsx_attribute_name: ($) => alias($.value_identifier, $.property_identifier),

    jsx_attribute: ($) =>
      choice(
        seq(optional("?"), $._jsx_attribute_name, optional(seq("=", optional("?"), $._jsx_attribute_value))),
        // `<Foo {...props} />`
        seq("{", $.spread_element, "}"),
      ),

    _jsx_attribute_value: ($) => choice($.primary_expression, $.jsx_expression),

    mutation_expression: ($) => seq($._mutation_lvalue, choice("=", ":=", "#="), $.expression),

    _mutation_lvalue: ($) =>
      choice($.value_identifier, $.member_expression, $.js_member_expression, $.subscript_expression),

    await_expression: ($) => seq("await", $.expression),

    decorator: ($) => seq("[@", $.decorator_identifier, optional($.decorator_arguments), "]"),

    decorator_arguments: ($) => choice($.expression, seq(":", $._type)),

    subscript_expression: ($) =>
      prec.right(
        "member",
        seq(field("object", $.primary_expression), choice("[", seq(".", "[")), field("index", $.expression), "]"),
      ),

    member_expression: ($) =>
      prec(
        "member",
        seq(
          field("record", $.primary_expression),
          ".",
          optional(seq(field("module", $.module_identifier), ".")),
          field("property", alias($.value_identifier, $.property_identifier)),
        ),
      ),

    js_member_expression: ($) =>
      prec(
        "member",
        seq(
          field("object", $.primary_expression),
          choice("##", "#"),
          field("property", alias($.value_identifier, $.property_identifier)),
        ),
      ),

    spread_element: ($) => seq("...", $.expression),

    ternary_expression: ($) =>
      prec.left(
        seq(
          field("condition", $.expression),
          "?",
          field("consequence", $.expression),
          ":",
          field("alternative", $.expression),
        ),
      ),

    for_expression: ($) => seq("for", choice($._for_range, seq("(", $._for_range, ")")), $.block),

    _for_range: ($) => seq($.value_identifier, "in", $.expression, choice("to", "downto"), $.expression),

    while_expression: ($) => seq("while", $.expression, $.block),

    binary_expression: ($) =>
      choice(
        ...[
          ["mod", "binary_times"],
          ["land", "binary_times"],
          ["lor", "binary_times"],
          ["lxor", "binary_times"],
          ["lsl", "binary_pow"],
          ["lsr", "binary_pow"],
          ["asr", "binary_pow"],
          ["@", "binary_plus"],
          ["@@", "binary_or"],
          [$._custom_operator, "binary_compare"],
          ["&&", "binary_and"],
          ["||", "binary_or"],
          ["++", "binary_plus"],
          ["+", "binary_plus"],
          ["+.", "binary_plus"],
          ["-", "binary_plus"],
          ["-.", "binary_plus"],
          ["*", "binary_times"],
          ["*.", "binary_times"],
          ["**", "binary_pow"],
          ["/", "binary_times"],
          ["/.", "binary_times"],
          ["<", "binary_relation"],
          ["<=", "binary_relation"],
          ["==", "binary_relation"],
          ["===", "binary_relation"],
          ["!=", "binary_relation"],
          ["!==", "binary_relation"],
          [">=", "binary_relation"],
          [">", "binary_relation"],
        ].map(([operator, precedence]) =>
          prec.left(
            precedence,
            seq(field("left", $.expression), field("operator", operator), field("right", $.expression)),
          ),
        ),
      ),

    _custom_operator: (_) =>
      token(/(>>|>\||<\*|\*>|<\$|<\||<\+|\|\?|>=>|\|[!?]|\/\+|@[\-<>=+*.\/^~!?$%&:|])[$%&*+\-.\/:<=>?@^|~!]*/),

    coercion_expression: ($) =>
      prec.left(
        "coercion_relation",
        seq(field("left", $.expression), field("operator", ":>"), field("right", $._type_identifier)),
      ),

    unary_expression: ($) =>
      choice(
        ...[
          ["!", "unary_not"],
          ["-", "unary_not"],
          ["-.", "unary_not"],
          ["+", "unary_not"],
          ["+.", "unary_not"],
          ["~-", "unary_not"],
          ["~-.", "unary_not"],
          ["~.", "unary_not"],
        ].map(([operator, precedence]) =>
          prec.left(precedence, seq(field("operator", operator), field("argument", $.expression))),
        ),
      ),

    extension_expression: ($) =>
      prec.right(
        2,
        choice(
          seq(
            // One token, so `[%` never opens a list holding an unbracketed extension.
            choice("[%", "[%%"),
            choice($._raw_js_extension, $._raw_gql_extension, $._simple_extension, $._regex_extension),
            "]",
          ),
          // The unbracketed BuckleScript forms: `%debugger`, `%raw("…")`, `%foo`.
          seq(choice("%", "%%"), $._bare_extension),
        ),
      ),

    _bare_extension: ($) =>
      prec.right(
        -1,
        choice(
          seq($._raw_js_identifier, "(", alias($._raw_js, $.expression_statement), ")"),
          seq($._raw_gql_identifier, "(", alias($._raw_gql, $.expression_statement), ")"),
          seq($.extension_identifier, optional(seq("(", optional($._extension_expression_payload), ")"))),
          // `%bs.raw "…"`
          seq($._raw_js_identifier, alias($._raw_js, $.expression_statement)),
        ),
      ),

    _raw_js_identifier: ($) => alias(token(choice("raw", "bs.raw")), $.extension_identifier),

    _raw_gql_identifier: ($) => alias(token(choice("graphql", "bs.graphql")), $.extension_identifier),

    _simple_extension: ($) => seq($.extension_identifier, optional($._extension_expression_payload)),

    _regex_extension: ($) =>
      seq(alias(token(choice("re", "bs.re")), $.extension_identifier), alias($._regex_string, $.expression_statement)),

    _regex_string: ($) => $.string,

    _raw_js_extension: ($) => seq($._raw_js_identifier, alias($._raw_js, $.expression_statement)),

    _raw_js: ($) =>
      choice(
        alias($._raw_js_string, $.string),
        alias($._raw_js_template_string, $.template_string),
        alias($._raw_js_quoted_string, $.quoted_string),
      ),

    _raw_js_quoted_string: ($) =>
      seq($._quoted_string_open, optional(alias($._quoted_string_content, $.raw_js)), $._quoted_string_close),

    _raw_js_string: ($) => alias($.string, $.raw_js),

    _raw_js_template_string: ($) =>
      seq($._js_string_open, alias(repeat($._template_string_content), $.raw_js), $._js_string_close),

    _raw_gql_extension: ($) => seq($._raw_gql_identifier, alias($._raw_gql, $.expression_statement)),

    _raw_gql: ($) =>
      choice(
        alias($._raw_gql_template_string, $.template_string),
        alias($._raw_gql_string, $.string),
        alias($._raw_gql_quoted_string, $.quoted_string),
      ),

    _raw_gql_quoted_string: ($) =>
      seq($._quoted_string_open, optional(alias($._quoted_string_content, $.raw_gql)), $._quoted_string_close),

    _raw_gql_string: ($) => alias($.string, $.raw_gql),

    _raw_gql_template_string: ($) =>
      seq($._js_string_open, alias(repeat($._template_string_content), $.raw_gql), $._js_string_close),

    _extension_expression_payload: ($) =>
      seq(
        $._one_or_more_statements,
        // explicit newline here because it won’t be reported otherwise by the scanner
        // because we’re in parens
        optional($._newline),
      ),

    variant: ($) =>
      prec.dynamic(
        -1,
        seq(
          choice($.variant_identifier, $.nested_variant_identifier),
          optional(alias($.variant_arguments, $.arguments)),
        ),
      ),

    nested_variant_identifier: ($) => seq(repeat1(seq($.module_identifier, ".")), $.variant_identifier),

    variant_arguments: ($) => seq("(", commaSept(seq($.expression, optional($.type_annotation))), ")"),

    polyvar: ($) => seq($.polyvar_identifier, optional(alias($.variant_arguments, $.arguments))),

    _type_identifier: ($) => choice($.type_identifier, $.type_identifier_path, ".."),

    type_identifier_path: ($) => seq(repeat1(seq($.module_identifier, ".")), $.type_identifier),

    module_expression: ($) =>
      choice(
        $.module_identifier,
        $.module_identifier_path,
        $.module_type_of,
        $.functor_use,
        $.module_type_constraint,
        $.module_unpack,
      ),

    module_identifier_path: ($) => prec.left(seq($.module_expression, ".", $.module_identifier)),

    module_type_of: ($) => prec.dynamic(-1, seq("module", "type", "of", choice($.module_expression, $.block))),

    module_type_constraint: ($) =>
      seq(
        "(",
        choice($.module_identifier, $.module_identifier_path),
        ":",
        $.module_type_of,
        "with",
        sep1("and", seq("module", $.module_expression, choice("=", ":="), $.module_expression)),
        ")",
      ),

    functor_use: ($) =>
      seq(choice($.module_identifier, $.module_identifier_path), alias($.functor_arguments, $.arguments)),

    functor_arguments: ($) => seq("(", optional(commaSep1t($._functor_argument)), ")"),

    _functor_argument: ($) => choice($.module_expression, $.block),

    variant_identifier: ($) => /[A-Z][a-zA-Z0-9_]*/,

    polyvar_identifier: ($) =>
      seq("`", choice(/[a-zA-Z0-9_]+/, seq(optional("\\"), alias($.string, $.polyvar_string)))),

    type_identifier: ($) => choice(/[a-z_'][a-zA-Z0-9_']*/, $._escape_identifier),

    value_identifier: ($) => choice(/[a-z_][a-zA-Z0-9_']*/, $._escape_identifier, $._operator_identifier),

    // `(+)`, `(>>=)`, `(mod)` and `(let.await)` name an operator as a value
    _operator_identifier: (_) =>
      token(
        seq(
          "(",
          /[ \t]*/,
          choice(
            /[!$%&*+\-\/<=>@^|~#?][!$%&*+\-.\/:<=>?@^|~#]*/,
            /\.[!$%&*+\-\/<=>@^|~#?:][!$%&*+\-.\/:<=>?@^|~#]*/,
            /(let|and)\.[a-zA-Z0-9_]+/,
            "or",
            "mod",
            "land",
            "lor",
            "lxor",
            "lsl",
            "lsr",
            "asr",
          ),
          /[ \t]*/,
          ")",
        ),
      ),

    reference_access: ($) => prec("member", seq($.primary_expression, "^")),

    _escape_identifier: ($) => token(seq('\\"', /[^"]+/, '"')),

    module_identifier: ($) => /[A-Z][a-zA-Z0-9_]*/,

    decorator_identifier: ($) => /[a-zA-Z0-9_\.]+/,

    extension_identifier: ($) => /[a-zA-Z0-9_\.]+/,

    _word: ($) => /[a-zA-Z0-9_]+/,

    number: ($) => {
      const hex_literal = seq(choice("0x", "0X"), /[\da-fA-F](_?[\da-fA-F])*/);

      const decimal_digits = /\d(_?\d)*/;
      const signed_integer = seq(optional(choice("-", "+")), decimal_digits);
      const exponent_part = seq(choice("e", "E"), signed_integer);

      const binary_literal = seq(choice("0b", "0B"), /[0-1](_?[0-1])*/);

      const octal_literal = seq(choice("0o", "0O"), /[0-7](_?[0-7])*/);

      const bigint_literal = seq(choice(hex_literal, binary_literal, octal_literal, decimal_digits), "n");

      const decimal_integer_literal = choice(
        "0",
        seq(optional("0"), /[1-9]/, optional(seq(optional("_"), decimal_digits))),
      );

      const decimal_literal = seq(
        optional(choice("-", "+")),
        choice(
          seq(decimal_digits, ".", optional(decimal_digits), optional(exponent_part)),
          seq(".", decimal_digits, optional(exponent_part)),
          seq(decimal_integer_literal, exponent_part),
          seq(decimal_digits),
        ),
      );

      // `1l`, `1L` and `1n` are `Int32`, `Int64` and `nativeint`
      const int64 = seq(
        optional(choice("-", "+")),
        choice(decimal_integer_literal, binary_literal, octal_literal, hex_literal),
        choice("l", "L", "n"),
      );

      return token(choice(hex_literal, decimal_literal, binary_literal, octal_literal, bigint_literal, int64));
    },

    unit: ($) => seq("(", ")"),
    unit_type: ($) => "unit",

    true: ($) => "true",
    false: ($) => "false",

    string: ($) =>
      seq('"', repeat(choice(alias($.unescaped_double_string_fragment, $.string_fragment), $.escape_sequence)), '"'),

    // Workaround to https://github.com/tree-sitter/tree-sitter/issues/1156
    // We give names to the token() constructs containing a regexp
    // so as to obtain a node in the CST.
    //
    unescaped_double_string_fragment: ($) => token.immediate(prec(1, /[^"\\]+/)),

    escape_sequence: ($) =>
      token.immediate(
        seq("\\", choice(/[^xu0-7]/, /[0-7]{1,3}/, /x[0-9a-fA-F]{2}/, /u[0-9a-fA-F]{4}/, /u\{[0-9a-fA-F]+\}/)),
      ),

    _js_string_open: ($) => token(choice("{j|", "{js|", "{json|")),
    _js_string_close: ($) => token(choice("|j}", "|js}", "|json}")),

    quoted_string: ($) =>
      seq($._quoted_string_open, optional(alias($._quoted_string_content, $.string_fragment)), $._quoted_string_close),

    template_string: ($) => seq($._js_string_open, repeat($._template_string_content), $._js_string_close),

    _template_string_content: ($) => choice($._template_chars, $.template_substitution, $.escape_sequence),

    template_substitution: ($) => choice(seq("$", $.value_identifier), seq("${", $.expression, "}")),

    character: ($) => seq("'", choice(/[^\\']/, $.escape_sequence), "'"),

    _unescaped_template_string_fragment: ($) => token.immediate(prec(1, /[^`\\\$]+/)),

    lparen: ($) => alias($._lparen, "("),
    rparen: ($) => alias($._rparen, ")"),
    uncurry: ($) => ".",
  },
});

function barSep1(rule) {
  return seq(rule, repeat(seq("|", rule)));
}

function commaSep1(rule) {
  return seq(rule, repeat(seq(",", rule)));
}

function commaSep2(rule) {
  return seq(rule, ",", commaSep1(rule));
}

function commaSep1t(rule) {
  return seq(commaSep1(rule), optional(","));
}

function commaSep2t(rule) {
  return seq(commaSep2(rule), optional(","));
}

function commaSep(rule) {
  return optional(commaSep1(rule));
}

function commaSept(rule) {
  return optional(commaSep1t(rule));
}

function sep1(delimiter, rule) {
  return seq(rule, repeat(seq(delimiter, rule)));
}
