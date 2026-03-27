// Arrow Function
const show = (a, b, c) => {
  console.log(`${a}, ${b}, ${c}`);
};

// Array
const Subjects = ["English", "Urdu", "Maths"];
const [Subject, ...rest] = Subjects;

console.log(`${Subject} - ${rest}`);

// Object
const student = {
  name: "Ali",
  age: 21
};

const { name, ...others } = student;

console.log(`${name} - ${others.age}`);

// Function call
show(10, 20, 30);