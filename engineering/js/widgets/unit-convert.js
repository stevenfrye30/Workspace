/* Unit converter: length, force, pressure, torque, power — the mixed-unit
   conversions engineering problems actually use. Conversion factors are
   standard (exact where exact, otherwise to 4 significant figures). */

import { esc } from '../format.js';
import { widgetCSS } from '../widget-css.js';

widgetCSS('instrument');

const GROUPS = {
  length: { label: 'Length', units: [
    { u: 'mm', f: 1 }, { u: 'cm', f: 10 }, { u: 'm', f: 1000 },
    { u: 'in', f: 25.4 }, { u: 'ft', f: 304.8 }
  ] },
  force: { label: 'Force', units: [
    { u: 'N', f: 1 }, { u: 'kN', f: 1000 },
    { u: 'lbf', f: 4.448 }, { u: 'kgf', f: 9.807 }
  ] },
  pressure: { label: 'Pressure', units: [
    { u: 'Pa', f: 1 }, { u: 'kPa', f: 1000 }, { u: 'bar', f: 100000 },
    { u: 'psi', f: 6895 }, { u: 'atm', f: 101325 }
  ] },
  torque: { label: 'Torque', units: [
    { u: 'N·m', f: 1 }, { u: 'ft·lb', f: 1.356 }, { u: 'in·lb', f: 0.1130 }
  ] },
  power: { label: 'Power', units: [
    { u: 'W', f: 1 }, { u: 'kW', f: 1000 }, { u: 'hp', f: 745.7 }
  ] }
};

function n(x) {
  if (!isFinite(x)) return '—';
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a < 1e-4 || a >= 1e7) return x.toExponential(3);
  return String(parseFloat(x.toPrecision(5)));
}

function opts(units, sel) {
  return units.map(function (o) {
    return '<option' + (o.u === sel ? ' selected' : '') + '>' + esc(o.u) + '</option>';
  }).join('');
}

export function block() {
  const groupTabs = Object.keys(GROUPS).map(function (k, i) {
    return '<button class="u-tab' + (i === 0 ? ' on' : '') + '" type="button" data-group="' + k + '">' +
      esc(GROUPS[k].label) + '</button>';
  }).join('');

  const panes = Object.keys(GROUPS).map(function (k, i) {
    const grp = GROUPS[k];
    return '<div class="u-pane' + (i === 0 ? ' on' : '') + '" data-group="' + k + '">' +
      '<div class="st-row">' +
        '<input class="u-input" id="uc-' + k + '-val" type="number" step="any" value="1">' +
        '<select class="u-select" id="uc-' + k + '-from">' + opts(grp.units, grp.units[0].u) + '</select>' +
        '<span aria-hidden="true">=</span>' +
        '<select class="u-select" id="uc-' + k + '-to">' + opts(grp.units, grp.units[1] ? grp.units[1].u : grp.units[0].u) + '</select>' +
      '</div>' +
      '<div class="st-out" id="uc-' + k + '-out"></div>' +
    '</div>';
  }).join('');

  return '<section class="block" id="unitconv">' +
    '<div class="block-head"><h2>Unit Converter</h2><span class="tag">Instrument</span>' +
    '<p>Length, force, pressure, torque, and power.</p></div>' +
    '<div class="u-tabs" id="ucTabs">' + groupTabs + '</div>' +
    panes +
    '</section>';
}

export function init() {
  const root = document.getElementById('unitconv');
  if (!root) return;
  const g = function (id) { return root.querySelector('#' + id); };

  const tabs = root.querySelectorAll('#ucTabs .u-tab');
  const panes = root.querySelectorAll('.u-pane');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      const name = t.getAttribute('data-group');
      tabs.forEach(function (x) { x.classList.toggle('on', x === t); });
      panes.forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-group') === name); });
    });
  });

  Object.keys(GROUPS).forEach(function (k) {
    const grp = GROUPS[k];
    const valEl = g('uc-' + k + '-val'), fromEl = g('uc-' + k + '-from'), toEl = g('uc-' + k + '-to'), out = g('uc-' + k + '-out');
    function factorOf(u) { return (grp.units.find(function (x) { return x.u === u; }) || grp.units[0]).f; }
    function solve() {
      const v = parseFloat(valEl.value);
      if (isNaN(v)) { out.innerHTML = '<div class="st-hint">Enter a number.</div>'; return; }
      const base = v * factorOf(fromEl.value);
      const result = base / factorOf(toEl.value);
      out.innerHTML = '<div class="st-step"><div class="st-h">Result</div><p>' +
        n(v) + ' ' + esc(fromEl.value) + ' = <b class="st-ans">' + n(result) + ' ' + esc(toEl.value) + '</b></p></div>';
    }
    [valEl, fromEl, toEl].forEach(function (el) { el.addEventListener('input', solve); el.addEventListener('change', solve); });
    solve();
  });
}
