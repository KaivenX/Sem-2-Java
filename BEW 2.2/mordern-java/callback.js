function greet(callback){  //Doesnt matter what you name the "callback" it can be "somethingElse"
    console.log("Hello!")
        callback(); // here we are calling back the function passed as an argument
}
//Notice how Hello will be outputted first, followed by what we passed in as an arugment below
//Think of ot essentially as calling an argument passed in as a function, that is a callback.
greet(function sayName(){
    console.log("John Doe")
})
// Outputs:
//Hello!
//John Doe

function outsideCalledFunction(passFunctionHere){
    console.log("This is a normal console log from the native functuion itself")
    passFunctionHere() //Here , we call the function that id passed in
}

function insideFunction1(){
    console.log("This is from the first insideFunction")
}

function insideFunction2(){
    console.log("This is from the second insideFunction")
}
outsideCalledFunction(insideFunction1)
outsideCalledFunction(insideFunction2)