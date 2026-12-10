import UserRepository from "../repositories/user.repository.js";

class UserService {
  async createUser(user) {
    return UserRepository.create(user);
  }

  async getAllUsers() {
    return UserRepository.findAll();
  }

  async getOne(email) {
    return UserRepository.findByEmail(email);
  }
  async getOneById(id){
    return UserRepository.findById(id)
  }

  async updateUserInfo(email, updates) {
    return UserRepository.updateUser(email, updates);
  }

  async deleteUser(email) {
    return UserRepository.deleteByEmail(email);
  }
}

export default new UserService();

