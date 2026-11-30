# Eduardo — Pedagogical AI for Education

**Eduardo** is an open-science API and offline on-device AI stack for schools, universities, and EdTech providers, built at the [Language, Reasoning & Education (LRE) Lab](https://lre.inf.ethz.ch/) at ETH Zurich by **Jakub Macina** and **Prof. Mrinmaya Sachan**, grounded in the doctoral thesis *From Solvers to Teachers: Conversational Models for Learning*.

## Static Multi-Page Structure (GitHub Pages Ready)

```
.
├── index.html             # Minimalist overview & product directory
├── tutoring/index.html    # Tutoring API (The Assistance Dilemma, TutorMoments, Latency)
├── benchmarking/index.html# Tutoring Benchmarks / MathTutorBench (3 skills, scatter plot, 28-model leaderboard)
├── edge/index.html        # On-Device Offline Tutoring (2B–4B multimodal, 8 GB RAM laptops)
├── assessment/index.html  # Assessment API (rubric grading, error identification, classification)
├── research/index.html    # Publications, Thesis, People & Pilot Contact
├── styles.css
├── data.js
├── app.js
└── .nojekyll
```

All links and assets use relative paths so the site works out of the box on `https://eth-lre.github.io/eduardo/` with zero build step.

## Local Preview

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```
