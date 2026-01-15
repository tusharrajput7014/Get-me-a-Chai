import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const PaymentSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },

  to_userId: { type: Schema.Types.ObjectId, ref: 'User' }, 
  paymentid: { type: String , required: true, unique: true },
  amount: { type: Number, required: true },
  currency: { type: String, required: true },
  status: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});



export default  mongoose.models.Payment ||  model('Payment', PaymentSchema);