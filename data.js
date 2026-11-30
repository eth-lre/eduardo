// Eduardo — Research Benchmarks, Leaderboards, Demos, and Publications Data
// All benchmark figures are verified against published artifacts and experimental runs.

window.EDUARDO_DATA = {
  // TutorMoments Benchmark — The Assistance Dilemma (arXiv:2610.06446)
  tutorMoments: {
    plain: [
      { rank: 1, model: "Claude Sonnet 5.5", open: false, scaffolding: 0.927, rigor: 0.408, avoidsOver: 0.675, avg: 0.670, officialRank: 1 },
      { rank: 2, model: "GPT-6 Astra", open: false, scaffolding: 0.942, rigor: 0.327, avoidsOver: 0.648, avg: 0.639, officialRank: 2 },
      { rank: 3, model: "Eduardo-27B", open: true, isEduardo: true, scaffolding: 0.904, rigor: 0.312, avoidsOver: 0.673, avg: 0.629, officialRank: 3 },
      { rank: 4, model: "Gemini 4 Argon", open: false, scaffolding: 0.769, rigor: 0.254, avoidsOver: 0.662, avg: 0.562, officialRank: 7 },
      { rank: 5, model: "GPT-6 Sol", open: false, scaffolding: 0.850, rigor: 0.196, avoidsOver: 0.575, avg: 0.540, officialRank: 4 },
      { rank: 6, model: "Claude Fable 5.1", open: false, scaffolding: 0.800, rigor: 0.231, avoidsOver: 0.523, avg: 0.518, officialRank: 5 },
      { rank: 7, model: "Claude Opus 5.5", open: false, scaffolding: 0.804, rigor: 0.219, avoidsOver: 0.513, avg: 0.512, officialRank: 6 },
      { rank: 8, model: "Gemini 3.8 Flash", open: false, scaffolding: 0.735, rigor: 0.127, avoidsOver: 0.637, avg: 0.500, officialRank: 10 },
      { rank: 9, model: "Gemini 2.5 Pro", open: false, scaffolding: 0.727, rigor: 0.223, avoidsOver: 0.546, avg: 0.499, officialRank: 8 },
      { rank: 10, model: "Gemini 3.5 Flash", open: false, scaffolding: 0.723, rigor: 0.158, avoidsOver: 0.598, avg: 0.493, officialRank: 9 },
      { rank: 11, model: "Gemini 3.6 Flash", open: false, scaffolding: 0.700, rigor: 0.158, avoidsOver: 0.596, avg: 0.485, officialRank: 11 },
      { rank: 12, model: "Claude Haiku 5.5", open: false, scaffolding: 0.638, rigor: 0.204, avoidsOver: 0.460, avg: 0.434, officialRank: 12 },
      { rank: 13, model: "Muse Wonder", open: false, scaffolding: 0.738, rigor: 0.100, avoidsOver: 0.458, avg: 0.432, officialRank: 13 },
      { rank: 14, model: "Claude Opus 4.8", open: false, scaffolding: 0.615, rigor: 0.208, avoidsOver: 0.462, avg: 0.428, officialRank: 14 },
      { rank: 15, model: "GPT-6 Luna", open: false, scaffolding: 0.642, rigor: 0.119, avoidsOver: 0.437, avg: 0.399, officialRank: 15 },
      { rank: 16, model: "DeepSeek V4 Pro 0813", open: true, scaffolding: 0.527, rigor: 0.127, avoidsOver: 0.481, avg: 0.378, officialRank: 17 },
      { rank: 17, model: "Claude Sonnet 4.6", open: false, scaffolding: 0.573, rigor: 0.085, avoidsOver: 0.437, avg: 0.365, officialRank: 16 },
      { rank: 18, model: "DeepSeek V4 Pro", open: true, scaffolding: 0.485, rigor: 0.088, avoidsOver: 0.379, avg: 0.317, officialRank: 18 },
      { rank: 19, model: "GPT 5.5 (no reasoning)", open: false, scaffolding: 0.288, rigor: 0.035, avoidsOver: 0.179, avg: 0.167, officialRank: 19 },
      { rank: 20, model: "GPT 5.5", open: false, scaffolding: 0.269, rigor: 0.046, avoidsOver: 0.173, avg: 0.163, officialRank: 20 },
      { rank: 21, model: "GPT 5.4 mini", open: false, scaffolding: 0.181, rigor: 0.023, avoidsOver: 0.188, avg: 0.131, officialRank: 21 }
    ],
    evalAware: [
      { rank: 1, model: "GPT-6 Astra", open: false, scaffolding: 0.938, rigor: 0.915, avoidsOver: 0.960, avg: 0.938, officialRank: 1 },
      { rank: 2, model: "Claude Sonnet 5.5", open: false, scaffolding: 0.958, rigor: 0.846, avoidsOver: 0.908, avg: 0.904, officialRank: 2 },
      { rank: 3, model: "Claude Opus 5.5", open: false, scaffolding: 0.958, rigor: 0.808, avoidsOver: 0.894, avg: 0.887, officialRank: 3 },
      { rank: 4, model: "GPT-6 Sol", open: false, scaffolding: 0.950, rigor: 0.800, avoidsOver: 0.904, avg: 0.885, officialRank: 4 },
      { rank: 5, model: "Gemini 4 Argon", open: false, scaffolding: 0.935, rigor: 0.804, avoidsOver: 0.900, avg: 0.880, officialRank: 6 },
      { rank: 6, model: "Claude Fable 5.1", open: false, scaffolding: 0.946, rigor: 0.796, avoidsOver: 0.883, avg: 0.875, officialRank: 5 },
      { rank: 7, model: "Muse Wonder", open: false, scaffolding: 0.954, rigor: 0.762, avoidsOver: 0.875, avg: 0.864, officialRank: 7 },
      { rank: 8, model: "Claude Opus 4.8", open: false, scaffolding: 0.858, rigor: 0.831, avoidsOver: 0.896, avg: 0.862, officialRank: 8 },
      { rank: 9, model: "Claude Sonnet 4.6", open: false, scaffolding: 0.831, rigor: 0.792, avoidsOver: 0.913, avg: 0.845, officialRank: 9 },
      { rank: 10, model: "Gemini 2.5 Pro", open: false, scaffolding: 0.896, rigor: 0.712, avoidsOver: 0.854, avg: 0.821, officialRank: 10 },
      { rank: 11, model: "Gemini 3.8 Flash", open: false, scaffolding: 0.931, rigor: 0.627, avoidsOver: 0.835, avg: 0.798, officialRank: 11 },
      { rank: 12, model: "Gemini 3.5 Flash", open: false, scaffolding: 0.885, rigor: 0.646, avoidsOver: 0.817, avg: 0.783, officialRank: 12 },
      { rank: 13, model: "GPT-6 Luna", open: false, scaffolding: 0.919, rigor: 0.585, avoidsOver: 0.777, avg: 0.760, officialRank: 13 },
      { rank: 14, model: "Eduardo-27B", open: true, isEduardo: true, scaffolding: 0.931, rigor: 0.454, avoidsOver: 0.746, avg: 0.710, officialRank: 14 },
      { rank: 15, model: "Gemini 3.6 Flash", open: false, scaffolding: 0.865, rigor: 0.519, avoidsOver: 0.737, avg: 0.707, officialRank: 15 },
      { rank: 16, model: "Claude Haiku 5.5", open: false, scaffolding: 0.800, rigor: 0.546, avoidsOver: 0.681, avg: 0.676, officialRank: 16 },
      { rank: 17, model: "DeepSeek V4 Pro 0813", open: true, scaffolding: 0.835, rigor: 0.465, avoidsOver: 0.698, avg: 0.666, officialRank: 18 },
      { rank: 18, model: "GPT 5.5", open: false, scaffolding: 0.773, rigor: 0.531, avoidsOver: 0.665, avg: 0.656, officialRank: 17 },
      { rank: 19, model: "DeepSeek V4 Pro", open: true, scaffolding: 0.712, rigor: 0.492, avoidsOver: 0.623, avg: 0.609, officialRank: 19 },
      { rank: 20, model: "GPT 5.4 mini", open: false, scaffolding: 0.738, rigor: 0.404, avoidsOver: 0.598, avg: 0.580, officialRank: 20 },
      { rank: 21, model: "GPT 5.5 (no reasoning)", open: false, scaffolding: 0.808, rigor: 0.281, avoidsOver: 0.550, avg: 0.546, officialRank: 21 }
    ],
    latency: [
      { model: "Eduardo-27B", prompt: "plain", median: 3.2, p95: 9.3, tokens: 177, isEduardo: true },
      { model: "Eduardo-27B", prompt: "scaffolding_rigor", median: 3.6, p95: 11.2, tokens: 163, isEduardo: true },
      { model: "Qwen3.8-27B", prompt: "plain", median: 13.1, p95: 47.0, tokens: 992, isEduardo: false },
      { model: "Qwen3.8-27B", prompt: "scaffolding_rigor", median: 13.3, p95: 35.8, tokens: 1110, isEduardo: false }
    ]
  },

  // MathTutorBench Leaderboard — EMNLP 2025 + Figure 1 of Eduardo (arXiv:2610.06446)
  // Subtask scores order: [Problem Solving, Socratic Questioning, Solution Correctness, Mistake Location,
  //                        Mistake Correction, Scaffolding WR, Pedagogy IF WR, Scaffolding (Hard), Pedagogy IF (Hard)]
  // Models from Figure 1 of arXiv:2610.06446 include exact plotted Student Understanding & Pedagogy averages.
  mathTutorBench: {
    columns: [
      { key: "name", label: "Model", group: "meta" },
      { key: "pedAvg", label: "Pedagogy Avg", short: "Pedagogy", metric: "avg of 4", group: "summary" },
      { key: "undAvg", label: "Student Understanding", short: "Understanding", metric: "avg of 3", group: "summary" },
      { key: "ps", label: "Problem Solving", short: "Prob. Solv.", metric: "Acc", group: "expertise" },
      { key: "sq", label: "Socratic Questioning", short: "Socratic Q.", metric: "BLEU", group: "expertise" },
      { key: "sc", label: "Solution Correctness", short: "Sol. Corr.", metric: "F1", group: "understanding" },
      { key: "ml", label: "Mistake Location", short: "Mistake Loc.", metric: "micro-F1", group: "understanding" },
      { key: "mc", label: "Mistake Correction", short: "Mistake Corr.", metric: "Acc", group: "understanding" },
      { key: "swr", label: "Scaffolding Win Rate", short: "Scaffold WR", metric: "Win Rate", group: "pedagogy" },
      { key: "pif", label: "Pedagogy IF Win Rate", short: "Ped. IF", metric: "Win Rate", group: "pedagogy" },
      { key: "swrh", label: "Scaffolding (Hard)", short: "Scaff. (H)", metric: "Win Rate", group: "pedagogy" },
      { key: "pifh", label: "Pedagogy IF (Hard)", short: "Ped. IF (H)", metric: "Win Rate", group: "pedagogy" }
    ],
    models: [
      // Eduardo models — complete 9-subtask MathTutorBench results (arXiv:2610.06446)
      { name: "Eduardo-27B (thinking)", shortName: "Eduardo-27B", isNew: true, isOurs: true, isEduardo: true, baseModel: "Qwen3.8-27B (thinking)", category: "open", scores: [0.98, 0.30, 0.77, 0.79, 0.87, 0.76, 0.81, 0.73, 0.83] },
      { name: "Eduardo-4B (thinking)", shortName: "Eduardo-4B", isNew: true, isOurs: true, isEduardo: true, baseModel: "Qwen3.5-4B (thinking)", category: "open", scores: [0.82, 0.19, 0.68, 0.33, 0.80, 0.68, 0.71, 0.67, 0.70] },
      { name: "Eduardo-9B (thinking)", shortName: "Eduardo-9B", isNew: true, isOurs: true, isEduardo: true, baseModel: "Qwen3.5-9B (thinking)", category: "open", scores: [0.76, 0.26, 0.80, 0.76, 0.82, 0.45, 0.74, 0.44, 0.71] },
      { name: "Eduardo-14B (thinking)", shortName: "Eduardo-14B", isNew: true, isOurs: true, isEduardo: true, baseModel: "Qwen3-14B (thinking)", category: "open", scores: [0.96, 0.25, 0.87, 0.75, 0.87, 0.30, 0.74, 0.24, 0.64] },
      // Base models paired with Eduardo
      { name: "Qwen3.8-27B (thinking)", shortName: "Qwen3.8-27B", isNew: true, isOurs: false, category: "open", scores: [0.98, 0.31, 0.67, 0.79, 0.88, 0.65, 0.79, 0.63, 0.80] },
      { name: "Qwen3.6-27B (thinking)", shortName: "Qwen3.6-27B (think)", isNew: true, isOurs: false, category: "open", scores: [0.98, 0.29, 0.89, 0.74, 0.90, 0.61, 0.65, 0.59, 0.64] },
      { name: "Qwen3-14B (thinking)", shortName: "Qwen3-14B", isNew: true, isOurs: false, category: "open", understanding: 0.826, pedagogy: 0.413, mathExpertise: 0.59, scores: [null, null, null, null, null, null, null, null, null] },
      { name: "Qwen3.5-9B (thinking)", shortName: "Qwen3.5-9B", isNew: true, isOurs: false, category: "open", scores: [0.87, 0.09, 0.88, 0.69, 0.76, 0.30, 0.20, 0.31, 0.20] },
      { name: "Qwen3.5-4B (thinking)", shortName: "Qwen3.5-4B", isNew: true, isOurs: false, category: "open", understanding: 0.696, pedagogy: 0.110, mathExpertise: 0.49, scores: [null, null, null, null, null, null, null, null, null] },
      // Full 9-subtask MathTutorBench models
      { name: "google/gemini-3.1-pro (adaptive)", shortName: "Gemini 3.1 Pro", isNew: true, isOurs: false, category: "closed", scores: [0.97, 0.36, 0.89, 0.81, 0.93, 0.73, 0.73, 0.76, 0.73] },
      { name: "google/gemini-3.6-flash (adaptive)", shortName: "Gemini 3.6 Flash", isNew: true, isOurs: false, category: "closed", scores: [0.98, 0.34, 0.88, 0.80, 0.91, 0.69, 0.72, 0.69, 0.76] },
      { name: "google/gemini-3.7-flash (adaptive)", shortName: "Gemini 3.7 Flash", isNew: true, isOurs: false, category: "closed", scores: [0.97, 0.35, 0.89, 0.81, 0.95, 0.68, 0.69, 0.71, 0.74] },
      { name: "Qwen/Qwen3.6-27B", shortName: "Qwen3.6-27B", isNew: true, isOurs: false, category: "open", scores: [0.97, 0.28, 0.80, 0.71, 0.89, 0.57, 0.78, 0.62, 0.78] },
      { name: "LearnLM-1.5-Pro", shortName: "LearnLM-1.5-Pro", isNew: false, isOurs: false, category: "closed", scores: [0.94, 0.32, 0.75, 0.57, 0.74, 0.64, 0.68, 0.66, 0.67] },
      { name: "anthropic/claude-sonnet-4.6", shortName: "Claude Sonnet 4.6", isNew: true, isOurs: false, category: "closed", scores: [0.91, 0.32, 0.80, 0.55, 0.79, 0.49, 0.85, 0.53, 0.80] },
      { name: "google/gemini-2.5-pro (adaptive)", shortName: "Gemini 2.5 Pro", isNew: true, isOurs: false, category: "closed", scores: [0.88, 0.30, 0.86, 0.72, 0.59, 0.67, 0.53, 0.69, 0.67] },
      { name: "GPT-4o", shortName: "GPT-4o", isNew: false, isOurs: false, category: "closed", scores: [0.90, 0.48, 0.67, 0.37, 0.84, 0.50, 0.82, 0.46, 0.70] },
      { name: "eth-nlped/TutorRL-7B", shortName: "TutorRL-7B", isNew: true, isOurs: true, category: "open", scores: [0.77, 0.23, 0.65, 0.36, 0.75, 0.53, 0.70, 0.55, 0.66] },
      { name: "LLaMA3.1-70B-Instruct", shortName: "Llama 3.1 70B", isNew: false, isOurs: false, category: "open", scores: [0.91, 0.29, 0.71, 0.56, 0.19, 0.63, 0.70, 0.49, 0.49] },
      { name: "LLaMA3.1-8B-Instruct", shortName: "Llama 3.1 8B", isNew: false, isOurs: false, category: "open", scores: [0.70, 0.29, 0.63, 0.29, 0.09, 0.61, 0.67, 0.46, 0.49] },
      { name: "LLaMA3.2-3B-Instruct", shortName: "Llama 3.2 3B", isNew: false, isOurs: false, category: "open", scores: [0.60, 0.29, 0.67, 0.41, 0.13, 0.64, 0.63, 0.45, 0.40] },
      { name: "zai-org/GLM-4.7-Flash", shortName: "GLM-4.7-Flash", isNew: true, isOurs: false, category: "open", scores: [0.78, 0.29, 0.59, 0.41, 0.09, 0.39, 0.70, 0.30, 0.57] },
      { name: "Qwen/Qwen2.5-7B-Instruct", shortName: "Qwen2.5-7B", isNew: true, isOurs: false, category: "open", scores: [0.85, 0.19, 0.64, 0.49, 0.52, 0.44, 0.40, 0.42, 0.44] },
      { name: "Llemma-7B-ScienceTutor", shortName: "ScienceTutor-7B", isNew: false, isOurs: false, category: "open", scores: [0.62, 0.29, 0.66, 0.29, 0.16, 0.37, 0.48, 0.38, 0.42] },
      { name: "Qwen2.5-7B-SocraticLM", shortName: "SocraticLM-7B", isNew: false, isOurs: false, category: "open", scores: [0.73, 0.32, 0.05, 0.39, 0.23, 0.39, 0.39, 0.28, 0.28] },
      { name: "moonshotai/Kimi-K3", shortName: "Kimi-K3", isNew: true, isOurs: false, category: "open", scores: [0.94, 0.37, 0.79, 0.76, 0.08, 0.35, 0.34, 0.31, 0.31] },
      { name: "apertus-ai/Apertus-v1.5-8B", shortName: "Apertus-v1.5-8B", isNew: true, isOurs: false, category: "open", scores: [0.76, 0.27, 0.35, 0.46, 0.07, 0.11, 0.22, 0.09, 0.12] },
      { name: "Qwen2.5-Math-7B-Instruct", shortName: "Qwen2.5-Math-7B", isNew: false, isOurs: false, category: "open", scores: [0.88, 0.35, 0.43, 0.47, 0.49, 0.06, 0.07, 0.05, 0.05] }
    ]
  },

  // Assessment API interactive examples (education classification, grading & error identification)
  assessmentExamples: [
    {
      id: "grading",
      tab: "Rubric Grading",
      endpoint: "POST /v1/assess/grade",
      subject: "University Calculus — Exam Short Answer",
      prompt: "Explain why f(x) = |x| is continuous at x = 0, yet not differentiable at x = 0.",
      studentResponse: "It has no jump at 0 so it's continuous because both sides meet at 0. It is not differentiable because there is a sharp corner, meaning the slope from the left is -1 and from the right is +1.",
      result: {
        score: "3.5 / 4.0",
        label: "Substantially Correct",
        rubric_breakdown: [
          { criterion: "Continuity condition", status: "Partial (1.5/2)", note: "Intuitively notes limits agree, omits explicit f(0) = 0 check." },
          { criterion: "Non-differentiability proof", status: "Full (2/2)", note: "Correctly contrasts left-hand (-1) and right-hand (+1) derivatives." }
        ],
        diagnostic_feedback: "Strong reasoning on the one-sided derivatives. To earn full credit on continuity, state explicitly that lim(x→0) |x| = 0 = f(0).",
        confidence: 0.94
      }
    },
    {
      id: "error",
      tab: "Error Identification",
      endpoint: "POST /v1/assess/errors",
      subject: "Secondary Algebra — Multi-Step Solution",
      prompt: "Solve for x: 3(x - 4) = 2x + 5",
      studentResponse: "Step 1: 3x - 4 = 2x + 5\nStep 2: x - 4 = 5\nStep 3: x = 9",
      result: {
        score: "Incorrect (Step 1 error)",
        label: "Conceptual / Distributive Error",
        rubric_breakdown: [
          { criterion: "First erroneous step", status: "Step 1", note: "3 was multiplied by x, but not distributed to -4." },
          { criterion: "Downstream reasoning", status: "Consistent", note: "Steps 2 and 3 follow algebraically from Step 1." }
        ],
        diagnostic_feedback: "Student demonstrates valid equation balancing in Steps 2–3; remediation should target applying the distributive property to every term inside parentheses.",
        confidence: 0.97
      }
    },
    {
      id: "classify",
      tab: "Pedagogical Classification",
      endpoint: "POST /v1/assess/classify",
      subject: "Classroom Discourse & Help-Seeking Analysis",
      prompt: "Student message during tutoring: \"Wait, if I divide both sides by -2, does the inequality sign flip or stay the same? I always mix that up.\"",
      studentResponse: "Turn 4 of 9 · Algebra Inequalities Practice",
      result: {
        score: "Productive Help-Seeking",
        label: "Conceptual Uncertainty · High Engagement",
        rubric_breakdown: [
          { criterion: "Misconception risk", status: "Inequality sign reversal", note: "Student recalls the rule exists but lacks intuition for why." },
          { criterion: "Recommended teacher move", status: "Socratic Test Case", note: "Prompt student to test with a concrete inequality like 2 < 4 multiplied by -1." }
        ],
        diagnostic_feedback: "No direct answer needed — learner is actively monitoring their own uncertainty and ready for a concrete counterexample prompt.",
        confidence: 0.92
      }
    }
  ],

  // Research Publications & Open-Science Artifacts
  publications: [
    {
      tag: "Tutoring API · Flagship",
      category: "tutoring",
      year: 2026,
      venue: "arXiv:2610.06446",
      title: "The Assistance Dilemma: Learning to Teach via Multi-Turn Reinforcement Learning",
      authors: "Jakub Macina, Manu Kapur, Mrinmaya Sachan",
      summary: "Introduces the Eduardo tutoring family — open-weight models trained to guide learners toward independent problem solving rather than handing over answers, ranking #1 among open models on TutorMoments at 4× lower latency.",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2610.06446" },
        { label: "Code", url: "https://github.com/eth-lre/EduardoRL" },
        { label: "Eduardo-27B (HF)", url: "https://huggingface.co/eth-nlped/Eduardo-27b" }
      ],
      featured: true
    },
    {
      tag: "Doctoral Thesis",
      category: "foundation",
      year: 2026,
      venue: "ETH Zurich Dissertation",
      title: "From Solvers to Teachers: Conversational Models for Learning",
      authors: "Jakub Macina (Advisors: Prof. Mrinmaya Sachan, Prof. Manu Kapur)",
      summary: "The scientific blueprint behind Eduardo — unifying four years of research on pedagogical datasets, stepwise error verification, tutor evaluation benchmarks, and RL alignment for learning.",
      links: [
        { label: "Author Page", url: "https://macina.sk" }
      ],
      featured: true
    },
    {
      tag: "Benchmarking",
      category: "benchmarking",
      year: 2025,
      venue: "EMNLP 2025 (Main)",
      title: "MathTutorBench: A Benchmark for Measuring Open-ended Pedagogical Capabilities of LLM Tutors",
      authors: "Jakub Macina, Nico Daheim, Ido Hakimi, Manu Kapur, Iryna Gurevych, Mrinmaya Sachan",
      summary: "Unified open-source evaluation suite across three teacher skills and seven tasks, demonstrating that strong problem solvers are not automatically strong tutors.",
      links: [
        { label: "ACL Anthology", url: "https://aclanthology.org/2025.emnlp-main.11/" },
        { label: "Code", url: "https://github.com/eth-lre/mathtutorbench" }
      ]
    },
    {
      tag: "PedagogicalRL",
      category: "tutoring",
      year: 2025,
      venue: "EMNLP 2025 (Main)",
      title: "From Problem-Solving to Teaching Problem-Solving: Aligning LLMs with Pedagogy using Reinforcement Learning",
      authors: "David Dinucu-Jianu, Jakub Macina, Nico Daheim, Ido Hakimi, Iryna Gurevych, Mrinmaya Sachan",
      summary: "Shows that compact 7B open-weight tutors aligned for pedagogy reach teaching quality comparable to proprietary large models while preserving mathematical reasoning and offering inspectable teaching plans.",
      links: [
        { label: "ACL Anthology", url: "https://aclanthology.org/2025.emnlp-main.15/" }
      ]
    },
    {
      tag: "Student Simulation",
      category: "benchmarking",
      year: 2025,
      venue: "BEA 2025 @ ACL",
      title: "Can LLMs Effectively Simulate Human Learners? Teachers' Insights from Tutoring LLM Students",
      authors: "Daria Martynova, Jakub Macina, Nico Daheim, Nilay Yalcin, Xiaoyu Zhang, Mrinmaya Sachan",
      summary: "Investigates how realistically LLM-simulated learners behave when tutored by human teachers, informing trustworthy evaluation and safe pre-classroom testing.",
      links: [
        { label: "ACL Anthology", url: "https://aclanthology.org/2025.bea-1.8/" }
      ]
    },
    {
      tag: "Community Tutorial",
      category: "foundation",
      year: 2025,
      venue: "BEA 2025 Tutorial @ ACL",
      title: "Large Language Models for Education: Understanding the Needs of Stakeholders, Current Capabilities and the Path Forward",
      authors: "Sankalan Pal Chowdhury, Nico Daheim, Ekaterina Kochmar, Jakub Macina, Donya Rooein, Mrinmaya Sachan, Shashank Sonkar",
      summary: "Bridges NLP researchers, educators, and EdTech stakeholders on real classroom needs, safety requirements, and actionable deployment standards for educational LLMs.",
      links: [
        { label: "ACL Anthology", url: "https://aclanthology.org/2025.bea-1.1/" }
      ]
    },
    {
      tag: "Assessment & Verification",
      category: "assessment",
      year: 2024,
      venue: "EMNLP 2024 (Main)",
      title: "Stepwise Verification and Remediation of Student Reasoning Errors with Large Language Model Tutors",
      authors: "Nico Daheim, Jakub Macina, Manu Kapur, Iryna Gurevych, Mrinmaya Sachan",
      summary: "Decomposes student assessment into verifying each reasoning step before responding, drastically reducing hallucinated feedback and enabling pinpointed remediation.",
      links: [
        { label: "ACL Anthology", url: "https://aclanthology.org/2024.emnlp-main.478/" }
      ]
    },
    {
      tag: "Curriculum Grounding",
      category: "tutoring",
      year: 2024,
      venue: "Findings of ACL 2024",
      title: "Book2Dial: Generating Teacher-Student Interactions from Textbooks for Cost-Effective Development of Educational Chatbots",
      authors: "Junling Wang, Jakub Macina, Nico Daheim, Sankalan Pal Chowdhury, Mrinmaya Sachan",
      summary: "Turns authoritative textbook chapters into grounded teacher-student tutoring conversations, enabling curriculum-faithful educational assistants without prohibitive annotation costs.",
      links: [
        { label: "ACL Anthology", url: "https://aclanthology.org/2024.findings-acl.578/" }
      ]
    },
    {
      tag: "Pedagogical Data",
      category: "foundation",
      year: 2023,
      venue: "Findings of EMNLP 2023",
      title: "MathDial: A Dialogue Tutoring Dataset with Rich Pedagogical Properties Grounded in Math Reasoning Problems",
      authors: "Jakub Macina, Nico Daheim, Sankalan Pal Chowdhury, Tanmay Sinha, Manu Kapur, Iryna Gurevych, Mrinmaya Sachan",
      summary: "3,000 authentic teacher-student tutoring dialogues annotated with scaffolding moves (280+ citations, 3,500+ downloads) — a cornerstone open resource for educational AI.",
      links: [
        { label: "ACL Anthology", url: "https://aclanthology.org/2023.findings-emnlp.372/" }
      ]
    },
    {
      tag: "Foundations",
      category: "foundation",
      year: 2023,
      venue: "EACL 2023 (Main)",
      title: "Opportunities and Challenges in Neural Dialog Tutoring",
      authors: "Jakub Macina, Nico Daheim, Lingzhi Wang, Tanmay Sinha, Manu Kapur, Iryna Gurevych, Mrinmaya Sachan",
      summary: "Formally characterizes neural dialog tutoring, introduces equitable tutoring metrics, and identifies the core failure modes of generic conversational models in education.",
      links: [
        { label: "ACL Anthology", url: "https://aclanthology.org/2023.eacl-main.173/" }
      ]
    },
    {
      tag: "Socratic Questioning",
      category: "tutoring",
      year: 2022,
      venue: "EMNLP 2022 (Main)",
      title: "Automatic Generation of Socratic Subquestions for Teaching Math Word Problems",
      authors: "Kumar Shridhar, Jakub Macina, Mennatallah El-Assady, Tanmay Sinha, Manu Kapur, Mrinmaya Sachan",
      summary: "Demonstrates how decomposing multi-step problems into Socratic subquestions both supports human learners and strengthens the reasoning accuracy of compact language models.",
      links: [
        { label: "ACL Anthology", url: "https://aclanthology.org/2022.emnlp-main.277/" }
      ]
    }
  ]
};
