import Intervention from "../models/intervention.model.js";

class InterventionService {
  create(data) {
    return Intervention.create(data);
  }

  getAll() {
    return Intervention.find()
      .populate({
        path: "client",
        match: { role: "Client" },
        select: "first_name last_name email role",
      })
      .populate({
        path: "technicien",
        select: "first_name last_name email role",
      })
      .populate({
        path: "site",
        populate: {
          path: "client",
          select: "first_name last_name email role",
        },
      });
  }

  getMy(id) {
    return Intervention.find({technicien: id})
      .populate({
        path: "client",
        match: { role: "Client" },
        select: "first_name last_name email role",
      })
      .populate({
        path: "technicien",
        select: "first_name last_name email role",
      })
      .populate({
        path: "site",
        populate: {
          path: "client",
          select: "first_name last_name email role",
        },
      });
  }

  getById(id) {
    return Intervention.findById(id);
  }

  updateById(id, updates) {
    return Intervention.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
  }

  deleteById(id) {
    return Intervention.findByIdAndDelete(id);
  }
}

export default new InterventionService();
