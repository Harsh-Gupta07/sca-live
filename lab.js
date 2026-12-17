import * as T from "three";
function buildLab(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "low-power",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(54, 1, 0.05, 55);
  scene.background = new T.Color(0x14191e);
  const cube = new T.BoxGeometry(),
    materials = new Map();
  function box(x, y, z, w, h, d, c) {
    if (!materials.has(c))
      materials.set(
        c,
        new T.MeshStandardMaterial({ color: c, roughness: 0.94 }),
      );
    const m = new T.Mesh(cube, materials.get(c));
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    scene.add(m);
    return m;
  }
  function paint(w, h, draw) {
    const el = document.createElement("canvas");
    el.width = w;
    el.height = h;
    draw(el.getContext("2d"), w, h);
    const tex = new T.CanvasTexture(el);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    return new T.MeshBasicMaterial({ map: tex });
  }
  function sign(x, y, z, w, h, mat) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    scene.add(m);
    return m;
  }
  const code = paint(800, 450, (g, w, h) => {
    g.fillStyle = "#0c1823";
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#283743";
    g.fillRect(0, 0, w, 54);
    g.font = "21px monospace";
    g.fillStyle = "#f2edda";
    g.fillText("  ●  ●  ●      Welcome.java", 10, 35);
    const lines = [
      "// Sharma Computer Academy",
      "class Welcome {",
      "  public static void main(String[] args) {",
      "",
      '    System.out.println("Hello, Bhopal!");',
      "",
      "  } }",
    ];
    lines.forEach((l, i) => {
      g.fillStyle = "#60778c";
      g.fillText(i + 1, 25, 110 + i * 45);
      g.fillStyle = [
        "#92aaba",
        "#74dafc",
        "#e7b984",
        "",
        "#d0c7ff",
        "",
        "#c4ef81",
      ][i];
      g.font = "25px monospace";
      g.fillText(l, 80, 110 + i * 45);
    });
  });
  const board = paint(1600, 800, (g, w, h) => {
    g.fillStyle = "#142a28";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "#ffffff30";
    g.lineWidth = 0.6;
    for (let x = 0; x < w; x += 40)
      for (let y = 0; y < h; y += 40) g.strokeRect(x, y, 40, 40);
    g.textAlign = "center";
    g.fillStyle = "#bbeb74";
    g.font = "bold 40px monospace";
    g.fillText("SCALIVE    /    PROJECT LAB", 800, 150);
    g.font = "bold 78px Arial";
    g.fillStyle = "#fff7e4";
    g.fillText("Your first Java program", 800, 280);
    g.lineWidth = 4;
    g.strokeStyle = "#d7ecdf";
    ["Write", "Compile", "Run"].forEach((t, i) => {
      const x = 340 + i * 460;
      g.strokeRect(x - 168, 390, 336, 145);
      g.font = "bold 52px Arial";
      g.fillStyle = "#ffce77";
      g.fillText(t, x, 480);
      if (i < 2) g.fillText("↔", x + 230, 480);
      g.font = "34px monospace";
      g.fillStyle = "white";
      g.fillText(["Welcome.java", "javac", "java Welcome"][i], x, 614);
    });
  });
  const grain = paint(1024, 512, (g, w, h) => {
    g.fillStyle = "#875335";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4500; i++) {
      g.fillStyle = i % 2 ? "#ffe3a916" : "#23130918";
      g.fillRect(
        Math.random() * w,
        Math.random() * h,
        Math.random() * 420,
        1.4,
      );
    }
  });
  const oak = new T.MeshStandardMaterial({ map: grain.map });
  const dark = 0x161b20;
  box(0, -0.06, -3, 14, 0.1, 25, 0x473e38);
  box(0, 5, -3, 14, 0.15, 25, dark);
  box(0, 2.5, -12, 14, 5, 0.3, 0x504336);
  for (let i = -34; i <= 34; i++)
    box(i * 0.2, 2.5, -11.8, 0.14, 5, 0.13, 0x865436);
  box(0, 2.58, -11.57, 7.2, 3.68, 0.22, 0x241f1b);
  sign(0, 2.58, -11.44, 7, 3.5, board);
  const glow = new T.MeshBasicMaterial({ color: 0xffe1ab });
  for (let side of [-1, 1]) {
    box(6.85 * side, 2.5, -3, 0.1, 5, 25, 0x464340);
    for (let z = -11; z < 8; z += 2.5) {
      box(side * 6.65, 2.5, z, 0.25, 5, 0.18, dark);
      box(side * 6.5, 2.55, z, 0.05, 3.9, 0.045, dark).material = glow;
      box(side * 2.3, 4.65, z, 3.3, 0.09, 0.12, dark).material = glow;
    }
  }
  for (let z of [4, 1, -2, -5, -8]) {
    for (let side of [-1, 1]) {
      let center = side * 3.65;
      box(center, 1, z, 5, 0.13, 1.6, dark).material = oak;
      for (let x of [center - 2.25, center + 2.25])
        box(x, 0.48, z, 0.12, 0.98, 1.4, dark);
      for (let x of [center - 1.18, center + 1.18]) {
        box(x, 1.1, z, 0.58, 0.04, 0.35, dark);
        box(x, 1.35, z, 0.12, 0.48, 0.09, dark);
        box(x, 1.86, z, 1.73, 1.01, 0.09, dark);
        sign(x, 1.86, z + 0.048, 1.64, 0.92, code);
        box(x, 1.09, z + 0.52, 1, 0.05, 0.34, 0x23292d);
        for (let k = 0; k < 4; k++)
          box(x, 1.123, z + 0.4 + k * 0.077, 0.91, 0.02, 0.047, 0x484948);
        box(x + 0.72, 1.11, z + 0.49, 0.16, 0.08, 0.24, dark);
        box(x, 0.58, z + 1.2, 0.85, 0.14, 0.77, dark);
        box(x, 0.28, z + 1.2, 0.12, 0.6, 0.12, 0x777777);
        box(x, 1.02, z + 1.58, 0.88, 0.91, 0.13, 0x253033);
      }
    }
  }
  scene.add(new T.HemisphereLight(0xffefd7, 0xa1acbf, 1.1));
  for (let z of [5, 0, -5, -10]) {
    const light = new T.PointLight(0xffce8a, 32, 10);
    light.position.set(0, 4.4, z);
    scene.add(light);
  }
  const sun = new T.DirectionalLight(0xffe0be, 1.35);
  sun.position.set(5, 7, 3);
  scene.add(sun);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.025;
  Object.assign(sun.shadow.camera, {
    left: -13,
    right: 13,
    top: 13,
    bottom: -13,
  });
  sun.shadow.camera.updateProjectionMatrix();
  scene.traverse((m) => {
    if (m.isMesh && m.position.y < 4 && m.material.isMeshStandardMaterial) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });
  // Articulated figures use local joints so the poses also work in reverse.
  const sphere = new T.SphereGeometry(1, 20, 14);
  function group(parent, x, y, z) {
    const g = new T.Group();
    parent.add(g);
    g.position.set(x, y, z);
    return g;
  }
  function part(parent, x, y, z, w, h, d, color) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({ color, roughness: 0.75 }),
      );
    const m = new T.Mesh(sphere, materials.get(color));
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    parent.add(m);
    return m;
  }
  function person(teacher = false, seated = false) {
    const root = group(scene, 0, 0, 0),
      hips = group(root, 0, seated ? 0.73 : 1, 0);
    const shirt = teacher ? 0x376773 : 0xf1aa39,
      skin = 0xb97550,
      hair = 0x20191a;
    part(hips, 0, 0.36, 0, 0.32, 0.47, 0.21, shirt);
    part(hips, 0, 0.77, 0, 0.115, 0.21, 0.11, skin);
    const head = group(hips, 0, 1.04, 0);
    part(head, 0, 0, 0, 0.252, 0.314, 0.24, skin);
    part(head, 0, 0.15, -0.045, 0.275, 0.23, 0.264, hair);
    part(head, 0, 0, -0.145, 0.246, 0.24, 0.13, hair);
    for (let i = 0; i < 6; i++)
      part(
        head,
        -0.19 + i * 0.074,
        0.264 + 0.045 * Math.cos(i),
        0.105,
        0.1,
        0.096,
        0.114,
        hair,
      );
    const arms = [],
      legs = [];
    for (const s of [-1, 1]) {
      part(head, s * 0.243, 0, 0, 0.048, 0.078, 0.05, skin);
      part(head, s * 0.094, 0.001, 0.224, 0.022, 0.033, 0.018, 0x171822);
      part(head, s * 0.094, 0.068, 0.222, 0.055, 0.013, 0.015, hair);
      if (teacher) {
        const frame = new T.Mesh(
          new T.TorusGeometry(0.079, 0.009, 8, 30),
          materials.get(hair),
        );
        frame.position.set(s * 0.098, 0, 0.247);
        head.add(frame);
        part(head, 0, 0, 0.245, 0.026, 0.009, 0.009, hair);
      }
      const arm = group(hips, s * 0.29, 0.625, 0);
      part(arm, 0, -0.16, 0, 0.109, 0.241, 0.114, shirt);
      const elbow = group(arm, 0, -0.345, 0);
      part(elbow, 0, -0.155, 0, 0.082, 0.205, 0.084, teacher ? shirt : skin);
      part(elbow, 0, -0.36, 0, 0.081, 0.113, 0.081, skin);
      arms.push({ arm, elbow, s });
      const leg = group(hips, s * 0.143, 0, 0);
      part(leg, 0, -0.216, 0, 0.132, 0.286, 0.142, 0x243049);
      const knee = group(leg, 0, -0.45, 0);
      part(knee, 0, -0.21, 0, 0.105, 0.26, 0.11, 0x243049);
      part(knee, 0, -0.46, 0.065, 0.12, 0.09, 0.185, 0x181e27);
      if (seated) {
        leg.rotation.x = -1.28;
        knee.rotation.x = 1.47;
        knee.scale.y = 0.79;
      }
      legs.push({ leg, knee, s });
    }
    part(head, 0, -0.063, 0.236, 0.036, 0.037, 0.037, skin);
    const smile = new T.Mesh(
      new T.TorusGeometry(0.065, 0.009, 8, 20, 1.9),
      materials.get(hair),
    );
    smile.rotation.z = 3.76;
    smile.position.set(0, -0.087, 0.217);
    head.add(smile);
    if (!teacher) {
      part(hips, 0, 0.66, -0.09, 0.354, 0.14, 0.225, shirt);
      if (!seated) {
        part(hips, 0, 0.31, -0.237, 0.295, 0.407, 0.162, 0x26473e);
        part(hips, 0, 0.17, -0.36, 0.234, 0.18, 0.056, 0x446854);
      }
    }
    return { root, hips, arms, legs, head };
  }
  const arriving = person(),
    mentor = person(true),
    student = person(false, true);
  mentor.root.position.set(-1.62, 0, -10.65);
  mentor.root.scale.setScalar(1.14);
  mentor.root.rotation.y = 0.55;
  student.root.position.set(2.47, 0, -6.91);
  student.root.rotation.y = Math.PI;
  arriving.root.rotation.y = Math.PI;
  const cap = (n) => Math.max(0, Math.min(1, n));
  function smooth(n) {
    const k = cap(n);
    return k * k * (3 - 2 * k);
  }
  function pose(t) {
    const step = t * 93;
    arriving.root.visible = t < 0.315;
    arriving.root.position.set(
      0,
      Math.abs(Math.sin(step)) * 0.036,
      4 - 9 * smooth(t / 0.32),
    );
    for (const { s, leg, knee } of arriving.legs) {
      leg.rotation.x = s * 0.47 * Math.sin(step);
      knee.rotation.x = 0.45 * Math.max(0, s * Math.cos(step));
    }
    for (const { arm, s, elbow } of arriving.arms) {
      arm.rotation.x = -s * 0.33 * Math.sin(step);
      elbow.rotation.x = -0.24;
    }
    mentor.head.rotation.y = 0.24 * Math.cos(t * 38);
    mentor.arms[1].arm.rotation.z = 1.79 + 0.18 * Math.sin(t * 40);
    mentor.arms[1].elbow.rotation.z = 0.5;
    mentor.arms[0].elbow.rotation.x = -1.15;
    mentor.arms[0].arm.rotation.z = -0.2;
    const joy = smooth((t - 0.865) / 0.09);
    student.head.rotation.x = 0.13 - 0.35 * joy;
    for (const { arm, s, elbow } of student.arms) {
      arm.rotation.x = -0.76 * (1 - joy);
      arm.rotation.z = s * (0.075 + 2.45 * joy);
      elbow.rotation.x =
        (-0.9 + 0.13 * Math.sin(t * 180 + s * 1.7)) * (1 - joy);
    }
  }
  const typing = paint(800, 450, () => {});
  const display = sign(2.47, 1.86, -7.94, 1.64, 0.92, typing);
  const editor = typing.map.image.getContext("2d");
  let previous = -1;
  function type(t) {
    const source = [
      "class Welcome {",
      "  public static void main(String[] args) {",
      '    System.out.println("Hello, Bhopal!");',
      "  }",
      "}",
    ].join("\n");
    const length = Math.round(cap((t - 0.507) / 0.26) * source.length);
    const state = t > 0.85 ? 1000 : t > 0.77 ? 999 : length;
    if (state === previous) return;
    previous = state;
    const g = editor;
    g.fillStyle = "#0b1726";
    g.fillRect(0, 0, 800, 450);
    if (state === 1000) {
      g.fillStyle = "#c2ee87";
      g.fillRect(0, 0, 800, 12);
      g.textAlign = "center";
      g.font = "bold 28px Arial";
      g.fillText("OFFER LETTER", 400, 104);
      g.font = "bold 58px Arial";
      g.fillStyle = "white";
      g.fillText("Congratulations!", 400, 215);
      g.font = "34px Arial";
      g.fillText("Junior Java Developer", 400, 286);
      g.font = "25px Arial";
      g.fillStyle = "#c2ee87";
      g.fillText("Welcome to the team", 400, 364);
    } else {
      g.textAlign = "left";
      g.fillStyle = "#a7bdcf";
      g.font = "25px monospace";
      g.fillText("● ● ●    Welcome.java", 32, 48);
      g.font = "26px monospace";
      source
        .slice(0, length)
        .split("\n")
        .forEach((l, i) => {
          g.fillStyle = i === 2 ? "#ffc687" : "#cbebff";
          g.fillText(l, 35, 115 + i * 45);
        });
      g.fillStyle = "#b6ed6a";
      g.fillText(
        state === 999 ? "› Hello, Bhopal!     ✓ Build passed" : "› Run",
        35,
        393,
      );
    }
    typing.map.needsUpdate = true;
  }
  const shots = [
    [0, [0, 2.45, 7.6], [0, 1.45, 4]],
    [0.2, [0.4, 2.54, 1.5], [0, 1.3, -2.9]],
    [0.33, [0.16, 2.1, -6.4], [-0.94, 1.88, -10.7]],
    [0.44, [0.25, 2.25, -7.1], [-0.84, 1.92, -10.9]],
    [0.56, [1.25, 2.35, -5.65], [2.39, 1.61, -7.6]],
    [0.69, [1.5, 2.16, -6.7], [2.47, 1.84, -7.94]],
    [0.85, [1.64, 2.04, -6.72], [2.47, 1.86, -7.94]],
    [0.91, [1.55, 2.07, -6.69], [2.47, 1.85, -7.94]],
    [1, [0.67, 2.44, -6.05], [2.47, 1.63, -7.42]],
  ];
  function direct(t) {
    pose(t);
    type(t);
    const n = shots.findIndex((a, i) => i && t <= a[0]);
    const a = shots[n - 1],
      b = shots[n],
      u = smooth((t - a[0]) / (b[0] - a[0]));
    const mix = (i) => new T.Vector3(...a[i]).lerp(new T.Vector3(...b[i]), u);
    camera.position.copy(mix(1));
    if (camera.aspect < 1.4) {
      camera.fov = Math.max(
        camera.fov,
        (2 *
          Math.atan((0.61 + 0.18 * smooth((t - 0.5) / 0.14)) / camera.aspect) *
          180) /
          Math.PI,
      );
      camera.updateProjectionMatrix();
    }
    camera.lookAt(mix(2));
  }
  return (t) => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const ratio = Math.min(1.4, devicePixelRatio, 1700 / w);
    if (
      canvas.width !== Math.floor(w * ratio) ||
      canvas.height !== Math.floor(h * ratio)
    )
      renderer.setSize(Math.floor(w * ratio), Math.floor(h * ratio), false);
    camera.aspect = w / h;
    camera.fov = Math.max(
      52,
      (2 * Math.atan(0.61 / camera.aspect) * 180) / Math.PI,
    );
    camera.updateProjectionMatrix();
    direct(t);
    renderer.render(scene, camera);
  };
}
window.buildLab = buildLab;
