import mongoose from "mongoose";
import InterventionService from "../services/intervention.service.js";

const validStatuses = ["pending", "in_progress", "completed", "cancelled"];

function isValidLocation(location) {
  const coordinates = location?.coordinates;
  return (
    Array.isArray(coordinates) &&
    coordinates.length === 2 &&
    coordinates.every((value) => typeof value === "number" && Number.isFinite(value)) &&
    coordinates[0] >= -180 && coordinates[0] <= 180 &&
    coordinates[1] >= -90 && coordinates[1] <= 90
  );
}

class InterventionController {
  create = async (req, res) => {
    const { location, technicien, site, client, status } = req.body ?? {};
    if (!isValidLocation(location)) {
      return res.status(400).json({
        message: "location.coordinates must contain [longitude, latitude] within valid ranges",
      });
    }

    for (const [field, value] of Object.entries({ technicien, site, client })) {
      if (!mongoose.isValidObjectId(value)) {
        return res.status(400).json({ message: `${field} must be a valid id` });
      }
    }
    if (status !== undefined && !validStatuses.includes(status)) {
      return res.status(400).json({
        message: `status must be one of: ${validStatuses.join(", ")}`,
      });
    }

    try {
      const intervention = await InterventionService.create({
        location: { type: "Point", coordinates: location.coordinates },
        technicien,
        site,
        client,
        ...(status !== undefined && { status }),
      });
      return res.status(201).json({ message: "Intervention created", intervention });
    } catch (error) {
      if (error?.name === "ValidationError" || error?.name === "CastError") {
        return res.status(400).json({ message: error.message });
      }
      console.error("Failed to create intervention:", error);
      return res.status(500).json({ message: "Could not create intervention" });
    }
  };

  getAll = async (_req, res) => {
    try {
      const interventions = await InterventionService.getAll();
      return res.status(200).json({ interventions });
    } catch (error) {
      console.error("Failed to get interventions:", error);
      return res.status(500).json({ message: "Could not get interventions" });
    }
  };

  getById = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid intervention id" });
    }
    try {
      const intervention = await InterventionService.getById(id);
      if (!intervention) {
        return res.status(404).json({ message: "Intervention not found" });
      }
      return res.status(200).json({ intervention });
    } catch (error) {
      console.error("Failed to get intervention:", error);
      return res.status(500).json({ message: "Could not get intervention" });
    }
  };


  getMy = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid technician id" });
    }
    try {
      const interventions = await InterventionService.getMy(id);
      return res.status(200).json({ interventions });
    } catch (error) {
      console.error("Failed to get technician interventions:", error);
      return res.status(500).json({ message: "Could not get technician interventions" });
    }
  };

  update = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid intervention id" });
    }

    const body = req.body ?? {};
    const updates = {};
    for (const field of ["technicien", "site", "client"]) {
      if (body[field] !== undefined) {
        if (!mongoose.isValidObjectId(body[field])) {
          return res.status(400).json({ message: `${field} must be a valid id` });
        }
        updates[field] = body[field];
      }
    }
    if (body.location !== undefined) {
      if (!isValidLocation(body.location)) {
        return res.status(400).json({
          message: "location.coordinates must contain [longitude, latitude] within valid ranges",
        });
      }
      updates.location = { type: "Point", coordinates: body.location.coordinates };
    }
    if (body.status !== undefined) {
      if (!validStatuses.includes(body.status)) {
        return res.status(400).json({
          message: `status must be one of: ${validStatuses.join(", ")}`,
        });
      }
      updates.status = body.status;
    }
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Provide at least one intervention field to update" });
    }

    try {
      const intervention = await InterventionService.updateById(id, updates);
      if (!intervention) {
        return res.status(404).json({ message: "Intervention not found" });
      }
      return res.status(200).json({ message: "Intervention updated", intervention });
    } catch (error) {
      if (error?.name === "ValidationError" || error?.name === "CastError") {
        return res.status(400).json({ message: error.message });
      }
      console.error("Failed to update intervention:", error);
      return res.status(500).json({ message: "Could not update intervention" });
    }
  };

  delete = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid intervention id" });
    }
    try {
      const intervention = await InterventionService.deleteById(id);
      if (!intervention) {
        return res.status(404).json({ message: "Intervention not found" });
      }
      return res.status(200).json({ message: "Intervention deleted", intervention });
    } catch (error) {
      console.error("Failed to delete intervention:", error);
      return res.status(500).json({ message: "Could not delete intervention" });
    }
  };

  clientInterventions = async (req, res)=>{
        const {id} = req.params;
      const interventions = await InterventionService.clientIntervention(id)
      res.status(200).json({
        message: "client intervention",
        interventions: interventions
      })

  }



}

export default new InterventionController();
