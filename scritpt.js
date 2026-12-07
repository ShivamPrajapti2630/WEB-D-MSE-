// Strictly 5 recent publications
const PUBLICATIONS = [
  {
    id: "pub-1",
    title: "Structured Verification in Compact Language Models",
    authors: "A. Verma, R. Lindqvist, S. K. Patel",
    area: "Reasoning",
    venue: "NeurIPS 2026",
    date: "November 2026",
    summary:
      "We introduce a lightweight step-verification objective that enables 7B models to detect arithmetic and logical errors mid-chain without external reward models.",
    abstract:
      "Compact language models frequently propagate early reasoning mistakes across multi-step derivations. We propose a self-verification training schedule where intermediate states are explicitly audited against local constraints before generation continues. Across five math and symbolic benchmarks, our 7B checkpoint improves pass@1 accuracy by 11.4% while adding less than 9% inference overhead.",
    bibtex: `@inproceedings{verma2026structured,
  title={Structured Verification in Compact Language Models},
  author={Verma, A. and Lindqvist, R. and Patel, S. K.},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},
  year={2026},
  organization={Ai Research}
}`
  },
  {
    id: "pub-2",
    title: "Sub-4-Bit KV Cache Quantization for 128k-Context Inference",
    authors: "M. Chen, D. Okafor, H. Takahashi",
    area: "Systems & Efficiency",
    venue: "MLSys 2026",
    date: "October 2026",
    summary:
      "Channel-wise residual grouping preserves attention sink precision while compressing key-value caches to 3.2 bits per element on single-GPU workstations.",
    abstract:
      "Long-context inference is bounded primarily by key-value cache memory traffic rather than compute. By isolating high-variance attention sink channels and applying group-wise asymmetric quantization to remaining tokens, we compress KV memory footprints by 4.6x with negligible perplexity degradation across 128k-token document retrieval tasks.",
    bibtex: `@inproceedings{chen2026sub4bit,
  title={Sub-4-Bit KV Cache Quantization for 128k-Context Inference},
  author={Chen, M. and Okafor, D. and Takahashi, H.},
  booktitle={Proceedings of Machine Learning and Systems (MLSys)},
  year={2026},
  organization={Ai Research}
}`
  },
  {
    id: "pub-3",
    title: "Measuring Calibration Drift Under Multi-Turn User Critique",
    authors: "E. Morales, J. Brenner, T. Nair",
    area: "Safety & Eval",
    venue: "ACL 2026",
    date: "September 2026",
    summary:
      "An open evaluation suite measuring how often instruction-tuned models abandon verified facts when pushed back by skeptical follow-up prompts.",
    abstract:
      "Standard single-turn benchmarks overestimate model reliability in interactive settings. We release CritiqueBench, a 2,400-conversation evaluation harness testing factual persistence across three rounds of polite, assertive, and misleading user pushback. Results show open-weight models drop up to 28% in accuracy unless trained with explicit counter-sycophancy trajectories.",
    bibtex: `@inproceedings{morales2026calibration,
  title={Measuring Calibration Drift Under Multi-Turn User Critique},
  author={Morales, E. and Brenner, J. and Nair, T.},
  booktitle={Proceedings of the Association for Computational Linguistics (ACL)},
  year={2026},
  organization={Ai Research}
}`
  },
  {
    id: "pub-4",
    title: "OpenCodeBench: Contamination-Free Repository Tasks",
    authors: "K. Subramanian, L. Novak, P. Rossi",
    area: "Open Datasets",
    venue: "ICLR 2026",
    date: "August 2026",
    summary:
      "A curated dataset of 620 multi-file bug fixes and feature patches constructed from post-cutoff permissive repositories with containerized test runners.",
    abstract:
      "Public coding benchmarks suffer from rapid data contamination as web crawls ingest popular repositories. OpenCodeBench pairs newly authored issues and verified unit test suites from permissive repositories created after major pretraining cutoffs, accompanied by deterministic Docker environments for reproducible evaluation.",
    bibtex: `@inproceedings{subramanian2026opencodebench,
  title={OpenCodeBench: Contamination-Free Repository Tasks},
  author={Subramanian, K. and Novak, L. and Rossi, P.},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2026},
  organization={Ai Research}
}`
  },
  {
    id: "pub-5",
    title: "Draft-Tree Speculative Decoding on Consumer GPUs",
    authors: "N. Al-Mansoor, C. Park, R. Lindqvist",
    area: "Systems & Efficiency",
    venue: "EMNLP 2026",
    date: "July 2026",
    summary:
      "Adaptive branching trees allow a 350M draft model to accelerate 14B target model generation by 2.4x without altering output token distributions.",
    abstract:
      "Speculative decoding often stalls on consumer hardware due to draft-model verification overhead at low batch sizes. We introduce confidence-pruned token trees that dynamically adjust branch width per token entropy, achieving a 2.4x wall-clock speedup on a single 24GB GPU while preserving exact target distribution sampling.",
    bibtex: `@inproceedings{almansoor2026drafttree,
  title={Draft-Tree Speculative Decoding on Consumer GPUs},
  author={Al-Mansoor, N. and Park, C. and Lindqvist, R.},
  booktitle={Empirical Methods in Natural Language Processing (EMNLP)},
  year={2026},
  organization={Ai Research}
}`
  }
];

let activeFilter = "All";
let searchQuery = "";

const pubListEl = document.getElementById("pubList");
const pubCountEl = document.getElementById("pubCount");
const searchInputEl = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const areaCards = document.querySelectorAll(".area-card");

// Modal elements
const modalEl = document.getElementById("paperModal");
const modalCloseBtn = document.getElementById("modalClose");
const modalCategoryEl = document.getElementById("modalCategory");
const modalVenueEl = document.getElementById("modalVenue");
const modalTitleEl = document.getElementById("modalTitle");
const modalAuthorsEl = document.getElementById("modalAuthors");
const modalAbstractEl = document.getElementById("modalAbstract");
const modalBibtexEl = document.getElementById("modalBibtex");
const copyBibtexBtn = document.getElementById("copyBibtexBtn");

function getTagClass(area) {
  if (area === "Reasoning") return "tag-teal";
  if (area === "Systems & Efficiency") return "tag-amber";
  return "tag-slate";
}

function renderPublications() {
  const query = searchQuery.trim().toLowerCase();

  const filtered = PUBLICATIONS.filter((pub) => {
    const matchesCategory = activeFilter === "All" || pub.area === activeFilter;
    const matchesSearch =
      !query ||
      pub.title.toLowerCase().includes(query) ||
      pub.authors.toLowerCase().includes(query) ||
      pub.summary.toLowerCase().includes(query) ||
      pub.area.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  pubCountEl.textContent = `Showing ${filtered.length} of ${PUBLICATIONS.length} publications`;

  if (filtered.length === 0) {
    pubListEl.innerHTML = `
      <div class="empty-state">
        No publications match your current filter. Try clearing the search box or selecting "All".
      </div>
    `;
    return;
  }

  pubListEl.innerHTML = filtered
    .map(
      (pub) => `
      <article class="pub-item">
        <div>
          <div class="pub-meta">
            <span class="tag ${getTagClass(pub.area)}">${pub.area}</span>
            <span>${pub.venue} · ${pub.date}</span>
          </div>
          <h3 class="pub-title">${pub.title}</h3>
          <p class="pub-authors">${pub.authors}</p>
          <p class="pub-summary">${pub.summary}</p>
        </div>
        <div class="pub-actions">
          <button class="btn btn-outline btn-sm open-paper-btn" data-id="${pub.id}">
            Read Abstract
          </button>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".open-paper-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const paper = PUBLICATIONS.find((p) => p.id === btn.dataset.id);
      if (paper) openModal(paper);
    });
  });
}

function setActiveFilter(category) {
  activeFilter = category;
  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === category);
  });
  renderPublications();
}

function openModal(paper) {
  modalCategoryEl.textContent = paper.area;
  modalCategoryEl.className = `tag ${getTagClass(paper.area)}`;
  modalVenueEl.textContent = `${paper.venue} · ${paper.date}`;
  modalTitleEl.textContent = paper.title;
  modalAuthorsEl.textContent = paper.authors;
  modalAbstractEl.textContent = paper.abstract;
  modalBibtexEl.textContent = paper.bibtex;
  copyBibtexBtn.textContent = "Copy BibTeX";

  modalEl.classList.add("open");
  modalEl.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modalEl.classList.remove("open");
  modalEl.setAttribute("aria-hidden", "true");
}

// Filter pill click events
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setActiveFilter(btn.dataset.filter);
  });
});

// Research Area card click -> filter publications and scroll down
areaCards.forEach((card) => {
  card.addEventListener("click", () => {
    const area = card.dataset.area;
    setActiveFilter(area);
    document.getElementById("publications").scrollIntoView({ behavior: "smooth" });
  });
});

// Featured cards -> open corresponding publication modal
document.querySelectorAll(".featured-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const index = Number(btn.dataset.featured);
    if (PUBLICATIONS[index]) {
      openModal(PUBLICATIONS[index]);
    }
  });
});

// Live search input
searchInputEl.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderPublications();
});

// Modal close events
modalCloseBtn.addEventListener("click", closeModal);
modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalEl.classList.contains("open")) {
    closeModal();
  }
});

// Copy BibTeX with local file:// fallback
copyBibtexBtn.addEventListener("click", () => {
  const text = modalBibtexEl.textContent;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      copyBibtexBtn.textContent = "Copied!";
    });
  } else {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    copyBibtexBtn.textContent = "Copied!";
  }
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Automatic clean SVG fallback if any external image fails offline
document.querySelectorAll("img[data-fallback]").forEach((img) => {
  img.addEventListener("error", () => {
    const label = encodeURIComponent(img.dataset.fallback || "Ai Research");
    img.src = `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect width='640' height='360' fill='%23e2e8f0'/%3E%3Crect x='24' y='24' width='592' height='312' fill='none' stroke='%2394a3b8' stroke-width='2'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%23334155'%3E${label}%3C/text%3E%3C/svg%3E`;
  });
});

// Initial render
renderPublications();