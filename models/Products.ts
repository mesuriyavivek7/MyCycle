import mongoose from "mongoose";

const sizePriceSchema = new mongoose.Schema({
    sizeType: {
      type: String,
      enum: ["S-M", "M-L"],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
});

const productSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:String,
    sizeType:{
        type:[sizePriceSchema],
        required:true
    },
    weight:String,
    dimensions:String,
    colours:[String],
    material:String,
    images:[String]
}, {timestamps:true})

export default mongoose.models.Product || mongoose.model('Product', productSchema);