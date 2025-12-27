interface ICar {
  id: number
  name: string
  price: number
  yearBuilt: number
}

interface ICarCreate extends Omit<ICar, 'id'> { }
const car:ICarCreate = {
  name: 'BMW',
  price: 1000000,
  yearBuilt: 2022
}

interface ICarId extends Pick<ICar, 'id'> { }
const carId: ICarId = {
  id:1
}

interface IOptionalCar extends Partial<ICar> { }
const carOption: IOptionalCar = { }

interface IReadonlyCar extends Readonly<ICar> { }
// const carRead: IReadonlyCar = { }

type TypeCarRecord = Record<'name' | 'price', string | number>
const carRecord: TypeCarRecord = {
  name: "Umid",
  price: 0
}

interface RequiredCar extends Required<ICar> { } // делает все поля обезательным

// type TypeGetName = () => string
// type Return = ReturnType<TypeGetName>

type TypeExtract = Extract<'max' | 'andrey', 'andrey' | 'misha'>
type TypeExclude = Exclude<'max' | 'andrey', 'andrey' | 'misha'>
type NotNull =NonNullable<string | number | null | undefined >