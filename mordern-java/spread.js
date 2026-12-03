//Spread Operator
const nums1 = [1,2,3]
const nums2 = [4,5,6,]
const nums3 = [...nums1 , ...nums2]
console.log(nums3) //[1,2,3,4,5,6]

const numsWithoutSpread = [nums1, nums2]
console.log(numsWithoutSpread) // [[1,2,3],[4,5,6]]

//Spread Operator with Objects
const person = {
    name: "John Doe",
    age:18
}
const student = {
    ...person,
    grade: "Diploma"
}
console.log(student)//{name:"John Doe," age:18, grade:Diploma}

const studentWithoutSpread = {
    person,
    gerde:"Diploma"
}
console.log(studentWithoutSpread)
