export const access="admin"
export const methods=["GET"]
export default async function(req,res){
 res.setHeader("Content-Type","text/html; charset=utf-8")
 res.setHeader("Cache-Control","private, no-store")
 res.send(`<!doctype html><html lang="en"><head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Downloads · FreshBite</title><link rel="icon" href="assets/logo.svg">
 <link rel="stylesheet" href="css/site.css"><link rel="stylesheet" href="css/bite.css">
 <style>main{max-width:780px;margin:5vh auto;padding:22px}a{text-decoration:none;color:var(--green);font-weight:bold}header,article{display:flex;align-items:center;justify-content:space-between;gap:24px}article{border-top:1px solid var(--line);padding:26px 0}h1{font-family:var(--heading);margin:38px 0 18px}h3{margin-bottom:6px}p{color:var(--muted)}button{min-width:185px}#notice{min-height:54px;padding:16px 0;font-weight:bold;color:var(--green)}@media(max-width:540px){article{display:block}button{margin-top:16px;width:100%}}</style>
 </head><body><main><header><a href="./">← FreshBite</a><a href="./admin">Recipe manager</a></header>
 <h1>Take FreshBite with you</h1><p>Refresh this page after saving recipes. Your personal profile, shopping list and meal logs stay on this device.</p>
 <p id="notice" role="status">Gathering recipes and photos…</p>
 <article><div><h3>Offline demo</h3><p>Open one HTML file in a browser with your current recipes and photos. Sharing a list on WhatsApp needs internet access.</p></div><button disabled id="offline" class="btn">Download HTML</button></article>
 <article><div><h3>GitHub Pages</h3><p>A static copy of your current collection. Unzip it for hosting. Changes made in the recipe manager require a fresh export.</p></div><button disabled id="static" class="btn outline">Download Pages ZIP</button></article>
 <article><div><h3>Source project</h3><p>Contains the original 22 recipes, editable source, database setup, tests and build instructions. Keep a separate backup of later edits.</p></div><button disabled id="source" class="btn outline">Download source</button></article>
 <article><div><h3>Catalog backup</h3><p>Save the current recipes, page settings and custom photos for development.</p></div><button disabled id="backup" class="btn outline">Backup ZIP</button></article>
 </main><script type="module" src="./release/downloads.js"></script></body></html>`)
}
