/* Global styles, injected into <head> by main.js */
const CSS = `
:root{
  --side:#f1f4f9; --ink:#1b1b1f; --muted:#6b7280; --accent:#3b6fd4;
  --serif:'Playfair Display',Georgia,serif; --sans:'Quicksand',system-ui,sans-serif;
  --lw:260px; --rw:250px;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:20px}
body{margin:0;font-family:var(--sans);color:var(--ink);background:#fff;line-height:1.65}
a{color:var(--accent);text-decoration:none}

.sidebar{position:fixed;inset:0 auto 0 0;width:var(--lw);background:var(--side);
  display:flex;flex-direction:column;align-items:center;padding:40px 20px;text-align:center;overflow-y:auto;z-index:20}
.avatar{width:130px;height:130px;border-radius:50%;object-fit:cover;box-shadow:0 2px 10px rgba(0,0,0,.12)}
.name{font-family:var(--serif);font-size:1.4rem;margin:18px 0 6px}
.subtitle{font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:0 0 28px}
.subtitle span{color:var(--accent)}
#nav{display:flex;flex-direction:column;gap:12px}
#nav a{color:var(--ink);font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;padding-bottom:3px;border-bottom:1px solid transparent}
#nav a:hover,#nav a.active{border-color:var(--accent);color:var(--accent)}
.social{margin-top:auto;padding-top:30px;display:flex;gap:14px;font-size:.78rem}

.main{margin:0 var(--rw) 0 var(--lw);padding:0 56px 80px}
section{padding:70px 0 20px}
h3{font-family:var(--serif);font-size:1.9rem;margin:0 0 24px}
.hero{display:flex;align-items:center;gap:40px;min-height:100vh;padding:0}
.hero-text{flex:1}
.hero h2{font-family:var(--serif);font-size:3.2rem;line-height:1.15;margin:0 0 18px}
.hero p{color:#444;max-width:30rem}
.hero-img{flex:1;align-self:stretch;min-height:320px;margin:40px 0;border-radius:4px;
  background:repeating-linear-gradient(45deg,#d6dff0 0 10px,#e6ecf7 10px 20px),#dde5f3;overflow:hidden}
.hero-img img{width:100%;height:100%;object-fit:cover;display:block}
.btn{display:inline-block;border:1px solid var(--ink);color:var(--ink);padding:9px 20px;font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;margin-top:12px}
.btn:hover{background:var(--ink);color:#fff}

.pubs{display:grid;grid-template-columns:repeat(2,1fr);gap:22px}
.pub{border:1px solid #e5e7eb;border-radius:6px;overflow:hidden;background:#fff;transition:box-shadow .2s}
.pub:hover{box-shadow:0 6px 18px rgba(0,0,0,.08)}
.pub .thumb{display:block;aspect-ratio:16/9;background:repeating-linear-gradient(45deg,#e3e9f5 0 8px,#edf1f9 8px 16px)}
.pub .thumb img{width:100%;height:100%;object-fit:cover;display:block}
.pub .body{padding:14px 16px 16px}
.pub h5{margin:0 0 4px;font-size:1rem;line-height:1.35}
.pub .authors{font-size:.8rem;color:var(--muted);margin:0 0 8px}
.pub .meta{font-size:.8rem;display:flex;flex-wrap:wrap;gap:6px 14px}
.pub .tag{background:var(--side);padding:1px 8px;border-radius:10px}

.grid{columns:2;column-gap:20px}
.card{break-inside:avoid;margin:0 0 20px}
.card .ph{background:repeating-linear-gradient(45deg,#e3e9f5 0 8px,#edf1f9 8px 16px);border-radius:4px;overflow:hidden}
.card img{width:100%;display:block}
.card p{font-size:.85rem;color:var(--muted);margin:6px 0 0}

.news{position:fixed;inset:0 0 0 auto;width:var(--rw);padding:40px 22px;border-left:1px solid #eceef2;background:#fff;overflow-y:auto;z-index:10;transition:background .3s}
.news h4{font-family:var(--serif);font-size:1.2rem;margin:0 0 16px}
.news ul{list-style:none;margin:0;padding:0}
.news li{margin-bottom:16px;font-size:.84rem;line-height:1.45}
.news time{display:block;font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.news.flash{background:#f6f9ff}

.menu-btn{display:none}

@media (max-width:1150px){
  .main{margin-right:0}
  .news{position:static;width:auto;margin-left:var(--lw);padding:30px 56px 60px;border:0;border-top:1px solid #eceef2}
}
@media (max-width:800px){
  .sidebar{transform:translateX(-100%);transition:transform .25s}
  .sidebar.open{transform:none}
  .menu-btn{display:block;position:fixed;top:12px;left:12px;z-index:30;background:#fff;border:1px solid #ddd;border-radius:4px;font-size:1.2rem;padding:4px 10px}
  .main{margin-left:0;padding:0 22px 60px}
  .news{margin-left:0;padding:30px 22px 60px}
  .hero{flex-direction:column;align-items:stretch;padding-top:60px;min-height:auto}
  .hero h2{font-size:2.3rem}
  .pubs{grid-template-columns:1fr}
  .grid{columns:1}
}
`;
