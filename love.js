const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");

let W;
let H;


// ============================
// UKURAN LAYAR
// ============================

function resize() {
    W = window.innerWidth;
    H = window.innerHeight;

    canvas.width = W * devicePixelRatio;
    canvas.height = H * devicePixelRatio;

    canvas.style.width = "100vw";
    canvas.style.height = "100vh";

    ctx.setTransform(
        devicePixelRatio,
        0,
        0,
        devicePixelRatio,
        0,
        0
    );
}
resize();

window.addEventListener("resize", resize);


// ============================
// HURUF JATUH
// ============================

const chars = "ILOVEYOUSAYANGGG♥";

const rain = [];

for (let i = 0; i < 70; i++) {

  rain.push({

    x: Math.random() * W,

    y: Math.random() * H,

    speed:
      1 + Math.random() * 4,

    size:
      10 + Math.random() * 8,

    char:
      chars[
        Math.floor(
          Math.random() * chars.length
        )
      ]

  });

}


// ============================
// PARTIKEL
// ============================

const particles = [];

for (let i = 0; i < 250; i++) {

  particles.push({

    x: Math.random() * W,

    y: Math.random() * H,

    vx:
      (Math.random() - .5) * .5,

    vy:
      (Math.random() - .5) * .5,

    size:
      Math.random() * 2.5 + .5

  });

}


// ============================
// PARTIKEL HATI
// ============================

const heart = [];

function createHeart() {

  heart.length = 0;

  const scale =
    Math.min(W, H) / 35;

  for (let i = 0; i < 700; i++) {

    const t =
      Math.random() *
      Math.PI *
      2;

    const x =
      16 *
      Math.pow(
        Math.sin(t),
        3
      );

    const y =
      13 * Math.cos(t)
      - 5 * Math.cos(2 * t)
      - 2 * Math.cos(3 * t)
      - Math.cos(4 * t);

    heart.push({

      targetX:
        W / 2 +
        x * scale,

      targetY:
        H / 2 -
        y * scale,

      x:
        Math.random() * W,

      y:
        Math.random() * H,

      size:
        Math.random() * 2.5 + 1

    });

  }

}

createHeart();

window.addEventListener(
  "resize",
  createHeart
);


// ============================
// MULAI ANIMASI
// ============================

const start = Date.now();

function animate() {

  ctx.fillStyle =
    "rgba(2,0,3,.25)";

  ctx.fillRect(
    0,
    0,
    W,
    H
  );


  // ==========================
  // HURUF JATUH
  // ==========================

  ctx.font =
    "bold 14px monospace";

  rain.forEach(r => {

    ctx.fillStyle =
      Math.random() > .8
        ? "#ffffff"
        : "#ff4f9a";

    ctx.shadowBlur = 12;

    ctx.shadowColor =
      "#ff1493";

    ctx.fillText(
      r.char,
      r.x,
      r.y
    );

    r.y += r.speed;

    if (r.y > H + 20) {

      r.y = -20;

      r.x =
        Math.random() * W;

    }

  });


  // ==========================
  // PARTIKEL PUTIH
  // ==========================

  particles.forEach(p => {

    p.x += p.vx;

    p.y += p.vy;


    if (p.x < 0)
      p.x = W;

    if (p.x > W)
      p.x = 0;

    if (p.y < 0)
      p.y = H;

    if (p.y > H)
      p.y = 0;


    ctx.beginPath();

    ctx.fillStyle =
      "rgba(255,255,255,.7)";

    ctx.shadowBlur = 10;

    ctx.shadowColor =
      "#ffffff";

    ctx.arc(
      p.x,
      p.y,
      p.size,
      0,
      Math.PI * 2
    );

    ctx.fill();

  });


  // ==========================
  // HATI
  // ==========================

  const elapsed =
    Date.now() - start;


  if (elapsed > 2500) {

    const progress =
      Math.min(
        (elapsed - 2500) / 5000,
        1
      );


    heart.forEach(h => {

      h.x +=
        (h.targetX - h.x)
        * .025
        * progress;

      h.y +=
        (h.targetY - h.y)
        * .025
        * progress;


      ctx.beginPath();

      ctx.fillStyle =
        Math.random() > .85
          ? "#ffffff"
          : "#ff4f9a";

      ctx.shadowBlur = 14;

      ctx.shadowColor =
        "#ff1493";

      ctx.arc(
        h.x,
        h.y,
        h.size,
        0,
        Math.PI * 2
      );

      ctx.fill();

    });

  }


  ctx.shadowBlur = 0;

  requestAnimationFrame(
    animate
  );

}

animate();