//////////////////////1//////////////

let promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("done");
  }, 2000);
});
promise
  .then((value) => console.log(value))
  .catch((error) => console.log("Error:", error));

////////////////////2/////////////////
let promiseChain = new Promise((resolve) => {
  setTimeout(() => resolve(1));
});

promiseChain
  .then((value) => {
    console.log("First .then() value:", value);
    return value + 2;
  })
  .then((value) => {
    console.log("Second .then() value:", value);
    return value * 3;
  })
  .then((finalValue) => {
    console.log("Final value of last .then():", finalValue);
  })
  .catch((error) => console.log("Error:", error));

////////////////////3///////////////

let promiseWithPossibleFailure = new Promise((resolve, reject) => {
  setTimeout(() => {
    const maybeFail = true; /// Change here either its true or false
    if (maybeFail) {
      reject("Promise failed");
    } else {
      resolve("Promise succeeded");
    }
  });
});

promiseWithPossibleFailure
  .then((value) => console.log(value))
  .catch((error) => console.log("Error: ", error));
