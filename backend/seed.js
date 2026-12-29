const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Student = require('./Models/Students');
const Course = require('./Models/Courses');

dotenv.config();

const sampleStudents = [
  {
    name: 'Ahmed Raza Khan',
    email: 'ahmed.raza@numl.edu.pk',
    department: 'Software Engineering',
    registrationNo: 'NUML-F23-SE-014',
  },
  {
    name: 'Ayesha Siddiqui',
    email: 'ayesha.siddiqui@numl.edu.pk',
    department: 'Software Engineering',
    registrationNo: 'NUML-F23-SE-021',
  },
  {
    name: 'Hamza Tariq',
    email: 'hamza.tariq@numl.edu.pk',
    department: 'Computer Science',
    registrationNo: 'NUML-F23-CS-009',
  },
  {
    name: 'Zainab Fatima',
    email: 'zainab.fatima@numl.edu.pk',
    department: 'Artificial Intelligence',
    registrationNo: 'NUML-F23-AI-005',
  },
];

const sampleCourses = [
  {
    courseName: 'Web Engineering II',
    courseCode: 'SEWE-467',
    creditHours: 3,
  },
  {
    courseName: 'Software Architecture & Design',
    courseCode: 'SE-412',
    creditHours: 3,
  },
  {
    courseName: 'Database Systems Lab',
    courseCode: 'CS-321L',
    creditHours: 1,
  },
  {
    courseName: 'Cloud Native Computing',
    courseCode: 'SE-445',
    creditHours: 3,
  },
  {
    courseName: 'Machine Learning Fundamentals',
    courseCode: 'AI-310',
    creditHours: 4,
  },
  {
    courseName: 'Software Quality Engineering',
    courseCode: 'SE-428',
    creditHours: 3,
  },
];

async function seedDatabase() {
  if (
    !process.env.MONGO_URI ||
    process.env.MONGO_URI.includes('<username>') ||
    process.env.MONGO_URI.includes('<password>') ||
    process.env.MONGO_URI.includes('<db_password>')
  ) {
    console.error('Please configure a valid MONGO_URI in backend/.env before seeding.');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB Atlas.');

    await Student.deleteMany({});
    await Course.deleteMany({});

    const createdStudents = await Student.insertMany(sampleStudents);
    const createdCourses = await Course.insertMany(sampleCourses);

    console.log(`Seeded ${createdStudents.length} students and ${createdCourses.length} courses.`);
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
}

seedDatabase();
