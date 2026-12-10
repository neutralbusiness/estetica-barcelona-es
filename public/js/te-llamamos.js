/* «Te llamamos» de estetica-barcelona.es (ES/CA): el visitante deja nombre, teléfono y
   servicio y entra como lead en el panel de Neutral B
   (/api/leads/website). La web no publica teléfono ni WhatsApp. 29-nov-2026. */
(function () {
  if (window.__nbTeLlamamos) return;
  window.__nbTeLlamamos = 1;
  var d = document;
  var CA = /^ca/i.test(d.documentElement.lang || "");
  var L = function (es, ca) { return CA ? ca : es; };
  // Legales: sin llamadas a la acción (norma de legales solo texto).
  if (/^\/(legal|cookies|privacidad)\//.test(location.pathname)) return;
  var CLAVE = "6LeQ-ZYqAAAAAL74kt5Rn1N3rvFnIxtXoM2mjDZ_";
  var AREAS = [
    ["facial", L("Tratamiento facial", "Tractament facial"), /facial|hydra|piel|pell/],
    ["corporal", L("Tratamiento corporal o celulitis", "Tractament corporal o cel·lulitis"), /corporal|celulitis|drenaje|presoterapia|piernas/],
    ["maderoterapia", L("Maderoterapia", "Maderoteràpia"), /maderoterapia/],
    ["cejas", L("Micropigmentación o cejas", "Micropigmentació o celles"), /micropigmentacion|cejas|laminado/],
    ["masaje", L("Masaje", "Massatge"), /masaje|massatge/],
    ["valoracion", L("Valoración gratuita", "Valoració gratuïta"), null],
    ["otros", L("Otra consulta", "Una altra consulta"), null]  ];
  var ruta = location.pathname.toLowerCase();
  var areaPagina = "";
  for (var i = 0; i < AREAS.length; i++) if (AREAS[i][2] && AREAS[i][2].test(ruta)) { areaPagina = AREAS[i][0]; break; }

  var ICO = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>';
  var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  var st = d.createElement("style");
  st.textContent =
    ".tl-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;font:inherit}" +
    ".tl-nav{background:var(--primary,#2E3B32);color:#fff;border:0;padding:.6em 1.1em;border-radius:999px;font-weight:700;font-size:.95rem;white-space:nowrap;margin-left:.5rem;transition:all .25s}" +
    ".tl-nav:hover{background:var(--primary,#2E3B32)}" +
    ".tl-claro{background:transparent;color:var(--primary,#2E3B32);border:2px solid var(--primary,#2E3B32)}" +
    ".tl-claro:hover{background:var(--primary,#2E3B32);color:#fff}" +
    ".tl-flota{position:fixed;left:16px;bottom:24px;z-index:9990;padding:12px 18px;border:0;border-radius:100px;background:var(--ink,#17130F);color:#fff;font-weight:700;font-size:.92rem;box-shadow:0 8px 28px rgba(23,19,15,.28);opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .25s,transform .25s}" +
    ".tl-flota.on{opacity:1;transform:none;pointer-events:auto}" +
    ".tl-m{position:fixed;inset:0;z-index:10050;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(23,19,15,.62)}" +
    ".tl-m.open{display:flex}" +
    ".tl-oculto{display:none!important}" +
    "body:has(.tl-m.open) #nb-wa-float{display:none}" +
    ".tl-box{position:relative;box-sizing:border-box;width:min(460px,100%);max-height:calc(100vh - 32px);overflow:auto;padding:28px 24px 22px;border-radius:18px;background:#fff;color:var(--ink,#17130F);font-family:var(--font-body,system-ui,sans-serif);box-shadow:0 30px 70px -20px rgba(23,19,15,.55)}" +
    ".tl-box h2{margin:0 36px 6px 0;font-family:inherit;font-size:1.5rem;line-height:1.25;color:var(--ink,#17130F)}" +
    ".tl-box>form>p,.tl-ok p{margin:0 0 16px;color:var(--ink-2,#4A423B);font-size:.94rem;line-height:1.55}" +
    ".tl-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border:0;border-radius:10px;background:var(--line-2,#D6C9B8);color:var(--ink,#17130F);font-size:22px;line-height:1;cursor:pointer}" +
    ".tl-box label{display:block;margin:0 0 12px;font-size:.84rem;font-weight:600;color:var(--primary,#2E3B32)}" +
    ".tl-box input[type=text],.tl-box input[type=tel],.tl-box select{display:block;box-sizing:border-box;width:100%;margin-top:5px;padding:12px 13px;border-radius:10px;border:1.5px solid var(--line-2,#D6C9B8);background:#fff;color:var(--ink,#17130F);font:inherit;font-size:16px;font-weight:400}" +
    ".tl-box input:focus,.tl-box select:focus{outline:2px solid var(--primary,#2E3B32);outline-offset:1px;border-color:var(--primary,#2E3B32)}" +
    ".tl-box .tl-rgpd{display:flex;gap:9px;align-items:flex-start;font-size:.78rem;font-weight:400;line-height:1.45;color:var(--ink-2,#4A423B)}" +
    ".tl-box .tl-rgpd input{margin-top:2px;flex:none;width:17px;height:17px;accent-color:var(--ink,#17130F)}" +
    ".tl-box .tl-rgpd a{color:var(--primary,#2E3B32);text-decoration:underline}" +
    ".tl-send{display:flex;width:100%;align-items:center;justify-content:center;gap:8px;margin-top:6px;padding:14px;border:0;border-radius:var(--r,3px);background:var(--primary,#2E3B32);color:#fff;font:inherit;font-weight:700;font-size:1rem;cursor:pointer}" +
    ".tl-send:disabled{opacity:.7;cursor:wait}" +
    ".tl-msg{display:none;margin:0 0 12px;padding:10px 12px;border-radius:10px;font-size:.88rem;background:#FDECEC;color:#8A1C1C}" +
    ".tl-msg.on{display:block}" +
    ".tl-ok{display:none;text-align:center;padding:8px 0 2px}" +
    ".tl-ok div{width:56px;height:56px;margin:0 auto 12px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(45,106,79,.12);color:#1f8a5a;font-size:28px}" +
    ".tl-m.done form{display:none}.tl-m.done .tl-ok{display:block}" +
        "body:has(#nb-reopen) .tl-flota{left:76px}" +
        "@media (max-width:640px){.btn-row:has([data-te-llamamos]) > .btn,.btn-row:has(.tl-btn) > .btn,.hero-ctas:has([data-te-llamamos]) > .btn{flex:1 1 100%}}" +
    "@media (min-width:1000px){body:not(.tl-sin-cab) .tl-flota{display:none}}" +
    "body:has(.nav.is-open) .tl-flota{display:none}" +
    "@media (prefers-reduced-motion:no-preference){.tl-m.open .tl-box{animation:tlIn .22s ease-out}}" +
    "@keyframes tlIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}";
  d.head.appendChild(st);

  var opciones = AREAS.map(function (a) {
    return '<option value="' + a[0] + '"' + (a[0] === areaPagina ? " selected" : "") + ">" + esc(a[1]) + "</option>";
  }).join("");
  var m = d.createElement("div");
  m.className = "tl-m";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.setAttribute("aria-labelledby", "tl-t");
  m.innerHTML =
    '<div class="tl-box"><button type="button" class="tl-x" aria-label="Cerrar">×</button>' +
    '<form novalidate method="post" action="https://panel.neutralb.es/api/leads/website"><h2 id="tl-t">' + L("Te llamamos", "Et truquem") + '</h2>' +
    "<p>" + L("Déjanos tu teléfono y te llamamos para darte cita o resolver tus dudas. La valoración previa es gratuita y sin compromiso.", "Deixa'ns el teu telèfon i et truquem per donar-te cita o resoldre els teus dubtes. La valoració prèvia és gratuïta i sense compromís.") + "</p>" +
    '<label>' + L("¿Qué tratamiento te interesa?", "Quin tractament t'interessa?") + '<select name="area" required>' + (areaPagina ? "" : '<option value="" selected disabled>' + L("Elige una opción", "Tria una opció") + '</option>') + opciones + "</select></label>" +
    '<label>' + L("Nombre", "Nom") + '<input type="text" name="name" autocomplete="name" maxlength="120" required></label>' +
    '<label>' + L("Teléfono", "Telèfon") + '<input type="tel" name="phone" autocomplete="tel" inputmode="tel" maxlength="30" required></label>' +
    '<label>' + L("¿Cuándo te va mejor?", "Quan et va millor?") + '<select name="cuando"><option>' + L("Lo antes posible", "Com més aviat millor") + '</option><option>' + L("Por la mañana", "Al matí") + '</option><option>' + L("Por la tarde", "A la tarda") + '</option></select></label>' +
    '<input type="text" name="empresa_web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">' +
    '<label class="tl-rgpd"><input type="checkbox" name="rgpd" required><span>' + L('He leído y acepto la <a href="/privacidad/" target="_blank" rel="noopener">política de privacidad</a> y que me llaméis para responder a esta solicitud, incluido el tratamiento de mis datos por proveedores externos de inteligencia artificial.', 'He llegit i accepto la <a href="/privacidad/" target="_blank" rel="noopener">política de privacitat</a> i que em truqueu per respondre aquesta sol·licitud, inclòs el tractament de les meves dades per proveïdors externs d\'intel·ligència artificial.') + '</span></label>' +
    '<div class="tl-msg" role="alert"></div>' +
    '<button type="submit" class="tl-send">' + ICO + L("Quiero que me llaméis", "Vull que em truqueu") + "</button><p class=nb-rc>Protegido por reCAPTCHA: se aplican la <a href=https://policies.google.com/privacy target=_blank rel=noopener>Política de privacidad</a> y las <a href=https://policies.google.com/terms target=_blank rel=noopener>Condiciones del servicio</a> de Google.</p></form>" +
    '<div class="tl-ok" role="status"><div>✓</div><p>' + L('<strong>Recibido.</strong> Te llamaremos lo antes posible.', '<strong>Rebut.</strong> Et trucarem com més aviat millor.') + '</p></div></div>';
  d.body.appendChild(m);

  var f = m.querySelector("form"), msg = m.querySelector(".tl-msg"), env = m.querySelector(".tl-send"), previo = null;
  var decir = function (t) { msg.textContent = t; msg.className = "tl-msg on"; };

  var pedido = false;
  var cargarCaptcha = function () {
    if (pedido) return;
    pedido = true;
    if (window.grecaptcha || d.querySelector('script[src*="recaptcha/api.js"]')) return;
    var s = d.createElement("script");
    s.src = "https://www.google.com/recaptcha/api.js?render=" + CLAVE;
    s.async = true;
    d.head.appendChild(s);
  };
  var token = function () {
    cargarCaptcha();
    return new Promise(function (res) {
      var t0 = Date.now();
      (function mirar() {
        if (window.grecaptcha && window.grecaptcha.execute) {
          try { window.grecaptcha.ready(function () { window.grecaptcha.execute(CLAVE, { action: "te_llamamos" }).then(res, function () { res(""); }); }); } catch (e) { res(""); }
        } else if (Date.now() - t0 > 8000) res("");
        else setTimeout(mirar, 150);
      })();
    });
  };

  var abrir = function (origen) {
    previo = d.activeElement;
    m.classList.remove("done");
    m.classList.add("open");
    m.setAttribute("data-origen", origen || "web");
    d.body.style.overflow = "hidden";
    var fl = d.querySelector(".tl-flota"); if (fl) fl.classList.remove("on");
    cargarCaptcha();
    setTimeout(function () { (f.elements.area.value ? f.elements.name : f.elements.area).focus(); }, 30);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "te_llamamos_abrir", tl_origen: origen || "web" });
  };
  var cerrar = function () {
    m.classList.remove("open");
    d.body.style.overflow = "";
    var fl = d.querySelector(".tl-flota"); if (fl) fl.classList.toggle("on", (window.scrollY || 0) > 360);
    if (previo && previo.focus) previo.focus({ preventScroll: true });
  };
  m.querySelector(".tl-x").addEventListener("click", cerrar);
  m.addEventListener("click", function (e) { if (e.target === m) cerrar(); });
  d.addEventListener("keydown", function (e) { if (e.key === "Escape" && m.classList.contains("open")) cerrar(); });

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (f.elements.empresa_web.value) return;
    msg.className = "tl-msg";
    var area = f.elements.area, nombre = f.elements.name.value.trim(), tel = f.elements.phone.value.trim();
    if (!area.value) { decir(L("Elige el tratamiento.", "Tria el tractament.")); area.focus(); return; }
    if (nombre.length < 2) { decir(L("Escribe tu nombre.", "Escriu el teu nom.")); f.elements.name.focus(); return; }
    if (tel.replace(/\D/g, "").length < 9) { decir(L("Escribe un teléfono válido.", "Escriu un telèfon vàlid.")); f.elements.phone.focus(); return; }
    if (!f.elements.rgpd.checked) { decir(L("Marca la casilla de la política de privacidad.", "Marca la casella de la política de privacitat.")); return; }
    var etiquetaArea = area.options[area.selectedIndex].text;
    var textoConsent = f.querySelector(".tl-rgpd span").textContent;
    var datos = {
      domain: location.hostname.replace(/^www\./, ""),
      name: nombre,
      phone: tel,
      source: "web_form",
      page: location.pathname,
      category: "Te llamamos · " + etiquetaArea,
      tema: etiquetaArea,
      message: "Solicitud de llamada (botón «Te llamamos» · " + (m.getAttribute("data-origen") || "web") + ").\nTratamiento: " + etiquetaArea + "\nHorario preferido: " + f.elements.cuando.value,
      consent: { finalidades: ["tratamiento_datos"], texto: textoConsent },
      lang: CA ? "ca" : "es"
    };
    env.disabled = true;
    var etiqueta = env.innerHTML;
    env.textContent = L("Enviando…", "Enviant…");
    token().then(function (t) {
      if (t) datos.recaptcha_token = t;
      return fetch("https://panel.neutralb.es/api/leads/website", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) });
    }).then(function (r) {
      if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { throw new Error(j.error || ""); });
      m.classList.add("done");
      f.reset();
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "generate_lead", method: "te_llamamos", tl_area: etiquetaArea });
      try { if (window.nbTrack) window.nbTrack("form"); } catch (err) {}
    }).catch(function (err) {
      decir(err && err.message ? err.message : L("No se ha podido enviar. Inténtalo de nuevo o usa el formulario de contacto.", "No s'ha pogut enviar. Torna-ho a provar o fes servir el formulari de contacte."));
    }).then(function () { env.disabled = false; env.innerHTML = etiqueta; });
  });

  var boton = function (clases, origen, texto) {
    var b = d.createElement("button");
    b.type = "button";
    b.className = clases + " tl-btn";
    b.innerHTML = ICO + "<span>" + (texto || L("Te llamamos", "Et truquem")) + "</span>";
    b.addEventListener("click", function () { abrir(origen); });
    return b;
  };
  var cta = d.querySelector(".nav-cta");
  if (cta && !d.querySelector(".nav-menu .tl-btn")) {
    /* Solo en la cabecera si cabe sin partir «Presupuesto» ni el nombre de la marca; si no, botón flotante. */
    var refCab = cta, marca = d.querySelector(".site-header .brand, header .brand, header .logo");
    var alto = function (x) { return x ? x.getBoundingClientRect().height : 0; };
    var hRef = alto(refCab), hMarca = alto(marca);
    var li = boton("btn btn-ghost nav-cta nav-cta--tl", "cabecera");
    cta.parentNode.insertBefore(li, cta);
    var encaja = function () {
      li.classList.remove("tl-oculto");
      d.body.classList.remove("tl-sin-cab");
      if (window.innerWidth <= 999) return;
      li.classList.add("tl-oculto");
      hRef = alto(refCab); hMarca = alto(marca);
      li.classList.remove("tl-oculto");
      if (alto(refCab) > hRef + 2 || alto(marca) > hMarca + 2 || d.documentElement.scrollWidth > window.innerWidth + 1) {
        li.classList.add("tl-oculto");
        d.body.classList.add("tl-sin-cab");
      }
    };
    encaja();
    addEventListener("resize", function () { clearTimeout(encaja.t); encaja.t = setTimeout(encaja, 120); });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(encaja);
  }
  d.querySelectorAll(".btn-row").forEach(function (c) {
    if (c.querySelector(".tl-btn,[data-te-llamamos]") || c.closest(".nav-menu")) return;
    var primero = c.querySelector(".btn-primary, .btn-accent");
    if (!primero) return;
    var b = boton("btn btn-ghost", c.closest(".cta-band") ? "bloque final" : (c.closest(".hero") ? "portada" : "bloque"));
    c.insertBefore(b, primero.nextSibling);
  });
  d.querySelectorAll("[data-te-llamamos]").forEach(function (el) {
    if (el.classList.contains("btn") && !el.querySelector("svg")) { el.insertAdjacentHTML("afterbegin", ICO); el.style.gap = el.style.gap || "8px"; }
    el.addEventListener("click", function (e) { e.preventDefault(); abrir(el.getAttribute("data-te-llamamos") || "enlace"); });
  });

  var flota = boton("tl-flota", "botón flotante");
  d.body.appendChild(flota);
  var actualizar = function () { flota.classList.toggle("on", (window.scrollY || 0) > 360 && !m.classList.contains("open")); };
  addEventListener("scroll", actualizar, { passive: true });
  actualizar();
  /* Igualar tamaño con el botón vecino de la web (alto, relleno, letra, esquinas). */
  var igualar = function () {
    d.querySelectorAll(".tl-btn").forEach(function (b) {
      if (b.classList.contains("tl-flota") || b.closest(".tl-m")) return;
      var vis = function (x) { return x !== b && !x.classList.contains("tl-btn") && !x.closest(".tl-m") && x.getBoundingClientRect().height > 0; };
      var p = b.parentElement, ref = null;
      for (var k = 0; k < 3 && p && !ref; k++, p = p.parentElement) {
        var c = [].filter.call(p.querySelectorAll('a[class*="btn"], a[class*="cta"], button[class*="btn"]'), vis);
        if (c.length) ref = c[0];
      }
      if (!ref) return;
      var r = getComputedStyle(ref), h = ref.getBoundingClientRect().height;
      if (!h || h > 90) return;
      var st = b.style;
      st.boxSizing = "border-box";
      st.height = h + "px";
      st.minHeight = "0";
      st.paddingTop = "0";
      st.paddingBottom = "0";
      st.paddingLeft = r.paddingLeft;
      st.paddingRight = r.paddingRight;
      st.fontSize = r.fontSize;
      st.fontWeight = r.fontWeight;
      st.fontFamily = r.fontFamily;
      st.letterSpacing = r.letterSpacing;
      st.textTransform = r.textTransform;
      st.lineHeight = "1";
      st.borderRadius = r.borderRadius;
      st.whiteSpace = "nowrap";
      st.display = "inline-flex";
      st.alignItems = "center";
      st.justifyContent = "center";
      var sv = b.querySelector("svg");
      if (sv) { var fs = parseFloat(r.fontSize) || 16; sv.style.width = sv.style.height = Math.round(fs * 1.05) + "px"; }
    });
  };
  /* Filas con «Te llamamos» escrito en el HTML: todos los botones al alto del más alto (en móvil el de WhatsApp ocupa dos líneas). */
  var igualarFilas = function () {
    d.querySelectorAll(".btn-row").forEach(function (fila) {
      if (!fila.querySelector("[data-te-llamamos],.tl-btn")) return;
      var bs = [].filter.call(fila.children, function (x) { return x.classList.contains("btn"); });
      bs.forEach(function (b) { b.style.minHeight = ""; });
      var max = 0;
      bs.forEach(function (b) { max = Math.max(max, b.getBoundingClientRect().height); });
      if (max) bs.forEach(function (b) { b.style.minHeight = Math.ceil(max) + "px"; });
    });
  };
  igualar();
  igualarFilas();
  addEventListener("resize", function () { clearTimeout(igualarFilas.t); igualarFilas.t = setTimeout(igualarFilas, 320); });
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(igualarFilas);
  addEventListener("resize", function () { clearTimeout(igualar.t); igualar.t = setTimeout(function () { d.querySelectorAll(".tl-btn").forEach(function (b) { b.style.height = ""; }); igualar(); }, 150); });
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(igualar);
})();

/* reCAPTCHA: distintivo oculto y aviso de Google dentro del formulario, como permite Google
   (developers.google.com/recaptcha/docs/faq). Antes el botón tapaba el distintivo. */
(function(){var s=document.createElement("style");s.id="nb-rc-css";s.textContent=".grecaptcha-badge{visibility:hidden!important}.nb-rc{margin:.7em 0 0!important;font-size:.75rem!important;line-height:1.45!important;color:#6b7280!important;text-align:center}.nb-rc a{color:inherit!important;text-decoration:underline}";(document.head||document.documentElement).appendChild(s);})();
