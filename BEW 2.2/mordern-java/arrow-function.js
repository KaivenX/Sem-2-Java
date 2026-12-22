// Arrow function syntax ( only use const in an arrow function)
const multiply = (a,b) => a * b

// Traditional function syntax
function traditionalMultiply(a, b){
    return a * b
}

// Display all items from an arugument 
const displayAll = (arr) => {
    for(item of arr){
        console.log(item)
    }
}

const phones = ["iPhone","Samsung","Oppo"]
displayAll(phones)

const convertCMtoM = (cm) =>  {
    const m = cm / 100
    return m
}

const lengthOfCarInCm = 300
console.log(convertCMtoM(lengthOfCarInCm))


// Write an arrow function that coverts kgs to lbs then returns the result.

const convertKgtoLbs = (kg) => {
    const lbs = kg * 2.20462
    return lbs;
}

const weightOfDonaldTrump = 108
console.log(convertKgtoLbs(weightOfDonaldTrump))

//Arrow Function in Callbacks
//What are callbacks?
//Example of callbacks

//.filter .map . redece -> Array methods to do specific actions
//.filter -> is to find only the elements that fit the specified criteria
// .map -> is essentially behvaes like a for ... of loop but simpler , it will also create a new array
//.reduce -> Used for calculating total / accumulated of value

const list = [2,4,6,8]
//                       This is callback
const list2 = list.filter(num => num >5)
console.log(list2) // [6,8]

//                              This is callback
const listMultiplied = list.map(num => num * 2)
console.log(listMultiplied)

//Example without arrow funtion in callback
const listSquared = list.map(function(num){
    return num * num
})
console.log(listSquared)

const sum = list.reduce((total , num) => total + num , 0)
console.log(`The result of .reduce is ${sum}`)

// The acumulator value
// The num represent [2 ,4 ,6 ,8]

//I want a product of the array using .reduce method , in arrow function format

const product = list.reduce((total , num) => total * num, 1)
console.log(`The product is ${product}`)