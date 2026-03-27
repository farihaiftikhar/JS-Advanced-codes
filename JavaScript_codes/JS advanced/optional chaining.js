//First Object
const employee1={
    Name: "Ahmed",
    Salary: 15000,
    Developer:{
      Software: "Frontend"
    } 
};
console.log(employee1.Name, employee1.Salary, employee1.Developer.Software);
//Second Object
const employee2={
    Name: "Ali",
    Salary: 15000,
};
console.log(employee2.Name, employee2.Salary);
//optional chaining
console.log(employee2.Developer?.Software);