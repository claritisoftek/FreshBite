export const access="admin"
export const methods=["GET"]
export default async function(req,res){
 res.setHeader("Cache-Control","private, no-store")
 res.setHeader("Content-Type","text/html; charset=utf-8")
 res.send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>FreshBite · Recipe manager</title><link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="css/site.css"><link rel="stylesheet" href="css/bite.css"><link rel="stylesheet" href="css/manager.css">
 </head><body class="manage">
 <header><a href="./" class="editor-brand"><img src="assets/logo.svg" alt="">Fresh<span>Bite</span></a>
 <nav><button data-view="recipes" aria-pressed="true">Recipes</button><button data-view="settings">Discover page</button></nav>
 <div><a href="./downloads">Downloads</a><a href="./" target="_blank" rel="noopener">View app ↗</a><button class="btn" id="publish" disabled>Save changes</button></div></header>
 <div class="status" role="status">Loading your recipes…</div>
 <div id="editor"></div>
 <script type="module" src="js/manager.js"></script></body></html>`)
}
