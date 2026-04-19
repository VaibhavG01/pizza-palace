import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true, // e.g. "Pizzas", "Burgers", "Beverages"
  },
  image: {
    type: String, // Optional image for category
  }
}, { timestamps: true });

const Category = mongoose.model('Category', categorySchema);
export default Category;
