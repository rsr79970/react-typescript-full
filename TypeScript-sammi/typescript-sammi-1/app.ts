const fullName: string = "Shashvar";
const isMerried: boolean = false;
const age: number = 15;

console.log(fullName, isMerried, age);

interface ICar {
  cars: number
  types: {
    Mercedes?: boolean;
    BMW?: boolean
  }
}

const MyCars: ICar = {
  cars: 10,
  types: {
    BMW: true,
    Mercedes: false
  }
}

console.log(MyCars)