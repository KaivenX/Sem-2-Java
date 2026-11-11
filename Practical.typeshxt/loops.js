//for loop
for (let i = 1; i <= 5; i++) {
    console.log(i)
}

//same same but different

for (let i = 1; i < 6; i++) {
    console.log(i)
}

//while loop
let pushup = 0;

while (pushup <= 20) {
    pushup ++;
    if (pushup == 21) {
        break;
    }
    console.log(pushup);
}

/// same same but different

let uppush = 1;

while (uppush <= 20) {
    // console.log(pushup);
    uppush++;
}


///Loops with arrays

//This is an example of an array for...of loop
let fruits = ["Apple","Banana","Orange"]
for(let fruit of fruits){
    console.log(fruit)
}

//Loops with Objects 
const user = {name: "Alex", role: "Admin"}
Object.values(user).forEach((prop) => {
    console.log(prop)
})

//More similar version to for ... of
for(const [key , value] of Object.entries(user)){
    console.log(`${key}: ${value}`)
}

//Array of Objects Interaction with Loops

const listOfUser = [
    {
        name: "Alex",
        age: "27",
        role: "Senior Software Developer",
        experience: 60,
    },
    {
        name: "James",
        age: "24",
        role: "Network Engineer",
        experience: 24,
    },
    {
        name: "Alicia",
        age: "22",
        role: "Software Developer",
        experience: 26,
    },
];

// same same but different

// const listOfUser = [
//     {
//         name: "Alex",
//         age: "27",
//         role: "Senior Software Developer",
//         experience_years :"5 years and ",
//         experience_months : "5 months"
//     },
//     {
//         name: "James",
//         age: "24",
//         role: "Network Engineer",
//         experience_years: "2 years ",
//         experience_months : "2 months"
//     },
//     {
//         name: "Alicia",
//         age: "22",
//         role: "Software Developer",
//         experience_years: "2 years",
//         experience_months : "2 months"
//     },
// ]

//Output the  user's name, age, role and experience
// for(const user of listOfUser){
//     console.log(`This user's name is ${user.name}`)
//     console.log(`This user is ${user.age} years old`)
//     console.log(`This user's role is ${user.role}`)
//     console.log(`This user has ${user.experience} months of experience`)
// }

//Modify the code above, feel free to add anythinng , but i want the 
// amount of experience displayed to be listed as years and months

// for(const user of listOfUser){
//     console.log(`This user's name is ${user.name}`)
//     console.log(`This user is ${user.age} years old`)
//     console.log(`This user's role is ${user.role}`)
//     console.log(`This user has ${user.experience_years} and ${user.experience_months} of experience`)
// }

//same same but different

for(const user of listOfUser){
    const years = Math.floor(user.experience / 12)
    const months = user.experience % 12

    console.log(`This user's name is ${user.name}`)
    console.log(`This user is ${user.age} years old`)
    console.log(`This user's role is ${user.role}`)
        if (months == 0) {
        console.log(`This user has ${years} years of experience`);
    } else {
        console.log(`This user has ${years} years and ${months} months of experience`);
    }
}