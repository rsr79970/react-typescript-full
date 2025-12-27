function generic<T>(args: T): T {
  return args;
}

generic<number>(1);
generic<string>("Hello");

const generic2 = <T>(args: T): T => {
  return args;
};
generic2<number>(1);
generic2<string>("1");

class AnimeGeneric<T> {
  private name: T;

  constructor(name: T) {
    this.name = name;
  }

  getName(): T {
    return this.name;
  }
}

new AnimeGeneric<string>("Demon Slayer");
new AnimeGeneric<string>("Naruto");
new AnimeGeneric<number>(100);

interface IPair<K, V> { 
  key: K
  value: V
}

const pair1: IPair<string, number> = {
  key: 'Hello World',
  value: 1
}

const pair2: IPair<string, boolean> = {
  key: 'Hello World',
  value: true
}

type TypeLenght = {
  lenght: number
}

function getNameLength<T extends TypeLenght>(entity: T): number {
  return entity.lenght
}