/* Kind Click interactive features: Message Mirror, THINK check, Safety Shield, Upstander Quiz */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return t.replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };

  /* ---- Message Mirror ---- */
  var box = $('#mirror-input');
  if (box) {
    var harsh = ['stupid','ugly','loser','idiot','dumb','fat','worthless','trash','freak','shut up','hate you','nobody likes you','tanga','bobo','pangit','panget','gago','gaga','ulol','walang kwenta','pabigat','epal'];
    var danger = ['kill yourself','kys','go die','should die'];
    var out = $('#mirror-out');
    var run = function () {
      var raw = box.value, low = raw.toLowerCase();
      if (!raw.trim()) { out.className = 'verdict'; out.textContent = 'Type a message to see how it might land.'; return; }
      var hit = danger.filter(function (w) { return low.indexOf(w) > -1; });
      if (hit.length) {
        out.className = 'verdict warn';
        out.innerHTML = '<strong>Stop. This is a serious threat to someone\'s life.</strong> Do not send it. If you are angry, step away. If you or someone you know is in danger, contact the NCMH Crisis Hotline at 1553 or go to Act &amp; Get Help.';
        return;
      }
      var found = harsh.filter(function (w) { return new RegExp('(^|[^a-z])' + w + '([^a-z]|$)').test(low); });
      var shown = esc(raw);
      found.forEach(function (w) { shown = shown.replace(new RegExp('(' + w + ')', 'gi'), '<mark>$1</mark>'); });
      if (found.length) {
        out.className = 'verdict warn';
        out.innerHTML = '<strong>Pause. ' + found.length + ' hurtful word' + (found.length > 1 ? 's' : '') + ' spotted.</strong><br>' + shown + '<br><em>Try this: talk about what happened or how you feel, not about what is "wrong" with the person.</em>';
      } else {
        out.className = 'verdict ok';
        out.innerHTML = '<strong>No hurtful words spotted.</strong> This is only a simple word check, so also ask: would I say this to their face?';
      }
    };
    box.addEventListener('input', run); run();
  }

  /* ---- THINK check ---- */
  var chips = document.querySelectorAll('.chip');
  if (chips.length) {
    var lt = $('#think-light'), lx = $('#think-text');
    var update = function () {
      var n = document.querySelectorAll('.chip[aria-pressed="true"]').length;
      var s = n === 5 ? ['g','Green light. It is true, helpful, inspiring, necessary and kind. Send it.']
            : n >= 3 ? ['y','Yellow light. Reword it so it passes more of the five tests.']
            : ['r','Red light. Pause. Close the app and come back later.'];
      lt.className = 'light ' + s[0]; lx.textContent = s[1];
    };
    chips.forEach(function (c) { c.addEventListener('click', function () {
      c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); update(); }); });
    update();
  }

  /* ---- Safety Shield ---- */
  var shield = $('#shield');
  if (shield) {
    var boxes = document.querySelectorAll('.tick input');
    var levels = ['Wide open. Start with one habit below.','Wide open. Start with one habit below.','Getting stronger.','Getting stronger.','Halfway there.','Well protected.','Well protected.','Almost unbreakable.','Fully shielded. Great habits!'];
    var calc = function () {
      var n = document.querySelectorAll('.tick input:checked').length, p = Math.round(n / boxes.length * 100);
      shield.style.setProperty('--p', p + '%'); $('#shield-num').textContent = p + '%';
      $('#shield-label').textContent = levels[n]; shield.setAttribute('aria-label', 'Safety shield ' + p + ' percent');
    };
    boxes.forEach(function (b) { b.addEventListener('change', calc); }); calc();
  }

  /* ---- Upstander Quiz ---- */
  var quiz = $('#quiz');
  if (quiz) {
    var Q = [
      { s: 'Someone posts a classmate\'s embarrassing photo in your group chat. Everyone is laughing.', o: [
        ['Send a laughing emoji so you fit in.', 0, 'A laugh reaction tells the bully it is working and hurts the person in the photo.'],
        ['Do not share it. Message the classmate privately and report the post.', 2, 'Great. You refused to spread it, supported the target and reported it.'],
        ['Say nothing and scroll past.', 1, 'Not joining in is a start, but silence can look like approval. Check on the classmate.']] },
      { s: 'An anonymous account keeps sending you insulting messages.', o: [
        ['Delete everything so you do not see it again.', 1, 'Understandable, but you lose the evidence. Screenshot first.'],
        ['Reply with insults to scare them off.', 0, 'Replying feeds the fight and can get you in trouble too.'],
        ['Screenshot, block, report and tell someone you trust.', 2, 'Exactly. Evidence, block, report, then tell a trusted person.']] },
      { s: 'A friend who was mocked online says, "Maybe everyone would be better off without me."', o: [
        ['Stay with them, listen, and help them reach a counselor, family or a hotline.', 2, 'Yes. Take it seriously and get support involved. In an emergency call 911 or the NCMH line at 1553.'],
        ['Tell them to stop being dramatic.', 0, 'Dismissing it can make them feel more alone. Always take this seriously.'],
        ['Promise to keep it a secret.', 1, 'Caring, but a secret like this is too heavy to hold alone. Involve trusted help.']] },
      { s: 'You find a fake account using your name and photos to post nasty things.', o: [
        ['Post a rant naming who you think did it.', 0, 'Accusing someone without proof can backfire and become cyberbullying.'],
        ['Report it as impersonation, ask friends to report it, tell your school and update your passwords.', 2, 'Strong response. You cut off the account and protected your real ones.'],
        ['Ignore it and hope it fades.', 1, 'Fake accounts can spread fast. Reporting early works better.']] }
    ];
    var i = 0, score = 0;
    var render = function () {
      var q = Q[i];
      var h = '<div class="bar"><i style="width:' + (i / Q.length * 100) + '%"></i></div><h3>Scenario ' + (i + 1) + ' of ' + Q.length + '</h3><p>' + q.s + '</p>';
      q.o.forEach(function (o, k) { h += '<button class="opt" data-k="' + k + '">' + o[0] + '</button>'; });
      h += '<div class="fb" aria-live="polite" hidden></div>';
      quiz.innerHTML = h;
      quiz.querySelectorAll('.opt').forEach(function (b) { b.addEventListener('click', pick); });
    };
    var pick = function (e) {
      var q = Q[i], o = q.o[+e.currentTarget.dataset.k]; score += o[1];
      quiz.querySelectorAll('.opt').forEach(function (b, k) {
        b.disabled = true; var p = q.o[k][1]; b.classList.add(p === 2 ? 'best' : p === 1 ? 'mid' : 'low'); });
      var fb = quiz.querySelector('.fb'); fb.hidden = false;
      fb.innerHTML = '<p>' + o[2] + '</p><button class="btn btn-dark" id="next">' + (i === Q.length - 1 ? 'See my result' : 'Next scenario') + '</button>';
      $('#next').focus(); $('#next').addEventListener('click', function () { i++; i < Q.length ? render() : finish(); });
    };
    var finish = function () {
      var r = score >= 7 ? ['Certified Upstander','You step in safely and support the people who need it.']
            : score >= 4 ? ['Ally in Training','Good instincts. Review the five steps and try again.']
            : ['Bystander','Do not worry. Read Understand &amp; Prevent and retake the quiz.'];
      quiz.innerHTML = '<div class="badge"><div class="seal"><span>' + score + '/8</span></div><h3>' + r[0] + '</h3><p style="margin:0 auto 1rem">' + r[1] + '</p><button class="btn btn-dark" id="again">Play again</button></div>';
      $('#again').addEventListener('click', function () { i = 0; score = 0; render(); });
    };
    render();
  }
})();