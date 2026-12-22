// Small, dependency-free behaviour for the Plain Spoken website pages.
// The humanizer app itself lives in app.html and loads its own scripts.

// Mobile navigation toggle.
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Footer year.
for (const el of document.querySelectorAll("#year")) el.textContent = String(new Date().getFullYear());

// The proof sheet on the home page: rotate through real before/after examples.
const examples = [
  {
    before: "97% AI-sounding",
    after: "5% after rewrite",
    original: 'Furthermore, it is <mark>important to note</mark> that artificial intelligence is able to <mark>leverage</mark> data <mark>in order to</mark> <mark>enhance</mark> decision-making. Moreover, this technology <mark>plays a crucial role in today\'s fast-paced</mark> world.',
    rewrite: '<mark>Also, worth noting:</mark> artificial intelligence can use data to improve decision-making. <mark>Also,</mark> this technology matters a lot <mark>these days.</mark>',
    caption: "The marked words are what the checker flags.",
  },
  {
    before: "88% AI-sounding",
    after: "9% after rewrite",
    original: 'In conclusion, it is <mark>essential</mark> to <mark>utilize</mark> these tools effectively. <mark>Moreover,</mark> the <mark>comprehensive</mark> platform <mark>seamlessly</mark> streamlines workflows, <mark>empowering</mark> teams to <mark>foster</mark> collaboration.',
    rewrite: '<mark>In short,</mark> it matters to use these tools well. <mark>Plus,</mark> the full platform smoothly simplifies workflows. It gives teams room to build collaboration.',
    caption: "Long, even sentences get shortened and varied too.",
  },
  {
    before: "92% AI-sounding",
    after: "7% after rewrite",
    original: 'The <mark>cutting-edge</mark> system <mark>delve</mark>s into user behaviour <mark>to shed light on</mark> engagement. <mark>Additionally,</mark> it <mark>is able to</mark> <mark>unlock</mark> <mark>vibrant</mark>, <mark>meticulous</mark> insights for every team.',
    rewrite: 'The <mark>latest</mark> system digs into user behaviour <mark>to explain</mark> engagement. <mark>Also,</mark> it <mark>can</mark> open up bright, <mark>careful</mark> insights for every team.',
    caption: "Each run rewrites a little differently — this is one version.",
  },
];

const proofNext = document.getElementById("proof-next");
if (proofNext) {
  let index = 0;
  const original = document.getElementById("proof-original");
  const rewrite = document.getElementById("proof-rewrite");
  const before = document.getElementById("proof-before");
  const after = document.getElementById("proof-after");
  const caption = document.getElementById("proof-caption");
  proofNext.addEventListener("click", () => {
    index = (index + 1) % examples.length;
    const ex = examples[index];
    original.innerHTML = ex.original;
    rewrite.innerHTML = ex.rewrite;
    before.textContent = ex.before;
    after.textContent = ex.after;
    caption.textContent = ex.caption;
  });
}
