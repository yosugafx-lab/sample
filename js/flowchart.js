gsap.registerPlugin(ScrollTrigger);

// Hero background chart
(function() {
    var ns = 'http://www.w3.org/2000/svg';
    var g = document.getElementById('hero-chart-candles');
    if (!g) return;
    while (g.firstChild) g.removeChild(g.firstChild);
    var count = 48;
    var w = 1200, h = 600;
    var candleW = w / count;
    var candles = [];
    var price = 300;
    for (var i = 0; i < count; i++) {
        var bull = Math.random() < 0.62;
        var bodySize = 6 + Math.random() * 22;
        var open, close;
        if (bull) {
            open = price;
            close = price + bodySize;
        } else {
            open = price + bodySize;
            close = price;
        }
        var wickUp = Math.random() * bodySize * 0.4;
        var wickDn = Math.random() * bodySize * 0.4;
        var hi = Math.max(open, close) + wickUp;
        var lo = Math.min(open, close) - wickDn;
        candles.push({ open: open, close: close, hi: hi, lo: lo, bull: bull });
        price = close + (Math.random() - 0.35) * 5;
    }
    var allHi = candles.reduce(function(m, c) { return Math.max(m, c.hi); }, -Infinity);
    var allLo = candles.reduce(function(m, c) { return Math.min(m, c.lo); }, Infinity);
    var pad = (allHi - allLo) * 0.1;
    allHi += pad; allLo -= pad;
    function py(p) { return h * 0.05 + (1 - (p - allLo) / (allHi - allLo)) * h * 0.9; }
    for (var i = 0; i < count; i++) {
        var c = candles[i];
        var cx = candleW * i + candleW / 2;
        var wick = document.createElementNS(ns, 'line');
        wick.setAttribute('x1', cx); wick.setAttribute('x2', cx);
        wick.setAttribute('y1', py(c.hi)); wick.setAttribute('y2', py(c.lo));
        wick.setAttribute('stroke', c.bull ? 'rgba(99,102,241,0.15)' : 'rgba(156,163,175,0.15)');
        wick.setAttribute('stroke-width', '1.5');
        wick.style.opacity = '0';
        g.appendChild(wick);
        var bodyTop = py(Math.max(c.open, c.close));
        var bodyBot = py(Math.min(c.open, c.close));
        var body = document.createElementNS(ns, 'rect');
        body.setAttribute('x', cx - candleW * 0.35);
        body.setAttribute('y', bodyTop);
        body.setAttribute('width', candleW * 0.7);
        body.setAttribute('height', Math.max(bodyBot - bodyTop, 3));
        body.setAttribute('rx', '1.5');
        body.setAttribute('fill', c.bull ? 'rgba(99,102,241,0.14)' : 'rgba(156,163,175,0.14)');
        body.style.opacity = '0';
        g.appendChild(body);
    }
    var els = g.children;
    for (var i = 0; i < els.length; i++) {
        (function(el, idx) {
            gsap.to(el, { opacity: 1, duration: 0.4, delay: 0.5 + (idx * 0.03), ease: 'power2.out' });
        })(els[i], i);
    }
})();

// Hero text animation is handled by CSS @keyframes (heroWordIn, heroFadeIn)
// This ensures text is always visible even if JS fails

// Hero stats count-up animation
(function() {
    var statsEl = document.getElementById('hero-stats');
    var prosEl = document.getElementById('stat-pros');
    var amountEl = document.getElementById('stat-amount');
    if (!statsEl) return;
    gsap.to(statsEl, { opacity: 1, y: 0, duration: 0.6, delay: 0.8, ease: 'power2.out' });
    var obj = { pros: 0, amount: 0 };
    gsap.to(obj, {
        pros: 410, duration: 1.8, delay: 1.0, ease: 'power2.out',
        onUpdate: function() { prosEl.textContent = Math.round(obj.pros); }
    });
    gsap.to(obj, {
        amount: 1.2, duration: 1.8, delay: 1.0, ease: 'power2.out',
        onUpdate: function() { amountEl.textContent = obj.amount.toFixed(1); }
    });
})();

// Hero parallax on scroll
gsap.to('.hero-inner', {
    y: 120, opacity: 0, scale: 0.95, filter: 'blur(6px)',
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
});

/* ===== Flowchart Interaction ===== */

function revealFcLevel1() {
    var conn1 = document.getElementById('fc-conn1');
    var split1 = document.getElementById('fc-split1');
    conn1.style.display = '';
    split1.style.display = '';
    gsap.fromTo(conn1, { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: 'power2.out' });
    var lbls = split1.querySelectorAll(':scope > .fc-branch > .fc-lbl');
    gsap.fromTo(lbls, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, stagger: 0.1, duration: 0.35, delay: 0.15, ease: 'back.out(1.5)' });
}

function revealFcSublevel(connId, qId, connSplitId, splitId) {
    var conn = document.getElementById(connId);
    var q = document.getElementById(qId);
    var connSplit = document.getElementById(connSplitId);
    var split = document.getElementById(splitId);
    conn.style.display = '';
    q.style.display = '';
    gsap.fromTo(conn, { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: 'power2.out' });
    gsap.fromTo(q, { opacity: 0, scale: 0.7, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, delay: 0.15, ease: 'back.out(2)', onComplete: function() {
        connSplit.style.display = '';
        split.style.display = '';
        gsap.fromTo(connSplit, { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: 'power2.out' });
        var lbls = split.querySelectorAll(':scope > .fc-branch > .fc-lbl');
        gsap.fromTo(lbls, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, stagger: 0.1, duration: 0.35, delay: 0.15, ease: 'back.out(1.5)' });
    }});
}

function fcAnswer(qId, answer) {
    if (qId === 'q1') {
        document.getElementById('fc-q1').classList.add('fc-active');
        var branches = document.querySelectorAll('#fc-split1 > .fc-branch');
        branches.forEach(function(b, i) {
            var isSelected = (answer === 'none' && i === 0) || (answer === 'have' && i === 1);
            if (!isSelected) b.classList.add('fc-path-dim');
        });
        if (answer === 'none') {
            revealFcSublevel('fc-conn-q2a', 'fc-q2a', 'fc-conn-q2a-split', 'fc-split-q2a');
            document.getElementById('fc-q2a').classList.add('fc-active');
        } else if (answer === 'have') {
            revealFcSublevel('fc-conn-q2b', 'fc-q2b', 'fc-conn-q2b-split', 'fc-split-q2b');
            document.getElementById('fc-q2b').classList.add('fc-active');
        }
    } else if (qId === 'q2b') {
        var branches2 = document.querySelectorAll('#fc-split-q2b > .fc-branch');
        branches2.forEach(function(b, i) {
            var isSelected = (answer === 'skillup' && i === 0) || (answer === 'pro' && i === 1);
            if (!isSelected) b.classList.add('fc-path-dim');
        });
        if (answer === 'skillup') {
            revealFcSublevel('fc-conn-q3a', 'fc-q3a', 'fc-conn-q3a-split', 'fc-split-q3a');
            document.getElementById('fc-q3a').classList.add('fc-active');
        } else if (answer === 'pro') {
            revealFcSublevel('fc-conn-q3', 'fc-q3', 'fc-conn-q3-split', 'fc-split-q3');
            document.getElementById('fc-q3').classList.add('fc-active');
        }
    }
}

function revealAllResults(selectedId) {
    var DIM = 0.7;
    // Reveal ALL hidden sublevels (other branches) dimmed
    var allSubs = ['fc-conn-q2a','fc-q2a','fc-conn-q2a-split','fc-split-q2a',
                   'fc-conn-q2b','fc-q2b','fc-conn-q2b-split','fc-split-q2b',
                   'fc-conn-q3a','fc-q3a','fc-conn-q3a-split','fc-split-q3a',
                   'fc-conn-q3','fc-q3','fc-conn-q3-split','fc-split-q3'];
    allSubs.forEach(function(id) {
        var el = document.getElementById(id);
        if (el && el.style.display === 'none') {
            el.style.display = '';
            el.classList.add('fc-other-result');
            gsap.set(el, { opacity: DIM });
        }
    });
    // Reveal all result nodes + connectors
    document.querySelectorAll('.fc-result-conn, .fc-result-node').forEach(function(el) {
        if (el.style.display === 'none') {
            el.style.display = '';
            el.classList.add('fc-other-result');
            gsap.set(el, { opacity: DIM });
        } else if (el.id !== selectedId && !el.classList.contains('fc-other-result')) {
            el.classList.add('fc-other-result');
            gsap.set(el, { opacity: DIM });
        }
    });
    // Unify opacity on all dimmed elements
    document.querySelectorAll('.fc-path-dim').forEach(function(el) {
        gsap.set(el, { opacity: DIM });
    });
    document.querySelectorAll('.fc-other-result').forEach(function(el) {
        gsap.set(el, { opacity: DIM });
    });
}

function selectRoute(route) {
    // Hide CTA prompt
    var fcCta = document.getElementById('fc-cta');
    if (fcCta) gsap.to(fcCta, { opacity: 0, y: -20, duration: 0.3, onComplete: function() { fcCta.style.display = 'none'; } });

    // 1. Highlight flowchart path
    highlightFlowchartPath(route);

    // 2. Hide other results, show selected
    document.querySelectorAll('.result-section').forEach(function(el) {
        el.style.display = 'none';
        el.classList.remove('active');
    });
    var resultRoute = (route === 'zeropro2') ? 'zeropro' : route;
    var resultEl = document.getElementById('result-' + resultRoute);
    if (resultEl) {
        resultEl.style.display = 'block';
        resultEl.classList.add('active');
        gsap.fromTo(resultEl, {opacity:0, y:20}, {opacity:1, y:0, duration:0.5});
    }

    // 3. Content card recommendations
    document.querySelectorAll('.content-card').forEach(function(card) {
        card.classList.remove('recommended');
        var rec = card.getAttribute('data-rec');
        if (rec && rec.split(',').indexOf(route) !== -1) card.classList.add('recommended');
    });
}

function highlightFlowchartPath(route) {
    // Just highlight the result node that was already revealed by the click chain
    var resultNodes = {
        'elearning': 'fc-r-elearning',
        'zeropro': 'fc-r-zeropro',
        'zeropro2': 'fc-r-zeropro2',
        'ytt': 'fc-r-ytt',
        'community': 'fc-r-community',
        'fintokei': 'fc-r-fintokei'
    };
    var targetId = resultNodes[route];
    var targetNode = document.getElementById(targetId);
    if (!targetNode) return;

    // Reveal result node with animation
    var conn = targetNode.previousElementSibling;
    if (conn && conn.classList.contains('fc-result-conn')) {
        conn.style.display = '';
        gsap.fromTo(conn, { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: 'power2.out' });
    }
    targetNode.style.display = '';
    gsap.fromTo(targetNode, { opacity: 0, scale: 0.7, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, delay: 0.15, ease: 'back.out(2)' });
    targetNode.classList.add('fc-active');
    targetNode.classList.add('fc-result-active');

    // Dim the sibling branch labels
    var parentSplit = targetNode.closest('.fc-split');
    if (parentSplit) {
        parentSplit.querySelectorAll(':scope > .fc-branch').forEach(function(b) {
            if (!b.contains(targetNode)) b.classList.add('fc-path-dim');
        });
    }

    // Show all other results dimmed after a short delay
    setTimeout(function() { revealAllResults(targetId); }, 600);
}

function resetFlowchartHighlight() {
    document.querySelectorAll('.fc-active').forEach(function(el) { el.classList.remove('fc-active'); });
    document.querySelectorAll('.fc-result-active').forEach(function(el) { el.classList.remove('fc-result-active'); });
    document.querySelectorAll('.fc-path-dim').forEach(function(el) { el.classList.remove('fc-path-dim'); });
    document.querySelectorAll('.fc-result-node').forEach(function(el) { el.style.display = 'none'; el.classList.remove('fc-other-result'); gsap.set(el, { opacity: 1 }); });
    document.querySelectorAll('.fc-result-conn').forEach(function(el) { el.style.display = 'none'; el.classList.remove('fc-other-result'); gsap.set(el, { opacity: 1 }); });
    document.querySelectorAll('.fc-other-result').forEach(function(el) { el.classList.remove('fc-other-result'); gsap.set(el, { opacity: 1 }); });
    // Hide all sub-levels
    ['fc-conn-q2a','fc-q2a','fc-conn-q2a-split','fc-split-q2a',
     'fc-conn-q2b','fc-q2b','fc-conn-q2b-split','fc-split-q2b',
     'fc-conn-q3','fc-q3','fc-conn-q3-split','fc-split-q3'].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) { el.style.display = 'none'; el.classList.remove('fc-active'); }
    });
}

function toggleYttFullscreen() {
    var frame = document.getElementById('ytt-demo-frame');
    var exitBtn = document.getElementById('ytt-demo-exit-btn');
    var isFs = frame.classList.toggle('is-fullscreen');
    if (isFs) {
        exitBtn.classList.add('visible');
        document.body.style.overflow = 'hidden';
    } else {
        exitBtn.classList.remove('visible');
        document.body.style.overflow = '';
    }
}
function closeYttDemo() {
    var frame = document.getElementById('ytt-demo-frame');
    if (frame.classList.contains('is-fullscreen')) {
        toggleYttFullscreen();
    }
}
// Listen for exit message from iframe
window.addEventListener('message', function(e) {
    if (e.data && e.data.type === 'ytt-demo-exit') {
        closeYttDemo();
    }
});
// Escape key to close
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        var frame = document.getElementById('ytt-demo-frame');
        if (frame && frame.classList.contains('is-fullscreen')) {
            closeYttDemo();
        }
        var frame2 = document.getElementById('ytt-demo-frame-2');
        if (frame2 && frame2.classList.contains('is-fullscreen')) {
            closeYttDemo2();
        }
    }
});

function toggleYttFullscreen2() {
    var frame = document.getElementById('ytt-demo-frame-2');
    var exitBtn = document.getElementById('ytt-demo-exit-btn-2');
    var isFs = frame.classList.toggle('is-fullscreen');
    if (isFs) {
        exitBtn.classList.add('visible');
        document.body.style.overflow = 'hidden';
    } else {
        exitBtn.classList.remove('visible');
        document.body.style.overflow = '';
    }
}
function closeYttDemo2() {
    var frame = document.getElementById('ytt-demo-frame-2');
    if (frame.classList.contains('is-fullscreen')) {
        toggleYttFullscreen2();
    }
}

function resetRoute() {
    // Hide results
    document.querySelectorAll('.result-section').forEach(function(el) {
        el.style.display = 'none';
        el.classList.remove('active');
    });
    // Kill route-specific timelines
    if (mondaiTl) mondaiTl.kill();
    if (zeroproTl) zeroproTl.kill();
    // Reset flowchart
    resetFlowchartHighlight();
    // Scroll to flowchart
    document.getElementById('flowchart').scrollIntoView({ behavior: 'smooth' });
}

var arBegTl = null, arIntTl = null, arAdvTl = null;

function showRouteTab(route) {
    document.querySelectorAll('.route-tab').forEach(function(t) { t.classList.remove('active'); });
    document.querySelectorAll('.route-detail').forEach(function(d) { d.classList.remove('active'); });
    if (arBegTl) arBegTl.kill();
    if (arIntTl) arIntTl.kill();
    if (arAdvTl) arAdvTl.kill();
    document.querySelectorAll('.route-tab').forEach(function(t) { if (t.dataset.route === route) t.classList.add('active'); });
    var detail = document.getElementById('rd-' + route);
    if (detail) { detail.classList.add('active'); gsap.fromTo(detail, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.35 }); }
    if (route === 'elearning') animateArBeginner();
    else if (route === 'ytt') animateArIntermediate();
    else if (route === 'zeropro') animateArAdvanced();
    // community and fintokei have no special animations
}

var scrollTriggerInstances = [];

function setupAnimations() {
    scrollTriggerInstances.forEach(function(st) { st.kill(); });
    scrollTriggerInstances = [];
    var triggerStart = "top 95%";

    // Features section animation
    // Features: カードが回転しながら下から飛び上がる
    scrollTriggerInstances.push(ScrollTrigger.create({ trigger: '#features', start: triggerStart, onEnter: function() {
        gsap.fromTo('#features .badge', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4 });
        gsap.fromTo('#features .heading-lg', { opacity: 0, scale: 0.6, filter: 'blur(10px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out', delay: 0.1 });
        gsap.fromTo('.feature-card', { opacity: 0, y: 120, rotationX: 40, transformPerspective: 800 }, { opacity: 1, y: 0, rotationX: 0, stagger: 0.2, duration: 0.8, ease: "power3.out", delay: 0.3, onComplete: animateFeatureCards });
    }, once: true }));

    // E-learning: 画面全体がズームインして現れる
    scrollTriggerInstances.push(ScrollTrigger.create({ trigger: '#elearning-section', start: triggerStart, onEnter: function() {
        gsap.fromTo('.elearning-text', { opacity: 0, y: 60, scale: 0.85 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" });
        gsap.fromTo('.el-sim', { opacity: 0, scale: 0.5, rotation: -3 }, { opacity: 1, scale: 1, rotation: 0, duration: 1, ease: "elastic.out(1, 0.6)", delay: 0.25 });
        initElSim();
    }, once: true }));

    // Result sections (animate steps when visible)
    document.querySelectorAll('.result-section').forEach(function(resultEl) {
        resultEl.querySelectorAll('.route-step-item').forEach(function(step, i) {
            var children = step.children;
            var fromLeft = i % 2 === 0;
            if (children[0]) { var st1 = ScrollTrigger.create({ trigger: step, start: triggerStart, onEnter: function() { gsap.fromTo(children[0], { opacity: 0, x: fromLeft ? -80 : 80 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }); }, once: true }); scrollTriggerInstances.push(st1); }
            if (children[1]) { var st2 = ScrollTrigger.create({ trigger: step, start: triggerStart, onEnter: function() { gsap.fromTo(children[1], { opacity: 0, x: fromLeft ? 80 : -80, scale: 0.9 }, { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: "power3.out", delay: 0.15 }); }, once: true }); scrollTriggerInstances.push(st2); }
        });
    });

    // Flowchart: 見出しがタイプライター風に、質問ノードがバウンスイン
    scrollTriggerInstances.push(ScrollTrigger.create({ trigger: '#flowchart', start: triggerStart, onEnter: function() {
        gsap.fromTo('#flowchart .heading-lg', { opacity: 0, letterSpacing: '0.5em', filter: 'blur(8px)' }, { opacity: 1, letterSpacing: 'normal', filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' });
        gsap.fromTo('#flowchart > p', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.4 });
        gsap.fromTo('#fc-q1', { opacity: 0, scale: 0, rotation: 10 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: "elastic.out(1, 0.5)", delay: 0.6, onComplete: function() { revealFcLevel1(); } });
    }, once: true }));

    // All routes: タブが横からスライドイン
    scrollTriggerInstances.push(ScrollTrigger.create({ trigger: '#all-routes', start: triggerStart, onEnter: function() {
        gsap.fromTo('#all-routes .heading-lg', { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' });
        gsap.fromTo('.route-tabs .route-tab', { opacity: 0, x: 60, rotation: 5 }, { opacity: 1, x: 0, rotation: 0, stagger: 0.12, duration: 0.5, ease: 'back.out(1.5)', delay: 0.2 });
    }, once: true }));

    var yttPanelAnims = [animateYttP1, animateCandles, animateYttP3, animateYttP4, animateYttP5, animateYttP6];
    var yttSceneIds = ['#scene-ytt-p1', '#scene-ytt', '#scene-ytt-p3', '#scene-ytt-p4', '#scene-ytt-p5', '#scene-ytt-p6'];
    var yttAnimPlayed = [false, false, false, false, false, false];
    for (var pi = 0; pi < 6; pi++) {
        (function(idx) {
            var panelId = '#ytt-p' + (idx + 1);
            var tl = gsap.timeline({
                scrollTrigger: {
                    trigger: panelId,
                    start: idx === 0 ? 'top 80%' : 'top 40%',
                    end: idx === 0 ? 'top 30%' : 'top top',
                    scrub: 0.8
                }
            });
            tl.fromTo(panelId + ' .ytt-panel-text', { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 1, ease: 'power2.out' }, 0);
            tl.fromTo(yttSceneIds[idx], { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' }, 0.1);
            scrollTriggerInstances.push(tl.scrollTrigger);
            var st = ScrollTrigger.create({ trigger: panelId, start: idx === 0 ? 'top 60%' : 'top 30%', onEnter: function() {
                if (!yttAnimPlayed[idx]) { yttAnimPlayed[idx] = true; yttPanelAnims[idx](); }
            }, once: true });
            scrollTriggerInstances.push(st);
        })(pi);
    }


    // Notification: ステップが階段状にスライドイン
    scrollTriggerInstances.push(ScrollTrigger.create({ trigger: '#notif-section', start: triggerStart, onEnter: function() {
        gsap.fromTo('#notif-section .heading-lg', { opacity: 0, y: -30, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' });
        gsap.fromTo('.notif-step', { opacity: 0, x: -100, skewX: -5 }, { opacity: 1, x: 0, skewX: 0, stagger: 0.2, duration: 0.6, ease: 'power3.out', delay: 0.3 });
        gsap.fromTo('#scene-discord', { opacity: 0, y: 80, rotation: 3 }, { opacity: 1, y: 0, rotation: 0, duration: 0.9, ease: 'power3.out', delay: 0.4 });
        animateDiscord();
    }, once: true }));

    // Community: チャットが中央からズーム＋ブラー解除で登場
    scrollTriggerInstances.push(ScrollTrigger.create({ trigger: '#community-section', start: triggerStart, onEnter: function() {
        document.querySelectorAll('.comm-row').forEach(function(row, i) { gsap.fromTo(row, { opacity: 0, y: 60, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, delay: 0.2 + i * 0.2, ease: 'power3.out' }); });
    }, once: true }));

    // Content: カードが放射状にポップイン
    scrollTriggerInstances.push(ScrollTrigger.create({ trigger: '#content-section', start: triggerStart, onEnter: function() {
        gsap.fromTo('#content-section .heading-lg', { opacity: 0, scale: 1.3, filter: 'blur(10px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' });
        gsap.fromTo('.content-tab', { opacity: 0, y: -20 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.3, delay: 0.2 });
        document.querySelectorAll('.content-card').forEach(function(card, i) {
            var angle = ((i % 4) - 1.5) * 30;
            var dist = 60 + Math.random() * 40;
            var dx = Math.sin(angle * Math.PI / 180) * dist;
            var dy = dist;
            gsap.fromTo(card, { opacity: 0, x: dx, y: dy, scale: 0.7, rotation: (Math.random() - 0.5) * 10 }, { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: 0.6, delay: 0.4 + i * 0.06, ease: 'back.out(1.2)' });
        });
    }, once: true }));

    // Founder: 横からカーテンが開くように登場
    scrollTriggerInstances.push(ScrollTrigger.create({ trigger: '#founder-section', start: triggerStart, onEnter: function() {
        gsap.fromTo('#founder-section .heading-lg', { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' });
        gsap.fromTo('.founder-avatar', { opacity: 0, scale: 0, rotation: -15 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)', delay: 0.2 });
        gsap.fromTo('.founder-info', { opacity: 0, x: 40, filter: 'blur(6px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out', delay: 0.5 });
    }, once: true }));

    // CTA: 全体が大きくバウンスしてインパクトのある登場
    scrollTriggerInstances.push(ScrollTrigger.create({ trigger: '#cta-section', start: triggerStart, onEnter: function() {
        gsap.fromTo('.cta-section h2', { opacity: 0, scale: 0.3, y: 60, filter: 'blur(12px)' }, { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'elastic.out(1, 0.5)' });
        gsap.fromTo('.cta-section .subtitle', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.3 });
        gsap.fromTo('.cta-section .btn', { opacity: 0, scale: 0, rotation: -10 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.7, delay: 0.5, ease: 'elastic.out(1, 0.4)' });
    }, once: true }));
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    setupAnimations();
});
