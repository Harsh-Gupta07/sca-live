const $ = (s) => document.querySelector(s);
const menu = $(".menu"),
  nav = $("nav");
function openMenu(open) {
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => openMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) openMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    openMenu(false);
    menu.focus();
  }
});
function highlight() {
  const section = [
    "faculty",
    "courses",
    "batches",
    "about",
    "placements",
    "home",
  ].find((id) => $("#" + id).getBoundingClientRect().top <= 115);
  for (const a of nav.children)
    a.classList.toggle("current", a.hash === "#" + section);
}
highlight();
addEventListener("scroll", highlight, { passive: true });
const images = [
  "atlas",
  "javaverse",
  "gen-ai-py",
  "c-programming",
  "cpp",
  "dsa-cpp",
  "core-java-dev",
  "mern-full-stack",
  "py-full-stack",
  "py-programming",
  "react-js",
  "dsa-java",
];
const grid = $(".grid"),
  search = $("input"),
  more = $(".more");
let category = "All",
  expanded = true;
document.querySelector("[data-total]").textContent =
  courses[1].enrolment + " learners enrolled";
function render() {
  const query = search.value.toLowerCase().trim();
  grid.replaceChildren();
  let total = 0;
  [1, 0, ...courses.slice(2).map((_, j) => j + 2)].forEach((i) => {
    const course = courses[i];
    if (category !== "All" && course.category !== category) return;
    if (
      ![course.tech, course.title, course.category, course.description]
        .join(" ")
        .toLowerCase()
        .includes(query)
    )
      return;
    total++;
    if (total > 6 && !expanded) return;
    const a = document.createElement("a");
    a.className = "card";
    a.href = course.url;
    a.innerHTML =
      '<img loading="lazy" alt="" src="assets/' +
      images[i] +
      '.webp"><h3>' +
      course.title +
      "</h3><p>" +
      course.description +
      '</p><span class="text">Course details <b>↗</b></span>';
    if (course.enrolment) {
      const tag = document.createElement("strong");
      tag.className = "popular";
      tag.textContent = "Trending · " + course.enrolment + " learners";
      a.querySelector("h3").before(tag);
    }
    grid.append(a);
  });
  $("#count").textContent = total
    ? ""
    : "No matching courses. Try another topic or select All.";
  more.hidden = total <= 6;
  more.textContent = expanded
    ? "Show fewer ↑"
    : "Show all " + total + " courses ↓";
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}
for (const label of ["All", ...new Set(courses.map((c) => c.category))]) {
  const b = document.createElement("button");
  b.textContent = label;
  b.setAttribute("aria-pressed", label === category);
  b.onclick = () => {
    category = label;
    expanded = false;
    for (const item of $(".filters").children)
      item.setAttribute("aria-pressed", item === b);
    render();
  };
  $(".filters").append(b);
}
more.onclick = () => {
  expanded = !expanded;
  render();
  if (!expanded) $("#courses").scrollIntoView();
};
search.oninput = () => {
  expanded = false;
  render();
};
render();
const dialog = $("dialog");
function step(title, options, back) {
  $("#question").textContent = title;
  $(".options").replaceChildren();
  for (const [label, action] of options) {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = action;
    $(".options").append(b);
  }
  $(".back").hidden = !back;
  $(".back").onclick = back || null;
  if (dialog.open && options.length) $(".options button").focus();
}
function start() {
  step("How much coding have you done?", [
    ["I’m just getting started", () => goals(false)],
    ["I know the basics", () => goals(true)],
  ]);
}
function goals(experienced) {
  const choices = experienced
    ? {
        "Build web and mobile apps": 0,
        "Work with AI": 2,
        "Practise algorithms in Java": 11,
        "Practise algorithms in C++": 5,
      }
    : {
        "Learn Python": 9,
        "Understand how programs work": 3,
        "Get started with Java": 6,
      };
  step(
    "What would you like to do?",
    Object.entries(choices).map(([goal, i]) => [
      goal,
      () => recommend(i, experienced),
    ]),
    start,
  );
}
function recommend(i, experienced) {
  const course = courses[i];
  step(course.title, [], () => goals(experienced));
  $(".options").innerHTML =
    "<p>" +
    course.description +
    '</p><a class="btn" href="' +
    course.url +
    '">View course ↗</a>';
  $(".options a").focus();
}
document.querySelectorAll(".finder").forEach(
  (b) =>
    (b.onclick = () => {
      start();
      dialog.showModal();
      $(".options button").focus();
    }),
);
$(".close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  const rect = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom)
  )
    dialog.close();
};
const track = $(".rail"),
  copy = $(".companyList").cloneNode(true);
copy.setAttribute("aria-hidden", "true");
copy.querySelectorAll("img").forEach((img) => (img.tabIndex = -1));
track.append(copy);
new IntersectionObserver(([entry]) =>
  $(".belt").classList.toggle("running", entry.isIntersecting),
).observe($(".employers"));
const stories = [...document.querySelectorAll(".stories article")];
let slide = 0;
document.querySelectorAll(".switch button").forEach(
  (button, i) =>
    (button.onclick = () => {
      slide = (slide + (i ? 1 : -1) + stories.length) % stories.length;
      stories.forEach((story, index) => (story.hidden = index !== slide));
    }),
);
document.querySelectorAll("[data-path]").forEach(
  (button) =>
    (button.onclick = () => {
      search.value = "";
      const filter = [...$(".filters").children].find(
        (item) => item.textContent === button.dataset.path,
      );
      filter.click();
      $("#courses").scrollIntoView();
    }),
);
const hero = $(".hero"),
  journey = $(".journey"),
  stage = $(".stage"),
  room = $(".room"),
  lab = $(".lab"),
  guide = $(".guide"),
  fallback = $(".backup");
const reduce = matchMedia("(prefers-reduced-motion:reduce)");
let draw,
  started = false,
  queued = false;
function init() {
  if (started) return;
  started = true;
  try {
    draw = window.buildLab(lab);
  } catch {
    draw = null;
  }
}
const portion = (x) => Math.min(1, Math.max(0, x));
function update() {
  queued = false;
  const range = journey.offsetHeight - hero.offsetHeight;
  const p =
    range > 0
      ? portion(
          ($("header").offsetHeight - journey.getBoundingClientRect().top) /
            range,
        )
      : 0;
  if (p > 0) init();
  const fade = portion((p - 0.025) / 0.15),
    blend = portion((p - 0.16) / 0.16);
  stage.style.opacity = 1 - fade;
  stage.style.transform = "translateY(" + -45 * fade + "px)";
  stage.inert = fade > 0.85;
  room.style.transform = "scale(" + (1 + Math.min(0.65, p * 2)) + ")";
  room.style.transformOrigin = "80% 58%";
  lab.style.opacity = draw ? blend : 0;
  if (draw && blend > 0 && hero.getBoundingClientRect().bottom > 0)
    draw(portion((p - 0.22) / 0.76));
  if (!draw) {
    fallback.style.opacity = blend;
    fallback.firstElementChild.style.transform =
      "translateZ(" +
      (-700 + 900 * p) +
      "px) rotateY(" +
      (-58 + 65 * p) +
      "deg)";
  }
  guide.style.opacity = fade;
  guide.inert = fade < 0.8;
  guide.querySelector("a").style.pointerEvents = fade > 0.8 ? "auto" : "none";
  const t = portion((p - 0.22) / 0.76);
  const chapter = t < 0.26 ? 0 : t < 0.49 ? 1 : t < 0.85 ? 2 : 3;
  guide.firstElementChild.textContent = [
    "01   First day at SCALive",
    "02   A mentor explains Java",
    "03   Your first Java program",
    "04   A job offer arrives",
  ][chapter];
  if (!draw)
    fallback.firstElementChild.textContent = [
      "Welcome to SCALive",
      "Java lesson · Write → Compile → Run",
      'System.out.println("Hello, Bhopal!");',
      "Congratulations! Junior Java Developer",
    ][chapter];
}
function schedule() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(update);
  }
}
function mode() {
  document.body.classList.toggle("tour", !reduce.matches);
  $(".enter").textContent = reduce.matches
    ? "Enable student journey ↓"
    : "Follow a student  ↓";
  update();
}
mode();
reduce.addEventListener("change", mode);
window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", schedule);
$(".enter").onclick = () => {
  document.body.classList.add("tour");
  init();
  window.scrollTo({
    top:
      scrollY +
      journey.getBoundingClientRect().top -
      $("header").offsetHeight +
      0.34 * (journey.offsetHeight - hero.offsetHeight),
    behavior: reduce.matches ? "instant" : "smooth",
  });
};
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion:no-preference)", () => {
    gsap.fromTo(
      ".assistant img",
      { rotation: -9, y: 32 },
      {
        rotation: 6,
        y: -20,
        scrollTrigger: {
          trigger: ".assistant",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      },
    );
  });
}
