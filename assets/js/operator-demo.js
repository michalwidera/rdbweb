// Interlace (#) and sum (+) demos on /interlace/ and /sum/ (EN and PL).
//
// Exact arithmetic, as in the engine (src/include/SOperations.hpp in retractordb): every interval
// is a reduced fraction of BigInts, so no floating-point rounding can pick a wrong element.
//   interlace: Delta_c = Delta1*Delta2 / (Delta1+Delta2); output n takes B[n - floor(n*z)] when
//              floor(n*z) == floor((n+1)*z), else A[floor(n*z)], z = Delta2 / (Delta1+Delta2) - Hash.
//   sum:       Delta_c = min(Delta1, Delta2); the slower stream is read at floor(n*Delta_c/Delta_slow) - Add.
//
// Markup: a [data-op-demo="interlace|sum"] root with inputs [data-field="seq-a|seq-b|rate-a|rate-b"],
// a [data-run] button, [data-out="result|summary|grid|error"] and messages in data-msg-* attributes.
// User input is written with textContent only.
(function () {
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function reduce(n, d) { var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function fmt(r) { return r.d === 1n ? String(r.n) : r.n + '/' + r.d; }

  function parseDecimal(s) {
    var m = /^(\d*)(?:\.(\d*))?$/.exec(s);
    if (!m || (m[1] + (m[2] || '')) === '') return null;
    var frac = m[2] || '';
    return { n: BigInt((m[1] || '0') + frac), d: BigInt('1' + '0'.repeat(frac.length)) };
  }

  // Throws 'invalid' or 'positive'; the caller turns the code into a localized message.
  function parseRational(str) {
    var parts = str.trim().split('/');
    if (parts.length > 2) throw { code: 'invalid' };
    var num = parseDecimal(parts[0].trim());
    var den = parts.length === 2 ? parseDecimal(parts[1].trim()) : { n: 1n, d: 1n };
    if (!num || !den || den.n === 0n) throw { code: 'invalid' };
    var r = reduce(num.n * den.d, num.d * den.n);
    if (r.n === 0n) throw { code: 'positive' };
    return r;
  }

  function parseSequence(str) {
    var items = str.split(',').map(function (s) { return s.trim(); }).filter(function (s) { return s !== ''; });
    if (items.length === 0) throw { code: 'empty' };
    return items;
  }

  // Each output cell names the element it carries: {a: index} and/or {b: index}.
  function interlace(lenA, lenB, r1, r2) {
    var right = r2.n * r1.d, total = r1.n * r2.d + right;
    var leftCount = function (i) { return Number(BigInt(i) * right / total); };
    var cells = [];
    for (var i = 0; ; i++) {
      var lc = leftCount(i);
      if (lc === leftCount(i + 1)) {
        if (i - lc >= lenB) break;
        cells.push({ b: i - lc });
      } else {
        if (lc >= lenA) break;
        cells.push({ a: lc });
      }
    }
    return { rc: reduce(r1.n * r2.n, total), cells: cells };
  }

  function sum(lenA, lenB, r1, r2) {
    var firstFaster = r1.n * r2.d <= r2.n * r1.d;
    var rc = firstFaster ? r1 : r2, slow = firstFaster ? r2 : r1;
    var num = rc.n * slow.d, den = rc.d * slow.n;
    var cells = [];
    for (var i = 0; ; i++) {
      var j = Number(BigInt(i) * num / den);
      var a = firstFaster ? i : j, b = firstFaster ? j : i;
      if (a >= lenA || b >= lenB) break;
      cells.push({ a: a, b: b });
    }
    return { rc: rc, cells: cells };
  }

  function el(cls, text) {
    var d = document.createElement('div');
    if (cls) d.className = cls;
    if (text !== undefined) d.textContent = text;
    return d;
  }

  function rowLabel(name, sub) {
    var d = el('tg-l'), b = document.createElement('b'), s = document.createElement('span');
    b.textContent = name;
    s.textContent = sub;
    d.appendChild(b);
    d.appendChild(s);
    return d;
  }

  // Rows: n, t = n*Delta_c, A, B, result. In sum a value repeated from the previous tick is "held".
  function buildGrid(op, A, B, r1, r2, res) {
    var cells = res.cells, n = cells.length, colMin = op === 'sum' ? 72 : 52;
    var grid = el('tg');
    grid.style.gridTemplateColumns = '110px repeat(' + n + ', minmax(' + colMin + 'px, 1fr))';
    grid.style.minWidth = (110 + n * (colMin + 4)) + 'px';

    grid.appendChild(el('tg-h tg-n', 'n'));
    cells.forEach(function (c, i) { grid.appendChild(el('tg-h', String(i))); });
    grid.appendChild(el('tg-h tg-n', 't = n\u00b7\u0394c'));
    cells.forEach(function (c, i) { grid.appendChild(el('tg-h', fmt(reduce(res.rc.n * BigInt(i), res.rc.d)))); });

    [['a', 'A', '\u03941 = ' + fmt(r1), A, 'in-a'], ['b', 'B', '\u03942 = ' + fmt(r2), B, 'in-b']].forEach(function (row) {
      var key = row[0], values = row[3];
      grid.appendChild(rowLabel(row[1], row[2]));
      cells.forEach(function (c, i) {
        if (c[key] === undefined) { grid.appendChild(el('tg-c')); return; }
        var held = i > 0 && cells[i - 1][key] === c[key];
        grid.appendChild(el('tg-c ' + row[4] + (held ? ' held' : ''), values[c[key]]));
      });
    });

    grid.appendChild(rowLabel(op === 'sum' ? 'A + B' : 'A # B', '\u0394c = ' + fmt(res.rc)));
    cells.forEach(function (c) {
      var text = op === 'sum' ? '(' + A[c.a] + ', ' + B[c.b] + ')' : (c.a !== undefined ? A[c.a] : B[c.b]);
      grid.appendChild(el('tg-c out', text));
    });
    return grid;
  }

  function setup(root) {
    var op = root.getAttribute('data-op-demo');
    var field = function (name) { return root.querySelector('[data-field="' + name + '"]'); };
    var out = function (name) { return root.querySelector('[data-out="' + name + '"]'); };
    var msg = function (code) { return root.getAttribute('data-msg-' + code); };

    function run() {
      var result = out('result'), error = out('error');
      error.textContent = '';
      var step = 'seq-a';
      try {
        var A = parseSequence(field('seq-a').value);
        step = 'seq-b';
        var B = parseSequence(field('seq-b').value);
        step = 'rate-a';
        var r1 = parseRational(field('rate-a').value);
        step = 'rate-b';
        var r2 = parseRational(field('rate-b').value);
      } catch (e) {
        if (!e || !e.code) throw e;
        result.hidden = true;
        error.textContent = msg(e.code) + ' ' + (e.code === 'empty' ? field(step).labels[0].textContent : field(step).value);
        return;
      }
      var res = (op === 'sum' ? sum : interlace)(A.length, B.length, r1, r2);
      out('summary').textContent = '\u03941 = ' + fmt(r1) + ' \u00b7 \u03942 = ' + fmt(r2) + ' \u00b7 \u0394c = ' + fmt(res.rc);
      var grid = out('grid');
      grid.textContent = '';
      grid.appendChild(buildGrid(op, A, B, r1, r2, res));
      result.hidden = false;
    }

    root.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); run(); });
    root.querySelector('[data-run]').addEventListener('click', run);
    root.querySelectorAll('input').forEach(function (input) { input.addEventListener('input', run); });
    run();
  }

  window.rdbOperators = { parseRational: parseRational, fmt: fmt, interlace: interlace, sum: sum };
  document.querySelectorAll('[data-op-demo]').forEach(setup);
})();
