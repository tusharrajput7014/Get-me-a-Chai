import mongoose from "mongoose";
const {Schema,model} = mongoose;

 const UserSchema = new Schema({
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  image: { type: String, required: true },
  emailVerified: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});


export default   mongoose.models.User ||  model('User', UserSchema);