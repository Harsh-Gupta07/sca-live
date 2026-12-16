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
  const section = ["about", "courses", "placements", "home"].find(
    (id) => $("#" + id).getBoundingClientRect().top <= 115,
  );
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
  expanded = false;
function render() {
  const query = search.value.toLowerCase().trim();
  grid.replaceChildren();
  let total = 0;
  courses.forEach((course, i) => {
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
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".copy>*", { y: 12, duration: 0.38, stagger: 0.035 });
    gsap.from(".badge", {
      scale: 0.85,
      stagger: 0.055,
      duration: 0.7,
      ease: "back.out(1.6)",
    });
    gsap.to(".bot", {
      yPercent: -3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      duration: 2.6,
    });
    gsap.to(".float", {
      yPercent: 14,
      rotate: 7,
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
    gsap.to(".orbit", {
      rotation: 85,
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
    for (const el of document.querySelectorAll(
      ".heading,.facts,.questions,.cta",
    ))
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.65,
        scrollTrigger: { trigger: el, start: "top 94%", once: true },
      });
  });
}
