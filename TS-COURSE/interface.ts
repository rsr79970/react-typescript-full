interface IUserAge { 
  age: number
}

interface IUser1 extends IUserAge {
  name: string
  email?: string
}

type TypePerson = {
  age: number
}

type TypeUser = {
  name: string,
  email: string,
} & TypePerson // | TypePerson

const user2: IUser1 = {
  email: "umid@gmail.com",
  name: "umid",
  age: 15
}

const users: IUser1[] = [
  {
    name: 'Muhammadamin',
    age: 16,
  },
]