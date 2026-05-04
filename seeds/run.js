const bcrypt = require("bcryptjs");

function runSeeds(db) {
  const count = db.prepare("SELECT COUNT(*) as count FROM users").get();
  if (count.count > 0) {
    console.log("  Seeds skipped (database already has data)");
    return;
  }

  console.log("  Running seeds...");

  const seedStudents = require("./seed_students");
  const seedDoctors = require("./seed_doctors");
  const seedInstructors = require("./seed_instructors");
  const seedCourses = require("./seed_courses");
  const seedDepartments = require("./seed_departments");
  const seedPrograms = require("./seed_programs");
  const seedEnrollments = require("./seed_enrollments");

  const UserRepo = require("../repositories/userRepository")(db);
  const StudentRepo = require("../repositories/studentRepository")(db);
  const DoctorRepo = require("../repositories/doctorRepository")(db);
  const InstructorRepo = require("../repositories/instructorRepository")(db);
  const CourseRepo = require("../repositories/courseRepository")(db);
  const DepartmentRepo = require("../repositories/departmentRepository")(db);
  const ProgramRepo = require("../repositories/programRepository")(db);
  const EnrollmentRepo = require("../repositories/enrollmentRepository")(db);

  const seedTx = db.transaction(() => {
    // Seed departments first (programs reference them)
    for (const dept of seedDepartments) {
      DepartmentRepo.create(dept);
    }

    // Seed programs
    for (const prog of seedPrograms) {
      ProgramRepo.create(prog);
    }

    // Seed doctors (users + doctor profiles)
    for (const doc of seedDoctors) {
      const hashedPw = bcrypt.hashSync("123456", 10);
      const user = UserRepo.create({ email: doc.email, password: hashedPw, role: "doctor", name: doc.name, image: doc.image });
      DoctorRepo.create({ user_id: user.id, name: doc.name, email: doc.email, phone: doc.phone, title: doc.title, department: doc.department, bio: doc.bio });
    }

    // Seed students (users + student profiles)
    for (const stu of seedStudents) {
      const hashedPw = bcrypt.hashSync("123456", 10);
      const user = UserRepo.create({ email: stu.email, password: hashedPw, role: "student", name: stu.name, image: stu.image });
      StudentRepo.create({ user_id: user.id, name: stu.name, email: stu.email, student_id: stu.student_id, phone: stu.phone, program: stu.program, year: stu.year, gpa: stu.gpa, status: stu.status, address: stu.address, department_id: stu.department_id, program_id: stu.program_id });
    }

    // Seed instructors (no user account)
    for (const inst of seedInstructors) {
      InstructorRepo.create(inst);
    }

    // Seed courses
    for (const course of seedCourses) {
      CourseRepo.create(course);
    }

    // Seed enrollments
    for (const enr of seedEnrollments) {
      EnrollmentRepo.create(enr);
    }
  });

  seedTx();
  console.log("  Seeds complete: 5 departments, 5 programs, 2 doctors, 5 students, 4 instructors, 6 courses, enrollments");
}

module.exports = runSeeds;
