type TypeIsNumber<T> = T extends number ? 'yes' : 'no'

type Type1 = TypeIsNumber<number>
type Type2 = TypeIsNumber<string>

type TypeBrand = 'BMW' | 'Mercedes' | 'MClaren'
type TypeBrandPrice = '$100000' | '$40000' | '$50000'

type TypeCar = `${TypeBrand} ${TypeBrandPrice}`

const cars: TypeCar = 'BMW $100000'
const typecar: TypeCar = 'MClaren $100000'