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
    $._wildcard_parameter,
    $._unterminated_string,
  ],

  extras: ($) => [$.comment, $.preprocessor_directive, /[\s\uFEFF\u2060\u200B\u00A0]/],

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
    [$.statement, $._class_field],
    [$.local_open_expression, $.local_open_pattern],
    [$._wildcard_function, $.coercion_expression],
    [$._wildcard_function, $.ternary_expression],
    [$._wildcard_function, $.binary_expression],
    [$.expression, $.reference_access],
    [$._decorated_statement, $._attributed_expression, $.parenthesized_expression, $.tuple],
    [$._raw_js_template_string, $.template_string],
    [$._raw_js_quoted_string, $.quoted_string],
    [$.variant_type],
    [$._literal_pattern, $._raw_js_string],
    [$.module_declaration, $._let_keyword],
    [$._attributed_expression, $._pattern, $._variant_pattern_parameter],
    [$._attributed_expression, $._call_argument],
    [$._attributed_expression, $._pattern],
    [$._attributed_expression, $.parenthesized_expression, $.tuple, $._pattern],
    [$._module_definition, $.functor_parameter],
    [$._attributed_expression, $._variant_pattern_parameter],
    [$._variant_pattern_parameters, $.variant_arguments],
    [$._one_or_more_statements],
    [$._update_field, $.binary_expression],
    [$._update_field, $._jsx_identifier],
    [$._statement, $._one_or_more_statements, $._class_field, $._record_element],
    [$.record_pattern, $.nested_variant_identifier, $.module_expression],
    [$.class_identifier_type, $.polyvar_type_pattern],
    [$.record_pattern, $.nested_variant_identifier, $.type_identifier_path, $.module_expression],
    [$.functor_parameter, $._functor_argument],
    [$._decorated_statement, $._class_field, $._record_element],
    [$._statement, $._class_field, $._record_element],
    [$.call_expression, $._jsx_child],
    [$.primary_expression, $.call_expression],
    [$.call_expression, $._jsx_attribute_value],
    [$._module_definition, $.module_type_with, $.module_expression],
    [$._module_type, $.functor_parameter],
    [$.functor_use],
    [$._non_function_inline_type, $.generic_type],
    [$.variant_declaration, $._function_type_parameter_list],
    [$.functor_parameter, $.module_expression, $.module_type_constraint],
    [$._record_element, $.object, $._object_field],
    [$._statement, $._decorated_statement, $._class_field, $._record_element],
    [$._object_field, $.jsx_expression],
    [$.module_expression, $.functor_use],
    [$._record_element, $._object_field],
    [$._attributed_expression, $.parenthesized_expression],
    [$._let_binding, $._attributed_expression],
    [$._decorated_statement, $._attributed_expression, $._record_element],
    [$._attributed_expression, $.function],
    [$.module_type_with, $.module_expression],
    [$._attributed_expression],
    [$._attributed_expression, $.coercion_expression],
    [$._attributed_expression, $.ternary_expression],
    [$._attributed_expression, $.binary_expression],
    [$._attributed_expression, $.parenthesized_expression, $.tuple],
    [$._decorated_statement, $._class_field, $._attributed_expression, $._record_element],
    [$._decorated_statement, $._attributed_expression],
    [$._module_definition, $.functor],
    [$.polyvar_type, $.polyvar_declaration],
    [$._switch_pattern, $._pattern],
    [$._let_binding, $._binding_pattern],
    [$.module_declaration],
    [$.module_pack_type, $.module_unpack_pattern],
    [$.if_expression, $.else_if_clause],
    [$._bare_module_pack, $.module_unpack_pattern],
    [$.module_pack_type, $._bare_module_pack, $.module_unpack_pattern],
    [$.record_type_field, $.record_pattern],
    [$.polyvar_declaration, $.polyvar_pattern],
    [$.variant_declaration, $.variant_pattern],
    [$._non_function_inline_type, $._pattern],
    [$.while_expression, $.reference_access],
    [$.pipe_expression, $.while_expression],
    [$.js_member_expression, $.while_expression],
    [$.subscript_expression, $.while_expression],
    [$.subscript_expression, $.member_expression, $.while_expression],
    [$.call_expression, $.while_expression],
    [$.primary_expression, $._mutation_lvalue],
    [$.else_clause, $.reference_access],
    [$.else_clause, $.js_member_expression],
    [$.else_clause, $.subscript_expression],
    [$.else_clause, $.subscript_expression, $.member_expression],
    [$.else_clause, $.call_expression],
    [$.else_clause, $.pipe_expression],
    [$.type_identifier_path, $.module_expression],
    [$._class_expression, $.record_pattern],
    [$.type_identifier, $.value_identifier],
    [$.function, $._pattern],
    [$._class_expression, $._pattern],
    [$._class_field, $._class_expression],
    [$.class_type_declaration],
    [$.function, $._record_field_name, $.record_pattern],
    [$.primary_expression, $.while_expression],
    [$.primary_expression, $.if_expression],
    [$.class_declaration],
    [$.function, $._record_field_name],
    [$._object_members],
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
    source_file: ($) =>
      seq(repeat($._statement_delimeter), repeat($._statement), optional(seq($.decorator, repeat($._newlines)))),

    _statement: ($) =>
      choice(
        seq($.statement, repeat($.decorator_statement), repeat1($._statement_delimeter)),
        // A floating attribute needs `;`: accepting a newline here would split it from the item it decorates.
        seq($.decorator, ";", repeat($._statement_delimeter)),
      ),

    _statement_delimeter: ($) => choice(";", $._newline, alias($._newline_and_comment, $.comment)),

    _one_or_more_statements: ($) =>
      choice(
        seq(repeat($._statement), $.statement, repeat($.decorator_statement), optional($._statement_delimeter)),
        // a block that ends with a floating attribute
        seq(repeat($._statement), seq($.decorator, ";", repeat($._statement_delimeter))),
      ),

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
      seq(
        repeat1(seq($.decorator, repeat($._newlines))),
        choice($.declaration, $.open_statement, $.include_statement, $.expression_statement),
      ),

    // a line break that may carry a comment
    _newlines: ($) => choice($._newline, alias($._newline_and_comment, $.comment)),

    decorator_statement: ($) =>
      seq(choice("[@@", "[@@@"), $.decorator_identifier, optional($.decorator_arguments), "]"),

    block: ($) => prec.right(seq("{", optional($._one_or_more_statements), "}")),

    open_statement: ($) =>
      seq(
        optional("let"),
        "open",
        optional($._extension_suffix),
        optional(seq("!", optional(seq("%", alias($._word, $.extension_identifier))))),
        choice($.module_expression, $.block),
      ),

    include_statement: ($) =>
      seq(
        "include",
        choice(
          $.module_expression,
          $.block,
          $.module_type_with,
          seq("(", $.module_expression, optional($.module_type_annotation), ")"),
        ),
      ),

    declaration: ($) =>
      choice(
        $.type_declaration,
        $.let_binding,
        $.module_declaration,
        $.external_declaration,
        $.exception_declaration,
        $.class_declaration,
        $.class_type_declaration,
      ),

    class_declaration: ($) =>
      seq("class", optional($._extension_suffix), $._class_binding, repeat(alias($._class_and, $.class_declaration))),

    _class_and: ($) => seq(repeat($._newline), repeat($.decorator), "and", $._class_binding),

    _class_binding: ($) =>
      seq(
        optional("virtual"),
        field("name", $.value_identifier),
        optional(alias($._class_type_parameters, $.type_parameters)),
        optional(field("parameters", $.formal_parameters)),
        optional(seq(":", field("type", $._class_constructor_type))),
        optional(choice(seq("=", field("body", $._class_expression)), field("body", $.class_body))),
      ),

    class_type_declaration: ($) =>
      seq("class", "type", $._class_type_binding, repeat(alias($._class_type_and, $.class_type_declaration))),

    _class_type_and: ($) => seq(repeat($._newline), repeat($.decorator), "and", $._class_type_binding),

    _class_type_binding: ($) =>
      seq(
        optional("virtual"),
        field("name", $.value_identifier),
        optional(alias($._class_type_parameters, $.type_parameters)),
        choice(seq("=", field("body", $._class_instance_type)), field("body", $.class_type_body)),
      ),

    // only type variables, which a constructor parameter list cannot be
    _class_type_parameters: ($) =>
      seq(
        "(",
        commaSep1t(seq(optional(choice("+", "-")), alias(token(/'[a-z_][a-zA-Z0-9_]*/), $.type_identifier))),
        ")",
      ),

    _class_constructor_type: ($) =>
      choice($._class_instance_type, seq($.function_type_parameters, "=>", $._class_constructor_type)),

    _class_instance_type: ($) =>
      seq(
        repeat($.decorator),
        choice($.class_type_body, $.extension_expression, seq($._type_identifier, optional($.type_arguments))),
      ),

    class_type_body: ($) =>
      seq(
        "{",
        optional("."),
        repeat($._newline),
        optional(seq(optional("let"), "open", $.module_expression, ";", repeat($._newline))),
        optional(seq("as", $._inline_type, optional(choice(";", $._newline)))),
        repeat(seq($._class_type_field, repeat1($._statement_delimeter))),
        optional($._class_type_field),
        "}",
      ),

    _class_type_field: ($) =>
      choice(
        seq(repeat($.decorator), choice($.method_signature, $.class_inherit, $.class_constraint)),
        // a floating attribute
        repeat1($.decorator),
      ),

    method_signature: ($) =>
      seq(
        choice("pub", "pri", "val"),
        repeat(choice("virtual", "mutable")),
        field("name", $.value_identifier),
        $.type_annotation,
      ),

    class_body: ($) =>
      choice(
        // `class c = {}` has no members.
        seq("{", "}"),
        seq(
          "{",
          repeat(seq(choice($.let_binding, $.open_statement), repeat1($._statement_delimeter))),
          choice($._object_members, $._class_expression),
          repeat($._statement_delimeter),
          "}",
        ),
      ),

    // `{as self; val x = 1; pub y = x}`
    object_expression: ($) => seq("{", $._object_members, repeat($._statement_delimeter), "}"),

    _object_members: ($) =>
      seq(choice($.self_binding, $._class_field), repeat(seq(repeat1($._statement_delimeter), $._class_field))),

    self_binding: ($) => seq("as", repeat($.decorator), $._pattern),

    _class_field: ($) =>
      choice(
        seq(
          repeat($.decorator),
          choice($.method_definition, $.value_definition, $.class_inherit, $.class_constraint, $.class_initializer),
        ),
        repeat1($.decorator),
        $.decorator_statement,
      ),

    method_definition: ($) =>
      seq(
        choice("pub", "pri"),
        optional("!"),
        optional("virtual"),
        field("name", $.value_identifier),
        optional(field("parameters", $.formal_parameters)),
        optional($.type_annotation),
        optional(choice(seq("=", field("body", $.expression)), field("body", $.block))),
      ),

    value_definition: ($) =>
      seq(
        "val",
        optional("!"),
        repeat(choice("virtual", "mutable")),
        field("name", $.value_identifier),
        optional($.type_annotation),
        optional(seq("=", field("value", $.expression))),
      ),

    class_inherit: ($) =>
      prec.right(seq("inherit", optional("!"), $._class_expression, optional(seq("as", $.value_identifier)))),

    class_constraint: ($) => seq("constraint", $._inline_type, "=", $._inline_type),

    class_initializer: ($) => seq("initializer", $.expression),

    _class_expression: ($) =>
      choice(
        $.value_identifier,
        $.value_identifier_path,
        $.class_application,
        $.class_body,
        $.class_function,
        $.extension_expression,
        seq("class", $._type_identifier, optional($.type_arguments)),
        seq("(", $._class_expression, optional(seq(":", $._class_constructor_type)), ")"),
        seq($.decorator, $._class_expression),
      ),

    class_application: ($) =>
      prec(
        "call",
        seq(
          choice($.value_identifier, $.value_identifier_path, seq("(", $._class_expression, ")")),
          alias($.call_arguments, $.arguments),
        ),
      ),

    class_function: ($) => seq(optional("fun"), $.formal_parameters, "=>", $._class_expression),

    new_expression: ($) => seq("new", choice($.value_identifier, $.value_identifier_path)),

    lazy_expression: ($) => prec.right(seq("lazy", choice($.primary_expression, $.block))),

    module_declaration: ($) =>
      seq(
        optional("let"),
        "module",
        optional($._extension_suffix),
        optional("rec"),
        optional("type"),
        field("name", choice($.module_identifier, $._type_identifier)),
        // `module M(X: S) = …`
        optional(field("parameters", $.functor_parameters)),
        optional(seq(":", field("signature", $._module_type))),
        optional(choice(seq(choice("=", ":="), $._module_binding), field("definition", $.block))),
        repeat(alias($._module_and, $.module_declaration)),
      ),

    _module_and: ($) =>
      seq(
        repeat($._newlines),
        repeat(seq($.decorator, repeat($._newlines))),
        "and",
        field("name", $.module_identifier),
        optional(seq(":", field("signature", $._module_type))),
        optional(seq("=", $._module_binding)),
      ),

    _module_definition: ($) =>
      choice(
        $.block,
        $.module_expression,
        $.functor,
        $.extension_expression,
        $.module_type_with,
        $.type_identifier,
        seq("(", choice($.module_type_of, $.module_type_with), ")"),
      ),

    // the right side of a module's `=`
    _module_binding: ($) =>
      choice(
        field("definition", $._module_definition),
        // `({…}: S)`
        seq("(", field("definition", $._module_definition), $.module_type_annotation, ")"),
        seq(repeat1(seq($.decorator, repeat($._newlines))), field("definition", $.block)),
      ),

    _module_type: ($) =>
      choice(
        $.block,
        $.module_expression,
        $.functor,
        $.module_type_with,
        // module types may be lowercase
        $.type_identifier,
        $.type_identifier_path,
        seq("(", $._module_type, ")"),
      ),

    // `S with type t = int and module M = N`
    module_type_with: ($) =>
      prec.right(
        seq(
          choice($.module_expression, $.type_identifier, $.type_identifier_path, seq("(", $.module_type_of, ")")),
          "with",
          sep1("and", $._with_constraint),
        ),
      ),

    _with_constraint: ($) =>
      choice(
        seq("type", $._type_identifier, optional($.type_arguments), choice("=", ":="), $._inline_type),
        seq("module", $.module_expression, choice("=", ":="), $.module_expression),
        seq("module", "type", $._module_type, choice("=", ":="), $._module_type),
      ),

    module_unpack: ($) =>
      choice(seq("unpack", $.call_arguments), seq("(", "val", $.expression, optional(seq(":", $._module_type)), ")")),

    functor: ($) =>
      seq(
        optional("fun"),
        field("parameters", $.functor_parameters),
        optional(field("return_module_type", $.module_type_annotation)),
        "=>",
        choice(
          field("body", choice($._module_definition, $.module_type_with)),
          // `=> ({…}: S)`
          seq("(", field("body", $._module_definition), $.module_type_annotation, ")"),
        ),
      ),

    functor_parameters: ($) => seq("(", optional(commaSep1t($.functor_parameter)), ")"),

    // `(ASig) => …` in a module type names no parameter
    functor_parameter: ($) =>
      choice(
        seq(choice($.module_identifier, "_"), $.module_type_annotation),
        $.module_expression,
        $.module_type_with,
        $.unit,
      ),

    module_type_annotation: ($) => seq(":", $._module_type),

    external_declaration: ($) =>
      seq(
        "external",
        optional($._extension_suffix),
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
        // `type M.t += …` extends a type of another module
        choice($.type_identifier, $.type_identifier_path),
        optional($.type_parameters),
        optional(
          seq(
            choice("=", "+="),
            repeat($.decorator),
            optional(choice("private", "pri")),
            $._type,
            // a re-exported definition: `type t = M.t = | A | B`
            optional(
              seq(
                "=",
                optional(choice("private", "pri")),
                choice($.variant_type, $.record_type, alias("..", $.type_identifier)),
              ),
            ),
            repeat(
              choice(
                alias($._type_constraint_line, $.type_constraint),
                alias($._type_declaration_and, $.type_declaration),
              ),
            ),
          ),
        ),
      ),

    // `constraint 'a = t`, possibly on its own line
    _type_constraint_line: ($) => seq(repeat($._newline), "constraint", $._inline_type, "=", $._inline_type),

    _type_declaration_and: ($) =>
      seq(
        // New line here not necessary terminates the statement,
        // show this doubt to the parser
        repeat($._newline),
        repeat($.decorator),
        "and",
        $._type_declaration,
      ),

    type_parameters: ($) => {
      const parameters = commaSep1t(seq(optional(choice("+", "-")), $.type_identifier));
      return choice(seq("(", parameters, ")"), seq("<", parameters, ">"));
    },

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
        $.extension_expression,
        $.class_identifier_type,
      ),

    module_pack_type: ($) =>
      seq(
        choice(seq("module", "("), seq("(", "module")),
        choice($.module_identifier, $.module_identifier_path, $._type_identifier),
        optional(seq("with", sep1("and", seq("type", $._type_identifier, "=", $._inline_type)))),
        ")",
      ),

    tuple_type: ($) => prec.dynamic(-1, seq("(", commaSep1t($._type_argument), ")")),

    variant_type: ($) => prec.left(seq(optional(seq(repeat($.decorator), "|")), barSep1($.variant_declaration))),

    variant_declaration: ($) =>
      seq(
        repeat($.decorator),
        choice($.variant_identifier, alias(token(seq("[", "]")), $.variant_identifier)),
        // the arguments may start on the next line
        optional(
          seq(
            repeat(choice($._newline, alias($._newline_and_comment, $.comment))),
            choice($.variant_parameters, $.record_type, $.object_type),
          ),
        ),
        optional($.type_annotation),
        // `type a += | B = M.B`
        optional(seq("=", choice($.variant_identifier, $.nested_variant_identifier))),
        repeat($.decorator),
      ),

    variant_parameters: ($) => seq("(", commaSep1t($._type_argument), ")"),

    // `([@opaque] t)`
    _type_argument: ($) => seq(repeat($.decorator), choice($._type, alias($._bare_module_pack, $.module_pack_type))),

    // `list(module S)`
    _bare_module_pack: ($) =>
      prec.right(
        seq(
          "module",
          choice($.module_identifier, $.module_identifier_path, $._type_identifier),
          optional(seq("with", sep1("and", seq("type", $._type_identifier, "=", $._inline_type)))),
        ),
      ),

    polyvar_type: ($) =>
      prec.right(
        seq(
          choice("[", "[>", "[<"),
          repeat($.decorator),
          optional("|"),
          $.polyvar_declaration,
          repeat(seq(repeat($.decorator), "|", $.polyvar_declaration)),
          // `[< `a | `b > `a]`
          optional(seq(">", repeat1($.polyvar_identifier))),
          "]",
          optional(seq("as", $.type_identifier)),
        ),
      ),

    polyvar_declaration: ($) =>
      prec.right(
        choice(
          seq(
            optional($.decorator),
            $.polyvar_identifier,
            optional(seq(optional("&"), $.polyvar_parameters, repeat(seq("&", $.polyvar_parameters)))),
          ),
          $._type_identifier,
        ),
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
          seq(".", commaSept($._object_type_member)),
          seq("..", commaSept($._object_type_member)),
        ),
        "}",
      ),

    _object_type_field: ($) => alias($.object_type_field, $.field),

    // after `.` or `..` a label need not be quoted
    _object_type_member: ($) => choice($._object_type_field, alias($._object_type_label_field, $.field)),

    _object_type_label_field: ($) =>
      seq(
        repeat($.decorator),
        alias($.value_identifier, $.property_identifier),
        optional(seq(":", repeat($.decorator), $._type)),
      ),

    object_type_field: ($) =>
      choice(
        seq("...", choice($.type_identifier, $.type_identifier_path, $.generic_type)),
        seq(
          repeat($.decorator),
          alias($.string, $.property_identifier),
          ":",
          repeat($.decorator),
          choice($._type, $.polymorphic_type),
        ),
      ),

    generic_type: ($) => seq($._type_identifier, $.type_arguments),

    type_arguments: ($) =>
      choice(
        seq("(", commaSep1t($._type_argument), ")"), // `X.w<>`
        seq("<", commaSept($._type_argument), ">"),
      ),

    function_type: ($) => prec.left(seq($.function_type_parameters, "=>", repeat($.decorator), $._type)),

    function_type_parameters: ($) =>
      choice(
        $._non_function_inline_type,
        $._function_type_parameter_list,
        // `~a: t=? => u`
        alias($._bare_labeled_type_parameter, $.parameter),
      ),

    _bare_labeled_type_parameter: ($) => $.labeled_parameter,

    _function_type_parameter_list: ($) => seq("(", commaSept(alias($.function_type_parameter, $.parameter)), ")"),

    function_type_parameter: ($) =>
      seq(optional($.uncurry), repeat($.decorator), choice($._type, seq($.uncurry, $._type), $.labeled_parameter)),

    // `let.opt`, `let*`, `let+`
    _let_custom: ($) => choice(seq("let.", $._word), token(/let[$&*+\-\/<=>@^|][!$&*+\-.\/:<=>?@^|~]*/)),

    _let_keyword: ($) => seq("let", optional($._extension_suffix)),

    // `let%lwt`, `switch%x`, `if%x`
    _extension_suffix: ($) =>
      seq(token.immediate("%"), alias(token.immediate(/[\p{L}\p{M}\p{N}_\.]+/), $.extension_identifier)),

    let_binding: ($) => seq(choice("export", $._let_keyword, $._let_custom), optional("rec"), $._let_binding),

    _let_binding: ($) =>
      choice(
        seq(
          repeat($.decorator),
          $._binding_pattern,
          repeat(seq("|", $._binding_pattern)),
          optional($.as_aliasing),
          optional(choice($.type_annotation, alias($.coercion_annotation, $.type_annotation))),
          optional(alias($.coercion_annotation, $.type_annotation)),
          optional(seq("=", repeat($.decorator), $.expression, repeat(alias($._let_binding_and, $.let_binding)))),
        ),
        // `let f(x) = …` and `let f(x) {…}`
        seq(
          $.value_identifier,
          repeat($._newline),
          $.formal_parameters,
          optional($.type_annotation),
          choice(seq("=", repeat($.decorator), $.expression), $.block, $.record, $.object),
          repeat(alias($._let_binding_and, $.let_binding)),
        ),
      ),

    _let_binding_and: ($) =>
      seq(
        // New line here not necessary terminates the statement,
        // show this doubt to the parser
        repeat($._newline),
        repeat($.decorator),
        choice("and", seq("and.", $._word), token(/and[$&*+\-\/<=>@^|][!$&*+\-.\/:<=>?@^|~]*/)),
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
        $._parenthesized_pattern,
        $.lazy_pattern,
        $.variant_pattern,
        $.polyvar_pattern,
        $.local_open_pattern,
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
        alias($._attributed_expression, $.decorated),
      ),

    // `{<a: 1, b>}` copies the current object with new field values
    object_update: ($) => seq("{", "<", commaSept(alias($._update_field, $.record_field)), ">", "}"),

    _update_field: ($) => seq(alias($.value_identifier, $.property_identifier), optional(seq(":", $.expression))),

    // `[@attr] e` inside an expression
    _attributed_expression: ($) => prec.dynamic(-3, seq($.decorator, $.expression)),

    // `M.(…)`, `M.[…]`, `M.{…}` and `M.[|…|]`
    local_open_expression: ($) =>
      prec(
        "member",
        seq(
          $._module_path,
          choice(
            $.parenthesized_expression,
            $.tuple,
            $.unit,
            $.list,
            $.array,
            $.record,
            $.object,
            $.block,
            alias($._paren_block, $.block),
          ),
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
        alias($._wildcard_function, $.function),
        alias($._wildcard_function, $.function),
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
        $.new_expression,
        $.object_expression,
        $.object_update,
        $.lazy_expression,
      ),

    parenthesized_expression: ($) =>
      seq(
        "(",
        repeat($.decorator),
        $.expression,
        optional(seq($.type_annotation, optional($._coercion))),
        optional(","),
        ")",
      ),

    _coercion: ($) => seq(":>", $._inline_type),

    // `let x :> t = …`
    coercion_annotation: ($) => seq(":>", $._inline_type),

    value_identifier_path: ($) => seq($._module_path, $.value_identifier),

    // `_ : int => 34`: a discarded parameter with a return type and no parentheses
    _wildcard_function: ($) =>
      prec.dynamic(
        -10,
        seq(
          field("parameter", alias($._wildcard_parameter, $.value_identifier)),
          field("return_type", alias($._return_type_annotation, $.type_annotation)),
          "=>",
          field("body", $.expression),
        ),
      ),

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
              choice(seq("=>", field("body", $.expression)), field("body", choice($.block, $.record, $.object))),
            ),
          ),
        ),
      ),

    // An expression body, not statements: a `fun` has no closing brace to end them.
    _fun_match: ($) => prec.right(-1, seq("|", $._switch_pattern, "=>", $.expression)),

    record: ($) =>
      seq("{", choice($._record_single_field, $._record_single_pun_field, commaSep2t($._record_element)), "}"),

    _record_element: ($) =>
      seq(
        repeat($.decorator),
        choice(
          seq($.spread_element, optional($.type_annotation)),
          $.record_field,
          alias($._record_pun_field, $.record_field),
        ),
      ),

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
          seq($._object_field, repeat(seq(",", $._object_entry)), optional(",")),
          // punned keys need a comma: `{"a"}` alone is a block
          seq(alias($._object_pun_field, $.field), ",", commaSept($._object_entry)),
          seq(
            $.spread_element,
            ",",
            alias($._object_pun_field, $.field),
            optional(seq(",", commaSept($._object_entry))),
          ),
          seq(".", commaSept($._object_field)),
          seq("..", commaSept($._object_field)),
        ),
        "}",
      ),

    _object_entry: ($) => choice($._object_field, alias($._object_pun_field, $.field)),

    _object_field: ($) => choice(alias($.object_field, $.field), $.spread_element),

    object_field: ($) => seq(alias($.string, $.property_identifier), ":", $.expression),

    _object_pun_field: ($) => alias($.string, $.property_identifier),

    tuple: ($) => seq("(", commaSep2t(seq(repeat($.decorator), $.expression, optional($.type_annotation))), ")"),

    array: ($) => seq("[|", commaSept($.expression), "|]"),

    list: ($) => seq("[", optional(commaSep1t($._list_element)), "]"),

    _list_element: ($) => choice(seq($.expression, optional($.type_annotation)), $.spread_element),

    if_expression: ($) =>
      prec.right(
        seq(
          "if",
          optional($._extension_suffix),
          choice(
            seq($.expression, $.block),
            // `if (c) x else y`
            prec.dynamic(-2, seq($.parenthesized_expression, $.primary_expression)),
          ),
          repeat($.else_if_clause),
          optional($.else_clause),
        ),
      ),

    else_if_clause: ($) => seq("else", "if", $.expression, $.block),

    else_clause: ($) => seq("else", choice($.block, seq(repeat($.decorator), prec.dynamic(-5, $.primary_expression)))),

    switch_expression: ($) =>
      seq("switch", optional($._extension_suffix), $.expression, "{", repeat($.switch_match), "}"),

    switch_match: ($) =>
      prec.dynamic(-1, seq("|", $._switch_pattern, "=>", choice($._one_or_more_statements, alias(".", $.refutation)))),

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

    class_identifier_type: ($) => prec.right(seq("#", $._type_identifier, optional($.type_arguments))),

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

    as_aliasing: ($) => prec.left(seq("as", repeat($.decorator), $._pattern, optional($.type_annotation))),

    assert_expression: ($) => prec.left(seq("assert", $.expression)),

    call_expression: ($) =>
      choice(
        prec(
          "call",
          seq(field("function", $.primary_expression), field("arguments", alias($.call_arguments, $.arguments))),
        ),
        // `f {x: 1}` passes a braced argument without parentheses; `switch x {…}` wins over it
        prec.dynamic(
          -4,
          seq(
            field("function", choice($.value_identifier, $.value_identifier_path)),
            field("arguments", choice($.record, $.object, $.object_expression, $.block)),
          ),
        ),
      ),

    // `M.( open N; e )`: statements in parentheses
    _paren_block: ($) => seq("(", repeat1($._statement), optional($.statement), ")"),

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

    call_arguments: ($) =>
      seq(
        "(",
        optional($.uncurry),
        optional(seq($._call_argument, repeat(seq(",", optional($.uncurry), $._call_argument)), optional(","))),
        ")",
      ),

    _call_argument: ($) =>
      choice(seq(repeat($.decorator), $.expression, optional($.type_annotation)), $.labeled_argument),

    labeled_argument: ($) =>
      seq(
        "~",
        // `~(a: int)`
        choice(
          field("label", $.value_identifier),
          // `~M.a` passes `M.a` as `~a`
          field("label", $.value_identifier_path),
          seq(
            "(",
            field("label", $.value_identifier),
            choice($.type_annotation, alias($.coercion_annotation, $.type_annotation)),
            ")",
          ),
        ),
        optional(
          choice(
            "?",
            // `~a: int` annotates a punned argument
            field("type", $.type_annotation),
            field("type", alias($.coercion_annotation, $.type_annotation)),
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
          // `[@a] X(x) | [@b] Y(x)`
          optional(seq(repeat1($.decorator), $._pattern, "|", repeat($.decorator))),
          barSep1(
            choice(
              $.value_identifier,
              $._literal_pattern,
              alias($._switch_range_pattern, $.range_pattern),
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

    _parenthesized_pattern: ($) => seq("(", repeat($.decorator), $._pattern, ")"),

    lazy_pattern: ($) => prec.right(seq("lazy", $._pattern)),

    _destructuring_pattern: ($) =>
      choice(
        $.variant_pattern,
        $.polyvar_pattern,
        $.record_pattern,
        $.tuple_pattern,
        $.array_pattern,
        $.list_pattern,
        $.module_unpack_pattern,
        $.lazy_pattern,
        $.local_open_pattern,
      ),

    // `M.[…]`, `M.[|…|]` and `M.()`; `M.{…}` is a record pattern.
    local_open_pattern: ($) => seq($._module_path, choice($.list_pattern, $.array_pattern, $.unit)),

    _literal_pattern: ($) =>
      choice($.string, $.template_string, $.quoted_string, $.character, $.number, $.true, $.false),

    variant_pattern: ($) =>
      seq(
        choice($.variant_identifier, $.nested_variant_identifier),
        optional(
          choice(
            alias($._variant_pattern_parameters, $.formal_parameters),
            $.record_pattern,
            $.list_pattern,
            $.array_pattern,
          ),
        ),
      ),

    _variant_pattern_parameters: ($) => seq("(", commaSept($._variant_pattern_parameter), ")"),

    _variant_pattern_parameter: ($) => seq(repeat($.decorator), barSep1($._pattern), optional($.type_annotation)),

    polyvar_pattern: ($) =>
      prec.right(
        seq(
          $.polyvar_identifier,
          optional(
            choice(
              alias($._variant_pattern_parameters, $.formal_parameters),
              // `` `Tag x ``
              $.value_identifier,
              $.record_pattern,
              $.number,
              $.string,
            ),
          ),
        ),
      ),

    record_pattern: ($) =>
      seq(
        optional($._module_path),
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

    tuple_pattern: ($) => seq("(", commaSep2t(seq(repeat($.decorator), alias($._pattern, $.tuple_item_pattern))), ")"),

    array_pattern: ($) => seq("[|", optional(commaSep1t($._collection_element_pattern)), "|]"),

    list_pattern: ($) => seq("[", optional(commaSep1t($._collection_element_pattern)), "]"),

    _collection_element_pattern: ($) => seq(choice($._pattern, $.spread_pattern), optional($.as_aliasing)),

    spread_pattern: ($) => seq("...", choice($.value_identifier, $.list_pattern, $.array_pattern, $.variant_pattern)),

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
        $.local_open_expression,
        $.variant,
        $.pipe_expression,
      ),

    jsx_opening_element: ($) =>
      prec.dynamic(-1, seq("<", $._jsx_element_name, repeat(field("attribute", $.jsx_attribute)), ">")),

    _jsx_identifier: ($) => alias(choice($.value_identifier, $.module_identifier), $.jsx_identifier),

    nested_jsx_identifier: ($) =>
      prec("member", seq(choice($._jsx_identifier, $.nested_jsx_identifier), ".", $._jsx_identifier)),

    // `<M(X, Y) />` applies a functor
    _jsx_element_name: ($) =>
      seq(
        field("name", choice($._jsx_identifier, $.nested_jsx_identifier)),
        optional(alias($.functor_arguments, $.arguments)),
      ),

    jsx_closing_element: ($) => seq("<", "/", $._jsx_element_name, ">"),

    jsx_self_closing_element: ($) =>
      seq("<", $._jsx_element_name, repeat(field("attribute", $.jsx_attribute)), "/", ">"),

    _jsx_attribute_name: ($) => alias($.value_identifier, $.property_identifier),

    jsx_attribute: ($) =>
      choice(
        seq(optional("?"), $._jsx_attribute_name, optional(seq("=", optional("?"), $._jsx_attribute_value))),
        // `<Foo {...props} />`
        seq("{", $.spread_element, "}"),
      ),

    _jsx_attribute_value: ($) => choice($.primary_expression, $.jsx_expression, $._jsx_element, $.jsx_fragment),

    mutation_expression: ($) => seq($._mutation_lvalue, choice("=", ":=", "#="), $.expression),

    _mutation_lvalue: ($) =>
      choice(
        $.value_identifier,
        $.member_expression,
        $.js_member_expression,
        $.subscript_expression,
        $.pipe_expression,
        $.call_expression,
        $.reference_access,
        $.parenthesized_expression,
      ),

    await_expression: ($) => seq("await", $.expression),

    // A cppo line. The keywords cannot name a method, so `obj#name` is unaffected.
    preprocessor_directive: (_) => token(prec(1, /#[ \t]*(if|ifdef|ifndef|elif|else|endif)([ \t][^\n]*)?/)),

    decorator: ($) => seq("[@", $.decorator_identifier, optional($.decorator_arguments), "]"),

    decorator_arguments: ($) =>
      choice(
        $.expression,
        seq(":", $._type),
        $.declaration,
        repeat1(seq($.declaration, ";")),
        seq($.expression, repeat1(seq(";", optional($.expression)))),
        seq("?", repeat($.decorator), $._pattern, optional(seq("when", $.expression))),
      ),

    subscript_expression: ($) =>
      prec.right(
        "member",
        seq(
          field("object", $.primary_expression),
          choice(
            seq(choice("[", seq(".", "[")), field("index", $.expression), "]"),
            // Bigarray access
            seq(".", "{", commaSep1t(field("index", $.expression)), "}"),
          ),
        ),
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
          choice("##", "#", "##."),
          // `obj##(name)` puts the property in parentheses.
          field(
            "property",
            choice(
              alias(choice($.value_identifier, $.value_identifier_path), $.property_identifier),
              $.parenthesized_expression,
            ),
          ),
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

    for_expression: ($) =>
      seq("for", optional($._extension_suffix), choice($._for_range, seq("(", $._for_range, ")")), $.block),

    _for_range: ($) => seq($.value_identifier, "in", $.expression, choice("to", "downto"), $.expression),

    while_expression: ($) =>
      seq(
        "while",
        optional($._extension_suffix),
        choice(seq($.expression, $.block), prec.dynamic(-2, seq($.parenthesized_expression, $.primary_expression))),
      ),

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
          [$._compare_operator, "binary_compare"],
          [$._concat_operator, "binary_plus"],
          [$._plus_operator, "binary_plus"],
          [$._times_operator, "binary_times"],
          [$._power_operator, "binary_pow"],
          ["/>", "binary_times"],
          ["@", "binary_plus"],
          ["@@", "binary_or"],
          ["&", "binary_and"],
          ["&&", "binary_and"],
          ["||", "binary_or"],
          ["++", "binary_plus"],
          ["^^", "binary_plus"],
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

    // custom operators, classed by their first characters as in OCaml
    // `=>`, `->`, `|>`, `/>` and `</` are left to the grammar
    _compare_operator: (_) =>
      token(
        choice(
          // an escaped operator may be a single character
          /\\[=<>|&$][!$%&*+\-.\/:<=>?@^|~#\\]*/,
          /\\?=([!$%&*+\-.\/:<=@^|~\\][!$%&*+\-.\/:<=>?@^|~\\]*|[>?][!$%&*+\-.\/:<=>?@^|~\\]+)/,
          /\\?<([!$%&*+\-.:<=>?@^|~\\][!$%&*+\-.\/:<=>?@^|~\\]*|\/[!$%&*+\-.\/:<=>?@^|~\\]+)/,
          /\\?\|([!$%&*+\-\/:<=?@^|~\\][!$%&*+\-.\/:<=>?@^|~\\]*|[.>][!$%&*+\-.\/:<=>?@^|~\\]+)/,
          /\\?[>&$][!$%&*+\-.\/:<=>?@^|~\\]+/,
          // `!=` is a fixed operator unless escaped
          /\\!=[!$%&*+\-.\/:<=>?@^|~\\]*/,
        ),
      ),
    // `x^.field` dereferences, so `^.` is not an operator
    // `^^` alone is listed with the fixed operators: it is also two dereferences
    _concat_operator: (_) =>
      token(choice(/\\?(@|\+\+)[!$%&*+\-.\/:<=>?@^|~#\\]+/, /\\?\^[!$%&*+\-\/:<=>?@~#][!$%&*+\-.\/:<=>?@^|~#\\]*/)),
    _plus_operator: (_) =>
      token(
        choice(
          /\\[+\-][!$%&*+\-.\/:<=>?@^|~#\\]*/,
          /\\?\+[!$%&*\-.\/:<=>?@^|~#\\]+/,
          /\\?-([!$%&*+\-.\/:<=?@^|~#\\][!$%&*+\-.\/:<=>?@^|~#\\]*|>[!$%&*+\-.\/:<=>?@^|~#\\]+)/,
        ),
      ),
    _times_operator: (_) =>
      token(
        choice(
          /\\[*\/%][!$%&*+\-.\/:<=>?@^|~#\\]*/,
          /\\?\/([!$%&*+\-.\/:<=?@^|~#\\][!$%&*+\-.\/:<=>?@^|~#\\]*|>[!$%&*+\-.\/:<=>?@^|~#\\]+)/,
          /\\?\*[!$%&+\-.\/:<=>?@^|~#\\][!$%&*+\-.\/:<=>?@^|~#\\]*/,
          /\\?%[!$&*+\-.\/:<=>?@^|~#\\]+/,
        ),
      ),
    _power_operator: (_) => token(choice(/\\?\*\*[!$%&*+\-.\/:<=>?@^|~#\\]+/, /\\?#[<>][!$%&*+\-.\/:<=>?@^|~#\\]*/)),
    _prefix_operator: (_) => token(/\\?[~?!]([!$%&*+\-.\/:<=>?@^|~#]|\\\*)+/),

    coercion_expression: ($) =>
      prec.left(
        "coercion_relation",
        seq(field("left", $.expression), field("operator", ":>"), field("right", $._non_function_inline_type)),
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
          [$._prefix_operator, "unary_not"],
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
            choice(
              $._raw_js_extension,
              $._raw_gql_extension,
              $._simple_extension,
              $._regex_extension,
              // `[%sedlex.regexp? 'a' | 'b']`
              seq($.extension_identifier, "?", $._pattern, optional(seq("when", $.expression))),
              // `[%x: t]` and `[%x: let a: t]`
              seq($.extension_identifier, ":", choice($._inline_type, $.declaration)),
            ),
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
        // `[%bs.raw x => x]`
        alias($._raw_js_function, $.function),
      ),

    _raw_js_function: ($) => seq(field("parameter", $.value_identifier), "=>", field("body", $.value_identifier)),

    _raw_js_quoted_string: ($) =>
      seq($._quoted_string_open, optional(alias($._quoted_string_content, $.raw_js)), $._quoted_string_close),

    _raw_js_string: ($) => alias($.string, $.raw_js),

    _raw_js_template_string: ($) =>
      seq($._js_string_open, alias(repeat($._template_string_content), $.raw_js), $._js_string_close),

    // `module Query = [%graphql]` has no payload.
    _raw_gql_extension: ($) => seq($._raw_gql_identifier, optional(alias($._raw_gql, $.expression_statement))),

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
          optional(choice(alias($.variant_arguments, $.arguments), $.record, $.object, $.block)),
        ),
      ),

    nested_variant_identifier: ($) => seq($._module_path, $.variant_identifier),

    variant_arguments: ($) => seq("(", commaSept(seq($.expression, optional($.type_annotation))), ")"),

    polyvar: ($) => seq($.polyvar_identifier, optional(alias($.variant_arguments, $.arguments))),

    _type_identifier: ($) => choice($.type_identifier, $.type_identifier_path, ".."),

    type_identifier_path: ($) => seq(choice($._module_path, seq($.functor_use, ".")), $.type_identifier),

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
      seq(
        choice($.module_identifier, $.module_identifier_path),
        // `Make {…}` passes a structure without parentheses
        choice(alias($.functor_arguments, $.arguments), repeat1($.block)),
      ),

    functor_arguments: ($) => seq("(", optional(commaSep1t($._functor_argument)), ")"),

    _functor_argument: ($) => choice($.module_expression, $.block),

    // one rule for every `A.B.` prefix, so that the parser forks only after it
    _module_path: ($) => repeat1(seq($.module_identifier, ".")),

    variant_identifier: ($) => /\p{Lu}[\p{L}\p{M}\p{N}_']*/,

    polyvar_identifier: ($) =>
      seq(
        "`",
        choice(/[a-zA-Z0-9_]+/, /\\#[a-z_][a-zA-Z0-9_']*/, seq(optional("\\"), alias($.string, $.polyvar_string))),
      ),

    type_identifier: ($) => choice(/[\p{Ll}_'][\p{L}\p{M}\p{N}_']*/, $._escape_identifier),

    value_identifier: ($) => choice(/[\p{Ll}_][\p{L}\p{M}\p{N}_']*/, $._escape_identifier, $._operator_identifier),

    // `(+)`, `(>>=)`, `(mod)` and `(let.await)` name an operator as a value
    _operator_identifier: (_) =>
      token(
        seq(
          "(",
          /[ \t]*/,
          choice(
            /[!$%&*+\-\/<=>@^|~#?\\][!$%&*+\-.\/:<=>?@^|~#\\]*/,
            /\.[!$%&*+\-\/<=>@^|~#?:][!$%&*+\-.\/:<=>?@^|~#]*/,
            /(let|and)\.[a-zA-Z0-9_!$%&*+\-.\/<=>@^|~#?:\\]+/,
            /(let|and)[$&*+\-\/<=>@^|][!$%&*+\-.\/:<=>?@^|~]*/,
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

    // `x^^` dereferences twice; the lexer reads it as the `^^` operator
    reference_access: ($) => choice(prec("member", seq($.primary_expression, "^")), seq($.primary_expression, "^^")),

    _escape_identifier: ($) => token(choice(seq('\\"', /[^"]+/, '"'), /\\#[\p{L}_][\p{L}\p{M}\p{N}_']*/)),

    module_identifier: ($) => /\p{Lu}[\p{L}\p{M}\p{N}_']*/,

    decorator_identifier: ($) => /[a-zA-Z0-9_\.]+/,

    extension_identifier: ($) => /[\p{L}\p{M}\p{N}_\.]+/,

    // the rest of `let.opt`, `and.&`
    _word: ($) => /[a-zA-Z0-9_!$%&*+\-\/<=>@^|~#?:\\]+/,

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

      // `1l`, `1L`, `1n` and other suffixes for `Int32`, `Int64`, `nativeint` and ppx literals
      const int64 = seq(
        optional(choice("-", "+")),
        choice(decimal_integer_literal, binary_literal, octal_literal, hex_literal),
        /[g-zG-Z]/,
      );

      // ppx literals: `1.5g`
      const float_suffix = seq(decimal_digits, ".", optional(decimal_digits), optional(exponent_part), /[g-zG-Z]/);
      const signed_float_suffix = seq(optional(choice("-", "+")), float_suffix);

      return token(
        choice(hex_literal, decimal_literal, binary_literal, octal_literal, bigint_literal, int64, signed_float_suffix),
      );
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
        seq(
          "\\",
          choice(/[^xuo0-7]/, /[0-7]{1,3}/, /o[0-7]{3}/, /x[0-9a-fA-F]{2}/, /u[0-9a-fA-F]{4}/, /u\{[0-9a-fA-F]+\}/),
        ),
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
