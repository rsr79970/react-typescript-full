export interface IGeo {
  lat: number;
  lng: string;
}

export interface IAddress {
  street: string;
  city: string;
  zipcode: string;
  suite: string;
  geo: IGeo;
}

export interface IUser {
  id: number;
  name: string;
  email: string;
  address: IAddress;
}

export interface ITodo {
  id: number;
  title: string;
  completed: boolean;
}