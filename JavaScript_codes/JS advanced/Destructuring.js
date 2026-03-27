// First Object
const student1 = {
  name: "Sara",
  age: 21,
};

// Destructuring
const { name: name1, age: age1 } = student1;

console.log(`${name1} is ${age1} years old`);

// Second Object
const student2 = {
  name: "Alina",
  age: 23,
  address: {
    city: "Gujrat"
  }
};

// Destructuring
const { name: name2, age: age2, address: { city: city2 } } = student2;

console.log(`${name2} is ${age2} years old and lives in ${city2}`);

