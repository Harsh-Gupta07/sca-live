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
    g.fillText("  ●  ●  ●      classroom.py", 10, 35);
    const lines = [
      "# Sharma Computer Academy",
      "def greet(name):",
      '    return "Hello, " + name',
      "",
      'print(greet("Bhopal"))',
      "",
      "› Hello, Bhopal",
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
    g.fillText("How does an app work?", 800, 280);
    g.lineWidth = 4;
    g.strokeStyle = "#d7ecdf";
    ["Interface", "API", "Database"].forEach((t, i) => {
      const x = 340 + i * 460;
      g.strokeRect(x - 168, 390, 336, 145);
      g.font = "bold 52px Arial";
      g.fillStyle = "#ffce77";
      g.fillText(t, x, 480);
      if (i < 2) g.fillText("↔", x + 230, 480);
      g.font = "34px monospace";
      g.fillStyle = "white";
      g.fillText(["React", "Spring Boot", "MySQL"][i], x, 614);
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
  const path = new T.CatmullRomCurve3(
    [
      [0, 3.55, 8],
      [-0.54, 2.82, 4],
      [0.35, 2.3, 1],
      [1.65, 1.98, -0.18],
      [0.25, 2.7, -2],
      [0, 2.75, -5],
    ].map((v) => new T.Vector3(...v)),
  );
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
    camera.position.copy(path.getPoint(t));
    const k = Math.exp(-Math.pow((t - 0.59) / 0.135, 2));
    camera.lookAt(2.47 * k, 1.89 + 0.67 * t - 0.42 * k, -11.5 + 9.5 * k);
    renderer.render(scene, camera);
  };
}
window.buildLab = buildLab;
