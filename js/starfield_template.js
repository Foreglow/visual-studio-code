/* Foreglow Starfield - Animated ASCII background overlay */

(function () {
  "use strict";

  const config = {
    cellSize: 14,
    starOpacity: 0.5,
    dotChar: ".",
    starChar: "*",
    hollowChar: "o",
    starColor: "__FOREGLOW_STARFIELD_COLOR__",
  };

  let canvas, ctx;
  let stars = [];
  let animationId;
  let width = 0;
  let height = 0;

  function createStar(cx, cy) {
    const rand = Math.random();
    let char;
    if (rand < 0.6) char = config.dotChar;
    else if (rand < 0.9) char = config.starChar;
    else char = config.hollowChar;

    return {
      x: cx + (Math.random() - 0.5) * 4,
      y: cy + (Math.random() - 0.5) * 4,
      char: char,
      baseOpacity: 0.15 + Math.random() * 0.55,
      twinkleSpeed: 0.4 + Math.random() * 2.8,
      phase: Math.random() * Math.PI * 2,
      size: 10 + Math.floor(Math.random() * 5),
    };
  }

  function generateStars() {
    stars = [];
    const cols = Math.ceil(width / config.cellSize);
    const rows = Math.ceil(height / config.cellSize);

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const cx = i * config.cellSize + config.cellSize / 2;
        const cy = j * config.cellSize + config.cellSize / 2;

        const noise =
          Math.sin(i * 0.25 + j * 0.15) * Math.cos(j * 0.25 - i * 0.1) * 0.08;
        const density = 0.13 + noise;

        if (Math.random() < Math.max(0.02, density)) {
          stars.push(createStar(cx, cy));
        }
      }
    }
  }

  function resize() {
    const workbench =
      document.querySelector(".monaco-workbench") || document.body;
    const rect = workbench.getBoundingClientRect();

    const oldW = width;
    const oldH = height;

    width = Math.max(rect.width, window.innerWidth);
    height = Math.max(rect.height, window.innerHeight);

    canvas.width = width;
    canvas.height = height;

    if (Math.abs(width - oldW) > 50 || Math.abs(height - oldH) > 50) {
      generateStars();
    }
  }

  function animate(timestamp) {
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";

    const time = timestamp / 1000;
    const len = stars.length;

    for (let i = 0; i < len; i++) {
      const star = stars[i];
      const twinkle =
        0.5 + 0.5 * Math.sin(time * star.twinkleSpeed + star.phase);
      const opacity = Math.max(
        0.02,
        Math.min(1, star.baseOpacity * (0.4 + twinkle * 0.6)),
      );

      ctx.globalAlpha = opacity;
      ctx.fillStyle = config.starColor;
      ctx.font = star.size + "px monospace";
      ctx.fillText(star.char, star.x, star.y);
    }

    ctx.globalAlpha = 1;
    animationId = requestAnimationFrame(animate);
  }

  function init() {
    if (document.getElementById("foreglow-starfield-canvas")) {
      document.getElementById("foreglow-starfield-canvas").remove();
    }
    if (animationId) {
      cancelAnimationFrame(animationId);
    }

    canvas = document.createElement("canvas");
    canvas.id = "foreglow-starfield-canvas";
    canvas.style.cssText = [
      "position: fixed",
      "top: 0",
      "left: 0",
      "width: 100%",
      "height: 100%",
      "pointer-events: none",
      "z-index: 9999",
    ].join(";");

    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");

    resize();
    animationId = requestAnimationFrame(animate);

    window.addEventListener("resize", resize);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
