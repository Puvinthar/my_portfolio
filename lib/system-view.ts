type Point = [number, number];

const colours = ["#ffb875", "#b3ccff", "#97dfc5", "#ffb794", "#debeff"];
const tau = Math.PI * 2;

export function drawSystem(
  ctx: CanvasRenderingContext2D,
  active: number,
  time: number,
  progress: number,
) {
  const { width, height } = ctx.canvas;
  const scale = Math.min(width, height) / 490;
  ctx.resetTransform();
  ctx.clearRect(0, 0, width, height);
  ctx.setTransform(scale, 0, 0, scale, width / 2, height / 2);
  const accent = colours[active];
  const angle = 0.54 + progress * 0.62 + Math.sin(time * 0.47) * 0.12;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  function project(x: number, y: number, z: number): Point {
    return [x * cos - y * sin, 0.39 * (x * sin + y * cos) - z];
  }

  function line(points: Point[], colour: string, weight = 1, fill = "") {
    ctx.beginPath();
    points.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.strokeStyle = colour;
    ctx.lineWidth = weight;
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.stroke();
  }

  function dot([x, y]: Point, radius: number, colour: string) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, tau);
    ctx.fillStyle = colour;
    ctx.fill();
  }

  function orb(point: Point, radius: number) {
    ctx.shadowBlur = 22;
    ctx.shadowColor = accent;
    dot(point, radius, accent);
    dot(point, radius * 0.55, "#fffbef");
    ctx.shadowBlur = 0;
  }

  function sheet(z: number, r: number) {
    const corners = [[-r, -r], [r, -r], [r, r], [-r, r], [-r, -r]];
    const plane = (dz: number) => corners.map(([x, y]) => project(x, y, z + dz));
    line(plane(-5), accent + "70", 1, "#271f1e");
    line(plane(0), accent, 1.5, "#28221ff0");
    for (let j = -4; j <= 4; j++) {
      const k = j * r / 5;
      line([project(k, r, z), project(k, -r, z)], accent + "30");
      line([project(r, k, z), project(-r, k, z)], accent + "30");
    }
    dot(project(r, r, z), 3, accent);
  }

  if (active === 0 || active === 4) {
    const layers = active === 0 ? 3 : 5;
    const gap = 226 / (layers - 1);
    for (let i = 0; i < layers; i++) {
      const z = -106 + i * gap + Math.sin(time * 1.5 + i) * 5;
      if (i > 0) {
        for (const x of [-68, 68]) {
          line([project(x, 0, z), project(x, 0, z - gap)], accent + "80");
          const travel = (time * 0.65 + i * 0.13) % 1;
          orb(project(x, 0, z - gap * travel), 4);
        }
      }
      sheet(z, active === 4 ? 112 - 9 * i : 104);
      if (i === layers - 1) {
        for (let j = 0; j < 3; j++) {
          const y = j * 18 - 18;
          line([project(-41, y, z), project(40 - j * 6, y, z)], accent, 4);
        }
      }
    }
  } else if (active === 1) {
    const points: Point[] = [];
    for (let j = 0; j < 95; j++) {
      const y = (j / 94 - 0.5) * 290;
      const r = Math.sqrt(145 ** 2 - y * y);
      const theta = j * 2.4 + angle + time * 0.27;
      points.push([r * Math.cos(theta), y + r * Math.sin(theta) * 0.19]);
    }
    const distance = (a: Point, b: Point) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
    points.forEach((point, i) => {
      for (let j = i + 1; j < points.length; j++) {
        if (distance(point, points[j]) < 48 ** 2) line([point, points[j]], accent + "3b");
      }
      dot(point, 2, accent);
    });
    const centre = points[Math.floor(time * 0.5) % 30 + 35];
    for (const point of points) {
      if (distance(centre, point) < 60 ** 2) {
        line([centre, point], accent);
        orb(point, 4);
      }
    }
  } else if (active === 2) {
    for (let row = -4; row <= 4; row++) {
      const flow = (u: number): Point => [
        380 * (u - 0.5),
        row * (14 + 13 * (1 + Math.cos(tau * u))) + 32 * Math.sin(tau * u + angle),
      ];
      line(Array.from({ length: 101 }, (_, k) => flow(k / 100)), accent + "89", 1.3);
      for (let j = 0; j < 4; j++) orb(flow((time * 0.18 + row * 0.027 + j * 0.25 + 1) % 1), 3);
    }
  } else {
    for (let j = -32; j <= 32; j++) {
      const x = 5.8 * j;
      const wave = Math.abs(Math.sin(j * 0.24 + time * 2) * Math.cos(j * 0.09 - angle));
      const h = (8 + 128 * wave) * Math.exp(-j * j / 700);
      line([[x, h], [x, -h]], accent, 2.5);
    }
  }
}
