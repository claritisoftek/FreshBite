import {
  mkdirSync,
  rmSync,
  cpSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
const out = "dist/pages";
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const folder of ["js", "css", "assets", "manifest.webmanifest"])
  cpSync("public/" + folder, out + "/" + folder, {
    recursive: true,
    filter: (p) => !p.match(/manager\.(css|js)$/),
  });
const src = readFileSync("public/index.html", "utf8");
writeFileSync(out + "/index.html", src.replace(" data-live", "").replace(
  "</head>",
  '<link rel="license" href="LICENSE.txt">\n  <link rel="author" href="https://github.com/claritisoftek/FreshBite">\n</head>'
));
cpSync("LICENSE", out + "/LICENSE.txt");
mkdirSync(out + "/admin", { recursive: true });
cpSync("docs/manager.jpg", out + "/admin/manager.jpg");
writeFileSync(out + "/admin/index.html", `<!doctype html>
<html lang="en-PK">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Recipe manager preview | FreshBite</title>
  <link rel="icon" href="../assets/logo.svg">
  <link rel="stylesheet" href="../css/site.css">
  <link rel="stylesheet" href="../css/bite.css">
  <style>
    main{width:min(92%,1140px);margin:36px auto 64px}
    a{color:var(--green);font-weight:700;text-underline-offset:4px}
    h1{font-family:var(--heading);margin:28px 0 12px}
    p{max-width:68ch;line-height:1.6;margin-bottom:22px;color:var(--muted)}
    img{width:100%;border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 24px #142e1910}
    footer{display:flex;flex-wrap:wrap;gap:18px;margin-top:24px}
  </style>
</head>
<body>
  <main>
    <a href="../">← Back to FreshBite</a>
    <h1>Recipe manager preview</h1>
    <p>This screenshot shows how editors manage recipes, photos, per-serving costs and nutrition. The live editor on Hatchable is reserved for authorized users.</p>
    <a href="./manager.jpg" aria-label="Open full-size screenshot"><img src="./manager.jpg" alt="FreshBite recipe editor displaying the ingredients, price and nutrition controls for grilled chicken salad"></a>
    <footer><a href="../#local">Browse Pakistani recipes</a><a href="https://github.com/claritisoftek/FreshBite">View source on GitHub</a></footer>
  </main>
</body>
</html>
`);
writeFileSync(out + "/.nojekyll", "");
console.log("Static demo ready in " + out);
