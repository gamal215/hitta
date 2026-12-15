/* حِتّة — رسم العالم: بلاطات أيزومترك، بيوت طينية، نخل، مراكب.
   كل حاجة مرسومة بالكود، مفيش صور ولا خطوط خارجية. © جمال أيمن ٢٠٢٦ */

export const TW = 64;          // عرض البلاطة (القطر الأفقي)
export const TH = 32;          // ارتفاع البلاطة (القطر الرأسي)
export const THICK = 12;       // سماكة الأرض
export const TOP_MARGIN = 150; // مساحة فوق الخريطة للمآذن والنخل الطويل

// اتجاه الشمس: -1 فجر (نور من الشمال الغربي)، 0 نص النهار، 1 عصر
let curSun = 0.15;

/* ------------------------------------------------------------------ نور --- */

export const PRESETS = {
  dawn: {
    name: 'فجر',
    sky: ['#7b9cbe', '#f3c8a4', '#ffdcaa'],
    haze: 'rgba(255, 186, 138, .18)',
    shade: 'rgba(92, 52, 30, .16)',
    water: ['#a9c9d2', '#6f9aad'],
    waterDeep: '#547f92',
    sand: ['#f0ddba', '#dcc49c'],
    soil: ['#c79d6e', '#a98055'],
    field: ['#a8c377', '#7f9d52'],
    road: ['#d8bf9b', '#bda07c'],
    wall: ['#f0d4ab', '#d8b482'],
    wallSide: '#bd9364',
    roof: '#b5825a',
    frond: ['#5c8a53', '#3f6b3d'],
    trunk: '#8a6746',
    night: false,
    lamp: 0.1,
    sunX: -0.85,
  },
  noon: {
    name: 'نهار',
    sky: ['#d6ebf2', '#a9cbd8'],
    haze: 'rgba(255, 240, 205, .10)',
    shade: 'rgba(40, 60, 70, .14)',
    water: ['#84c4d6', '#4d8ea6'],
    waterDeep: '#3b7184',
    sand: ['#f4e4c0', '#ddc99e'],
    soil: ['#caa173', '#a9804f'],
    field: ['#a2c86f', '#77993f'],
    road: ['#d9c09a', '#bda07a'],
    wall: ['#f3d8ae', '#dab584'],
    wallSide: '#bf9666',
    roof: '#b98457',
    frond: ['#5b8f4e', '#3b6a37'],
    trunk: '#8d6a47',
    night: false,
    lamp: 0,
    sunX: 0.15,
  },
  dusk: {
    name: 'عصر',
    sky: ['#f9cd96', '#d98b62'],
    haze: 'rgba(255, 150, 90, .20)',
    shade: 'rgba(80, 36, 20, .20)',
    water: ['#a3c2c9', '#5f8496'],
    waterDeep: '#4a6d80',
    sand: ['#e9d0a5', '#d3b588'],
    soil: ['#ba9061', '#9b7248'],
    field: ['#96b061', '#6e8844'],
    road: ['#cbb08b', '#ad906b'],
    wall: ['#efca9c', '#d1a475'],
    wallSide: '#b27f52',
    roof: '#a86f47',
    frond: ['#517c45', '#33552f'],
    trunk: '#7d5c3d',
    night: false,
    lamp: 0.35,
    sunX: 0.9,
  },
  night: {
    name: 'ليل',
    sky: ['#22334e', '#0e1724'],
    haze: 'rgba(60, 100, 160, .20)',
    shade: 'rgba(4, 10, 20, .40)',
    water: ['#2f5170', '#193552'],
    waterDeep: '#132b46',
    sand: ['#6a625c', '#58514c'],
    soil: ['#51423f', '#3f3232'],
    field: ['#3f523f', '#2d3d32'],
    road: ['#5c5552', '#4b4443'],
    wall: ['#76675d', '#60534c'],
    wallSide: '#504441',
    roof: '#463534',
    frond: ['#2b433a', '#1c2f2d'],
    trunk: '#3a2d2e',
    night: true,
    lamp: 1,
    sunX: 0.0,
  },
};

/* ميّة واحدة بأربع شخصيات: نفس البلاطات، نفس الرسم، بس الكثافة واللون
   بيتغيروا. ده اللي بيخلي نهر واحد يبقى حمم أو عسل أو زيت من غير أي كود جديد. */
export const FLUIDS = {
  river: {
    name: 'نهر',
    top: null,                 // null = ياخد لون الوقت من البريسِت
    deep: null,
    foam: true,
    foamColor: 'rgba(255, 255, 255, .42)',
    shimmer: 'rgba(255, 255, 255, .34)',
    shimmer2: 'rgba(255, 255, 255, .18)',
    amp: 1,
    speed: 1,
    embers: false,
    glow: 0,
    boats: true,
  },
  lava: {
    name: 'حمم',
    top: ['#ff7d2e', '#b62a0c'],
    deep: '#6d1806',
    foam: false,
    foamColor: 'rgba(255, 190, 120, .5)',
    shimmer: 'rgba(255, 196, 104, .22)',
    shimmer2: 'rgba(255, 140, 56, .22)',
    amp: 0.55,
    speed: 0.5,
    embers: true,
    glow: 0.5,
    boats: false,
  },
  honey: {
    name: 'عسل',
    top: ['#f0b93c', '#c8862a'],
    deep: '#8f5c1c',
    foam: true,
    foamColor: 'rgba(255, 240, 190, .5)',
    shimmer: 'rgba(255, 247, 214, .5)',
    shimmer2: 'rgba(255, 225, 150, .26)',
    amp: 0.68,
    speed: 0.55,
    embers: false,
    glow: 0,
    boats: true,
  },
  oil: {
    name: 'زيت',
    top: ['#2f3440', '#1b2029'],
    deep: '#12161d',
    foam: false,
    foamColor: 'rgba(200, 220, 255, .35)',
    shimmer: 'rgba(150, 200, 255, .3)',
    shimmer2: 'rgba(190, 150, 255, .24)',
    amp: 0.45,
    speed: 0.4,
    embers: false,
    glow: 0,
    boats: false,
  },
};

export const FLUID_KEYS = ['river', 'lava', 'honey', 'oil'];

/* السلايدرين بيبنوا سايل جديد فوق السايل الأصلي: اللون بيدوّر الهوية اللونية
   بتاعة السايل (نفس التشبّع والإضاءة)، والكثافة بتكبّر الموجة واللمعة والرغاوي.
   مفيش سايل جديد بيتكتب في الكود — ده نفس الجدول فوق، بس متعدّل. */
const RIVER_TOP = ['#8fc3d4', '#5b91a8'];

function hexToHsl(hex) {
  const n = parseInt(String(hex).slice(1), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  let s = 0;
  if (d > 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return [h * 360, s, l];
}

function hslCss(h, s, l) {
  const hh = (((h % 360) + 360) % 360) / 360;
  const ss = Math.max(0, Math.min(1, s));
  const ll = Math.max(0, Math.min(1, l));
  // بنرجّع hex مش hsl(): دالة shade() في نفس الملف بتقرا hex و rgb بس
  const hue2rgb = (p, q, t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  let r;
  let g;
  let b;
  if (ss === 0) {
    r = ll;
    g = ll;
    b = ll;
  } else {
    const q = ll < 0.5 ? ll * (1 + ss) : ll + ss - ll * ss;
    const p = 2 * ll - q;
    r = hue2rgb(p, q, hh + 1 / 3);
    g = hue2rgb(p, q, hh);
    b = hue2rgb(p, q, hh - 1 / 3);
  }
  const hex = (v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0');
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}

function alphaScale(color, k) {
  const m = String(color).match(/rgba?\(([^)]+)\)/);
  if (!m) return color;
  const parts = m[1].split(',').map((v) => v.trim());
  if (parts.length < 4) return color;
  const a = Math.max(0, Math.min(1, parseFloat(parts[3]) * k));
  return `rgba(${parts[0]},${parts[1]},${parts[2]},${a.toFixed(3)})`;
}

/** اللون الافتراضي للسايل بالدرجات، عشان السلايدر يبدأ من مكانه الصح */
export function fluidHue(key) {
  const base = FLUIDS[key] || FLUIDS.river;
  const top = (base.top || RIVER_TOP)[0];
  return hexToHsl(top)[0];
}

/** الكثافة الافتراضية 0..1 (من مدى الموجة) */
export function fluidDensity(key) {
  const base = FLUIDS[key] || FLUIDS.river;
  return Math.max(0, Math.min(1, (base.amp - 0.4) / 1.5));
}

export function mixFluid(key, hue, density, pal) {
  const base = FLUIDS[key] || FLUIDS.river;
  const fl = { ...base };
  const d = density == null ? null : Math.max(0, Math.min(1, density));
  if (d != null) {
    fl.amp = 0.4 + d * 1.5;
    fl.speed = base.speed * (0.8 + d * 0.45);
    const k = 0.4 + d * 1.25;
    fl.shimmer = alphaScale(base.shimmer, k);
    fl.shimmer2 = alphaScale(base.shimmer2, k);
    fl.foamColor = alphaScale(base.foamColor, 0.45 + d * 1.15);
    fl.foam = base.foam && d > 0.1;
  }
  if (hue != null && Number.isFinite(hue)) {
    // اللون بيتلفّ حوالين لون الوقت نفسه (pal.water) مش حوالين لون ثابت:
    // كده مية الليل تفضل غامقة ومية النهار تفضل فاتحة، مهما لفّيت السلايدر.
    const ref = pal && pal.water ? pal.water[0] : (base.top || RIVER_TOP)[0];
    const [, s0, l0] = hexToHsl(ref);
    const sat = Math.max(0.56, s0 * 1.2);
    // سطح المية أغمق شوية من لون الوقت، عشان ألوان زي العسلي ما تبانش رمل
    const l = Math.min(l0, 0.62);
    fl.top = [hslCss(hue, sat, l), hslCss(hue, Math.min(1, sat * 1.08), Math.max(0.06, l - 0.12))];
    const deepRef = pal && pal.waterDeep ? pal.waterDeep : (base.deep || '#3b7184');
    const [, sD, lD] = hexToHsl(deepRef);
    fl.deep = hslCss(hue, Math.max(0.38, sD), Math.max(0.05, Math.min(lD, l - 0.2)));
  }
  return fl;
}

/* ------------------------------------------------------------- أدوات رسم --- */

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

export function shade(color, amount) {
  let r;
  let g;
  let b;
  if (color[0] === '#') {
    const n = parseInt(color.slice(1), 16);
    r = (n >> 16) & 255;
    g = (n >> 8) & 255;
    b = n & 255;
  } else {
    const parts = String(color).match(/[\d.]+/g);
    if (!parts || parts.length < 3) return color;
    [r, g, b] = parts.map(Number);
  }
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v + amount)));
  return `rgb(${clamp(r)},${clamp(g)},${clamp(b)})`;
}

function diamond(cx, cy) {
  return [
    [cx, cy - TH / 2],
    [cx + TW / 2, cy],
    [cx, cy + TH / 2],
    [cx - TW / 2, cy],
  ];
}

/** نقطة على البلاطة بإحداثيات داخلية u,v من 0 لـ 1. */
function uv(cx, cy, u, v) {
  return [cx + (u - v) * (TW / 2), cy + (u + v - 1) * (TH / 2)];
}

export function tileCenter(x, y) {
  return { cx: (x - y) * (TW / 2), cy: (x + y) * (TH / 2) + TH / 2 };
}

/* ---------------------------------------------------------------- بلاطات --- */

// شكل قشرة الحمم: شبكة عالمية مش مربوطة بالبلاطة، فبتكمّل عبر البلاطات.
const crustCache = new Map();
function crustShape(gx, gy, step) {
  const key = gx * 100003 + gy;
  const hit = crustCache.get(key);
  if (hit) return hit;
  const r = seeded(((gx * 374761393 + gy * 668265263) | 0) >>> 0);
  const ox = (gx + 0.1 + r() * 0.8) * step;
  const oy = (gy + 0.1 + r() * 0.8) * step * 0.62;
  const rad = step * (0.5 + r() * 0.38);
  const pts = [];
  const k = 7;
  for (let j = 0; j < k; j++) {
    const a = (j / k) * Math.PI * 2 + r() * 0.5;
    const rr = rad * (0.68 + r() * 0.46);
    pts.push([ox + Math.cos(a) * rr, oy + Math.sin(a) * rr * 0.55]);
  }
  const shape = { pts, tone: r(), skip: r() < 0.07 };
  crustCache.set(key, shape);
  return shape;
}

function drawWater(ctx, cx, cy, pal, landNext, edge, fluid) {
  const fl = fluid || FLUIDS.river;
  const w0 = fl.top ? fl.top[0] : pal.water[0];
  const w1 = fl.top ? fl.top[1] : pal.water[1];
  const wDeep = fl.deep || pal.waterDeep;
  const top = cy + 3;

  // جوانب المية لو على حرف الخريطة
  if (edge.frontLeft || edge.frontRight) {
    const g = ctx.createLinearGradient(cx, cy, cx, cy + 16);
    g.addColorStop(0, wDeep);
    g.addColorStop(1, shade(wDeep, -26));
    if (edge.frontLeft) {
      poly(ctx, [[cx - TW / 2, top], [cx, top + TH / 2], [cx, top + TH / 2 + THICK], [cx - TW / 2, top + THICK]], g);
    }
    if (edge.frontRight) {
      poly(ctx, [[cx, top + TH / 2], [cx + TW / 2, top], [cx + TW / 2, top + THICK], [cx, top + TH / 2 + THICK]], g);
    }
  }

  const flip = ((cx * 7 + cy * 13) | 0) % 2 === 0;
  const tone = (Math.sin(cx * 0.009) * 4 + Math.cos(cy * 0.012) * 3) * (fl.glow > 0 ? 0.22 : 1);
  const g = ctx.createLinearGradient(cx - TW / 2, top - TH / 2, cx + TW / 2, top + TH / 2);
  if (fl.glow > 0) {
    poly(ctx, diamond(cx, top), shade('#8c2a0a', tone * 0.6));
  } else {
    // لون واحد لكل بلاطة مع تغيّر بطيء على الخريطة: من غير تدرّج
    // بيعيد نفسه كل بلاطة، عشان ما يبانش خط فاصل بين البلاطات.
    poly(ctx, diamond(cx, top), shade(w0, tone + 2));
  }

  // الحمم: قشرة داكنة، وشقوق مولّعة ماشية على محاور البلاطة.
  // الشقوق بتبدأ وتخلص عند منتصف حرف البلاطة، فبتوصل بشقوق البلاطة
  // اللي جنبها وتعمل شبكة واحدة على سطح المية.
  if (fl.glow > 0) {
    ctx.save();
    poly(ctx, diamond(cx, top));
    ctx.clip();
    const rk = seeded((((cx * 733 + cy * 311) | 0) >>> 0) ^ 0x2f9c1d);
    const V = [[cx, top - TH / 2], [cx + TW / 2, top], [cx, top + TH / 2], [cx - TW / 2, top]];
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const crack = (a, b) => {
      const m = mid(a, b);
      const q1 = [(a[0] + m[0]) / 2 + (rk() - 0.5) * TW * 0.13, (a[1] + m[1]) / 2 + (rk() - 0.5) * TH * 0.13];
      const q2 = [(m[0] + b[0]) / 2 + (rk() - 0.5) * TW * 0.13, (m[1] + b[1]) / 2 + (rk() - 0.5) * TH * 0.13];
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo(q1[0], q1[1], m[0], m[1]);
      ctx.quadraticCurveTo(q2[0], q2[1], b[0], b[1]);
      ctx.strokeStyle = 'rgba(255, 138, 44, .26)';
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.strokeStyle = `rgba(255, 216, 132, ${0.72 + rk() * 0.22})`;
      ctx.lineWidth = 1.4 + rk() * 0.9;
      ctx.stroke();
    };
    // نقاط البداية والنهاية عشوائية على الحرف، مش في النص بالظبط،
    // عشان الشقوق ما تعملش شبكة مظبوطة على مقاس البلاطات.
    const onEdge = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    if (rk() > 0.28) crack(onEdge(V[0], V[1], 0.2 + rk() * 0.55), onEdge(V[2], V[3], 0.2 + rk() * 0.55));
    if (rk() > 0.46) crack(onEdge(V[1], V[2], 0.2 + rk() * 0.55), onEdge(V[3], V[0], 0.2 + rk() * 0.55));
    // بركة مولّعة سايبة بين الشقوق
    if (rk() > 0.88) {
      const px = cx + (rk() - 0.5) * TW * 0.5;
      const py = top + (rk() - 0.5) * TH * 0.5;
      const pg = ctx.createRadialGradient(px, py, 1, px, py, TW * 0.3);
      pg.addColorStop(0, 'rgba(255, 238, 170, .95)');
      pg.addColorStop(0.45, 'rgba(255, 156, 52, .7)');
      pg.addColorStop(1, 'rgba(255, 120, 30, 0)');
      ctx.beginPath();
      ctx.ellipse(px, py, TW * 0.3, TW * 0.17, 0, 0, Math.PI * 2);
      ctx.fillStyle = pg;
      ctx.fill();
    }
    ctx.restore();
  }

  if (fl.glow > 0) {
    // الحمم سطح واحد مش بلاطات: من غير خط حدود
  } else {
    ctx.strokeStyle = 'rgba(22, 60, 76, .05)';
    ctx.lineWidth = 2;
    poly(ctx, diamond(cx, top));
    ctx.stroke();
  }

  // مية ضحلة عند الشطّ: البلاطة اللي جنب الرمل بتبقى أفتح شوية
  const nearLand = !!(landNext.up || landNext.left || landNext.right || landNext.down);
  if (nearLand && !(fl.glow > 0)) {
    poly(ctx, diamond(cx, top), 'rgba(255, 252, 232, .2)');
    // رغوة الشطّ
    ctx.strokeStyle = 'rgba(255, 255, 250, .62)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    const e2 = 5;
    ctx.beginPath();
    if (landNext.up) {
      ctx.moveTo(cx - TW / 2 + e2, top - TH / 2 + e2 / 2);
      ctx.lineTo(cx + TW / 2 - e2, top - TH / 2 + e2 / 2);
    }
    if (landNext.left) {
      ctx.moveTo(cx - TW / 2 + e2, top - TH / 2 + e2 / 2);
      ctx.lineTo(cx - e2, top + TH / 2 - e2 / 2);
    }
    if (landNext.right) {
      ctx.moveTo(cx + TW / 2 - e2, top - TH / 2 + e2 / 2);
      ctx.lineTo(cx + e2, top + TH / 2 - e2 / 2);
    }
    ctx.stroke();
  }

  // موج: كام خط فاتح على سطح المية بيعمل نسيج بدل اللون السادة
  if (!(fl.glow > 0)) {
    const rw = seeded((((cx * 131 + cy * 71) | 0) >>> 0) ^ 0x51af3b);
    ctx.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      const wx = cx + (rw() - 0.5) * TW * 0.46;
      const wy = top + (rw() - 0.5) * TH * 0.44;
      const len = TW * (0.06 + rw() * 0.08);
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.3 + rw() * 0.22})`;
      ctx.lineWidth = 1 + rw() * 0.6;
      ctx.beginPath();
      ctx.moveTo(wx - len, wy);
      ctx.quadraticCurveTo(wx, wy - 1.7, wx + len, wy);
      ctx.stroke();
    }
  }

  if (fl.foam && (landNext.up || landNext.left || landNext.right)) {
    ctx.strokeStyle = fl.foamColor;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    const e = 6;
    if (landNext.up) {
      ctx.beginPath();
      ctx.moveTo(cx - TW / 2 + e, top - TH / 2 + e / 2);
      ctx.lineTo(cx + TW / 2 - e, top - TH / 2 + e / 2);
      ctx.stroke();
    }
    if (landNext.left) {
      ctx.beginPath();
      ctx.moveTo(cx - TW / 2 + e, top - TH / 2 + e / 2);
      ctx.lineTo(cx - e, top + TH / 2 - e / 2);
      ctx.stroke();
    }
    if (landNext.right) {
      ctx.beginPath();
      ctx.moveTo(cx + TW / 2 - e, top - TH / 2 + e / 2);
      ctx.lineTo(cx + e, top + TH / 2 - e / 2);
      ctx.stroke();
    }
  }
}

function drawLand(ctx, cx, cy, kind, pal, rand, exposed, wetState = 'dry') {
  const colors = {
    s: pal.sand,
    t: pal.soil,
    f: pal.field,
    r: pal.road,
    h: [shade(pal.soil[0], 10), pal.soil[1]],
    p: pal.field,
    palms: pal.field,
    grove: pal.field,
    shore: pal.sand,
  }[kind] || pal.sand;

  // الجوانب: بس عند الحدود، عشان الأرض تطلع قطعة واحدة مش بلاطات مفصولة
  if (exposed.frontLeft || exposed.frontRight) {
    const side = (pts, amount) => {
      const g = ctx.createLinearGradient(cx, cy, cx, cy + THICK);
      g.addColorStop(0, shade(colors[1], amount));
      g.addColorStop(1, shade(colors[1], amount - 26));
      poly(ctx, pts, g);
      // طبقات التربة في وش الخريطة
      ctx.save();
      poly(ctx, pts);
      ctx.clip();
      ctx.strokeStyle = 'rgba(58, 38, 20, .16)';
      ctx.lineWidth = 1.2;
      for (const k of [0.38, 0.66]) {
        ctx.beginPath();
        ctx.moveTo(cx - TW, cy + THICK * k);
        ctx.lineTo(cx + TW, cy + THICK * k);
        ctx.stroke();
      }
      ctx.restore();
    };
    if (exposed.frontLeft) {
      side([
        [cx - TW / 2, cy],
        [cx, cy + TH / 2],
        [cx, cy + TH / 2 + THICK],
        [cx - TW / 2, cy + THICK],
      ], -20);
    }
    if (exposed.frontRight) {
      side([
        [cx, cy + TH / 2],
        [cx + TW / 2, cy],
        [cx + TW / 2, cy + THICK],
        [cx, cy + TH / 2 + THICK],
      ], -42);
    }
  }

  const inField = kind === 'f' || kind === 'p' || kind === 'palms' || kind === 'grove';
  const tone = (Math.sin(cx * 0.004) * 7 + Math.cos(cy * 0.005) * 6) * (inField ? 0.40 : 0.95);
  poly(ctx, diamond(cx, cy), shade(colors[0], tone));

  ctx.save();
  ctx.beginPath();
  poly(ctx, diamond(cx, cy));
  ctx.clip();

  if (kind === 'f' || kind === 'p' || kind === 'palms' || kind === 'grove') {
    // سطور الزرع: كل أرض ليها عدد سطور وسمك واتجاه مختلف، والسطر بيكمّل
    // عبر البلاطة — بس الاتجاه والمسافات بيتغيروا ببطء مع المكان، فالأرض
    // بتبان قطعة مرسومة مش باركود ممتد على الخريطة كلها.
    ctx.lineCap = 'round';
    const nz = Math.sin(cx * 0.0093 + 1.7) * Math.cos(cy * 0.0115 - 0.6);
    const flip = Math.sin(cx * 0.0061 - cy * 0.0043 + 0.9) > 0;
    const P = (u, v) => (flip ? uv(cx, cy, v, u) : uv(cx, cy, u, v));
    // الأرض مش كلها زرع واحد: قطعة قمح مستوي، وقطعة لسه محصودة، والباقي أخضر.
    // النوع بيتحدد من مكان البلاطة، فالقطعة تفضل بنفس المحصول على الخريطة.
    // القطعة بتتقسم لمربعات كبيرة (حوالي تلات بلاطات) عشان المحصول يطلع
    // حقل ورا حقل، مش بلاطة بلاطة زي رقعة شطرنج.
    const bxk = Math.floor(cx / (TW * 2.4));
    const byk = Math.floor(cy / (TH * 2.4));
    const ck = Math.abs(Math.sin(bxk * 1.7 + byk * 2.9 + 0.6));
    // المية اللي جنب الأرض بتسقيها: الأرض اللي على حدّ المية محصولها مستوي
    // (قمح)، والأرض البعيدة تفضل أخضر أو محصودة. والسايل الحمم بيحرقها.
    const crop = wetState === 'burnt'
      ? 'cut'
      : wetState === 'wet'
        ? (ck < 0.16 ? 'cut' : 'ripe')
        : (ck < 0.3 ? 'ripe' : ck < 0.42 ? 'cut' : 'green');
    const dark = hexToHsl(pal.field[1])[2] < 0.3;
    const rowA = crop === 'ripe' ? (dark ? '#6b5730' : '#dcbb6a') : crop === 'cut' ? (dark ? '#6d6144' : '#e2d2a6') : colors[0];
    const rowB = crop === 'ripe' ? (dark ? '#4f3f20' : '#b8933f') : crop === 'cut' ? (dark ? '#54492f' : '#c2ae7d') : colors[1];
    // لون الأرضية نفسها بيتبع المحصول: القمح بيصفّر البلاطة، والمحصود
    // بيرجّعها تراب، عشان القطعة تبان من بعيد مش بس من السطور.
    if (crop !== 'green') {
      const fill = crop === 'ripe'
        ? (dark ? '#4b4123' : '#d8b96f')
        : (dark ? '#41381f' : shade(pal.soil[0], -7));
      poly(ctx, diamond(cx, cy), fill);
    }
    const rows = crop === 'cut' ? 2 : 3 + Math.round((nz + 1) * 0.85);
    const gap = 1 / (rows + 1);
    const drift = Math.sin(cx * 0.0021 + cy * 0.0017) * 0.03;
    for (let r = 0; r < rows; r++) {
      const k = gap * (r + 1) + drift * (r - (rows - 1) / 2);
      const [x1, y1] = P(-0.06, k);
      const [xm, ym] = P(0.5, k + drift * 0.5);
      const [x2, y2] = P(1.06, k);
      ctx.strokeStyle = crop === 'cut' ? shade(rowB, 14) : shade(rowB, -18 - (nz + 1) * 7);
      ctx.lineWidth = crop === 'cut' ? 1.5 : 2.3 + (nz + 1) * 0.8;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(xm, ym, x2, y2);
      ctx.stroke();
      // لمعة رفيعة فوق السطر بمسافة مش ثابتة
      const lift = 1.1 + Math.abs(nz) * 1.2;
      ctx.strokeStyle = shade(rowA, 16 + (nz + 1) * 8);
      ctx.lineWidth = crop === 'cut' ? 0.9 : 1.1;
      ctx.beginPath();
      ctx.moveTo(x1 + 1, y1 - lift);
      ctx.quadraticCurveTo(xm + 1, ym - lift, x2 - 1, y2 - lift);
      ctx.stroke();
      // سنابل على السطر نفسه: في القمح بتبقى أسمك ولها راس، وفي المحصود
      // بتبقى قش قصير واقف، وفي الأخضر سترات رفيعة.
      const stalks = crop === 'ripe' ? 3 + Math.floor(rand() * 3) : crop === 'cut' ? 3 + Math.floor(rand() * 3) : 2 + Math.floor(rand() * 3);
      for (let i = 0; i < stalks; i++) {
        const t2 = 0.06 + rand() * 0.88;
        const [sx, sy] = P(t2, k + drift * (t2 - 0.5) * 0.5);
        ctx.strokeStyle = shade(rowA, crop === 'cut' ? 18 : 10 + rand() * 16);
        ctx.lineWidth = crop === 'cut' ? 1 : 1.1;
        if (crop === 'cut') {
          // قش قصير مايل
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + (rand() - 0.5) * 2.2, sy - 1.3 - rand() * 1.1);
          ctx.stroke();
          continue;
        }
        const hgt = crop === 'ripe' ? 3.1 + rand() * 2.4 : 2.2 + rand() * 2.2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + (rand() - 0.5) * 1.8, sy - hgt);
        ctx.stroke();
        if (crop === 'ripe') {
          // راس السنبلة
          ctx.fillStyle = shade(rowA, 24);
          ctx.beginPath();
          ctx.ellipse(sx + (rand() - 0.5) * 1.6, sy - hgt - 0.7, 0.75, 1.5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    // حزم قش واقفة في أرض لسه محصودة
    if (crop === 'cut') {
      for (let b = 0; b < 2; b++) {
        const [bx, by] = P(0.22 + rand() * 0.56, 0.2 + rand() * 0.6);
        ctx.fillStyle = shade(rowB, 26);
        ctx.beginPath();
        ctx.ellipse(bx, by - 1.4, 2.1, 1.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = shade(rowB, 4);
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(bx - 1.4, by - 2.6);
        ctx.lineTo(bx + 1.4, by - 2.6);
        ctx.stroke();
      }
    }
  } else if (kind === 'r') {
    // الطريق: تراب مدكوك، أغمق شوية من الرمل
    ctx.strokeStyle = 'rgba(120, 94, 60, .16)';
    ctx.lineWidth = 2.4;
    poly(ctx, diamond(cx, cy));
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 246, 226, .18)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) {
      const [x1, y1] = uv(cx, cy, 0.1, 0.25 + i * 0.25);
      const [x2, y2] = uv(cx, cy, 0.9, 0.25 + i * 0.25);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    for (let i = 0; i < 7; i++) {
      const [x, y] = uv(cx, cy, rand(), rand());
      ctx.beginPath();
      ctx.arc(x, y, 1 + rand() * 1.7, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(126, 100, 64, .20)';
      ctx.fill();
    }
  } else if (kind === 's' || kind === 'shore') {
    ctx.fillStyle = 'rgba(156, 124, 78, .18)';
    for (let i = 0; i < 12; i++) {
      const [x, y] = uv(cx, cy, rand(), rand());
      ctx.beginPath();
      ctx.arc(x, y, 0.7 + rand() * 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
    // ضربات فرشاة على الرمل، ماشية مع ميل البلاطة — بتدّي سطح مرسوم
    ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const [x, y] = uv(cx, cy, 0.08 + rand() * 0.62, 0.1 + rand() * 0.62);
      const len = 8 + rand() * 12;
      ctx.strokeStyle = rand() > 0.45 ? 'rgba(148, 116, 72, .075)' : 'rgba(255, 250, 234, .095)';
      ctx.lineWidth = 2 + rand() * 1.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len * 0.5, y + len * 0.22, x + len, y + len * 0.42);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = 'rgba(120, 88, 52, .14)';
    for (let i = 0; i < 8; i++) {
      const [x, y] = uv(cx, cy, rand(), rand());
      ctx.beginPath();
      ctx.ellipse(x, y, 2 + rand() * 2.4, 1 + rand(), rand(), 0, Math.PI * 2);
      ctx.fill();
    }
    // حصى ونجيل خفيف
    for (let i = 0; i < 3; i++) {
      const [x, y] = uv(cx, cy, rand(), rand());
      ctx.fillStyle = 'rgba(96, 76, 52, .26)';
      ctx.beginPath();
      ctx.ellipse(x, y, 2.2, 1.4, rand() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    if (kind === 't' && rand() > 0.55) {
      ctx.strokeStyle = 'rgba(122, 150, 78, .55)';
      ctx.lineWidth = 1.3;
      for (let i = 0; i < 5; i++) {
        const [x, y] = uv(cx, cy, rand(), rand());
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (rand() - 0.5) * 3, y - 2.6 - rand() * 2.4);
        ctx.stroke();
      }
    }
    if (rand() > 0.86) {
      ctx.fillStyle = 'rgba(160, 130, 92, .35)';
      const [x, y] = uv(cx, cy, 0.2 + rand() * 0.6, 0.2 + rand() * 0.6);
      ctx.beginPath();
      ctx.ellipse(x, y, 5, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // حافة خفيفة جدًا على الحدود بس
  if (exposed.frontLeft || exposed.frontRight) {
    ctx.strokeStyle = 'rgba(70, 48, 26, .12)';
    ctx.lineWidth = 1;
    poly(ctx, diamond(cx, cy));
    ctx.stroke();
  }
}

/* ------------------------------------------------------------- الصندوق --- */

/* ----------------------------------------------------------------- بيوت --- */

function isoBox(ctx, cx, cy, hw, height, pal, opts = {}) {
  const hh = hw / 2;
  const top = cy - height;
  const wallA = opts.wallA || pal.wall[0];
  const wallB = opts.wallB || pal.wall[1];

  const gl = ctx.createLinearGradient(cx - hw, top, cx, cy);
  gl.addColorStop(0, wallA);
  gl.addColorStop(1, shade(wallA, -34));
  poly(ctx, [[cx - hw, top], [cx, top + hh], [cx, cy + hh], [cx - hw, cy]], gl);

  const gr = ctx.createLinearGradient(cx, top, cx + hw, cy);
  gr.addColorStop(0, shade(wallB, -16));
  gr.addColorStop(1, shade(wallB, -46));
  poly(ctx, [[cx, top + hh], [cx + hw, top], [cx + hw, cy], [cx, cy + hh]], gr);

  const gt = ctx.createLinearGradient(cx, top - hh, cx, top + hh);
  gt.addColorStop(0, shade(pal.roof, 32));
  gt.addColorStop(1, shade(pal.roof, 6));
  poly(ctx, [[cx, top - hh], [cx + hw, top], [cx, top + hh], [cx - hw, top]], gt);

  return { top, hh, hw, height };
}

function walls(ctx, cx, cy, hw, height, pal, colors) {
  const hh = hw / 2;
  const top = cy - height;
  const wallA = colors.wallA;
  const wallB = colors.wallB;

  const gl = ctx.createLinearGradient(cx - hw, top, cx, cy);
  gl.addColorStop(0, wallA);
  gl.addColorStop(1, shade(wallA, -40));
  poly(ctx, [[cx - hw, top], [cx, top + hh], [cx, cy + hh], [cx - hw, cy]], gl);

  const gr = ctx.createLinearGradient(cx, top, cx + hw, cy);
  gr.addColorStop(0, shade(wallB, -22));
  gr.addColorStop(1, shade(wallB, -56));
  poly(ctx, [[cx, top + hh], [cx + hw, top], [cx + hw, cy], [cx, cy + hh]], gr);

  // ظل الطنف: شريط غامق تحت حرف السطح — بيثبّت البيت على الأرض
  ctx.strokeStyle = 'rgba(62, 40, 20, .24)';
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.moveTo(cx - hw, top);
  ctx.lineTo(cx, top + hh);
  ctx.lineTo(cx + hw, top);
  ctx.stroke();

  // خط حبر على حواف الحيطة، وحرف رأسي واضح في النص — ده اللي بيخلّي
  // البيت يبان مبني مش بقعة لون.
  const leftWall = [[cx - hw, top], [cx, top + hh], [cx, cy + hh], [cx - hw, cy]];
  const rightWall = [[cx, top + hh], [cx + hw, top], [cx + hw, cy], [cx, cy + hh]];

  // تعتيق عند قاع الحيطة: الغبار بيراكم على الأرضية فبيغمّقها
  const dustL = ctx.createLinearGradient(0, top, 0, cy + hh);
  dustL.addColorStop(0.4, 'rgba(122, 86, 48, 0)');
  dustL.addColorStop(1, 'rgba(122, 86, 48, .15)');
  ctx.fillStyle = dustL;
  poly(ctx, leftWall);
  const dustR = ctx.createLinearGradient(0, top, 0, cy + hh);
  dustR.addColorStop(0.4, 'rgba(96, 64, 34, 0)');
  dustR.addColorStop(1, 'rgba(96, 64, 34, .18)');
  ctx.fillStyle = dustR;
  poly(ctx, rightWall);

  ctx.strokeStyle = 'rgba(58, 38, 20, .42)';
  ctx.lineWidth = 1.25;
  poly(ctx, leftWall);
  ctx.stroke();
  poly(ctx, rightWall);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(44, 28, 14, .5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx, top + hh);
  ctx.lineTo(cx, cy + hh);
  ctx.stroke();

  // لمسات فرشاة: الحيطة اللي في النور فيها خطوط فاتحة، والتانية أغمق
  const rr = seeded(Math.round((cx + 500) * 37 + (cy + 500) * 91));
  ctx.save();
  poly(ctx, leftWall);
  ctx.clip();
  ctx.strokeStyle = 'rgba(255, 248, 228, .18)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    const yy = top + hh * 0.6 + rr() * height;
    ctx.beginPath();
    ctx.moveTo(cx - hw + rr() * 5, yy);
    ctx.lineTo(cx - hw * 0.3 + rr() * 7, yy + 1.6);
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  poly(ctx, rightWall);
  ctx.clip();
  // بقع طين وشق رفيع: الحيطة مبانية بإيد مش مرسومة بمسطرة
  for (let i = 0; i < 2; i++) {
    const py = top + hh * 0.5 + rr() * height * 0.8;
    const pw = 2.5 + rr() * 4;
    ctx.fillStyle = rr() > 0.5 ? 'rgba(96, 66, 36, .12)' : 'rgba(255, 246, 224, .14)';
    ctx.beginPath();
    ctx.moveTo(cx + 1 + rr() * 4, py);
    ctx.lineTo(cx + 1 + rr() * 4 + pw, py - 1.6);
    ctx.lineTo(cx + 1 + rr() * 4 + pw, py + 1.2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(44, 28, 14, .22)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  const crackY = top + hh * 0.7 + rr() * height * 0.6;
  ctx.moveTo(cx + 2 + rr() * 3, crackY);
  ctx.lineTo(cx + 3 + rr() * 3, crackY + 2.5);
  ctx.lineTo(cx + 2 + rr() * 4, crackY + 4.5);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(52, 34, 20, .13)';
  for (let i = 0; i < 6; i++) {
    const yy = top + hh * 0.6 + rr() * height;
    ctx.beginPath();
    ctx.moveTo(cx + 2 + rr() * 6, yy);
    ctx.lineTo(cx + hw - 2, yy + 1.6);
    ctx.stroke();
  }
  ctx.restore();

  return { top, hh };
}

function roofPlate(ctx, cx, cy, hw, pal, rim = true) {
  // سطح مايل بحرف في النص وطنف طالع عن الحيطة: البيت بيبان بيت بسقف
  // مش صندوق بسطح مبطّط.
  const hh = hw / 2;
  const ov = Math.max(1.8, hw * 0.14);
  const ew = hw + ov;
  const eh = hh + ov * 0.5;
  const rise = hw * 0.5;
  const T = [cx, cy - eh];
  const R = [cx + ew, cy];
  const B = [cx, cy + eh];
  const L = [cx - ew, cy];
  const A = [cx, cy - eh * 0.38 - rise];
  const B2 = [cx, cy + eh * 0.38 - rise];

  // الوش اللي ناحية الشمس
  const gl = ctx.createLinearGradient(A[0], A[1], cx - ew * 0.3, cy + eh);
  gl.addColorStop(0, shade(pal.roof, 46));
  gl.addColorStop(0.55, shade(pal.roof, 22));
  gl.addColorStop(1, shade(pal.roof, -4));
  poly(ctx, [A, T, L, B, B2], gl);

  // الوش التاني في الضلّ
  const gr = ctx.createLinearGradient(B2[0], B2[1], cx + ew * 0.7, cy + eh * 0.6);
  gr.addColorStop(0, shade(pal.roof, -14));
  gr.addColorStop(1, shade(pal.roof, -54));
  poly(ctx, [A, T, R, B, B2], gr);

  // قرميد: خطوط موازية للطنف على كل وش
  const rr = seeded(Math.round((cx + 400) * 53 + (cy + 400) * 29));
  ctx.save();
  poly(ctx, [A, T, L, B, B2]);
  ctx.clip();
  for (let i = 1; i <= 3; i++) {
    const k = i / 4;
    const p1 = [A[0] + (T[0] - A[0]) * k, A[1] + (T[1] - A[1]) * k];
    const p2 = [A[0] + (L[0] - A[0]) * k * 1.1, A[1] + (L[1] - A[1]) * k * 1.1];
    const p3 = [B2[0] + (B[0] - B2[0]) * k, B2[1] + (B[1] - B2[1]) * k];
    ctx.strokeStyle = `rgba(96, 58, 30, ${0.12 + rr() * 0.06})`;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(p1[0], p1[1]);
    ctx.lineTo(p3[0], p3[1]);
    ctx.stroke();
    void p2;
  }
  ctx.restore();

  // حرف السطح: خط غامق، ورفيع نور فوقه
  ctx.strokeStyle = 'rgba(52, 32, 16, .55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(A[0], A[1]);
  ctx.lineTo(B2[0], B2[1]);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 248, 226, .45)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(A[0] - 0.8, A[1] + 0.6);
  ctx.lineTo(B2[0] - 0.8, B2[1] + 0.6);
  ctx.stroke();

  if (rim) {
    // حرف الطنف
    ctx.strokeStyle = 'rgba(46, 28, 14, .55)';
    ctx.lineWidth = 1.6;
    poly(ctx, [T, R, B, L]);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 250, 232, .42)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(L[0], L[1]);
    ctx.lineTo(T[0], T[1]);
    ctx.stroke();
    // ضلّ الطنف على الحيطة
    ctx.strokeStyle = 'rgba(56, 34, 16, .34)';
    ctx.lineWidth = Math.max(2, hw * 0.16);
    ctx.beginPath();
    ctx.moveTo(L[0] + ov * 0.25, L[1] + 2.4);
    ctx.lineTo(B[0], B[1] - eh * 0.06 + 2.4);
    ctx.lineTo(R[0] - ov * 0.25, R[1] + 2.4);
    ctx.stroke();
  }
}

function windowLeft(ctx, cx, cy, hw, ox, oy, w, h, lit) {
  const x = cx - hw + ox;
  const y = cy + oy;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y - w / 2);
  ctx.lineTo(x + w, y - w / 2 + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fillStyle = lit ? 'rgba(255, 202, 116, .95)' : 'rgba(58, 42, 28, .55)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(44, 28, 14, .62)';
  ctx.lineWidth = 1.15;
  ctx.stroke();
  // ضلفة وشيش: عارضة في النص وشبّاك مقسوم، عشان يبان شباك حقيقي مش مستطيل
  const midX = x + w / 2;
  const midY = y - w / 4 + h / 2;
  ctx.strokeStyle = lit ? 'rgba(150, 96, 40, .5)' : 'rgba(232, 222, 200, .28)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(midX, midY);
  ctx.lineTo(midX, midY + h);
  ctx.moveTo(x, y + h * 0.52);
  ctx.lineTo(x + w, y - w / 2 + h * 0.52);
  ctx.stroke();
  // حرف الشباك تحت: خط رفيع بيثبّت الشباك في الحيطة
  ctx.strokeStyle = 'rgba(44, 28, 14, .45)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(x - 0.8, y + h + 0.6);
  ctx.lineTo(x + w + 0.8, y - w / 2 + h + 0.6);
  ctx.stroke();
  // ضلفتين خشب مفتوحتين على الحيطة، واحدة على كل جنب
  const sw = 2.1;
  for (const side of [-1, 1]) {
    const bx = side < 0 ? x - sw - 0.6 : x + w + 0.6;
    const by = side < 0 ? y + (sw + 0.6) / 2 : y - w / 2 - 0.6 / 2;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + sw, by - sw / 2);
    ctx.lineTo(bx + sw, by - sw / 2 - h);
    ctx.lineTo(bx, by - h);
    ctx.closePath();
    ctx.fillStyle = lit ? 'rgba(190, 140, 86, .9)' : 'rgba(122, 82, 46, .92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(40, 24, 12, .6)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
    // عارضتين صغيرتين على الضلفة
    ctx.strokeStyle = 'rgba(40, 24, 12, .35)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(bx + 0.4, by - h * 0.3);
    ctx.lineTo(bx + sw - 0.4, by - sw / 2 - h * 0.3);
    ctx.moveTo(bx + 0.4, by - h * 0.72);
    ctx.lineTo(bx + sw - 0.4, by - sw / 2 - h * 0.72);
    ctx.stroke();
  }
}

function doorRight(ctx, cx, cy, hw, ox, oy, w, h, lit) {
  const x = cx + ox;
  const y = cy + oy;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y - w / 2);
  ctx.lineTo(x + w, y - w / 2 - h);
  ctx.lineTo(x, y - h);
  ctx.closePath();
  // باب خشب دافي، مش أزرق بلاستيك
  ctx.fillStyle = lit ? 'rgba(255, 196, 112, .94)' : '#7b4f2d';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 20, 10, .72)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  // عتب فوق الباب ودرجة تحته، والباب نفسه مقسوم نصين
  ctx.strokeStyle = 'rgba(30, 22, 14, .5)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(x - 1.2, y - h - 0.4);
  ctx.lineTo(x + w + 1.2, y - w / 2 - h - 0.4);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(30, 16, 8, .4)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.5, y - h * 0.5);
  ctx.lineTo(x + w * 0.5 + w, y - w / 2 - h * 0.5);
  ctx.stroke();
  // درجة حجر بارزة تحت الباب: وش قدامي ووش فوقي
  ctx.beginPath();
  ctx.moveTo(x - 1.6, y + 0.8);
  ctx.lineTo(x + w + 1.4, y - w / 2 + 0.8);
  ctx.lineTo(x + w + 1.4, y - w / 2 + 2.6);
  ctx.lineTo(x - 1.6, y + 2.6);
  ctx.closePath();
  ctx.fillStyle = lit ? 'rgba(226, 208, 176, .95)' : 'rgba(186, 170, 142, .95)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(46, 30, 16, .45)';
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 1.6, y + 2.6);
  ctx.lineTo(x + w + 1.4, y - w / 2 + 2.6);
  ctx.lineTo(x + w + 1.4, y - w / 2 + 3.6);
  ctx.lineTo(x - 1.6, y + 3.6);
  ctx.closePath();
  ctx.fillStyle = lit ? 'rgba(196, 176, 142, .95)' : 'rgba(154, 138, 112, .95)';
  ctx.fill();
  // حلق الباب: قايمين خشب على الجنبين
  ctx.strokeStyle = 'rgba(88, 56, 28, .85)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - 0.7, y + 1.4);
  ctx.lineTo(x - 0.7, y - h + 1.4);
  ctx.moveTo(x + w + 0.7, y - w / 2 + 1.4);
  ctx.lineTo(x + w + 0.7, y - w / 2 - h + 1.4);
  ctx.stroke();
}

/** مظلة قماش: خطوط هادية، حرف متسنّن، وظل على الحيطة — مش شريط لازق. */
function awningCloth(ctx, x0, y0, segW, segs, rise, height, colA, colB) {
  for (let i = 0; i < segs; i++) {
    const xa = x0 + i * segW;
    const xb = xa + segW;
    const ya = y0 - i * rise;
    const yb = y0 - (i + 1) * rise;
    ctx.fillStyle = i % 2 ? colA : colB;
    ctx.beginPath();
    ctx.moveTo(xa, ya);
    ctx.lineTo(xb, yb);
    ctx.lineTo(xb, yb + height);
    ctx.quadraticCurveTo((xa + xb) / 2, yb + height + 1.7, xa, ya + height);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(74, 46, 26, .3)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(60, 38, 20, .22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x0, y0 + height + 1.4);
  ctx.lineTo(x0 + segs * segW, y0 - segs * rise + height + 1.4);
  ctx.stroke();
}

function drawHouse(ctx, cx, cy, pal, rand, kind) {
  const lit = pal.night || pal.lamp > 0.3;
  const tall = rand() > 0.62;
  const hw = 17;
  const lower = 22 + rand() * 9;
  const upper = 10 + rand() * 3.5;
  const whitewash = rand() > 0.6;
  const colors = {
    wallA: whitewash ? shade(pal.wall[0], 28) : pal.wall[0],
    wallB: whitewash ? shade(pal.wall[1], 22) : pal.wall[1],
  };

  // ساحة البيت: غسلة فاتحة بتخفّ على الأطراف، عشان الساحة تبان حوالين
  // البيت مش بلاطة مربعة لازقة تحتيه.
  const cg = ctx.createRadialGradient(cx, cy + 2, 2, cx, cy + 2, hw + 11);
  cg.addColorStop(0, 'rgba(255, 246, 224, .30)');
  cg.addColorStop(0.62, 'rgba(255, 246, 224, .16)');
  cg.addColorStop(1, 'rgba(255, 246, 224, 0)');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 2, hw + 11, (hw + 11) / 2.1, 0, 0, Math.PI * 2);
  ctx.fill();

  // ظل التلامس: البيت قاعد على الأرض مش لازق فيها. الهالة الفاتحة اللي
  // كانت هنا هي اللي كانت بتخلّيه يبان ملزوق sticker.
  ctx.fillStyle = 'rgba(58, 38, 20, .09)';
  ctx.beginPath();
  ctx.ellipse(cx + 2, cy + 4, hw + 6, (hw + 6) / 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(48, 30, 14, .13)';
  ctx.beginPath();
  ctx.ellipse(cx + 1, cy + 2, hw - 2, (hw - 2) / 2.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // الدور الأرضي
  const lowerBox = walls(ctx, cx, cy, hw, lower, pal, colors);

  // الدور التاني (أضيق شوية، جوّه نفس الحيطة)
  let topY = lowerBox.top;
  let topHw = hw;
  let topCx = cx;
  if (tall) {
    topHw = hw - 4;
    topCx = cx - 1;
    const upperBox = walls(ctx, topCx, lowerBox.top + 1, topHw, upper, pal, {
      wallA: shade(colors.wallA, 4),
      wallB: shade(colors.wallB, -4),
    });
    topY = upperBox.top;
    // حافة بين الدورين
    ctx.strokeStyle = 'rgba(120, 92, 60, .35)';
    ctx.lineWidth = 1.4;
    poly(ctx, [[topCx - topHw, lowerBox.top], [topCx, lowerBox.top + topHw / 2], [topCx + topHw, lowerBox.top], [topCx, lowerBox.top - topHw / 2]]);
    ctx.stroke();
  }

  // خشبة (بلكونة) خشب على وش الدور التاني في بعض البيوت — بتدي واجهة
  // مصرية حقيقية بدل ما كل البيوت تطلع علب.
  if (tall) {
    const bs = seeded(Math.round((cx + 700) * 61 + (cy + 700) * 43));
    if (bs() > 0.5) {
      const night = !!pal.night;
      const wood = night ? '#4a3423' : '#8a5c31';
      const woodLit = night ? '#5c4229' : '#a8763f';
      const woodTop = night ? '#6b4d2e' : '#c08c4a';
      const bh = 9 + bs() * 3;
      const u0 = 0.14;
      const u1 = 0.86;
      const P = (u, v) => [topCx + u * topHw, topY + topHw / 2 - (u * topHw) / 2 + v];
      const [ax, ay] = P(u0, bh);
      const [bx2, by2] = P(u1, bh);
      const th = 2.6;
      // ظل الخشبة على الحيطة تحتها
      ctx.fillStyle = 'rgba(40, 24, 12, .18)';
      const [s0x, s0y] = P(u0, bh + th);
      const [s1x, s1y] = P(u1, bh + th);
      poly(ctx, [[s0x, s0y], [s1x, s1y], [s1x, s1y + 5], [s0x, s0y + 5]]);
      // بلاطة الخشب
      ctx.fillStyle = woodTop;
      poly(ctx, [[ax, ay], [bx2, by2], [bx2, by2 + th], [ax, ay + th]]);
      // ضلع البلاطة اللي ناحية الشمس
      ctx.fillStyle = woodLit;
      poly(ctx, [[ax, ay], [bx2, by2], [bx2, by2 - 1.4], [ax, ay - 1.4]]);
      // حيطة الخشبة: خشب مسدود تحت الدرابزين
      ctx.fillStyle = wood;
      poly(ctx, [[ax, ay], [bx2, by2], [bx2, by2 - 5], [ax, ay - 5]]);
      // الدرابزين: قوائم خشب
      ctx.strokeStyle = woodTop;
      ctx.lineWidth = 1.1;
      const posts = 5;
      for (let i = 0; i <= posts; i++) {
        const u = u0 + (u1 - u0) * (i / posts);
        const [px2, py2] = P(u, bh);
        ctx.beginPath();
        ctx.moveTo(px2, py2 - 1);
        ctx.lineTo(px2, py2 - 8.5);
        ctx.stroke();
      }
      // عارضة فوق القوائم
      ctx.strokeStyle = woodLit;
      ctx.lineWidth = 1.5;
      const [cx0, cy0] = P(u0, bh - 8.5);
      const [cx1, cy1] = P(u1, bh - 8.5);
      ctx.beginPath();
      ctx.moveTo(cx0, cy0);
      ctx.lineTo(cx1, cy1);
      ctx.stroke();
      // حبل غسيل صغير أو حصيرة معلقة تحت الدرابزين في بعضها
      if (bs() > 0.6) {
        const [mx, my] = P(u0 + (u1 - u0) * 0.32, bh - 3.2);
        const [nx, ny] = P(u0 + (u1 - u0) * 0.68, bh - 3.2);
        ctx.fillStyle = night ? 'rgba(150, 96, 62, .8)' : 'rgba(186, 108, 74, .9)';
        poly(ctx, [[mx, my], [nx, ny], [nx, ny + 3.4], [mx, my + 3.4]]);
      }
    }
  }

  // السطح
  roofPlate(ctx, topCx, topY, topHw - 1.2, pal);

  // حاجات على السطح بتفرّق البيوت عن بعضها: أوضة صغيرة أو سور قصير.
  const rs = seeded(Math.round((cx + 300) * 71 + (cy + 300) * 13));
  const roofKind = rs();
  if (roofKind > 0.72) {
    const rx = topCx - 3;
    const ry = topY - 3;
    isoBox(ctx, rx, ry, 5.4, 6.4, pal, { wallA: shade(colors.wallA, -6), wallB: shade(colors.wallB, -4) });
    ctx.strokeStyle = 'rgba(52, 34, 18, .45)';
    ctx.lineWidth = 1;
    poly(ctx, [[rx, ry - 3.6], [rx + 5.4, ry], [rx, ry + 3.6], [rx - 5.4, ry]]);
    ctx.stroke();
  } else if (roofKind > 0.44) {
    // سور قصير على حرف السطح البعيد
    const hh2 = (topHw - 1.2) / 2;
    const w = 2.6;
    ctx.fillStyle = shade(colors.wallA, 6);
    poly(ctx, [
      [topCx - topHw + 1.2, topY - w],
      [topCx, topY - hh2 - w],
      [topCx, topY - hh2],
      [topCx - topHw + 1.2, topY],
    ]);
    ctx.fillStyle = shade(colors.wallB, -6);
    poly(ctx, [
      [topCx, topY - hh2 - w],
      [topCx + topHw - 1.2, topY - w],
      [topCx + topHw - 1.2, topY],
      [topCx, topY - hh2],
    ]);
    ctx.strokeStyle = 'rgba(56, 36, 20, .4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(topCx - topHw + 1.2, topY - w);
    ctx.lineTo(topCx, topY - hh2 - w);
    ctx.lineTo(topCx + topHw - 1.2, topY - w);
    ctx.stroke();
  }

  // قلال وسلم وهدوم على السطح
  ctx.fillStyle = '#c98a4e';
  ctx.beginPath();
  ctx.ellipse(topCx - 5, topY - 1, 2.8, 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b8703f';
  ctx.beginPath();
  ctx.ellipse(topCx - 1, topY - 3, 2.2, 1.6, 0, 0, Math.PI * 2);
  ctx.fill();

  if (rand() > 0.55) {
    // حبل غسيل على السطح والهدوم ممدودة عليه — مش طايرة جنب الحيطة
    const cloths = ['#efe8d8', '#bd7358', '#7d95a3'];
    // الحبل ماشي مع حرف السطح، والهدوم ممدودة في مستوى السطح
    const ropeA = { x: topCx - 8, y: topY - 1.2 };
    const ropeB = { x: topCx + 6.4, y: topY - 8.4 };
    ctx.strokeStyle = 'rgba(86, 66, 46, .45)';
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(ropeA.x, ropeA.y);
    ctx.lineTo(ropeB.x, ropeB.y);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const t0 = 0.16 + i * 0.27;
      const px0 = ropeA.x + (ropeB.x - ropeA.x) * t0;
      const py0 = ropeA.y + (ropeB.y - ropeA.y) * t0;
      // مستطيل ممدود على سطح السطح: حرفه بيتبع اتجاه البلاطة
      const along = { x: 1, y: 0.5 };     // ناحية الشمال
      const out = { x: 1, y: -0.5 };      // ناحية البحر
      const wA = 2.7;
      const wO = 1.7;
      ctx.beginPath();
      ctx.moveTo(px0, py0);
      ctx.lineTo(px0 + along.x * wA, py0 + along.y * wA);
      ctx.lineTo(px0 + along.x * wA + out.x * wO, py0 + along.y * wA + out.y * wO);
      ctx.lineTo(px0 + out.x * wO, py0 + out.y * wO);
      ctx.closePath();
      ctx.fillStyle = cloths[i];
      ctx.fill();
      ctx.strokeStyle = 'rgba(52, 34, 18, .22)';
      ctx.lineWidth = 0.45;
      ctx.stroke();
    }
  }

  // الباب والشبابيك على الدور الأرضي
  doorRight(ctx, cx, cy, hw, 4, 1, 5, 10, lit);
  windowLeft(ctx, cx, cy, hw, 6, -6, 3.6, 4.6, lit);

  // دواوير الباب والحيطة: بعض البيوت بتحيط بابها بلون (أزرق مائل للأخضر
  // أو نيلي أو أبيض جير) — ده اللي بيكسر بحر البيج في القرية.
  {
    const ds = seeded(Math.round((cx + 900) * 47 + (cy + 900) * 83));
    const pick = ds();
    if (pick > 0.42) {
      const accent = pal.night
        ? (pick > 0.78 ? '#5d7f7c' : pick > 0.6 ? '#4a5a75' : '#8f8a7a')
        : (pick > 0.78 ? '#4f8a86' : pick > 0.6 ? '#4a5f86' : '#efe6d2');
      const dx0 = cx + 4;
      const dy0 = cy + 1;
      const dw = 5;
      const dh = 10;
      const P = (u, v) => [dx0 + u * dw, dy0 - (u * dw) / 2 - v];
      const band = 1.15;
      const q = [P(0, 0), P(1, 0), P(1, -dh), P(0, -dh)];
      ctx.strokeStyle = accent;
      ctx.lineWidth = band * 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(q[0][0], q[0][1] + band);
      ctx.lineTo(q[0][0], q[0][1] - dh - band);
      ctx.lineTo(q[1][0], q[1][1] - dh - band);
      ctx.lineTo(q[1][0], q[1][1] + band);
      ctx.stroke();
      // عتب ملوّن فوق الباب
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(q[0][0] - 0.6, q[0][1] - dh - band);
      ctx.lineTo(q[1][0] + 0.6, q[1][1] - dh - band);
      ctx.stroke();
    }
  }

  if (kind === 'shop') {
    // مظلة فوق الباب
    awningCloth(ctx, cx + 3, cy - 11, 3.2, 4, 1.6, 5.5, '#f4ead6', '#c07a5c');
    isoBox(ctx, cx + 13, cy + 4, 5, 7, pal, { wallA: '#cb9d60', wallB: '#b0854c' });
    isoBox(ctx, cx + 19, cy + 1, 4, 5.5, pal, { wallA: '#d6a869', wallB: '#b78c53' });
    return { lamps: lit ? [{ x: cx + 8, y: lowerBox.top + 10, r: 15 }] : [] };
  }

  if (kind === 'mosque') {
    const domeY = topY - topHw / 2;
    const dg = ctx.createRadialGradient(cx - 5, domeY - 12, 2, cx, domeY - 4, 20);
    dg.addColorStop(0, '#f8efdc');
    dg.addColorStop(1, '#cdb894');
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.ellipse(cx, domeY + 4, 15, 14, 0, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(58, 40, 22, .48)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#a08a66';
    ctx.beginPath();
    ctx.arc(cx, domeY - 12, 1.9, 0, Math.PI * 2);
    ctx.fill();

    const mx = cx - 19;
    const my = cy + 4;
    const mb = isoBox(ctx, mx, my, 5, 62, pal, { wallA: '#f6ecd6', wallB: '#ded0b2' });
    ctx.fillStyle = shade(pal.roof, 14);
    ctx.beginPath();
    ctx.ellipse(mx, mb.top + 12, 8.5, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2e6cc';
    ctx.beginPath();
    ctx.moveTo(mx - 4, mb.top + 4);
    ctx.lineTo(mx, mb.top - 9);
    ctx.lineTo(mx + 4, mb.top + 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ded0ac';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(mx, mb.top - 12, 3.2, Math.PI * 0.12, Math.PI * 0.92);
    ctx.stroke();
    return { lamps: [{ x: mx, y: mb.top - 4, r: 20 }] };
  }

  if (kind === 'mill') {
    const tb = isoBox(ctx, cx - 3, cy - 3, 9, 44, pal, { wallA: '#f6e9cf', wallB: '#dccbaa' });
    ctx.fillStyle = 'rgba(70, 52, 32, .5)';
    ctx.beginPath();
    ctx.ellipse(cx - 3, tb.top + 22, 2.6, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    return { sails: { x: cx - 3, y: tb.top - 8, r: 18 } };
  }

  if (kind === 'dock') {
    ctx.strokeStyle = '#a8763f';
    ctx.lineWidth = 3.2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + 14, cy + 3 + i * 2.6);
      ctx.lineTo(cx + 32, cy + 12 + i * 2.6);
      ctx.stroke();
    }
    ctx.strokeStyle = '#8a5c31';
    ctx.lineWidth = 2.4;
    for (const dx of [18, 27]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx, cy + 8 + (dx - 14) * 0.5);
      ctx.lineTo(cx + dx, cy + 18 + (dx - 14) * 0.5);
      ctx.stroke();
    }
    return { boats: { x: cx + 40, y: cy + 20 } };
  }

  if (kind === 'market') {
    // مظلة مخططة وسناديق خضار
    awningCloth(ctx, cx + 1, cy - 13, 4.4, 5, 2.1, 6.5, '#f4ead6', '#a8523c');
    for (const [bx, by, col] of [[cx + 9, cy + 3, '#c9762f'], [cx + 16, cy + 6, '#a85a2a']]) {
      isoBox(ctx, bx, by, 4.5, 5, pal, { wallA: '#d8b070', wallB: '#b98d52' });
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(bx, by - 6, 3.2, 1.7, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    return { lamps: lit ? [{ x: cx + 6, y: cy - 8, r: 16 }] : [] };
  }

  if (kind === 'oven') {
    const ox = cx + 16;
    const oy = cy + 6;
    const g2 = ctx.createRadialGradient(ox - 3, oy - 9, 1, ox, oy - 4, 12);
    g2.addColorStop(0, '#dcac7a');
    g2.addColorStop(1, '#a87246');
    ctx.fillStyle = g2;
    ctx.beginPath();
    ctx.ellipse(ox, oy - 2, 9, 8.5, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(ox - 9, oy - 2, 18, 4.5);
    ctx.fillStyle = 'rgba(44, 24, 12, .78)';
    ctx.beginPath();
    ctx.ellipse(ox + 1, oy + 1, 3.2, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    return { chimneys: [{ x: ox, y: oy - 13 }], lamps: [] };
  }

  if (kind === 'saqiya') {
    const wx = cx + 19;
    const wy = cy + 9;
    ctx.strokeStyle = '#8a6034';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(wx - 8, wy + 6);
    ctx.lineTo(wx, wy - 13);
    ctx.lineTo(wx + 8, wy + 6);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(120, 90, 56, .5)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(wx - 8, wy + 6);
    ctx.lineTo(wx + 8, wy + 6);
    ctx.stroke();
    return { wheels: [{ x: wx, y: wy - 4, r: 10 }], lamps: [] };
  }

  if (kind === 'tower') {
    const tb = isoBox(ctx, cx - 2, cy - 2, 9, 50, pal, { wallA: '#e8cba4', wallB: '#c9a478' });
    ctx.fillStyle = 'rgba(58, 38, 22, .55)';
    for (let r = 0; r < 3; r++) {
      for (let c2 = 0; c2 < 2; c2++) {
        ctx.beginPath();
        ctx.arc(cx - 6 + c2 * 5 + r * 1.6, tb.top + 8 + r * 7, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = shade(pal.roof, -6);
    ctx.beginPath();
    ctx.moveTo(cx - 11, tb.top + 2);
    ctx.lineTo(cx - 2, tb.top - 12);
    ctx.lineTo(cx + 7, tb.top + 2);
    ctx.closePath();
    ctx.fill();
    return { lamps: [] };
  }

  if (kind === 'tent') {
    const ty = cy + 2;
    ctx.fillStyle = 'rgba(74, 55, 36, .92)';
    ctx.beginPath();
    ctx.moveTo(cx - 18, ty + 4);
    ctx.quadraticCurveTo(cx - 10, ty - 16, cx, ty - 15);
    ctx.quadraticCurveTo(cx + 11, ty - 15, cx + 18, ty + 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 232, 214, .3)';
    ctx.lineWidth = 1.1;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + i * 6, ty + 3);
      ctx.lineTo(cx + i * 3, ty - 12);
      ctx.stroke();
    }
    ctx.strokeStyle = '#6d4a2c';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx, ty - 14);
    ctx.lineTo(cx, ty - 20);
    ctx.stroke();
    return { lamps: lit ? [{ x: cx, y: ty - 6, r: 12 }] : [] };
  }

  // حاجات في ساحة البيت: مصطبة، أو قلال مية جنب الباب، أو حزمة خوص مسندة
  // على الحيطة. البيت من غير ساحة بيفضل علبة واقفة على الأرض.
  const ys = seeded(Math.round((cx + 400) * 37 + (cy + 400) * 91));
  const yk = ys();
  const ground = (gx, gy, rx, ry) => {
    ctx.fillStyle = 'rgba(58, 38, 20, .17)';
    ctx.beginPath();
    ctx.ellipse(gx + 1, gy + 0.5, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  if (yk < 0.36) {
    // مصطبة طين قدام البيت، وعليها سجادة صغيرة
    const bx = cx - 10;
    const by = cy + 9;
    ground(bx, by + 1, 8.5, 3.4);
    const bb = isoBox(ctx, bx, by, 7.2, 4.2, pal, { wallA: shade(pal.soil[0], 22), wallB: shade(pal.soil[0], 6) });
    ctx.fillStyle = 'rgba(150, 88, 58, .62)';
    poly(ctx, [[bx - 5.6, by - 4.2], [bx, by - 1.1], [bx + 5.6, by - 4.2], [bx, by - 7.3]]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 214, 178, .5)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(bx - 2.4, by - 3.4);
    ctx.lineTo(bx + 2.4, by - 5.8);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(60, 38, 20, .28)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(bx - 7.2, by + 4.2);
    ctx.lineTo(bx, by + 7.8);
    ctx.lineTo(bx + 7.2, by + 4.2);
    ctx.stroke();
  } else if (yk < 0.68) {
    // قلال المية: فخار بلون الطين، واحدة كبيرة وواحدة صغيرة جانبها
    for (const [jx, jy, r] of [[cx + 13, cy + 10, 4.1], [cx + 18.4, cy + 12.6, 3]]) {
      ground(jx, jy + 0.4, r * 1.25, r * 0.5);
      ctx.fillStyle = '#b26a37';
      ctx.beginPath();
      ctx.ellipse(jx, jy - r * 0.95, r, r * 1.08, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 234, 204, .45)';
      ctx.beginPath();
      ctx.ellipse(jx - r * 0.34, jy - r * 1.3, r * 0.3, r * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7a4523';
      ctx.beginPath();
      ctx.ellipse(jx, jy - r * 1.9, r * 0.4, r * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(96, 54, 26, .35)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.ellipse(jx, jy - r * 0.35, r * 0.92, r * 0.4, 0, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }
  } else if (yk < 0.88) {
    // حزمة خوص مسندة على الحيطة الشمال، مربوطة بحبلين
    const hx = cx - 15;
    const hy = cy + 4;
    ground(hx + 3, hy + 7, 5.4, 2);
    ctx.strokeStyle = '#a8894a';
    ctx.lineWidth = 1.9;
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(hx + i * 1.5, hy + 7);
      ctx.lineTo(hx + 6 + i * 1.5, hy + 0.4 - i * 0.35);
      ctx.stroke();
    }
    ctx.strokeStyle = '#6f5228';
    ctx.lineWidth = 1.1;
    for (const t of [0.3, 0.68]) {
      ctx.beginPath();
      ctx.moveTo(hx + 1 + t * 5.6, hy + 6.4 - t * 6);
      ctx.lineTo(hx + 8 + t * 5.6, hy + 6.6 - t * 6);
      ctx.stroke();
    }
  }

  return { lamps: lit ? [{ x: cx - 5, y: lowerBox.top + 8, r: 14 }] : [] };
}

export function drawBridge(ctx, cx, cy, pal, rand) {
  const top = cy + 2;
  const h = 7;
  // بلاطة الكوبري
  const g = ctx.createLinearGradient(cx, top - TH / 2 - h, cx, top + TH / 2);
  g.addColorStop(0, '#e6cfa9');
  g.addColorStop(1, '#bfa079');
  poly(ctx, diamond(cx, top - h), g);
  // قوسين تحت البلاطة
  ctx.fillStyle = 'rgba(28, 46, 54, .55)';
  ctx.beginPath();
  ctx.ellipse(cx - TW / 4, top + 1, TW / 7, TH / 4.6, 0, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + TW / 4, top + 1, TW / 7, TH / 4.6, 0, Math.PI, 0);
  ctx.fill();
  // درابزين على الحافتين
  ctx.strokeStyle = '#9c7546';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - TW / 2, top - h);
  ctx.lineTo(cx, top - h - TH / 2);
  ctx.lineTo(cx + TW / 2, top - h);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(120, 90, 56, .55)';
  ctx.lineWidth = 1.4;
  for (let i = 1; i < 4; i++) {
    const t = i / 4;
    ctx.beginPath();
    ctx.moveTo(cx - TW / 2 + TW * t, top - h + (i <= 2 ? TH / 2 * t : TH / 2 * (1 - t)));
    ctx.lineTo(cx - TW / 2 + TW * t, top - h + (i <= 2 ? TH / 2 * t : TH / 2 * (1 - t)) + 5);
    ctx.stroke();
  }
}

function drawPalm(ctx, cx, cy, pal, rand, scale = 1) {
  // الجذع بس في الطبقة الثابتة… الخوص بيتحرك كل فريم
  const h = (30 + rand() * 12) * scale;
  const lean = (rand() - 0.5) * 12;
  ctx.strokeStyle = pal.trunk;
  ctx.lineWidth = 4 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.quadraticCurveTo(cx + lean * 0.4, cy - h * 0.55, cx + lean, cy - h);
  ctx.stroke();
  // خط حبر رفيع على جنب الجذع
  ctx.strokeStyle = 'rgba(38, 28, 16, .3)';
  ctx.lineWidth = 1.2 * scale;
  ctx.beginPath();
  ctx.moveTo(cx + 1.6 * scale, cy - 2);
  ctx.quadraticCurveTo(cx + lean * 0.4 + 1.6 * scale, cy - h * 0.55, cx + lean + 1.4 * scale, cy - h);
  ctx.stroke();

  // خوص مش نسخة واحدة مكررة: عدد الخوص، وزاوية انتشاره، وطوله،
  // وانحناء كل خوصة بيتغيروا من نخلة للتانية.
  const n = 5 + Math.floor(rand() * 4);
  const span = Math.PI * (0.84 + rand() * 0.36);
  const start = -Math.PI * 1.02 - (rand() - 0.5) * 0.34;
  const fronds = [];
  for (let i = 0; i < n; i++) {
    const k = n === 1 ? 0.5 : i / (n - 1);
    const a = start + k * span;
    // الخوص اللي برّه أطول، واللي مايل لتحت بيتهدّل أكتر — الاتنين على
    // جنبين النخلة بالتساوي، فمش كل النخل بيتسرّح في ناحية واحدة
    const down = Math.max(0, Math.sin(a));
    fronds.push({
      a,
      len: (13 + rand() * 8) * scale * (0.82 + Math.abs(k - 0.5) * 0.55),
      odd: i % 2,
      bend: (rand() - 0.5) * 6,
      droop: (0.3 + rand() * 0.8) * (0.55 + down * 1.2),
      w: 0.82 + rand() * 0.4,
    });
  }
  // حلقات على الجذع
  ctx.strokeStyle = 'rgba(58, 40, 20, .22)';
  ctx.lineWidth = 1;
  for (let i = 1; i <= 3; i++) {
    const ky = cy - h * (i / 4);
    const kx = cx + lean * (i / 4) * (i / 4);
    ctx.beginPath();
    ctx.moveTo(kx - 2.1 * scale, ky);
    ctx.lineTo(kx + 2.1 * scale, ky);
    ctx.stroke();
  }
  const hasDates = rand() > 0.45;
  const palm = {
    x: cx + lean,
    y: cy - h,
    scale,
    fronds,
    seed: rand() * 9,
    dates: hasDates
      ? [
        { dx: 2, dy: 3 },
        { dx: 3.6 + rand() * 1.4, dy: 4 },
        { dx: 5.2 + rand() * 1.6, dy: 5 + rand() },
      ]
      : [],
  };
  if (typeof moversRef === 'object' && moversRef) moversRef.palms.push(palm);
  return palm;
}

// خوص النخل بيتمايل مع الهوا (بيترسم كل فريم)
export function drawPalmCrown(ctx, palm, pal, t, gust = 0.5) {
  const amp = 0.55 + gust * 1.05;
  const sway = (Math.sin(t * 1.15 + palm.seed) * 2.4 + Math.sin(t * 2.7 + palm.seed * 1.6) * 0.9) * amp;
  const tipX = palm.x;
  const tipY = palm.y;
  for (const f of palm.fronds) {
    const droop = Math.abs(Math.cos(f.a)) * sway * 0.5;
    const ex = tipX + Math.cos(f.a) * f.len + sway * (0.45 + Math.abs(Math.cos(f.a)));
    const ey = tipY + Math.sin(f.a) * f.len * 0.58 + droop + Math.abs(sway) * 0.25 + f.droop * 3.4;
    const qx = (tipX + ex) / 2 + f.bend;
    const qy = (tipY + ey) / 2 - 6 * palm.scale + droop * 0.5 + f.droop * 1.6;
    ctx.lineCap = 'round';
    // حبر تحت الخوصة، وبعدها اللون، عشان الخوصة تبان مرسومة بقلم
    ctx.strokeStyle = 'rgba(30, 42, 24, .38)';
    ctx.lineWidth = 5.2 * palm.scale * f.w;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.quadraticCurveTo(qx, qy, ex, ey);
    ctx.stroke();
    ctx.strokeStyle = f.odd ? pal.frond[0] : pal.frond[1];
    ctx.lineWidth = 3.2 * palm.scale * f.w;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.quadraticCurveTo(qx, qy, ex, ey);
    ctx.stroke();
    if (f.odd === 0) {
      ctx.strokeStyle = 'rgba(238, 255, 214, .3)';
      ctx.lineWidth = 1.1 * palm.scale;
      ctx.beginPath();
      ctx.moveTo(tipX + 1, tipY - 1);
      ctx.quadraticCurveTo(qx + 1, qy - 1, ex, ey);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#b4652f';
  for (const d of palm.dates) {
    ctx.beginPath();
    ctx.arc(tipX + d.dx, tipY + d.dy + sway * 0.2, 1.6 * palm.scale, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** بوص الشط: بيتجمّع وقت الخَبز وبيترسم كل فريم عشان يتمايل مع النسيم. */
function reedBlades(cx, cy, rand) {
  const out = [];
  for (let i = 0; i < 6; i++) {
    const [x, y] = uv(cx, cy, 0.1 + rand() * 0.8, 0.1 + rand() * 0.8);
    out.push({ x, y, h: 8 + rand() * 8, lean: (rand() - 0.5) * 6, seed: rand() * 9 });
  }
  return out;
}

export function drawReedBlade(ctx, reed, pal, t, gust) {
  const amp = (0.5 + gust * 1.3) * (0.6 + reed.seed * 0.06);
  const sway = Math.sin(t * 1.5 + reed.seed) * 2.4 * amp + Math.sin(t * 3.1 + reed.seed * 2) * 0.7 * amp;
  const tipX = reed.x + reed.lean + sway;
  const tipY = reed.y - reed.h;
  ctx.lineCap = 'round';
  ctx.strokeStyle = pal.frond[1];
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(reed.x, reed.y);
  ctx.quadraticCurveTo(reed.x + 2 + sway * 0.5, reed.y - reed.h / 2, tipX, tipY);
  ctx.stroke();
  if (reed.seed > 6.2) {
    ctx.strokeStyle = 'rgba(226, 244, 196, .45)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(reed.x, reed.y);
    ctx.quadraticCurveTo(reed.x + 2 + sway * 0.5, reed.y - reed.h / 2, tipX, tipY);
    ctx.stroke();
  }
}

function drawShrub(ctx, cx, cy, pal, rand) {
  ctx.fillStyle = shade(pal.frond[1], -6);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(cx - 6 + rand() * 12, cy - 2 + rand() * 4, 2.6 + rand() * 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* ------------------------------------------------------------------ ظل --- */

function castShadow(ctx, cx, cy, w, alpha = 0.12) {
  const hh = w / 2;
  ctx.fillStyle = `rgba(40, 26, 12, ${alpha})`;
  ctx.beginPath();
  ctx.moveTo(cx - w, cy);
  ctx.lineTo(cx + w * 0.15, cy + hh * 0.9);
  ctx.lineTo(cx + w * 1.25, cy + hh * 0.45);
  ctx.lineTo(cx + w * 0.2, cy - hh * 0.1);
  ctx.closePath();
  ctx.fill();
}

function shadow(ctx, cx, cy, w, alpha = 0.15) {
  // الظل بيتطوّل ويميل حسب موضع الشمس
  ctx.save();
  ctx.translate(cx + curSun * w * 0.55, cy + 3);
  ctx.rotate(curSun * 0.3);
  ctx.fillStyle = `rgba(40, 28, 16, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(0, 0, w * (1.15 + Math.abs(curSun) * 0.6), w * 0.46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/* ------------------------------------------------------- رسم الخريطة كلها --- */

export function mapBounds(width, height) {
  const minX = -(height - 1) * (TW / 2) - TW / 2 - 30;
  const maxX = (width - 1) * (TW / 2) + TW / 2 + 80;
  const minY = -TOP_MARGIN;
  const maxY = (width + height - 2) * (TH / 2) + TH / 2 + THICK + 26;
  return { minX, minY, w: maxX - minX, h: maxY - minY };
}

/**
 * يرسم الخريطة كلها مرة واحدة في كانفس مخزّن، ويرجّع مواضع الحاجات
 * المتحركة: طواحين، مراكب، مداخن، لمبات.
 */
export function buildStatic(width, height, cells, preset, fluid, scaleCap = 2, fast = false) {
  const pal = PRESETS[preset];
  const fl = typeof fluid === 'string' ? (FLUIDS[fluid] || FLUIDS.river) : (fluid || FLUIDS.river);
  const bounds = mapBounds(width, height);
  const canvas = document.createElement('canvas');
  const scale = Math.min(scaleCap, window.devicePixelRatio || 1);
  canvas.width = Math.ceil(bounds.w * scale);
  canvas.height = Math.ceil(bounds.h * scale);
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  ctx.translate(-bounds.minX, -bounds.minY);

  const movers = { sails: [], boats: [], chimneys: [], lamps: [], wheels: [], palms: [], water: [], reeds: [] };
  moversRef = movers;

  const solid = (x, y) => {
    const row = cells[y];
    if (!row) return false;
    const cell = row[x];
    return Boolean(cell) && cell.base !== '.' && cell.base !== 'w';
  };
  const water = (x, y) => {
    const row = cells[y];
    if (!row) return false;
    const cell = row[x];
    return Boolean(cell) && cell.base === 'w';
  };
  // بلاطة الأرض مبلولة لو جنبها مية على مسافة بلاطة
  const nearWater = (x, y, r = 1) => {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (water(x + dx, y + dy)) return true;
      }
    }
    return false;
  };

  // ظل الأرضية
  const c = tileCenter(width / 2 - 0.5, height / 2 - 0.5);
  ctx.fillStyle = 'rgba(46, 30, 16, .13)';
  ctx.beginPath();
  ctx.ellipse(c.cx, c.cy + THICK + 20, (width + height) * 11.2, (width + height) * 4.7, 0, 0, Math.PI * 2);
  ctx.fill();

  // الفاضي اللي جوّه الجزيرة (متحاصر بالأرض) بيتحسب أرض مش خرم:
  // لو مسحت بيت في النص، البلاطة ترجع تراب مش فتحة على البحر.
  const openAir = [];
  for (let y = 0; y < height; y++) openAir.push(new Array(width).fill(false));
  {
    const stack = [];
    const empty = (x, y) => y >= 0 && y < height && x >= 0 && x < width && cells[y][x] && cells[y][x].base === '.';
    for (let x = 0; x < width; x++) {
      if (empty(x, 0)) stack.push([x, 0]);
      if (empty(x, height - 1)) stack.push([x, height - 1]);
    }
    for (let y = 0; y < height; y++) {
      if (empty(0, y)) stack.push([0, y]);
      if (empty(width - 1, y)) stack.push([width - 1, y]);
    }
    while (stack.length) {
      const [x, y] = stack.pop();
      if (!empty(x, y) || openAir[y][x]) continue;
      openAir[y][x] = true;
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
  }

  for (let s = 0; s <= width + height - 2; s++) {
    for (let x = 0; x < width; x++) {
      const y = s - x;
      if (y < 0 || y >= height) continue;
      const cell = cells[y][x];
      if (!cell) continue;
      const { cx, cy } = tileCenter(x, y);
      if (cell.base === '.') {
        if (openAir[y][x]) continue;
        // خرم جوّه الأرض: بنردّه تراب بنفس شكل الجيران
        const randHole = seeded((x * 73856093) ^ (y * 19349663) ^ 0x51ed270b);
        drawLand(ctx, cx, cy, 's', pal, randHole, {
          frontLeft: !solid(x, y + 1) || water(x, y + 1),
          frontRight: !solid(x + 1, y) || water(x + 1, y),
        }, nearWater(x, y, 2) ? (fl.embers ? 'burnt' : 'wet') : 'dry');
        continue;
      }
      const rand = seeded((x * 73856093) ^ (y * 19349663) ^ 0x9e3779b9);

      if (cell.base === 'r' && cell.kind === 'bridge') {
        drawWater(
          ctx, cx, cy, pal,
          { up: solid(x, y - 1), left: solid(x - 1, y), right: solid(x + 1, y) },
          { frontLeft: false, frontRight: false },
          fl,
        );
        drawBridge(ctx, cx, cy, pal, rand);
        continue;
      }

      if (cell.base === 'w') {
        const shore = !water(x - 1, y) || !water(x + 1, y) || !water(x, y - 1) || !water(x, y + 1);
        if (shore) movers.water.push({ x: cx, y: cy, seed: x * 3.7 + y * 5.3 });
        drawWater(
          ctx, cx, cy, pal,
          { up: solid(x, y - 1), left: solid(x - 1, y), right: solid(x + 1, y) },
          { frontLeft: !cells[y + 1] || !cells[y + 1][x], frontRight: !cells[y][x + 1] },
          fl,
        );
        continue;
      }

      drawLand(ctx, cx, cy, cell.base, pal, rand, {
        frontLeft: !solid(x, y + 1) || water(x, y + 1),
        frontRight: !solid(x + 1, y) || water(x + 1, y),
      }, nearWater(x, y, 2) ? (fl.embers ? 'burnt' : 'wet') : 'dry');

      if (cell.base === 'h') {
        shadow(ctx, cx, cy + 4, 18, 0.30);
        const extra = drawHouse(ctx, cx, cy, pal, rand, cell.kind);
        if (extra?.sails) movers.sails.push(extra.sails);
        if (extra?.boats) movers.boats.push(extra.boats);
        if (extra?.lamps) movers.lamps.push(...extra.lamps);
        if (extra?.wheels) movers.wheels.push(...extra.wheels);
        if (extra?.chimneys) movers.chimneys.push(...extra.chimneys);
        if (cell.kind === 'h' || cell.kind === 'shop' || cell.kind === 'mill') {
          movers.chimneys.push({ x: cx + 7, y: cy - 30, seed: x * 31 + y * 17 });
        }
      } else if (cell.base === 'p') {
        shadow(ctx, cx, cy + 3, 14, 0.24);
        drawPalm(ctx, cx - 5, cy + 2, pal, rand, 1);
        if (cell.kind === 'grove') drawPalm(ctx, cx + 10, cy + 7, pal, seeded(rand() * 1e9), 0.85);
      } else if (cell.kind === 'palms') {
        shadow(ctx, cx, cy + 3, 12, 0.22);
        drawPalm(ctx, cx + 9, cy + 2, pal, rand, 0.85);
      } else if (cell.kind === 'shore') {
        movers.reeds.push(...reedBlades(cx, cy, rand));
      } else if ((cell.base === 't' || cell.base === 's') && rand() > 0.72) {
        shadow(ctx, cx, cy + 2, 8, 0.16);
        drawShrub(ctx, cx, cy, pal, rand);
      }
    }
  }

  // (شيلنا حبل الغسيل بين البيوت: على مقاس البلاطة الصغير كان بيبان
  // زراير زرقة معلّقة على الحيطة مش هدوم. الغسيل بقى على السطوح فوق.)

  // إضاءة الشمس على الجزيرة: الناحية اللي ناحية الشمس دافية، والتانية في ضلّها
  {
    const bx = bounds.minX + bounds.w * 0.26;
    const by = bounds.minY + bounds.h * 0.16;
    const rr = Math.max(bounds.w, bounds.h) * 1.05;
    const lg = ctx.createRadialGradient(bx, by, 0, bx, by, rr);
    lg.addColorStop(0, 'rgba(255, 216, 150, .24)');
    lg.addColorStop(0.5, 'rgba(255, 198, 138, .08)');
    lg.addColorStop(1, 'rgba(86, 56, 44, .18)');
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = lg;
    ctx.fillRect(bounds.minX, bounds.minY, bounds.w, bounds.h);
    ctx.restore();
  }

  // انعكاس النخل والبيوت في المية
  const waterList = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const cell = cells[y][x];
      if (cell && cell.base === 'w') waterList.push({ x, y });
    }
  }
  if (waterList.length && !fast) {
    const snap = document.createElement('canvas');
    snap.width = canvas.width;
    snap.height = canvas.height;
    snap.getContext('2d').drawImage(canvas, 0, 0);
    const sh = 40;
    const clipDiamond = (cx, top) => {
      const pts = diamond(cx, top);
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.clip();
    };
    for (const { x, y } of waterList) {
      const { cx, cy } = tileCenter(x, y);
      const top = cy + 3;
      const sx = (cx - TW / 2 - bounds.minX) * scale;
      const sy = (top - sh - bounds.minY) * scale;
      if (sx < 0 || sy < 0) continue;

      ctx.save();
      clipDiamond(cx, top);
      ctx.globalAlpha = 0.34;
      ctx.translate(cx, top);
      ctx.scale(1, -1);
      ctx.drawImage(snap, sx, sy, TW * scale, sh * scale, -TW / 2, -sh, TW, sh);
      ctx.restore();

      ctx.save();
      clipDiamond(cx, top);
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = pal.waterDeep;
      ctx.fillRect(cx - TW / 2, top - TH / 2, TW, TH);
      ctx.restore();
    }
  }

  // نحوّل مواضع المتحركات لمساحة الكانفس المخزّن نفسه
  const dx = -bounds.minX;
  const dy = -bounds.minY;
  for (const list of [movers.sails, movers.boats, movers.chimneys, movers.lamps, movers.wheels, movers.palms, movers.water, movers.reeds]) {
    for (const item of list) {
      item.x += dx;
      item.y += dy;
    }
  }

  return { canvas, bounds, movers, scale };
}


let moversRef = null;

/* ------------------------------------------------------------ ورق مرسوم --- */

let paperPattern = null;

/** ورق مصنوع بالكود: نسيج خفيف بيتكرر على الشاشة. */
export function paperPatternFor(ctx) {
  if (paperPattern) return paperPattern;
  const size = 220;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const x = canvas.getContext('2d');
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, size, size);
  const rand = seeded(9137);
  for (let i = 0; i < 2600; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const dark = rand();
    x.fillStyle = dark > 0.55 ? `rgba(120, 96, 66, ${0.05 + rand() * 0.1})` : `rgba(255, 252, 244, ${0.2 + rand() * 0.3})`;
    x.beginPath();
    x.arc(px, py, 0.5 + rand() * 1.5, 0, Math.PI * 2);
    x.fill();
  }
  // ألياف الورق
  x.strokeStyle = 'rgba(120, 96, 66, .07)';
  x.lineWidth = 0.7;
  for (let i = 0; i < 60; i++) {
    const px = rand() * size;
    const py = rand() * size;
    x.beginPath();
    x.moveTo(px, py);
    x.quadraticCurveTo(px + (rand() - 0.5) * 40, py + (rand() - 0.5) * 14, px + (rand() - 0.5) * 70, py + (rand() - 0.5) * 22);
    x.stroke();
  }
  paperPattern = ctx.createPattern(canvas, 'repeat');
  return paperPattern;
}

export function drawPaper(ctx, w, h, preset) {
  const pattern = paperPatternFor(ctx);
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha = PRESETS[preset].night ? 0.32 : 0.24;
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

/** ضبابة هادية بتعدّي على الأرض من وقت للتاني. */
export function drawFog(ctx, fog, preset) {
  if (!fog || fog.life <= 0) return;
  const fade = Math.min(1, Math.min(fog.life, 1 - fog.life) * 3.2);
  const pal = PRESETS[preset];
  const tone = pal.night ? '215, 228, 240' : '255, 253, 246';
  for (let i = 0; i < fog.blobs.length; i++) {
    const blob = fog.blobs[i];
    const x = fog.x + blob.dx + Math.sin(fog.t * 0.5 + blob.phase) * 9;
    const y = fog.y + blob.dy + Math.cos(fog.t * 0.4 + blob.phase) * 5;
    const g = ctx.createRadialGradient(x, y, 0, x, y, blob.r);
    g.addColorStop(0, `rgba(${tone}, ${0.30 * fade})`);
    g.addColorStop(0.6, `rgba(${tone}, ${0.16 * fade})`);
    g.addColorStop(1, `rgba(${tone}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, blob.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** نخيل بعيد باهت ورا الخريطة، بيدي إحساس بالمسافة. */
export function drawFarPalms(ctx, width, height, preset) {
  const pal = PRESETS[preset];
  const rand = seeded(width * 31 + height * 17);
  const count = Math.max(3, Math.round(width * 0.4));
  ctx.save();
  ctx.globalAlpha = 0.14;
  for (let i = 0; i < count; i++) {
    const x = -(height - 1) * (TW / 2) + rand() * (width + height) * (TW / 2) * 0.95;
    const y = -26 - rand() * 26;
    const h = 26 + rand() * 18;
    ctx.strokeStyle = pal.frond[1];
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - h);
    ctx.stroke();
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI + (k / 4) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(x, y - h);
      ctx.quadraticCurveTo(x + Math.cos(a) * 7, y - h - 6, x + Math.cos(a) * 13, y - h + 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/* ------------------------------------------------------ طبقات متحركة/نور --- */

// نجوم الليل: مواضعها ثابتة، بتتحسب مرة واحدة
let starField = null;
function starsFor(w, h) {
  if (starField && starField.w === w && starField.h === h) return starField.list;
  const r = seeded(9137);
  const list = [];
  const n = Math.round((w * h) / 9000);
  for (let i = 0; i < n; i++) {
    list.push({
      x: r() * w,
      y: r() * h * 0.72,
      rad: 0.5 + r() * 1.1,
      seed: r() * 9,
    });
  }
  starField = { w, h, list };
  return list;
}

// مكان القمر في سما الليل، عشان الميّة تعكس نفس النور
export function skyMoon(w, h, preset) {
  const pal = PRESETS[preset];
  if (!pal.night) return null;
  return {
    x: w * (0.5 + (pal.sunX || 0) * 0.36),
    y: h * 0.2,
    r: Math.min(w, h) * 0.052,
  };
}

export function drawSky(ctx, w, h, preset, t = 0, prog = 1) {
  const pal = PRESETS[preset];
  const g = ctx.createLinearGradient(0, 0, 0, h);
  // سما بثلاث درجات: فوق بارد، والنص دافي، والأفق فاتح — زي الفجر
  g.addColorStop(0, pal.sky[0]);
  if (pal.sky.length > 2) {
    g.addColorStop(0.52, pal.sky[1]);
    g.addColorStop(1, pal.sky[2]);
  } else {
    g.addColorStop(1, pal.sky[1]);
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // السما بتدفى كل ما الوقت يقرّب من الغروب
  if (!pal.night && prog < 1) {
    const warmA = (1 - Math.max(0, Math.min(1, prog))) * 0.30;
    const wg = ctx.createLinearGradient(0, 0, 0, h);
    wg.addColorStop(0, `rgba(255, 176, 92, ${(warmA * 0.5).toFixed(3)})`);
    wg.addColorStop(1, `rgba(255, 132, 58, ${warmA.toFixed(3)})`);
    ctx.fillStyle = wg;
    ctx.fillRect(0, 0, w, h);
  }

  const moonSky = pal.night ? skyMoon(w, h, preset) : null;
  const sunXBase = w * (0.5 + (pal.sunX || 0) * 0.36);
  // والشمس بتتحرك ناحية الشمال وهي بتنزل، عشان تبان ومتغطيش شريط الوقت
  const sx = moonSky ? moonSky.x : w * (0.84 - (1 - Math.max(0, Math.min(1, prog))) * 0.42);
  // الشمس بتنزل في السما كل ما الوقت يعدّي: prog=1 أول النهار، 0 عند الغروب
  const sunBase = h * (w < 560 ? 0.18 : 0.15);
  const sy = moonSky ? moonSky.y : sunBase + (1 - Math.max(0, Math.min(1, prog))) * h * 0.10;

  // ليل: نجوم وقمر بدل الشمس
  if (pal.night) {
    for (const st of starsFor(w, h)) {
      const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.9 + st.seed * 3));
      ctx.fillStyle = `rgba(226, 236, 255, ${0.25 + tw * 0.5})`;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.rad * (0.7 + tw * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
    // هالة القمر
    const mr = Math.min(w, h) * 0.052;
    const halo = ctx.createRadialGradient(sx, sy, mr * 0.6, sx, sy, mr * 7);
    halo.addColorStop(0, 'rgba(206, 224, 255, .3)');
    halo.addColorStop(0.35, 'rgba(186, 208, 250, .12)');
    halo.addColorStop(1, 'rgba(186, 208, 250, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#eef3ff';
    ctx.beginPath();
    ctx.arc(sx, sy, mr, 0, Math.PI * 2);
    ctx.fill();
    // فوهات خفيفة على القمر
    ctx.fillStyle = 'rgba(196, 208, 232, .55)';
    for (const [cx2, cy2, rr2] of [[-0.3, -0.2, 0.22], [0.28, 0.12, 0.16], [0.05, 0.42, 0.12]]) {
      ctx.beginPath();
      ctx.arc(sx + cx2 * mr, sy + cy2 * mr, rr2 * mr, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  // الفجر: شريط نور دافي على الأفق قبل الشمس
  if (preset === 'dawn') {
    const band = ctx.createLinearGradient(0, h * 0.42, 0, h * 0.92);
    band.addColorStop(0, 'rgba(255, 214, 156, 0)');
    band.addColorStop(0.5, 'rgba(255, 214, 156, .32)');
    band.addColorStop(1, 'rgba(255, 232, 190, 0)');
    ctx.fillStyle = band;
    ctx.fillRect(0, h * 0.42, w, h * 0.5);
  }

  // هالة الشمس في ناحية اتجاه النور
  const warm = preset === 'dawn' ? '255, 226, 168' : '255, 236, 190';
  const rg = ctx.createRadialGradient(sx, sy, 0, sx, sy, Math.max(w, h) * 0.6);
  rg.addColorStop(0, `rgba(${warm}, .82)`);
  rg.addColorStop(0.45, `rgba(${warm}, .3)`);
  rg.addColorStop(1, `rgba(${warm}, 0)`);
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, w, h);
  // قرص الشمس: أكبر وأغمق من الأول عشان يبان — والخطر الأساسي في اللعبة لازم يتشاف
  const sunR = Math.min(w, h) * (preset === 'dawn' ? 0.085 : 0.075);
  const sunG = ctx.createRadialGradient(sx, sy - sunR * 0.25, sunR * 0.15, sx, sy, sunR);
  sunG.addColorStop(0, 'rgba(255, 249, 219, .99)');
  sunG.addColorStop(0.55, 'rgba(255, 214, 122, .98)');
  sunG.addColorStop(1, 'rgba(244, 168, 62, .96)');
  ctx.fillStyle = sunG;
  ctx.beginPath();
  ctx.arc(sx, sy, sunR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(203, 126, 34, .55)';
  ctx.lineWidth = Math.max(1.5, sunR * 0.09);
  ctx.stroke();
}

/** فراشات نور طايرة فوق الحقول في الليل. */
export function drawFireflies(ctx, list, t, dx = 0, dy = 0) {
  for (const f of list) {
    const k = 0.5 + 0.5 * Math.sin(t * (0.9 + f.seed * 0.08) + f.seed * 4);
    if (k < 0.12) continue;
    const x = f.x + dx + Math.sin(t * 0.5 + f.seed) * 6;
    const y = f.y + dy + Math.cos(t * 0.42 + f.seed * 1.7) * 5;
    const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
    g.addColorStop(0, `rgba(255, 232, 150, ${0.72 * k})`);
    g.addColorStop(1, 'rgba(255, 232, 150, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255, 250, 214, ${0.95 * k})`;
    ctx.beginPath();
    ctx.arc(x, y, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawClouds(ctx, w, h, t, preset) {
  const pal = PRESETS[preset];
  const a = pal.night ? 0.08 : 0.22;
  const tint = pal.night ? '214, 226, 255' : '255, 253, 246';
  const bands = [
    { y: 0.11, s: 1.0, sp: 5, off: 0.15 },
    { y: 0.21, s: 0.7, sp: 3.4, off: 0.62 },
    { y: 0.33, s: 1.3, sp: 2.2, off: 0.9 },
  ];
  const span = w + 460;
  for (const band of bands) {
    const x = ((t * band.sp + band.off * span) % span) - 230;
    const s = band.s * (0.75 + Math.min(1, w / 1100) * 0.5);
    ctx.save();
    ctx.translate(x, h * band.y);
    ctx.scale(s, s);
    ctx.fillStyle = `rgba(${tint}, ${a})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, 66, 17, 0, 0, Math.PI * 2);
    ctx.ellipse(-38, 5, 36, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(34, 5, 42, 13, 0, 0, Math.PI * 2);
    ctx.ellipse(8, -11, 32, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawHaze(ctx, w, h, preset) {
  ctx.fillStyle = PRESETS[preset].haze;
  ctx.fillRect(0, 0, w, h);
}

export function drawVignette(ctx, w, h, preset) {
  const g = ctx.createRadialGradient(w / 2, h * 0.45, Math.min(w, h) * 0.32, w / 2, h * 0.5, Math.max(w, h) * 0.8);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, PRESETS[preset].shade);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function drawWheel(ctx, cx, cy, angle, r) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.strokeStyle = '#8a6034';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.62);
    ctx.stroke();
    ctx.fillStyle = i % 2 ? '#b98a52' : '#a1733f';
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * r, Math.sin(a) * r * 0.62, 2.4, 1.6, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawSail(ctx, cx, cy, angle, r) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = 'rgba(252, 246, 230, .94)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r, -3.4);
    ctx.lineTo(r, 4.4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(120, 96, 60, .45)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  ctx.fillStyle = '#8a6640';
  ctx.beginPath();
  ctx.arc(0, 0, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBoat(ctx, cx, cy, bob) {
  ctx.save();
  ctx.translate(cx, cy + Math.sin(bob) * 1.8);
  ctx.scale(1.15, 1.15);
  ctx.fillStyle = 'rgba(20, 50, 60, .18)';
  ctx.beginPath();
  ctx.ellipse(0, 5, 13, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8d5f34';
  ctx.beginPath();
  ctx.moveTo(-13, 0);
  ctx.quadraticCurveTo(0, 8, 14, -1);
  ctx.lineTo(10, 4);
  ctx.quadraticCurveTo(0, 10, -10, 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(252, 248, 236, .96)';
  ctx.beginPath();
  ctx.moveTo(1, -1);
  ctx.quadraticCurveTo(10, -15, 2, -20);
  ctx.quadraticCurveTo(-3, -11, 1, -1);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(120, 96, 60, .5)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.strokeStyle = '#7a5330';
  ctx.beginPath();
  ctx.moveTo(1, -1);
  ctx.lineTo(1, -21);
  ctx.stroke();
  ctx.restore();
}

export function drawSmoke(ctx, x, y, life, pal) {
  const a = Math.max(0, 1 - life) * 0.3;
  ctx.fillStyle = pal.night ? `rgba(186, 196, 210, ${a * 0.9})` : `rgba(255, 252, 244, ${a})`;
  ctx.beginPath();
  ctx.arc(x, y, 2 + life * 7, 0, Math.PI * 2);
  ctx.fill();
}

export function drawGlow(ctx, x, y, r, alpha) {
  if (alpha <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(255, 196, 106, ${alpha})`);
  g.addColorStop(1, 'rgba(255, 196, 106, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// بقة نور على الأرض تحت النافذة، مش دايرة في الهوا
export function drawLampPool(ctx, x, y, rx, ry, alpha) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgba(255, 186, 104, ${alpha})`);
  g.addColorStop(0.55, `rgba(255, 168, 88, ${alpha * 0.42})`);
  g.addColorStop(1, 'rgba(255, 160, 80, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// لمعة القمر على سطح الميّة: بتقرب من عمود القمر وتبعد
export function drawMoonGlint(ctx, x, y, k, t, seed) {
  if (k <= 0.02) return;
  const wob = Math.sin(t * 1.7 + seed * 2.1) * 0.5 + 0.5;
  const a = Math.min(0.85, k * (0.45 + 0.8 * wob));
  const rx = 11 + k * 13 + wob * 3;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, 0.34);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgba(232, 242, 255, ${a})`);
  g.addColorStop(1, 'rgba(200, 220, 255, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ظل سحابة ماشي على الأرض: بيروح وبييجي وبيعمل حركة على مستوى اللوحة كلها
// موجة نور بتجري على الزرع مع النسيم: الصفوف بتحس إنها بتتمايل
export function drawCropRipple(ctx, tiles, t, gust, dx, dy) {
  if (!tiles || !tiles.length) return;
  const speed = 1.5 + gust * 1.4;
  for (const tile of tiles) {
    const { cx, cy } = tileCenter(tile.x, tile.y);
    const x = cx + dx;
    const y = cy + dy;
    // الموجة بتمشي على طول الصفوف، مش دايرة
    const seed = tile.seed ?? (tile.x * 0.7 + tile.y * 1.3);
    const w = Math.sin((x * 0.012 + y * 0.02) - t * speed + seed * 0.6);
    const k = Math.max(0, w);
    if (k < 0.15) continue;
    const a = k * k * (0.05 + 0.07 * gust);
    ctx.save();
    ctx.translate(x, y - 2);
    ctx.scale(1, 0.34);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 26);
    g.addColorStop(0, `rgba(246, 255, 214, ${a})`);
    g.addColorStop(1, 'rgba(246, 255, 214, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// فزاعة في نص الغيط: قماش متهدّل، قش طالع من الأكمام، وقبعة قش
export function drawScarecrow(ctx, x, y, t = 0, gust = 0.5, scale = 1) {
  // الفزاعة بتتمايل من الأرض كلها، مش قطع مبعترة
  const sway = Math.sin(t * 1.1 + x * 0.05) * (0.004 + gust * 0.012);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // ظل على الأرض
  ctx.fillStyle = 'rgba(60, 40, 22, .17)';
  ctx.beginPath();
  ctx.ellipse(1.5, 1, 7.5, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.rotate(sway);
  const wood = '#6d4b2d';
  // الخشبة اللي شايلة الفزاعة
  ctx.strokeStyle = wood;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -30);
  ctx.stroke();
  // الإيدين: عارضة خشب طالعة من نص الفزاعة
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(-10.5, -19.6);
  ctx.lineTo(10.5, -20.4);
  ctx.stroke();
  // القميص متهدّل بحرف مش مستقيم
  ctx.fillStyle = '#d8b078';
  ctx.beginPath();
  ctx.moveTo(-5.6, -22.4);
  ctx.quadraticCurveTo(0, -23.4, 5.6, -22.8);
  ctx.lineTo(4.2, -15.6);
  ctx.lineTo(4.8, -11.4);
  ctx.lineTo(2.2, -13.2);
  ctx.lineTo(0.2, -10.4);
  ctx.lineTo(-1.8, -13.4);
  ctx.lineTo(-4.4, -11.8);
  ctx.lineTo(-4.0, -16.2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(96, 62, 32, .5)';
  ctx.lineWidth = 0.7;
  ctx.stroke();
  // طيات القماش
  ctx.strokeStyle = 'rgba(120, 82, 42, .3)';
  ctx.lineWidth = 0.6;
  for (const fx of [-2.4, 1.2]) {
    ctx.beginPath();
    ctx.moveTo(fx, -21.6);
    ctx.lineTo(fx * 0.7, -12.4);
    ctx.stroke();
  }
  // حبل رقبة
  ctx.strokeStyle = '#9c7241';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-3.2, -23.2);
  ctx.lineTo(3.2, -23.6);
  ctx.stroke();
  // القش طالع من الأكمام
  ctx.strokeStyle = '#cfa860';
  ctx.lineWidth = 0.9;
  for (const sx of [-10.5, 10.5]) {
    for (let i = 0; i < 4; i++) {
      const out = sx < 0 ? -1 : 1;
      ctx.beginPath();
      ctx.moveTo(sx, -20 + (i - 1.5) * 0.9);
      ctx.lineTo(sx + out * (2.6 + i * 0.5), -19.4 + i * 1.3);
      ctx.stroke();
    }
  }
  // الراس: خيشة
  ctx.fillStyle = '#e0c295';
  ctx.beginPath();
  ctx.ellipse(0, -25.4, 3.5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(110, 76, 40, .5)';
  ctx.lineWidth = 0.6;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90, 60, 30, .55)';
  ctx.beginPath();
  ctx.moveTo(-1.6, -26.6);
  ctx.lineTo(-0.6, -26.6);
  ctx.moveTo(0.6, -26.6);
  ctx.lineTo(1.6, -26.6);
  ctx.stroke();
  // قبعة قش
  ctx.fillStyle = '#e3c47f';
  ctx.beginPath();
  ctx.ellipse(0, -28.4, 7.6, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d2ab63';
  ctx.beginPath();
  ctx.ellipse(0, -30.2, 3.7, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120, 82, 40, .5)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.ellipse(0, -28.4, 7.6, 2.2, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawFieldWorker(ctx, x, y, t = 0, seed = 0, coat = '#e6e0d2', scale = 1) {
  // فلاح بينحني على الغيط وبيضرب بالفأس: دورة بطيئة، مش اهتزاز
  const cyc = t * 0.55 + seed;
  const bend = (Math.sin(cyc) + 1) / 2;          // 0 = واقف، 1 = منحني
  const hit = Math.max(0, Math.sin(cyc - 0.9));   // لحظة نزول الفأس
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // ظل
  ctx.fillStyle = 'rgba(40, 28, 16, .18)';
  ctx.beginPath();
  ctx.ellipse(0.6, 1.6, 4.4, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();
  // رجلين ثابتين شوية متباعدين
  ctx.strokeStyle = '#5a4430';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-1.4, 1.6);
  ctx.lineTo(-1.9, -4.2 + bend * 1.2);
  ctx.moveTo(1.6, 1.6);
  ctx.lineTo(1.1, -4.2 + bend * 1.2);
  ctx.stroke();
  // الجلابية منحنية
  ctx.save();
  ctx.translate(0, -4.2 + bend * 1.2);
  ctx.rotate(bend * 0.62);
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-3.1, 0.4);
  ctx.quadraticCurveTo(-2.7, -4.4, -1.8, -6.6);
  ctx.lineTo(2.0, -6.6);
  ctx.quadraticCurveTo(2.8, -4.2, 3.1, 0.4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(120, 96, 66, .3)';
  ctx.lineWidth = 0.5;
  ctx.stroke();
  // دراعين ماسكين الفأس
  ctx.strokeStyle = '#c98f63';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-1.6, -5.4);
  ctx.lineTo(-2.6 + bend * 1.4, -2.4 + bend * 0.6);
  ctx.moveTo(1.8, -5.4);
  ctx.lineTo(0.4 + bend * 1.8, -1.6 + bend * 0.4);
  ctx.stroke();
  // الراس والطرحة
  ctx.fillStyle = '#8d6a4a';
  ctx.beginPath();
  ctx.ellipse(0.2, -8.2, 2.5, 2.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c98f63';
  ctx.beginPath();
  ctx.arc(0.9, -8.5, 1.9, 0, Math.PI * 2);
  ctx.fill();
  // الفأس: عصاية طويلة وشفرتها بتلمس الأرض لما ينزل
  const hx = 0.4 + bend * 2.4;
  const hy = -1.6 + bend * 0.4;
  ctx.strokeStyle = '#8a6236';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(hx - 1.4, hy - 9.4 + bend * 2.2);
  ctx.lineTo(hx + 2.6, hy + 2.2);
  ctx.stroke();
  ctx.strokeStyle = '#b9b2a4';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(hx + 2.6, hy + 2.2);
  ctx.lineTo(hx + 4.2, hy + 3.4);
  ctx.stroke();
  ctx.restore();
  // تراب طاير لحظة الضربة
  if (hit > 0.25) {
    const k = (hit - 0.25) / 0.75;
    ctx.fillStyle = `rgba(150, 112, 66, ${0.32 * (1 - k)})`;
    for (let i = 0; i < 3; i++) {
      const ang = -0.5 - i * 0.5;
      const d = 1.5 + k * 4;
      ctx.beginPath();
      ctx.arc(4.6 + Math.cos(ang) * d, 2.4 + Math.sin(ang) * d * 0.5, 0.9 * (1 - k * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawHaystack(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // ظل
  ctx.fillStyle = 'rgba(60, 40, 22, .2)';
  ctx.beginPath();
  ctx.ellipse(1.5, 1.2, 9, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();
  // كومة قش: قبة عريضة بلون دهبي واضح عن التراب
  const g = ctx.createLinearGradient(0, -13, 0, 1);
  g.addColorStop(0, '#f0d18d');
  g.addColorStop(0.55, '#dcb266');
  g.addColorStop(1, '#b98c42');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-8.5, 0.5);
  ctx.quadraticCurveTo(-8.2, -8.5, -3.2, -11.4);
  ctx.quadraticCurveTo(0, -13.4, 3.2, -11.4);
  ctx.quadraticCurveTo(8.2, -8.5, 8.5, 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(112, 74, 32, .5)';
  ctx.lineWidth = 0.8;
  ctx.stroke();
  // حبل مربوط حوالين الكومة
  ctx.strokeStyle = 'rgba(120, 84, 40, .38)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(-7.4, -4.6);
  ctx.quadraticCurveTo(0, -2.6, 7.4, -4.6);
  ctx.stroke();
  // خطوط القش
  ctx.strokeStyle = 'rgba(138, 96, 42, .34)';
  ctx.lineWidth = 0.7;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 2.3, -1);
    ctx.lineTo(i * 1.9, -9.6 + Math.abs(i) * 1.7);
    ctx.stroke();
  }
  // شوش قش طالعة من فوق ومن الجناب
  ctx.strokeStyle = '#e8c884';
  ctx.lineWidth = 0.9;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 1.5, -11.2 + Math.abs(i) * 0.5);
    ctx.lineTo(i * 2.1, -13.4 + Math.abs(i) * 0.7);
    ctx.stroke();
  }
  for (const sx of [-8.2, 8.2]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(sx, -5.5 + i * 1.8);
      ctx.lineTo(sx + (sx < 0 ? -2.4 : 2.4), -5 + i * 2.1);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawCloudShade(ctx, x, y, rx, ry, alpha) {
  if (alpha <= 0.004) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx);
  g.addColorStop(0, `rgba(46, 58, 84, ${alpha})`);
  g.addColorStop(0.6, `rgba(46, 58, 84, ${alpha * 0.55})`);
  g.addColorStop(1, 'rgba(46, 58, 84, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawAnimal(ctx, x, y, kind, phase, gait = 1, graze = 0) {
  const g = 0.35 + Math.min(1, gait) * 0.65;
  const swing = Math.sin(phase) * 1.8 * g;
  const bob = Math.sin(phase) * 0.6 * g;
  const drop = graze * 3.4;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(1.3, 1.3);
  ctx.fillStyle = 'rgba(40, 28, 16, .15)';
  ctx.beginPath();
  ctx.ellipse(0, 2.2, kind === 'buffalo' ? 8 : 4.6, kind === 'buffalo' ? 3 : 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (kind === 'buffalo') {
    ctx.fillStyle = '#4b4239';
    ctx.beginPath();
    ctx.ellipse(0, -4, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(7.4, -6.4 + drop, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#4b4239';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(7, -9 + drop);
    ctx.quadraticCurveTo(10.5, -11 + drop, 11.5, -8.4 + drop);
    ctx.stroke();
    ctx.strokeStyle = '#3a332c';
    ctx.lineWidth = 1.7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4.5, -1); ctx.lineTo(-4.5 + swing, 3);
    ctx.moveTo(-1.5, -1); ctx.lineTo(-1.5 - swing, 3);
    ctx.moveTo(2.5, -1); ctx.lineTo(2.5 + swing, 3);
    ctx.moveTo(5, -1); ctx.lineTo(5 - swing, 3);
    ctx.stroke();
  } else if (kind === 'goat') {
    ctx.fillStyle = '#e8ddc8';
    ctx.beginPath();
    ctx.ellipse(0, -3.4, 4.4, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4, -5.6 + drop, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5b4a34';
    ctx.lineWidth = 1.3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2.4, -1.2); ctx.lineTo(-2.4 + swing, 1.8);
    ctx.moveTo(1.6, -1.2); ctx.lineTo(1.6 - swing, 1.8);
    ctx.stroke();
  } else if (kind === 'donkey') {
    ctx.fillStyle = '#8b7a63';
    ctx.beginPath();
    ctx.ellipse(0, -4.4, 6, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(5.6, -7 + drop, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6f6049';
    ctx.fillRect(5.2, -10.4 + drop, 1.2, 3);
    ctx.strokeStyle = '#6f6049';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-3.6, -1.4); ctx.lineTo(-3.6 + swing, 2.2);
    ctx.moveTo(2.6, -1.4); ctx.lineTo(2.6 - swing, 2.2);
    ctx.stroke();
  } else {
    // قطة
    ctx.fillStyle = '#c98f63';
    ctx.beginPath();
    ctx.ellipse(0, -2.2, 3.2, 1.9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(2.8, -3.6, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c98f63';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-3, -2.6);
    ctx.quadraticCurveTo(-6, -4, -5.4, -6);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawWake(ctx, x, y, vx, vy, phase) {
  const ang = Math.atan2(vy, vx);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.lineCap = 'round';
  for (let i = 1; i <= 3; i++) {
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 - i * 0.045 + Math.sin(phase - i * 0.8) * 0.05})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(-i * 6.5, 0, 5.5 - i * 1.1, 2 - i * 0.4, 0, Math.PI * 0.12, Math.PI * 0.88);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawWind(ctx, x, y, len, alpha) {
  if (alpha <= 0.01) return;
  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + len * 0.5, y - 3.4, x + len, y - 0.6);
  ctx.stroke();
}

export function drawWalker(ctx, x, y, phase, coat, dir = 1, gait = 1) {
  const g = 0.45 + Math.min(1, gait) * 0.55;
  const swing = Math.sin(phase) * g;
  const lift = Math.abs(Math.sin(phase)) * 1.2 * g;
  ctx.save();
  ctx.translate(x, y - lift);
  ctx.scale(dir, 1);

  // ظل ثابت على الأرض
  ctx.fillStyle = 'rgba(40, 28, 16, .18)';
  ctx.beginPath();
  ctx.ellipse(0, 2.8 + lift, 4.2, 1.7, 0, 0, Math.PI * 2);
  ctx.fill();

  // رجلين
  ctx.strokeStyle = '#5a4430';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-1.1, -3.4);
  ctx.lineTo(-1.1 + swing * 2.4, 2.6);
  ctx.moveTo(1.1, -3.4);
  ctx.lineTo(1.1 - swing * 2.4, 2.6);
  ctx.stroke();

  // جلابية
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-3, 2);
  ctx.quadraticCurveTo(-2.6 + swing * 0.5, -2, -2, -6.4);
  ctx.lineTo(2, -6.4);
  ctx.quadraticCurveTo(2.6 - swing * 0.5, -2, 3, 2);
  ctx.closePath();
  ctx.fill();

  // دراعات
  ctx.strokeStyle = '#c98f63';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-1.9, -5.6);
  ctx.lineTo(-2.6 - swing * 1.8, -1.6);
  ctx.moveTo(1.9, -5.6);
  ctx.lineTo(2.6 + swing * 1.8, -1.6);
  ctx.stroke();

  // راس وطرحة
  ctx.fillStyle = '#8d6a4a';
  ctx.beginPath();
  ctx.ellipse(-0.4, -8.1, 2.6, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c98f63';
  ctx.beginPath();
  ctx.arc(0.2, -8.4, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawChicken(ctx, x, y, phase, kind = 'hen') {
  const peck = Math.max(0, Math.sin(phase * 1.7));
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(40, 28, 16, .16)';
  ctx.beginPath();
  ctx.ellipse(0, 1.4, 2.4, 1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = kind === 'rooster' ? '#b4552f' : '#f4ecd8';
  ctx.beginPath();
  ctx.ellipse(0, -1.4, 2.6, 1.9, 0, 0, Math.PI * 2);
  ctx.fill();
  // راس بينقر
  ctx.beginPath();
  ctx.arc(2.1, -2.4 + peck * 2.2, 1.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.arc(2.1, -3.4 + peck * 2.2, 0.7, 0, Math.PI * 2);
  ctx.fill();
  // ذيل
  ctx.strokeStyle = kind === 'rooster' ? '#7b3a22' : '#d9cfb6';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-2.2, -1.8);
  ctx.lineTo(-4, -3.2);
  ctx.stroke();
  ctx.restore();
}

export function drawDonkeyCart(ctx, x, y, phase, dir = 1, coat = '#8b7a63', gait = 1) {
  const gg = 0.35 + Math.min(1, gait) * 0.65;
  const walk = Math.sin(phase * 1.4) * gg;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  ctx.fillStyle = 'rgba(40, 28, 16, .17)';
  ctx.beginPath();
  ctx.ellipse(0, 3, 12, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // تراب طالع من ورا العجلة، بيتحرك مع الحركة
  if (gg > 0.2) {
    for (let i = 0; i < 3; i++) {
      const k = ((phase * 0.5 + i * 0.33) % 1);
      ctx.fillStyle = `rgba(196, 166, 122, ${0.22 * (1 - k) * gg})`;
      ctx.beginPath();
      ctx.ellipse(-13 - k * 9, 1.5 - k * 3.2, 1.6 + k * 2.4, 1.1 + k * 1.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // عجلة ورا
  ctx.strokeStyle = '#6d4a2a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(-8, -3.4, 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-8 + Math.cos(phase * 2) * 3.6, -3.4 + Math.sin(phase * 2) * 3.6);
  ctx.lineTo(-8 - Math.cos(phase * 2) * 3.6, -3.4 - Math.sin(phase * 2) * 3.6);
  ctx.stroke();

  // صندوق الكارو
  ctx.fillStyle = '#a06b38';
  ctx.beginPath();
  ctx.moveTo(-12, -7);
  ctx.lineTo(-3, -7);
  ctx.lineTo(-2, -2.6);
  ctx.lineTo(-12, -2.6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#6b4523';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // الحمار
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.ellipse(4, -6, 6.4, 3.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(9.6, -9, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6f6049';
  ctx.fillRect(9, -12.4, 1.3, 3.4);
  ctx.fillRect(10.6, -12.2, 1.3, 3.2);
  // رجلين
  ctx.strokeStyle = coat;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -3.4);
  ctx.lineTo(0 + walk * 2.4, 2.4);
  ctx.moveTo(7, -3.4);
  ctx.lineTo(7 - walk * 2.4, 2.4);
  ctx.moveTo(2.4, -3.4);
  ctx.lineTo(2.4 - walk * 2.2, 2.4);
  ctx.moveTo(9.4, -3.4);
  ctx.lineTo(9.4 + walk * 2.2, 2.4);
  ctx.stroke();
  ctx.restore();
}

export function drawBird(ctx, x, y, flap, bank = 0, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(bank);
  ctx.scale(scale, scale);
  ctx.strokeStyle = 'rgba(58, 58, 68, .62)';
  ctx.lineWidth = 1.3;
  // لما الطير يبقى في مرحلة انزلاق، الجناح بيتفرش ويهدى؛ ولما يخفق بيتقوّس
  const w = 4.6 + flap * 1.5;
  const depth = 1.1 + flap * 2.3;
  ctx.beginPath();
  ctx.moveTo(-w, 0);
  ctx.quadraticCurveTo(-w / 2, -depth, 0, 0);
  ctx.quadraticCurveTo(w / 2, -depth, w, 0);
  ctx.stroke();
  ctx.restore();
}

/** يعسوب فوق المية: جسم رفيع وجناحين بيرفرفوا بسرعة، وظل خفيف على السطح. */
export function drawDragonfly(ctx, x, y, t, seed) {
  const px = x + Math.cos(t * 2.1 + seed * 1.7) * 4;
  const py = y + Math.sin(t * 3.3 + seed) * 1.8 - 6;
  ctx.fillStyle = 'rgba(18, 40, 48, .16)';
  ctx.beginPath();
  ctx.ellipse(px + 1.2, y + 4, 3.4, 1.3, 0, 0, Math.PI * 2);
  ctx.fill();
  const flap = Math.abs(Math.sin(t * 24 + seed));
  // جناحين شفافين فاتحين — دول اللي بيلمعوا فوق المية
  ctx.fillStyle = `rgba(252, 254, 255, ${0.5 + flap * 0.42})`;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(px - 0.4, py - 1.5 * sd, 4.3, 0.95 + flap * 0.7, -0.42 * sd, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150, 205, 220, .5)';
  ctx.lineWidth = 0.5;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(px - 0.4, py - 1.5 * sd, 4.3, 0.95 + flap * 0.7, -0.42 * sd, 0, Math.PI * 2);
    ctx.stroke();
  }
  // جسم غامق رفيع وذيل مدبّب
  ctx.strokeStyle = '#14323c';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(px - 4.6, py + 0.6);
  ctx.lineTo(px + 3.2, py - 0.5);
  ctx.stroke();
  ctx.fillStyle = '#0e2630';
  ctx.beginPath();
  ctx.arc(px + 3.5, py - 0.7, 1.15, 0, Math.PI * 2);
  ctx.fill();
}

/** غبار خفيف بيطلع من الأرض أول ما تحط حاجة: حلقة بتتوسّع وحبيبات بتطير. */
export function drawHarvestMotes(ctx, x, y, p, seed, k = 1) {
  const a = 1 - p;
  if (a <= 0) return;
  // حوالين المكان اللي لسه اتغيّر: ذهبي بيطلع لفوق، علامة إن الحدث جاب حاجة
  const glow = ctx.createRadialGradient(x, y - p * 10 * k, 0, x, y - p * 10 * k, 26 * k);
  glow.addColorStop(0, `rgba(255, 226, 150, ${0.34 * a})`);
  glow.addColorStop(1, 'rgba(255, 226, 150, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y - p * 10 * k, 26 * k, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 9; i++) {
    const ang = seed + i * 0.72;
    const rise = p * (20 + (i % 3) * 9) * k;
    const gx = x + Math.cos(ang) * (6 + p * 13) * k;
    const gy = y - rise;
    ctx.fillStyle = `rgba(206, 158, 62, ${0.9 * a})`;
    ctx.beginPath();
    ctx.ellipse(gx, gy, 2.1 * k, 3.4 * k, ang * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255, 248, 214, ${0.8 * a})`;
    ctx.beginPath();
    ctx.arc(gx - 0.7 * k, gy - 1.2 * k, 1.1 * k, 0, Math.PI * 2);
    ctx.fill();
  }
}

// بير القرية: دايرة حجر وحبل ودلو، بسيطة وواضحة على زوم الموبايل
export function drawWell(ctx, x, y, t = 0) {
  const k = 1.5;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  // ظل
  ctx.fillStyle = 'rgba(58, 42, 24, .18)';
  ctx.beginPath();
  ctx.ellipse(0, 3, 17, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // حجر جوانب البير — بلوكات مش دايرة ناعمة
  ctx.fillStyle = '#b8ab92';
  ctx.beginPath();
  ctx.ellipse(0, 1.5, 14, 7.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d3c7ae';
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    const bx = Math.cos(a) * 11.4;
    const by = Math.sin(a) * 5.6 + 1.5;
    ctx.beginPath();
    ctx.ellipse(bx, by, 3.4, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#9c8f78';
  ctx.beginPath();
  ctx.ellipse(0, 0.6, 9.2, 4.4, 0, 0, Math.PI * 2);
  ctx.fill();
  // الميّة
  ctx.fillStyle = '#2f3d4a';
  ctx.beginPath();
  ctx.ellipse(0, 1.1, 7.2, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(150, 205, 220, .55)';
  ctx.beginPath();
  ctx.ellipse(-2.2, 0.4, 2.6, 0.9, 0, 0, Math.PI * 2);
  ctx.fill();
  // عواميد وسقف
  ctx.strokeStyle = '#8a6a44';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.lineTo(-10, -28);
  ctx.moveTo(10, 0);
  ctx.lineTo(10, -28);
  ctx.stroke();
  // عارضة وحبل ودلو
  ctx.strokeStyle = '#6f5230';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-11, -28);
  ctx.lineTo(11, -28);
  ctx.stroke();
  ctx.strokeStyle = '#d8c79f';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -27.5);
  ctx.lineTo(0, -11);
  ctx.stroke();
  ctx.fillStyle = '#b98b52';
  ctx.beginPath();
  ctx.moveTo(-2.8, -11);
  ctx.lineTo(2.8, -11);
  ctx.lineTo(2.1, -6.6);
  ctx.lineTo(-2.1, -6.6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8d6536';
  ctx.fillRect(-2.8, -11.3, 5.6, 1.1);
  // سقف قشايب عالي — الحجر والميّة يفضلوا هما الموضوع
  ctx.fillStyle = '#c08a4f';
  ctx.beginPath();
  ctx.moveTo(-17, -27);
  ctx.lineTo(0, -38);
  ctx.lineTo(17, -27);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(120, 78, 36, .55)';
  ctx.lineWidth = 0.9;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(i * 5.8, -27.6 - Math.abs(i) * 0.6);
    ctx.lineTo(i * 3.4, -36.4 + Math.abs(i) * 1.2);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(58, 42, 24, .2)';
  ctx.beginPath();
  ctx.ellipse(0, -26.6, 17, 2.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(90, 58, 26, .35)';
  ctx.beginPath();
  ctx.moveTo(-17, -27);
  ctx.lineTo(0, -38);
  ctx.lineTo(17, -27);
  ctx.lineTo(14.6, -26.2);
  ctx.lineTo(0, -36);
  ctx.lineTo(-14.6, -26.2);
  ctx.closePath();
  ctx.fill();
  // جرار جنب البير
  const jar = (jx, jy, sc) => {
    ctx.fillStyle = 'rgba(58, 42, 24, .16)';
    ctx.beginPath();
    ctx.ellipse(jx, jy + 0.6, 3.2 * sc, 1.5 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c4713f';
    ctx.beginPath();
    ctx.ellipse(jx, jy - 1.6 * sc, 2.6 * sc, 3 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#a75a30';
    ctx.fillRect(jx - 1.2 * sc, jy - 4.8 * sc, 2.4 * sc, 1.5 * sc);
  };
  jar(-17, 3, 1);
  jar(-21, 4, 0.8);
  jar(18, 3.4, 0.9);
  // عشب
  ctx.strokeStyle = 'rgba(126, 158, 84, .8)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(13, 4);
  ctx.lineTo(13.6, 1.2);
  ctx.moveTo(15, 4.4);
  ctx.lineTo(15.6, 2);
  ctx.stroke();
  ctx.restore();

  // ستات واقفين على البير وجرار على روسهم
  const women = [
    { ox: -23, oy: 5, coat: '#c96f52', dir: 1 },
    { ox: 22, oy: 6.5, coat: '#d8c39c', dir: -1 },
  ];
  for (const wm of women) {
    const bob = Math.sin(t * 1.05 + wm.ox) * 0.55;
    drawWalker(ctx, x + wm.ox, y + wm.oy + bob, Math.PI / 2, wm.coat, wm.dir, 0.04);
    ctx.fillStyle = '#c4713f';
    ctx.beginPath();
    ctx.ellipse(x + wm.ox - wm.dir * 0.4, y + wm.oy - 12.8 + bob, 2.7, 2.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#a75a30';
    ctx.fillRect(x + wm.ox - 1.3 - wm.dir * 0.4, y + wm.oy - 15.7 + bob, 2.6, 1.4);
  }
}

// سوق القرية: مظلة مخططة على عواميد وصناديق تحتها
export function drawMarket(ctx, x, y, t = 0) {
  const k = 1.65;
  const sway = Math.sin(t * 1.4) * 1.3;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ctx.fillStyle = 'rgba(58, 42, 24, .17)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 26, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // منضدة خشب
  ctx.fillStyle = '#b98b52';
  ctx.fillRect(-19, -8, 38, 7);
  ctx.fillStyle = '#9a6f3c';
  ctx.fillRect(-19, -2.6, 38, 2.4);
  ctx.fillStyle = '#8a6132';
  ctx.fillRect(-16, -1, 2.6, 5);
  ctx.fillRect(13.4, -1, 2.6, 5);
  // عواميد
  ctx.strokeStyle = '#8a6a44';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-20, 2);
  ctx.lineTo(-20, -22);
  ctx.moveTo(20, 2);
  ctx.lineTo(20, -22);
  ctx.stroke();
  // بضاعة على المنضدة
  ctx.fillStyle = '#c8674a';
  ctx.beginPath();
  ctx.arc(-13, -9.6, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-8.4, -9.2, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7ea254';
  ctx.beginPath();
  ctx.arc(6, -9.4, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8b071';
  ctx.fillRect(-1.6, -12.4, 5.4, 4);
  ctx.fillStyle = '#a87b47';
  ctx.fillRect(-1.6, -12.4, 5.4, 1.2);
  // المظلة المخططة
  const stripes = 7;
  const span = 54;
  const w = span / stripes;
  for (let i = 0; i < stripes; i += 1) {
    ctx.fillStyle = i % 2 ? '#f3e3c6' : '#c8674a';
    const x0 = -span / 2 + i * w;
    const s0 = sway * (i / (stripes - 1));
    const s1 = sway * ((i + 1) / (stripes - 1));
    ctx.beginPath();
    ctx.moveTo(x0, -20 + s0);
    ctx.lineTo(x0 + w, -20 + s1);
    ctx.lineTo(x0 + w, -28 + s1);
    ctx.lineTo(x0, -28 + s0);
    ctx.closePath();
    ctx.fill();
  }
  // هدب المظلة
  ctx.fillStyle = 'rgba(58, 42, 24, .16)';
  ctx.beginPath();
  ctx.ellipse(0, -19.6 + sway * 0.5, 27, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  // عمود العلم
  ctx.strokeStyle = '#7a5632';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.lineTo(0, -36);
  ctx.stroke();
  const flap = Math.sin(t * 2.6) * 1.6;
  ctx.fillStyle = '#3f8f8a';
  ctx.beginPath();
  ctx.moveTo(0, -36);
  ctx.lineTo(8, -34.4 + flap * 0.4);
  ctx.lineTo(0, -31.6);
  ctx.closePath();
  ctx.fill();
  // زينات: مثلثات معلّقة
  ctx.fillStyle = '#e8c368';
  for (let i = -3; i <= 3; i += 1) {
    const px2 = i * 6.4;
    const sag = Math.abs(i) * 0.5;
    ctx.beginPath();
    ctx.moveTo(px2 - 1.6, -20.6 + sag);
    ctx.lineTo(px2 + 1.6, -20.6 + sag);
    ctx.lineTo(px2, -17.4 + sag);
    ctx.closePath();
    ctx.fill();
  }
  // صناديق وأكياس
  ctx.fillStyle = '#c79a63';
  ctx.fillRect(13, -8, 11, 8);
  ctx.fillStyle = '#a87b47';
  ctx.fillRect(13, -8, 11, 2.4);
  ctx.fillStyle = '#d8b071';
  ctx.beginPath();
  ctx.ellipse(-24, -2, 4.6, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b9905a';
  ctx.fillRect(-26.4, -6.4, 4.8, 1.6);
  ctx.restore();
}

// دكاكين الشارع التاني — كل واحد بشكل مختلف عشان يتقروا كدكاكين
export function drawShop(ctx, x, y, kind = 0, t = 0) {
  const k = 1.35;
  const sway = Math.sin(t * 1.6 + kind * 2) * 1.1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  if (kind === 0) {
    // دكان واسع بسقف قماش سايح
    ctx.fillStyle = 'rgba(58, 42, 24, .16)';
    ctx.beginPath();
    ctx.ellipse(0, 3, 23, 8.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ece0c6';
    ctx.fillRect(-17, -17, 34, 17);
    ctx.fillStyle = '#d6c8ab';
    ctx.fillRect(-17, -17, 34, 2.2);
    // قماش مشدود على عواميد، الحرف بيدلدل
    ctx.strokeStyle = '#8a6a44';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-19, 0);
    ctx.lineTo(-19, -18);
    ctx.moveTo(19, 0);
    ctx.lineTo(19, -18);
    ctx.stroke();
    ctx.fillStyle = '#3f8f8a';
    ctx.beginPath();
    ctx.moveTo(-22, -24);
    ctx.lineTo(22, -24);
    ctx.quadraticCurveTo(14, -20 + sway, 6, -21.4);
    ctx.quadraticCurveTo(-6, -22.8 + sway, -22, -19.6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, .28)';
    ctx.beginPath();
    ctx.moveTo(-22, -24);
    ctx.lineTo(-6, -24);
    ctx.lineTo(-8, -20.6);
    ctx.lineTo(-22, -19.6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(40, 90, 86, .5)';
    ctx.lineWidth = 0.8;
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.moveTo(i * 8, -24);
      ctx.quadraticCurveTo(i * 8 + 2, -21.5, i * 8, -20.4 + Math.abs(i) * 0.4);
      ctx.stroke();
    }
    // باب وواجهة
    ctx.fillStyle = '#7a5632';
    ctx.fillRect(-5, -11, 10, 11);
    ctx.fillStyle = 'rgba(255, 250, 235, .45)';
    ctx.fillRect(-5, -11, 2.2, 11);
    // صناديق بضاعة قصاد الدكان
    ctx.fillStyle = '#c79a63';
    ctx.fillRect(-16, -6, 9, 6);
    ctx.fillRect(-16, -10, 9, 4);
    ctx.fillStyle = '#a87b47';
    ctx.fillRect(-16, -10, 9, 1.6);
    ctx.fillRect(-16, -6, 9, 1.4);
    ctx.fillStyle = '#c8674a';
    ctx.beginPath();
    ctx.arc(12, -8, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7ea254';
    ctx.beginPath();
    ctx.arc(16, -6.4, 2.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 1) {
    // دكان بمظلة مخططة وعربية جنبه
    ctx.fillStyle = 'rgba(58, 42, 24, .16)';
    ctx.beginPath();
    ctx.ellipse(0, 3, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8dcc2';
    ctx.fillRect(-12, -16, 24, 16);
    ctx.fillStyle = '#d6c8ab';
    ctx.fillRect(-12, -16, 24, 2.2);
    ctx.fillStyle = '#7a5632';
    ctx.fillRect(-4, -10, 8, 10);
    ctx.fillStyle = '#c8674a';
    ctx.fillRect(-8, -15, 16, 4.4);
    ctx.fillStyle = 'rgba(255, 255, 255, .7)';
    ctx.fillRect(-5.6, -13.6, 4.4, 1.1);
    ctx.fillRect(-0.2, -13.6, 3.6, 1.1);
    const span = 34;
    const stripes = 5;
    const w = span / stripes;
    for (let i = 0; i < stripes; i += 1) {
      ctx.fillStyle = i % 2 ? '#f7ecd6' : '#c8674a';
      const x0 = -span / 2 + i * w;
      const s0 = sway * (i / (stripes - 1));
      const s1 = sway * ((i + 1) / (stripes - 1));
      ctx.beginPath();
      ctx.moveTo(x0, -16 + s0);
      ctx.lineTo(x0 + w, -16 + s1);
      ctx.lineTo(x0 + w, -22 + s1);
      ctx.lineTo(x0, -22 + s0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(58, 42, 24, .15)';
    ctx.beginPath();
    ctx.ellipse(0, -15.6 + sway * 0.5, 17, 1.7, 0, 0, Math.PI * 2);
    ctx.fill();
    // منضدة على اليمين
    ctx.fillStyle = '#b98b52';
    ctx.fillRect(8, -6, 11, 6);
    ctx.fillStyle = '#9a6f3c';
    ctx.fillRect(8, -2, 11, 1.8);
    ctx.fillStyle = '#d8b071';
    ctx.beginPath();
    ctx.arc(12, -7.4, 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // دكان بباب مقوّس ولافتة معلّقة بتتحرك
    ctx.fillStyle = 'rgba(58, 42, 24, .16)';
    ctx.beginPath();
    ctx.ellipse(0, 3, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e6d9bf';
    ctx.fillRect(-12, -16, 24, 16);
    ctx.fillStyle = '#cfc0a2';
    ctx.fillRect(-12, -16, 24, 2.2);
    // باب مقوّس
    ctx.fillStyle = '#5f4126';
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(-5, -8);
    ctx.quadraticCurveTo(0, -13, 5, -8);
    ctx.lineTo(5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 250, 235, .4)';
    ctx.fillRect(-4.2, -6, 1.8, 6);
    ctx.fillStyle = '#d8b44a';
    ctx.beginPath();
    ctx.arc(2.4, -5, 0.9, 0, Math.PI * 2);
    ctx.fill();
    // مظلة صغيرة فوق الباب
    ctx.fillStyle = '#c9a13f';
    ctx.beginPath();
    ctx.moveTo(-10, -14);
    ctx.lineTo(10, -14);
    ctx.lineTo(7, -18);
    ctx.lineTo(-7, -18);
    ctx.closePath();
    ctx.fill();
    // لافتة معلّقة على كتيفة
    const swing = Math.sin(t * 2.2 + 1.3) * 0.16;
    ctx.save();
    ctx.translate(13, -15);
    ctx.rotate(swing);
    ctx.strokeStyle = '#7a5632';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 3.4);
    ctx.stroke();
    ctx.fillStyle = '#2f6f6b';
    ctx.fillRect(-4.4, 3.4, 8.8, 6.4);
    ctx.fillStyle = 'rgba(255, 255, 255, .8)';
    ctx.fillRect(-3, 5.2, 5.4, 1.2);
    ctx.fillRect(-3, 7.4, 3.6, 1);
    ctx.restore();
    // دكة وجرار
    ctx.fillStyle = '#b98b52';
    ctx.fillRect(-17, -4, 6, 4);
    ctx.fillStyle = '#c4713f';
    ctx.beginPath();
    ctx.ellipse(-21, -2.4, 2.4, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // صاحب الدكان واقف على الباب
  const bob = Math.sin(t * 1.2 + kind) * 0.5;
  drawWalker(ctx, x + (kind === 0 ? 8 : -8), y + 4 + bob, Math.PI / 2, kind === 2 ? '#b6563f' : '#cfb691', kind === 2 ? -1 : 1, 0.05);

  if (kind === 1) {
    // عربية وحمار واقفين جنب الدكان — غامقين عشان ما يختلطوش بالرمل
    drawDonkeyCart(ctx, x - 27, y + 7, 0, 1, '#5f4c3a', 0.03);
  }
}

// لمعة عملة فوق السوق
export function drawCoinGlint(ctx, x, y, p, k = 1) {
  const a = 1 - p;
  if (a <= 0) return;
  const rise = p * 18 * k;
  ctx.fillStyle = `rgba(226, 178, 74, ${0.95 * a})`;
  ctx.beginPath();
  ctx.ellipse(x, y - rise, 3.2 * k, 3.2 * k, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `rgba(255, 245, 200, ${0.9 * a})`;
  ctx.beginPath();
  ctx.ellipse(x - 0.8 * k, y - rise - 0.8 * k, 1.3 * k, 1.3 * k, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawTapMark(ctx, x, y, p, k = 1) {
  const a = 1 - p;
  if (a <= 0) return;
  // لمسة على بلاطة مش بتتغيّر: معيّن بيفتح ويخفّ + نقطة في النص، مختلف عن غبار البناء
  const sc = 0.78 + p * 0.42;
  const hw = 32 * sc * k;
  const hh = 16 * sc * k;
  const diamond = () => {
    ctx.beginPath();
    ctx.moveTo(x - hw, y);
    ctx.lineTo(x, y - hh);
    ctx.lineTo(x + hw, y);
    ctx.lineTo(x, y + hh);
    ctx.closePath();
  };
  // هالة فاتحة تحت الخط الغامق عشان تبان على الرملة وعلى البيت
  ctx.strokeStyle = `rgba(255, 251, 238, ${0.68 * a})`;
  ctx.lineWidth = 3.6 * k;
  diamond();
  ctx.stroke();
  ctx.strokeStyle = `rgba(64, 45, 25, ${0.55 * a})`;
  ctx.lineWidth = 1.7 * k;
  diamond();
  ctx.stroke();
  ctx.fillStyle = `rgba(255, 251, 238, ${0.6 * a})`;
  ctx.beginPath();
  ctx.arc(x, y, (2.6 - 1.8 * p) * k, 0, Math.PI * 2);
  ctx.fill();
}

export function drawDustPuff(ctx, x, y, p, seed, k = 1) {
  const a = 1 - p;
  if (a <= 0) return;
  // نافورة تراب: مقاسها ثابت على الشاشة مهما كان الزوم، عشان تبان على الموبايل
  const rx = (13 + p * 21) * k;
  // سحابة فاتحة فوق الرملة
  ctx.fillStyle = `rgba(252, 246, 230, ${0.62 * a})`;
  ctx.beginPath();
  ctx.ellipse(x, y - p * 7 * k, rx * 0.82, rx * 0.38, 0, 0, Math.PI * 2);
  ctx.fill();
  // حد رفيع بيختفي بسرعة، عشان يبان كتراب مش كحفرة
  ctx.strokeStyle = `rgba(104, 72, 38, ${0.5 * a * a})`;
  ctx.lineWidth = (1 + 0.8 * a) * k;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, rx * 0.46, 0, 0, Math.PI * 2);
  ctx.stroke();
  // حبيبات طايرة لفوق
  for (let i = 0; i < 9; i++) {
    const ang = seed + i * 1.12;
    const r = (5 + p * 17) * k;
    const gx = x + Math.cos(ang) * r;
    const gy = y + Math.sin(ang) * r * 0.42 - p * 15 * k;
    const light = i % 3 === 0;
    ctx.fillStyle = light ? `rgba(255, 250, 236, ${0.8 * a})` : `rgba(96, 66, 34, ${0.6 * a})`;
    ctx.beginPath();
    ctx.arc(gx, gy, (1.2 + 0.7 * a) * k, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** فراشة فوق الزرع: جناحين بيتفتحوا ويقفلوا، وطيران متعرّج. */
export function drawButterfly(ctx, x, y, t, seed, color) {
  const px = x + Math.sin(t * 0.9 + seed) * 7;
  const py = y + Math.sin(t * 2.6 + seed * 1.3) * 2.4 - 7;
  const flap = Math.abs(Math.sin(t * 11 + seed * 2.1));
  ctx.strokeStyle = 'rgba(52, 38, 24, .38)';
  ctx.lineWidth = 0.6;
  ctx.fillStyle = color;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(px + 1.6 * sd, py - 0.5, 1.9 + flap * 1.2, 2.4, sd * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(48, 34, 20, .6)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(px, py - 2.4);
  ctx.lineTo(px, py + 2.4);
  ctx.stroke();
     }
