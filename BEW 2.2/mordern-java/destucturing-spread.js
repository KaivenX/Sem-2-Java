// Object Destructuring
const student = {
    name: "John Doe",
    age:18,
    grade:"Diploma",
    parents:{
        father:"Mark Doe",
        mother:"Jasmine Doe"
    }
}

const name = student.name // The nood way
const {age, grade} = student // The pro way ( destructuring)

//Nested Destructuring
const {parents: {father,mother}} = student
const {parents} = student

console.log(name)
console.log(age)
console.log(grade)
console.log(father)
console.log(mother)
console.log(parents)

//Destructuring Array
const colors =['red','green','blue']
const [firstColor, secondColor, thirdColor] = colors
console.log(firstColor)
console.log(secondColor)
console.log(thirdColor)

//Destructuring Parameters Function
function greetPerson({name,age}){
    console.log(`Hello,${name}. You are ${age} years old.`)
}
const person = {
    name:"Jackie Chan",
    age:67
}
greetPerson(person)

//Write me the above function name it greetPersonWithoutDestructuring, do it the way without destructuring.
//The call of the fumctiom has to be the same , only passing person as an entire object varible in.
const greetPersonWithoutDestructuring = (person) => [
    console.log(`Hello,${person.name}. You are ${person.age} years old.`)
]
    
 greetPersonWithoutDestructuring(person)

 // Default values with Destructuring
 const car = {
    brand: "Toyota", 
    model: "Camry",
    color:"blue" //You can try commenting this line (higher priorities than just having it in the Destucturing method)
 }

 const {brand, model, color = 'white'} = car
console.log(color)

//You can do the same thing with arrays 
const shoes = ["Air Jordan" , "Air Force"]
const [firstShoes, secondShoes, thirdShoes = "Speedcat"] = shoes
console.log(thirdShoes)