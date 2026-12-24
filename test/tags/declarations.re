module Shapes = {
//     ^ definition.module
  type shape = Circle;
//     ^ definition.type
//             ^ definition.constructor
  let zero = 0;
//    ^ definition.variable
};

class counter = {
//    ^ definition.class
  pub bump = 1;
//    ^ definition.method
};

class type countable = {pub bump: int};
//         ^ definition.interface
