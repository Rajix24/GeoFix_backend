import { Router } from "express";
import InterventionController from "../controllers/intervention.controller.js";

const interventionRouter = Router();

interventionRouter.post("/", InterventionController.create);
interventionRouter.get("/", InterventionController.getAll);
// Put this before /:id so "yourintervention" is not treated as an id.
// that is not found 
interventionRouter.get("/yourintervention/:id", InterventionController.getMy);

interventionRouter.get("/:id", InterventionController.getById);
interventionRouter.put("/:id", InterventionController.update);
interventionRouter.delete("/:id", InterventionController.delete);


interventionRouter.get("/client/:id", InterventionController.clientInterventions)




export default interventionRouter;
