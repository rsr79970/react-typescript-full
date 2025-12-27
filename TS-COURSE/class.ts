class Anime {
  name: string;
  looked: number;

  constructor(name: string, looked: number) {
    this.name = name;
    this.looked = looked;
  }

  public getInfo(): string {
    return `${this.name}-${this.looked}`;
  }

  // private method

  private getPrivate(): string {
    return `${this.name}-${this.looked}`;
  }

  anything() {
    this.getPrivate();
  }

  //protected
  protected getBus(): string {
    return `${this.name}-${this.looked}`;
  }
}
class Bus extends Anime {
  constructor(name: string, looked: number) {
    super(name, looked);
  }

  test() {
    return this.getBus();
  }
}

new Anime("Demon Slayer", 1000000).getInfo();