// 离线匹配的检查：逻辑和 index.html 里的 offRank 一样，改了词表或权重后跑 node tools/offline-match-check.js
// Offline-matching check. Same logic as offRank in index.html; run after changing the synonym list or weights.
const items=require("../examples/seed.json");
const SYN=[["加载","载入","loading","等待","进度","progress","spinner","转圈","骨架"],["ai","agent","智能体","模型","claude","llm","copilot"],["空状态","empty","无数据","没有数据","无结果"],["报错","错误","error","失败","异常"],["通知","提醒","alert","toast","notification"],["轮播","carousel","封面流","coverflow","画廊","gallery"],["作品集","portfolio","个人网站","case study"],["首页","落地页","官网","landing","hero","主页"],["动效","动画","motion","animation","过渡","transition","缓动","easing"],["配色","颜色","色彩","color","colour","palette","主色","强调色"],["布局","栅格","网格","grid","layout","响应式"],["导航","导航栏","顶栏","navbar","标签栏","菜单"],["登录","注册","login","表单","form","输入框"],["上传","upload","拖拽"],["按钮","button","点击","按压"],["卡片","card","仪表盘","dashboard","图表","chart","可视化"],["视频","video","产品片","宣传片","短片"],["3d","三维","webgl","three"],["插画","illustration","手绘","角色"],["字体","排版","typography","font"],["间距","spacing","留白","padding"],["地图","map","定位"],["游戏化","好玩","游戏","playful","趣味"],["实物","拟物","复古","物理","physical","retro","硬件"],["简历","resume","求职","面试","interview"],["ai味","ai 味","slop","模板感"],["提示词","prompt"],["审批","确认","approve","approval"],["心率","健康","手表","watch","穿戴"]];
const STOP=/[的了一我你在是和给做怎么个这那有用]/,ESTOP=new Set("a an the and or for to of in on at with my your our how what make build design app page".split(" "));
const grams=s=>{s=String(s||"").toLowerCase();const out=s.match(/[a-z0-9]+/g)||[];for(const w of s.replace(/[^一-鿿]+/g," ").split(" "))for(let i=0;i<w.length-1;i++)out.push(w.slice(i,i+2));return out.filter(g=>!STOP.test(g)&&!ESTOP.has(g))};
function fields(i){return [[(i.p||[]).flatMap(p=>p.k||[]).concat(i.tags||[],i.tagsEn||[]).join(" "),2],[i.title+" "+(i.titleEn||""),1.5],[(i.p||[]).map(p=>p.z+" "+(p.e||"")).join(" "),1],[i.note+" "+(i.noteEn||""),.7]]}
function offRank(task,exclude=[]){
  const docs=items.map(i=>{const tf={};let len=0;for(const [t,w] of fields(i))for(const g of grams(t)){tf[g]=(tf[g]||0)+w;len+=w}return{i,tf,len}});
  const N=docs.length,df={};docs.forEach(d=>Object.keys(d.tf).forEach(g=>df[g]=(df[g]||0)+1));
  const avg=docs.reduce((s,d)=>s+d.len,0)/N,q=task.toLowerCase();
  // 查询词：原话的二元组为一组；命中同义词组的，每组单独算一组（权重 0.7）
  const groups=[{w:1,g:[...new Set(grams(task))]}];
  for(const s of SYN)if(s.some(x=>q.includes(x)))groups.push({w:.7,g:[...new Set(s.flatMap(grams))]});
  for(const G of groups)G.g=G.g.filter(g=>df[g]&&df[g]<N*.5);
  const idf=g=>Math.log(1+(N-df[g]+.5)/(df[g]+.5));
  const bm=(d,g)=>{const f=d.tf[g]||0;return f?idf(g)*f*2.2/(f+1.2*(.25+.75*d.len/avg)):0};
  const res=docs.filter(d=>!exclude.includes(d.i.id)).map(d=>{
    let s=0,cov=0;const hit=new Set();
    for(const G of groups){let gs=0;for(const g of G.g){const v=bm(d,g);if(v){gs+=v;hit.add(g)}}if(gs){s+=G.w*gs;cov++}}
    return{i:d.i,s:s*(1+.5*(cov-1)),hit:[...hit],cov};
  }).filter(x=>x.cov>0).sort((a,b)=>b.s-a.s);
  const top=res[0]?res[0].s:0;
  return res.filter(x=>x.s>=Math.max(3,top*.4)).slice(0,3);
}

const top=t=>offRank(t).map(r=>r.i.id);
for(const t of ["给 AI 功能设计加载状态","给 App 做空状态和报错提示","设计智能手表的心率提醒","Design loading states for an AI feature","按钮的缓动和时长怎么定"])console.log(t,"→",top(t).join(", ")||"（没有相关的）");
const assert=require("assert");
assert.equal(top("给 AI 功能设计加载状态")[0],"n09");
assert.equal(top("给 App 做空状态和报错提示")[0],"n25");
assert.deepEqual(top("设计智能手表的心率提醒"),[]);
assert.ok(top("Design loading states for an AI feature").includes("n09"));
assert.deepEqual(top("Heart-rate alert for a smartwatch"),[]);
console.log("checks ok");
