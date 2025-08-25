import mongoose from "mongoose";

const repoSchema = new mongoose.Schema({
  keyword: { type: String, required: true },
  name: String,
  full_name: String,
  html_url: String,
  description: String,
  stars: Number,
  createdAt: { type: Date, default: Date.now }
});

const Repo = mongoose.model("Repo", repoSchema);

export default Repo;
