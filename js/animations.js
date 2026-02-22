var candleTl = null, yttP1Tl = null, yttP3Tl = null, yttP4Tl = null, yttP5Tl = null, commChatTl = null;

var yttAnimFuncs = [null, null, null, null, null, null]; // set after function definitions

var yttAnimPaused = [false, false, false, false, false, false];
var yttAnimDone = [false, false, false, false, false, false];

function yttShowStop(idx) {
    yttAnimDone[idx] = false;
    yttAnimPaused[idx] = false;
    var ctrl = document.querySelectorAll('.ytt-anim-ctrl')[idx];
    if (ctrl) {
        var playBtn = ctrl.querySelector('.ytt-play-btn');
        if (playBtn) playBtn.style.display = 'none';
    }
}
function yttShowReplay(idx) {
    yttAnimDone[idx] = true;
    yttAnimPaused[idx] = false;
    var ctrl = document.querySelectorAll('.ytt-anim-ctrl')[idx];
    if (!ctrl) return;
    ctrl.querySelector('.ytt-replay-btn').style.display = 'flex';
}
function yttTogglePause(idx) {
    var tls = [yttP1Tl, candleTl, yttP3Tl, yttP4Tl, yttP5Tl, yttP6Tl];
    var tl = tls[idx];
    if (!tl) return;
    var ctrl = document.querySelectorAll('.ytt-anim-ctrl')[idx];
    var playBtn = ctrl ? ctrl.querySelector('.ytt-play-btn') : null;
    if (yttAnimPaused[idx]) {
        tl.resume();
        yttAnimPaused[idx] = false;
        if (playBtn) playBtn.style.display = 'none';
    } else {
        tl.pause();
        yttAnimPaused[idx] = true;
        if (playBtn) playBtn.style.display = 'flex';
    }
}
function yttReplayAnim(idx) {
    yttAnimDone[idx] = false;
    yttAnimPaused[idx] = false;
    var ctrl = document.querySelectorAll('.ytt-anim-ctrl')[idx];
    if (ctrl) ctrl.querySelector('.ytt-replay-btn').style.display = 'none';
    if (yttAnimFuncs[idx]) yttAnimFuncs[idx]();
}

document.addEventListener('click', function(e) {
    var replayBtn = e.target.closest('.ytt-replay-btn');
    if (replayBtn) { yttReplayAnim(+replayBtn.parentElement.dataset.panel); return; }
    var playBtn = e.target.closest('.ytt-play-btn');
    if (playBtn) {
        var idx = +playBtn.parentElement.dataset.panel;
        yttTogglePause(idx);
        return;
    }
    var scene = e.target.closest('.ytt-panel-scene');
    if (scene) {
        var panel = scene.querySelector('.ytt-anim-ctrl');
        if (!panel) return;
        var idx = +panel.dataset.panel;
        if (yttAnimDone[idx]) return;
        yttTogglePause(idx);
    }
});

function animateCandles() {
    if (candleTl) candleTl.kill();
    yttShowStop(1);
    var candles = document.querySelectorAll('#scene-ytt .candle');
    var scenarioPath = document.querySelector('#scene-ytt .scenario-path');
    var buyMarker = document.getElementById('ytt-buy');
    var tpMarker = document.getElementById('ytt-tp');
    var slMarker = document.getElementById('ytt-sl');
    var status = document.querySelector('#scene-ytt .ytt-status');
    candleTl = gsap.timeline({ repeat: 0, onComplete: function() { yttShowReplay(1); } });
    candleTl.set(candles, { opacity: 0 });
    candleTl.set(scenarioPath, { strokeDashoffset: 300, opacity: 0 });
    candleTl.set([buyMarker, tpMarker, slMarker], { opacity: 0, scale: 1 });
    candleTl.set(status, { opacity: 0 });
    candles.forEach(function(c, i) { candleTl.to(c, { opacity: 1, duration: 0.08 }, 0.15 + i * 0.05); });
    candleTl.call(function() { status.textContent = 'シナリオ作成中...'; });
    candleTl.to(status, { opacity: 1, duration: 0.3 }, "+=0.15");
    candleTl.to(scenarioPath, { strokeDashoffset: 0, opacity: 1, duration: 1, ease: "power1.inOut" }, "+=0.15");
    candleTl.to(buyMarker, { opacity: 1, duration: 0.25, ease: "back.out(2.5)" }, "+=0.05");
    candleTl.to(tpMarker, { opacity: 1, duration: 0.25, ease: "back.out(2.5)" }, "+=0.05");
    candleTl.to(slMarker, { opacity: 1, duration: 0.25, ease: "back.out(2.5)" }, "+=0.05");
    candleTl.call(function() { status.textContent = 'シナリオ完成'; });
}

function animateYttP1() {
    if (yttP1Tl) yttP1Tl.kill();
    yttShowStop(0);
    var panel=document.getElementById('p1-panel'),title=document.getElementById('p1-title'),buy=document.getElementById('p1-buy'),sell=document.getElementById('p1-sell'),lot=document.getElementById('p1-lot'),cls=document.getElementById('p1-cls'),half=document.getElementById('p1-half'),pl=document.getElementById('p1-pl');
    var plVal = document.getElementById('p1-pl-val');
    var plDot = document.getElementById('p1-pl-dot');
    var plCounter = { v: 0 };
    yttP1Tl = gsap.timeline({ repeat: 0, onComplete: function() { yttShowReplay(0); } });
    yttP1Tl.set([panel,title,buy,sell,lot,cls,half,pl], { opacity: 0 });
    yttP1Tl.set(plCounter, { v: 0 });
    yttP1Tl.to(panel, { opacity: 1, duration: 0.4 }, 0.2);
    yttP1Tl.to(title, { opacity: 1, duration: 0.3 }, 0.4);
    yttP1Tl.to(lot, { opacity: 1, duration: 0.3 }, 0.7);
    yttP1Tl.to([sell,buy], { opacity: 1, duration: 0.3, stagger: 0.1, ease: 'back.out(2)' }, 1.1);
    yttP1Tl.to([cls,half], { opacity: 1, duration: 0.3, stagger: 0.15, ease: 'back.out(1.5)' }, 1.6);
    // BUY click
    yttP1Tl.to(buy, { scale: 0.93, duration: 0.1, transformOrigin: 'center center' }, 2.3);
    yttP1Tl.to(buy, { scale: 1, duration: 0.15 }, 2.4);
    // P/L appears after BUY
    yttP1Tl.to(pl, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 2.6);
    // Blink dot throughout P/L phase
    yttP1Tl.to(plDot, { opacity: 0.3, duration: 0.3, yoyo: true, repeat: 19 }, 2.8);
    // P/L fluctuates: 0 → +3200 → -1500 → +4800 → -800 → +7200 → +5100 → +9600 → +12500 then close
    var plSteps = [0, 3200, -1500, 4800, -800, 7200, 5100, 9600, 12500];
    plSteps.forEach(function(v, i) {
        yttP1Tl.to(plCounter, { v: v, duration: 0.6, ease: 'power1.inOut',
            onUpdate: function() {
                if (!plVal) return;
                var n = Math.round(plCounter.v);
                var color = n >= 0 ? '#4ade80' : '#ef4444';
                var sign = n >= 0 ? '+' : '';
                plVal.textContent = sign + n.toLocaleString() + ' 円';
                plVal.setAttribute('fill', color);
            }
        }, 3.0 + i * 0.8);
    });
    // 全決済 click to close at +12,500
    var clsTime = 3.0 + plSteps.length * 0.8 + 0.3;
    yttP1Tl.to(cls, { scale: 0.93, duration: 0.1, transformOrigin: 'center center' }, clsTime);
    yttP1Tl.to(cls, { scale: 1, duration: 0.15 }, clsTime + 0.1);
    // Flash P/L green on close
    yttP1Tl.to(plVal, { attr: { 'font-size': 17 }, duration: 0.15, yoyo: true, repeat: 1 }, clsTime + 0.2);
}

function animateYttP3() {
    if (yttP3Tl) yttP3Tl.kill();
    yttShowStop(2);
    var candles=document.getElementById('p3-candles');
    var hl1=document.getElementById('p3-hl1'),hl1Lbl=document.getElementById('p3-hl1-lbl');
    var hl2=document.getElementById('p3-hl2'),hl2Lbl=document.getElementById('p3-hl2-lbl');
    var hl3=document.getElementById('p3-hl3'),hl3Lbl=document.getElementById('p3-hl3-lbl');
    var hl4=document.getElementById('p3-hl4');
    var ch1=document.getElementById('p3-ch1'),ch2=document.getElementById('p3-ch2');
    var trend=document.getElementById('p3-trend');
    var tr1=document.getElementById('p3-tr1'),tr2=document.getElementById('p3-tr2'),tr3=document.getElementById('p3-tr3'),tr4=document.getElementById('p3-tr4');
    var econ=document.getElementById('p3-econ'),econT=document.getElementById('p3-econ-t');
    yttP3Tl = gsap.timeline({ repeat: 0, onComplete: function() { yttShowReplay(2); } });
    // Reset
    yttP3Tl.set(candles, { opacity: 0 });
    yttP3Tl.set([hl1Lbl,hl2Lbl,hl3,hl3Lbl,hl4,trend,tr1,tr2,tr3,tr4,econ,econT], { opacity: 0 });
    yttP3Tl.set([hl1,hl2], { attr: { 'stroke-dashoffset': 195 } });
    yttP3Tl.set([ch1,ch2], { attr: { 'stroke-dashoffset': 220 } });
    // Phase 1: Candles fade in
    yttP3Tl.to(candles, { opacity: 0.25, duration: 0.5 }, 0.2);
    // Phase 2: Horizontal lines by importance (red→cyan solid→cyan dashed→white dashed)
    yttP3Tl.to(hl1, { attr: { 'stroke-dashoffset': 0 }, duration: 0.8, ease: 'power1.inOut' }, 0.8);
    yttP3Tl.to(hl1Lbl, { opacity: 1, duration: 0.25 }, 1.4);
    yttP3Tl.to(hl2, { attr: { 'stroke-dashoffset': 0 }, duration: 0.7, ease: 'power1.inOut' }, 1.7);
    yttP3Tl.to(hl2Lbl, { opacity: 1, duration: 0.25 }, 2.2);
    yttP3Tl.to(hl3, { opacity: 1, duration: 0.5 }, 2.5);
    yttP3Tl.to(hl3Lbl, { opacity: 1, duration: 0.25 }, 2.8);
    yttP3Tl.to(hl4, { opacity: 1, duration: 0.5 }, 3.1);
    // Phase 3: Channel lines draw in diagonally
    yttP3Tl.to(ch1, { attr: { 'stroke-dashoffset': 0 }, duration: 0.9, ease: 'power1.inOut' }, 3.6);
    yttP3Tl.to(ch2, { attr: { 'stroke-dashoffset': 0 }, duration: 0.9, ease: 'power1.inOut' }, 3.8);
    // Phase 4: Trend panel slides in, rows appear one by one
    yttP3Tl.fromTo(trend, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }, 4.8);
    yttP3Tl.to(tr1, { opacity: 1, duration: 0.2 }, 5.1);
    yttP3Tl.to(tr2, { opacity: 1, duration: 0.2 }, 5.3);
    yttP3Tl.to(tr3, { opacity: 1, duration: 0.2 }, 5.5);
    yttP3Tl.to(tr4, { opacity: 1, duration: 0.2 }, 5.7);
    // Phase 5: Economic indicator drops in
    yttP3Tl.to(econ, { opacity: 0.7, duration: 0.4 }, 6.1);
    yttP3Tl.to(econT, { opacity: 1, duration: 0.3 }, 6.3);
    // Hold
}

function animateYttP4() {
    if (yttP4Tl) yttP4Tl.kill();
    yttShowStop(3);
    var candles=document.getElementById('p4-candles'),
        entry2=document.getElementById('p4-entry2'),dash=document.getElementById('p4-dash'),exit2=document.getElementById('p4-exit2'),
        reasonText=document.getElementById('p4-reason-text'),
        reasonBox=document.getElementById('p4-reason-box'),reasonSel=document.getElementById('p4-reason-sel'),
        stats=document.getElementById('p4-stats'),
        sWr=document.getElementById('p4-s-wr'),sMr=document.getElementById('p4-s-mr'),
        sEv=document.getElementById('p4-s-ev'),sPl=document.getElementById('p4-s-pl'),
        toggle=document.getElementById('p4-toggle');
    yttP4Tl = gsap.timeline({ repeat: 0, onComplete: function() { yttShowReplay(3); } });
    yttP4Tl.set([candles,entry2,dash,exit2,reasonText,reasonBox,stats,sWr,sMr,sEv,sPl,toggle], { opacity: 0 });
    if (reasonSel) yttP4Tl.set(reasonSel, { opacity: 0 });
    /* Phase 1: ローソク足表示 */
    yttP4Tl.to(candles, { opacity: 1, duration: 0.6 }, 0.3);
    /* Phase 2: ショートエントリー(青↓) */
    yttP4Tl.fromTo(entry2, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, 1.0);
    /* Phase 3: 青点線 → 損切(×) */
    yttP4Tl.to(dash, { opacity: 1, duration: 0.4 }, 1.4);
    yttP4Tl.fromTo(exit2, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(3)', transformOrigin: 'center center' }, 1.6);
    /* Phase 4: ×ダブルクリック → 理由選択ドロップダウン */
    yttP4Tl.fromTo(exit2, { scale: 1 }, { scale: 1.4, duration: 0.1, transformOrigin: 'center center', yoyo: true, repeat: 1 }, 2.2);
    yttP4Tl.fromTo(reasonBox, { opacity: 0, y: -5 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 2.5);
    /* Phase 5: 理由選択ハイライト */
    if (reasonSel) yttP4Tl.to(reasonSel, { opacity: 1, duration: 0.25 }, 3.1);
    /* Phase 6: ドロップダウン閉じる → チャート上に理由テキスト表示 */
    yttP4Tl.to(reasonBox, { opacity: 0, duration: 0.25 }, 4.0);
    yttP4Tl.fromTo(reasonText, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 4.2);
    /* Phase 7: 統計パネル表示 */
    yttP4Tl.fromTo(stats, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 4.4);
    yttP4Tl.to(sWr, { opacity: 1, duration: 0.25 }, 4.8);
    yttP4Tl.to(sMr, { opacity: 1, duration: 0.25 }, 5.0);
    yttP4Tl.to(sEv, { opacity: 1, duration: 0.25 }, 5.2);
    yttP4Tl.to(sPl, { opacity: 1, duration: 0.25 }, 5.4);
    yttP4Tl.to(toggle, { opacity: 1, duration: 0.25 }, 5.6);
}

function animateYttP5() {
    if (yttP5Tl) yttP5Tl.kill();
    yttShowStop(4);
    var title=document.getElementById('p5-title'),
        balance=document.getElementById('p5-balance'),
        rate=document.getElementById('p5-rate'),
        arrow=document.getElementById('p5-arrow'),
        maxloss=document.getElementById('p5-maxloss'),
        lot=document.getElementById('p5-lot');
    yttP5Tl = gsap.timeline({ repeat: 0, onComplete: function() { yttShowReplay(4); } });
    yttP5Tl.set([title,balance,rate,arrow,maxloss,lot], { opacity: 0 });
    yttP5Tl.to(title, { opacity: 1, duration: 0.8 }, 0.5);
    yttP5Tl.to(balance, { opacity: 1, duration: 0.8 }, 1.8);
    yttP5Tl.to(rate, { opacity: 1, duration: 0.8 }, 3.0);
    yttP5Tl.to(arrow, { opacity: 1, duration: 0.5 }, 4.2);
    yttP5Tl.to(maxloss, { opacity: 1, duration: 0.8 }, 5.0);
    yttP5Tl.fromTo(lot, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)', transformOrigin: 'center center' }, 6.2);
}

var yttP6Tl = null;
function animateYttP6() {
    if (yttP6Tl) yttP6Tl.kill();
    yttShowStop(5);
    var candles=document.getElementById('p6-candles'),
        panel=document.getElementById('p6-panel'),
        diag=document.getElementById('p6-diag'),
        diagLabel=document.getElementById('p6-diag-label'),
        bell=document.getElementById('p6-bell');
    yttP6Tl = gsap.timeline({ repeat: 0, onComplete: function() { yttShowReplay(5); } });
    yttP6Tl.set([candles,panel,diag,diagLabel,bell], { opacity: 0 });
    /* Phase 1: ローソク足表示 */
    yttP6Tl.to(candles, { opacity: 1, duration: 0.8 }, 0.3);
    /* Phase 2: 通知パネル表示（左上） */
    yttP6Tl.fromTo(panel, { opacity: 0, y: -5 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 1.5);
    /* Phase 3: 斜め通知ライン出現 */
    yttP6Tl.to(diag, { opacity: 1, duration: 1.0 }, 2.8);
    yttP6Tl.to(diagLabel, { opacity: 1, duration: 0.6 }, 3.3);
    /* Phase 4: スマホ通知バナー（上からぬっと出て、すっと引っ込む） */
    yttP6Tl.fromTo(bell, { opacity: 1, y: -50 }, { y: 0, duration: 0.6, ease: 'power2.out' }, 5.0);
    yttP6Tl.to(bell, { y: -50, duration: 0.4, ease: 'power2.in' }, 7.5);
}

yttAnimFuncs = [animateYttP1, animateCandles, animateYttP3, animateYttP4, animateYttP5, animateYttP6];

var discordTl = null;
function animateDiscord() {
    if (discordTl) discordTl.kill();
    var cursor=document.getElementById('d-cursor'),popup=document.getElementById('d-popup'),label=document.getElementById('d-step-label');
    discordTl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
    discordTl.set(cursor, { opacity: 1, left: 22, top: 26 }).set(popup, { opacity: 0 }).set(label, { textContent: '手順① サーバー通知設定' })
        .to(cursor, { left: 22, top: 26, duration: 0.4 }).to(popup, { opacity: 1, duration: 0.25 }, "+=0.3").to({}, { duration: 1.2 })
        .to(popup, { opacity: 0, duration: 0.25 }).set(label, { textContent: '手順② チャンネル通知設定' })
        .to(cursor, { left: 160, top: 68, duration: 0.5 }).to(popup, { opacity: 1, duration: 0.25 }, "+=0.2").to({}, { duration: 1.2 })
        .to(popup, { opacity: 0, duration: 0.25 }).set(label, { textContent: '✅ 設定完了！' }).to({}, { duration: 1.2 }).to(cursor, { opacity: 0, duration: 0.25 });
}

var zeroproTl = null;
function animateZeropro() {
    if (zeroproTl) zeroproTl.kill();
    var stageNames = ['基礎の理解','ライン','ナウキャスト・シナリオ','理想タイミング','現実タイミング','データ＆デモ','リアル'];
    var stageDays = [1,15,28,42,55,68,78];
    var dayEl=document.getElementById('zp-day'),nameEl=document.getElementById('zp-stage-name');
    var cy = ['zp-cy1','zp-cya1','zp-cy2','zp-cya2','zp-cy3','zp-cya3','zp-cyok'].map(function(id){return document.getElementById(id);});
    var fill=document.getElementById('zp-progress-fill'),goal=document.getElementById('zp-goal');
    function resetNodes(){for(var i=1;i<=7;i++){var n=document.getElementById('zp-n'+i);n.classList.remove('zp-active','zp-done');n.innerHTML=i+'<span class="zp-node-lbl">'+['基礎','ライン','シナリオ','理想','現実','デモ','リアル'][i-1]+'</span>';}for(var j=1;j<=6;j++){document.getElementById('zp-c'+j).classList.remove('zp-done');}}
    function activateStage(idx){var n=document.getElementById('zp-n'+(idx+1));n.classList.add('zp-active');if(idx>0){var prev=document.getElementById('zp-n'+idx);prev.classList.remove('zp-active');prev.classList.add('zp-done');prev.innerHTML='✓<span class="zp-node-lbl">'+['基礎','ライン','シナリオ','理想','現実','デモ','リアル'][idx-1]+'</span>';document.getElementById('zp-c'+idx).classList.add('zp-done');}}
    zeroproTl = gsap.timeline({ repeat: -1, repeatDelay: 2 });
    zeroproTl.call(resetNodes);
    zeroproTl.set([nameEl,dayEl],{opacity:0});zeroproTl.set(cy,{opacity:0});zeroproTl.set(fill,{width:'0%'});zeroproTl.set(goal,{opacity:0});
    zeroproTl.call(function(){activateStage(0);dayEl.textContent='Day 1 / 90';nameEl.textContent=stageNames[0];});
    zeroproTl.to(dayEl,{opacity:1,duration:0.3});zeroproTl.to(nameEl,{opacity:1,duration:0.3},"-=0.15");zeroproTl.to(fill,{width:'5%',duration:0.3},"<");
    zeroproTl.to(cy[0],{opacity:1,duration:0.2},"+=0.3");zeroproTl.to(cy[1],{opacity:1,duration:0.15},"+=0.08");zeroproTl.to(cy[2],{opacity:1,duration:0.2},"+=0.08");zeroproTl.to(cy[3],{opacity:1,duration:0.15},"+=0.08");zeroproTl.to(cy[4],{opacity:1,duration:0.2},"+=0.08");zeroproTl.to(cy[5],{opacity:1,duration:0.15},"+=0.08");zeroproTl.to(cy[6],{opacity:1,duration:0.3},"+=0.08");
    zeroproTl.to(fill,{width:'14%',duration:0.3},"<");zeroproTl.to({},{duration:0.8});
    zeroproTl.to([nameEl].concat(cy),{opacity:0,duration:0.2});
    for(var s=1;s<=5;s++){(function(idx){var prog=Math.round((stageDays[idx]+10)/90*100)+'%';zeroproTl.call(function(){activateStage(idx);dayEl.textContent='Day '+stageDays[idx]+' / 90';nameEl.textContent=stageNames[idx];});zeroproTl.to(nameEl,{opacity:1,duration:0.25});zeroproTl.to(fill,{width:prog,duration:0.25},"<");zeroproTl.to({},{duration:0.35});zeroproTl.to(nameEl,{opacity:0,duration:0.15});})(s);}
    zeroproTl.call(function(){activateStage(6);dayEl.textContent='Day 78 / 90';nameEl.textContent=stageNames[6];});
    zeroproTl.to(nameEl,{opacity:1,duration:0.3});zeroproTl.set(cy,{opacity:0});
    zeroproTl.to(cy[0],{opacity:1,duration:0.2},"+=0.25");zeroproTl.to(cy[1],{opacity:1,duration:0.15},"+=0.06");zeroproTl.to(cy[2],{opacity:1,duration:0.2},"+=0.06");zeroproTl.to(cy[3],{opacity:1,duration:0.15},"+=0.06");zeroproTl.to(cy[4],{opacity:1,duration:0.2},"+=0.06");zeroproTl.to(cy[5],{opacity:1,duration:0.15},"+=0.06");zeroproTl.to(cy[6],{opacity:1,duration:0.3},"+=0.06");
    zeroproTl.to(fill,{width:'90%',duration:0.3},"<");zeroproTl.to({},{duration:0.8});
    zeroproTl.call(function(){var n7=document.getElementById('zp-n7');n7.classList.remove('zp-active');n7.classList.add('zp-done');n7.innerHTML='✓<span class="zp-node-lbl">リアル</span>';document.getElementById('zp-c6').classList.add('zp-done');dayEl.textContent='Day 90 / 90';});
    zeroproTl.to([nameEl].concat(cy),{opacity:0,duration:0.25});zeroproTl.to(fill,{width:'100%',duration:0.5,ease:"power2.out"});
    zeroproTl.call(function(){nameEl.textContent='プロトレーダーへ';});zeroproTl.to(nameEl,{opacity:1,duration:0.5,ease:"back.out(1.5)"});zeroproTl.to(goal,{opacity:1,duration:0.4,ease:"back.out(2)"},"-=0.2");
    zeroproTl.to({},{duration:2.5});zeroproTl.to([nameEl,dayEl,goal],{opacity:0,duration:0.4});zeroproTl.to(fill,{width:'0%',duration:0.3});zeroproTl.call(resetNodes);
}

var mondaiTl = null;
function animateMondai() {
    if (mondaiTl) mondaiTl.kill();
    var header=document.getElementById('md-header'),
        candles=document.getElementById('md-candles'),
        lines=document.getElementById('md-lines'),
        catBg=document.getElementById('md-cat-bg'),
        catTxt=document.getElementById('md-cat'),
        overlay=document.getElementById('md-answer-overlay'),
        cats=document.getElementById('md-cats'),
        a1=document.getElementById('md-arrow1'),
        a2=document.getElementById('md-arrow2'),
        a3=document.getElementById('md-arrow3');
    mondaiTl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });
    /* reset */
    mondaiTl.set([header,candles,lines,overlay,cats],{opacity:0});
    mondaiTl.set([a1,a2,a3],{opacity:0});
    mondaiTl.call(function(){catTxt.textContent="ライン問題";catBg.setAttribute("fill","#f472b6");});
    /* Phase 1: チャート+ヘッダー(ライン問題) */
    mondaiTl.to(header,{opacity:1,duration:0.4,ease:"power2.out"},0.2);
    mondaiTl.to(candles,{opacity:1,duration:0.5,ease:"power2.out"},0.3);
    /* Phase 2: ライン回答 — ヘッダー変更+ライン描画 */
    mondaiTl.to(catBg,{attr:{fill:"#818cf8"},duration:0.3},"+=1.2");
    mondaiTl.call(function(){catTxt.textContent="ライン回答";});
    mondaiTl.to(lines,{opacity:1,duration:0.7,ease:"power2.out"},"+=0.1");
    /* Phase 3: 黄色い解説オーバーレイ */
    mondaiTl.to(overlay,{opacity:1,duration:0.4,ease:"power2.out"},"+=0.6");
    /* Phase 4: 余韻 → 全フェードアウト */
    mondaiTl.to({},{duration:2});
    mondaiTl.to([header,candles,lines,overlay],{opacity:0,duration:0.5});
    /* Phase 5: カテゴリ矢印(おすすめの進め方) */
    mondaiTl.to(cats,{opacity:1,duration:0.3},"+=0.2");
    mondaiTl.to(a1,{opacity:1,duration:0.4,ease:"back.out(1.7)"},"+=0.2");
    mondaiTl.to(a2,{opacity:1,duration:0.4,ease:"back.out(1.7)"},"+=0.3");
    mondaiTl.to(a3,{opacity:1,duration:0.4,ease:"back.out(1.7)"},"+=0.3");
    /* Phase 6: 余韻 → フェードアウト */
    mondaiTl.to({},{duration:2.5});
    mondaiTl.to(cats,{opacity:0,duration:0.5});
}

function animateArBeginner() {
    if (arBegTl) arBegTl.kill();
    var n1=document.getElementById('arb-n1'),n2=document.getElementById('arb-n2'),n3=document.getElementById('arb-n3'),l1=document.getElementById('arb-l1'),l2=document.getElementById('arb-l2'),t1=document.getElementById('arb-t1'),t2=document.getElementById('arb-t2'),t3=document.getElementById('arb-t3'),status=document.getElementById('arb-status');
    arBegTl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });
    arBegTl.set([n1,n2,n3],{fill:'#334155'});arBegTl.set([l1,l2],{attr:{'stroke-dashoffset':70}});arBegTl.set([t1,t2,t3],{fill:'rgba(255,255,255,0.4)'});arBegTl.set(status,{opacity:0});
    arBegTl.to(n1,{fill:'#818cf8',duration:0.3,ease:'power2.out'},0.3);arBegTl.to(t1,{fill:'#a5b4fc',duration:0.3},0.3);arBegTl.fromTo(status,{opacity:0},{opacity:1,duration:0.2},0.3);arBegTl.set(status,{textContent:'STEP 1: e-ラーニング'},0.3);
    arBegTl.to(l1,{attr:{'stroke-dashoffset':0},duration:0.5,ease:'none'},1.0);arBegTl.to(n2,{fill:'#818cf8',duration:0.3},1.5);arBegTl.to(t2,{fill:'#a5b4fc',duration:0.3},1.5);arBegTl.set(status,{textContent:'STEP 2: YouTube学習'},1.5);
    arBegTl.to(l2,{attr:{'stroke-dashoffset':0},duration:0.5,ease:'none'},2.2);arBegTl.to(n3,{fill:'#818cf8',duration:0.3},2.7);arBegTl.to(t3,{fill:'#a5b4fc',duration:0.3},2.7);arBegTl.set(status,{textContent:'STEP 3: 実践スタート!'},2.7);
    arBegTl.to({},{duration:2.5});arBegTl.to(status,{opacity:0,duration:0.4});
}

function animateArIntermediate() {
    if (arIntTl) arIntTl.kill();
    var box1=document.getElementById('ari-box1'),box2=document.getElementById('ari-box2'),ic1=document.getElementById('ari-ic1'),ic2=document.getElementById('ari-ic2'),lb1=document.getElementById('ari-lb1'),lb2=document.getElementById('ari-lb2'),d1=document.getElementById('ari-d1'),d2=document.getElementById('ari-d2'),plus=document.getElementById('ari-plus'),status=document.getElementById('ari-status');
    arIntTl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });
    arIntTl.set([box1,box2,ic1,ic2,lb1,lb2,d1,d2,plus,status],{opacity:0});
    arIntTl.to(box1,{opacity:1,duration:0.4,ease:'power2.out'},0.3);arIntTl.to(ic1,{opacity:1,duration:0.3},0.5);arIntTl.to(lb1,{opacity:1,duration:0.3},0.65);arIntTl.to(d1,{opacity:1,duration:0.3},0.8);
    arIntTl.fromTo(plus,{opacity:0,scale:0.5},{opacity:1,scale:1,duration:0.3,ease:'back.out(2)',transformOrigin:'center center'},1.2);
    arIntTl.to(box2,{opacity:1,duration:0.4,ease:'power2.out'},1.5);arIntTl.to(ic2,{opacity:1,duration:0.3},1.7);arIntTl.to(lb2,{opacity:1,duration:0.3},1.85);arIntTl.to(d2,{opacity:1,duration:0.3},2.0);
    arIntTl.to(status,{opacity:1,duration:0.4},2.4);arIntTl.to({},{duration:2.5});arIntTl.to([box1,box2,ic1,ic2,lb1,lb2,d1,d2,plus,status],{opacity:0,duration:0.4});
}

function animateArAdvanced() {
    if (arAdvTl) arAdvTl.kill();
    var stages=[];for(var i=1;i<=7;i++){stages.push(document.getElementById('ara-s'+i));}
    var arrow=document.getElementById('ara-arrow'),goalT=document.getElementById('ara-goal-t'),cycle=document.getElementById('ara-cycle'),status=document.getElementById('ara-status');
    arAdvTl = gsap.timeline({ repeat: -1, repeatDelay: 2 });
    arAdvTl.set(stages,{fill:'#334155'});arAdvTl.set([arrow,goalT,cycle,status],{opacity:0});
    stages.forEach(function(s,idx){arAdvTl.to(s,{fill:'#f59e0b',duration:0.4,ease:'power2.out'},0.5+idx*0.6);});
    arAdvTl.fromTo(status,{opacity:0},{opacity:1,duration:0.3},0.5);
    arAdvTl.set(status,{textContent:'基礎を固める'},0.5);arAdvTl.set(status,{textContent:'ライン分析を習得'},1.1);arAdvTl.set(status,{textContent:'ナウキャスト実践'},1.7);arAdvTl.set(status,{textContent:'理想のトレード'},2.3);arAdvTl.set(status,{textContent:'現実とのギャップ修正'},2.9);arAdvTl.set(status,{textContent:'デモトレードで検証'},3.5);arAdvTl.set(status,{textContent:'リアルトレード開始'},4.1);
    arAdvTl.to(arrow,{opacity:1,duration:0.4},4.7);arAdvTl.fromTo(goalT,{opacity:0,scale:0.8},{opacity:1,scale:1,duration:0.5,ease:'back.out(2)',transformOrigin:'center center'},5.0);
    arAdvTl.to(cycle,{opacity:1,duration:0.5},5.5);arAdvTl.set(status,{textContent:'90日で到達!'},5.5);
    arAdvTl.to({},{duration:3});arAdvTl.to([arrow,goalT,cycle,status],{opacity:0,duration:0.5});
}

/* e-Learning Quiz Simulator */
var elSimData = [
    {
        chapter: '第1章',
        question: 'FXとは何の略？',
        options: ['Foreign Exchange（外国為替）','Financial Experience','Future Exchange','Fixed Exchange'],
        correct: 0,
        ok: 'FX = Foreign Exchange（外国為替）。通貨を交換して利益を狙う投資です。',
        ng: 'FX = Foreign Exchange（外国為替）の略です。通貨を交換して利益を狙う投資です。'
    },
    {
        chapter: '第1章',
        question: 'ドル円(USD/JPY)を「ロング」するとは？',
        options: ['ドルを売り、円を買うこと','長期間ポジションを持つこと','ドルを買い、円を売ること','円の価値が上がると予想すること'],
        correct: 2,
        ok: 'ロング＝買い。USD/JPYのロングは「ドルを買い、円を売る」ことです。',
        ng: 'ロング＝買い。USD/JPYのロングは「ドルを買い、円を売る」ことを意味します。'
    },
    {
        chapter: '第1章',
        question: 'FX市場が開いている時間は？',
        options: ['平日9時〜15時のみ','月曜の朝〜土曜の朝方まで24時間','24時間365日','月曜〜金曜の9時〜17時'],
        correct: 1,
        ok: 'FX市場は月曜の朝から土曜の朝方まで、ほぼ24時間取引可能です。',
        ng: 'FX市場は月曜の朝から土曜の朝方まで、ほぼ24時間取引できます。株式市場とは異なります。'
    },
    {
        chapter: '第2章',
        question: 'FXで勝つために最も重要なことは？',
        options: ['毎日たくさんトレードすること','高い期待値の瞬間を見つけること','常にレバレッジを最大にすること','ニュースが出たらすぐトレードすること'],
        correct: 1,
        ok: 'FXは「高い期待値の瞬間」を見つけるゲーム。優位性のある場面を待つことが大切です。',
        ng: 'FXは「高い期待値の瞬間」を見つけるゲームです。量ではなく質が重要です。'
    }
];
var elSimState = { current: 0, score: 0, answered: [] };

function animateFeatureCards() {
    // 0: ゼロプロ90 — ロゴを左→右にclipPathリビール → サブタイトル
    var tl0 = gsap.timeline({ delay: 0.1 });
    tl0.fromTo('#feat-zp-clip-rect', { attr: { width: 0 } }, { attr: { width: 270 }, duration: 1.0, ease: 'power2.out' }, 0);

    // 1: e-ラーニング — ロゴ → サブタイトル
    var tl1 = gsap.timeline({ delay: 0.2 });
    tl1.fromTo('#feat-el-logo', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.4)', transformOrigin: 'center center' }, 0);
    tl1.fromTo('#feat-el-learning', { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }, 0.4);

    // 2: YTT — アイコン → テキスト → サブタイトル
    var tl2 = gsap.timeline({ delay: 0.4 });
    tl2.fromTo('#feat-ytt-icon', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)', transformOrigin: 'center center' }, 0);
    tl2.fromTo('#feat-ytt-text', { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }, 0.35);

    // 3: コミュニティ — ロゴ → サブタイトル
    var tl3 = gsap.timeline({ delay: 0.6 });
    tl3.fromTo('#feat-comm-logo', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.5)', transformOrigin: 'center center' }, 0);

    // 4: 毎日プロのチャート解説 — ロゴ → サブタイトル
    var tl4 = gsap.timeline({ delay: 0.8 });
    tl4.fromTo('#feat-daily-logo', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.5)', transformOrigin: 'center center' }, 0);

    // チャートアニメーション（毎日シナリオで力試しセクション）
    var dailyCandles = document.querySelectorAll('#feat-daily-candles > g');
    if (dailyCandles.length > 0) {
        var tlChart = gsap.timeline({ delay: 1.0, scrollTrigger: { trigger: '#feat-daily-candles', start: 'top 80%' } });
        for (var d = 0; d < dailyCandles.length; d++) {
            tlChart.to(dailyCandles[d], { opacity: 1, duration: 0.15, ease: 'power2.out' }, d * 0.08);
        }
        tlChart.to('#feat-daily-trendline', { opacity: 1, duration: 0.5 }, 1.2);
        tlChart.to('#feat-daily-resist', { opacity: 1, duration: 0.5 }, 1.5);
        tlChart.fromTo('#feat-daily-entry', { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, 2.0);
        tlChart.fromTo('#feat-daily-tp', { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', transformOrigin: 'center center' }, 2.3);
        tlChart.fromTo('#feat-daily-sl', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.7);
    }
}

function initElSim() {
    elSimState = { current: 0, score: 0, answered: [] };
    document.getElementById('el-sim-score-num').textContent = '0';
    var dotsEl = document.getElementById('el-sim-dots');
    dotsEl.innerHTML = '';
    for (var i = 0; i < elSimData.length; i++) {
        var dot = document.createElement('div');
        dot.className = 'el-sim-dot';
        dot.id = 'el-sim-dot-' + i;
        dotsEl.appendChild(dot);
    }
    updateElSimProgress();
    renderElSimSlide(0);
}

function renderElSimStart() {
    var body = document.getElementById('el-sim-body');
    body.innerHTML = '<div class="el-sim-start">' +
        '<div class="el-sim-start-visual">📝</div>' +
        '<h3>FXの基礎知識をチェック！</h3>' +
        '<p>e-ラーニング第1章・第2章から4問出題。<br>あなたはどれだけ知っていますか？</p>' +
        '<div class="el-sim-start-meta">' +
            '<div class="el-sim-start-meta-item"><span>📋</span> 全4問</div>' +
            '<div class="el-sim-start-meta-item"><span>⏱</span> 約1分</div>' +
            '<div class="el-sim-start-meta-item"><span>🎯</span> 4択クイズ</div>' +
        '</div>' +
        '<button class="el-sim-start-btn" onclick="startElSimQuiz()">▶ ここでクイズに挑戦する</button>' +
    '</div>';
}

function startElSimQuiz() {
    elSimState.current = 0;
    renderElSimSlide(0);
}

function updateElSimProgress() {
    var answered = elSimState.answered.length;
    var total = elSimData.length;
    var pct = Math.round((answered / total) * 100);
    document.getElementById('el-sim-progress').style.width = pct + '%';
    document.getElementById('el-sim-progress-text').textContent = answered + ' / ' + total;
}

function spawnParticles(el, color) {
    var rect = el.getBoundingClientRect();
    var body = document.getElementById('el-sim-body');
    var bodyRect = body.getBoundingClientRect();
    var cx = rect.left - bodyRect.left + rect.width / 2;
    var cy = rect.top - bodyRect.top + rect.height / 2;
    var container = document.createElement('div');
    container.className = 'el-sim-particles';
    body.appendChild(container);
    for (var i = 0; i < 12; i++) {
        var p = document.createElement('div');
        p.className = 'el-sim-particle';
        var angle = (Math.PI * 2 / 12) * i + (Math.random() - 0.5) * 0.5;
        var dist = 40 + Math.random() * 60;
        p.style.cssText = 'left:' + cx + 'px;top:' + cy + 'px;width:' + (4 + Math.random() * 4) + 'px;height:' + (4 + Math.random() * 4) + 'px;background:' + color + ';--px:' + Math.round(Math.cos(angle) * dist) + 'px;--py:' + Math.round(Math.sin(angle) * dist) + 'px;';
        container.appendChild(p);
    }
    setTimeout(function() { if (container.parentNode) container.parentNode.removeChild(container); }, 900);
}

function renderElSimSlide(idx) {
    var body = document.getElementById('el-sim-body');
    if (idx >= elSimData.length) { renderElSimResult(); return; }
    var q = elSimData[idx];
    var labels = ['A','B','C','D'];
    var html = '<div class="el-sim-slide active">';
    html += '<div class="el-sim-q-num">' + (idx + 1) + '</div>';
    html += '<span class="el-sim-chapter-tag">' + q.chapter + '</span>';
    html += '<div class="el-sim-q-title">' + q.question + '</div>';
    html += '<div class="el-sim-options" id="el-sim-opts">';
    for (var i = 0; i < q.options.length; i++) {
        html += '<div class="el-sim-opt" data-idx="' + i + '" onclick="selectElSimOpt(this,' + idx + ',' + i + ')">';
        html += '<div class="el-sim-opt-marker">' + labels[i] + '</div>';
        html += '<div class="el-sim-opt-text">' + q.options[i] + '</div>';
        html += '</div>';
    }
    html += '</div>';
    html += '<div class="el-sim-feedback" id="el-sim-feedback"></div>';
    html += '<div class="el-sim-next-wrap"><button class="el-sim-next" id="el-sim-next" onclick="nextElSimSlide()">' + (idx === elSimData.length - 1 ? '結果を見る →' : '次の問題 →') + '</button></div>';
    html += '</div>';
    body.innerHTML = html;
    for (var j = 0; j < elSimData.length; j++) {
        var dot = document.getElementById('el-sim-dot-' + j);
        if (dot) {
            dot.className = 'el-sim-dot';
            if (j === idx) dot.classList.add('active');
            else if (j < elSimState.answered.length) dot.classList.add(elSimState.answered[j] ? 'done' : 'wrong-dot');
        }
    }
}

function selectElSimOpt(el, qIdx, optIdx) {
    var opts = document.querySelectorAll('#el-sim-opts .el-sim-opt');
    var alreadyAnswered = false;
    opts.forEach(function(o) { if (o.classList.contains('disabled')) alreadyAnswered = true; });
    if (alreadyAnswered) return;

    var q = elSimData[qIdx];
    var isCorrect = optIdx === q.correct;
    opts.forEach(function(o, i) {
        o.classList.add('disabled');
        if (i === q.correct) o.classList.add('correct');
        else if (i === optIdx && !isCorrect) o.classList.add('wrong');
    });
    if (isCorrect) {
        el.querySelector('.el-sim-opt-marker').textContent = '✓';
        elSimState.score++;
        document.getElementById('el-sim-score-num').textContent = elSimState.score;
        spawnParticles(el, '#10b981');
        gsap.fromTo('#el-sim-score-badge', { scale: 1 }, { scale: 1.3, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' });
    } else {
        el.querySelector('.el-sim-opt-marker').textContent = '✗';
        opts[q.correct].querySelector('.el-sim-opt-marker').textContent = '✓';
    }
    elSimState.answered.push(isCorrect);
    updateElSimProgress();
    var dot = document.getElementById('el-sim-dot-' + qIdx);
    if (dot) { dot.classList.remove('active'); dot.classList.add(isCorrect ? 'done' : 'wrong-dot'); }

    var fb = document.getElementById('el-sim-feedback');
    fb.className = 'el-sim-feedback show ' + (isCorrect ? 'is-correct' : 'is-wrong');
    fb.innerHTML = '<div class="el-sim-feedback-icon">' + (isCorrect ? '🎉' : '💡') + '</div>' +
        '<div class="el-sim-feedback-text"><strong>' + (isCorrect ? '正解！' : '不正解') + '</strong>' + (isCorrect ? q.ok : q.ng) + '</div>';
    document.getElementById('el-sim-next').classList.add('show');
}

function nextElSimSlide() {
    elSimState.current++;
    renderElSimSlide(elSimState.current);
}

function renderElSimResult() {
    var body = document.getElementById('el-sim-body');
    var score = elSimState.score;
    var total = elSimData.length;
    var icon, msg;
    if (score === total) { icon = '🏆'; msg = '満点です！FXの基礎がしっかり身についています。<br>e-ラーニングで続きの章も学んでみましょう！'; }
    else if (score >= 2) { icon = '👏'; msg = 'いい調子です！<br>e-ラーニングで全12章を学べば、さらに理解が深まります。'; }
    else { icon = '📚'; msg = 'FXの基礎を学ぶチャンスです！<br>e-ラーニングなら体系的に理解できます。'; }
    body.innerHTML = '<div class="el-sim-slide active"><div class="el-sim-result">' +
        '<div class="el-sim-result-icon">' + icon + '</div>' +
        '<h3>クイズ結果</h3>' +
        '<div class="el-sim-result-score">' + score + ' / ' + total + '</div>' +
        '<div class="el-sim-result-msg">' + msg + '</div>' +
        '<div class="el-sim-result-actions">' +
        '<button class="el-sim-retry" onclick="initElSim()">もう一度挑戦する</button>' +
        '<a href="https://fx-space.learnworlds.com/course/zeroprokiso" target="_blank" class="btn btn-primary">e-ラーニングで全章を学ぶ →</a>' +
        '</div></div></div>';
    for (var j = 0; j < elSimData.length; j++) {
        var dot = document.getElementById('el-sim-dot-' + j);
        if (dot) dot.className = 'el-sim-dot ' + (elSimState.answered[j] ? 'done' : 'wrong-dot');
    }
    document.getElementById('el-sim-progress').style.width = '100%';
    document.getElementById('el-sim-progress-text').textContent = score + ' / ' + total + ' 正解';
    if (score >= 3) setTimeout(function(){ spawnParticles(body.querySelector('.el-sim-result-icon'), '#fbbf24'); }, 400);
}

function filterContent(cat,btn) {
    document.querySelectorAll('.content-tab').forEach(function(t){t.classList.remove('active');});
    if(btn) btn.classList.add('active');
    document.querySelectorAll('.content-card').forEach(function(card){
        if(cat==='all'||card.dataset.cat===cat){card.style.display='';gsap.fromTo(card,{opacity:0,scale:0.97},{opacity:1,scale:1,duration:0.25});}
        else{card.style.display='none';}
    });
}

var elPreviewTl = null;
function animateElPreview() {
    if (elPreviewTl) elPreviewTl.kill();
    gsap.set(['#elp-ch1','#elp-ch2','#elp-ch3','#elp-ch4'], { opacity: 0, y: 10 });
    gsap.set('#elp-bar', { attr: { width: 0 } });
    elPreviewTl = gsap.timeline({ repeat: -1, repeatDelay: 2 });
    elPreviewTl
        .to('#elp-ch1', { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.3)
        .to('#elp-bar', { attr: { width: 60 }, duration: 0.3 }, 0.5)
        .to('#elp-ch2', { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 1.0)
        .to('#elp-bar', { attr: { width: 120 }, duration: 0.3 }, 1.2)
        .to('#elp-ch3', { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 1.7)
        .to('#elp-bar', { attr: { width: 160 }, duration: 0.3 }, 1.9)
        .to('#elp-ch4', { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 2.4)
        .to({}, { duration: 3 })
        .to(['#elp-ch1','#elp-ch2','#elp-ch3','#elp-ch4'], { opacity: 0, duration: 0.3 })
        .to('#elp-bar', { attr: { width: 0 }, duration: 0.2 });
}

// Community tab switching
(function() {
    document.querySelectorAll('.community-tab-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.community-tab-btn').forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
            var tab = btn.getAttribute('data-comm-tab');
            document.querySelectorAll('.community-chat-panel').forEach(function(p) { p.classList.remove('active'); });
            document.getElementById('comm-panel-' + tab).classList.add('active');
        });
    });
})();

function animateCommunityChat() {
    if (commChatTl) commChatTl.kill();
    var msgs = document.querySelectorAll('#cc-messages .cc-msg');
    var typing = document.getElementById('cc-typing');
    msgs.forEach(function(m) { m.classList.remove('visible'); });
    typing.classList.remove('show');
    document.querySelectorAll('#cc-messages .cc-reaction').forEach(function(r) { r.classList.remove('visible'); });

    commChatTl = gsap.timeline({ repeat: -1, repeatDelay: 3 });
    var accDelay = 0.15;

    for (var i = 0; i < msgs.length; i++) {
        (function(idx, msg) {
            var msgDelay = parseInt(msg.getAttribute('data-delay') || '600', 10) / 1000;
            accDelay += 0.6;
            commChatTl.call(function() { typing.classList.add('show'); requestAnimationFrame(function() { var body = document.querySelector('.cc-body'); if (body) body.scrollTop = body.scrollHeight; }); }, null, accDelay);
            accDelay += msgDelay;
            commChatTl.call(function() {
                typing.classList.remove('show');
                msg.classList.add('visible');
                requestAnimationFrame(function() { var body = document.querySelector('.cc-body'); if (body) body.scrollTop = body.scrollHeight; });
            }, null, accDelay);
            accDelay += 0.3;
            var reactions = msg.querySelectorAll('.cc-reaction');
            for (var r = 0; r < reactions.length; r++) {
                (function(reaction) {
                    var rDelay = parseInt(reaction.getAttribute('data-delay') || '800', 10) / 1000;
                    commChatTl.call(function() { reaction.classList.add('visible'); }, null, accDelay + rDelay);
                })(reactions[r]);
            }
        })(i, msgs[i]);
    }

    accDelay += 4.5;
    commChatTl.call(function() {
        msgs.forEach(function(m) { m.classList.remove('visible'); });
        document.querySelectorAll('#cc-messages .cc-reaction').forEach(function(r) { r.classList.remove('visible'); });
        typing.classList.remove('show');
        var body = document.querySelector('.cc-body');
        if (body) body.scrollTop = 0;
    }, null, accDelay);
}

/* ===== Pricing Section: Scroll Animations ===== */
/* Scroll-triggered reveal for pricing elements */
(function() {
    var reveals = document.querySelectorAll('.pricing-reveal');
    if (!reveals.length) return;
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function(el) { observer.observe(el); });
})();



// Fintokei Simulator
var fintokeiPlans = {
    'sokko-bronze': { name: 'ブロンズ', balance: 2000000, rate: 1.00 },
    'sokko-silver': { name: 'シルバー', balance: 5000000, rate: 1.00 },
    'sokko-gold': { name: 'ゴールド', balance: 10000000, rate: 1.00 },
    'sokko-platinum': { name: 'プラチナ', balance: 20000000, rate: 1.00 },
    'sokko-diamond': { name: 'ダイヤモンド', balance: 35000000, rate: 1.00 },
    'challenge-crystal': { name: 'クリスタル', balance: 2000000, rate: 0.80 },
    'challenge-pearl': { name: 'パール', balance: 5000000, rate: 0.80 },
    'challenge-ruby': { name: 'ルビー', balance: 10000000, rate: 0.80 },
    'challenge-sapphire': { name: 'サファイア', balance: 20000000, rate: 0.80 },
    'challenge-topaz': { name: 'トパーズ', balance: 35000000, rate: 0.80 },
    'challenge-emerald': { name: 'エメラルド', balance: 50000000, rate: 0.80 }
};
var fintokeiAnimId = null;
function formatYen(n) {
    if (n >= 10000) return (n / 10000).toFixed(n >= 100000000 ? 0 : (n >= 10000000 ? 0 : 1)) + '万円';
    return Math.round(n).toLocaleString() + '円';
}
function formatYenShort(n) {
    if (n >= 100000000) return (n / 100000000).toFixed(1) + '億円';
    if (n >= 10000) return Math.round(n / 10000).toLocaleString() + '万円';
    return Math.round(n).toLocaleString() + '円';
}
function runFintokeiSim() {
    var planKey = document.getElementById('fintokei-plan').value;
    var monthlyRate = parseFloat(document.getElementById('fintokei-rate').value) / 100;
    var months = parseInt(document.getElementById('fintokei-months').value);
    if (isNaN(monthlyRate) || isNaN(months) || months < 1) return;
    var plan = fintokeiPlans[planKey];
    if (!plan) return;

    var data = [];
    var balance = plan.balance;
    var initBalance = plan.balance;
    for (var i = 0; i < months; i++) {
        balance += balance * monthlyRate;
        data.push(balance - initBalance);
    }
    var totalProfit = data[data.length - 1];
    var totalReward = totalProfit * plan.rate;
    var avgMonthly = totalReward / months;

    // Y軸: エメラルド基準(2200万)と実データの幾何平均 → エメラルドが最大、他プランも見栄え良く
    var refMax = Math.sqrt(22000000 * Math.max(data[data.length - 1], 1)) * 1.03;

    document.getElementById('fintokei-monthly').textContent = formatYenShort(avgMonthly);
    document.getElementById('fintokei-total').textContent = formatYenShort(totalReward);
    document.getElementById('fintokei-graph-label').textContent = plan.name + ' / 月利' + (monthlyRate * 100) + '% / ' + months + 'ヶ月';


    drawFintokeiChart(data, months, refMax);
}
function drawFintokeiChart(data, months, refBalance) {
    if (fintokeiAnimId) cancelAnimationFrame(fintokeiAnimId);
    var canvas = document.getElementById('fintokei-chart');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth;
    var h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    var padL = 90, padR = 24, padT = 32, padB = 40;
    var cw = w - padL - padR;
    var ch = h - padT - padB;
    var lastVal = data[data.length - 1];
    if (lastVal === 0) lastVal = 1;
    var maxVal = Math.max(refBalance || lastVal, lastVal * 1.05);
    if (maxVal === 0) maxVal = 1;
    var barW = Math.max(cw / months * 0.6, 4);

    var progress = 0;
    var speed = 2 / (months || 12);
    var hoverIdx = -1;
    var animDone = false;

    function drawFrame() {
        ctx.clearRect(0, 0, w, h);
        // Grid lines
        ctx.strokeStyle = '#f0f0f0';
        ctx.lineWidth = 1;
        for (var g = 0; g <= 4; g++) {
            var gy = padT + ch - (ch * g / 4);
            ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(w - padR, gy); ctx.stroke();
            if (g > 0) {
                ctx.fillStyle = '#aaa'; ctx.font = '11px Inter, sans-serif'; ctx.textAlign = 'right';
                ctx.fillText(formatYen(maxVal * g / 4), padL - 10, gy + 4);
            }
        }
        // X labels
        ctx.fillStyle = '#aaa'; ctx.font = '11px Inter, sans-serif'; ctx.textAlign = 'center';
        var step = months <= 12 ? 1 : (months <= 24 ? 2 : 6);
        for (var xi = 0; xi < months; xi += step) {
            var lx = padL + (cw * xi / (months - 1 || 1));
            ctx.fillText((xi + 1) + '月目', lx, h - 10);
        }

        var drawCount = animDone ? data.length : Math.min(Math.ceil(progress * data.length), data.length);
        if (drawCount < 1) drawCount = 1;

        // Bar chart
        for (var i = 0; i < drawCount; i++) {
            var bx = padL + (cw * i / (months - 1 || 1)) - barW / 2;
            var fraction = animDone ? 1 : ((i < drawCount - 1) ? 1 : (progress * data.length - i));
            if (fraction > 1) fraction = 1;
            var bh = (data[i] / maxVal) * ch * fraction;
            var by = padT + ch - bh;
            var isHover = (i === hoverIdx);
            var grad = ctx.createLinearGradient(0, by, 0, padT + ch);
            grad.addColorStop(0, isHover ? '#6366f1' : '#4f46e5');
            grad.addColorStop(1, isHover ? '#a5b4fc' : '#818cf8');
            ctx.fillStyle = grad;
            ctx.beginPath();
            var r = Math.min(barW / 2, 6);
            ctx.moveTo(bx + r, by);
            ctx.lineTo(bx + barW - r, by);
            ctx.quadraticCurveTo(bx + barW, by, bx + barW, by + r);
            ctx.lineTo(bx + barW, padT + ch);
            ctx.lineTo(bx, padT + ch);
            ctx.lineTo(bx, by + r);
            ctx.quadraticCurveTo(bx, by, bx + r, by);
            ctx.fill();
        }

        // Hover tooltip
        if (hoverIdx >= 0 && hoverIdx < drawCount) {
            var tx = padL + (cw * hoverIdx / (months - 1 || 1));
            var ty = padT + ch - (data[hoverIdx] / maxVal) * ch;
            var label = (hoverIdx + 1) + 'ヶ月目: ' + formatYenShort(data[hoverIdx]);
            ctx.font = 'bold 12px Inter, sans-serif';
            var tw = ctx.measureText(label).width + 16;
            var thh = 26;
            var ttx = Math.min(Math.max(tx - tw / 2, 2), w - tw - 2);
            var tty = ty - thh - 10;
            if (tty < 2) tty = ty + 10;
            // Tooltip background
            ctx.fillStyle = 'rgba(30,30,46,0.92)';
            ctx.beginPath();
            ctx.roundRect(ttx, tty, tw, thh, 6);
            ctx.fill();
            // Tooltip text
            ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
            ctx.fillText(label, ttx + tw / 2, tty + 17);
            // Dot on bar top
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(tx, ty, 4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#4f46e5';
            ctx.beginPath(); ctx.arc(tx, ty, 2.5, 0, Math.PI * 2); ctx.fill();
        }

        if (!animDone && progress < 1) {
            progress += speed;
            fintokeiAnimId = requestAnimationFrame(drawFrame);
        } else {
            animDone = true;
        }
    }
    drawFrame();

    // Hover handler
    canvas.onmousemove = function(e) {
        if (!animDone) return;
        var rect = canvas.getBoundingClientRect();
        var mx = e.clientX - rect.left;
        var closest = -1, closestDist = Infinity;
        for (var i = 0; i < data.length; i++) {
            var bx = padL + (cw * i / (months - 1 || 1));
            var d = Math.abs(mx - bx);
            if (d < closestDist && d < barW + 10) { closestDist = d; closest = i; }
        }
        if (closest !== hoverIdx) { hoverIdx = closest; drawFrame(); }
    };
    canvas.onmouseleave = function() {
        if (hoverIdx !== -1) { hoverIdx = -1; if (animDone) drawFrame(); }
    };
    canvas.style.cursor = 'crosshair';
}
// Fintokei card scroll animation
(function() {
    var fkCard = document.querySelector('.fintokei-card');
    if (!fkCard) return;
    var countEl = document.getElementById('fk-countup');
    var counted = false;

    // Count-up animation
    function countUp(target, duration) {
        if (counted) return;
        counted = true;
        var start = 0, startTime = null;
        function step(ts) {
            if (!startTime) startTime = ts;
            var p = Math.min((ts - startTime) / duration, 1);
            var ease = 1 - Math.pow(1 - p, 3); // easeOutCubic
            var val = Math.round(ease * target);
            countEl.textContent = '月' + val + '万円';
            if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    // Stagger children entrance with GSAP
    function animateIn() {
        gsap.from(fkCard.children, {
            y: 30, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out'
        });
        countUp(120, 1500);
    }

    ScrollTrigger.create({
        trigger: fkCard,
        start: 'top 80%',
        once: true,
        onEnter: animateIn
    });
})();

// Mouse stalker for content section only
(function() {
    var inv = document.createElement('div');
    inv.id = 'cs-ring-inv';
    document.body.appendChild(inv);
    var ring = document.createElement('div');
    ring.id = 'cs-ring';
    document.body.appendChild(ring);
    var dot = document.createElement('div');
    dot.id = 'cs-dot';
    document.body.appendChild(dot);

    var section = document.getElementById('content-section');
    if (!section) return;

    var onCard = false;
    var mx = 0, my = 0;
    var rx = 0, ry = 0;
    var RING_R = 40;

    // Emoji shields: clones above ring layers to prevent backdrop-filter inversion
    var emojiShields = [];
    section.querySelectorAll('.card-emoji').forEach(function(el) {
        var cs = getComputedStyle(el);
        var shield = document.createElement('div');
        shield.textContent = el.textContent.trim();
        shield.style.cssText =
            'position:fixed;display:flex;align-items:center;justify-content:center;' +
            'pointer-events:none;z-index:10001;' +
            'font-size:' + cs.fontSize + ';' +
            'width:' + cs.width + ';height:' + cs.height + ';' +
            'border-radius:' + cs.borderRadius + ';' +
            'background-image:' + cs.backgroundImage + ';' +
            'background-color:' + cs.backgroundColor + ';' +
            'clip-path:circle(0px at 0px 0px);';
        document.body.appendChild(shield);
        emojiShields.push({ orig: el, shield: shield });
    });

    window.addEventListener('mousemove', function(e) {
        mx = e.clientX;
        my = e.clientY;
        if (onCard) {
            dot.style.left = mx + 'px';
            dot.style.top = my + 'px';
        }
    });

    function followLoop() {
        if (onCard) {
            rx += (mx - rx) * 0.15;
            ry += (my - ry) * 0.15;
            ring.style.left = rx + 'px';
            ring.style.top = ry + 'px';
            inv.style.left = rx + 'px';
            inv.style.top = ry + 'px';
            // Update emoji shields: position over originals, clip to ring circle
            for (var i = 0; i < emojiShields.length; i++) {
                var item = emojiShields[i];
                var r = item.orig.getBoundingClientRect();
                item.shield.style.left = r.left + 'px';
                item.shield.style.top = r.top + 'px';
                item.shield.style.clipPath = 'circle(' + RING_R + 'px at ' + (rx - r.left) + 'px ' + (ry - r.top) + 'px)';
            }
        }
        requestAnimationFrame(followLoop);
    }
    followLoop();

    section.querySelectorAll('.content-card').forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            onCard = true;
            rx = mx; ry = my;
            ring.style.left = rx + 'px';
            ring.style.top = ry + 'px';
            inv.style.left = rx + 'px';
            inv.style.top = ry + 'px';
            dot.style.left = mx + 'px';
            dot.style.top = my + 'px';
            ring.style.display = 'block';
            inv.style.display = 'block';
            dot.style.display = 'block';
        });
        card.addEventListener('mouseleave', function() {
            onCard = false;
            ring.style.display = 'none';
            inv.style.display = 'none';
            dot.style.display = 'none';
            // Hide emoji shields
            for (var i = 0; i < emojiShields.length; i++) {
                emojiShields[i].shield.style.clipPath = 'circle(0px at 0px 0px)';
            }
        });
    });
})();

// Initial run
if (document.getElementById('fintokei-plan')) {
    runFintokeiSim();
}


