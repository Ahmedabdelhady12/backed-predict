const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../config/index");

module.exports = (db, UserRepo, StudentRepo, DoctorRepo) => ({
  async register({ email, password, role, name }) {
    if (!email || !password || !role || !name) {
      throw new Error("email, password, role, and name are required");
    }
    if (!["student", "doctor"].includes(role)) {
      throw new Error("role must be 'student' or 'doctor'");
    }

    const existing = UserRepo.findByEmail(email);
    if (existing) {
      throw new Error("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const registerTx = db.transaction(() => {
      const user = UserRepo.create({ email, password: hashedPassword, role, name });

      if (role === "student") {
        const studentId = "STU-" + Date.now();
        StudentRepo.create({ user_id: user.id, name, email, student_id: studentId });
      } else {
        DoctorRepo.create({ user_id: user.id, name, email });
      }

      return user;
    });

    const user = registerTx();
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, config.jwtSecret, { expiresIn: "1h" });

    return { token, user: { id: user.id, email: user.email, name: user.name, role: user.role } };
  },

  async login({ email, password }) {
    if (!email || !password) {
      throw new Error("email and password are required");
    }

    const user = UserRepo.findByEmail(email);
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("Invalid email or password");
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, config.jwtSecret, { expiresIn: "1h" });
    return { token, user: { id: user.id, email: user.email, name: user.name, role: user.role } };
  },

  getProfile(userId) {
    const user = UserRepo.findById(userId);
    if (!user) throw new Error("User not found");

    const profile = { ...user };
    if (user.role === "student") {
      const student = StudentRepo.findByUserId(user.id);
      if (student) profile.student = student;
    } else if (user.role === "doctor") {
      const doctor = DoctorRepo.findByUserId(user.id);
      if (doctor) profile.doctor = doctor;
    }

    return profile;
  },

  updateProfile(userId, data) {
    const { name, email, phone, bio, title, department, image } = data;
    if (!name && !email && !phone && !bio && !title && !department && image === undefined) {
      throw new Error("At least one field is required");
    }

    if (name || email || image !== undefined) {
      UserRepo.updateProfile(userId, { name: name || '', email: email || '', image });
    }

    const user = UserRepo.findById(userId);
    if (user.role === 'doctor') {
      const doctorData = {};
      if (name) doctorData.name = name;
      if (email) doctorData.email = email;
      if (phone) doctorData.phone = phone;
      if (bio) doctorData.bio = bio;
      if (title) doctorData.title = title;
      if (department) doctorData.department = department;
      if (Object.keys(doctorData).length > 0) {
        const doctor = DoctorRepo.findByUserId(userId);
        if (doctor) DoctorRepo.update(doctor.id, doctorData);
      }
    } else if (user.role === 'student') {
      const studentData = {};
      if (name) studentData.name = name;
      if (email) studentData.email = email;
      if (phone) studentData.phone = phone;
      if (Object.keys(studentData).length > 0) {
        const student = StudentRepo.findByUserId(userId);
        if (student) StudentRepo.update(student.id, studentData);
      }
    }

    return this.getProfile(userId);
  },

  updateImage(userId, imageData) {
    UserRepo.updateImage(userId, imageData);
    return UserRepo.findById(userId);
  },

  async changePassword(userId, { currentPassword, newPassword }) {
    if (!currentPassword || !newPassword) throw new Error("currentPassword and newPassword are required");

    const user = UserRepo.findById(userId);
    if (!user) throw new Error("User not found");

    const fullUser = UserRepo.findByEmail(user.email);
    const isMatch = await bcrypt.compare(currentPassword, fullUser.password);
    if (!isMatch) throw new Error("Current password is incorrect");

    const hashed = await bcrypt.hash(newPassword, 10);
    UserRepo.updatePassword(user.id, hashed);
  },
});
