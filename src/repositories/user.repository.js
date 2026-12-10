import User from "../models/user.model.js";

class UserRepository {
  async create(user) {
    return User.create(user);
  }

  async findAll() {
    return User.find().sort({ createdAt: -1 });
  }

  async findByEmail(email) {
    return User.findOne({ email: email.trim().toLowerCase() });
  }
async findById(id) {
  return User.findOne({
    _id: id
  });
}

  async updateUser(email, updates) {
    return User.findOneAndUpdate(
      { email: email.trim().toLowerCase() },
      { $set: updates },
      { new: true, runValidators: true },
    );
  }

  async deleteByEmail(email) {
    const result = await User.deleteOne({ email: email.trim().toLowerCase() });
    return result.deletedCount === 1;
  }
}

export default new UserRepository();
