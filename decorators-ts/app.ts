@classDec
class Demo {
  private _surname!: string;

  @fieldDec
  name: string = "Test";

  @isString
  set surname(value: string) {
    this._surname = value;
  }

  @Max(10)
  exec(a: number) {
    console.log("EXEC:", a);
  }
}

//✅ CLASS DECORATOR

function classDec<T extends new (...args: any[]) => any>(
  target: T,
  context: ClassDecoratorContext
) {
  console.log("✅ Class decorator init:", context.name);
}

//✅ FIELD DECORATOR

function fieldDec<This>(
  target: undefined,
  context: ClassFieldDecoratorContext<This, string>
) {
  console.log("✅ Field decorator init:", context.name);

  return function (initialValue: string) {
    console.log("✅ Field init function:", initialValue);
    return initialValue.toUpperCase();
  };
}

//✅ SETTER DECORATOR

function isString<This>(
  target: (this: This, value: string) => void,
  context: ClassSetterDecoratorContext<This, string>
) {
  console.log("✅ Setter decorator init:", context.name);
  context.addInitializer(() => {
    console.log('Initializer')
  })
  return function (this: This, value: string) {
    if (typeof value !== "string") {
      throw new Error("❌ Не строка");
    }

    console.log("✅ Setter called with:", value);
    return target.call(this, value.trim());
  };
}

//✅ METHOD DECORATOR

function methodDec<This, Args extends any[], Return>(
  target: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<
    This,
    (this: This, ...args: Args) => Return
  >
) {
  console.log("✅ Method init:", context.name);

  return function (this: This, ...args: Args): Return {
    console.log("✅ Method called:", context.name);
    return target.call(this, ...args);
  };
}

//✅ DECORATOR FACTORY

function Max(num: number) {
  return function <This, Args extends [number], Return>(
    target: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext<
      This,
      (this: This, ...args: Args) => Return
    >
  ) {
    console.log("✅ Max init:", num);

    return function (this: This, ...args: Args): Return {
      if (args[0] > num) {
        throw new Error(`❌ Значение больше ${num}`);
      }

      return target.call(this, ...args);
    };
  };
}

//✅ TEST

const demo = new Demo();

demo.surname = "  Ivanov  ";
demo.exec(1); // ✅ OK
demo.surname = 1 as unknown as string;
// demo.exec(20); // ❌ Ошибка
