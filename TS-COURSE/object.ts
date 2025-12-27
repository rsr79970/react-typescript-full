type TypeUser1 = {
  name: string
  age: number
}

type TypeAddress = {
  city: string
  country: string
}

const user1:TypeUser1 = {
  name: "Muhammadamin",
  age: 16
}

const address: TypeAddress = {
  city: 'Tashlent',
  country: 'Uzbekistan'
}

let common: TypeUser1 & TypeAddress

common = {
  ...address, ...user1
}