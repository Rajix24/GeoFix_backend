import { Router } from "express";
import SiteController from "../controllers/site.controller.js";

const siteRouter = Router();

siteRouter.post("/", SiteController.create);
siteRouter.get("/", SiteController.GetAll);
// doublication in get one site 
siteRouter.get("/:id", SiteController.GetOfUser);
siteRouter.get("/current_site/:id", SiteController.GetOne);
siteRouter.put("/:id", SiteController.update);
siteRouter.delete("/:id", SiteController.delete);

export default siteRouter;
