(() => {
  "use strict";
  const config = {
    args: [],
    canvasResizePolicy: 2,
    emscriptenPoolSize: 8,
    ensureCrossOriginIsolationHeaders: false,
    executable: "index",
    experimentalVK: false,
    fileSizes: { "index.pck": 130630660, "index.wasm": 39514754 },
    focusCanvas: true,
    gdextensionLibs: [],
    godotPoolSize: 4
  };
  const canvas = document.getElementById("canvas");
  const overlay = document.getElementById("status");
  const progress = document.getElementById("status-progress");
  const notice = document.getElementById("status-notice");
  const title = document.getElementById("loading-title");
  const loadLabel = document.getElementById("load-label");
  const runtimeState = document.getElementById("runtime-state");
  const runtimeDot = document.getElementById("runtime-dot");
  const gameCard = document.getElementById("game-card");
  const fullscreenButton = document.getElementById("fullscreen-button");
  const engine = new Engine(config);
  let initializing = true;
  let statusMode = "";

  function updateRuntime(text, state) {
    runtimeState.textContent = text;
    runtimeDot.classList.toggle("ready", state === "ready");
    runtimeDot.classList.toggle("error", state === "error");
  }
  function setStatusMode(mode) {
    if (statusMode === mode || !initializing) return;
    if (mode === "hidden") {
      overlay.remove();
      initializing = false;
      loadLabel.textContent = "Juego listo";
      updateRuntime("JUEGO LISTO", "ready");
      canvas.focus({ preventScroll: true });
      return;
    }
    overlay.style.visibility = "visible";
    progress.style.display = mode === "progress" ? "block" : "none";
    notice.style.display = mode === "notice" ? "block" : "none";
    title.textContent = mode === "notice" ? "No se pudo iniciar la demo" : "Iniciando el juego";
    updateRuntime(mode === "notice" ? "ERROR DE CARGA" : "CARGANDO", mode === "notice" ? "error" : "");
    statusMode = mode;
  }
  function showFailure(error) {
    console.error(error);
    const message = error instanceof Error ? error.message : String(error || "Error desconocido.");
    notice.textContent = "No fue posible iniciar la exportación de Godot. " + message + "\n\nActualiza la página e inténtalo otra vez. Si el problema continúa, revisa que index.wasm e index.pck estén publicados junto a index.html.";
    setStatusMode("notice");
    initializing = false;
  }
  function syncFullscreenButton() {
    const isFullscreen = document.fullscreenElement === gameCard;
    fullscreenButton.setAttribute("aria-label", isFullscreen ? "Salir de pantalla completa" : "Abrir en pantalla completa");
    fullscreenButton.title = isFullscreen ? "Salir de pantalla completa" : "Abrir en pantalla completa";
    const label = fullscreenButton.querySelector(".button-label");
    if (label) label.textContent = isFullscreen ? "Salir de pantalla completa" : "Pantalla completa";
  }
  fullscreenButton.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement === gameCard) {
        await document.exitFullscreen();
      } else if (gameCard.requestFullscreen) {
        await gameCard.requestFullscreen();
        canvas.focus({ preventScroll: true });
      } else {
        loadLabel.textContent = "Este navegador no ofrece pantalla completa";
      }
    } catch (error) {
      console.warn("No se pudo activar pantalla completa:", error);
      loadLabel.textContent = "Pantalla completa no disponible en este navegador";
    }
  });
  document.addEventListener("fullscreenchange", syncFullscreenButton);
  gameCard.addEventListener("pointerdown", () => canvas.focus({ preventScroll: true }), { passive: true });
  canvas.addEventListener("keydown", (event) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(event.key)) event.preventDefault();
  });

  const missing = Engine.getMissingFeatures({ threads: false });
  if (missing.length > 0) {
    showFailure("Este navegador no incluye las funciones necesarias:\n" + missing.join("\n"));
    return;
  }
  setStatusMode("progress");
  loadLabel.textContent = "Descargando recursos del juego…";
  engine.startGame({
    onProgress(current, total) {
      if (current > 0 && total > 0) {
        progress.value = current;
        progress.max = total;
        const percent = Math.floor((current / total) * 100);
        loadLabel.textContent = "Cargando recursos · " + percent + "%";
        title.textContent = "Cargando el juego";
      } else {
        progress.removeAttribute("value");
        progress.removeAttribute("max");
        loadLabel.textContent = "Preparando recursos del juego…";
      }
    }
  }).then(() => setStatusMode("hidden"), showFailure);
})();
