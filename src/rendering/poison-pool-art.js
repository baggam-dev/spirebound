const FULL_TURN = Math.PI * 2;
const POOL = ['#283718b8', '#596b277f', '#9bad4368', '#d3e77e'];
const GAS = ['#1b40338c', '#366e5066', '#63ac7860', '#a6dfaa'];

export function drawPoisonPool(c, {x, y, r, time: remaining = 1}, time, reduced, gas) {
 if (!(r > 0)) return;
 const [deep, surface, rim, gleam] = gas ? GAS : POOL;
 const count = reduced ? 3 : Math.max(4, Math.min(10, Math.round(r / 8)));
 c.save();
 c.globalAlpha *= Math.min(1, Math.max(0, remaining) / .35);
 const opacity = c.globalAlpha;
 const water = c.createRadialGradient(x, y, 0, x, y, r);
 water.addColorStop(0, deep);
 water.addColorStop(.64, surface);
 water.addColorStop(.86, rim);
 water.addColorStop(1, '#00000000');
 c.fillStyle = water;
 c.fillRect(x - r, y - r, r * 2, r * 2);
 c.beginPath();
 c.arc(x, y, r, 0, FULL_TURN);
 c.clip();

 const seed = Math.abs(x * .011 + y * .017);
 for (let i = 0; i < count; i++) {
  const angle = i * 2.4 + seed;
  const distance = r * .78 * Math.sqrt((i + .5) / count);
  const phase = reduced ? .38 : (time * (.73 + (i % 3) * .13) + i * .618 + seed) % 1;
  const bx = Math.round(x + Math.cos(angle) * distance);
  const by = Math.round(y + Math.sin(angle) * distance);
  const size = Math.min(r * .18, (3 + i % 4) * (.45 + Math.min(phase, .7)));
  const rise = reduced ? 0 : Math.round(Math.min(phase, .7) * 8);
  const pop = Math.max(0, (phase - .7) / .3);
  c.lineWidth = 1.3;
  c.strokeStyle = gleam;
  c.fillStyle = gleam;
  c.globalAlpha = opacity * (.16 + .48 * Math.min(phase * 3, 1)) * (1 - pop);
  c.beginPath();
  c.ellipse(bx, by - rise, size * (1 + pop), size * (.65 + pop * .15), 0, 0, FULL_TURN);
  c.stroke();
  if (phase < .7) {
   c.fillRect(bx - size * .48, by - rise - size * .53, 2, 1);
  } else {
   c.fillRect(bx - size - pop * 5, by - rise - pop * 5, 2, 1);
   c.fillRect(bx + size + pop * 4, by - rise - pop * 8, 1, 2);
  }
 }

 // Uneven meniscus marks keep the edge readable without a continuous outline.
 c.strokeStyle = rim;
 c.lineWidth = 2;
 for (let i = 0; i < 7; i++) {
  const angle = i * FULL_TURN / 7 + Math.sin(i * 3 + seed) * .18;
  const wave = reduced ? .5 : .5 + .5 * Math.sin(time * 2.3 + i * 1.7 + seed);
  c.globalAlpha = opacity * (.36 + .48 * wave);
  c.beginPath();
  c.arc(x, y, r * (.91 + .035 * wave), angle, angle + .19 + .25 * wave);
  c.stroke();
 }
 c.restore();
}
