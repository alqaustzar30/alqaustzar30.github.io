/* ============ STATE & HELPERS ============ */
let lang = "id",
  tcat = "Semua",
  expanded = false,
  pcat = "All",
  ccat = "All";
const t = (k) => T[lang][k] ?? T.id[k] ?? "";
/* ambil teks sesuai bahasa aktif bila datanya berbentuk { id, en } */
const tr = (v) =>
  v && !Array.isArray(v) && typeof v === "object" ? (v[lang] ?? v.id) : v;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const uri = (s) => "data:image/svg+xml;utf8," + encodeURIComponent(s);
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const ICO = {
  gh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2
      2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2
      s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1
      a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6
      -.6.6-.6 1.2-.5 2V21"/>
  </svg>`,
  ext: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M7 17 17 7M8 7h9v9"/>
  </svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="11" width="16" height="10" rx="2"/>
    <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
  </svg>`,
  img: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="3"/>
    <circle cx="9" cy="9" r="2"/>
    <path d="m21 15-5-5L5 21"/>
  </svg>`,
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6 2h8l6 6v14H6zM14 2v6h6M9 13h8M9 17h8"/>
  </svg>`,
  chk: `<svg viewBox="0 0 24 24" fill="none" stroke="#9d9894" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2l2.4 2.1 3.2-.2.9 3.1 2.8 1.6-1 3 1 3-2.8 1.6-.9 3.1-3.2-.2
      L12 22l-2.4-2.1-3.2.2-.9-3.1L2.7 15.4l1-3-1-3 2.8-1.6.9-3.1 3.2.2z
      M8.5 12l2.5 2.5L16 9.5"/>
  </svg>`,
};

/* placeholder gambar (otomatis dipakai bila file gambar belum ada) */
const phProj = (p, idx = 0) => {
  const [from, to] = p.c;
  const dark = !!p.dark;
  const ink = dark ? "#fff" : "#1a1a1a";
  const sub = dark ? "#9fe6c4" : "#8a93a3";
  const bg = dark ? "#0f1c17" : "#fff";
  const stroke = dark ? "#2a4a3e" : "#cfd6e0";
  const box = dark ? "#16302a" : "#eef1f6";
  const name = esc(p.n.length > 24 ? p.n.slice(0, 24) + "…" : p.n);
  const slideLabel =
    idx === 0 ? "SLIDE 1 · FOTO PROYEK" : "SLIDE 2 · TANGKAPAN LAYAR";

  const cards = [0, 1, 2]
    .map(
      (i) => `
      <rect x="${62 + i * 178}" y="196" width="160" height="110" rx="10" fill="${box}"/>
      <rect x="${76 + i * 178}" y="214" width="70" height="8" rx="4" fill="${sub}"/>
      <rect x="${76 + i * 178}" y="240" width="100" height="16" rx="6" fill="${ink}" opacity=".75"/>`,
    )
    .join("");

  return uri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${from}"/>
          <stop offset="1" stop-color="${to}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <rect x="40" y="36" width="560" height="430" rx="16" fill="${bg}" stroke="${stroke}" stroke-width="6"/>
      <text x="62" y="72" font-family="Arial" font-weight="700" font-size="14" fill="${sub}">${slideLabel}</text>
      <rect x="470" y="58" width="110" height="16" rx="8" fill="${dark ? "#1f8a5f" : "#e03e3e"}"/>
      <text x="62" y="134" font-family="Arial" font-weight="700" font-size="30" fill="${ink}">${name}</text>
      <rect x="62" y="156" width="300" height="10" rx="5" fill="${sub}" opacity=".6"/>
      ${cards}
      <rect x="560" y="120" width="170" height="346" rx="26" fill="${bg}" stroke="${dark ? stroke : "#1f2630"}" stroke-width="7"/>
      <rect x="580" y="156" width="90" height="10" rx="5" fill="${sub}"/>
      <rect x="580" y="182" width="130" height="14" rx="6" fill="${ink}" opacity=".8"/>
      <rect x="580" y="220" width="130" height="70" rx="10" fill="${box}"/>
    </svg>`);
};

const phCert = (c) => {
  if (c.cat === "Media Coverage") {
    return uri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
        <rect width="640" height="400" fill="${c.c}"/>
        <rect x="36" y="28" width="568" height="344" rx="14" fill="#ffffff" stroke="#d5dde8" stroke-width="3"/>
        <path d="M36 42a14 14 0 0 1 14-14h540a14 14 0 0 1 14 14v28H36V42z" fill="#1c2333"/>
        <circle cx="62" cy="49" r="5.5" fill="#ef4444"/>
        <circle cx="80" cy="49" r="5.5" fill="#f59e0b"/>
        <circle cx="98" cy="49" r="5.5" fill="#10b981"/>
        <text x="320" y="54" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="#e2e8f0">NEWS ARTICLE · SCREENSHOT</text>
        <rect x="68" y="94" width="160" height="14" rx="7" fill="#2563eb" opacity=".85"/>
        <rect x="68" y="124" width="504" height="20" rx="6" fill="#1e293b"/>
        <rect x="68" y="154" width="380" height="16" rx="6" fill="#475569"/>
        <rect x="68" y="192" width="220" height="146" rx="10" fill="#e2e8f0"/>
        <rect x="308" y="196" width="264" height="10" rx="5" fill="#94a3b8"/>
        <rect x="308" y="218" width="240" height="10" rx="5" fill="#cbd5e1"/>
        <rect x="308" y="240" width="252" height="10" rx="5" fill="#cbd5e1"/>
        <rect x="308" y="262" width="200" height="10" rx="5" fill="#cbd5e1"/>
        <rect x="308" y="302" width="136" height="32" rx="16" fill="#1c2333"/>
      </svg>`);
  }
  return uri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
      <rect width="640" height="400" fill="${c.c}"/>
      <rect x="24" y="22" width="592" height="356" fill="none" stroke="#1c2333" stroke-width="3"/>
      <text x="320" y="114" text-anchor="middle" font-family="Georgia" font-size="28" fill="#1c2333">CERTIFICATE</text>
      <text x="320" y="182" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="32" fill="#2a8f86">${esc(profile.name)}</text>
      <rect x="170" y="216" width="300" height="8" rx="4" fill="#9aa3b2"/>
      <rect x="210" y="238" width="220" height="8" rx="4" fill="#c3c9d3"/>
      <circle cx="536" cy="316" r="28" fill="#1c2333" opacity=".85"/>
      <rect x="64" y="306" width="90" height="46" fill="#1c2333" opacity=".9"/>
    </svg>`);
};

const phDoc = (j, idx = 0) => {
  const palettes = [
    ["#2f2726", "#dcc3bd"],
    ["#1f2c2a", "#9fe6c4"],
    ["#242838", "#b9c7ff"],
    ["#332820", "#f4cfa8"],
  ];
  const [bg, acc] = palettes[idx % palettes.length];
  const org = esc(String(j.o || "Experience").slice(0, 28));
  return uri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
      <rect width="640" height="480" fill="${bg}"/>
      <circle cx="520" cy="95" r="140" fill="${acc}" opacity=".14"/>
      <circle cx="110" cy="400" r="160" fill="${acc}" opacity=".1"/>
      <rect x="44" y="42" width="552" height="396" rx="22" fill="rgba(255,255,255,.04)" stroke="${acc}" stroke-opacity=".35" stroke-width="2"/>
      <rect x="76" y="76" width="164" height="28" rx="14" fill="${acc}" opacity=".2"/>
      <text x="158" y="95" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="${acc}">DOKUMENTASI #${idx + 1}</text>
      <text x="76" y="156" font-family="Arial" font-weight="700" font-size="24" fill="#ffffff">${org}</text>
      <rect x="76" y="186" width="488" height="190" rx="14" fill="rgba(0,0,0,.28)"/>
      <circle cx="235" cy="260" r="26" fill="${acc}" opacity=".75"/>
      <path d="M135 352l86-74 62 52 78-68 118 90z" fill="${acc}" opacity=".55"/>
    </svg>`);
};

const phEdu = (n) => {
  const top = n ? "#8a8a8a" : "#a6a6a6";
  const figure = n
    ? `<path d="M180 700V260l140-60 120 40v460z" fill="#3a3a3a"/>
       <path d="M200 330h200M200 400h200M200 470h200" stroke="#777" stroke-width="10"/>`
    : `<circle cx="300" cy="300" r="80" fill="#4a4a4a"/>
       <path d="M130 700c10-170 90-250 170-250s160 80 170 250z" fill="#3a3a3a"/>`;

  return uri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${top}"/>
          <stop offset="1" stop-color="#2a2a2a"/>
        </linearGradient>
      </defs>
      <rect width="600" height="700" fill="url(#g)"/>
      ${figure}
    </svg>`);
};

const isVideo = (src) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(src || "");

const fb = (src, f, alt = "") => {
  if (isVideo(src)) {
    return `<video src="${src}" poster="${f}" muted loop playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;flex:0 0 100%;display:block"></video>`;
  }
  return `<img src="${src || f}" data-fb="${f}" alt="${esc(alt)}" loading="lazy">`;
};

function fixImgs(root = document) {
  $$("img[data-fb]", root).forEach((i) => {
    if (i._f) return;
    i._f = 1;

    const raw = i.getAttribute("src") || "";
    const base = raw.replace(/\.(jpe?g|png|webp)$/i, "");
    const exts = [".jpg", ".jpeg", ".png", ".webp"];
    const candidates = [];

    [
      base,
      base.replace(/\/SMA\//, "/sma/").replace(/\/Kuliah\//, "/kuliah/"),
      base.replace(/\/sma\//, "/SMA/").replace(/\/kuliah\//, "/Kuliah/"),
    ].forEach((b) => {
      exts.forEach((ext) => {
        const url = b + ext;
        if (url !== raw && !candidates.includes(url)) candidates.push(url);
      });
    });

    let tryIdx = 0;
    i.addEventListener("error", () => {
      if (tryIdx < candidates.length) {
        i.src = candidates[tryIdx++];
      } else {
        i.src = i.dataset.fb;
      }
    });
  });

  $$("video", root).forEach((v) => {
    if (v._f) return;
    v._f = 1;
    v.addEventListener("error", () => {
      const img = document.createElement("img");
      img.src = v.poster;
      img.alt = "";
      v.replaceWith(img);
    });
  });
}

const iconImg = (s) => {
  const fallback = s[0].replace(/[^A-Za-z0-9]/g, "").slice(0, 2);
  return `<img src="${si(s[4], s[5])}" alt="" loading="lazy"
    onerror="this.outerHTML='${fallback}'">`;
};

/* ============ REVEAL / STAGGER ============ */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
);
function watch(c) {
  [...c.children].forEach((e, i) => {
    if (e.tagName === "svg") return;
    e.classList.add("rv");
    e.style.transitionDelay = (i % 6) * 70 + "ms";
    io.observe(e);
  });
}
function pop(c) {
  if (reduce) return;
  [...c.children].forEach((e, i) =>
    e.animate(
      [
        { opacity: 0, transform: "translateY(20px) scale(.96)", filter: "blur(5px)" },
        { opacity: 1, transform: "none", filter: "none" },
      ],
      {
        duration: 650,
        delay: i * 55,
        easing: "cubic-bezier(.2,.75,.2,1)",
        fill: "backwards",
      },
    ),
  );
}
$$(".rv").forEach((e) => io.observe(e));

/* ============ RENDER ============ */
function renderStatic() {
  const im = (s) =>
    `<img src="${si(s[0], s[3])}" alt="" onerror="this.replaceWith('${s[4]}')">`;
  $("#heroSoc").innerHTML = socials
    .map(
      (s) =>
        `<a href="${s[1]}" target="_blank" rel="noopener" aria-label="${s[2]}">${im(s)}</a>`,
    )
    .join("");
  $("#soc2").innerHTML = socials
    .map(
      (s) =>
        `<a href="${s[1]}" target="_blank" rel="noopener"><i>${im(s)}</i>${s[2]}</a>`,
    )
    .join("");
  $("#hmName").textContent = profile.name;
  $("#hmRole").textContent = profile.role;
  $("#hmLoc").textContent = profile.loc;
  $("#hmMail").textContent = profile.email;
}
function renderJobs(first) {
  const lines = (v, cls) =>
    v
      ? []
          .concat(tr(v))
          .map((x) => `<p class="${cls}">${x}</p>`)
          .join("")
      : "";
  const chips = (arr) =>
    arr && arr.length
      ? `<div class="sk">${arr.map((x) => `<span>${x}</span>`).join("")}</div>`
      : "";
  const badge = (j) => (j.now ? `<span class="now">${t("now")}</span>` : "");

  $("#jobs").innerHTML = jobs
    .map(
      (j, idx) => `
      <div class="card job spot">
        <h3><span>${tr(j.t)}</span>${badge(j)}</h3>
        <div class="row">
          <div class="l">
            <span>${j.o}<br>${tr(j.type)}</span>
            <span>${tr(j.d)}<br>${tr(j.loc)}</span>
          </div>
          <div class="jr">
            ${lines(j.desc, "desc")}
            <ul>${tr(j.l)
              .map((x) => `<li>${x}</li>`)
              .join("")}</ul>
            ${lines(j.close, "close")}
            <div class="jfoot">
              ${chips(j.skills)}
              <button type="button" class="views-btn" data-job-idx="${idx}" aria-label="Views ${esc(tr(j.t))}">
                ${ICO.eye}
                <span>Views</span>
              </button>
            </div>
          </div>
        </div>
      </div>`,
    )
    .join("");

  if (first) watch($("#jobs"));
}
function moveInd() {
  const b = $("#ttabs button.on"),
    i = $("#ttabs .ind");
  if (b && i) {
    i.style.width = b.offsetWidth + "px";
    i.style.transform = `translateX(${b.offsetLeft}px)`;
  }
}
function renderTech(animate) {
  $("#ttabs").innerHTML =
    `<span class="ind"></span>` +
    tc
      .map(
        (c) =>
          `<button class="${c == tcat ? "on" : ""}" data-t="${c}">${c == "Semua" ? t("all") : c}</button>`,
      )
      .join("");
  const list = stack.filter((s) => tcat == "Semua" || s[1] == tcat),
    shown = expanded ? list : list.slice(0, 6),
    box = $("#tech");
  box.innerHTML = shown
    .map(
      (s) => `
      <div class="t" style="--g:${s[3]}">
        <span class="ic">${iconImg(s)}</span>
        <div><b>${s[0]}</b></div>
      </div>`,
    )
    .join("");
  const m = $("#tmore");
  m.style.display = list.length > 6 ? "block" : "none";
  m.lastElementChild.textContent =
    (expanded ? t("less") : `${t("more")} (${list.length})`) + (expanded ? "  ⌃" : "  ⌄");
  animate ? pop(box) : watch(box);
  requestAnimationFrame(moveInd);
}
function renderFlow() {
  const steps = flow
    .map(
      (f, i) => `
      <div class="card step spot ${i % 2 ? "r" : ""} ${i % 3 == 0 ? "pk" : ""}">
        <span class="tag">${f[0]}</span>
        <h3><i>${f[1]}</i>${f[2]}</h3>
        <p>${f[3]}</p>
      </div>`,
    )
    .join("");
  $("#flow").innerHTML = `<svg class="fsvg" id="fsvg"></svg>${steps}`;
  watch($("#flow"));
  setTimeout(drawFlow, 80);
}
function drawFlow() {
  const box = $("#flow"),
    svg = $("#fsvg");
  if (!svg) return;
  const st = $$(".step", box),
    bb = box.getBoundingClientRect();
  let d = "";
  for (let i = 0; i < st.length - 1; i++) {
    const a = st[i].getBoundingClientRect(),
      b = st[i + 1].getBoundingClientRect(),
      right = i % 2 === 0,
      dir = right ? 1 : -1,
      r = 18,
      sx = (right ? a.right : a.left) - bb.left,
      sy = a.top + a.height / 2 - bb.top,
      tx = b.left + b.width / 2 - bb.left,
      ty = b.top - bb.top - 3;
    d += `<path d="M${sx} ${sy}H${tx - dir * r}Q${tx} ${sy} ${tx} ${sy + r}V${ty - 9}"/>
      <path class="ar" d="M${tx - 4} ${ty - 9}L${tx} ${ty - 2}L${tx + 4} ${ty - 9}"/>`;
  }
  svg.innerHTML = d;
}
function setProjSlide(card, idx) {
  const track = $(".slides", card);
  if (!track) return;
  const total = track.children.length;
  const next = ((idx % total) + total) % total;
  card.dataset.idx = next;
  track.style.transform = `translateX(-${next * 100}%)`;
  [...track.children].forEach((el, i) => {
    if (el.tagName === "VIDEO") {
      if (i === next) el.play().catch(() => {});
      else el.pause();
    }
  });
  $$(".sdots span", card).forEach((d, i) => d.classList.toggle("on", i === next));
  const ct = $(".ct span", card);
  if (ct) ct.textContent = `${next + 1}/${total}`;
}
function renderProj(animate) {
  const count = (c) => (c == "All" ? proj.length : proj.filter((p) => p.cat == c).length);

  $("#pchips").innerHTML = pcats
    .map(
      (c) => `
      <button class="${c == pcat ? "on" : ""}" data-p="${c}">${c}<em>${count(c)}</em></button>`,
    )
    .join("");

  const box = $("#pj");
  box.innerHTML = proj
    .filter((p) => pcat == "All" || p.cat == pcat)
    .map((p) => {
      const imgs = p.imgs && p.imgs.length ? p.imgs : [p.img || ""];
      const slidesHtml = imgs
        .map((src, i) => fb(src, phProj(p, i), `${p.n} - Slide ${i + 1}`))
        .join("");
      const dotsHtml =
        imgs.length > 1
          ? `<button type="button" class="sbtn prev" data-sdir="-1" aria-label="Slide sebelumnya">‹</button>
             <button type="button" class="sbtn next" data-sdir="1" aria-label="Slide berikutnya">›</button>
             <div class="sdots">${imgs
               .map((_, i) => `<span class="${i === 0 ? "on" : ""}" data-sidx="${i}"></span>`)
               .join("")}</div>`
          : "";

      const liveAction = p.link
        ? `<a class="pbtn live" href="${p.link}" ${p.link.startsWith("#") ? "" : 'target="_blank" rel="noopener"'}><span class="dot"></span>${t("liveBtn")} ${ICO.ext}</a>`
        : `<span class="pbtn priv">${ICO.lock}${t("privBtn")}</span>`;

      const ghAction = p.gh
        ? `<a class="pbtn gh" href="${p.gh}" target="_blank" rel="noopener">${ICO.gh}GitHub</a>`
        : "";

      return `
      <article class="p" data-idx="0">
        <div class="im">
          <div class="slides">${slidesHtml}</div>
          ${dotsHtml}
        </div>
        <div class="st">${p.tech.map((x) => `<img src="${si(x)}" alt="">`).join("")}</div>
        <div class="ft">
          <div class="tt">
            <h4>${esc(p.n)}</h4>
            <span class="ct" data-sdir="1" title="Klik untuk ganti slide">${ICO.img}<span>1/${imgs.length}</span></span>
          </div>
          <div class="ds">${esc(tr(p.d))}</div>
          <div class="acts">
            ${liveAction}
            ${ghAction}
          </div>
        </div>
      </article>`;
    })
    .join("");

  fixImgs(box);
  animate ? pop(box) : watch(box);
}

function renderCert(animate) {
  const count = (c) =>
    c == "All" ? certs.length : certs.filter((x) => x.cat == c).length;

  $("#cchips").innerHTML = ccats
    .map(
      (c) => `
      <button class="${c == ccat ? "on" : ""}" data-c="${c}">${c}<em>${count(c)}</em></button>`,
    )
    .join("");

  const verify = (c) =>
    c.v
      ? `<a href="${c.v}" target="_blank" rel="noopener">${ICO.chk}${t("ver")} ↗</a>`
      : "";

  const box = $("#cg");
  box.innerHTML = certs
    .filter((c) => ccat == "All" || c.cat == ccat)
    .map((c) => {
      const isMedia = c.cat === "Media Coverage";
      const btnIcon = isMedia ? ICO.ext : ICO.doc;
      const btnLabel = isMedia ? t("newsBtn") : t("pdf");
      const idHtml = c.id ? `<code>ID: ${esc(c.id)}</code>` : "";
      return `
      <div class="cw">
        <article class="c spot">
          <div class="im">${fb(c.img, phCert(c), c.t)}</div>
          <div class="in">
            ${idHtml}
            <h4 title="${esc(c.t)}">${esc(c.t)}</h4>
            <div class="by">${esc(c.by)}</div>
            <div class="tg">${c.tags.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
            <div class="df"><span>${esc(c.date)}</span>${verify(c)}</div>
          </div>
        </article>
        <a class="pdf" href="${c.pdf}" target="_blank" rel="noopener">${btnIcon}<span>${btnLabel}</span></a>
      </div>`;
    })
    .join("");

  fixImgs(box);
  animate ? pop(box) : watch(box);
}

/* ============ HEADINGS (isi huruf saat scroll) ============ */
function setH2(h, txt) {
  const chars = [...txt]
    .map((ch) =>
      ch == " " ? " " : `<span class="ch">${ch === "&" ? "&amp;" : ch}</span>`,
    )
    .join("");
  h.innerHTML = `<span class="tx">${chars}</span>`;
  h._c = $$(".ch", h);
}
function fillH2() {
  const vh = innerHeight;
  $$(".h2").forEach((h) => {
    if (!h._c) return;
    const r = h.getBoundingClientRect(),
      p = Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (vh * 0.42))),
      n = Math.ceil(p * h._c.length);
    h._c.forEach((c, i) => c.classList.toggle("on", i < n));
  });
}

/* ============ STATISTIK HOME (otomatis dari data.js) ============ */
const statLabels = {
  id: ["Proyek", "Pencapaian", "Teknologi"],
  en: ["Projects", "Achievements", "Technologies"],
};
function renderStats() {
  const box = $("#hmStats");
  if (!box) return;
  const nums = [proj.length, certs.length, stack.length];
  box.innerHTML = statLabels[lang]
    .map((label, i) => `<div><b>${nums[i]}</b><small>${label}</small></div>`)
    .join("");
}

/* ============ POP-UP DOKUMENTASI EXPERIENCE (3D COVERFLOW) ============ */
let expModalState = {
  jobIdx: 0,
  slideIdx: 0,
  items: [],
  wheelLock: 0,
  dragStartX: 0,
  dragging: false,
  dragMoved: false,
};

function getJobDocs(j) {
  const raw = j.docs || j.imgs || j.gallery;
  if (Array.isArray(raw) && raw.length) {
    return raw.map((item, i) => {
      if (typeof item === "string") {
        return {
          img: item,
          title: `${tr(j.t)} — ${lang === "id" ? "Dokumentasi" : "Documentation"} #${i + 1}`,
          sub: `${j.o} · ${tr(j.d)}`,
          tag: (j.skills && j.skills[0]) || tr(j.type),
        };
      }
      return {
        img: item.img || "",
        title:
          tr(item.title) ||
          `${tr(j.t)} — ${lang === "id" ? "Dokumentasi" : "Documentation"} #${i + 1}`,
        sub: tr(item.sub) || `${j.o} · ${tr(j.d)}`,
        tag: tr(item.tag) || (j.skills && j.skills[0]) || tr(j.type),
      };
    });
  }

  const points = tr(j.l) || [];
  const count = Math.max(4, Math.min(5, points.length || 4));
  return Array.from({ length: count }, (_, i) => ({
    img: "",
    title:
      lang === "id"
        ? `Dokumentasi Kegiatan #${i + 1}`
        : `Activity Documentation #${i + 1}`,
    sub: points[i] || `${j.o} · ${tr(j.loc)}`,
    tag: (j.skills && j.skills[i % j.skills.length]) || tr(j.type),
  }));
}

function setupExpModal() {
  if ($("#expModal")) return;
  const el = document.createElement("div");
  el.id = "expModal";
  el.className = "exp-modal";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.innerHTML = `
    <div class="exp-box">
      <div class="exp-hd">
        <div class="exp-hd-info">
          <div class="exp-hd-kicker" id="expKicker"></div>
          <h3 id="expTitle"></h3>
          <p id="expSub"></p>
        </div>
        <div class="exp-hd-act">
          <span class="exp-cnt" id="expCnt">1 / 1</span>
          <button type="button" class="exp-x" id="expClose" aria-label="Tutup pop-up">
            <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
      </div>

      <div class="exp-stage" id="expStage">
        <button type="button" class="exp-nav prev" id="expPrev" aria-label="Foto sebelumnya">
          <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <div class="exp-track" id="expTrack"></div>
        <button type="button" class="exp-nav next" id="expNext" aria-label="Foto berikutnya">
          <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>

      <div class="exp-cap">
        <h4 id="expCapTitle"></h4>
        <p id="expCapSub"></p>
        <div class="exp-cap-meta">
          <span id="expCapTag"></span>
          <em id="expCapOrg" style="font-style:normal"></em>
        </div>
        <div class="exp-dots" id="expDots"></div>
        <div class="exp-hint" id="expHint"></div>
      </div>
    </div>
  `;
  document.body.appendChild(el);

  const stage = $("#expStage");
  stage.addEventListener(
    "wheel",
    (e) => {
      if (!$("#expModal").classList.contains("open")) return;
      e.preventDefault();
      const now = Date.now();
      if (now - expModalState.wheelLock < 240) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 8) return;
      expModalState.wheelLock = now;
      stepExpSlide(delta > 0 ? 1 : -1);
    },
    { passive: false },
  );

  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".exp-nav")) return;
    expModalState.dragging = true;
    expModalState.dragMoved = false;
    expModalState.dragStartX = e.clientX;
  });
  stage.addEventListener("pointermove", (e) => {
    if (!expModalState.dragging) return;
    const dx = e.clientX - expModalState.dragStartX;
    if (Math.abs(dx) > 10) expModalState.dragMoved = true;
    if (Math.abs(dx) > 46) {
      expModalState.dragging = false;
      stepExpSlide(dx < 0 ? 1 : -1);
    }
  });
  const endDrag = () => {
    expModalState.dragging = false;
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
}

function updateExpCoverflow() {
  const track = $("#expTrack");
  const stage = $("#expStage");
  if (!track || !stage) return;

  const slides = $$(".exp-slide", track);
  const total = slides.length;
  if (!total) return;

  const cur = expModalState.slideIdx;
  const mobile = stage.clientWidth < 640;

  slides.forEach((el, i) => {
    const diff = i - cur;
    const abs = Math.abs(diff);
    const sign = Math.sign(diff);

    el.classList.toggle("on", diff === 0);

    if (abs > 2) {
      el.style.opacity = "0";
      el.style.pointerEvents = "none";
      el.style.zIndex = "1";
      el.style.transform = `translate(-50%, -50%) translate3d(${sign * 135}%, 0, -240px) scale(0.55)`;
      return;
    }

    const tx = sign * (abs === 0 ? 0 : abs === 1 ? (mobile ? 46 : 56) : mobile ? 82 : 102);
    const sc = abs === 0 ? 1 : abs === 1 ? (mobile ? 0.82 : 0.84) : mobile ? 0.68 : 0.7;
    const ry = -sign * (abs === 0 ? 0 : abs === 1 ? (mobile ? 18 : 20) : mobile ? 26 : 30);

    el.style.opacity = abs === 0 ? "1" : abs === 1 ? "0.86" : "0.52";
    el.style.pointerEvents = "auto";
    el.style.zIndex = String(10 - abs);
    el.style.transform = `translate(-50%, -50%) translateX(${tx}%) rotateY(${ry}deg) scale(${sc})`;
  });

  const item = expModalState.items[cur];
  const j = jobs[expModalState.jobIdx];
  $("#expCnt").textContent = `${cur + 1} / ${total}`;
  $("#expCapTitle").textContent = item.title;
  $("#expCapSub").textContent = item.sub;
  $("#expCapTag").textContent = item.tag;
  $("#expCapOrg").textContent = j ? j.o : "";
  $$("#expDots button").forEach((d, i) => d.classList.toggle("on", i === cur));
}

function stepExpSlide(dir) {
  const total = expModalState.items.length;
  if (!total) return;
  expModalState.slideIdx = (expModalState.slideIdx + dir + total) % total;
  updateExpCoverflow();
}

function openExpModal(jobIdx) {
  setupExpModal();
  const j = jobs[jobIdx];
  if (!j) return;

  const items = getJobDocs(j);
  expModalState.jobIdx = jobIdx;
  expModalState.slideIdx = 0;
  expModalState.items = items;

  $("#expKicker").textContent =
    lang === "id" ? "Dokumentasi Pengalaman" : "Experience Documentation";
  $("#expTitle").textContent = tr(j.t);
  $("#expSub").textContent = `${j.o} · ${tr(j.d)}`;
  $("#expHint").textContent =
    lang === "id"
      ? "Scroll mouse, geser foto, atau klik panah untuk melihat dokumentasi"
      : "Scroll mouse, swipe photos, or click arrows to browse documentation";

  const track = $("#expTrack");
  track.innerHTML = items
    .map(
      (item, i) => `
      <div class="exp-slide" data-exp-slide="${i}">
        ${fb(item.img, phDoc(j, i), item.title)}
      </div>`,
    )
    .join("");
  fixImgs(track);

  $("#expDots").innerHTML = items
    .map(
      (_, i) =>
        `<button type="button" data-exp-dot="${i}" aria-label="Foto ${i + 1}"></button>`,
    )
    .join("");

  const modal = $("#expModal");
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  requestAnimationFrame(updateExpCoverflow);
}

function closeExpModal() {
  const modal = $("#expModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

/* ============ NAVBAR RESPONSIVE (HP & TABLET) ============ */
function setupMobileNav() {
  const linksBox = $(".links");
  if (!linksBox || $("#navToggle")) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "navToggle";
  btn.className = "nav-toggle";
  btn.setAttribute("aria-label", "Menu navigasi");
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = `
    <svg class="ic-bars" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    <svg class="ic-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
  `;
  linksBox.appendChild(btn);

  const drawer = document.createElement("div");
  drawer.id = "mobMenu";
  drawer.className = "mob-menu";
  drawer.innerHTML = $$("a[data-pg]", linksBox)
    .map((a) => a.outerHTML)
    .join("");
  document.body.appendChild(drawer);
}

function toggleMobMenu(force) {
  const btn = $("#navToggle");
  const drawer = $("#mobMenu");
  if (!btn || !drawer) return;
  const next = typeof force === "boolean" ? force : !drawer.classList.contains("open");
  drawer.classList.toggle("open", next);
  btn.classList.toggle("open", next);
  btn.setAttribute("aria-expanded", String(next));
}

/* ============ BAHASA ============ */
function applyLang() {
  document.documentElement.lang = lang;
  $("#sw").classList.toggle("en", lang == "en");
  $$("[data-i]").forEach((e) => {
    const v = t(e.dataset.i);
    if (!v) return;
    e.classList.contains("h2") ? setH2(e, v) : (e.textContent = v);
  });
  $$("[data-ip]").forEach((e) => (e.placeholder = t(e.dataset.ip)));
  renderJobs();
  renderTech();
  renderFlow();
  renderProj();
  renderCert();
  renderStats();
  fillH2();
}

/* ============ EVENT ============ */
document.addEventListener("click", (e) => {
  const jobBtn = e.target.closest("[data-job-idx]");
  if (jobBtn) {
    openExpModal(+jobBtn.dataset.jobIdx);
    return;
  }
  if (e.target.closest("#expClose") || e.target.id === "expModal") {
    closeExpModal();
    return;
  }
  if (e.target.closest("#expPrev")) {
    stepExpSlide(-1);
    return;
  }
  if (e.target.closest("#expNext")) {
    stepExpSlide(1);
    return;
  }
  const expSlide = e.target.closest("[data-exp-slide]");
  if (expSlide && !expModalState.dragMoved) {
    const idx = +expSlide.dataset.expSlide;
    if (idx !== expModalState.slideIdx) {
      expModalState.slideIdx = idx;
      updateExpCoverflow();
    }
    return;
  }
  const expDot = e.target.closest("[data-exp-dot]");
  if (expDot) {
    expModalState.slideIdx = +expDot.dataset.expDot;
    updateExpCoverflow();
    return;
  }

  if (e.target.closest("#navToggle")) {
    toggleMobMenu();
    return;
  }
  if (e.target.closest("#mobMenu a")) {
    toggleMobMenu(false);
    return;
  }
  if (!e.target.closest("nav") && !e.target.closest("#mobMenu")) {
    toggleMobMenu(false);
  }

  const sdir = e.target.closest("[data-sdir]");
  if (sdir) {
    const card = sdir.closest("article.p");
    setProjSlide(card, (+card.dataset.idx || 0) + +sdir.dataset.sdir);
    return;
  }
  const sidx = e.target.closest("[data-sidx]");
  if (sidx) {
    setProjSlide(sidx.closest("article.p"), +sidx.dataset.sidx);
    return;
  }

  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.t) {
    tcat = b.dataset.t;
    expanded = false;
    renderTech(true);
  } else if (b.dataset.p) {
    pcat = b.dataset.p;
    renderProj(true);
  } else if (b.dataset.c) {
    ccat = b.dataset.c;
    renderCert(true);
  } else if (b.id == "tmore") {
    expanded = !expanded;
    renderTech(true);
  } else if (b.id == "lang") {
    lang = lang == "id" ? "en" : "id";
    applyLang();
  } else if (b.id == "theme")
    setTheme(document.documentElement.dataset.theme == "dark" ? "light" : "dark");
  else if (b.id == "top") scrollTo({ top: 0, behavior: "smooth" });
  else if (b.id == "bnX") {
    const bn = $("#banner");
    bn.style.opacity = 0;
    bn.style.transform = "scale(.97)";
    setTimeout(() => bn.remove(), 400);
  }
});

document.addEventListener("keydown", (e) => {
  const modal = $("#expModal");
  if (!modal || !modal.classList.contains("open")) return;
  if (e.key === "Escape") closeExpModal();
  else if (e.key === "ArrowLeft") stepExpSlide(-1);
  else if (e.key === "ArrowRight") stepExpSlide(1);
});

document.addEventListener("pointermove", (e) => {
  const s = e.target.closest(".spot");
  if (!s) return;
  const r = s.getBoundingClientRect();
  s.style.setProperty("--mx", e.clientX - r.left + "px");
  s.style.setProperty("--my", e.clientY - r.top + "px");
});
$("#msg").addEventListener(
  "input",
  (e) => ($("#cnt").textContent = e.target.value.length + "/1000"),
);
$("#form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target;
  if (!f.checkValidity()) {
    f.reportValidity();
    return;
  }

  const btn = f.querySelector(".send");
  const note = $("#note");
  btn.disabled = true;
  note.textContent = lang === "id" ? "Mengirim pesan..." : "Sending message...";

  try {
    const res = await fetch("https://formspree.io/f/GANTI_URL_FORMSPREE_ANDA", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: f.n.value,
        email: f.e.value,
        message: $("#msg").value,
      }),
    });

    if (res.ok) {
      note.textContent = t("sent");
      f.reset();
      $("#cnt").textContent = "0/1000";
    } else {
      note.textContent =
        lang === "id"
          ? "Gagal mengirim pesan. Silakan coba lagi."
          : "Failed to send message. Please try again.";
    }
  } catch (err) {
    note.textContent =
      lang === "id"
        ? "Terjadi kesalahan koneksi."
        : "A network error occurred.";
  } finally {
    btn.disabled = false;
  }
});
let tick = false;
function onScroll() {
  if (tick) return;
  tick = true;
  requestAnimationFrame(() => {
    tick = false;
    fillH2();
    $("#top").classList.toggle("show", scrollY > 500);
  });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", () => {
  if (innerWidth > 720) toggleMobMenu(false);
  if ($("#expModal")?.classList.contains("open")) updateExpCoverflow();
  moveInd();
  drawFlow();
  fillH2();
});

/* ============ FOTO PENDIDIKAN (crossfade) ============ */
(function () {
  const box = $("#edu");
  eduImgs.forEach((s, i) =>
    box.insertAdjacentHTML(
      "afterbegin",
      `<img src="${s}" data-fb="${phEdu(i)}" alt="" class="${i == 0 ? "on" : ""}">`,
    ),
  );
  fixImgs(box);
  const im = $$("img", box);
  let k = 0;
  if (im.length > 1)
    setInterval(() => {
      im[k].classList.remove("on");
      k = (k + 1) % im.length;
      im[k].classList.add("on");
    }, 5000);
})();

/* ============ PERAN BERGANTI ============ */
let ri = 0;
function rollTo(x) {
  $$(".roll").forEach((r) => {
    r.classList.add("out");
    setTimeout(() => {
      r.firstElementChild.textContent = x;
      r.classList.remove("out");
      r.classList.add("pre");
      void r.offsetWidth;
      r.classList.remove("pre");
    }, 450);
  });
}
setInterval(() => {
  ri = (ri + 1) % roles.length;
  rollTo(roles[ri]);
}, 3200);

/* ============ TEMA ============ */
function setTheme(x) {
  document.documentElement.dataset.theme = x;
  try {
    localStorage.setItem("th", x);
  } catch (e) {}
}

/* ============ HALAMAN (router hash: #home #about #projects #certs #contact) ============ */
const pages = ["home", "about", "projects", "certs", "contact"],
  alias = { stack: "about", flow: "about" };
function route(first) {
  let h = location.hash.slice(1) || "home";
  h = alias[h] || h;
  if (!pages.includes(h)) h = "home";
  closeExpModal();
  toggleMobMenu(false);
  $$(".page").forEach((p) => p.classList.toggle("on", p.id == "pg-" + h));
  $$("a[data-pg]").forEach((a) => a.classList.toggle("on", a.dataset.pg == h));
  if (!first) scrollTo({ top: 0, left: 0, behavior: "instant" });
  requestAnimationFrame(() => {
    moveInd();
    drawFlow();
    fillH2();
    onScroll();
  });
}
addEventListener("hashchange", () => route());

/* ============ INIT ============ */
setupMobileNav();
setupExpModal();
renderStatic();
applyLang();
route(1);
onScroll();
document.fonts &&
  document.fonts.ready.then(() => {
    moveInd();
    drawFlow();
  });