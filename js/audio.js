/* Efeitos sonoros (Howler.js). Arquivos em assets/sfx — ver CREDITS.md */
const SFX = (() => {
  const nomes = ["applause", "cash", "clink", "dialup", "laugh", "phone", "pour",
                 "shutter", "sizzle", "stomach", "success", "trombone", "whoosh"];
  const vol = { dialup: 0.35, phone: 0.5, sizzle: 0.45, applause: 0.6, stomach: 0.8, whoosh: 0.5, clink: 0.6 };
  const sons = {};
  let mudo = localStorage.getItem("nrs_mudo") === "1";
  let carregado = false;

  function carregar() {
    if (carregado || typeof Howl === "undefined") return;
    carregado = true;
    nomes.forEach(n => {
      sons[n] = new Howl({ src: [`assets/sfx/${n}.mp3`], volume: vol[n] ?? 0.7, preload: true });
    });
  }

  function tocar(nome) {
    if (!nome || mudo) return;
    carregar();
    const s = sons[nome];
    if (!s) return;
    s.stop();
    s.play();
  }

  function parar(nome) { if (sons[nome]) sons[nome].stop(); }

  function alternarMudo() {
    mudo = !mudo;
    localStorage.setItem("nrs_mudo", mudo ? "1" : "0");
    if (mudo) Object.values(sons).forEach(s => s.stop());
    return mudo;
  }

  /* ---------- música de fundo (ver CREDITS.md) ---------- */
  const FAIXAS = { samba: 0.32, bossa: 0.22 };   // samba: menu/final, bossa: partida
  const musicas = {};
  let musicaMuda = localStorage.getItem("nrs_musica_mudo") === "1";
  let faixaAtual = null;

  function musica(nome) {
    if (typeof Howl === "undefined") return;
    if (nome === faixaAtual && musicas[nome] && musicas[nome].playing()) return;
    const nomeAnt = faixaAtual, anterior = nomeAnt && nomeAnt !== nome && musicas[nomeAnt];
    faixaAtual = nome;
    if (anterior) { anterior.fade(anterior.volume(), 0, 800); setTimeout(() => { if (faixaAtual !== nomeAnt) anterior.pause(); }, 820); }
    if (!nome || musicaMuda) return;
    if (!musicas[nome]) musicas[nome] = new Howl({ src: [`assets/music/${nome}.mp3`], loop: true, html5: true, volume: 0 });
    const m = musicas[nome];
    if (!m.playing()) m.play();
    m.fade(m.volume(), FAIXAS[nome], 1200);
  }

  function alternarMusica() {
    musicaMuda = !musicaMuda;
    localStorage.setItem("nrs_musica_mudo", musicaMuda ? "1" : "0");
    if (musicaMuda) Object.values(musicas).forEach(m => m.pause());
    else if (faixaAtual) { const f = faixaAtual; faixaAtual = null; musica(f); }
    return musicaMuda;
  }

  return { carregar, tocar, parar, alternarMudo, musica, alternarMusica,
           get mudo() { return mudo; }, get musicaMuda() { return musicaMuda; } };
})();
