(() => {
  'use strict';
  // Illustrative amounts in tomans only. Replace with the fabricator's own rates.
  const rates = {
    sample: true,
    // Per linear metre of PVC and steel.
    profile: {
      standard: { frame: 310000, sash: 350000, mullion: 340000, steel: 95000 },
      plus:     { frame: 395000, sash: 440000, mullion: 430000, steel: 120000 }
    },
    finish: { white: 1, anthracite: 1.24, wood: 1.32 }, // PVC only
    // Per square metre of gross opening, including allowance for cutting.
    glass: { double: 890000, triple: 1370000, frosted: 1120000 },
    installation: 310000,
    // One hardware set per moving leaf.
    hardware: {
      window: { fixed: 0, hinged: 950000, sliding: 1280000 },
      door:   { hinged: 1760000, sliding: 2100000 }
    }
  };
  const has = (table, key) => typeof key === 'string' && Object.hasOwn(table, key);
  const validCm = n => Number.isFinite(n) && n >= 30 && n <= 600;

  function calculate(input) {
    if (!input || typeof input !== 'object') return null;
    const { kind, width, height, qty, opening, leaves, operable, finish, glass, profile, install } = input;
    if (!validCm(width) || !validCm(height) || !Number.isInteger(qty) || qty < 1 || qty > 99 ||
        !Number.isInteger(leaves) || leaves < 1 || leaves > 4 ||
        !Number.isInteger(operable) || operable > leaves ||
        (opening === 'fixed' ? operable !== 0 : operable < 1 || operable > 2) ||
        (opening === 'sliding' && leaves < 2) ||
        !has(rates.hardware, kind) || !has(rates.hardware[kind], opening) ||
        !has(rates.finish, finish) || !has(rates.glass, glass) ||
        !has(rates.profile, profile) || typeof install !== 'boolean') return null;

    const area = width * height / 10000;
    const perimeter = 2 * (width + height) / 100;
    // Equal-width leaves. Each shared vertical divider is counted once.
    const dividers = (leaves - 1) * height / 100;
    const sashes = operable * 2 * (width / leaves + height) / 100;
    const p = rates.profile[profile];
    const pvc = perimeter * p.frame + dividers * p.mullion + sashes * p.sash;
    const steel = (perimeter + dividers + sashes) * p.steel;
    const frame = Math.round(pvc * rates.finish[finish] + steel);
    const glazing = Math.round(area * rates.glass[glass]);
    const hardware = Math.round(operable * rates.hardware[kind][opening]);
    const installation = install ? Math.round(area * rates.installation) : 0;
    const unit = frame + glazing + hardware + installation;
    return { area, frame, glazing, hardware, installation, unit, total: unit * qty };
  }

  globalThis.HWPrice = Object.freeze({ sample: rates.sample, calculate });
})();
