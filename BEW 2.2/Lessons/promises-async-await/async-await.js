/// What is Async/Await?
/// Syntactic sugar over Promises -> Basically it makes Promises easier
/// No new functionality, just simpler usages.

async function asyncFunction() {
  let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 1 resolved");
    }, 2000);
  });

  let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 2 resolved");
    }, 1000);
  });

  try {
    //The "await" keyword waits for the promise to be resolved
    let result1 = await promise1; // Essentially acts like  .then() 
    // // await (your code will wait for this like that uses await to be done first before executing the next line)
    let result2 = await promise2; // Essentially acts like  .then()
    console.log(result1); //Promise 1 resolved
    console.log(result2); //Promise 2 resolved
    let combinedPromnise = await Promise.all([promise1,promise2])
    console.log(combinedPromnise)
  } catch (error) {
    console.log("Error:", error);
  }
}
asyncFunction();
