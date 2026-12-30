const cfg = window.LETRAVOX_CONFIG || {};
const form = document.getElementById("searchForm");
const queryInput = document.getElementById("query");
const statusEl = document.getElementById("searchStatus");
const videoFrame = document.getElementById("videoFrame");
const videoTitle = document.getElementById("videoTitle");
const videoChannel = document.getElementById("videoChannel");
const openYoutube = document.getElementById("openYoutube");
const lyricsSearch = document.getElementById("lyricsSearch");
const lyricsContent = document.getElementById("lyricsContent");

function safeText(value) {
  return String(value || "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
}
function searchUrl(q) {
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
}
function showMessage(message) {
  statusEl.textContent = message;
}
function showVideo(item, q) {
  const id = item.id.videoId;
  const title = item.snippet?.title || q;
  const channel = item.snippet?.channelTitle || "YouTube";
  videoFrame.innerHTML = `<iframe title="${safeText(title)}" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  videoTitle.textContent = title;
  videoChannel.textContent = channel + " · O vídeo começa sem som; toque no controle de volume para ativar.";
  openYoutube.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(id);
}
async function searchYoutube(q) {
  const key = String(cfg.YOUTUBE_API_KEY || "").trim();
  openYoutube.href = searchUrl(q);
  lyricsSearch.href = "https://www.google.com/search?q=" + encodeURIComponent(q + " letra");
  videoTitle.textContent = q;
  if (!key || key === "COLE_SUA_CHAVE_AQUI") {
    videoFrame.innerHTML = `<div class="video-placeholder"><div class="play-symbol">▶</div><h3>Configure a pesquisa do YouTube</h3><p>Adicione sua chave da YouTube Data API no arquivo config.js.</p></div>`;
    showMessage("A pesquisa está pronta, mas falta configurar a chave gratuita da YouTube Data API v3.");
    return;
  }
  showMessage("Procurando o vídeo no YouTube…");
  videoFrame.innerHTML = `<div class="video-placeholder"><div class="play-symbol">♫</div><h3>Procurando sua música…</h3><p>Aguarde um instante.</p></div>`;
  try {
    const endpoint = "https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=8&safeSearch=none&q=" + encodeURIComponent(q) + "&key=" + encodeURIComponent(key);
    const response = await fetch(endpoint);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || "Não foi possível pesquisar no YouTube.");
    const item = (data.items || []).find(x => x.id?.videoId);
    if (!item) throw new Error("Nenhum vídeo encontrado. Tente outro nome.");
    showVideo(item, q);
    showMessage("Vídeo encontrado. Boa música! 🎵");
  } catch (err) {
    videoFrame.innerHTML = `<div class="video-placeholder"><div class="play-symbol">!</div><h3>Não foi possível carregar o vídeo</h3><p>${safeText(err.message || "Tente novamente.")}</p></div>`;
    showMessage("Confira a chave da API e tente novamente.");
  }
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const q = queryInput.value.trim();
  if (!q) {
    showMessage("Digite o nome de uma música ou cantor.");
    queryInput.focus();
    return;
  }
  searchYoutube(q);
});
// A música usada como exemplo fica preenchida ao abrir o site.
// A pesquisa automática só é feita depois de configurar a chave no config.js.
if (queryInput.value.trim()) searchYoutube(queryInput.value.trim());
