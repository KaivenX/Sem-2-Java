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


// Wriet an arrow function that coverts kgs to lbs then returns the result.

const convertKgtoLbs = (kg) => {
    const lbs = kg * 2.20462
    return lbs;
}

const weightOfDonaldTrump = 108
console.log(convertKgtoLbs(weightOfDonaldTrump))
