/* ==========================================================
   Noleto's Rodízio Simulator — motor do jogo
   ========================================================== */
(() => {
  "use strict";

  /* ---------------- utilidades ---------------- */
  const $ = id => document.getElementById(id);
  const rnd = arr => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
  const embaralhar = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const ICONES = { sat: "😊", en: "⚡", bar: "🍖", enj: "🤢", pts: "⭐" };

  /* ---------------- emojis -> imagens (Twemoji, local em assets/emoji) ---------------- */
  const TW_OPCOES = { callback: icon => `assets/emoji/${icon}.svg`, attributes: () => ({ draggable: "false" }) };
  function emojificar(no) { if (window.twemoji && no) twemoji.parse(no, TW_OPCOES); }
  if (window.twemoji) {
    new MutationObserver(muts => {
      for (const m of muts) {
        if (m.type === "characterData") emojificar(m.target.parentNode);
        else m.addedNodes.forEach(n => emojificar(n.nodeType === 3 ? n.parentNode : n));
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    emojificar(document.body);
  }
  /* divide em grafemas para o efeito de digitação não quebrar emojis */
  const SEG = window.Intl && Intl.Segmenter ? new Intl.Segmenter("pt-BR", { granularity: "grapheme" }) : null;
  const grafemas = t => SEG ? Array.from(SEG.segment(t), x => x.segment) : Array.from(t);
  // para barriga e enjoo, aumentar é ruim
  const RUIM_SE_SOBE = { bar: true, enj: true };

  /* ---------------- fotos do Noleto ---------------- */
  const fotoCache = {};
  function fotoNoleto(humor) {
    if (fotoCache[humor]) return fotoCache[humor];
    const base = NOLETO_FOTOS[humor];
    const tentativas = ["jpg", "jpeg", "png", "webp"].map(ext => `${base}.${ext}`);
    fotoCache[humor] = new Promise(resolve => {
      const tentar = i => {
        if (i >= tentativas.length) return resolve(`assets/noleto/placeholder-${humor}.svg`);
        const img = new Image();
        img.onload = () => resolve(tentativas[i]);
        img.onerror = () => tentar(i + 1);
        img.src = tentativas[i];
      };
      tentar(0);
    });
    return fotoCache[humor];
  }
  const porFoto = (el, humor) => fotoNoleto(humor).then(url => { el.src = url; });

  /* ---------------- telas ---------------- */
  function mostrarTela(id) {
    document.querySelectorAll(".tela").forEach(t => t.classList.toggle("ativa", t.id === id));
  }

  /* ---------------- estado ---------------- */
  let S = null;
  let timerAtivo = null;  // cancelador do timer/minigame corrente
  let digitando = null;

  function novoEstado(nome) {
    return {
      nome, turno: 0, sat: 50, en: 70, bar: 5, enj: 0, fome: 20,
      ficha: "verde", pts: 0, combo: 1, ultimaCat: null, buff: null,
      vibe: rnd(Object.keys(CATEGORIAS)),
      assuntosUsados: new Set(), eventosUsados: new Set(), quizUsados: new Set(),
      ultimoItem: null, douradaVezes: 0, prato: [], humor: null,
      cont: { picanha: 0, quizOk: 0, opsec: 0, serviu: 0, perfeito: 0, dourada: 0, barrigaMax: 0, comboMax: 1, desafio: 0, desafioFeito: 0, mesa: { israel: 0, jampa: 0 } },
      conv: { atual: null, turnos: 0, ultimoTurno: -99, falando: null },
      det: { assuntos: 0, comida: 0, eventos: 0, sobrev: 0 },
      flags: {}, avisos: {}, dicas: {}, fim: false, fimTipo: null, travado: false,
    };
  }

  /* ---------------- HUD ---------------- */
  function hora(turno) {
    const m = CONFIG.HORA_INICIO + Math.min(turno, CONFIG.TURNOS) * CONFIG.MIN_POR_TURNO;
    return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  }
  function humorDe(sat) { return sat >= 65 ? "feliz" : sat >= 35 ? "neutro" : "bravo"; }

  function atualizarHUD() {
    $("hud-hora").textContent = hora(S.turno);
    $("hud-pontos").textContent = Math.round(S.pts).toLocaleString("pt-BR");
    $("hud-noite").style.width = `${(S.turno / CONFIG.TURNOS) * 100}%`;
    const c = $("hud-combo");
    c.textContent = `×${S.combo.toFixed(2).replace(/\.?0+$/, "")}`;
    c.classList.toggle("ativo", S.combo > 1);
    const perigo = { sat: S.sat <= 25, en: S.en <= 20, bar: S.bar >= 80, enj: S.enj >= 70 };
    document.querySelectorAll(".barra").forEach(b => {
      const k = b.dataset.k, v = Math.round(S[k]);
      b.querySelector(".barra-fill").style.width = `${v}%`;
      b.querySelector(".barra-val").textContent = v;
      b.classList.toggle("perigo", perigo[k]);
    });
    document.querySelector(".barra-sat .barra-fill").style.backgroundPosition = `${100 - S.sat}% 0`;
    document.querySelector(".barra-sat .barra-ico").textContent = S.sat >= 65 ? "😊" : S.sat >= 35 ? "😐" : "😠";
    $("noleto-fome").classList.toggle("on", S.fome >= 60);
    const f = $("btn-ficha");
    f.className = `ficha ${S.ficha}`;
    f.querySelector("b").textContent = S.ficha === "verde" ? "VERDE" : "VERMELHA";
    f.disabled = S.travado;
    $("btn-conta").disabled = S.travado || S.turno < CONFIG.TURNO_CONTA || S.fim;
    const h = humorDe(S.sat);
    const wrap = $("noleto-wrap");
    if (h !== S.humor) {
      const antes = S.humor;
      S.humor = h;
      porFoto($("noleto-foto"), h);
      wrap.classList.remove("feliz", "neutro", "bravo");
      wrap.classList.add(h);
      if (antes) animarNoleto(h === "bravo" || (antes === "feliz" && h === "neutro") ? "treme" : "pula");
    }
    S.cont.barrigaMax = Math.max(S.cont.barrigaMax, S.bar);
  }

  function animarNoleto(cls) {
    const w = $("noleto-wrap");
    w.classList.remove("pula", "treme");
    void w.offsetWidth;
    w.classList.add(cls);
  }

  function atualizarPrato() {
    $("prato").innerHTML = S.prato.slice(-10).map(src => `<img class="prato-item" src="${src}" alt="">`).join("");
  }

  /* ---------------- fala do Noleto (typewriter) ---------------- */
  function falar(texto) {
    const p = $("balao-texto");
    const alvo = texto.replace(/\{nome\}/g, S ? S.nome : "amigo");
    clearInterval(digitando);
    const balao = $("balao");
    balao.classList.remove("pop"); void balao.offsetWidth; balao.classList.add("pop");
    let i = 0;
    const g = grafemas(alvo);
    p.textContent = "";
    digitando = setInterval(() => {
      i += 2;
      p.textContent = g.slice(0, i).join("");
      if (i >= g.length) clearInterval(digitando);
    }, 18);
    balao.onclick = () => { clearInterval(digitando); p.textContent = alvo; };
  }

  /* ---------------- efeitos e números flutuantes ---------------- */
  function posDe(el) {
    const a = $("app").getBoundingClientRect(), r = el.getBoundingClientRect();
    return { x: r.left - a.left + r.width / 2, y: r.top - a.top + r.height / 2 };
  }
  function flutuar(texto, classe, el, dx = 0) {
    const p = posDe(el);
    const d = document.createElement("div");
    d.className = `flut ${classe}`;
    d.textContent = texto;
    d.style.left = `${p.x - 30 + dx}px`;
    d.style.top = `${p.y - 10}px`;
    $("flutuantes").appendChild(d);
    setTimeout(() => d.remove(), classe === "carimbo" ? 2200 : 1500);
  }

  function addPontos(v, origem) {
    if (S.conv && (origem === "assuntos" || origem === "eventos")) v *= multConvidado();
    v = Math.round(v);
    if (!v) return 0;
    S.pts += v;
    if (origem) S.det[origem] += v;
    const el = document.querySelector(".pontos");
    el.classList.add("pulso");
    setTimeout(() => el.classList.remove("pulso"), 200);
    flutuar(`+${v}`, "ouro", el);
    return v;
  }

  /* aplica um objeto {sat, en, bar, enj, pts} e retorna a lista de deltas reais */
  function aplicar(e, origem = "eventos") {
    const deltas = [];
    let i = 0;
    for (const k of ["sat", "en", "bar", "enj"]) {
      if (!e[k]) continue;
      const antes = S[k];
      S[k] = clamp(S[k] + Math.round(e[k]));
      const d = Math.round(S[k] - antes);
      if (!d) continue;
      deltas.push([k, d]);
      const bom = RUIM_SE_SOBE[k] ? d < 0 : d > 0;
      flutuar(`${d > 0 ? "+" : ""}${d} ${ICONES[k]}`, bom ? "bom" : "ruim", document.querySelector(`.barra[data-k="${k}"]`), (i++ % 2) * 20);
    }
    if (e.pts) { const v = addPontos(e.pts, origem); if (v) deltas.push(["pts", v]); }
    atualizarHUD();
    return deltas;
  }

  function chipsHTML(deltas) {
    return deltas.map(([k, d]) => {
      const bom = k === "pts" ? true : RUIM_SE_SOBE[k] ? d < 0 : d > 0;
      return `<span class="chip ${bom ? "bom" : "ruim"}">${ICONES[k]} ${d > 0 ? "+" : ""}${d}</span>`;
    }).join("");
  }

  function statChips(item) {
    const c = [];
    const fmt = (k, v) => {
      if (!v) return;
      const bom = RUIM_SE_SOBE[k] ? v < 0 : v > 0;
      c.push(`<span class="chip ${bom ? "bom" : "ruim"}">${ICONES[k]} ${v > 0 ? "+" : ""}${v}</span>`);
    };
    fmt("en", item.en); fmt("bar", item.bar); fmt("enj", item.enj);
    c.push(`<span class="chip neutro">⭐ ${item.pts}</span>`);
    return c.join("");
  }

  /* ---------------- toasts e avisos ---------------- */
  let toastTimer = null;
  function toast(msg, tipo = "", ms = 2200) {
    const t = $("toast");
    t.textContent = msg;
    t.className = `toast on ${tipo}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.className = "toast"; }, ms);
  }

  function checarAvisos() {
    const regras = [
      ["bar", S.bar >= 80, "🍖 Sua barriga tá reclamando! Pegue leve.", "stomach"],
      ["enj", S.enj >= 70, "🤢 Enjoado... abacaxi ou água com gás ajudam!", "stomach"],
      ["en", S.en <= 20, "⚡ Bateria social acabando! Coma alguma coisa.", null],
      ["sat", S.sat <= 25, "😠 Noleto: \"Repúdio #FIKAADIKA.\" Ele quer ir pra casa!", null],
    ];
    for (const [k, cond, msg, sfx] of regras) {
      if (cond && !S.avisos[k]) { S.avisos[k] = true; toast(msg); SFX.tocar(sfx); return; }
      if (!cond) S.avisos[k] = false;
    }
  }

  function verificarFim() {
    if (S.sat <= 0) return "noleto";
    if (S.bar >= 100) return "barriga";
    if (S.enj >= 100) return "enjoo";
    if (S.en <= 0) return "energia";
    return null;
  }

  /* ---------------- painel ---------------- */
  function painel(html) {
    const p = $("painel");
    p.innerHTML = html;
    p.scrollTop = 0;
    return p;
  }
  function dica(chave, texto) {
    if (S.dicas[chave]) return "";
    S.dicas[chave] = true;
    return `<p class="painel-texto" style="color:var(--amarelo)">💡 ${texto}</p>`;
  }
  function pararTimer() { if (timerAtivo) { timerAtivo(); timerAtivo = null; } }

  /* inicia uma barra de tempo; chama aoAcabar quando zera */
  function iniciarTimer(el, segundos, aoAcabar) {
    pararTimer();
    const inicio = performance.now();
    let vivo = true, raf;
    const passo = agora => {
      if (!vivo) return;
      const frac = 1 - (agora - inicio) / (segundos * 1000);
      el.style.transform = `scaleX(${Math.max(0, frac)})`;
      if (frac <= 0) { vivo = false; timerAtivo = null; aoAcabar(); return; }
      raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    timerAtivo = () => { vivo = false; cancelAnimationFrame(raf); };
  }

  /* mostra o resultado de uma ação e espera o "Continuar" */
  function resultado({ titulo = "", texto = "", deltas = [], sfx = null, fala = null, repudio = false }) {
    // piada interna: insatisfeito, o Noleto solta um "Repúdio #FIKAADIKA"
    const quedaSat = deltas.reduce((t, [k, d]) => t + (k === "sat" ? d : 0), 0);
    if (repudio || (quedaSat <= -5 && Math.random() < 0.65)) {
      fala = (fala && fala !== "..." ? fala + " " : "") + "Repúdio #FIKAADIKA.";
      flutuar("REPÚDIO #FIKAADIKA", "carimbo", $("noleto-wrap"));
    }
    if (fala) falar(fala);
    const cameo = convidadoNoResultado();
    if (cameo) { deltas = deltas.concat(cameo.deltas); texto = (texto ? texto + "<br>" : "") + `<span style="color:#9fd4ff">🙋 ${esc(cameo.texto)}</span>`; }
    if (sfx) SFX.tocar(sfx);
    painel(`
      <div class="resultado">
        ${titulo ? `<p class="painel-titulo" style="justify-content:center">${titulo}</p>` : ""}
        ${texto ? `<p class="painel-texto">${texto}</p>` : ""}
        <div class="resultado-deltas">${chipsHTML(deltas)}</div>
        <button class="btn continuar" id="btn-continuar">Continuar ▶</button>
      </div>`);
    $("btn-continuar").onclick = ev => {
      if (S.fim || ev.currentTarget.disabled) return;
      ev.currentTarget.disabled = true;
      SFX.tocar("clink");
      const f = verificarFim();
      if (f) return encerrar(f);
      fimDeTurno();
    };
  }

  /* ================= LOOP DE TURNOS ================= */
  function proximoTurno() {
    if (S.fim) return;
    S.turno++;
    if (S.turno > CONFIG.TURNOS) return encerrar("fechou");
    S.travado = false;
    atualizarHUD();

    if (S.turno === CONFIG.TURNO_CONTA) toast("🧾 Já dá pra pedir a conta, se quiser sair por cima.", "info", 2600);
    if (S.turno === CONFIG.TURNO_SOBREMESA) toast("🍮 As sobremesas começaram a circular!", "info");
    if (S.turno === CONFIG.TURNO_ULTIMA) toast("🔔 Última rodada de carnes! O restaurante fecha às 23h.", "info", 2600);

    if (S.ficha === "vermelha" && S.fome >= 75) {
      S.ficha = "verde";
      atualizarHUD();
      toast("🟢 Noleto virou a ficha pro verde!", "info");
      falar("Rapaz, tô com fome, visse! Vou virar essa ficha aqui.");
    }

    if (S.turno === 1) return turnoGarcom();
    if (S.turno % 2 === 0) return turnoAssunto();
    if (S.turno >= 4 && S.turno - S.conv.ultimoTurno >= 5 && Math.random() < 0.2) return eventoConvidado();
    if (S.turno > 2 && Math.random() < 0.33) return turnoEvento();
    if (S.ficha === "verde") return turnoGarcom();
    return turnoPausa();
  }

  function fimDeTurno() {
    if (S.fim) return;
    pararTimer();
    S.en = clamp(S.en - 3);
    S.bar = clamp(S.bar - (S.ficha === "vermelha" ? 4 : 1.5));
    S.enj = clamp(S.enj - 2);
    const naMesa = S.conv.turnos > 0;
    S.sat = clamp(S.sat - (3 + Math.floor(S.turno / 8)) - (S.fome > 60 ? 3 : 0) + (naMesa ? 1 : 0));
    if (naMesa && --S.conv.turnos === 0) convidadoVaiEmbora();
    else if (naMesa) atualizarConvidado();
    S.fome = clamp(S.fome + 4);
    S.pts += 5; S.det.sobrev += 5;
    atualizarHUD();
    checarAvisos();
    const f = verificarFim();
    if (f) return encerrar(f);
    proximoTurno();
  }

  /* ================= ASSUNTOS ================= */
  const FALAS_ESPERA = [
    "E aí, {nome}, conta as novidades!", "Rapaz... (ele te olha esperando um assunto)",
    "Fala aí, {nome}! Tô ouvindo.", "Hmm... (mastigando e te olhando)", "Bora, puxa um assunto massa aí!",
    "E então, {nome}?", "(Noleto toma um gole de guaraná e espera)",
  ];

  function escolherAssuntos(qtd) {
    let livres = ASSUNTOS.filter(a => !S.assuntosUsados.has(a));
    if (livres.length < qtd) { S.assuntosUsados.clear(); livres = [...ASSUNTOS]; }
    let escolha = embaralhar(livres).slice(0, qtd);
    if (!escolha.some(a => a.s > 0)) {
      const bom = embaralhar(livres.filter(a => a.s > 0 && !escolha.includes(a)))[0];
      if (bom) escolha[0] = bom;
    }
    return embaralhar(escolha);
  }

  function turnoAssunto() {
    const cansado = S.en < 15;
    const lista = escolherAssuntos(cansado ? 2 : 3);
    falar(rnd(FALAS_ESPERA));
    const html = lista.map((a, i) => {
      const cat = CATEGORIAS[a.cat];
      const ico = cat ? cat.icone : a.icone || "💬";
      return `<button class="opcao" data-i="${i}"><span class="op-ico">${ico}</span><span>${esc(a.t)}</span>${cat ? `<span class="op-tag">${cat.nome}</span>` : ""}</button>`;
    }).join("");
    painel(`
      <p class="painel-titulo">💬 Sobre o que falar?</p>
      <div class="timer"><div id="timer-fill"></div></div>
      ${dica("assunto", "Assuntos que o Noleto curte enchem a 😊. Repetir a mesma categoria rende menos, e acertos seguidos aumentam o combo ⭐!")}
      ${cansado ? `<p class="painel-texto" style="color:#ff9c94">😵 Você tá sem energia: menos ideias de assunto...</p>` : ""}
      <div class="opcoes">${html}</div>`);
    iniciarTimer($("timer-fill"), CONFIG.TEMPO_ASSUNTO, () => {
      S.combo = 1;
      const d = aplicar({ sat: -10 });
      resultado({ titulo: "🦗 Silêncio constrangedor...", texto: "Vocês ficam olhando pro espeto passando. Ninguém fala nada.", deltas: d, sfx: "trombone", fala: "...", repudio: true });
    });
    document.querySelectorAll("#painel .opcao").forEach(b => b.onclick = () => {
      pararTimer();
      SFX.tocar("clink");
      escolherAssunto(lista[+b.dataset.i]);
    });
  }

  function calcSat(base, cat) {
    let v = base;
    const notas = [];
    if (v > 0 && cat !== "outro" && cat === S.ultimaCat) { v = Math.ceil(v / 3); notas.push("🔁 repetiu a categoria: só 1/3 do efeito"); }
    if (v > 0 && cat === S.vibe) { v = Math.round(v * 1.5); notas.push(`✨ vibe da noite (${CATEGORIAS[cat].nome}) ×1,5`); }
    const cv = S.conv.turnos > 0 && CONVIDADOS[S.conv.atual];
    if (v > 0 && cv && cv.catBonus === cat) { v = Math.round(v * 1.5); notas.push(`🎞️ ${cv.apelido} na mesa (especialista em glenes e vlenes) ×1,5`); convFala(cv.id, rnd(["Esse eu tenho em glene!", "Isso já virou vlene, confia.", "Mandando o glene no grupo AGORA."])); }
    if (S.buff === "lingua") { v = Math.round(v * 1.5); notas.push("🍹 língua solta ×1,5"); }
    return { v, notas };
  }

  function pontuarConversa(sat) {
    if (sat > 0) {
      const p = sat * 10 * S.combo;
      S.combo = Math.min(3, S.combo + 0.25);
      S.cont.comboMax = Math.max(S.cont.comboMax, S.combo);
      return p;
    }
    if (sat < 0) S.combo = 1;
    return 0;
  }

  function escolherAssunto(a) {
    S.assuntosUsados.add(a);
    const repetiu = a.s > 0 && a.cat !== "outro" && a.cat === S.ultimaCat;
    const { v, notas } = calcSat(a.s, a.cat);
    S.buff = null;
    S.ultimaCat = a.cat;
    const pts = pontuarConversa(v);
    const d = aplicar({ sat: v, en: -2, pts }, "assuntos");
    const fala = (repetiu ? "De novo isso? Hahaha... " : "") + a.r;
    const sfx = v >= 8 ? "laugh" : v > 0 ? "success" : v <= -6 ? "trombone" : null;
    if (v >= 8) animarNoleto("pula"); else if (v < 0) animarNoleto("treme");
    if (a.f && S.sat > 0) {
      falar(fala);
      SFX.tocar(sfx);
      setTimeout(() => followUp(a, d, notas), 250);
      return;
    }
    resultado({ texto: notas.join("<br>"), deltas: d, sfx, fala });
  }

  function followUp(a, d0, notas0) {
    const opcoes = embaralhar(a.f.o);
    painel(`
      <p class="painel-texto"><span class="resultado-deltas" style="justify-content:flex-start">${chipsHTML(d0)}</span></p>
      <p class="painel-titulo">🗨️ Noleto: “${esc(a.f.q)}”</p>
      <div class="opcoes">${opcoes.map((o, i) => `<button class="opcao" data-i="${i}"><span class="op-ico">👉</span><span>${esc(o[0])}</span></button>`).join("")}</div>`);
    document.querySelectorAll("#painel .opcao").forEach(b => b.onclick = () => {
      SFX.tocar("clink");
      const [, base, resp] = opcoes[+b.dataset.i];
      let v = base;
      if (v > 0 && a.cat === S.vibe) v = Math.round(v * 1.5);
      const pts = pontuarConversa(v);
      const d = aplicar({ sat: v, pts }, "assuntos");
      if (v >= 8) animarNoleto("pula"); else if (v < 0) animarNoleto("treme");
      resultado({ texto: notas0.join("<br>"), deltas: d0.concat(d), sfx: v >= 8 ? "laugh" : v > 0 ? "success" : v < 0 ? "trombone" : null, fala: resp });
    });
  }

  /* ================= GARÇOM ================= */
  function escolherItem() {
    if (S.flags.amigoGarcom) { delete S.flags.amigoGarcom; return CARDAPIO.find(i => i.id === "picanha"); }
    if (S.turno >= 6 && S.douradaVezes < 2 && Math.random() < 0.06) { S.douradaVezes++; return PICANHA_DOURADA; }
    const sobremesa = S.turno >= CONFIG.TURNO_SOBREMESA;
    const ultima = S.turno >= CONFIG.TURNO_ULTIMA;
    const pool = CARDAPIO.filter(i => {
      if (i.id === S.ultimoItem) return false;
      if (i.tipo === "sobremesa") return sobremesa;
      if (ultima) return i.tipo === "bebida" || i.id === "abacaxi";
      return true;
    });
    const peso = i => (i.tipo === "sobremesa" ? 4 : i.peso);
    let total = pool.reduce((s, i) => s + peso(i), 0), r = Math.random() * total;
    for (const i of pool) { r -= peso(i); if (r <= 0) return i; }
    return pool[0];
  }

  function turnoGarcom() {
    const item = escolherItem();
    S.ultimoItem = item.id;
    SFX.tocar(item.tipo === "bebida" ? "pour" : "sizzle");
    if (item.rara) { toast("✨ RODADA ESPECIAL DO CHEF! ✨", "ouro"); SFX.tocar("success"); }
    falar(item.nol < 0 ? `Hmm... ${item.noletoFala}` : rnd(["Olha aí! ", "Opa! ", "Hmm... ", ""]) + item.noletoFala);
    const depois = S.bar + item.bar;
    const alerta = item.bar > 0 && depois >= 100 ? `<p class="alerta-cheio">⚠️ Isso vai te fazer PASSAR MAL!</p>`
      : item.bar > 0 && depois >= 85 ? `<p class="alerta-cheio">⚠️ Barriga quase no limite...</p>`
      : item.enj > 0 && S.enj + item.enj >= 100 ? `<p class="alerta-cheio">⚠️ Isso vai te mandar pro banheiro!</p>` : "";
    const img = item.img ? `<img src="${item.img}" alt="${esc(item.nome)}" onerror="this.replaceWith(document.createTextNode('${item.emoji}'))">` : item.emoji;
    painel(`
      <p class="painel-titulo">🧑‍🍳 O garçom chegou!</p>
      <div class="garcom">
        <div class="garcom-img ${item.rara ? "rara" : ""}">${img}</div>
        <div class="garcom-info">
          <p class="garcom-nome">${esc(item.nome)}</p>
          <p class="garcom-fala">“${esc(rnd(item.fala))}”</p>
          ${item.desc ? `<p class="garcom-desc">${esc(item.desc)}</p>` : ""}
          ${item.corte ? `<p class="garcom-desc">🔪 Corte na mesa: acerte o ponto!</p>` : ""}
          <div class="stats">${statChips(item)}</div>
          ${alerta}
        </div>
      </div>
      ${dica("garcom", "Comer dá ⚡ energia, mas enche 🍖 a barriga. Se chegar a 100, você passa mal! Servir o Noleto deixa ele feliz (se ele gostar do item) e mata a fome dele.")}
      <div class="acoes-garcom">
        <button class="btn" id="g-aceitar">✅ Aceitar</button>
        <button class="btn btn-recusar" id="g-recusar">❌ Recusar</button>
        <button class="btn btn-servir" id="g-servir">🤲 Servir o Noleto</button>
      </div>`);
    $("g-aceitar").onclick = () => { SFX.tocar("clink"); item.corte ? minigameCorte(item) : comer(item, 1); };
    $("g-recusar").onclick = () => { SFX.tocar("clink"); recusar(item); };
    $("g-servir").onclick = () => { SFX.tocar("clink"); servir(item); };
  }

  function comer(item, mult, extraTitulo = "") {
    S.prato.push(item.img || `assets/emoji/1f969.svg`);
    atualizarPrato();
    if (item.id === "picanha" || item.id === "dourada") S.cont.picanha++;
    if (item.id === "dourada") S.cont.dourada++;
    if (item.buff) S.buff = item.buff;
    S.fome = clamp(S.fome - 20);
    const e = { en: Math.round(item.en * mult), bar: item.bar, enj: item.enj, pts: Math.round(item.pts * mult) };
    if (item.nol > 0) e.sat = Math.ceil(item.nol / 2);
    const d = aplicar(e, "comida");
    const textos = item.tipo === "bebida" ? ["Refrescante!", "Desceu redondo."]
      : item.tipo === "sobremesa" ? ["Docinho pra fechar!", "Que delícia..."]
      : ["Hmm, que delícia!", "Suculento!", "MDP! Mim dê papai mais um!", "Valeu cada mordida."];
    const fala = item.nol > 0 ? rnd(["Boa escolha! Ele pegou um pedaço também.", "Vou acompanhar, hein!", "Isso! Tamo junto."])
      : rnd(["Tu que sabe... eu passo.", "Coragem, hein?"]);
    resultado({ titulo: `${extraTitulo}${item.emoji} ${rnd(textos)}`, texto: item.buff === "lingua" ? "🍹 Língua solta: o próximo assunto vale ×1,5!" : "", deltas: d, fala });
  }

  function recusar(item) {
    const e = { bar: -2 };
    let fala = rnd(["Tranquilo, vem mais coisa por aí.", "Guardando espaço pra picanha, é?", "Estratégia. Respeito."]);
    if (item.rara) { e.sat = -6; fala = "TU RECUSOU A PICANHA DOURADA?! Rapaz..."; }
    const d = aplicar(e);
    resultado({ titulo: "🙅 Não, obrigado!", texto: "O garçom segue pra próxima mesa.", deltas: d, fala, sfx: item.rara ? "trombone" : null });
  }

  function servir(item) {
    S.cont.serviu++;
    S.fome = clamp(S.fome - 45);
    const e = { sat: item.nol, pts: 15 + Math.max(0, item.nol) * 5 };
    const d = aplicar(e, "comida");
    animarNoleto(item.nol > 0 ? "pula" : "treme");
    const fala = item.nol >= 10 ? `${item.noletoFala} Valeu demais, {nome}!`
      : item.nol > 0 ? rnd(["Valeu, {nome}! Gentileza, hein?", "Opa, obrigado!", "Tu é um garçom melhor que o garçom!"])
      : item.noletoFala;
    resultado({ titulo: "🤲 Você serviu o Noleto", texto: item.nol < 0 ? "Hmm... ele não curtiu muito." : "", deltas: d, fala, sfx: item.nol >= 8 ? "success" : item.nol < 0 ? "trombone" : null });
  }

  /* ----- minigame: corte na mesa ----- */
  function minigameCorte(item) {
    S.travado = true; atualizarHUD();
    painel(`
      <p class="painel-titulo">🔪 Pegue a fatia no ponto!</p>
      <p class="painel-texto">Toque quando a faca estiver na zona <b style="color:var(--verde)">verde</b>.</p>
      <div class="corte-barra" id="corte-barra"><div class="corte-ponteiro" id="corte-ponteiro"></div></div>
      <button class="btn btn-grande" id="corte-btn">🥩 PEGAR!</button>`);
    falar("Vai, vai, pega a fatia boa!");
    const ponteiro = $("corte-ponteiro");
    const vel = 1.2 + S.turno / 30 + (item.rara ? 0.5 : 0); // ciclos por segundo
    const inicio = performance.now();
    let vivo = true, pos = 0, raf;
    const passo = agora => {
      if (!vivo) return;
      const t = (agora - inicio) / 1000;
      pos = (Math.sin(t * Math.PI * vel - Math.PI / 2) + 1) / 2;
      ponteiro.style.left = `${pos * 100}%`;
      if (t > 7) return finalizar(true);
      raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    const finalizar = (demorou) => {
      if (!vivo) return;
      vivo = false; cancelAnimationFrame(raf); timerAtivo = null;
      S.travado = false;
      const dist = Math.abs(pos - 0.5);
      if (!demorou && dist < 0.09) {
        S.cont.perfeito++;
        SFX.tocar("success");
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.75 }, colors: ["#ffb347", "#3fbf62", "#fff4e3"] });
        return comer(item, 1.5, "PERFEITO! ");
      }
      if (!demorou && dist < 0.25) return comer(item, 1, "Boa! ");
      const d = aplicar({ sat: 3 });
      resultado({
        titulo: demorou ? "⌛ O garçom cansou de esperar!" : "💥 A fatia caiu na toalha!",
        texto: "Pelo menos o Noleto se divertiu.", deltas: d, sfx: "laugh",
        fala: demorou ? "Rapaz, tu travou? KKKKK" : "KKKKKKKK a fatia voou! Clássico.",
      });
    };
    timerAtivo = () => { vivo = false; cancelAnimationFrame(raf); S.travado = false; };
    $("corte-btn").onclick = () => finalizar(false);
    $("corte-barra").onclick = () => finalizar(false);
  }

  /* ================= PAUSA (ficha vermelha) ================= */
  function turnoPausa() {
    const fala = S.fome >= 50 ? "Rapaz... esse garçom não passa mais aqui não? Tô ficando com fome." : rnd(["Que paz, hein?", "Dá pra respirar um pouco.", "Bom pra fazer a digestão."]);
    resultado({ titulo: "🔴 Ficha vermelha", texto: "Os garçons passam reto. A comida assenta (a barriga desce mais rápido), mas a fome do Noleto aumenta.", fala });
  }

  /* ================= EVENTOS ================= */
  function turnoEvento() {
    const livres = EVENTOS.filter(e => !S.eventosUsados.has(e.id));
    const especiais = EVENTOS_ESPECIAIS.filter(t => t !== "desafio" || (S.turno >= 5 && !S.cont.desafioFeito));
    if ((Math.random() < 0.35 || !livres.length) && especiais.length) {
      const t = rnd(especiais);
      if (t === "desafio") return eventoDesafio();
      return eventoQuiz();
    }
    if (!livres.length) return S.ficha === "verde" ? turnoGarcom() : turnoPausa();
    eventoGenerico(rnd(livres));
  }

  function eventoGenerico(ev) {
    S.eventosUsados.add(ev.id);
    SFX.tocar(ev.sfx);
    if (ev.convidado) { const cv = CONVIDADOS[ev.convidado]; falar(rnd(cv.reacoesNoleto)); convFala(cv.id, rnd(cv.saudacoes), true); }
    else falar(rnd(["Eita!", "Oxe!", "Rapaz...", "Olha isso!"]));
    const opcoes = ev.opcoes;
    painel(`
      <p class="painel-titulo">${esc(ev.titulo)}</p>
      <p class="painel-texto">${esc(ev.texto)}</p>
      <div class="opcoes">${opcoes.map((o, i) => `<button class="opcao" data-i="${i}"><span class="op-ico">👉</span><span>${esc(o.t)}</span></button>`).join("")}</div>`);
    document.querySelectorAll("#painel .opcao").forEach(b => b.onclick = () => {
      SFX.tocar("clink");
      const o = opcoes[+b.dataset.i];
      let efeito = o.e, resp = o.r;
      if (o.chance !== undefined && Math.random() > o.chance) { efeito = o.alt.e; resp = o.alt.r; }
      if (o.flag === "opsec") S.cont.opsec++;
      if (o.flag === "amigoGarcom") S.flags.amigoGarcom = true;
      if (o.ficha) { S.ficha = o.ficha; }
      if (o.convidado === "senta") { const cv = CONVIDADOS[ev.convidado]; S.conv.atual = cv.id; S.conv.turnos = cv.turnosNaMesa; S.cont.mesa[cv.id]++; atualizarConvidado(); toast(`🪑 ${cv.apelido} sentou com vocês por ${cv.turnosNaMesa} turnos! ${cv.perk}.`, "info", 2800); }
      const d = aplicar(efeito, "eventos");
      const sat = efeito.sat || 0;
      if (sat >= 8) animarNoleto("pula"); else if (sat < 0) animarNoleto("treme");
      resultado({ deltas: d, fala: resp, sfx: o.sfx || (sat >= 8 ? "laugh" : sat > 0 ? "success" : sat < 0 ? "trombone" : null) });
    });
  }

  function eventoQuiz() {
    const cats = Object.keys(QUIZZES);
    const cat = Math.random() < 0.4 && QUIZZES[S.vibe] ? S.vibe : rnd(cats);
    let livres = QUIZZES[cat].filter(q => !S.quizUsados.has(q[0]));
    if (!livres.length) { livres = QUIZZES[cat]; }
    const [pergunta, resp] = rnd(livres);
    S.quizUsados.add(pergunta);
    const certa = resp[0];
    const opcoes = embaralhar(resp);
    const icone = { tech: "💻", pe: "🦀", fe: "🙏" }[cat];
    SFX.tocar(cat === "tech" ? "dialup" : "whoosh");
    falar(`Valendo a próxima picanha, {nome}: ${pergunta}`);
    painel(`
      <p class="painel-titulo">${icone} Quiz do Noleto!</p>
      <p class="painel-texto"><b>${esc(pergunta)}</b></p>
      <div class="timer"><div id="timer-fill"></div></div>
      <div class="opcoes">${opcoes.map((o, i) => `<button class="opcao" data-i="${i}"><span class="op-ico">${"ABC"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`);
    let respondido = false;
    const responder = (escolha) => {
      if (respondido) return;
      respondido = true;
      pararTimer();
      SFX.parar("dialup");
      const botoes = document.querySelectorAll("#painel .opcao");
      botoes.forEach(b => { if (opcoes[+b.dataset.i] === certa) b.classList.add("certa"); });
      const acertou = escolha === certa;
      if (!acertou && escolha !== null) botoes.forEach(b => { if (opcoes[+b.dataset.i] === escolha) b.classList.add("errada"); });
      SFX.tocar(acertou ? "success" : "trombone");
      setTimeout(() => {
        if (acertou) {
          S.cont.quizOk++;
          animarNoleto("pula");
          const d = aplicar({ sat: 10, pts: 100 });
          resultado({ titulo: "✅ Acertou!", deltas: d, fala: rnd(["Noleto confirmed! ✅", "ISSO! Tu é dos meus!", "Rapaz, tu sabe das coisas!", "Massa demais! Acertou!"]) });
        } else {
          const d = aplicar({ sat: -3 });
          resultado({ titulo: escolha === null ? "⌛ Tempo esgotado!" : "❌ Errou!", texto: `A resposta era: <b>${esc(certa)}</b>`, deltas: d,
            fala: rnd(["Errou, mas tá perdoado. Dessa vez.", "Oxe! Era fácil, rapaz!", "Vou te mandar um material de estudo depois."]) });
        }
      }, 900);
    };
    iniciarTimer($("timer-fill"), 8, () => responder(null));
    document.querySelectorAll("#painel .opcao").forEach(b => b.onclick = () => responder(opcoes[+b.dataset.i]));
  }

  function eventoDesafio() {
    S.cont.desafioFeito = 1;
    SFX.tocar("sizzle");
    falar("Desafio, {nome}: quem come mais coração de frango em 5 segundos? Valendo honra!");
    painel(`
      <p class="painel-titulo">❤️ Desafio do Coração!</p>
      <p class="painel-texto">Noleto aponta pra uma travessa enorme de coração de frango. Toque o mais rápido que puder por 5 segundos!<br><small>(cada coração enche um pouquinho a barriga)</small></p>
      <div class="opcoes">
        <button class="opcao" id="d-sim"><span class="op-ico">💪</span><span>Aceitar o desafio!</span></button>
        <button class="opcao" id="d-nao"><span class="op-ico">🏳️</span><span>Arregar</span></button>
      </div>`);
    $("d-nao").onclick = () => {
      SFX.tocar("clink");
      const d = aplicar({ sat: -3 });
      resultado({ deltas: d, fala: "Arregou, foi? Tá bom... (decepcionado)" });
    };
    $("d-sim").onclick = async () => {
      SFX.tocar("clink");
      S.travado = true; atualizarHUD();
      const alvo = 20 + Math.floor(Math.random() * 10);
      painel(`
        <div class="mash-area">
          <div class="mash-placar"><span>Você: <b id="m-voce">0</b></span><span>Noleto: <b id="m-noleto">0</b></span></div>
          <div class="timer" style="width:100%"><div id="timer-fill"></div></div>
          <button class="mash-btn" id="m-btn" disabled>3</button>
        </div>`);
      const btn = $("m-btn");
      for (const n of ["3", "2", "1"]) { btn.textContent = n; SFX.tocar("clink"); await espera(600); }
      if (S.fim) return;
      btn.textContent = "❤️"; btn.disabled = false;
      let taps = 0, noleto = 0;
      const marcar = ev => { ev.preventDefault(); taps++; $("m-voce").textContent = taps; };
      btn.addEventListener("pointerdown", marcar);
      const ritmo = setInterval(() => { if (noleto < alvo) { noleto++; $("m-noleto").textContent = noleto; } }, 5000 / alvo);
      iniciarTimer($("timer-fill"), 5, () => {
        clearInterval(ritmo);
        btn.removeEventListener("pointerdown", marcar);
        btn.disabled = true;
        $("m-noleto").textContent = alvo;
        S.travado = false;
        for (let i = 0; i < Math.min(taps, 6); i++) S.prato.push("assets/img/coracao.jpg");
        atualizarPrato();
        const base = { bar: Math.round(taps * 0.6), enj: Math.round(taps * 0.35), en: 6 };
        if (taps > alvo) {
          S.cont.desafio++;
          confetti({ particleCount: 100, spread: 90, origin: { y: 0.7 } });
          const d = aplicar({ ...base, sat: 14, pts: 150 });
          resultado({ titulo: `🏆 Você venceu! ${taps} × ${alvo}`, deltas: d, sfx: "applause", fala: "Rapaz, tu é uma máquina! Respeito eterno." });
        } else {
          const d = aplicar({ ...base, sat: 6, pts: 50 });
          resultado({ titulo: `😅 Noleto venceu! ${taps} × ${alvo}`, deltas: d, sfx: "laugh", fala: "HAHAHA, pernambucano não perde em comida, visse!" });
        }
      });
    };
  }

  /* ================= CONVIDADOS (Israel, Jampa) ================= */
  let convTimer = null;
  function mostrarConvidado(id) {
    const cv = CONVIDADOS[id];
    if (S.conv.falando !== id) {
      S.conv.falando = id;
      $("conv-foto").src = cv.foto;
      $("conv-foto").alt = cv.nome;
      $("conv-nome").textContent = cv.apelido;
      $("convidado").style.setProperty("--cor-conv", cv.cor);
    }
    $("convidado").classList.remove("escondido");
    $("cena").classList.add("com-israel");
  }
  function convFala(id, texto, aparecer = false) {
    mostrarConvidado(id);
    const balao = $("conv-balao");
    balao.textContent = texto;
    balao.classList.add("on");
    clearTimeout(convTimer);
    convTimer = setTimeout(() => {
      balao.classList.remove("on");
      if (!S || S.conv.turnos <= 0) esconderConvidado();
    }, Math.max(aparecer ? 4200 : 3600, texto.length * 55));
  }
  function atualizarConvidado() {
    const t = S.conv.turnos;
    $("conv-turnos").textContent = t > 0 ? `🪑${t}` : "";
    if (t > 0) mostrarConvidado(S.conv.atual);
  }
  function esconderConvidado() {
    clearTimeout(convTimer);
    $("convidado").classList.add("escondido");
    $("conv-balao").classList.remove("on");
    $("cena").classList.remove("com-israel");
  }
  function convidadoVaiEmbora() {
    const cv = CONVIDADOS[S.conv.atual];
    convFala(cv.id, cv.saida);
    toast(`👋 ${cv.apelido} foi embora.`, "info", 1800);
    $("conv-turnos").textContent = "";
    S.conv.atual = null;
  }
  /* bônus de pontos do convidado sentado (Jampa: vai tudo pro vlog) */
  function multConvidado() {
    const cv = S.conv.turnos > 0 && CONVIDADOS[S.conv.atual];
    return cv && cv.ptsBonus ? cv.ptsBonus : 1;
  }
  /* chamado em cada resultado: comentário (se alguém está na mesa) ou cameo surpresa */
  function convidadoNoResultado() {
    if (!S || S.fim) return null;
    if (S.conv.turnos > 0) {
      if (Math.random() < 0.35) convFala(S.conv.atual, rnd(CONVIDADOS[S.conv.atual].falasNaMesa));
      return null;
    }
    if (S.turno < 3 || S.turno - S.conv.ultimoTurno < 4 || Math.random() > 0.1) return null;
    S.conv.ultimoTurno = S.turno;
    const cv = rnd(Object.values(CONVIDADOS));
    const c = rnd(cv.cameos);
    convFala(cv.id, rnd(cv.cameoOi), true);
    return { texto: c.t, deltas: aplicar(c.e, "eventos") };
  }
  function eventoConvidado() {
    S.conv.ultimoTurno = S.turno;
    // com alguém sentado, só esse convidado puxa eventos; senão, sorteia
    const cv = S.conv.turnos > 0 ? CONVIDADOS[S.conv.atual] : rnd(Object.values(CONVIDADOS));
    let ev = null;
    if (S.conv.turnos <= 0 && !S.eventosUsados.has(cv.chegada.id) && Math.random() < 0.6) ev = cv.chegada;
    if (!ev) {
      const livres = cv.eventos.filter(e => !S.eventosUsados.has(e.id) && (!e.precisaPrato || S.prato.length));
      if (!livres.length) return S.ficha === "verde" ? turnoGarcom() : turnoPausa();
      ev = rnd(livres);
    }
    ev.convidado = cv.id;
    eventoGenerico(ev);
  }

  /* ================= FIM DE JOGO ================= */
  function encerrar(tipo) {
    if (S.fim) return;
    pararTimer();
    S.fim = true;
    esconderConvidado();
    S.fimTipo = tipo;
    S.travado = true;
    atualizarHUD();
    const vitoria = tipo === "fechou" || tipo === "conta";
    const fin = FINAIS[tipo];
    painel(`<div class="resultado"><p class="painel-titulo" style="justify-content:center">${fin.titulo}</p></div>`);
    let linhas = fin.texto;
    if (!linhas) linhas = S.sat >= 70 ? fin.alto : S.sat >= 40 ? fin.medio : fin.baixo;

    // pontuação final
    const bonus = [];
    if (vitoria) bonus.push(["Satisfação final do Noleto", S.sat * 10]);
    else bonus.push(["Satisfação final (metade)", S.sat * 5]);
    if (tipo === "fechou") bonus.push(["Aguentou até o fechamento", 500]);
    if (tipo === "conta") bonus.push(["Saída elegante", Math.round(250 * S.turno / CONFIG.TURNOS)]);
    const conquistas = CONQUISTAS.filter(c => c.teste(S));
    const totalBase = S.pts;
    const totalBonus = bonus.reduce((s, b) => s + b[1], 0) + conquistas.reduce((s, c) => s + c.pts, 0);
    const total = Math.round(totalBase + totalBonus);

    const humorFinal = tipo === "noleto" ? "bravo" : vitoria ? humorDe(S.sat) : "neutro";
    const slides = linhas.map((t, i) => ({ texto: t, foto: i === linhas.length - 1 ? humorFinal : null, emoji: fin.titulo.split(" ")[0] }));
    SFX.tocar(fin.sfx);
    setTimeout(() => {
      mostrarHistoria(slides, () => telaFinal({ fin, total, bonus, conquistas, humorFinal, vitoria }));
    }, 900);
  }

  function telaFinal({ fin, total, bonus, conquistas, humorFinal, vitoria }) {
    mostrarTela("tela-fim");
    SFX.musica("samba");
    $("fim-titulo").textContent = fin.titulo;
    porFoto($("fim-foto"), humorFinal);
    let titulo = TITULOS[0];
    for (const t of TITULOS) if (total >= t[0]) titulo = t;
    $("fim-rank").innerHTML = `<span class="grande">${total.toLocaleString("pt-BR")}</span>${titulo[2]} ${esc(titulo[1])}`;
    const linhas = [
      ["⏰ Saída", `${hora(S.turno)}`],
      ["💬 Conversa", Math.round(S.det.assuntos)],
      ["🥩 Comida", Math.round(S.det.comida)],
      ["🎲 Eventos", Math.round(S.det.eventos)],
      ["🕒 Tempo de mesa", Math.round(S.det.sobrev)],
      ...bonus.map(b => [`🎁 ${b[0]}`, b[1]]),
      ...(conquistas.length ? [["🏅 Conquistas", conquistas.reduce((s, c) => s + c.pts, 0)]] : []),
      ["TOTAL", total.toLocaleString("pt-BR")],
    ];
    $("placar").innerHTML = linhas.map(([a, b]) => `<div><span>${a}</span><span>${typeof b === "number" ? b.toLocaleString("pt-BR") : b}</span></div>`).join("");
    $("fim-conquistas").innerHTML = conquistas.map((c, i) =>
      `<div class="conquista" style="animation-delay:${i * 0.12}s">🏅 <span><b>${esc(c.nome)}</b><br><small>${esc(c.desc)}</small></span><span class="pts">+${c.pts}</span></div>`).join("");
    const pos = salvarRecorde({ nome: S.nome, pts: total, titulo: titulo[1] });
    renderRecordes($("fim-recordes"), pos);
    if (vitoria && S.sat >= 40) {
      SFX.tocar("applause");
      const dur = Date.now() + 1500;
      (function chuva() {
        confetti({ particleCount: 6, angle: 60, spread: 55, origin: { x: 0 } });
        confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 } });
        if (Date.now() < dur) requestAnimationFrame(chuva);
      })();
    } else SFX.tocar("cash");
  }

  /* ---------------- recordes ---------------- */
  function lerRecordes() { try { return JSON.parse(localStorage.getItem("nrs_recordes")) || []; } catch { return []; } }
  function salvarRecorde(r) {
    r.id = Date.now();
    const lista = lerRecordes();
    lista.push(r);
    lista.sort((a, b) => b.pts - a.pts);
    const top = lista.slice(0, 5);
    localStorage.setItem("nrs_recordes", JSON.stringify(top));
    return top.findIndex(x => x.id === r.id);
  }
  function renderRecordes(el, destaque = -1) {
    const lista = lerRecordes();
    if (!lista.length) { el.innerHTML = ""; return; }
    el.innerHTML = `<h4>🏆 Recordes</h4><ol>${lista.map((r, i) =>
      `<li style="${i === destaque ? "color:var(--amarelo);font-weight:900" : ""}">${esc(r.nome)} — ${r.pts.toLocaleString("pt-BR")} <small>(${esc(r.titulo)})</small>${i === destaque ? " ⬅ novo!" : ""}</li>`).join("")}</ol>`;
  }

  /* ---------------- história (abertura/encerramento) ---------------- */
  function mostrarHistoria(slides, aoFim) {
    mostrarTela("tela-historia");
    let i = 0, digit = null, completo = false;
    const txt = $("historia-texto"), emo = $("historia-emoji"), pts = $("historia-pontos");
    const render = () => {
      const s = slides[i];
      SFX.tocar("whoosh");
      if (s.foto) { emo.innerHTML = `<img class="foto" alt="Noleto">`; porFoto(emo.querySelector("img"), s.foto); }
      else emo.textContent = s.emoji || "✨";
      pts.innerHTML = slides.map((_, j) => `<i class="${j <= i ? "on" : ""}"></i>`).join("");
      const alvo = s.texto.replace(/\{nome\}/g, S ? S.nome : "amigo");
      let k = 0; completo = false; txt.textContent = "";
      const g = grafemas(alvo);
      clearInterval(digit);
      digit = setInterval(() => {
        k += 1; txt.textContent = g.slice(0, k).join("");
        if (k >= g.length) { clearInterval(digit); completo = true; }
      }, 28);
      txt.dataset.alvo = alvo;
    };
    const avancar = () => {
      if (!completo) { clearInterval(digit); txt.textContent = txt.dataset.alvo; completo = true; return; }
      i++;
      if (i >= slides.length) { clearInterval(digit); return aoFim(); }
      render();
    };
    document.querySelector(".historia-caixa").onclick = avancar;
    $("btn-historia-prox").onclick = avancar;
    $("btn-historia-pular").onclick = () => { clearInterval(digit); aoFim(); };
    render();
  }

  /* ---------------- início ---------------- */
  function iniciar(comHistoria) {
    SFX.carregar();
    SFX.musica("samba");
    const nome = ($("input-nome").value.trim() || "Amigo").slice(0, 16);
    localStorage.setItem("nrs_nome", nome);
    S = novoEstado(nome);
    const slides = [
      ...(comHistoria ? HISTORIA_ABERTURA : []),
      { foto: "feliz", texto: VIBES[S.vibe] },
      { emoji: "🟢", texto: "Dica: a fichinha na mesa controla os garçons. Verde, eles passam. Vermelha, você descansa e digere... mas o Noleto fica com fome." },
    ];
    mostrarHistoria(slides, comecarPartida);
  }

  function comecarPartida() {
    mostrarTela("tela-jogo");
    S.humor = null;
    S.prato = [];
    esconderConvidado();
    SFX.musica("bossa");
    atualizarPrato();
    atualizarHUD();
    falar(`E aí, {nome}! Finalmente, né? Rapaz, que massa te ver pessoalmente!`);
    painel(`<div class="resultado"><p class="painel-titulo">🍽️ Vocês se sentam à mesa</p><p class="painel-texto">São 19:00. O cheiro de churrasco toma conta do salão.</p><button class="btn continuar" id="btn-comecar">Bora! ▶</button></div>`);
    $("btn-comecar").onclick = ev => { ev.currentTarget.disabled = true; SFX.tocar("clink"); proximoTurno(); };
  }

  /* ---------------- botões globais ---------------- */
  function confirmar(texto, aoSim) {
    $("modal-texto").textContent = texto;
    $("modal").classList.remove("escondido");
    $("modal-sim").onclick = () => { $("modal").classList.add("escondido"); aoSim(); };
    $("modal-nao").onclick = () => $("modal").classList.add("escondido");
  }

  function telaTitulo() {
    mostrarTela("tela-titulo");
    if (S) SFX.musica("samba");
    porFoto($("foto-titulo"), "feliz");
    $("input-nome").value = localStorage.getItem("nrs_nome") || "";
    renderRecordes($("recordes-titulo"));
  }

  function ligarBotoes() {
    $("btn-jogar").onclick = () => iniciar(true);
    $("btn-pular-intro").onclick = () => iniciar(false);
    $("btn-denovo").onclick = () => iniciar(false);
    $("btn-menu").onclick = telaTitulo;
    const mudo = $("btn-mudo");
    mudo.textContent = SFX.mudo ? "🔇" : "🔊";
    mudo.onclick = () => { mudo.textContent = SFX.alternarMudo() ? "🔇" : "🔊"; };
    document.querySelectorAll(".btn-musica").forEach(b => {
      b.classList.toggle("off", SFX.musicaMuda);
      b.onclick = () => { const off = SFX.alternarMusica(); document.querySelectorAll(".btn-musica").forEach(x => x.classList.toggle("off", off)); };
    });
    // navegadores só liberam áudio após um gesto: começa a música do menu no primeiro toque
    document.addEventListener("pointerdown", () => { if (!S) SFX.musica("samba"); }, { once: true });
    $("btn-ficha").onclick = () => {
      if (!S || S.travado || S.fim) return;
      S.ficha = S.ficha === "verde" ? "vermelha" : "verde";
      SFX.tocar("clink");
      atualizarHUD();
      toast(S.ficha === "verde" ? "🟢 Ficha verde: os garçons vão passar." : "🔴 Ficha vermelha: pausa pra digestão.", "info", 1600);
    };
    $("btn-conta").onclick = () => {
      if (!S || S.travado || S.fim) return;
      confirmar("Pedir a conta agora? A noite termina aqui, e você leva um bônus de saída elegante.", () => encerrar("conta"));
    };
    $("input-nome").addEventListener("keydown", e => { if (e.key === "Enter") iniciar(true); });
  }

  ligarBotoes();
  telaTitulo();
})();
