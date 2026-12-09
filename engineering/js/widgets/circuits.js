/* Circuit calculators: Ohm's law, voltage divider, series/parallel
   resistors, and LED series-resistor sizing.

   One module serves two rooms with different tab subsets (same pattern as
   Science Lab's widgets/chemistry.js): Electronics gets ohm/divider/
   seriesparallel, Arduino & Raspberry Pi gets led. opts.tabs picks which. */

import { esc } from '../format.js';
import { widgetCSS } from '../widget-css.js';

widgetCSS('instrument');

const ALL_TABS = [
  { id: 'ohm', label: "Ohm's Law" },
  { id: 'divider', label: 'Voltage Divider' },
  { id: 'seriesparallel', label: 'Series / Parallel R' },
  { id: 'led', label: 'LED Resistor' }
];

function n(x, sig) {
  if (!isFinite(x)) return '—';
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a < 1e-4 || a >= 1e7) return x.toExponential(3);
  return String(parseFloat(x.toPrecision(sig || 4)));
}

/* Nearest standard E12 resistor value, for the LED tab's suggestion. */
const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
function nearestStandardR(r) {
  if (!isFinite(r) || r <= 0) return null;
  const decade = Math.pow(10, Math.floor(Math.log10(r)));
  let best = null, bestDiff = Infinity;
  [decade / 10, decade, decade * 10].forEach(function (d) {
    E12.forEach(function (v) {
      const val = v * d / 10;
      const diff = Math.abs(val - r);
      if (diff < bestDiff) { bestDiff = diff; best = val; }
    });
  });
  return best;
}

export function block(opts) {
  const tabs = (opts && opts.tabs) || ALL_TABS.map(function (t) { return t.id; });
  const shown = ALL_TABS.filter(function (t) { return tabs.indexOf(t.id) >= 0; });
  const first = shown[0] ? shown[0].id : '';

  const tabBtns = shown.map(function (t, i) {
    return '<button class="u-tab' + (i === 0 ? ' on' : '') + '" type="button" data-pane="' +
      t.id + '">' + esc(t.label) + '</button>';
  }).join('');

  let panes = '';

  if (tabs.indexOf('ohm') >= 0) {
    panes += '<div class="u-pane' + (first === 'ohm' ? ' on' : '') + '" data-pane="ohm">' +
      '<p class="tc-hint">Leave <b>exactly one</b> of V, I or R empty and it solves for that one.</p>' +
      '<div class="st-row"><label class="tc-lab">Voltage V (volts)</label><input class="u-input" id="cOhmV" type="number" step="any" value="9"></div>' +
      '<div class="st-row"><label class="tc-lab">Current I (amps)</label><input class="u-input" id="cOhmI" type="number" step="any" placeholder="leave blank to solve"></div>' +
      '<div class="st-row"><label class="tc-lab">Resistance R (ohms)</label><input class="u-input" id="cOhmR" type="number" step="any" value="470"></div>' +
      '<div class="st-out" id="cOhmOut"></div>' +
      '</div>';
  }

  if (tabs.indexOf('divider') >= 0) {
    panes += '<div class="u-pane' + (first === 'divider' ? ' on' : '') + '" data-pane="divider">' +
      '<p class="tc-hint">R1 sits between V<sub>in</sub> and the output node; R2 sits between the output node and ground.</p>' +
      '<div class="st-row"><label class="tc-lab">V<sub>in</sub> (volts)</label><input class="u-input" id="cDivVin" type="number" step="any" value="5"></div>' +
      '<div class="st-row"><label class="tc-lab">R1 (ohms)</label><input class="u-input" id="cDivR1" type="number" step="any" value="10000"></div>' +
      '<div class="st-row"><label class="tc-lab">R2 (ohms)</label><input class="u-input" id="cDivR2" type="number" step="any" value="10000"></div>' +
      '<div class="st-out" id="cDivOut"></div>' +
      '</div>';
  }

  if (tabs.indexOf('seriesparallel') >= 0) {
    panes += '<div class="u-pane' + (first === 'seriesparallel' ? ' on' : '') + '" data-pane="seriesparallel">' +
      '<p class="tc-hint">Comma- or space-separated resistor values, in ohms.</p>' +
      '<div class="st-row"><label class="tc-lab">Resistors</label><input class="u-input" id="cSpList" type="text" style="width:16rem" value="220, 330, 1000"></div>' +
      '<div class="u-tabs" id="cSpMode">' +
        '<button class="u-tab on" type="button" data-mode="series">Series</button>' +
        '<button class="u-tab" type="button" data-mode="parallel">Parallel</button>' +
      '</div>' +
      '<div class="st-out" id="cSpOut"></div>' +
      '</div>';
  }

  if (tabs.indexOf('led') >= 0) {
    panes += '<div class="u-pane' + (first === 'led' ? ' on' : '') + '" data-pane="led">' +
      '<p class="tc-hint">Sizes the resistor that drops the extra voltage and limits current to a safe target.</p>' +
      '<div class="st-row"><label class="tc-lab">Supply voltage (V)</label><input class="u-input" id="cLedVs" type="number" step="any" value="5"></div>' +
      '<div class="st-row"><label class="tc-lab">LED forward voltage (V)</label><input class="u-input" id="cLedVf" type="number" step="any" value="2.0">' +
        '<span class="u-sym">red/yellow ≈ 1.8–2.2 · green ≈ 2.0–3.2 · blue/white ≈ 2.8–3.4</span></div>' +
      '<div class="st-row"><label class="tc-lab">Target current (mA)</label><input class="u-input" id="cLedI" type="number" step="any" value="20">' +
        '<span class="u-sym">20 mA is a common safe default for a standard 5 mm LED</span></div>' +
      '<div class="st-out" id="cLedOut"></div>' +
      '</div>';
  }

  return '<section class="block" id="circuits">' +
    '<div class="block-head"><h2>Circuit Calculators</h2><span class="tag">Instrument</span>' +
    '<p>Pick a tool below.</p></div>' +
    '<div class="u-tabs" id="cTabs">' + tabBtns + '</div>' +
    panes +
    '</section>';
}

export function init() {
  const root = document.getElementById('circuits');
  if (!root) return;
  const g = function (id) { return root.querySelector('#' + id); };

  const tabs = root.querySelectorAll('#cTabs .u-tab');
  const panes = root.querySelectorAll('.u-pane');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      const name = t.getAttribute('data-pane');
      tabs.forEach(function (x) { x.classList.toggle('on', x === t); });
      panes.forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-pane') === name); });
    });
  });

  const hint = function (msg) { return '<div class="st-hint">' + msg + '</div>'; };
  const step = function (title, inner) {
    return '<div class="st-step"><div class="st-h">' + esc(title) + '</div>' + inner + '</div>';
  };

  /* ── Ohm's law ─────────────────────────────────────────────── */
  if (g('cOhmV')) {
    const out = g('cOhmOut');
    function solve() {
      const raw = { V: g('cOhmV').value.trim(), I: g('cOhmI').value.trim(), R: g('cOhmR').value.trim() };
      const blanks = Object.keys(raw).filter(function (k) { return raw[k] === ''; });
      if (blanks.length === 0) { out.innerHTML = hint('Clear one of V, I or R and it will solve for it.'); return; }
      if (blanks.length > 1) { out.innerHTML = hint('Leave only one box empty.'); return; }
      const num = {};
      Object.keys(raw).forEach(function (k) { if (raw[k] !== '') num[k] = parseFloat(raw[k]); });
      if (Object.keys(num).some(function (k) { return isNaN(num[k]); })) { out.innerHTML = hint('Fill the other boxes with numbers.'); return; }
      const unknown = blanks[0];
      let V = num.V, I = num.I, R = num.R, line, ans;
      if (unknown === 'V') { V = I * R; line = 'V = I × R = ' + n(I) + ' × ' + n(R); ans = n(V) + ' V'; }
      else if (unknown === 'I') { I = V / R; line = 'I = V / R = ' + n(V) + ' / ' + n(R); ans = n(I) + ' A'; }
      else { R = V / I; line = 'R = V / I = ' + n(V) + ' / ' + n(I); ans = n(R) + ' Ω'; }
      const P = V * I;
      out.innerHTML = step('Solve', '<ul><li>' + line + '</li><li><b class="st-ans">' + ans + '</b></li></ul>') +
        step('Power', '<p>P = V × I = ' + n(V) + ' × ' + n(I) + ' = <b class="st-ans">' + n(P) + ' W</b></p>');
    }
    ['cOhmV', 'cOhmI', 'cOhmR'].forEach(function (id) { g(id).addEventListener('input', solve); });
    solve();
  }

  /* ── Voltage divider ───────────────────────────────────────── */
  if (g('cDivVin')) {
    const out = g('cDivOut');
    function solve() {
      const vin = parseFloat(g('cDivVin').value), r1 = parseFloat(g('cDivR1').value), r2 = parseFloat(g('cDivR2').value);
      if (isNaN(vin) || isNaN(r1) || isNaN(r2) || r1 + r2 === 0) { out.innerHTML = hint('Enter Vin, R1 and R2.'); return; }
      const vout = vin * r2 / (r1 + r2);
      out.innerHTML = step('Solve', '<ul><li>V<sub>out</sub> = V<sub>in</sub> × R2 / (R1 + R2) = ' +
        n(vin) + ' × ' + n(r2) + ' / (' + n(r1) + ' + ' + n(r2) + ')</li>' +
        '<li><b class="st-ans">' + n(vout) + ' V</b></li></ul>');
    }
    ['cDivVin', 'cDivR1', 'cDivR2'].forEach(function (id) { g(id).addEventListener('input', solve); });
    solve();
  }

  /* ── Series / parallel ─────────────────────────────────────── */
  if (g('cSpList')) {
    const out = g('cSpOut');
    let mode = 'series';
    root.querySelectorAll('#cSpMode .u-tab').forEach(function (t) {
      t.addEventListener('click', function () {
        mode = t.getAttribute('data-mode');
        root.querySelectorAll('#cSpMode .u-tab').forEach(function (x) { x.classList.toggle('on', x === t); });
        solve();
      });
    });
    function solve() {
      const vals = g('cSpList').value.split(/[\s,]+/).map(function (s) { return parseFloat(s); }).filter(function (v) { return !isNaN(v) && v > 0; });
      if (vals.length < 1) { out.innerHTML = hint('Enter one or more positive resistor values.'); return; }
      let req, line;
      if (mode === 'series') {
        req = vals.reduce(function (a, b) { return a + b; }, 0);
        line = 'R_eq = ' + vals.map(n).join(' + ');
      } else {
        const sum = vals.reduce(function (a, b) { return a + 1 / b; }, 0);
        req = 1 / sum;
        line = '1/R_eq = ' + vals.map(function (v) { return '1/' + n(v); }).join(' + ');
      }
      out.innerHTML = step(mode === 'series' ? 'Series' : 'Parallel',
        '<ul><li>' + line + '</li><li><b class="st-ans">R_eq ≈ ' + n(req) + ' Ω</b></li></ul>');
    }
    g('cSpList').addEventListener('input', solve);
    solve();
  }

  /* ── LED resistor ──────────────────────────────────────────── */
  if (g('cLedVs')) {
    const out = g('cLedOut');
    function solve() {
      const vs = parseFloat(g('cLedVs').value), vf = parseFloat(g('cLedVf').value), iMa = parseFloat(g('cLedI').value);
      if (isNaN(vs) || isNaN(vf) || isNaN(iMa) || iMa <= 0) { out.innerHTML = hint('Enter supply voltage, LED forward voltage, and target current.'); return; }
      if (vs <= vf) { out.innerHTML = hint('Supply voltage must be greater than the LED\'s forward voltage, or no resistor can make this safe.'); return; }
      const i = iMa / 1000;
      const r = (vs - vf) / i;
      const std = nearestStandardR(r);
      const p = (vs - vf) * i;
      out.innerHTML =
        step('Solve', '<ul>' +
          '<li>R = (V<sub>supply</sub> − V<sub>f</sub>) / I = (' + n(vs) + ' − ' + n(vf) + ') / ' + n(i) + '</li>' +
          '<li><b class="st-ans">' + n(r) + ' Ω</b> exactly</li>' +
          (std ? '<li>Nearest common value: <b class="st-ans">' + n(std) + ' Ω</b></li>' : '') +
          '</ul>') +
        step('Resistor power rating', '<ul>' +
          '<li>P = (V<sub>supply</sub> − V<sub>f</sub>) × I = ' + n((vs - vf)) + ' × ' + n(i) + ' = <b>' + n(p) + ' W</b></li>' +
          '<li>A standard ¼ W (0.25 W) resistor is fine ' + (p > 0.2 ? 'but leaves little margin here — consider a ½ W' : 'with margin to spare') + '.</li>' +
          '</ul>');
    }
    ['cLedVs', 'cLedVf', 'cLedI'].forEach(function (id) { g(id).addEventListener('input', solve); });
    solve();
  }
}
