const SITES = [
  {
    id: "hn",
    name: "Hacker News",
    url: "https://news.ycombinator.com/",
    role: "Stress · density",
    note: "Quiet the chrome. Keep the list dense.",
  },
  {
    id: "craigslist",
    name: "Craigslist",
    url: "https://sfbay.craigslist.org/",
    role: "Stress · link index",
    note: "Quiet the blue without emptying the index.",
  },
  {
    id: "wikipedia",
    name: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Scandinavian_design",
    role: "Stress · long-form",
    note: "Keep infobox, contents, and article density.",
  },
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/torvalds/linux",
    role: "Stress · product chrome",
    note: "Every action remains. Primer goes quiet.",
  },
  {
    id: "stripe",
    name: "Stripe",
    url: "https://stripe.com/",
    role: "Stress · marketing",
    note: "Chapters and one anchor, without the gradients.",
  },
  {
    id: "ikea",
    name: "IKEA",
    url: "https://www.ikea.com/us/en/p/kallax-shelf-unit-white-80275887/",
    role: "Stress · commerce",
    note: "Product media leads. Price and cart stay together.",
  },
  {
    id: "yahoo-finance",
    name: "Yahoo Finance",
    url: "https://finance.yahoo.com/quote/SPCX/",
    role: "Stress · dense data",
    note: "Neutral chrome. Up and down keep their colour.",
  },
  {
    id: "discord",
    name: "Discord",
    url: "https://discord.com/",
    role: "Stress · dark canvas",
    note: "Invert the ladder without tinting the greys.",
  },
  {
    id: "imdb",
    name: "IMDb",
    url: "https://www.imdb.com/chart/top/",
    role: "Stress · ranked list",
    note: "250 films, one rank each. Posters carry the colour.",
  },
  {
    id: "aws",
    name: "AWS",
    url: "https://aws.amazon.com/products/?nc2=h_prod_fs_prod&sc_channel=ps",
    role: "Stress · catalog",
    note: "237 services. Make the list findable, not louder.",
  },
];

const list = document.getElementById("site-list");
const nameEl = document.getElementById("site-name");
const beforeEl = document.getElementById("img-before");
const afterEl = document.getElementById("img-after");
const compareEl = document.getElementById("compare");
const btnDesktop = document.getElementById("btn-desktop");
const btnMobile = document.getElementById("btn-mobile");

const state = {
  index: 0,
  viewport: window.matchMedia("(max-width: 700px)").matches ? "mobile" : "desktop",
};

function readHash() {
  const id = location.hash.replace(/^#/, "");
  const index = SITES.findIndex((site) => site.id === id);
  if (index >= 0) state.index = index;
}

function shot(site, which) {
  return `demos/${site.id}/${state.viewport}-${which}.png`;
}

function renderNav() {
  list.replaceChildren(
    ...SITES.map((site, index) => {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = site.name;
      button.addEventListener("click", () => select(index));
      li.append(button);
      return li;
    })
  );
  syncNav();
}

function syncNav() {
  const buttons = [...list.querySelectorAll("button")];
  buttons.forEach((button, index) => {
    if (index === state.index) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  revealCurrentChip();
}

function revealCurrentChip() {
  const current = list.querySelectorAll("button")[state.index];
  if (!(current instanceof HTMLElement)) return;

  const item = current.closest("li") ?? current;
  const itemRect = item.getBoundingClientRect();
  const scrollerRect = list.getBoundingClientRect();
  if (itemRect.left < scrollerRect.left) {
    list.scrollLeft -= scrollerRect.left - itemRect.left;
  } else if (itemRect.right > scrollerRect.right) {
    list.scrollLeft += itemRect.right - scrollerRect.right;
  }
}

// A site can be listed before its shots exist, while its theme is still being
// written. Say so in the frame rather than showing a broken image.
function setShot(img, site, which) {
  const frame = img.closest(".frame");
  frame.classList.remove("pending");
  img.hidden = false;
  img.alt = `${site.name} ${state.viewport} ${which}`;
  img.onerror = () => {
    img.hidden = true;
    frame.classList.add("pending");
  };
  img.src = shot(site, which);
}

function renderStage() {
  const site = SITES[state.index];
  nameEl.textContent = site.name;
  setShot(beforeEl, site, "before");
  setShot(afterEl, site, "after");
  compareEl.classList.toggle("mobile", state.viewport === "mobile");
  btnDesktop.setAttribute("aria-pressed", String(state.viewport === "desktop"));
  btnMobile.setAttribute("aria-pressed", String(state.viewport === "mobile"));

  const nextHash = `#${site.id}`;
  if (location.hash !== nextHash) history.replaceState(null, "", nextHash);
}

function select(index) {
  state.index = (index + SITES.length) % SITES.length;
  syncNav();
  renderStage();
}

function setViewport(viewport) {
  state.viewport = viewport;
  renderStage();
}

btnDesktop.addEventListener("click", () => setViewport("desktop"));
btnMobile.addEventListener("click", () => setViewport("mobile"));

document.addEventListener("keydown", (event) => {
  if (event.target instanceof HTMLInputElement) return;
  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
    event.preventDefault();
    select(state.index + 1);
  } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
    event.preventDefault();
    select(state.index - 1);
  } else if (event.key === "d" || event.key === "D") {
    setViewport("desktop");
  } else if (event.key === "m" || event.key === "M") {
    setViewport("mobile");
  }
});

readHash();
renderNav();
renderStage();
if (document.fonts?.ready) document.fonts.ready.then(revealCurrentChip);

const INSTALL_COMMAND = "npx skills add ericzakariasson/scandinavian-design";
const installCmd = document.getElementById("install-cmd");
let copiedTimer = 0;

installCmd.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(INSTALL_COMMAND);
  } catch {
    return;
  }

  installCmd.textContent = "Copied";
  window.clearTimeout(copiedTimer);
  copiedTimer = window.setTimeout(() => {
    installCmd.textContent = INSTALL_COMMAND;
  }, 1600);
});
