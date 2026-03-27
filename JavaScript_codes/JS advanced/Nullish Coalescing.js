// Object
const user = {
  name: "Fariha",
  age: null,
  contact: {
    email: "fariha@gmail.com"
  },
  address: {
    city: "Gujrat"
  }
};

// Display result of object
console.log("Name:", user.name ?? "No Name");

console.log("Age:", user.age ?? "Not Provided");

console.log("Email:", user.contact?.email ?? "No Email");

console.log("City:", user.address?.city ?? "No City");

console.log("Country:", user.address?.country ?? "Not Available");