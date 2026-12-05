// Muestra la versión, el tamaño y la fecha del último release, y el tamaño del paquete de
// sonidos de prueba. Si GitHub no responde, la página sigue funcionando con los textos y
// enlaces por defecto (releases/latest/download/…), que ya apuntan siempre a lo último.
const REPO = "JansenDev/meme-sound-web";

const tamano = (bytes) =>
  bytes >= 1048576
    ? `${(bytes / 1048576).toLocaleString("es", { maximumFractionDigits: 1 })} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } })
  .then((r) => (r.ok ? r.json() : null))
  .then((release) => {
    if (!release) return;
    const assets = release.assets || [];
    const apk = assets.find((a) => a.name.toLowerCase().endsWith(".apk"));
    const sonidos = assets.find((a) => a.name.toLowerCase().endsWith(".zip"));
    const version = String(release.tag_name || "").replace(/^v/i, "");
    const fecha = new Date(release.published_at).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });

    const partes = [`Versión ${version}`];
    if (apk) partes.push(tamano(apk.size));
    partes.push(`publicada el ${fecha}`);
    document.querySelectorAll("[data-version]").forEach((el) => { el.textContent = partes.join(" · "); });
    if (apk) document.querySelectorAll("[data-descarga]").forEach((a) => { a.href = apk.browser_download_url; });

    if (sonidos) {
      // La etiqueta la pone el pipeline: «Paquete de sonidos de prueba (8 sonidos)».
      const cuantos = (sonidos.label || "").match(/\((\d+) sonidos?\)/);
      const texto = [cuantos ? `${cuantos[1]} sonidos` : "Copia de Meme Sound", tamano(sonidos.size), `versión ${version}`];
      document.querySelectorAll("[data-paquete]").forEach((el) => { el.textContent = texto.join(" · "); });
      document.querySelectorAll("[data-descarga-sonidos]").forEach((a) => { a.href = sonidos.browser_download_url; });
    }
  })
  .catch(() => {});
