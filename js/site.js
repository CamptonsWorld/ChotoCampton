/* Notes to Strangers — site behaviour.
   Plain JS, no libraries. Each block below owns one thing on the page. */

(function () {
  "use strict";

  // ---- Settings you'll want to change -----------------------------------
  // Where form emails go. Until this is a real inbox, forms still open the
  // email app, just addressed here.
  var CONTACT_EMAIL = "hello@notestostrangers.org";
  // A form URL from your email list provider (Buttondown, Mailchimp, etc).
  // Left empty, the signup opens an email asking to be added instead.
  var SIGNUP_ACTION = "";
  // Your print-on-demand store. Left empty, the store button says "soon".
  var STORE_URL = "";
  // -----------------------------------------------------------------------

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  // ---- Presses: every button sinks, holds at least 90ms, springs back ----
  var MIN_HOLD = 90;
  $$(".btn, .tab, .swatch").forEach(function (el) {
    var downAt = 0;
    function down() { downAt = performance.now(); el.classList.add("is-pressed"); }
    function up() {
      var held = performance.now() - downAt;
      setTimeout(function () { el.classList.remove("is-pressed"); }, Math.max(0, MIN_HOLD - held));
    }
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointerleave", function () { if (el.classList.contains("is-pressed")) up(); });
    el.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && !e.repeat) down(); });
    el.addEventListener("keyup", function (e) { if (e.key === "Enter" || e.key === " ") up(); });
  });

  // ---- Toast ----
  var toastEl = $(".toast"), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2600);
  }

  // ---- Mobile menu ----
  var navBtn = $(".nav-toggle"), nav = $("#nav");
  navBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navBtn.setAttribute("aria-expanded", String(open));
    navBtn.firstElementChild.textContent = open ? "Close" : "Menu";
  });
  $$("a", nav).forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("is-open");
      navBtn.setAttribute("aria-expanded", "false");
      navBtn.firstElementChild.textContent = "Menu";
    });
  });

  // highlight the section you're in
  var navLinks = $$("a", nav);
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      navLinks.forEach(function (a) { a.classList.toggle("is-here", a.getAttribute("href") === "#" + en.target.id); });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach(function (a) { var t = $(a.getAttribute("href")); if (t) spy.observe(t); });

  // ---- The hero: land, spread, unfold one by one, then breathe ----
  var hero = $(".hero-notes");
  if (hero) {
    var notes = $$(".fnote", hero);
    if (reduce) {
      hero.classList.add("is-spread", "is-idle");
      notes.forEach(function (n) { n.classList.add("is-open"); });
    } else {
      setTimeout(function () { hero.classList.add("is-spread"); }, 250);
      notes.forEach(function (n, i) {
        setTimeout(function () { n.classList.add("is-open"); }, 900 + i * 420);
      });
      setTimeout(function () { hero.classList.add("is-idle"); }, 900 + notes.length * 420 + 700);
    }
    // click a note to fold and unfold it again
    notes.forEach(function (n) {
      n.style.cursor = "pointer";
      n.addEventListener("click", function () {
        n.classList.remove("is-open");
        setTimeout(function () { n.classList.add("is-open"); }, reduce ? 0 : 520);
      });
    });
  }

  // ---- Anything that loops pauses when it's off screen ----
  var loopers = $$(".hero-notes, .flight, .ticker, .compare");
  var pauser = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { en.target.classList.toggle("is-paused", !en.isIntersecting); });
  });
  loopers.forEach(function (el) { pauser.observe(el); });

  // ---- Reveal on scroll, plus the one-time things that happen on arrival ----
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      el.classList.add("is-in");
      $$(".meter", el).forEach(function (m) { m.classList.add("is-in"); });
      if (el.matches(".meter")) el.classList.add("is-in");
      reveal.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".rise-in, .flight, .meter").forEach(function (el, i) {
    // stagger siblings a little so a row doesn't arrive as one block
    if (el.classList.contains("rise-in")) {
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(idx, 6) * 60 + "ms";
    }
    reveal.observe(el);
  });

  // ---- Counting numbers ----
  function fmt(n) { return Math.round(n).toLocaleString("en-GB"); }
  var counter = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target, to = +el.dataset.countTo, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
      counter.unobserve(el);
      if (reduce) { el.textContent = pre + fmt(to) + suf; return; }
      var start = performance.now(), dur = 1400;
      (function step(now) {
        var t = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = pre + fmt(to * eased) + suf;
        if (t < 1) requestAnimationFrame(step);
      })(start);
    });
  }, { threshold: 0.6 });
  $$("[data-count-to]").forEach(function (el) { counter.observe(el); });

  // ---- The direct-giving coin needs to know how far to run ----
  function sizeLanes() {
    $$(".lane--direct .track").forEach(function (t) { t.style.setProperty("--run", (t.clientWidth - 22) + "px"); });
  }
  sizeLanes();
  window.addEventListener("resize", sizeLanes);

  // ---- Instagram reels load when they come near the screen ----
  var reelObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var box = en.target, id = box.dataset.reel;
      var f = document.createElement("iframe");
      f.src = "https://www.instagram.com/reel/" + id + "/embed/captioned/";
      f.title = "Instagram reel from @chotonotes";
      f.loading = "lazy";
      f.allow = "encrypted-media; picture-in-picture";
      f.setAttribute("allowfullscreen", "");
      box.appendChild(f);
      reelObs.unobserve(box);
    });
  }, { rootMargin: "400px 0px" });
  $$("[data-reel]").forEach(function (el) {
    var link = document.createElement("a");
    link.href = "https://www.instagram.com/reel/" + el.dataset.reel + "/";
    link.textContent = "Watch on Instagram";
    link.style.cssText = "position:absolute;inset:0;display:grid;place-items:center;color:var(--ink-soft);font-size:15px";
    el.appendChild(link);
    reelObs.observe(el);
  });

  // ---- Stories shelf: drag sideways with a mouse ----
  $$("[data-drag]").forEach(function (shelf) {
    var x0 = 0, s0 = 0, dragging = false;
    shelf.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      dragging = true; x0 = e.clientX; s0 = shelf.scrollLeft;
      shelf.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", function (e) { if (dragging) shelf.scrollLeft = s0 - (e.clientX - x0); });
    window.addEventListener("pointerup", function () { if (dragging) { dragging = false; shelf.classList.remove("is-dragging"); } });
  });

  // ---- Tabs ----
  var tabs = $$(".tab");
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) selectTab(tabs[(i + d + tabs.length) % tabs.length], true);
    });
  });
  $$("[data-open-tab]").forEach(function (a) {
    a.addEventListener("click", function () { selectTab($("#tab-" + a.dataset.openTab)); });
  });

  // ---- Note preview ----
  var noteForm = $("#note-form");
  var preview = $("[data-preview]"), pText = $("[data-preview-text]"), pFrom = $("[data-preview-from]");
  var colour = "mint";
  var bumpT;
  function bump() {
    preview.classList.add("is-bump");
    clearTimeout(bumpT);
    bumpT = setTimeout(function () { preview.classList.remove("is-bump"); }, 160);
  }
  noteForm.note.addEventListener("input", function () {
    var v = noteForm.note.value.trim();
    pText.textContent = v || "You are doing better than you think.";
    $("[data-count]").textContent = noteForm.note.value.length;
  });
  noteForm.from.addEventListener("input", function () {
    pFrom.textContent = noteForm.from.value.trim() || "A stranger";
  });
  $$(".swatch").forEach(function (sw) {
    sw.addEventListener("click", function () {
      $$(".swatch").forEach(function (o) { o.setAttribute("aria-checked", String(o === sw)); });
      preview.classList.remove("note--" + colour);
      colour = sw.dataset.c;
      preview.classList.add("note--" + colour);
      bump();
    });
  });

  // Save the preview as a PNG, drawn by hand on a canvas so it needs no library.
  $("[data-save]").addEventListener("click", function () {
    var css = getComputedStyle(document.documentElement);
    var card = css.getPropertyValue("--note-" + colour).trim();
    var line = css.getPropertyValue("--note-" + colour + "-line").trim();
    var W = 1200, H = 805, c = document.createElement("canvas");
    c.width = W; c.height = H;
    var g = c.getContext("2d");
    g.fillStyle = card; g.fillRect(0, 0, W, H);
    g.fillStyle = line;
    for (var y = 150; y < H; y += 62) g.fillRect(0, y, W, 3);
    g.fillStyle = "#e98a9a"; g.fillRect(0, 108, W, 4);
    g.fillStyle = "#16181d";
    g.textAlign = "center"; g.textBaseline = "middle";
    var text = pText.textContent, size = 92;
    g.font = size + "px 'Note Hand'";
    var lines = wrap(g, text, W - 200);
    while (lines.length * size * 1.15 > H - 260 && size > 40) { size -= 6; g.font = size + "px 'Note Hand'"; lines = wrap(g, text, W - 200); }
    var top = H / 2 - ((lines.length - 1) * size * 1.15) / 2 + 20;
    lines.forEach(function (l, i) { g.fillText(l, W / 2, top + i * size * 1.15); });
    g.textAlign = "right"; g.font = "44px 'Note Hand'"; g.fillStyle = "#4a4d55";
    g.fillText(pFrom.textContent, W - 70, H - 60);
    var a = document.createElement("a");
    a.download = "note-to-a-stranger.png";
    a.href = c.toDataURL("image/png");
    a.click();
    toast("Saved note-to-a-stranger.png");
  });
  function wrap(g, text, max) {
    var words = text.split(/\s+/), out = [], cur = "";
    words.forEach(function (w) {
      var t = cur ? cur + " " + w : w;
      if (g.measureText(t).width > max && cur) { out.push(cur); cur = w; } else cur = t;
    });
    if (cur) out.push(cur);
    return out;
  }

  // ---- Forms: build an email and open it. Nothing leaves without the person pressing send. ----
  function mailForm(form, lines) {
    var body = lines.filter(Boolean).join("\n\n");
    var url = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(form.dataset.subject) + "&body=" + encodeURIComponent(body);
    window.location.href = url;
    $(".form-status", form).textContent = "Your email app should be open with this filled in. Press send there to finish.";
  }
  noteForm.addEventListener("submit", function (e) {
    e.preventDefault();
    mailForm(noteForm, ["My note:\n" + noteForm.note.value.trim(), "Card colour: " + colour, noteForm.from.value ? "Signed: " + noteForm.from.value : "", "I wrote this myself, and it's OK to share it."]);
  });
  var apply = $("#apply-form");
  apply.addEventListener("submit", function (e) {
    e.preventDefault();
    mailForm(apply, ["Name: " + apply.name.value, "Where I post: " + apply.handle.value, apply.link.value ? "A video I'm proud of: " + apply.link.value : "", apply.place.value ? "Based in: " + apply.place.value : "", "Why:\n" + apply.why.value, "I've read the ten rules and I'll follow them."]);
  });
  var contact = $("#contact-form");
  contact.addEventListener("submit", function (e) {
    e.preventDefault();
    contact.dataset.subject = contact.topic.value + " (from the website)";
    mailForm(contact, ["From: " + contact.name.value + " <" + contact.email.value + ">", contact.message.value]);
  });

  // ---- Email list ----
  var signup = $("#signup-form");
  if (SIGNUP_ACTION) {
    signup.action = SIGNUP_ACTION;
    signup.method = "post";
    signup.target = "_blank";
  } else {
    signup.dataset.subject = "Add me to the Notes to Strangers list";
    signup.addEventListener("submit", function (e) {
      e.preventDefault();
      mailForm(signup, ["Please add me to the monthly email.", "Name: " + (signup.first_name.value || "-"), "Email: " + signup.email.value, "I agree to get Notes to Strangers news and can unsubscribe any time."]);
    });
  }

  // ---- Store link ----
  $$("[data-store]").forEach(function (a) {
    if (STORE_URL) { a.href = STORE_URL; a.rel = "noopener"; var n = $("[data-store-note]"); if (n) n.remove(); }
    else a.addEventListener("click", function (e) { e.preventDefault(); toast("The store opens soon. Join the list to hear first."); });
  });
})();
