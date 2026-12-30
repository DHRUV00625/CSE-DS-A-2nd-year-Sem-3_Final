
const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(express.static('public'));

mongoose
  .connect('mongodb://localhost:27017/StudentDB')
  .then(() => {
    console.log('Connected to MongoDB (studentDB)');
    runOperations();
  })
  .catch((err) => console.error('Connection error:', err));

  name: String,
  age: Number,
  course: String,
  rollNo: Number,
});

const Student = mongoose.model('Student', studentSchema, 'students');

async function runOperations() {
  try {
    await Student.deleteMany({});

    const studentsData = [
      { name: 'Bhavna', age: 21, course: 'Data Science', rollNo: 102 },
      { name: 'Chirag', age: 22, course: 'IT', rollNo: 103 },
      { name: 'Diya', age: 20, course: 'CSE', rollNo: 104 },
      { name: 'Eshan', age: 23, course: 'AIML', rollNo: 105 },
    ];
    await Student.insertMany(studentsData);
    console.log('\n--- 1. Inserted 5 Student Records ---');
    console.log(await Student.find());

    const olderThan20 = await Student.find({ age: { $gt: 20 } });
    console.log('\n--- 2. Students Older Than 20 ---');
    
    await Student.updateOne({ name: 'Aarav' }, { $set: { age: 24 } });
    console.log("\n--- 3. Updated Aarav's Age to 24 ($set) ---");
    console.log(await Student.findOne({ name: 'Aarav' }));
    await Student.deleteOne({ name: 'Diya' });
    console.log('\n--- 4. Deleted Student (Diya) - Remaining Records ---');
    console.log(await Student.find());
  } catch (err) {
    
}

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

