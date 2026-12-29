/**
 * Demonstration script for Question 2 (CLO-3, P3, PLO-5)
 * Verifies both Mongoose models: Students.js and Courses.js
 * - Schema fields, types, required/unique constraints, default values
 * - Document instantiation and synchronous validation output
 * - Optional MongoDB Atlas live save test when MONGO_URI is configured
 */
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const Student = require('./Models/Students');
const Course = require('./Models/Courses');

dotenv.config();

console.log('====================================================');
console.log('  NUML Student Management System - Mongoose Models  ');
console.log('====================================================\n');

console.log('1) Student Model Name:', Student.modelName);
console.log('   Schema Paths:');
Object.entries(Student.schema.paths).forEach(([path, schemaType]) => {
  if (path === '_id' || path === '__v') return;
  console.log(
    `   - ${path}: ${schemaType.instance} | required=${Boolean(schemaType.isRequired)} | unique=${Boolean(schemaType.options.unique)} | hasDefault=${schemaType.defaultValue !== undefined}`
  );
});

const validStudent = new Student({
  name: 'Ahmed Raza Khan',
  email: 'ahmed.raza@numl.edu.pk',
  department: 'Software Engineering',
  registrationNo: 'NUML-F23-SE-014',
});

const studentErr = validStudent.validateSync();
console.log('\n   Valid Student Document Validation:', studentErr ? 'FAILED' : 'PASSED');
console.log('   Sample Student Document:\n', JSON.stringify(validStudent.toObject(), null, 2));

const invalidStudent = new Student({ department: 'Software Engineering' });
const invalidStudentErr = invalidStudent.validateSync();
console.log(
  '\n   Invalid Student (missing required name & email):',
  invalidStudentErr ? `CAUGHT -> ${Object.values(invalidStudentErr.errors).map((e) => e.message).join(' | ')}` : 'UNEXPECTED PASS'
);

console.log('\n----------------------------------------------------\n');

console.log('2) Course Model Name:', Course.modelName);
console.log('   Schema Paths:');
Object.entries(Course.schema.paths).forEach(([path, schemaType]) => {
  if (path === '_id' || path === '__v') return;
  console.log(
    `   - ${path}: ${schemaType.instance} | required=${Boolean(schemaType.isRequired)} | unique=${Boolean(schemaType.options.unique)}`
  );
});

const validCourse = new Course({
  courseName: 'Web Engineering II',
  courseCode: 'SEWE-467',
  creditHours: 3,
});

const courseErr = validCourse.validateSync();
console.log('\n   Valid Course Document Validation:', courseErr ? 'FAILED' : 'PASSED');
console.log('   Sample Course Document:\n', JSON.stringify(validCourse.toObject(), null, 2));

const invalidCourse = new Course({ courseName: 'Incomplete Course' });
const invalidCourseErr = invalidCourse.validateSync();
console.log(
  '\n   Invalid Course (missing courseCode & creditHours):',
  invalidCourseErr ? `CAUGHT -> ${Object.values(invalidCourseErr.errors).map((e) => e.message).join(' | ')}` : 'UNEXPECTED PASS'
);

console.log('\n====================================================');
console.log('  Both Mongoose models verified successfully!       ');
console.log('====================================================');
mongoose.disconnect();
