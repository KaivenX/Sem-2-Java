let promise = new Promise((resolve, reject) => {
  // Simulating asynchronous operation using setTimeout
  setTimeout(() => {
    // resolve("Promise is resolved!");
    let age = 15;
    if (age < 21) {
      reject("OHH HELLL NAHHH");
    } else {
      resolve("You can slide Broski");
    }
  }, 2000);
});

console.log(promise); // Promise {<pending>}

//You need to use something called Then and Catch //If you use resolve u have to use Then //If you use reject u have to use Catch
promise
  .then((value) => console.log(value))
  .catch((error) => console.log("Error:", error))
  .finally(() => console.log("Promise is settled!")); //Q: Can you put argument in .finally?
//Technically, you can. But, why? The value will be always undefined.

//Promise Chaining

let promiseChain = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve(1);
  }, 1000);
});
promiseChain
  .then((value) => {
    console.log("First .then() value:", value);
    return value + 1; // Pass the updated value to the next then
  })
  .then((value) => {
    console.log("Second .then() value:", value);
    //Error Propogation - to spread, multiply, or transmit something
    //Meaning you are transmottiong an error mid-way.
    // code:[throw new Error("Error in the second promise"); ]// Toggle this line and you will see first and second .then() value
    // return value + 5;
  })
  .then((finalValue) => { 
    console.log("Final value of last .then() value:", finalValue);
  })
  .catch((error) => console.log("Error:", error)) //If reject() is called , it will jump here
  .finally(() => console.log("Clean-up actions")); //This will run no matter if promise is successful or failed.

//Promise API (Promise.all)

let promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 1 completed");
  }, 2000);
});

let promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 2 completed");
  }, 1000);
});

Promise.all([promise1, promise2])
  .then((values) => console.log(values)) // ['Promise 1 completed', 'Promise 2 completed']
  .catch((error) => console.log("Error:", error));
