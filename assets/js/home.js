(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.querySelector(".sky");
  const doors = document.querySelectorAll(".door");

  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let raf = 0;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(78, Math.round((width * height) / 22000));
      particles = Array.from({ length: count }, function () {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.4 + 0.3,
          a: Math.random() * 0.45 + 0.12,
          s: Math.random() * 0.18 + 0.04,
          p: Math.random() * Math.PI * 2,
          gold: Math.random() > 0.45
        };
      });
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(function (dot) {
        if (!reduce) {
          dot.y -= dot.s;
          dot.x += Math.sin(time / 2400 + dot.p) * 0.12;
          if (dot.y < -4) {
            dot.y = height + 4;
            dot.x = Math.random() * width;
          }
        }
        const twinkle = reduce ? dot.a : dot.a * (0.65 + 0.35 * Math.sin(time / 700 + dot.p));
        ctx.beginPath();
        ctx.fillStyle = dot.gold
          ? "rgba(232, 201, 138, " + twinkle + ")"
          : "rgba(226, 232, 245, " + twinkle * 0.8 + ")";
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fill();
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    }

    resize();
    draw(0);
    window.addEventListener("resize", function () {
      resize();
      if (reduce) draw(0);
    });
  }

  doors.forEach(function (door) {
    door.addEventListener("click", function (event) {
      if (reduce || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      document.body.classList.add("is-leaving");
      window.setTimeout(function () {
        window.location.href = door.href;
      }, 280);
    });
  });
})();
