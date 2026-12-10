import mongoose from "mongoose";
import SiteService from "../services/site.service.js";

class SiteController {
  create = async (req, res) => {
    const { name, client, title, description, location } = req.body ?? {};
    const coordinates = location?.coordinates;
    console.log(req.body);
    if (!client || typeof client !== "string") {
      return res.status(400).json({
        message: "no user found ",
      });
    }

    if (!Array.isArray(coordinates) || coordinates.length !== 2) {
      return res.status(400).json({
        message: "it must contain [longitude, latitude]",
      });
    }

    try {
      const site = await SiteService.create({
        name: name.trim(),
        title: title.trim(),
        client: client.trim(),
        description: description.trim(),
        location: { type: "Point", coordinates },
      });
      return res.status(201).json({ message: "Site created", site });
    } catch (error) {
      if (error?.name === "ValidationError" || error?.name === "CastError") {
        return res.status(400).json({ message: error.message });
      }
      console.error("Failed to create site:", error);
      return res.status(500).json({ message: "Could not create site" });
    }
  };

  GetAll = async (req, res) => {
    console.log("younes rajix");
    try {
      const sites = await SiteService.getAll();
      return res.status(200).json({
        message: "all sites in application",
        sites: sites,
      });
    } catch (err) {
      console.log(err);
    }
  };

  GetOne = async (req, res) => {
    try {
      const site = await SiteService.getOneSite(req.params.id);
      if (!site) {
        res.status(400).json({
          message: "no site found",
        });
      }
      res.status(200).json({
        massage: "get Site",
        site: site,
      });
    } catch (error) {
      console.log(error);
    }
  };
  GetOfUser = async (req, res) => {
    const id = req.params.id;
    if (!id || typeof id !== "string") {
      res
        .status(400)
        .json({ message: "error in the id of the user not exist" });
    }
    try {
      const UserSite = await SiteService.GetOne(id);
      res.status(200).json({
        message: "all site of the Client",
        Sites: UserSite,
      });
    } catch (error) {
      console.log(error);
    }
  };

  update = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid site id" });
    }

    const { name, title, description, location, status } = req.body ?? {};
    const updates = {};

    for (const field of ["name", "title", "description"]) {
      if (req.body?.[field] !== undefined) {
        if (typeof req.body[field] !== "string" || !req.body[field].trim()) {
          return res
            .status(400)
            .json({ message: `${field} must be a non-empty string` });
        }
        updates[field] = req.body[field].trim();
      }
    }   

    if (location !== undefined) {
      const coordinates = location?.coordinates;
      if (
        !Array.isArray(coordinates) ||
        coordinates.length !== 2 ||
        !coordinates.every(
          (value) => typeof value === "number" && Number.isFinite(value),
        ) ||
        coordinates[0] < -180 ||
        coordinates[0] > 180 ||
        coordinates[1] < -90 ||
        coordinates[1] > 90
      ) {
        return res.status(400).json({
          message:
            "location.coordinates must contain [longitude, latitude] within valid ranges",
        });
      }
      updates.location = { type: "Point", coordinates };
    }

    if (status !== undefined) {
      const validStatuses = [
        "pending",
        "active",
        "inactive",
        "completed",
        "archived",
      ];
      if (!validStatuses.includes(status)) {
        return res
          .status(400)
          .json({
            message: `status must be one of: ${validStatuses.join(", ")}`,
          });
      }
      updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ message: "Provide at least one site field to update" });
    }

    try {
      const site = await SiteService.updateById(id, updates);
      if (!site) return res.status(404).json({ message: "Site not found" });
      return res.status(200).json({ message: "Site updated", site });
    } catch (error) {
      if (error?.name === "ValidationError" || error?.name === "CastError") {
        return res.status(400).json({ message: error.message });
      }
      console.error("Failed to update site:", error);
      return res.status(500).json({ message: "Could not update site" });
    }
  };


  // we cam do some check if the user that delete the sites in the actual user not other one some password 


  delete = async(req, res)=>{

    const id = req.params.id
    console.log(req.params.id)
    try {
        const result = await SiteService.delete(id)
        res.status(200).json({
            massage: "site has been delete",
            res: result
        })
    } catch (error) {
        res.status(500).json({
            message: "internal server in delete site function"
        })
        
    }
  }

}

export default new SiteController();
