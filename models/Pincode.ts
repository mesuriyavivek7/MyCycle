import mongoose from "mongoose";

const PincodeSchema = new mongoose.Schema({
    pincode: {
        type: Number,
        unique: true,
        required: true,
    },
    shippingcharge: {
        type: Number,
        required: true,
    },
})

export default mongoose.models.Pincode || mongoose.model('Pincode', PincodeSchema);