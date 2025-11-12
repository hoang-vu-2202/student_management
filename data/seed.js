const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Student = require('../models/Student');
const connectDB = require('../config/db');

dotenv.config();

const sampleStudents = [
  {
    studentId: 'SV001',
    fullName: 'Nguyễn Văn A',
    email: 'nva@example.com',
    class: 'D20CQCN01',
    faculty: 'Công nghệ thông tin',
    phone: '0912345678',
    gpa: 3.5
  },
  {
    studentId: 'SV002',
    fullName: 'Trần Thị B',
    email: 'ttb@example.com',
    class: 'D20CQCN02',
    faculty: 'Công nghệ thông tin',
    phone: '0912345679',
    gpa: 3.2
  },
  {
    studentId: 'SV003',
    fullName: 'Lê Văn C',
    email: 'lvc@example.com',
    class: 'D20CQDT01',
    faculty: 'Điện - Điện tử',
    phone: '0912345680',
    gpa: 3.8
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await Student.deleteMany({});
    console.log('Cleared student collection');
    
    // Insert sample data
    const createdStudents = await Student.insertMany(sampleStudents);
    console.log('Inserted sample data:', createdStudents);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
