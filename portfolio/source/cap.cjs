const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+"/playwright");
const http=require("http"),fs=require("fs"),path=require("path");const R='/home/claude/g';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split("?")[0]);if(u.endsWith('support.js'))u='/demo/dc-runtime.js';fs.readFile(path.join(R,u),(e,d)=>{if(e){r.writeHead(404);return r.end()}const sv=u.startsWith('/_blob/')?(d[0]===0x3c?'image/svg+xml':'image/png'):null;r.writeHead(200,{"content-type":sv||{".html":"text/html; charset=utf-8",".js":"text/javascript",".json":"application/json"}[path.extname(u)]||'application/octet-stream'});r.end(d)})});
const only=process.argv[2];
(async()=>{await new Promise(r=>srv.listen(8150,r));const b=await chromium.launch();fs.mkdirSync(R+'/out',{recursive:true});
for(const d of ['demo','dirs3','orbit','lang2','rageh','stage','frame','src']){if(only&&!only.split(',').includes(d))continue;const c=JSON.parse(fs.readFileSync(`${R}/${d}/canvas.json`));
for(const [f,o] of Object.entries(c.boards)){const p=await b.newPage({viewport:{width:o.w,height:o.h},deviceScaleFactor:o.w<500?3:o.title==="hero"?4:2});const er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https:/,r=>r.abort());await p.goto(`http://localhost:8150/${d}/${f}`);await p.waitForTimeout(2600);const n=`${d}__${f.replace('.dc.html','').replace('/','-')}`;await p.screenshot({path:`${R}/out/${n}.png`});console.log(n,o.w,o.h,o.title,er.slice(0,1).join());await p.close()}}
await b.close();srv.close()})()
