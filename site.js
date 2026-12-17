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
  const section = ["stories", "faculty", "courses", "placements", "home"].find(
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
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add(
    "(prefers-reduced-motion:no-preference) and (min-height:620px), (prefers-reduced-motion:no-preference) and (min-width:741px) and (min-height:660px)",
    () => {
      document.body.classList.add("anim");
      const scenes = [...document.querySelectorAll(".stage,.lesson")];
      const timeline = gsap.timeline({
        defaults: { ease: "power1.inOut" },
        scrollTrigger: {
          trigger: ".journey",
          start: () => "top " + $("header").offsetHeight,
          end: "bottom bottom",
          scrub: 0.28,
          onUpdate: ({ progress }) => {
            $(".progress").style.setProperty("--p", 5 + 95 * progress + "%");
            scenes.forEach((el, i) => {
              el.inert =
                i !== (progress < 0.265 ? 0 : progress < 0.695 ? 1 : 2);
            });
          },
        },
      });
      timeline
        .to(
          ".room",
          {
            scale: 1.62,
            xPercent: -18,
            transformOrigin: "68% 55%",
            duration: 10,
            ease: "none",
          },
          0,
        )
        .to(".stage", { autoAlpha: 0, z: 300, yPercent: -14, duration: 2 }, 1)
        .fromTo(
          scenes[1],
          { autoAlpha: 0, z: -420 },
          { autoAlpha: 1, z: 0, duration: 2 },
          2.4,
        )
        .to(".editor", { rotateY: 8, rotateX: -3, duration: 3 }, 3)
        .to(
          scenes[1],
          { autoAlpha: 0, z: 270, yPercent: -16, duration: 1.7 },
          5.4,
        )
        .fromTo(
          scenes[2],
          { autoAlpha: 0, z: -380 },
          { autoAlpha: 1, z: 0, duration: 1.6 },
          6.7,
        )
        .fromTo(
          ".layers",
          { rotateZ: 25, rotateX: 75 },
          { rotateZ: -20, rotateX: 54, duration: 3 },
          7,
        );
      gsap.to(".bot", {
        yPercent: -3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        duration: 2.5,
      });
      return () => {
        document.body.classList.remove("anim");
        scenes.forEach((el) => (el.inert = false));
      };
    },
  );
  mm.add("(prefers-reduced-motion:no-preference)", () => {
    for (const el of document.querySelectorAll(
      ".team article,.heading,.facts,.questions,.cta",
    )) {
      gsap.from(el, {
        y: 40,
        rotationX: 8,
        opacity: 0.3,
        duration: 0.65,
        scrollTrigger: { trigger: el, start: "top 95%", once: true },
      });
    }
  });
}
