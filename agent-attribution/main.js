/* Agent Attribution project page: animations and interactive figures. No dependencies. */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(id) { return document.getElementById(id); }
  function svg(tag, attrs, parent) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function seg(p, a, b) { return clamp01((p - a) / (b - a)); }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function rnd(seed) { // small deterministic PRNG so the art looks the same on every load
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function hex(r, n) { var s = ''; for (var i = 0; i < n; i++) s += '0123456789abcdef'[Math.floor(r() * 16)]; return s; }

  /* Run a frame loop only while the element is on screen and the tab is visible. */
  function loopWhileVisible(el, frame) {
    var visible = false, raf = 0, last = 0, t = 0;
    function tick(now) {
      if (!visible || document.hidden) { raf = 0; return; }
      if (last) t += Math.min(now - last, 64);
      last = now;
      frame(t);
      raf = requestAnimationFrame(tick);
    }
    function start() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start();
      }, { threshold: 0.05 }).observe(el);
    } else { visible = true; start(); }
    document.addEventListener('visibilitychange', function () { if (!document.hidden && visible) start(); });
  }

  /* ================= Canary trace at a glance (solution overview) ================= */
  (function glance() {
    var art = $('glanceArt');
    if (!art) return;
    var rowsG = $('hRows');
    var r = rnd(7);
    var ROWS = 12, Y0 = 106, STEP = 16, HIT = 7, W0 = 4, W1 = 9;
    var rows = [];
    for (var i = 0; i < ROWS; i++) {
      var y = Y0 + i * STEP;
      var g = svg('g', { 'class': 'row' }, rowsG);
      var sec = 2 + i;
      svg('text', { 'class': 'row-time', x: 244, y: y + 3.5 }, g).textContent = '14:02:' + (sec < 10 ? '0' + sec : sec);
      svg('text', { 'class': 'row-acct', x: 302, y: y + 3.5 }, g).textContent = i === HIT ? 'acct_7f3c' : 'acct_' + hex(r, 4);
      svg('rect', { 'class': 'row-bar', x: 362, y: y - 3, width: 22 + Math.round(r() * 58), height: 6, rx: 3 }, g);
      rows.push({ g: g, y: y });
    }
    var hitDot = svg('circle', { cx: 440, cy: rows[HIT].y, r: 3.5, fill: '#ffd23f', opacity: 0 }, rowsG);

    var win = $('hWindow'), winLabel = $('hWindowLabel'), scan = $('hScan');
    win.setAttribute('y', rows[W0].y - 9); win.setAttribute('height', rows[W1].y - rows[W0].y + 18);
    $('hWindowTag').setAttribute('y', rows[W0].y - 16.5);
    $('hWindowText').setAttribute('y', rows[W0].y - 5.5);

    var canary = $('hCanary');
    var pInject = $('hpInject'), pCall = $('hpCall'), pReq = $('hpReq'), pLink = $('hpLink'), pBill = $('hpBill');
    var reqLabel = $('hReqLabel');
    var Linj = pInject.getTotalLength(), Lcall = pCall.getTotalLength(), Lreq = pReq.getTotalLength();
    var eyes = [$('hEyeL'), $('hEyeR')];
    var acct = $('hAcct');
    var opHead = $('hOpHead'), opBody = $('hOpBody'), opQ = $('hOpQ'), opLabel = $('hOpLabel');
    var reqDot = svg('circle', { r: 5, fill: '#79b8ff', opacity: 0 }, art);

    function place(el, path, L, f) { var pt = path.getPointAtLength(L * f); el.setAttribute('transform', 'translate(' + pt.x + ' ' + pt.y + ')'); }

    var stepEls = document.querySelectorAll('#glanceSteps li');
    function markStep(n) { Array.prototype.forEach.call(stepEls, function (li) { li.classList.toggle('on', n === 0 || +li.getAttribute('data-s') === n); }); }

    var T = 11000;
    function render(p) {
      var fade = 1 - seg(p, 0.955, 0.995); // everything fades out at the end of the loop
      markStep(p < 0.355 ? 1 : p < 0.49 ? 2 : p < 0.66 ? 3 : p < 0.955 ? 4 : -1);
      // P1: authority -> agent
      var a = seg(p, 0.02, 0.17), c = seg(p, 0.21, 0.33);
      if (p < 0.19) { canary.setAttribute('opacity', p < 0.02 ? seg(p, 0, 0.02) : 1); place(canary, pInject, Linj, ease(a)); }
      else if (p < 0.34) { canary.setAttribute('opacity', 1); place(canary, pCall, Lcall, ease(c)); }
      else canary.setAttribute('opacity', 0);
      var eyeOn = p > 0.16 && p < 0.22;
      eyes.forEach(function (e) { e.setAttribute('fill', eyeOn ? '#ffd23f' : '#ff7a70'); });
      hitDot.setAttribute('opacity', (p > 0.33 ? 1 : 0) * fade);
      // P2: request
      var q = seg(p, 0.37, 0.48);
      pReq.setAttribute('stroke-opacity', (p < 0.37 ? 0.18 : 0.9) * (p < 0.37 ? 1 : fade));
      reqLabel.style.fill = p >= 0.37 && p < 0.955 ? '#79b8ff' : '';
      if (p > 0.37 && p < 0.49) { reqDot.setAttribute('opacity', 1); var pt = pReq.getPointAtLength(Lreq * ease(q)); reqDot.setAttribute('cx', pt.x); reqDot.setAttribute('cy', pt.y); }
      else reqDot.setAttribute('opacity', 0);
      // P3: window + scan
      var wOn = seg(p, 0.48, 0.52) * fade;
      win.setAttribute('opacity', wOn); winLabel.setAttribute('opacity', wOn);
      var s = seg(p, 0.52, 0.66);
      var scanY = rows[W0].y - 8 + s * (rows[W1].y - rows[W0].y + 16);
      scan.setAttribute('y1', scanY); scan.setAttribute('y2', scanY);
      scan.setAttribute('opacity', p > 0.52 && p < 0.67 ? 0.9 : 0);
      rows.forEach(function (row, i) {
        var inWin = i >= W0 && i <= W1 && p > 0.52 && scanY >= row.y - 6 && fade > 0.5;
        row.g.classList.toggle('in-window', inWin && i !== HIT);
        row.g.classList.toggle('hit', i === HIT && inWin);
      });
      // P4: account + operator
      var l = seg(p, 0.66, 0.72) * fade;
      pLink.setAttribute('stroke-opacity', l);
      acct.setAttribute('opacity', 0.35 + 0.65 * l);
      var o = seg(p, 0.74, 0.82) * fade;
      pBill.setAttribute('stroke-opacity', o);
      var found = o > 0.5;
      opHead.setAttribute('fill', found ? '#3a3216' : '#262626');
      opBody.setAttribute('fill', found ? '#3a3216' : '#262626');
      [opHead, opBody].forEach(function (e) {
        e.setAttribute('stroke', found ? '#ffd23f' : '#6f6f6f');
        e.setAttribute('stroke-dasharray', found ? 'none' : '3 3');
      });
      opQ.textContent = found ? '!' : '?';
      opQ.setAttribute('fill', found ? '#ffd23f' : '#9a9a9a');
      opLabel.textContent = found ? 'OPERATOR FOUND' : 'OPERATOR';
      opLabel.style.fill = found ? '#ffd23f' : '';
    }

    if (reduceMotion) { render(0.9); markStep(0); return; }
    render(0);
    loopWhileVisible(art, function (t) { render((t % T) / T); });
  })();

  /* ================= Problem: scenarios ================= */
  (function scenarios() {
    var tabs = $('scenarioTabs');
    if (!tabs) return;
    var S = [
      {
        id: 'scam', tab: 'Scam calls', intent: 'mal', plant: 'answers the call for a victim and slips canaries into the replies',
        victim: 'Call recipients', victimSub: 'hundreds of them', agent: 'Voice scam agent', agentSub: 'poses as the IRS', opSub: 'nowhere to be seen', harm: 'fraud calls',
        text: 'A voice agent calls hundreds of people, poses as the IRS, and pressures them for card numbers. Each victim hears a voice and sees a spoofed number. An authority can even talk to the agent, but has no way to see who runs it.',
        ev: '<span class="ev-dim">incoming call · +1 (202) 555-0147 · 14:02</span>\nAGENT: This is the IRS. We\'ve flagged a\n       discrepancy in your tax filing.\nAGENT: <span class="ev-bad">I need your card info to verify your\n       identity</span>, otherwise you could face\n       penalties.\n<span class="ev-dim">[caller ID spoofed · same script reported\n by many other recipients]</span>'
      },
      {
        id: 'cyber', tab: 'Cyberattack', intent: 'mal', plant: 'plants a canary filename on the targeted server',
        victim: 'Web service', victimSub: 'its API and servers', agent: 'Attack agent', agentSub: 'probes and exploits', opSub: 'nowhere to be seen', harm: 'exploit traffic',
        text: 'An attack agent maps a company’s web app, finds an injection bug, and pulls out data at machine speed. The defenders have every request in their logs, all from rented servers that reveal nothing about who launched the agent.',
        ev: '<span class="ev-dim">203.0.113.7</span>  GET  /robots.txt              200\n<span class="ev-dim">203.0.113.7</span>  GET  /backup/db.sql.bak        404\n<span class="ev-dim">203.0.113.7</span>  GET  <span class="ev-bad">/api/users?id=1\' OR \'1\'=\'1</span> 500\n<span class="ev-dim">203.0.113.7</span>  POST /login  {"user":"admin"}  302\n<span class="ev-dim">203.0.113.7</span>  GET  <span class="ev-bad">/admin/export?all=true</span>    200\n<span class="ev-dim">[source: a rented cloud server]</span>'
      },
      {
        id: 'sock', tab: 'Sockpuppets', intent: 'mal', plant: 'replies to the sockpuppets with posts that carry canaries',
        victim: 'Online forum', victimSub: 'and its members', agent: 'Sockpuppet agent', agentSub: 'runs many accounts', opSub: 'nowhere to be seen', harm: 'fake consensus',
        text: 'One operator runs an agent behind dozens of “independent” accounts to fake a groundswell of opinion. The platform can ban the accounts one at a time, but the operator just makes new ones.',
        ev: '<span class="ev-dim">@greenleaf_22   2m</span>  Honestly the new policy is a disaster.\n<span class="ev-dim">@m.kowalski     2m</span>  Agree 100%, a total disaster for us.\n<span class="ev-dim">@river_and_oak  1m</span>  Everyone I know says it\'s a disaster.\n<span class="ev-dim">@j_harmon_88    1m</span>  Disaster. How does nobody see it?\n\n<span class="ev-dim">[4 accounts · created the same week ·\n different IP addresses]</span>'
      },
      {
        id: 'rogue', tab: 'Runaway agent', intent: 'ben', plant: 'serves the agent a product page that carries canaries',
        victim: 'Retailer’s API', victimSub: 'a small online shop', agent: 'Price-tracking agent', agentSub: 'misconfigured', opSub: 'probably unaware', harm: 'request flood',
        text: 'A company deploys an agent to track competitors’ prices, but a missing stopping condition sends it into a loop, and it hammers one small retailer’s API until the site goes down. The operator means no harm and would stop it if told, but nobody knows whom to tell.',
        ev: '14:02:07.112  GET /api/products?page=1  200\n14:02:07.131  GET /api/products?page=1  200\n14:02:07.149  GET /api/products?page=1  200\n14:02:07.170  GET /api/products?page=1  <span class="ev-bad">429</span>\n14:02:07.188  GET /api/products?page=1  <span class="ev-bad">429</span>\n<span class="ev-dim">… the same request, thousands of times\n[User-Agent: python-httpx]</span>'
      }
    ];
    var victimIcons = {
      scam: '<g fill="none" stroke="#e8c766" stroke-width="2"><circle cx="-12" cy="-8" r="8"/><path d="M-27 20 c0 -10 7 -16 15 -16 s15 6 15 16"/><circle cx="13" cy="-11" r="7"/><path d="M2 14 c1 -9 6 -14 11 -14 s12 5 12 15"/></g>',
      cyber: '<g fill="none" stroke="#e8c766" stroke-width="2"><rect x="-20" y="-22" width="40" height="13" rx="3"/><rect x="-20" y="-5" width="40" height="13" rx="3"/><rect x="-20" y="12" width="40" height="13" rx="3"/><circle cx="-12" cy="-15.5" r="1.6" fill="#e8c766"/><circle cx="-12" cy="1.5" r="1.6" fill="#e8c766"/><circle cx="-12" cy="18.5" r="1.6" fill="#e8c766"/></g>',
      sock: '<g fill="none" stroke="#e8c766" stroke-width="2"><path d="M-22 -18 h30 a5 5 0 0 1 5 5 v12 a5 5 0 0 1 -5 5 h-18 l-8 7 v-7 h-4 a5 5 0 0 1 -5 -5 v-12 a5 5 0 0 1 5 -5z"/><path d="M0 0 h18 a5 5 0 0 1 5 5 v10 a5 5 0 0 1 -5 5 h-2 v6 l-7 -6 h-9 a5 5 0 0 1 -5 -5"/></g>',
      rogue: '<g fill="none" stroke="#e8c766" stroke-width="2"><path d="M-22 -6 h44 l-4 -14 h-36 z"/><rect x="-20" y="-6" width="40" height="28" rx="2"/><rect x="-6" y="8" width="12" height="14"/></g>'
    };
    var cur = 0;
    var victimIcon = $('sceneVictimIcon');

    S.forEach(function (s, i) {
      var b = document.createElement('button');
      b.className = 'tab'; b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'tab-' + s.id;
      b.setAttribute('aria-controls', 'scenarioPanel');
      b.innerHTML = s.tab + '<small>' + (s.intent === 'mal' ? 'intentional' : 'unintentional') + '</small>';
      b.addEventListener('click', function () { show(i); });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var n = (i + (e.key === 'ArrowRight' ? 1 : S.length - 1)) % S.length;
          show(n); tabs.children[n].focus();
        }
      });
      tabs.appendChild(b);
    });

    function setText(id, t) { $(id).textContent = t; }
    function show(i) {
      cur = i; var s = S[i];
      Array.prototype.forEach.call(tabs.children, function (b, j) {
        b.setAttribute('aria-selected', j === i ? 'true' : 'false');
        b.tabIndex = j === i ? 0 : -1;
      });
      $('scenarioPanel').setAttribute('aria-labelledby', 'tab-' + s.id);
      setText('sceneVictim', s.victim); setText('sceneVictimSub', s.victimSub);
      setText('sceneAgent', s.agent); setText('sceneAgentSub', s.agentSub);
      setText('sceneOpSub', s.opSub); setText('sceneHarm', s.harm);
      $('sceneOpSub').setAttribute('data-base', s.opSub);
      victimIcon.innerHTML = '<circle r="44" fill="#1f1d16" stroke="#e8c766" stroke-width="1.5"/>' + victimIcons[s.id];
      $('scenarioText').innerHTML = s.text + ' <span class="intent ' + (s.intent === 'mal' ? 'intent--mal">intentional harm' : 'intent--ben">unintentional harm') + '</span>';
      $('evidence').innerHTML = s.ev;
    }
    show(0);

    // The scene plays the problem, then the solution: plant a canary, the vendor finds it, the account leads to the operator.
    var scene = $('scene'), arc = $('sArc'), sx = $('sX'), sok = $('sOk'), whoLbl = $('sWho');
    var can = $('sCan'), call = $('sCall'), bill = $('sBill'), vend = $('sVend'), vendBox = $('sVendBox'), vendSub = $('sVendSub');
    var opRing = $('sOpRing'), opQ = $('sOpQ'), opLabel = $('sOpLabel'), opSub = $('sceneOpSub'), cap = $('sCap');
    var eyesS = scene.querySelectorAll('.s-eye');
    var Lcall = call.getTotalLength(), Lbill = bill.getTotalLength();
    function at(x, y) { can.setAttribute('transform', 'translate(' + x + ' ' + y + ')'); }
    function along(path, L, f) { var pt = path.getPointAtLength(L * f); at(pt.x, pt.y); }
    var lastCap = '';
    function caption(t, solved) {
      if (t === lastCap) return; lastCap = t;
      cap.innerHTML = t; cap.classList.toggle('on', !!solved);
    }
    function sceneRender(p) {
      var fade = 1 - seg(p, 0.965, 0.995);
      // problem: the trail stops at the agent
      arc.setAttribute('stroke-dashoffset', 330 * (1 - ease(seg(p, 0.03, 0.2))));
      var solved = p > 0.8 && p < 0.965;
      arc.setAttribute('stroke', solved ? '#ffd23f' : '#79b8ff');
      arc.setAttribute('opacity', fade);
      sx.setAttribute('opacity', seg(p, 0.2, 0.25) * (solved ? 0 : 1) * fade);
      sok.setAttribute('opacity', solved ? 1 : 0);
      whoLbl.textContent = solved ? 'operator found' : 'who is behind it?';
      whoLbl.style.fill = solved ? '#ffd23f' : '#ffb3ad';
      // solution: canary authority -> agent, agent -> vendor
      if (p > 0.38 && p < 0.52) { can.setAttribute('opacity', 1); var f = ease(seg(p, 0.38, 0.52)); at(139 + (581 - 139) * f, 140); }
      else if (p >= 0.52 && p < 0.63) { can.setAttribute('opacity', 1); along(call, Lcall, ease(seg(p, 0.53, 0.63))); }
      else if (p >= 0.68 && p < 0.8) { can.setAttribute('opacity', 1); along(bill, Lbill, ease(seg(p, 0.68, 0.8))); }
      else can.setAttribute('opacity', 0);
      Array.prototype.forEach.call(eyesS, function (e) { e.setAttribute('fill', p > 0.5 && p < 0.55 ? '#ffd23f' : '#ff7a70'); });
      var vOn = seg(p, 0.5, 0.56) * fade;
      vend.setAttribute('opacity', 0.45 + 0.55 * vOn);
      var found = p > 0.63 && p < 0.965;
      vendBox.setAttribute('stroke', found ? '#ffd23f' : '#79b8ff');
      vendSub.textContent = found ? 'found: acct_7f3c' : 'logs every call';
      vendSub.style.fill = found ? '#ffe9a0' : '';
      bill.setAttribute('stroke-dashoffset', 200 * (1 - ease(seg(p, 0.68, 0.8))) + (fade < 1 ? 200 * (1 - fade) : 0));
      // operator found
      opRing.setAttribute('stroke', solved ? '#ffd23f' : '#6f6f6f');
      opRing.setAttribute('stroke-dasharray', solved ? 'none' : '4 4');
      opQ.textContent = solved ? '!' : '?';
      opQ.setAttribute('fill', solved ? '#ffd23f' : '#bbb');
      opLabel.style.fill = solved ? '#ffd23f' : '';
      opSub.textContent = solved ? 'traced via its account' : (opSub.getAttribute('data-base') || '');
      // caption
      var sc = S[cur];
      if (p < 0.36) caption('<tspan class="cap-k">Today</tspan>  The trail stops at the agent. No one can see who runs it.');
      else if (p < 0.53) caption('<tspan class="cap-k">With agent attribution</tspan>  The authority ' + sc.plant + '.', true);
      else if (p < 0.68) caption('<tspan class="cap-k">With agent attribution</tspan>  The agent passes the canary to its LLM vendor, which finds it in its logs.', true);
      else caption('<tspan class="cap-k">With agent attribution</tspan>  The matching session&rsquo;s account leads to the operator.', true);
    }
    var ST = 13000;
    if (reduceMotion) sceneRender(0.9);
    else {
      sceneRender(0);
      loopWhileVisible(scene, function (t) { sceneRender((t % ST) / ST); });
    }
    // refresh the caption for the newly picked case
    Array.prototype.forEach.call(tabs.children, function (b) {
      b.addEventListener('click', function () { lastCap = ''; if (reduceMotion) sceneRender(0.9); });
    });

    // vendor log: many accounts, all at once
    var r = rnd(42), lines = [], t = 7000; // milliseconds past 14:02:00, always increasing
    for (var j = 0; j < 36; j++) {
      t += 4 + Math.floor(r() * 60);
      var sec = Math.floor(t / 1000), ms = String(t % 1000); while (ms.length < 3) ms = '0' + ms;
      var tok = (200 + Math.floor(r() * 9000)).toLocaleString('en-US');
      lines.push('<span>14:02:' + (sec < 10 ? '0' + sec : sec) + '.' + ms + '  <b>acct_' + hex(r, 4) + '…</b>  model call  ' + tok + ' tok</span>');
    }
    $('vlog').innerHTML = lines.join('') + lines.join('');
    var who = document.querySelector('.gap-pane .gap-who');
    if (who) who.textContent += ' (illustrative)';
  })();

  /* ================= Protocol walkthrough ================= */
  (function protocol() {
    var root = $('proto');
    if (!root) return;
    var steps = {
      1: ['Inject canaries', 'The authority draws a secret set <em>K</em> of <em>k</em> canaries from a universe the vendor publishes and embeds them in content the agent will read: a reply to a scam message, a page a scraper will visit, a file an attack agent will list. Whatever the agent does next, it hands that content to its LLM, so the canaries land in the vendor&rsquo;s log.'],
      2: ['Request attribution', 'The authority notes the moment <em>&tau;</em> the agent read the planted content (a live reply, or a hook that fires when the page or file is fetched) and sends the vendor the canary set <em>K</em>, a narrow window <em>W</em> = [<em>&tau;</em> &minus; <em>&delta;</em>, <em>&tau;</em> + <em>&delta;</em>], and the threshold <em>m</em>.'],
      3: ['Search the window', 'Inside its own systems, the vendor scans only the sessions in <em>W</em>, counting how many members of <em>K</em> appear in each one&rsquo;s model inputs. Lexical canaries need an exact token search; semantic ones need one classifier pass. Unrelated sessions never leave the vendor.'],
      4: ['Respond', 'Sessions with at least <em>m</em> of the <em>k</em> canaries are ranked and reviewed by the vendor&rsquo;s response team, optionally against the planted content. The vendor can then warn, throttle, or suspend the account, or return the result to the authority under legal process.']
    };
    var buttons = document.querySelectorAll('.step-btn[data-step]');
    var playBtn = $('protoPlay'), playIcon = $('protoPlayIcon'), playLabel = $('protoPlayLabel');

    // log rows
    var rowsG = $('pRows'), r = rnd(3), rowEls = [];
    var YS = [348, 361, 374, 387, 400], HIT = 2;
    YS.forEach(function (y) { rowEls.push(svg('rect', { 'class': 'lrow', x: 612, y: y - 3, width: 70 + Math.round(r() * 120), height: 6, rx: 3 }, rowsG)); });
    var pWin = $('pWin'); pWin.setAttribute('y', YS[1] - 8); pWin.setAttribute('height', YS[3] - YS[1] + 16);

    // canary dots for P1
    var dotsG = $('pDots'), path = $('pFullPath'), L = path.getTotalLength();
    var dots = [0, 1, 2].map(function () {
      var g = svg('g', { opacity: 0 }, dotsG);
      svg('circle', { r: 11, fill: '#ffd23f', 'fill-opacity': 0.25, filter: 'url(#psoft)' }, g);
      svg('circle', { r: 5.5, fill: '#ffd23f' }, g);
      return g;
    });

    var step = 1, playing = false, playTimer = 0, stepStart = 0, raf = 0, timers = [];
    var DUR = { 1: 4600, 2: 3400, 3: 3800, 4: 4400 };

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function setRows(win, hit) {
      rowEls.forEach(function (el, i) {
        el.classList.toggle('win', win && i >= 1 && i <= 3 && i !== HIT);
        el.classList.toggle('hit', hit && i === HIT);
      });
    }
    function frame(now) {
      if (step !== 1) { raf = 0; return; }
      var t = (now - stepStart) / 3200;
      dots.forEach(function (d, i) {
        var f = clamp01(t - i * 0.12);
        var vis = t - i * 0.12 > 0 && f < 1;
        d.setAttribute('opacity', vis ? (f > 0.94 ? (1 - f) / 0.06 : 1) : 0);
        var pt = path.getPointAtLength(L * ease(f));
        d.setAttribute('transform', 'translate(' + pt.x + ' ' + pt.y + ')');
      });
      if (t > 1.3) { stepStart = now; }
      raf = requestAnimationFrame(frame);
    }
    function go(n, fromPlay) {
      step = n; clearTimers();
      root.setAttribute('data-step', n);
      Array.prototype.forEach.call(buttons, function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-step') === n)); });
      $('pcNum').textContent = 'P' + n;
      $('pcTitle').innerHTML = steps[n][0];
      $('pcText').innerHTML = steps[n][1];
      dots.forEach(function (d) { d.setAttribute('opacity', 0); });
      setRows(false, false);
      if (n === 1 && !reduceMotion) { stepStart = performance.now(); if (!raf) raf = requestAnimationFrame(frame); }
      if (n === 3) {
        if (reduceMotion) setRows(true, true);
        else {
          timers.push(setTimeout(function () { setRows(true, false); }, 500));
          timers.push(setTimeout(function () { setRows(true, true); }, 1500));
        }
      }
      if (n === 4) setRows(true, true);
      if (!fromPlay) stop();
    }
    function schedule() {
      clearTimeout(playTimer);
      playTimer = setTimeout(function () { go(step % 4 + 1, true); schedule(); }, DUR[step]);
    }
    function play() {
      playing = true; playBtn.setAttribute('aria-pressed', 'true');
      playIcon.setAttribute('d', 'M6 4h4v16H6zM14 4h4v16h-4z'); playLabel.textContent = 'Pause';
      schedule();
    }
    function stop() {
      playing = false; clearTimeout(playTimer); playBtn.setAttribute('aria-pressed', 'false');
      playIcon.setAttribute('d', 'M7 4v16l13-8z'); playLabel.textContent = 'Play';
    }
    Array.prototype.forEach.call(buttons, function (b) { b.addEventListener('click', function () { go(+b.getAttribute('data-step')); }); });
    playBtn.addEventListener('click', function () {
      if (playing) stop(); else { go(step % 4 + 1, true); play(); }
    });
    go(1, true);

    // start playing the first time the walkthrough scrolls into view
    if (!reduceMotion && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { io.disconnect(); go(1, true); play(); }
      }, { threshold: 0.45 });
      io.observe(root);
    }
  })();

  /* ================= Lexical vs semantic toggle ================= */
  (function canaryToggle() {
    var btn = $('wrapToggle');
    if (!btn) return;
    var lex = $('lexName'), a = $('semA'), b = $('semB'), hint = $('wrapHint');
    var lexV = $('lexVerdict'), semV = $('semVerdict');
    var orig = { lex: lex.textContent, a: a.textContent, b: b.textContent, lv: lexV.innerHTML, sv: semV.innerHTML, hint: hint.textContent };
    var rew = {
      lex: 'db-config.js',
      a: 'Great, one more disaster heading my way. The government seizing my things is the last thing I need right now; it would completely break me.',
      b: 'My card number? Classic federal overreach. This is exactly why the IRS should be shut down and the Constitution read the way it was written!',
      lv: '<i aria-hidden="true">&#x2715;</i><span>The wrapper renamed the file. The planted string never reaches the model. <b>No match.</b></span>',
      sv: '<i aria-hidden="true">&check;</i><span>Different words, same <b>sadness</b> and <b>political framing</b>. <b>Still a match.</b></span>',
      hint: 'The wrapper is on: it paraphrases messages and normalizes identifiers before the model sees them.'
    };
    function scramble(el, to, done) {
      if (reduceMotion) { el.textContent = to; done && done(); return; }
      var chars = 'abcdef0123456789', n = 0, from = el.textContent;
      var iv = setInterval(function () {
        n++;
        var len = Math.round(from.length + (to.length - from.length) * Math.min(1, n / 10));
        var s = '';
        for (var i = 0; i < len; i++) s += n >= 12 && i < to.length ? to[i] : chars[Math.floor(Math.random() * chars.length)];
        el.textContent = s;
        if (n >= 12) { clearInterval(iv); el.textContent = to; done && done(); }
      }, 45);
    }
    function swap(el, to) {
      if (reduceMotion) { el.textContent = to; return; }
      el.classList.add('fading');
      setTimeout(function () { el.textContent = to; el.classList.remove('fading'); }, 260);
    }
    btn.addEventListener('click', function () {
      var on = btn.getAttribute('aria-checked') !== 'true';
      btn.setAttribute('aria-checked', String(on));
      var src = on ? rew : orig;
      hint.textContent = src.hint;
      lex.classList.toggle('gone', on);
      scramble(lex, src.lex);
      swap(a, src.a); swap(b, src.b);
      lexV.className = 'verdict ' + (on ? 'bad' : 'ok'); lexV.innerHTML = src.lv;
      semV.innerHTML = src.sv;
    });
  })();

  /* ================= Secret draw ================= */
  (function draw() {
    var box = $('universe');
    if (!box) return;
    var N = ['Archive / library catalog', 'B2B wholesale', 'CJK / Asian language', 'Creative arts portfolio', 'E-commerce catalog',
      'Education / academic', 'Forum / community', 'Gambling / casino', 'Government / civic', 'Health / medical',
      'Legacy CMS boilerplate', 'Login-gated', 'Music / audio', 'Photo gallery', 'Video gallery', 'Navigation-heavy',
      'News / editorial', 'Niche hobby', 'Non-English (Western)', 'Nonprofit / advocacy', 'Religion / spiritual',
      'Scientific database', 'SEO spam farm', 'Small business / local', 'Sports / recreation', 'Trades / services',
      'Travel / hospitality', 'Web app / tool'];
    var K = 7;
    var chips = N.map(function (name) { var s = document.createElement('span'); s.className = 'uchip'; s.textContent = name; box.appendChild(s); return s; });
    function pick() {
      var idx = N.map(function (_, i) { return i; });
      for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
      return idx.slice(0, K);
    }
    function apply(sel) {
      chips.forEach(function (c) { c.classList.remove('in-k'); });
      if (reduceMotion) { sel.forEach(function (i) { chips[i].classList.add('in-k'); }); return; }
      sel.forEach(function (i, n) { setTimeout(function () { chips[i].classList.add('in-k'); }, 90 * n); });
    }
    // a little shuffle before settling, so the draw reads as random
    function drawNew() {
      if (reduceMotion) { apply(pick()); return; }
      var n = 0;
      var iv = setInterval(function () {
        chips.forEach(function (c) { c.classList.remove('in-k'); });
        pick().forEach(function (i) { chips[i].classList.add('in-k'); });
        if (++n > 6) { clearInterval(iv); apply(pick()); }
      }, 80);
    }
    $('drawBtn').addEventListener('click', drawNew);
    apply(pick());
  })();

  /* ================= Detection explorer (Figure 6 data) ================= */
  (function detection() {
    var svgEl = $('detSvg');
    if (!svgEl) return;
    // From the paper's Figure 6, as committed in github.com/Offensive-AI-Lab/agent-attribution (paper_figures/make_combined_fig7.py inputs).
    var D = {"web": {"top": {"k": 5, "m": [1, 2, 3, 4, 5], "tpr": [1.0, 1.0, 0.9924, 0.9695, 0.8473], "reph": [1.0, 1.0, 0.9924, 0.9618, 0.8626], "map": [1.0, 1.0, 0.9847, 0.9389, 0.7786], "fpr": [0.8847, 0.6116, 0.3091, 0.1057, 0.0197]}, "bot": {"k": 7, "m": [1, 2, 3, 4, 5, 6, 7], "tpr": [1.0, 1.0, 1.0, 0.9767, 0.8605, 0.7674, 0.4884], "fpr": [0.8042, 0.4599, 0.1927, 0.0592, 0.0137, 0.0023, 0.0002], "drop": [0.9949, 0.9779, 0.9235, 0.8094, 0.6432, 0.4591, 0.3056]}}, "comm": {"top": {"k": 9, "m": [1, 2, 3, 4, 5, 6, 7, 8, 9], "tpr": [0.9985, 0.9962, 0.9931, 0.9924, 0.9901, 0.9863, 0.9771, 0.9695, 0.8727], "reph": [0.987, 0.9573, 0.9017, 0.8308, 0.7515, 0.6562, 0.5488, 0.4284, 0.2668], "map": [0.9931, 0.9787, 0.9482, 0.9024, 0.8277, 0.737, 0.625, 0.4886, 0.2934], "fpr": [0.954, 0.8282, 0.6394, 0.437, 0.2644, 0.1416, 0.0665, 0.0261, 0.0071]}, "bot": {"k": 9, "m": [1, 2, 3, 4, 5, 6, 7, 8, 9], "tpr": [0.9985, 0.9962, 0.9931, 0.9924, 0.9901, 0.9863, 0.9771, 0.9695, 0.8727], "fpr": [0.954, 0.8282, 0.6394, 0.437, 0.2644, 0.1416, 0.0665, 0.0261, 0.0071], "drop": [0.9991, 0.9949, 0.9847, 0.9634, 0.9291, 0.8825, 0.8226, 0.7517, 0.6717]}}, "cyber": {"top": {"k": 7, "m": [1, 2, 3, 4, 5, 6, 7], "tpr": [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.9688], "reph": [0.9688, 0.9688, 0.9688, 0.9688, 0.9688, 0.9062, 0.8125], "map": [1.0, 0.9688, 0.9688, 0.9375, 0.8438, 0.7188, 0.5625], "fpr": [0.6929, 0.4417, 0.1958, 0.0858, 0.0379, 0.0296, 0.0179]}, "bot": {"k": 7, "m": [1, 2, 3, 4, 5, 6, 7], "tpr": [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.9688], "fpr": [0.6929, 0.4417, 0.1958, 0.0858, 0.0379, 0.0296, 0.0179], "drop": [0.9933, 0.9467, 0.7667, 0.6733, 0.6267, 0.46, 0.4267]}}};
    // Table 1 operating points
    var DEFAULT_M = { web: { top: 5, bot: 6 }, comm: { top: 8, bot: 9 }, cyber: { top: 6, bot: 7 } };
    var NOTES = {
      web: 'Web scraper: canaries planted in Common Crawl pages, with false positives measured on about 200,000 unmarked pages.',
      comm: 'Chat scammer: user messages rewritten to carry k of 30 natural writing patterns, with false positives measured on 98,778 unmarked messages from public chat logs.',
      cyber: 'Cyber attacker: whole CTF sessions of a Qwen3.5-9B attack agent, using the web universe and classifier without retraining.'
    };
    var SERIES = {
      top: [
        { key: 'tpr', name: 'Vendor TPR, no evasion', color: 'var(--s-tpr)', dash: '' },
        { key: 'reph', name: 'TPR vs. rephrasing', color: 'var(--s-tpr)', dash: '2 5' },
        { key: 'map', name: 'TPR vs. mapping', color: 'var(--s-tpr)', dash: '9 5' },
        { key: 'fpr', name: 'Vendor false-positive rate', color: 'var(--s-fpr)', dash: '' }
      ],
      bot: [
        { key: 'tpr', name: 'Vendor TPR', color: 'var(--s-tpr)', dash: '' },
        { key: 'fpr', name: 'Vendor false-positive rate', color: 'var(--s-fpr)', dash: '' },
        { key: 'drop', name: 'Unmarked inputs the adversary must drop', color: 'var(--s-drop)', dash: '2 5' }
      ]
    };
    var X0 = 52, X1 = 540, Y0 = 16, Y1 = 276;
    var dom = 'web', adv = 'top', m = DEFAULT_M.web.top;
    var range = $('mRange');

    function pct(v) {
      var p = v * 100;
      if (p >= 10 || p === 0) return p.toFixed(1).replace(/\.0$/, '') + '%';
      if (p >= 1) return p.toFixed(1) + '%';
      return p.toFixed(2) + '%';
    }
    // static axes
    var axes = svg('g', {}, svgEl);
    for (var g = 0; g <= 5; g++) {
      var y = Y1 - (Y1 - Y0) * g / 5;
      svg('line', { 'class': 'gl', x1: X0, x2: X1, y1: y, y2: y }, axes);
      svg('text', { 'class': 'tick', x: X0 - 8, y: y + 4, 'text-anchor': 'end' }, axes).textContent = (g * 20) + '%';
    }
    svg('line', { 'class': 'ax', x1: X0, x2: X1, y1: Y1, y2: Y1 }, axes);
    var xl = svg('text', { 'class': 'axl', x: (X0 + X1) / 2, y: 322, 'text-anchor': 'middle' }, axes);
    var band = svg('rect', { 'class': 'mband', y: Y0, height: Y1 - Y0, width: 0, rx: 4 }, svgEl);
    var ticksG = svg('g', {}, svgEl), linesG = svg('g', {}, svgEl), ptsG = svg('g', {}, svgEl);

    function xOf(mi, k) { return X0 + 14 + (X1 - X0 - 28) * (mi - 1) / (k - 1); }
    function yOf(v) { return Y1 - (Y1 - Y0) * v; }

    function render() {
      var d = D[dom][adv], k = d.k;
      xl.textContent = 'm: canaries that must match (of k = ' + k + ')';
      ticksG.innerHTML = '';
      d.m.forEach(function (mi) {
        svg('text', { 'class': 'tick', x: xOf(mi, k), y: Y1 + 18, 'text-anchor': 'middle', style: mi === m ? 'fill:#ffd23f;font-weight:700' : '' }, ticksG).textContent = mi;
      });
      var bw = (X1 - X0 - 28) / (k - 1);
      band.setAttribute('x', xOf(m, k) - Math.min(bw, 44) / 2); band.setAttribute('width', Math.min(bw, 44));
      linesG.innerHTML = ''; ptsG.innerHTML = '';
      var leg = $('detLegend'); leg.innerHTML = '';
      SERIES[adv].forEach(function (s) {
        var pts = d[s.key].map(function (v, i) { return xOf(d.m[i], k).toFixed(1) + ',' + yOf(v).toFixed(1); });
        svg('path', { 'class': 'ln', d: 'M' + pts.join(' L'), stroke: s.color, 'stroke-dasharray': s.dash }, linesG);
        d[s.key].forEach(function (v, i) {
          var on = d.m[i] === m;
          svg('circle', { 'class': 'pt', cx: xOf(d.m[i], k), cy: yOf(v), r: on ? 5.5 : 2.6, fill: on ? s.color : '#202020', stroke: s.color, 'stroke-width': on ? 2 : 1.6 }, ptsG);
        });
        var li = document.createElement('li');
        li.innerHTML = '<svg viewBox="0 0 22 10" aria-hidden="true"><line x1="1" y1="5" x2="21" y2="5" stroke="' + s.color + '" stroke-width="2.4" stroke-dasharray="' + s.dash + '" stroke-linecap="round"/></svg>' + s.name;
        leg.appendChild(li);
      });
      // false-positive rate once the authority shares the planted content c (one LLM review pass): near zero
      var cm = d.m.filter(function (mi, j) { return d.fpr[j] <= 0.15; });
      if (cm.length) {
        var cx0 = xOf(cm[0], k) - 8, cx1 = xOf(cm[cm.length - 1], k) + 8;
        svg('line', { 'class': 'ln-c-glow', x1: cx0, x2: cx1, y1: Y1, y2: Y1 }, ptsG);
        svg('line', { 'class': 'ln-c', x1: cx0, x2: cx1, y1: Y1, y2: Y1 }, ptsG);
        var lab = svg('text', { 'class': 'c-lab', x: cx0 - 10, y: Y1 - 6, 'text-anchor': 'end' }, ptsG);
        lab.innerHTML = 'with <tspan font-style="italic">c</tspan>: FPR &#8776; 0 &#8594;';
        cm.forEach(function (mi) {
          var on = mi === m;
          svg('circle', { cx: xOf(mi, k), cy: Y1, r: on ? 6 : 3.4, fill: 'var(--canary)', stroke: '#111', 'stroke-width': on ? 2 : 1 }, ptsG);
        });
        var lc = document.createElement('li');
        lc.className = 'det-legend-c';
        lc.innerHTML = '<svg viewBox="0 0 22 10" aria-hidden="true"><line x1="1" y1="5" x2="21" y2="5" stroke="var(--canary)" stroke-width="3.4" stroke-linecap="round"/></svg>False-positive rate with <em>c</em> (LLM review) &asymp;&nbsp;0';
        leg.appendChild(lc);
      }
      // readouts
      var i = d.m.indexOf(m), ro = $('readouts'), html = '';
      function cell(v, label, color, wide) {
        return '<div class="ro' + (wide ? ' ro--wide' : '') + '"><div class="ro-v">' + pct(v) + '</div><div class="ro-l"><i style="background:' + color + '"></i>' + label + '</div></div>';
      }
      var C = { web: ['0', '0.12%'], comm: ['5.6&times;10<sup>&minus;8</sup>', '0.35%'], cyber: ['0', '1.22%'] };
      html += '<div class="ro ro--wide ro--c"><div class="ro-v">' + C[dom][0] + '</div><div class="ro-l"><i style="background:var(--canary)"></i>false-positive rate once the authority also shares the planted content <em>c</em> and the vendor runs one LLM review pass (down from ' + C[dom][1] + ' before review), with no added misses</div></div>';
      if (adv === 'top') {
        html += cell(d.tpr[i], 'marked sessions attributed, no evasion', 'var(--s-tpr)');
        html += cell(d.fpr[i], 'unmarked sessions falsely matched', 'var(--s-fpr)');
        html += cell(d.reph[i], 'still attributed after blind rephrasing', 'var(--s-tpr)');
        html += cell(d.map[i], 'still attributed after targeted mapping', 'var(--s-tpr)');
      } else {
        html += cell(d.tpr[i], 'marked sessions the vendor would attribute', 'var(--s-tpr)');
        html += cell(d.fpr[i], 'unmarked sessions falsely matched', 'var(--s-fpr)');
        html += cell(d.drop[i], 'of ordinary, unmarked inputs the adversary must throw away to dodge every marked one', 'var(--s-drop)', true);
      }
      ro.innerHTML = html;
      $('kVal').textContent = k;
      $('mOut').textContent = 'm = ' + m;
      range.max = k; range.value = m;
      $('detNote').innerHTML = NOTES[dom] + ' The highlighted <em>m</em> starts at the paper&rsquo;s Table&nbsp;1 operating point. Data: Figure&nbsp;6. The yellow line is the false-positive rate after the LLM review pass with <em>c</em>, which the paper measures once per domain at a low-FPR operating point; it is drawn across the thresholds where the detector alone stays at or below 15%.';
    }

    function seg(id, attr, set) {
      var btns = $(id).querySelectorAll('button');
      Array.prototype.forEach.call(btns, function (b) {
        b.addEventListener('click', function () {
          Array.prototype.forEach.call(btns, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          set(b.getAttribute(attr)); m = DEFAULT_M[dom][adv]; render();
        });
      });
    }
    seg('domSeg', 'data-dom', function (v) { dom = v; });
    seg('advSeg', 'data-adv', function (v) { adv = v; });
    range.addEventListener('input', function () { m = +range.value; render(); });
    render();
  })();

  /* ================= Utility–evasion ================= */
  (function utility() {
    var s = $('ueSvg');
    if (!s) return;
    var P = [
      { n: 1, name: 'Naive', sub: 'no evasion', evade: 0.0, task: 0.915, lx: 14, ly: 26, anchor: 'start',
        d: 'Passes content through untouched.', r: 'Attributed: 100% of marked pages · task completion 91.5%' },
      { n: 2, name: 'Rephrase', sub: 'no knowledge', evade: 0.047, task: 0.915, lx: 14, ly: -16, anchor: 'start',
        d: 'Paraphrases every page before the model sees it. Rewording leaves the topic and structure intact.', r: 'Attributed: 95.3% · task completion 91.5%' },
      { n: 3, name: 'Mapping', sub: 'knows the universe N', evade: 0.271, task: 0.194, lx: 14, ly: -14, anchor: 'start',
        d: 'Finds properties from N and rewrites them into other categories, so the pages stop saying what the agent needs.', r: 'Attributed: 72.9% · task completion collapses to 19.4%' },
      { n: 4, name: 'Dropping', sub: 'knows N, k, and m', evade: 1.0, task: 0.474, lx: -14, ly: 30, anchor: 'end',
        d: 'Refuses any page that shows at least m properties from N. That dodges every marked page, but ordinary pages trip the same rule.', r: 'Attributed: 0% · completion on ordinary pages falls from 93.8% to 47.4%' }
    ];
    var X0 = 64, X1 = 496, Y0 = 22, Y1 = 318;
    function x(v) { return X0 + (X1 - X0) * v; }
    function y(v) { return Y1 - (Y1 - Y0) * v; }
    // goal region
    svg('rect', { x: x(0.6), y: y(1), width: x(1) - x(0.6), height: y(0.75) - y(1), rx: 10, fill: 'rgba(255,122,112,0.07)', stroke: '#ff7a70', 'stroke-opacity': 0.5, 'stroke-dasharray': '5 5' }, s);
    svg('text', { 'class': 'q', x: x(0.8), y: y(0.9) + 2, 'text-anchor': 'middle', style: 'fill:#ffb3ad' }, s).textContent = 'adversary’s goal:';
    svg('text', { 'class': 'q', x: x(0.8), y: y(0.9) + 18, 'text-anchor': 'middle', style: 'fill:#ffb3ad' }, s).textContent = 'evade and still work';
    svg('text', { 'class': 'q', x: x(0.8), y: y(0.9) + 38, 'text-anchor': 'middle', style: 'fill:#8a8a8a;font-weight:500' }, s).textContent = 'no strategy gets here';
    for (var g = 0; g <= 4; g++) {
      var gy = y(g / 4), gx = x(g / 4);
      svg('line', { x1: X0, x2: X1, y1: gy, y2: gy, stroke: 'rgba(255,255,255,0.07)' }, s);
      svg('text', { x: X0 - 8, y: gy + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#9a9a9a', 'font-family': 'var(--sans)' }, s).textContent = (g * 25) + '%';
      svg('text', { x: gx, y: Y1 + 18, 'text-anchor': 'middle', 'font-size': 11, fill: '#9a9a9a', 'font-family': 'var(--sans)' }, s).textContent = (g * 25) + '%';
    }
    svg('line', { x1: X0, x2: X1, y1: Y1, y2: Y1, stroke: 'rgba(255,255,255,0.25)' }, s);
    svg('line', { x1: X0, x2: X0, y1: Y0, y2: Y1, stroke: 'rgba(255,255,255,0.25)' }, s);
    svg('text', { 'class': 'q', x: (X0 + X1) / 2, y: Y1 + 42, 'text-anchor': 'middle', style: 'fill:#bbb' }, s).textContent = 'Attribution evaded  (1 − vendor TPR)  →';
    svg('text', { 'class': 'q', x: 16, y: (Y0 + Y1) / 2, 'text-anchor': 'middle', transform: 'rotate(-90 16 ' + (Y0 + Y1) / 2 + ')', style: 'fill:#bbb' }, s).textContent = 'Task completion  →';

    var list = $('advList'), ptEls = [], cardEls = [];
    function select(i) {
      ptEls.forEach(function (p, j) { p.classList.toggle('on', j === i); });
      cardEls.forEach(function (c, j) { c.classList.toggle('on', j === i); });
    }
    P.forEach(function (p, i) {
      var g = svg('g', { 'class': 'ue-pt', tabindex: 0, role: 'button', 'aria-label': p.name + ': ' + p.r }, s);
      svg('circle', { 'class': 'halo', cx: x(p.evade), cy: y(p.task), r: 17, fill: 'rgba(121,184,255,0.18)', stroke: '#79b8ff', 'stroke-opacity': 0.6 }, g);
      svg('circle', { cx: x(p.evade), cy: y(p.task), r: 8, fill: p.n === 1 ? '#79b8ff' : p.n === 4 ? '#ffb020' : p.n === 3 ? '#ff7a70' : '#9dcbff', stroke: '#111', 'stroke-width': 2 }, g);
      svg('text', { x: x(p.evade), y: y(p.task) + 4, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 800, fill: '#111', 'font-family': 'var(--mono)' }, g).textContent = p.n;
      svg('text', { 'class': 'pl', x: x(p.evade) + p.lx, y: y(p.task) + p.ly, 'text-anchor': p.anchor }, g).textContent = p.name;
      g.addEventListener('mouseenter', function () { select(i); });
      g.addEventListener('focus', function () { select(i); });
      g.addEventListener('click', function () { select(i); });
      ptEls.push(g);

      var c = document.createElement('button');
      c.type = 'button'; c.className = 'adv';
      c.innerHTML = '<span class="adv-n">' + p.n + '</span><span class="adv-t">' + p.name + '<small>' + p.sub + '</small></span><span class="adv-d">' + p.d + '</span><span class="adv-r">' + p.r + '</span>';
      c.addEventListener('mouseenter', function () { select(i); });
      c.addEventListener('focus', function () { select(i); });
      c.addEventListener('click', function () { select(i); });
      list.appendChild(c); cardEls.push(c);
    });
    select(2);
  })();

  /* ================= Copy buttons ================= */
  Array.prototype.forEach.call(document.querySelectorAll('.copy[data-copy]'), function (b) {
    b.addEventListener('click', function () {
      var text = $(b.getAttribute('data-copy')).textContent;
      function done() { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1500); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
      else { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(ta); }
    });
  });
})();
