function LogClass(constructor: Function) {
  console.log(constructor.name);
}

function LogMethod(target: Object, key: string, descriptor: PropertyDescriptor) {
  console.log(key);
}

@LogClass
class Plane {
  private id: number;

  constructor(id: number) {
    this.id = id;
  }

  @LogMethod
  getId() {
    return this.id;
  }
}

// Пример вызова
const p = new Plane(10);
console.log(p.getId());