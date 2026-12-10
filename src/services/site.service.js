import Site from "../models/sites.model.js";
import userService from "./user.service.js";


class SiteService {
  create(siteData) {
    return Site.create(siteData);
  }


  getOneSite(id){
    return Site.find({
        _id: id
    })
  }
  getAll(){
    return Site.find();
  }
  updateById(id, updates) {
    return Site.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
  }
  async GetOne(id){   
    const user = await userService.getOneById(id)
    console.log(user)   

    if(!user){
        throw new Error("Client not found in application")
    }
    
    const UserSites = Site.find({
        client:user._id
    })    
    // console.log(UserSites)
    if(!UserSites){
        return {
            message: "Client don't have any sites",
        }
    }

    return UserSites
  }

  delete(id){
    return  Site.findByIdAndDelete(id)
  }
}
export default new SiteService();
