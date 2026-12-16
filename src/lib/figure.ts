// Pose renderer: joint positions -> silhouettes (shaped torso, tapered limbs, hair) with SMIL keyframe motion.
// Frame B = frame A with some joints moved; unmoved joints (planted hands/feet) stay put and the limbs bend.
type P = [number, number];

export interface Fig {
  j: number[];          // h s p e1 w1 e2 w2 k1 a1 k2 a2 as x,y pairs (1 = near side, 2 = far side)
  fr: 1 | -1;           // which side of the spine (s->p) is the front of the body
  mv?: string;          // frame-B moves, e.g. "p:-7,-1 s:-3,0"
  hr?: P;               // long-hair tip offset from head centre
  pt?: boolean;         // pointed feet (kneeling, side-lying): toes follow the shin
}
export interface Pose { dur: number; z: string; w: Fig; m: Fig; prop?: string }

const PROPS: Record<string, { svg: string; bb: P[] }> = {
  pillow: { svg: '<rect x="112" y="195" width="54" height="19" rx="9" fill="#E3C3D6"/>', bb: [[112, 195], [166, 213]] },
  bench: { svg: '<rect x="112" y="170" width="88" height="44" rx="6" fill="#E3C3D6"/><rect x="112" y="170" width="88" height="4" rx="2" fill="#D6B0C6"/>', bb: [[112, 170], [200, 213]] },
  bed: { svg: '<rect x="6" y="150" width="172" height="64" rx="8" fill="#E3C3D6"/><rect x="6" y="150" width="172" height="5" rx="2.5" fill="#D6B0C6"/>', bb: [[6, 150], [178, 213]] },
  wall: { svg: '<rect x="20" y="-60" width="28" height="274" fill="#E3C3D6"/>', bb: [[20, 150]] },
};

const J = { h: 0, s: 1, p: 2, e1: 3, w1: 4, e2: 5, w2: 6, k1: 7, a1: 8, k2: 9, a2: 10 } as const;

interface Build {
  head: number; neck: number;
  arm: [number, number, number];   // shoulder, elbow, hand radii
  leg: [number, number, number];   // hip, knee, ankle radii
  foot: [number, number];          // length, toe radius
  torso: [number, number, number][]; // [t along spine, front half-width, back half-width]
  cap: [number, number];           // rounding beyond shoulder / hip
  c: { b: string; f: string; hair: string };
}
const WOMAN: Build = {
  head: 9.4, neck: 4.2, arm: [4.6, 3.6, 3], leg: [9, 5.6, 3.8], foot: [11, 2.6],
  torso: [[0, 9, 9], [.25, 15, 8.5], [.42, 10, 8], [.62, 7.5, 7.5], [.86, 10.5, 13.5], [1, 9, 11]],
  cap: [7, 8], c: { b: '#D065A5', f: '#B24E8A', hair: '#8A2B66' },
};
const MAN: Build = {
  head: 10, neck: 5, arm: [5.6, 4.4, 3.7], leg: [9.6, 6.2, 4.4], foot: [13, 3],
  torso: [[0, 12, 12], [.28, 13.5, 11.5], [.58, 10, 9.5], [.85, 10, 10.5], [1, 9, 9.5]],
  cap: [8, 7], c: { b: '#5B1E3F', f: '#3B1128', hair: '#2A0A1B' },
};

const r1 = (n: number) => Math.round(n * 10) / 10;
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
const mul = (a: P, k: number): P => [a[0] * k, a[1] * k];
const len = (a: P) => Math.hypot(a[0], a[1]) || 1e-6;
const unit = (a: P): P => mul(a, 1 / len(a));
const rot90 = (a: P): P => [-a[1], a[0]];
const pt = (a: P) => `${r1(a[0])} ${r1(a[1])}`;

function circle(c: P, r: number) {
  const R = r1(r);
  return `M${pt([c[0] - r, c[1]])}a${R} ${R} 0 1 0 ${r1(2 * r)} 0a${R} ${R} 0 1 0 ${r1(-2 * r)} 0Z`;
}
// Tapered capsule; circles and the tangent quad share winding, so a limb path unions without holes.
function cap(a: P, ra: number, b: P, rb: number) {
  const d = sub(b, a), L = len(d), t = Math.atan2(d[1], d[0]);
  const ph = Math.acos(Math.max(-1, Math.min(1, (ra - rb) / L)));
  const at = (c: P, r: number, ang: number): P => [c[0] + r * Math.cos(ang), c[1] + r * Math.sin(ang)];
  return circle(a, ra) + circle(b, rb) +
    `M${pt(at(a, ra, t + ph))}L${pt(at(b, rb, t + ph))}L${pt(at(b, rb, t - ph))}L${pt(at(a, ra, t - ph))}Z`;
}
// Smooth closed outline through polygon midpoints; same command count every frame, so it animates.
// Points are normalised to one winding so overlapping blobs in one path union instead of cutting holes.
function blob(pts: P[]) {
  let area = 0;
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; });
  if (area > 0) pts = [...pts].reverse();
  const mid = (a: P, b: P): P => mul(add(a, b), 0.5);
  let d = `M${pt(mid(pts[pts.length - 1], pts[0]))}`;
  pts.forEach((p, i) => { d += `Q${pt(p)} ${pt(mid(p, pts[(i + 1) % pts.length]))}`; });
  return d + 'Z';
}

function torso(s: P, p: P, B: Build, fr: number) {
  const u = unit(sub(p, s)), n = mul(rot90(u), fr), L = len(sub(p, s));
  const at = (t: number, off: number) => add(add(s, mul(u, t * L)), mul(n, off));
  const front = B.torso.map(([t, f]) => at(t, f));
  const back = B.torso.map(([t, , b]) => at(t, -b)).reverse();
  return blob([...front, add(p, mul(u, B.cap[1])), ...back, sub(s, mul(u, B.cap[0]))]);
}

// Hair is drawn over the head in a local frame: Up = neck->head, F = face direction.
// It covers crown and back of the head and leaves the face open.
function hair(h: P, Up: P, F: P, R: number, long: boolean, hr?: P) {
  const at = (u: number, f: number, k = R) => add(h, add(mul(Up, u * k), mul(F, f * k)));
  // Short cut: front hairline, crown, back, nape, then a clean edge behind the ear back to the temple.
  if (!long) return blob([
    at(.6, .8), at(.98, .42), at(1.14, 0), at(.78, -.74, R * 1.06), at(.08, -1.07), at(-.56, -.82),
    at(-.28, -.42), at(.1, -.05), at(.3, .38),
  ]);
  // Long: a full crown cap plus one tapered tress rooted at the back of the head.
  const dir = hr ?? add(mul(F, -10), mul(Up, -22));
  let so = rot90(unit(dir));
  if (so[0] * -F[0] + so[1] * -F[1] < 0) so = mul(so, -1); // outer edge of the tress faces away from the face
  const crown = [at(.45, .88), at(.92, .6, R * 1.1), at(1.16, 0), at(.74, -.78, R * 1.14), at(0, -1.14), at(-.5, -.95), at(-.42, -.5), at(.05, -.12), at(.3, .35)];
  const root = add(h, mul(F, -R * 0.45));
  const ln = (t: number, side: number) => add(add(root, mul(dir, t)), mul(so, side * R));
  const tress = [ln(0, .92), ln(.4, .95), ln(.72, .78), ln(.94, .45), ln(1, .12), ln(.94, -.08), ln(.7, -.35), ln(.35, -.5), ln(0, -.45)];
  return blob(crown) + blob(tress);
}

// Foot points ~75deg off the shin toward the front of the body, or along the shin when pointed.
function foot(k: P, a: P, fr: number, B: Build, pointed?: boolean) {
  const v = unit(sub(a, k)), ang = 1.31;
  const d = pointed ? v : unit(add(mul(rot90(v), fr * Math.sin(ang)), mul(v, Math.cos(ang))));
  return cap(a, B.leg[2], add(a, mul(d, B.foot[0])), B.foot[1]);
}

function parts(j: P[], B: Build, f: Fig, long: boolean) {
  const g = (k: keyof typeof J) => j[J[k]];
  const h = g('h'), s = g('s'), p = g('p');
  const arm = (e: P, w: P) => cap(s, B.arm[0], e, B.arm[1]) + cap(e, B.arm[1], w, B.arm[2]);
  const leg = (k: P, a: P) => cap(p, B.leg[0], k, B.leg[1]) + cap(k, B.leg[1], a, B.leg[2]) + foot(k, a, f.fr, B, f.pt);
  const neckBase = sub(s, mul(unit(sub(p, s)), B.cap[0] * 0.5));
  const Up = unit(sub(h, neckBase));
  const Fs = mul(rot90(unit(sub(p, s))), f.fr);
  let F = rot90(Up);
  if (F[0] * Fs[0] + F[1] * Fs[1] < 0) F = mul(F, -1);
  return {
    f: arm(g('e2'), g('w2')) + leg(g('k2'), g('a2')),
    l: leg(g('k1'), g('a1')),
    a: arm(g('e1'), g('w1')),
    t: torso(s, p, B, f.fr),
    h: cap(neckBase, B.neck, h, B.neck) + circle(h, B.head),
    hair: hair(h, Up, F, B.head + 1.3, long, f.hr),
  };
}

function frames(f: Fig): [P[], P[]] {
  if (f.j.length !== 22) throw new Error(`pose needs 11 joints, got ${f.j.length / 2}`);
  const a: P[] = [];
  for (let i = 0; i < 22; i += 2) a.push([f.j[i], f.j[i + 1]]);
  const b = a.map((q) => [q[0], q[1]] as P);
  for (const tok of (f.mv ?? '').split(' ').filter(Boolean)) {
    const [k, v] = tok.split(':');
    if (!(k in J) || !v) throw new Error(`bad move "${tok}"`);
    const [dx, dy] = v.split(',').map(Number);
    const q = b[J[k as keyof typeof J]];
    q[0] += dx; q[1] += dy;
  }
  return [a, b];
}

const anim = (a: string, b: string, dur: number) =>
  `<animate attributeName="d" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.42;1" keySplines=".55 0 .45 1;.4 0 .6 1" values="${a};${b};${a}"/>`;
const path = (fill: string, a: string, b: string, dur: number) =>
  a === b ? `<path fill="${fill}" d="${a}"/>` : `<path fill="${fill}" d="${a}">${anim(a, b, dur)}</path>`;

export function renderPose(pose: Pose, label: string) {
  const figs = { w: { B: WOMAN, f: pose.w, long: true }, m: { B: MAN, f: pose.m, long: false } };
  const built = {} as Record<'w' | 'm', [ReturnType<typeof parts>, ReturnType<typeof parts>]>;
  const all: P[] = [];
  for (const key of ['w', 'm'] as const) {
    const { B, f, long } = figs[key];
    const [fa, fb] = frames(f);
    all.push(...fa);
    built[key] = [parts(fa, B, f, long), parts(fb, B, f, long)];
  }

  let body = '';
  for (const code of pose.z.split(' ')) {
    const who = code[0] as 'w' | 'm', part = code[1];
    const { B } = figs[who], [A, Z] = built[who], d = pose.dur;
    if (part === 'b') body += path(B.c.b, A.t, Z.t, d) + path(B.c.b, A.h, Z.h, d) + path(B.c.hair, A.hair, Z.hair, d);
    else if (part === 'f') body += path(B.c.f, A.f, Z.f, d);
    else if (part === 'l') body += path(B.c.b, A.l, Z.l, d);
    else if (part === 'a') body += path(B.c.b, A.a, Z.a, d);
    else throw new Error(`bad layer "${code}"`);
  }

  const prop = pose.prop ? PROPS[pose.prop] : undefined;
  if (pose.prop && !prop) throw new Error(`unknown prop "${pose.prop}"`);
  if (prop) all.push(...prop.bb);

  // Fit a 16:10 viewBox around the figures and centre them above the floor surface.
  const FLOOR = 213;
  const xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
  const top = Math.min(...ys) - 14, bottom = FLOOR + 10;
  let x0 = Math.min(...xs) - 24, w = Math.max(...xs) + 24 - x0;
  if (w < 240) { x0 -= (240 - w) / 2; w = 240; }
  let h = w / 1.6;
  const need = bottom - top + 16;
  if (h < need) { const nw = need * 1.6; x0 -= (nw - w) / 2; w = nw; h = need; }
  // Spare height goes mostly above the figures so low, wide poses don't sit on a sea of floor.
  const y0 = top - (h - (bottom - top)) * 0.78;
  const cx = x0 + w / 2;

  return `<svg viewBox="${r1(x0)} ${r1(y0)} ${r1(w)} ${r1(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi posisi ${label}">` +
    `<rect x="${r1(x0 - 50)}" y="${r1(y0 - 50)}" width="${r1(w + 100)}" height="${r1(h + 100)}" fill="#F9EEF5"/>` +
    `<rect x="${r1(x0 - 50)}" y="${FLOOR}" width="${r1(w + 100)}" height="${r1(h + 100)}" fill="#EFD9E5"/>` +
    `<rect x="${r1(x0 - 50)}" y="${FLOOR}" width="${r1(w + 100)}" height="3" fill="#E3C3D6"/>` +
    `<ellipse cx="${r1(cx)}" cy="${FLOOR + 1}" rx="${r1(w * 0.34)}" ry="3.5" fill="#C99AB6" opacity=".35"/>` +
    (prop?.svg ?? '') + body + '</svg>';
}
