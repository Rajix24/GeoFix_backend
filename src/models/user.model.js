import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
     first_name:{
        type: String,
        required: true,
        trim: true
     },
      last_name:{
        type: String,
        required: true,
        trim: true
     },
     email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
     },

     password:{
        type: String,
        required: true,
        select: false
     },
     role:{
      type: String,
      enum: {
         values: ["Client", "Technicien"],         
         message: "{VALUE} is not valid role"
      },
      default: "Client"
     },

     isActive: {
      type: Boolean,
      default: true
     }
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
