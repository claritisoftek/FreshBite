import { zipSync, unzipSync, strFromU8, strToU8 } from "fflate";
const $ = (s) => document.querySelector(s);
function say(text) {
  $("#notice").textContent = text;
}
async function get(path) {
  const r = await fetch("./" + path, { cache: "no-store" });
  if (!r.ok) throw Error("Missing resource");
  return new Uint8Array(await r.arrayBuffer());
}
function save(name, data, mime = "application/zip") {
  const anchor = document.createElement("a");
  anchor.href = URL.createObjectURL(new Blob([data], { type: mime }));
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href), 30000);
  say("Prepared " + name);
}
function bundle(name, files) {
  save(name, zipSync(files, { level: 2 }));
}
function asUrl(bytes, type) {
  let code = "";
  for (let i = 0; i < bytes.length; i += 8192)
    code += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return "data:" + type + ";base64," + btoa(code);
}
async function prepare() {
  const { archive } = JSON.parse(strFromU8(await get("api/admin/export")));
  const extra = unzipSync(
    Uint8Array.from(atob(archive), (c) => c.charCodeAt(0)),
  );
  const repo = {},
    site = {},
    backup = {},
    mime = {
      svg: "image/svg+xml",
      webp: "image/webp",
      woff2: "font/woff2",
      png: "image/png",
      jpeg: "image/jpeg",
    };
  for (const [key, value] of Object.entries(extra)) {
    if (key.startsWith("site/")) site[key.slice(5)] = value;
    if (key.startsWith("repo/")) repo[key.slice(5)] = value;
  }
  await Promise.all(
    SHARED.map(async (key) => {
      const path = key.slice(7);
      repo[key] = site[path] = await get(path);
    }),
  );
  $("#source").disabled = false;
  $("#source").onclick = () => bundle("FreshBite-source.zip", repo);
  const { data } = JSON.parse(strFromU8(await get("api/catalog")));
  for (const recipe of data.recipes) {
    if (!recipe.custom) continue;
    const response = await fetch(recipe.custom);
    if (!response.ok) throw Error("Photo unavailable");
    const ext = response.headers
      .get("Content-Type")
      .split(";")[0]
      .split("/")[1];
    if (!mime[ext]) throw Error("Invalid photo type");
    recipe.custom = "assets/" + recipe.custom.split("/").pop() + "." + ext;
    site[recipe.custom] = backup[recipe.custom] = new Uint8Array(
      await response.arrayBuffer(),
    );
  }
  backup["catalog.json"] = strToU8(JSON.stringify(data, null, 2));
  const config =
    "window.freshCatalog=" +
    JSON.stringify(data).replaceAll("<", "\\u003c") +
    ";";
  const main = strFromU8(site["index.html"]);
  site["catalog.js"] = strToU8(config);
  site["index.html"] = strToU8(
    main.replace(
      '<script type="module"',
      '<script src="catalog.js"></script><script type="module"',
    ),
  );
  function standalone() {
    const files = {};
    for (const [path, bytes] of Object.entries(site)) {
      const type = mime[path.split(".").pop()];
      if (type) files[path] = asUrl(bytes, type);
    }
    const script = strFromU8(extra["offline.js"]).replace(
      /<\/script/gi,
      "<\\/script",
    );
    const license = Object.keys(site)
      .filter((k) => /\.txt$/.test(k))
      .map((k) => strFromU8(site[k]))
      .join("\n")
      .replaceAll("--", "—");
    return main
      .replace(/<link[^>]+rel="(manifest|preload|apple-touch-icon)"[^>]*>/g, "")
      .replace(
        /<link rel="stylesheet" href="([^"]+)">/g,
        (_, ref) =>
          "<style>" +
          strFromU8(site[ref]).replace(
            /url\(['"]?\.\.\/(assets\/[^)'"]+)['"]?\)/g,
            (_, path) => "url(" + files[path] + ")",
          ) +
          "</style>",
      )
      .replaceAll("assets/logo.svg", () => files["assets/logo.svg"])
      .replace('<script type="module" src="js/boot.js"></script>', "")
      .replace(
        "</body>",
        () =>
          "<script>window.freshFiles=" +
          JSON.stringify(files) +
          ";" +
          config +
          script +
          "</script><!--\n" +
          license +
          "\n--></body>",
      );
  }
  $("#offline").onclick = () =>
    save("FreshBite.html", standalone(), "text/html");
  $("#static").onclick = () => bundle("FreshBite-pages.zip", site);
  $("#backup").onclick = () => bundle("FreshBite-recipes.zip", backup);
  document.querySelectorAll("button").forEach((btn) => (btn.disabled = false));
  say("Your downloads are ready.");
}
prepare().catch(() =>
  say("A file could not be loaded. Please refresh this page and try again."),
);
