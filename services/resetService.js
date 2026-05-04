const crypto = require("crypto");

module.exports = (db, UserRepo, ResetRepo) => ({
  forgotPassword(email) {
    if (!email) throw new Error("Email is required");

    const user = UserRepo.findByEmail(email);
    if (!user) throw new Error("No account found with that email");

    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 3600000).toISOString();

    ResetRepo.create(email, token, expiresAt);

    return { message: "Reset token generated", token };
  },

  resetPassword(token, newPassword) {
    if (!token || !newPassword) throw new Error("Token and new password are required");

    const reset = ResetRepo.findByToken(token);
    if (!reset) throw new Error("Invalid or expired reset token");

    const user = UserRepo.findByEmail(reset.email);
    if (!user) throw new Error("User not found");

    const bcrypt = require("bcryptjs");
    const hashed = bcrypt.hashSync(newPassword, 10);
    UserRepo.updatePassword(user.id, hashed);

    ResetRepo.removeByEmail(reset.email);

    return { message: "Password reset successfully" };
  },
});
