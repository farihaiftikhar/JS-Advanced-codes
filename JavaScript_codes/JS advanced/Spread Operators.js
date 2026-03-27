// combined Arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const merged = [...arr1, ...arr2];

console.log(merged);

// Object
const student = {
     name: "Amna",
     marks: 21 };

//copy student object in newStudent
const newStudent = { ...student };

// Copy student object for the same name and updation of marks
const updatedStudent = { ...student, marks: 22 };

//update both name and marks
newStudent.name =  "Ali";
newStudent.marks = 25;

//Display
console.log(student.marks);       // 21
console.log(updatedStudent);     // updated object
console.log(newStudent.name, newStudent.marks); // Ali 25 