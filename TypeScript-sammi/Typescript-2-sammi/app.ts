const salary: number = 10000
const bonus: number = 5000

const totalSalary: number | string = salary + bonus
console.log(totalSalary);

// boolean
let isMarried: boolean = false

// functions

function logger() {
  console.log('Logging...')
}
logger()

const checkAdult = (age: number): boolean => {
  if (age >= 18) {
    return true
  }

  return false
}
const isAdult = checkAdult(20)
console.log(isAdult)

function getName(firstName: string, lastName: string): string {
  return `Hello ${firstName} ${lastName}`
}
getName('Saidamir', 'Rustamov')


// let value: null = null

// if (value === null) {
//   console.log("value is null");
// }
