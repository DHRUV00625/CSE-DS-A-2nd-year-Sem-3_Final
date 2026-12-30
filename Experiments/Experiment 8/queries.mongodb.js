use("studentDB");

// Insert 5 students
db.students.insertMany([
  { name: "Priya", age: 21, course: "BTech CSE" },
  { name: "Amit", age: 19, course: "BCA" },
  { name: "Sneha", age: 22, course: "MCA" },
  { name: "Rohit", age: 20, course: "BSc" },
  { name: "Neha", age: 21, course: "BTech IT" }
]);

// Students older than 20
db.students.find({ age: { $gt: 20 } });

// Update a student's age
db.students.updateOne({ name: "Amit" }, { $set: { age: 20 } });

// Delete one student
db.students.deleteOne({ name: "Rohit" });

db.students.find();
