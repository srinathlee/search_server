import express, { Router } from 'express'
const router = express.Router()
import Repo from '../models/model.js';
import axios from 'axios';

router.get("/results", async (req, res) => {
  const { keyword } = req.query;
  
  const page = parseInt(req.query.page) || 1;
  console.log(page)
  const limit = parseInt(req.query.limit) || 10;

  try {
    const repos = await Repo.find({ keyword })
      .skip((page - 1) * limit)
      .limit(limit);

    if (repos.length === 0) {
      const response = await axios.get(
        `https://api.github.com/search/repositories?q=${keyword}&per_page=${limit}&page=${page}`
      );

      const newRepos = response.data.items.map(repo => ({
        keyword,
        name: repo.name,
        full_name: repo.full_name,
        html_url: repo.html_url,
        description: repo.description,
        stars: repo.stargazers_count,
      }));

      await Repo.insertMany(newRepos);

      return res.json({ data: newRepos, currentPage: page });
    }
    res.json({ data: repos, currentPage: page });
  } catch (error) {
    res.status(500).json({ msg: "Error fetching results", error: error.message });
  }
});

export default router