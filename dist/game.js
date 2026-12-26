(()=>{var xe={zombies:150,bullets:192,coins:180,props:40,walls:14,particles:700,decals:90},ie={radius:.4,height:1.8,eye:1.62,speed:6,sprintMul:1.42,hp:100,stamina:100,staminaDrain:24,staminaRegen:18,iframes:.45,magnet:2.4,pickup:.8},Pi=5,Jt=[{id:"pistol",name:"\u624B\u67AA",icon:"\u{1F52B}",kind:"bullet",price:0,upg:180,desc:"\u65E0\u9650\u5F39\u836F\uFF0C\u5C04\u7A0B\u6709\u9650\u30023 \u7EA7\u53EF\u8FDE\u53D1\uFF0C5 \u7EA7\u7A7F\u900F\u4E00\u53EA\u50F5\u5C38\u3002",stats:i=>({damage:18+5*i,rate:i>=3?5.5+.4*i:3.2+.4*i,auto:i>=3,spread:.014-.002*i,pellets:1,range:22+2*i,speed:75,pierce:i>=5?1:0,knock:2.2,ammoMax:1/0})},{id:"uzi",name:"\u51B2\u950B\u67AA",icon:"\u{1F4A5}",kind:"bullet",price:500,upg:260,desc:"\u9AD8\u5C04\u901F\u8FDE\u5C04\u30025 \u7EA7\u5F39\u836F\u65E0\u9650\u3002",stats:i=>({damage:10+2*i,rate:10+i,auto:!0,spread:.045-.005*i,pellets:1,range:21+i,speed:75,pierce:0,knock:1.2,ammoMax:i>=5?1/0:100+40*i})},{id:"shotgun",name:"\u9730\u5F39\u67AA",icon:"\u{1F525}",kind:"bullet",price:800,upg:340,desc:"\u8FD1\u8DDD\u79BB\u6247\u5F62\u6740\u4F24\u30023 \u7EA7\u53EF\u8FDE\u53D1\u3002",stats:i=>({damage:10+2*i,rate:i>=3?2:1.25,auto:i>=3,spread:.13,pellets:5+i,range:12+i,speed:70,pierce:0,knock:3,ammoMax:20+6*i})},{id:"grenade",name:"\u624B\u96F7",icon:"\u{1F9E8}",kind:"grenade",price:600,upg:300,desc:"\u6309\u4F4F\u84C4\u529B\u6254\u5F97\u66F4\u8FDC\uFF0C\u843D\u5730\u5F39\u8DF3\u540E\u7206\u70B8\u30025 \u7EA7\u5206\u88C2\u6210\u56DB\u4EFD\u518D\u6B21\u7206\u70B8\u3002",stats:i=>({damage:130+30*i,radius:3.8+.3*i,ammoMax:20+4*i,cluster:i>=5,knock:9})},{id:"barrel",name:"\u6CB9\u6876",icon:"\u{1F6E2}\uFE0F",kind:"barrel",price:500,upg:280,desc:"\u653E\u7F6E\u540E\u9700\u7528\u5B50\u5F39\u6216\u7206\u70B8\u5F15\u7206\uFF0C\u53EF\u8FDE\u9501\u30025 \u7EA7\u5206\u88C2\u7206\u70B8\u3002",stats:i=>({damage:120+35*i,radius:3.6+.3*i,ammoMax:10+2*i,cluster:i>=5,knock:9})},{id:"wall",name:"\u56F4\u5899",icon:"\u{1F9F1}",kind:"wall",price:350,upg:220,desc:"\u653E\u7F6E\u8DEF\u969C\u963B\u6321\u50F5\u5C38\uFF0C\u53EF\u88AB\u50F5\u5C38\u548C\u706B\u7403\u6467\u6BC1\u3002",stats:i=>({hp:260+120*i,ammoMax:5+i})},{id:"mine",name:"\u5730\u96F7",icon:"\u{1F4A3}",kind:"mine",price:900,upg:360,desc:"\u50F5\u5C38\u8E29\u5230\u540E\u5EF6\u8FDF\u5F15\u7206\u30025 \u7EA7\u5206\u88C2\u7206\u70B8\u3002",stats:i=>({damage:150+40*i,radius:3.4+.3*i,ammoMax:10+2*i,cluster:i>=5,knock:8,trigger:1.5,delay:.7})},{id:"charge",name:"\u9065\u63A7\u70B8\u5F39",icon:"\u{1F4DF}",kind:"charge",price:1400,upg:420,desc:"\u5148\u653E\u7F6E\u591A\u679A\uFF0C\u518D\u6309 R \u5F15\u7206\u5168\u90E8\u30025 \u7EA7\u5206\u88C2\u7206\u70B8\u3002",stats:i=>({damage:200+50*i,radius:4.4+.3*i,ammoMax:10+2*i,cluster:i>=5,knock:10})},{id:"rocket",name:"\u706B\u7BAD\u7B52",icon:"\u{1F680}",kind:"rocket",price:2200,upg:480,desc:"\u8FDC\u7A0B\u8303\u56F4\u7206\u70B8\uFF0C\u6CE8\u610F\u522B\u70B8\u5230\u81EA\u5DF1\u3002",stats:i=>({damage:170+45*i,radius:3.4+.3*i,ammoMax:20+5*i,speed:36,rate:.9+.1*i,auto:!1,knock:10})},{id:"railgun",name:"\u78C1\u8F68\u70AE",icon:"\u26A1",kind:"rail",price:2600,upg:520,desc:"\u8D2F\u7A7F\u4E00\u6761\u76F4\u7EBF\u4E0A\u7684\u6240\u6709\u50F5\u5C38\u30023 \u7EA7\u53EF\u8FDE\u53D1\u3002",stats:i=>({damage:90+30*i,range:70,rate:i>=3?1.8:1,auto:i>=3,ammoMax:15+4*i,knock:5})}],xs=[{id:"hp",name:"\u751F\u547D\u4E0A\u9650",desc:"+25 \u6700\u5927\u751F\u547D",max:8,base:200},{id:"speed",name:"\u79FB\u52A8\u901F\u5EA6",desc:"+5% \u79FB\u52A8\u901F\u5EA6",max:5,base:250},{id:"magnet",name:"\u78C1\u94C1\u8303\u56F4",desc:"+1.2 \u7C73\u62FE\u53D6\u8303\u56F4",max:5,base:150},{id:"killheal",name:"\u51FB\u6740\u56DE\u590D",desc:"\u6BCF\u6B21\u51FB\u6740\u56DE\u590D 1 \u70B9\u751F\u547D",max:5,base:300}],_e=[{id:"walker",name:"\u7070\u767D\u50F5\u5C38",hp:60,speed:2.6,radius:.42,height:1.78,dmg:9,reach:.45,windup:.32,recover:.45,coins:10,ncoins:1,sh:1,sw:1,tint:[1,1,1],eye:16769126,cost:1,spawnTime:.7},{id:"runner",name:"\u75BE\u884C\u8005",hp:34,speed:5.2,radius:.36,height:1.6,dmg:6,reach:.4,windup:.2,recover:.3,coins:12,ncoins:1,sh:.9,sw:.86,tint:[.8,1.05,.7],eye:10354538,cost:1.3,spawnTime:.5},{id:"devil",name:"\u7EA2\u9B54\u9B3C",hp:170,speed:2.8,radius:.48,height:2,dmg:12,reach:.5,windup:.35,recover:.5,coins:40,ncoins:2,sh:1.14,sw:1.12,tint:[1.7,.42,.36],eye:16726815,cost:3,spawnTime:.8,ranged:!0,rangedCd:3.6,fireDmg:14,fireSpeed:15,horns:!0},{id:"brute",name:"\u5DE8\u578B\u50F5\u5C38",hp:460,speed:2,radius:.78,height:2.55,dmg:24,reach:.6,windup:.55,recover:.6,coins:90,ncoins:3,sh:1.45,sw:1.55,tint:[.62,.72,.62],eye:16747008,cost:6,heavy:!0,spawnTime:.9},{id:"boss",name:"\u50F5\u5C38\u738B",hp:1700,speed:2.5,radius:.95,height:3.5,dmg:34,reach:.9,windup:.6,recover:.7,coins:600,ncoins:10,sh:2,sw:2,tint:[1.5,.25,.3],eye:16711935,cost:30,heavy:!0,boss:!0,horns:!0,spawnTime:1.6}],Kh=0,Qh=1,jh=2,tu=3,_s=4,ys=[{id:"easy",name:"\u7B80\u5355",hp:.8,dmg:.6,count:.8,coin:1.3},{id:"normal",name:"\u666E\u901A",hp:1,dmg:1,count:1,coin:1},{id:"hard",name:"\u56F0\u96BE",hp:1.25,dmg:1.4,count:1.25,coin:.85}],Li=i=>Number.isInteger(i)&&i>=0&&i<ys.length,un=[{id:"olive",name:"\u7ECF\u5178\u6A44\u6984",price:0,shirt:4872762,vest:3753261,helm:3095343,pants:3356735,skin:14266508},{id:"desert",name:"\u6C99\u6F20\u8FF7\u5F69",price:300,shirt:11901546,vest:9270344,helm:10257238,pants:8021830,skin:13212276},{id:"night",name:"\u591C\u884C\u8005",price:500,shirt:2764344,vest:1513759,helm:1842983,pants:1776932,skin:14266508},{id:"neon",name:"\u9713\u8679",price:800,shirt:2086593,vest:8006911,helm:16727972,pants:2764613,skin:15123365},{id:"crimson",name:"\u8D64\u7EA2",price:1e3,shirt:10692127,vest:6165778,helm:2823188,pants:2761252,skin:14266508},{id:"gold",name:"\u9EC4\u91D1",price:2500,shirt:13936682,vest:10253330,helm:15780170,pants:4864530,skin:15123365}],ze=[{id:"steel",name:"\u5236\u5F0F",price:0,body:4409680,dark:1908772,accent:5914148},{id:"black",name:"\u9ED1\u66DC",price:400,body:1842722,dark:921361,accent:9050644},{id:"arctic",name:"\u6781\u5730",price:600,body:13226972,dark:5989744,accent:3108784},{id:"toxic",name:"\u5267\u6BD2",price:900,body:5212715,dark:1911570,accent:13168700}],ec={coinRate:.1,perWave:20},xn={firstDelay:5,breakTime:8,clearTime:2.5,bossEvery:5,hpGrowth:.07,speedGrowth:.012,maxAliveBase:40,maxAlivePerWave:6,clearBonus:120,clearBonusPerWave:30};var vs=(i,t,e)=>i<t?t:i>e?e:i,Ma=class{constructor(){let t=1600;this.type=new Uint8Array(t),this.height=new Float32Array(t),this.wallId=new Int16Array(t),this.noBuild=new Uint8Array(t),this.gates=[],this.start={x:41,z:45},this.version=0,this.hitNx=0,this.hitNy=0,this.hitNz=0,this.hitType=0,this.build()}build(){let t=(r,a,o,l)=>{let c=a*40+r;this.type[c]=o,this.height[c]=l},e=(r,a,o,l,c,h)=>{for(let d=o;d<=c;d++)for(let u=a;u<=l;u++)t(u,d,r,h)};for(let r=0;r<40;r++)t(r,0,1,6),t(r,39,1,6);for(let r=0;r<40;r++)t(0,r,1,6),t(39,r,1,6);e(2,6,6,9,9,5),e(2,30,6,33,9,6),e(2,6,30,9,33,6),e(2,30,30,33,33,5),e(2,19,19,20,20,3.2),e(2,14,13,16,13,4),e(2,23,13,25,13,4),e(2,14,26,16,26,4),e(2,23,26,25,26,4),e(2,13,16,13,18,4),e(2,13,21,13,23,4),e(2,26,16,26,18,4),e(2,26,21,26,23,4),e(2,18,7,21,7,4),e(2,18,32,21,32,4),e(2,7,18,7,21,4),e(2,32,18,32,21,4);let n=[[11,11],[12,11],[11,12],[27,11],[28,11],[28,12],[11,27],[11,28],[12,28],[27,28],[28,28],[28,27],[16,17],[23,22],[17,22],[22,17],[16,23],[23,16],[4,15],[35,24],[15,4],[24,35],[3,25],[36,14]];for(let[r,a]of n)t(r,a,3,1.3);let s=(r,a,o)=>{let l=0,c=0,h=r.map(([d,u])=>{l+=(d+.5)*2,c+=(u+.5)*2;for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++){let _=d+m,g=u+f;_>=0&&g>=0&&_<40&&g<40&&(this.noBuild[g*40+_]=1)}return{x:(d+.5)*2,z:(u+.5)*2}});this.gates.push({x:l/r.length,z:c/r.length,cells:h,nx:a,nz:o})};s([[19,1],[20,1]],0,-1),s([[19,38],[20,38]],0,1),s([[1,19],[1,20]],-1,0),s([[38,19],[38,20]],1,0),s([[2,2]],-1,-1),s([[37,2]],1,-1),s([[2,37]],-1,1),s([[37,37]],1,1)}idx(t,e){return e*40+t}inBounds(t,e){return t>=0&&e>=0&&t<40&&e<40}typeAt(t,e){return this.inBounds(t,e)?this.type[e*40+t]:1}isSolid(t,e){return this.typeAt(t,e)!==0}solidAt(t,e){let n=Math.floor(t/2),s=Math.floor(e/2);return n<0||s<0||n>=40||s>=40||this.type[s*40+n]!==0}cellOf(t,e){let n=vs(Math.floor(t/2),0,39);return vs(Math.floor(e/2),0,39)*40+n}canPlaceWall(t,e){return this.inBounds(t,e)&&this.type[e*40+t]===0&&!this.noBuild[e*40+t]}setWall(t,e,n){let s=e*40+t;this.type[s]=4,this.height[s]=2.2,this.wallId[s]=n,this.version++}clearWall(t,e){let n=e*40+t;this.type[n]=0,this.height[n]=0,this.wallId[n]=0,this.version++}resolveCircle(t,e){let n=0;for(let s=0;s<3;s++){let r=Math.max(0,Math.floor((t.x-e)/2)),a=Math.min(39,Math.floor((t.x+e)/2)),o=Math.max(0,Math.floor((t.z-e)/2)),l=Math.min(39,Math.floor((t.z+e)/2));for(let c=o;c<=l;c++)for(let h=r;h<=a;h++){let d=c*40+h,u=this.type[d];if(u===0)continue;let f=h*2,m=f+2,_=c*2,g=_+2,p=vs(t.x,f,m),y=vs(t.z,_,g),b=t.x-p,v=t.z-y,S=b*b+v*v;if(!(S>=e*e))if(u===4&&(n=this.wallId[d]),S>1e-10){let E=Math.sqrt(S),x=(e-E)/E;t.x+=b*x,t.z+=v*x}else{let E=t.x-f,x=m-t.x,w=t.z-_,C=g-t.z,R=Math.min(E,x,w,C);R===E?t.x=f-e:R===x?t.x=m+e:R===w?t.z=_-e:t.z=g+e}}}if(this.solidAt(t.x,t.z)){let s=this.nearestFree(t.x,t.z);t.x=s.x,t.z=s.z}return n}raycast(t,e,n,s,r,a,o){let l=Math.floor(t/2),c=Math.floor(n/2),h=s>0?1:-1,d=a>0?1:-1,u=Math.abs(s),f=Math.abs(a),m=u>1e-9?2/u:1/0,_=f>1e-9?2/f:1/0,g=u>1e-9?(s>0?(l+1)*2-t:t-l*2)/u:1/0,p=f>1e-9?(a>0?(c+1)*2-n:n-c*2)/f:1/0,y=0;for(let b=0;b<256;b++){if(l<0||c<0||l>=40||c>=40)return-1;let v=Math.min(g,p,o),S=c*40+l,E=this.type[S];if(E!==0){let x=this.height[S];if(e+r*y<=x)return y>=o?-1:(g<p?(this.hitNx=-h,this.hitNy=0,this.hitNz=0):(this.hitNx=0,this.hitNy=0,this.hitNz=-d),this.hitType=E,y);if(e+r*v<x&&r<0){let C=(x-e)/r;return C<o?(this.hitNx=0,this.hitNy=1,this.hitNz=0,this.hitType=E,C):-1}}if(v>=o)return-1;g<p?(l+=h,y=g,g+=m):(c+=d,y=p,p+=_)}return-1}losClear(t,e,n,s){let r=n-t,a=s-e,o=Math.hypot(r,a);return o<1e-6?!0:this.raycast(t,1.5,e,r/o,0,a/o,o)<0}nearestFree(t,e){let n=vs(Math.floor(t/2),0,39),s=vs(Math.floor(e/2),0,39),r=null,a=1/0;for(let o=0;o<40;o++){for(let l=s-o;l<=s+o;l++)for(let c=n-o;c<=n+o;c++){if(Math.max(Math.abs(c-n),Math.abs(l-s))!==o||!this.inBounds(c,l)||this.type[l*40+c]!==0)continue;let h=(c+.5)*2,d=(l+.5)*2,u=(h-t)**2+(d-e)**2;u<a&&(a=u,r={x:h,z:d})}if(r&&o>=1)break}return r||{x:this.start.x,z:this.start.z}}ascii(){let t={0:".",1:"#",2:"B",3:"c",4:"W"},e=[];for(let n=0;n<40;n++){let s="";for(let r=0;r<40;r++)s+=t[this.type[n*40+r]]||"?";e.push(s)}return e.join(`
`)}};var Ms=1e9,Cf=14,If=[1,-1,0,0,1,1,-1,-1],Pf=[0,0,1,-1,1,-1,1,-1],Lf=[1,1,1,1,Math.SQRT2,Math.SQRT2,Math.SQRT2,Math.SQRT2],ur=class{constructor(t){this.world=t;let e=1600;this.dist=new Float32Array(e),this.next=new Int32Array(e),this.distW=new Float32Array(e),this.nextW=new Int32Array(e),this.target=-1,this.cap=e*8+16,this.hk=new Float32Array(this.cap),this.hv=new Int32Array(this.cap),this.hn=0}push(t,e){let n=this.hk,s=this.hv,r=this.hn++;for(;r>0;){let a=r-1>>1;if(n[a]<=t)break;n[r]=n[a],s[r]=s[a],r=a}n[r]=t,s[r]=e}pop(){let t=this.hk,e=this.hv,n=e[0];this.popKey=t[0];let s=--this.hn;if(s>0){let r=t[s],a=e[s],o=0;for(;;){let l=2*o+1;if(l>=s||(l+1<s&&t[l+1]<t[l]&&l++,t[l]>=r))break;t[o]=t[l],e[o]=e[l],o=l}t[o]=r,e[o]=a}return n}compute(t,e){let n=this.world,s=n.cellOf(t,e);if(n.type[s]!==0){let r=n.nearestFree(t,e);s=n.cellOf(r.x,r.z)}this.target=s,this._run(this.dist,this.next,!1),this._run(this.distW,this.nextW,!0)}_run(t,e,n){let s=this.world,r=this.target;for(t.fill(Ms),e.fill(-1),this.hn=0,t[r]=0,this.push(0,r);this.hn>0;){let a=this.pop(),o=this.popKey;if(o>t[a])continue;let l=a%40,c=a/40|0;for(let h=0;h<8;h++){let d=l+If[h],u=c+Pf[h];if(d<0||u<0||d>=40||u>=40)continue;let f=u*40+d,m=s.type[f],_=0;if(m!==0){if(!n||m!==4)continue;_=Cf}if(h>=4&&(s.type[c*40+d]!==0||s.type[u*40+l]!==0))continue;let g=o+Lf[h]+_;g<t[f]&&this.hn<this.cap&&(t[f]=g,e[f]=a,this.push(g,f))}}}};var ba=class{constructor(t){let e=1600;this.start=new Int32Array(e+1),this.cur=new Int32Array(e),this.items=new Int32Array(t),this.cells=new Int32Array(t),this.count=0}build(t,e){let n=this.start,s=this.cur,r=this.items,a=this.cells;n.fill(0);for(let l=0;l<e;l++){let c=Math.floor(t[l].x/2),h=Math.floor(t[l].z/2);c<0?c=0:c>=40&&(c=39),h<0?h=0:h>=40&&(h=39);let d=h*40+c;a[l]=d,n[d+1]++}let o=1600;for(let l=0;l<o;l++)n[l+1]+=n[l],s[l]=n[l];for(let l=0;l<e;l++)r[s[a[l]]++]=l;this.count=e}};var wa=class{constructor(t){this.s=t>>>0||1}next(){this.s=this.s+1831565813|0;let t=Math.imul(this.s^this.s>>>15,1|this.s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t){return Math.floor(this.next()*t)}};var bt={SPAWN:0,CHASE:1,ATTACK:2,WALL:3,CAST:4,CHARGE:5,DYING:6},Ve={BULLET:0,ROCKET:1,GRENADE:2,BOMBLET:3,FIREBALL:4},yn={BARREL:0,MINE:1,CHARGE:2},eu=1,Ta=Math.PI*2,_n=(i,t,e)=>i<t?t:i>e?e:i,Nf=.9,ci={x:0,z:0};function Ss(){return{mx:0,mz:0,sprint:!1,fire:!1,firePressed:!1,fireReleased:!1,detonate:!1,ax:0,ay:0,az:0,adx:0,ady:0,adz:1,switchTo:-1,cycle:0}}var Df=Object.freeze({...Ss(),adx:0,adz:0});function dr(i,t,e,n,s,r,a,o,l,c){let h=i-a,d=e-o,u=n*n+r*r;if(u<1e-10)return-1;let f=h*n+d*r,m=h*h+d*d-l*l,_=f*f-u*m;if(_<0)return-1;let g=Math.sqrt(_),p=(-f-g)/u,y=(-f+g)/u;if(y<0)return-1;p<0&&(p=0);let b=t+s*p;return b>=0&&b<=c?p:b>c&&s<0&&t+s*y<=c?(c-t)/s:-1}function Uf(){return{id:0,type:0,x:0,z:0,yaw:0,hp:1,maxHp:1,radius:.4,speed:1,heavy:!1,state:0,t:0,cd:0,rcd:0,scd:0,flash:0,slow:0,kx:0,kz:0,phase:0,dirx:0,dirz:1,cdx:0,cdz:1,los:!1,losT:0,best:Ms,stuck:0,wallId:0,wallT:0,noPath:!1,hit:!1,moving:!1,tgt:0,px:0,pz:0,tx:0,tz:0}}function Ff(){return{kind:0,owner:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,left:0,damage:0,radius:0,knock:0,pierce:0,cluster:!1,fuse:-1,gravity:0,age:0,hitA:-1,hitB:-1,weapon:0}}function Of(){return{x:0,z:0,y:0,vx:0,vy:0,vz:0,ox:0,oz:0,value:0,age:0,seed:0,gravity:0}}function zf(){return{id:0,kind:0,x:0,z:0,age:0,fuse:-1,hp:1,damage:0,radius:0,knock:0,cluster:!1,solid:!1,trigger:0,delay:0}}function nu(){return{x:0,z:0,yaw:0,vx:0,vz:0,hp:ie.hp,maxHp:ie.hp,stamina:ie.stamina,money:0,earned:0,kills:0,owned:Jt.map((i,t)=>t===0),level:Jt.map(()=>1),ammo:Jt.map(i=>i.stats(1).ammoMax),weapon:0,cool:0,fireBuf:0,charge:-1,recoil:0,speedMul:1,magnet:ie.magnet,killHeal:0,passive:{hp:0,speed:0,magnet:0,killheal:0},invuln:0,sprinting:!1,moving:!1,walk:0,dead:!1,who:0,wstats:[],skin:0,gun:0,respawnT:0}}var hi=class{constructor(t={}){this.rng=new wa(t.seed??Math.random()*2147483647|0),this.difficulty=Li(t.difficulty)?t.difficulty:1,this.diff=ys[this.difficulty],this.world=new Ma,this.flow=new ur(this.world),this.grid=new ba(xe.zombies),this.events=[],this.time=0,this.phase="intermission",this.phaseT=xn.firstDelay,this.wave=0,this.waveT=0,this.queue=[],this.qi=0,this.spawnT=0,this.bossMul=1,this.shopReady=!1,this.god=!1,this.zombies=Array.from({length:xe.zombies},Uf),this.zcount=0,this.alive=0,this.zid=0,this.bullets=Array.from({length:xe.bullets},Ff),this.bcount=0,this.coins=Array.from({length:xe.coins},Of),this.ccount=0,this.props=Array.from({length:xe.props},zf),this.pcount=0,this.pid=0,this.walls=[],this.nextWallId=1,this.boss=null,this.player=nu(),this.player.x=this.world.start.x,this.player.z=this.world.start.z,this.player.wstats=Jt.map((e,n)=>e.stats(this.player.level[n])),this.p2=null,this.ps=[this.player],this.flow2=new ur(this.world),this._hitT=new Float32Array(48),this._hitI=new Int32Array(48),this._dx=0,this._dy=0,this._dz=1,t.coop&&this.enableCoop(),t.save&&this.applySave(t.save),t.god&&(this.god=!0),this.flow.ver=this.flow.cell=-1,this.flow.t=0,this.flow.compute(this.player.x,this.player.z),this.flow.ver=this.world.version,this.flow.cell=this.world.cellOf(this.player.x,this.player.z)}get wstats(){return this.player.wstats}emit(t){this.events.push(t)}enableCoop(){if(this.p2)return this.p2;let t=nu();return t.who=1,t.x=this.world.start.x+1.4,t.z=this.world.start.z+.8,t.wstats=Jt.map((e,n)=>e.stats(t.level[n])),this.p2=t,this.ps.push(t),t}get remaining(){return this.remoteRemaining!==void 0?this.remoteRemaining:this.alive+(this.queue.length-this.qi)}step(t,e,n){if(!(!(t>0)||this.phase==="over")){t>.05&&(t=.05),this.time+=t;for(let s of this.ps)s.dead&&s.respawnT>0&&(s.respawnT-=t,s.respawnT<=0&&this.revive(s));this.phase==="intermission"?(this.phaseT-=t,this.phaseT<=0&&this.startWave()):this.phase==="cleared"?(this.phaseT-=t,this.phaseT<=0&&(this.phase="intermission",this.phaseT=xn.breakTime,this.wave>0&&(this.shopReady=!0))):this.waveT+=t,this.player.dead||this.updatePlayer(this.player,t,e),this.p2&&!this.p2.dead&&this.updatePlayer(this.p2,t,n||Df),this.updateFlow(this.player,this.flow,t),this.p2&&this.updateFlow(this.p2,this.flow2,t),this.updateSpawner(t),this.grid.build(this.zombies,this.zcount),this.updateZombies(t),this.updateBullets(t),this.updateProps(t),this.updateCoins(t),this.cleanup(),this.phase==="wave"&&this.checkWaveEnd();for(let s of this.ps)if((!Number.isFinite(s.x)||!Number.isFinite(s.z))&&(s.x=this.world.start.x,s.z=this.world.start.z),this.world.solidAt(s.x,s.z)){let r=this.world.nearestFree(s.x,s.z);s.x=r.x,s.z=r.z}}}updateFlow(t,e,n){let s=this.world;e.t-=n;let r=s.cellOf(t.x,t.z);(s.version!==e.ver||r!==e.cell&&e.t<=0)&&(e.compute(t.x,t.z),e.ver=s.version,e.cell=r,e.t=.12)}updatePlayer(t,e,n){let s=this.world;t.invuln>0&&(t.invuln-=e),t.cool>0&&(t.cool-=e),t.recoil>0&&(t.recoil=Math.max(0,t.recoil-e*7)),Math.hypot(n.adx,n.adz)>1e-4&&(t.yaw=Math.atan2(n.adx,n.adz));let r=n.mx,a=n.mz,o=Math.hypot(r,a);o>1&&(r/=o,a/=o);let l=o>.05;t.sprinting=!!n.sprint&&l&&t.stamina>1&&r*Math.sin(t.yaw)+a*Math.cos(t.yaw)>-.3,t.sprinting?t.stamina=Math.max(0,t.stamina-ie.staminaDrain*e):t.stamina=Math.min(ie.stamina,t.stamina+ie.staminaRegen*e);let c=ie.speed*t.speedMul*(t.sprinting?ie.sprintMul:1);t.vx=r*c,t.vz=a*c,t.x+=t.vx*e,t.z+=t.vz*e,t.moving=l,l&&(t.walk+=e*c*1.5);for(let h=0;h<this.zcount;h++){let d=this.zombies[h];if(d.state===bt.DYING||d.state===bt.SPAWN)continue;let u=t.x-d.x,f=t.z-d.z,m=ie.radius+d.radius,_=u*u+f*f;if(_<m*m&&_>1e-8){let g=Math.sqrt(_),p=(m-g)/g*(_e[d.type].heavy?1:.6);t.x+=u*p,t.z+=f*p}}for(let h=0;h<this.pcount;h++){let d=this.props[h];if(!d.solid)continue;let u=t.x-d.x,f=t.z-d.z,m=ie.radius+.45,_=u*u+f*f;if(_<m*m&&_>1e-8){let g=Math.sqrt(_),p=(m-g)/g;t.x+=u*p,t.z+=f*p}}s.resolveCircle(t,ie.radius),this.updateWeapon(t,e,n)}updateWeapon(t,e,n){let s=t.weapon,r=Jt[s],a=t.wstats[s];if(n.switchTo>=0?this.switchWeapon(t,n.switchTo):n.cycle&&this.cycleWeapon(t,n.cycle),n.firePressed?t.fireBuf=.15:t.fireBuf>0&&(t.fireBuf-=e),n.detonate&&this.chargeCount()>0){t.fireBuf=0,this.detonateCharges(t);return}if(r.kind==="grenade"){t.charge<0?t.fireBuf>0&&t.cool<=0&&(t.fireBuf=0,t.ammo[s]>0?t.charge=0:this.empty(t)):(t.charge=Math.min(1,t.charge+e/.9),n.fire||(this.throwGrenade(t,n,t.charge),t.charge=-1));return}if((a.auto?n.fire:t.fireBuf>0)&&!(t.cool>0)){if(t.ammo[s]<=0){t.fireBuf=0,this.empty(t);return}t.fireBuf=0,this.fire(t,n)}}switchWeapon(t,e){e<0||e>=Jt.length||!t.owned[e]||e===t.weapon||(t.weapon=e,t.charge=-1,t.cool<.22&&(t.cool=.22),this.emit({type:"switch",weapon:e,who:t.who}))}cycleWeapon(t,e){let n=Jt.length,s=t.weapon;for(let r=0;r<n;r++)if(s=(s+(e>0?1:-1)+n)%n,t.owned[s]){this.switchWeapon(t,s);return}}useAmmo(t,e){t.ammo[e]!==1/0&&t.ammo[e]--}empty(t){t.cool=.3,t.charge=-1,this.emit({type:"empty",who:t.who}),t.weapon!==0&&this.switchWeapon(t,0)}computeAim(t,e){let n=this.world,s=e.ax,r=e.ay,a=e.az,o=e.adx,l=e.ady,c=e.adz,h=Math.hypot(o,l,c)||1;o/=h,l/=h,c/=h;let d=(t.x-s)*o+(1.4-r)*l+(t.z-a)*c;if(d>0){let m=d+.35;s+=o*m,r+=l*m,a+=c*m}let u=140,f=n.raycast(s,r,a,o,l,c,u);if(f>=0&&f<u&&(u=f),l<-1e-6){let m=-r/l;m>=0&&m<u&&(u=m)}for(let m=0;m<this.zcount;m++){let _=this.zombies[m];if(_.state===bt.DYING||_.state===bt.SPAWN)continue;let g=dr(s,r,a,o,l,c,_.x,_.z,_.radius,_e[_.type].height);g>=0&&g<u&&(u=g)}this.aimX=s+o*u,this.aimY=r+l*u,this.aimZ=a+c*u}spreadDir(t,e,n,s){let r=-n,a=t,o=Math.hypot(r,a);o<1e-6?(r=1,a=0):(r/=o,a/=o);let l=-a*e,c=a*t-r*n,h=r*e,d=this.rng.next()*Ta,u=s*Math.sqrt(this.rng.next()),f=Math.cos(d)*u,m=Math.sin(d)*u,_=t+r*f+l*m,g=e+c*m,p=n+a*f+h*m,y=Math.hypot(_,g,p)||1;this._dx=_/y,this._dy=g/y,this._dz=p/y}fire(t,e){let n=t.weapon,s=Jt[n],r=t.wstats[n];this.computeAim(t,e);let a=Math.sin(t.yaw),o=Math.cos(t.yaw),l=t.x+a*.5-o*.2,c=t.z+o*.5+a*.2,h=1.35;this.world.solidAt(l,c)&&(l=t.x,c=t.z);let d=this.aimX-l,u=this.aimY-h,f=this.aimZ-c,m=Math.hypot(d,u,f);m<.8&&(d=e.adx,u=e.ady,f=e.adz,m=Math.hypot(d,u,f)||1),d/=m,u/=m,f/=m;let _=Math.hypot(d,f)||1,g=d/_,p=f/_;switch(s.kind){case"bullet":{for(let y=0;y<r.pellets;y++)this.spreadDir(d,u,f,r.spread),this.addBullet({kind:Ve.BULLET,owner:t.who,x:l,y:h,z:c,vx:this._dx*r.speed,vy:this._dy*r.speed,vz:this._dz*r.speed,left:r.range,damage:r.damage,knock:r.knock,pierce:r.pierce,weapon:n});this.useAmmo(t,n),t.cool=1/r.rate,t.recoil=1,this.emit({type:"shot",weapon:n,who:t.who,x:l,y:h,z:c});break}case"rocket":{this.addBullet({kind:Ve.ROCKET,owner:t.who,x:l,y:h,z:c,vx:d*r.speed,vy:u*r.speed,vz:f*r.speed,left:90,damage:r.damage,radius:r.radius,knock:r.knock,weapon:n}),this.useAmmo(t,n),t.cool=1/r.rate,t.recoil=1,this.emit({type:"shot",weapon:n,who:t.who,x:l,y:h,z:c});break}case"rail":{let y=r.range,b=this.world.raycast(l,h,c,d,u,f,r.range);if(b>=0&&(y=b),u<0){let v=-h/u;v>=0&&v<y&&(y=v)}for(let v=0;v<this.zcount;v++){let S=this.zombies[v];if(S.state===bt.DYING||S.state===bt.SPAWN)continue;let E=_e[S.type].height,x=dr(l,h,c,d,u,f,S.x,S.z,S.radius,E);if(x>=0&&x<y){let w=h+u*x>.75*E;this.damageZombie(v,r.damage*(w?2:1),g,p,r.knock,w,h+u*x)}}for(let v=0;v<this.pcount;v++){let S=this.props[v];if(!S.solid)continue;let E=dr(l,h,c,d,u,f,S.x,S.z,.45,1.2);E>=0&&E<y&&(S.hp-=r.damage,S.hp<=0&&S.fuse<0&&(S.fuse=.05))}this.useAmmo(t,n),t.cool=1/r.rate,t.recoil=1,this.emit({type:"shot",weapon:n,who:t.who,x:l,y:h,z:c}),this.emit({type:"rail",x:l,y:h,z:c,ex:l+d*y,ey:h+u*y,ez:c+f*y});break}case"barrel":this.placeProp(t,yn.BARREL,n,r,1.4);break;case"mine":this.placeProp(t,yn.MINE,n,r,1);break;case"charge":this.placeProp(t,yn.CHARGE,n,r,1);break;case"wall":this.placeWall(t,n,r);break;default:break}}throwGrenade(t,e,n){let s=t.weapon,r=t.wstats[s],a=Math.sin(t.yaw),o=Math.cos(t.yaw),l=7+13*n,c=.5+.5*_n(e.ady,-.3,.8);this.addBullet({kind:Ve.GRENADE,owner:t.who,x:t.x+a*.4,y:1.5,z:t.z+o*.4,vx:a*l,vy:l*c,vz:o*l,left:200,fuse:1.8,gravity:18,damage:r.damage,radius:r.radius,knock:r.knock,cluster:!!r.cluster,weapon:s}),this.useAmmo(t,s),t.cool=.35,t.recoil=.6,this.emit({type:"throw",who:t.who})}chargeCount(){let t=0;for(let e=0;e<this.pcount;e++)this.props[e].kind===yn.CHARGE&&this.props[e].fuse<0&&t++;return t}detonateCharges(t){let e=0;for(let n=0;n<this.pcount;n++){let s=this.props[n];s.kind===yn.CHARGE&&s.fuse<0&&(s.fuse=.18+e*.06,e++)}t.cool=.5,this.emit({type:"detonate",who:t.who})}placeProp(t,e,n,s,r){let a=this.world,o=Math.sin(t.yaw),l=Math.cos(t.yaw);ci.x=t.x+o*r,ci.z=t.z+l*r,a.resolveCircle(ci,.5),a.solidAt(ci.x,ci.z)&&(ci.x=t.x,ci.z=t.z),this.pcount>=xe.props&&this.removeOldestProp(e);let c=this.props[this.pcount++];c.id=++this.pid,c.kind=e,c.x=ci.x,c.z=ci.z,c.age=0,c.fuse=-1,c.hp=e===yn.BARREL?15:1,c.damage=s.damage,c.radius=s.radius,c.knock=s.knock,c.cluster=!!s.cluster,c.solid=e===yn.BARREL,c.trigger=s.trigger||0,c.delay=s.delay||0,this.useAmmo(t,n),t.cool=.3,this.emit({type:"place",kind:e,x:c.x,z:c.z})}removeOldestProp(t){for(let e=0;e<this.pcount;e++)if(this.props[e].kind===t){this.removeProp(e);return}this.removeProp(0)}removeProp(t){let e=--this.pcount;if(t!==e){let n=this.props[t],s=this.props[e];n.id=s.id,n.kind=s.kind,n.x=s.x,n.z=s.z,n.age=s.age,n.fuse=s.fuse,n.hp=s.hp,n.damage=s.damage,n.radius=s.radius,n.knock=s.knock,n.cluster=s.cluster,n.solid=s.solid,n.trigger=s.trigger,n.delay=s.delay}}placeWall(t,e,n){let s=this.world,r=Math.sin(t.yaw),a=Math.cos(t.yaw),o=s.cellOf(t.x,t.z);for(let l of[1,2.6,4.2]){let c=_n(Math.floor((t.x+r*l)/2),0,39),h=_n(Math.floor((t.z+a*l)/2),0,39);if(h*40+c===o||!s.canPlaceWall(c,h))continue;let d=c*2,u=h*2,f=d+2,m=u+2;if(t.x>d-ie.radius&&t.x<f+ie.radius&&t.z>u-ie.radius&&t.z<m+ie.radius)continue;let _=!1;for(let p=0;p<this.zcount&&!_;p++){let y=this.zombies[p],b=_n(y.x,d,f),v=_n(y.z,u,m);(y.x-b)**2+(y.z-v)**2<(y.radius+.05)**2&&(_=!0)}for(let p=0;p<this.pcount&&!_;p++){let y=this.props[p];y.x>d-.4&&y.x<f+.4&&y.z>u-.4&&y.z<m+.4&&(_=!0)}if(_)continue;this.walls.length>=xe.walls&&this.removeWall(this.walls[0],!1);let g=this.nextWallId++;s.setWall(c,h,g),this.walls.push({id:g,cx:c,cz:h,hp:n.hp,maxHp:n.hp}),this.useAmmo(t,e),t.cool=.3,this.emit({type:"place",kind:3,x:(c+.5)*2,z:(h+.5)*2});return}t.cool=.25,this.emit({type:"denied",msg:"\u8FD9\u91CC\u653E\u4E0D\u4E86\u56F4\u5899",who:t.who})}findWall(t){for(let e=0;e<this.walls.length;e++)if(this.walls[e].id===t)return this.walls[e];return null}damageWall(t,e){t.hp-=e,this.emit({type:"wallHit",x:(t.cx+.5)*2,z:(t.cz+.5)*2}),t.hp<=0&&this.removeWall(t,!0)}removeWall(t,e){let n=this.walls.indexOf(t);n<0||(this.walls.splice(n,1),this.world.clearWall(t.cx,t.cz),this.emit({type:"wallBreak",x:(t.cx+.5)*2,z:(t.cz+.5)*2,broken:e}))}damagePlayer(t,e,n,s,r){if(!(t.dead||this.phase==="over"||this.god)){if(!r){if(t.invuln>0)return;t.invuln=ie.iframes}if(e*=this.diff.dmg,t.hp-=e,this.emit({type:"hurt",dmg:e,sx:n,sz:s,who:t.who}),t.hp<=0){t.hp=0,t.dead=!0;let a=t.who===0?this.p2:this.player;this.emit({type:"dead",who:t.who}),a&&!a.dead?(t.respawnT=5,this.emit({type:"down",who:t.who})):this.phase="over"}}}revive(t){t.dead=!1,t.hp=t.maxHp,t.stamina=ie.stamina,t.invuln=2,t.respawnT=0,t.fireBuf=0,t.moving=!1,t.sprinting=!1,t.x=this.world.start.x+(t.who?1.4:0),t.z=this.world.start.z+(t.who?.8:0),t.owned=Jt.map((e,n)=>n===0),t.level=Jt.map(()=>1),t.weapon=0,t.charge=-1,t.cool=0,this.refreshStats(t);for(let e=0;e<Jt.length;e++)t.ammo[e]=t.wstats[e].ammoMax;this.emit({type:"revive",who:t.who})}spawnZombie(t,e,n){if(this.zcount>=xe.zombies)return null;let s=this.zombies[this.zcount++],r=_e[t],a=this.player,o=(1+xn.hpGrowth*Math.max(0,this.wave-1))*this.diff.hp*(r.boss?this.bossMul:1);return s.id=++this.zid,s.type=t,s.x=e,s.z=n,s.yaw=Math.atan2(a.x-e,a.z-n),s.hp=s.maxHp=Math.round(r.hp*o),s.radius=r.radius,s.heavy=!!r.heavy,s.speed=r.speed*Math.min(1.3,1+xn.speedGrowth*Math.max(0,this.wave-1))*this.rng.range(.92,1.08),s.state=bt.SPAWN,s.t=0,s.cd=0,s.rcd=r.ranged?this.rng.range(1.5,3.5):0,s.scd=3,s.flash=0,s.slow=0,s.kx=0,s.kz=0,s.phase=this.rng.next()*Ta,s.dirx=0,s.dirz=1,s.cdx=0,s.cdz=1,s.los=!1,s.losT=this.rng.next()*.3,s.best=Ms,s.stuck=0,s.wallId=0,s.wallT=0,s.noPath=!1,s.hit=!1,s.tgt=0,this.alive++,s}removeZombie(t){let e=--this.zcount;if(t!==e){let n=this.zombies[t];this.zombies[t]=this.zombies[e],this.zombies[e]=n}}damageZombie(t,e,n,s,r,a,o){let l=this.zombies[t];if(l.state===bt.DYING)return!1;let c=_e[l.type];l.hp-=e,l.flash=.09;let h=l.hp<=0;if(r>0&&!h){let d=r/(c.heavy?4:1);l.kx=_n(l.kx+n*d,-14,14),l.kz=_n(l.kz+s*d,-14,14)}return this.emit({type:"hit",x:l.x,y:o===void 0?c.height*.6:o,z:l.z,dx:n,dz:s,head:!!a,kill:h,ztype:l.type}),h&&this.killZombie(l),h}killZombie(t){let e=_e[t.type];t.state=bt.DYING,t.t=0,t.hp=0,this.alive--,this.player.kills++;for(let s of this.ps)s.killHeal>0&&!s.dead&&(s.hp=Math.min(s.maxHp,s.hp+s.killHeal));let n=Math.round(e.coins*this.diff.coin*(1+.05*Math.max(0,this.wave-1)));this.dropCoins(t.x,t.z,n*e.ncoins,e.ncoins),this.emit({type:"zdie",x:t.x,z:t.z,ztype:t.type}),t===this.boss&&(this.boss=null,this.emit({type:"bossDead",x:t.x,z:t.z}))}relocate(t){let e=t.tgt===1&&this.p2?this.p2:this.player,n=null,s=1/0;for(let a of this.world.gates){let o=Math.hypot(a.x-e.x,a.z-e.z);o>=10&&o<s&&(s=o,n=a)}if(!n)return;let r=n.cells[this.rng.int(n.cells.length)];t.x=r.x+this.rng.range(-.5,.5),t.z=r.z+this.rng.range(-.5,.5),t.state=bt.SPAWN,t.t=0,t.stuck=0,t.best=Ms,t.kx=0,t.kz=0,t.wallT=0}updateZombies(t){let e=this.zombies,n=this.zcount,s=this.world,r=this.player,a=this.p2;for(let l=0;l<n;l++){let c=e[l],h=_e[c.type];if(c.flash>0&&(c.flash-=t),c.slow>0&&(c.slow-=t),c.moving=!1,c.kx!==0||c.kz!==0){c.state!==bt.DYING&&(c.x+=c.kx*t,c.z+=c.kz*t);let p=Math.exp(-7*t);c.kx*=p,c.kz*=p,Math.abs(c.kx)+Math.abs(c.kz)<.05&&(c.kx=0,c.kz=0)}if(c.state===bt.DYING){c.t+=t;continue}if(c.state===bt.SPAWN){c.t+=t,c.t>=h.spawnTime&&(c.state=bt.CHASE);continue}let d=r;if(a){let p=r.dead?1e9:(c.x-r.x)**2+(c.z-r.z)**2,y=a.dead?1e9:(c.x-a.x)**2+(c.z-a.z)**2;r.dead&&!a.dead?c.tgt=1:a.dead&&!r.dead?c.tgt=0:(c.tgt===0?y+4<p:p+4<y)&&(c.tgt=y<p?1:0),c.tgt===1&&(d=a)}else c.tgt=0;let u=a&&c.tgt===1?this.flow2:this.flow,f=d.x-c.x,m=d.z-c.z,_=Math.hypot(f,m)||1e-6;c.losT-=t,c.losT<=0&&(c.losT=.2+l%7*.02,c.los=_<32&&s.losClear(c.x,c.z,d.x,d.z));let g=c.radius+ie.radius+h.reach;switch(c.state){case bt.CHASE:{if(c.cd>0&&(c.cd-=t),c.rcd>0&&(c.rcd-=t),c.scd>0&&(c.scd-=t),_<=g){c.yaw=Math.atan2(f,m),c.cd<=0&&!d.dead&&(c.state=bt.ATTACK,c.t=0,c.hit=!1);break}if(h.ranged&&c.rcd<=0&&c.los&&_>4&&_<20){c.state=bt.CAST,c.t=0;break}if(h.boss&&c.scd<=0&&c.cd<=0&&c.los&&_>5&&_<18){c.state=bt.CHARGE,c.t=0,c.hit=!1,this.emit({type:"bossCharge",x:c.x,z:c.z});break}let p=d.x,y=d.z,b=s.cellOf(c.x,c.z),v=u.dist[b],S=-1;if(v<Ms?(c.noPath=!1,!c.los&&v>=1.5&&(S=u.next[b])):(c.noPath=!0,v=u.distW[b],S=u.nextW[b]),S>=0&&S!==u.target&&(p=(S%40+.5)*2,y=((S/40|0)+.5)*2),v<c.best-.5?(c.best=v,c.stuck=0):c.stuck+=t,c.stuck>10&&_>7&&!h.boss){this.relocate(c);break}let E=p-c.x,x=y-c.z,w=Math.hypot(E,x);w>1e-4&&(E/=w,x/=w,c.dirx=E,c.dirz=x,c.yaw=Math.atan2(E,x));let C=c.speed*(c.slow>0?.55:1);c.x+=c.dirx*C*t,c.z+=c.dirz*C*t,c.phase+=C*t*2.4,c.moving=!0;let R=s.resolveCircle(c,c.radius);R>0?(c.wallId=R,c.wallT=.4,c.noPath&&(c.state=bt.WALL,c.t=0,c.hit=!1)):c.wallT>0&&(c.wallT-=t);break}case bt.ATTACK:{c.t+=t,c.yaw=Math.atan2(f,m),!c.hit&&c.t>=h.windup&&(c.hit=!0,_<=g+.4&&!d.dead&&this.damagePlayer(d,h.dmg,-f/_,-m/_,!1)),c.t>=h.windup+h.recover&&(c.state=bt.CHASE,c.cd=.25);break}case bt.WALL:{c.t+=t;let p=this.findWall(c.wallId);if(!p){c.state=bt.CHASE,c.wallT=0;break}!c.hit&&c.t>=h.windup&&(c.hit=!0,this.damageWall(p,h.dmg*1.6)),c.t>=h.windup+h.recover&&(c.state=bt.CHASE,c.cd=.2,c.wallT=.4);break}case bt.CAST:{if(c.t+=t,c.yaw=Math.atan2(f,m),c.t>=.55){let p=c.x+Math.sin(c.yaw)*(c.radius+.3),y=c.z+Math.cos(c.yaw)*(c.radius+.3),b=d.x-p,v=d.z-y,S=Math.hypot(b,v)||1;this.addBullet({kind:Ve.FIREBALL,owner:2,x:p,y:1.1,z:y,vx:b/S*h.fireSpeed,vy:0,vz:v/S*h.fireSpeed,left:26,damage:h.fireDmg}),this.emit({type:"fireball",x:p,y:1.1,z:y}),c.state=bt.CHASE,c.rcd=h.rangedCd*this.rng.range(.85,1.2),c.cd=.3}break}case bt.CHARGE:{if(c.t+=t,c.t<.8){c.yaw=Math.atan2(f,m),c.cdx=f/_,c.cdz=m/_;break}if(c.t>=2.3){c.state=bt.CHASE,c.cd=.8,c.scd=5;break}let p=11;c.x+=c.cdx*p*t,c.z+=c.cdz*p*t,c.phase+=p*t*2,c.moving=!0;let y=s.resolveCircle(c,c.radius);if(y>0){let b=this.findWall(y);b&&this.removeWall(b,!0)}if(s.solidAt(c.x,c.z)){let b=s.nearestFree(c.x,c.z);c.x=b.x,c.z=b.z,c.state=bt.CHASE,c.cd=1,c.scd=4;break}!c.hit&&_<=c.radius+ie.radius+.5&&(c.hit=!0,this.damagePlayer(d,h.dmg,-c.cdx,-c.cdz,!1));break}default:c.state=bt.CHASE;break}}let o=this.grid;for(let l=0;l<n;l++){let c=e[l];if(c.state===bt.DYING||c.state===bt.SPAWN||c.state===bt.CHARGE)continue;let h=_n(Math.floor(c.x/2),0,39),d=_n(Math.floor(c.z/2),0,39);for(let u=d-1;u<=d+1;u++)if(!(u<0||u>=40))for(let f=h-1;f<=h+1;f++){if(f<0||f>=40)continue;let m=u*40+f;for(let _=o.start[m],g=o.start[m+1];_<g;_++){let p=o.items[_];if(p<=l)continue;let y=e[p];if(y.state===bt.DYING||y.state===bt.SPAWN||y.state===bt.CHARGE)continue;let b=y.x-c.x,v=y.z-c.z,S=c.radius+y.radius,E=b*b+v*v;if(E>=S*S)continue;if(E<1e-8){c.x+=.02,y.z+=.02;continue}let x=Math.sqrt(E),w=(S-x)/x,C=c.heavy===y.heavy?.5:c.heavy?.15:.85;c.x-=b*w*C,c.z-=v*w*C,y.x+=b*w*(1-C),y.z+=v*w*(1-C)}}}for(let l=0;l<n;l++){let c=e[l];if(c.state===bt.DYING||c.state===bt.SPAWN)continue;if(c.state!==bt.CHARGE){let d=c.radius+ie.radius;for(let u of this.ps){if(u.dead)continue;let f=c.x-u.x,m=c.z-u.z,_=f*f+m*m;if(_<d*d&&_>1e-8){let g=Math.sqrt(_),p=(d-g)/g;c.x+=f*p,c.z+=m*p}}}for(let d=0;d<this.pcount;d++){let u=this.props[d];if(!u.solid)continue;let f=c.x-u.x,m=c.z-u.z,_=c.radius+.45,g=f*f+m*m;if(g<_*_&&g>1e-8){let p=Math.sqrt(g),y=(_-p)/p;c.x+=f*y,c.z+=m*y}}let h=s.resolveCircle(c,c.radius);if(h>0&&(c.wallId=h),s.solidAt(c.x,c.z)){let d=s.nearestFree(c.x,c.z);c.x=d.x,c.z=d.z}}}cleanup(){for(let t=0;t<this.zcount;t++){let e=this.zombies[t];e.state===bt.DYING&&e.t>=Nf&&(this.removeZombie(t),t--)}}addBullet(t){if(this.bcount>=xe.bullets)return null;let e=this.bullets[this.bcount++];return e.kind=t.kind,e.owner=t.owner,e.x=t.x,e.y=t.y,e.z=t.z,e.vx=t.vx,e.vy=t.vy,e.vz=t.vz,e.left=t.left,e.damage=t.damage,e.radius=t.radius||0,e.knock=t.knock||0,e.pierce=t.pierce||0,e.cluster=!!t.cluster,e.fuse=t.fuse===void 0?-1:t.fuse,e.gravity=t.gravity||0,e.age=0,e.hitA=-1,e.hitB=-1,e.weapon=t.weapon||0,e}removeBullet(t){let e=--this.bcount;if(t!==e){let n=this.bullets[t];this.bullets[t]=this.bullets[e],this.bullets[e]=n}}updateBullets(t){let e=this.world,n=this.zombies,s=this.grid,r=this._hitT,a=this._hitI;for(let o=0;o<this.bcount;o++){let l=this.bullets[o];if(l.age+=t,l.fuse>=0&&(l.fuse-=t,l.fuse<=0)){this.explode(l.x,Math.max(.1,l.y),l.z,l.radius,l.damage,l.knock,l.cluster),this.removeBullet(o),o--;continue}l.gravity>0&&(l.vy-=l.gravity*t);let c=Math.hypot(l.vx,l.vy,l.vz);if(c<1e-6){l.fuse<0&&(this.removeBullet(o),o--);continue}let h=l.vx/c,d=l.vy/c,u=l.vz/c,f=Math.min(c*t,l.left),m=f,_=0,g=e.raycast(l.x,l.y,l.z,h,d,u,f),p=e.hitNx,y=e.hitNy,b=e.hitNz;if(g>=0&&(m=g,_=1),d<-1e-6){let I=-l.y/d;I>=0&&I<m&&(m=I,_=4)}let v=0,S=-1,E=null;if(l.owner<2){let I=l.x+h*f,N=l.z+u*f,F=Math.max(0,Math.floor((Math.min(l.x,I)-1)/2)),P=Math.min(39,Math.floor((Math.max(l.x,I)+1)/2)),H=Math.max(0,Math.floor((Math.min(l.z,N)-1)/2)),X=Math.min(39,Math.floor((Math.max(l.z,N)+1)/2));for(let k=H;k<=X;k++)for(let j=F;j<=P;j++){let V=k*40+j;for(let K=s.start[V],tt=s.start[V+1];K<tt;K++){let wt=s.items[K],Lt=n[wt];if(Lt.state===bt.DYING||Lt.state===bt.SPAWN||Lt.id===l.hitA||Lt.id===l.hitB)continue;let Y=dr(l.x,l.y,l.z,h,d,u,Lt.x,Lt.z,Lt.radius,_e[Lt.type].height);if(Y>=0&&Y<=m&&v<48){let et=v++;for(;et>0&&r[et-1]>Y;)r[et]=r[et-1],a[et]=a[et-1],et--;r[et]=Y,a[et]=wt}}}if(v>0&&r[0]<m&&(m=r[0],_=2),l.kind===Ve.BULLET)for(let k=0;k<this.pcount;k++){let j=this.props[k];if(!j.solid)continue;let V=dr(l.x,l.y,l.z,h,d,u,j.x,j.z,.45,1.2);V>=0&&V<m&&(m=V,_=5,S=k)}}else for(let I of this.ps){if(I.dead)continue;let N=_n((I.x-l.x)*h+(I.z-l.z)*u,0,m),F=l.x+h*N-I.x,P=l.z+u*N-I.z,H=l.y+d*N;F*F+P*P<(ie.radius+.3)**2&&H>=0&&H<=ie.height+.2&&(m=N,_=3,E=I)}let x=l.x+h*m,w=l.y+d*m,C=l.z+u*m,R=Math.hypot(h,u)||1;if(l.kind===Ve.BULLET){let I=!1;for(let N=0;N<v&&!(r[N]>m+1e-4);N++){let F=n[a[N]],P=l.y+d*r[N],H=P>.75*_e[F.type].height;if(this.damageZombie(a[N],l.damage*(H?2:1),h/R,u/R,l.knock,H,P),l.pierce>0)l.pierce--,l.hitA<0?l.hitA=F.id:l.hitB=F.id;else{I=!0;break}}if(I||_===1||_===4||_===5){if(!I){if(_===5&&S>=0){let N=this.props[S];N.hp-=l.damage,N.hp<=0&&N.fuse<0&&(N.fuse=.05)}this.emit({type:"spark",x,y:w,z:C})}this.removeBullet(o),o--;continue}}else if(l.kind===Ve.ROCKET){if(_!==0){this.explode(x,w,C,l.radius,l.damage,l.knock,!1),this.removeBullet(o),o--;continue}}else if(l.kind===Ve.GRENADE||l.kind===Ve.BOMBLET){if(_===2){this.explode(x,w,C,l.radius,l.damage,l.knock,l.cluster),this.removeBullet(o),o--;continue}if(_===4){l.x=x,l.z=C,l.y=.02,l.vy<-2.5?(l.vy=-l.vy*.38,l.vx*=.62,l.vz*=.62,this.emit({type:"bounce",x,z:C})):(l.vy=0,l.vx=0,l.vz=0,l.gravity=0);continue}if(_===1){let I=l.vx*p+l.vy*y+l.vz*b;l.x=x+p*.05,l.y=Math.max(.02,w),l.z=C+b*.05,l.vx=(l.vx-2*I*p)*.55,l.vy=(l.vy-2*I*y)*.55,l.vz=(l.vz-2*I*b)*.55,this.emit({type:"bounce",x,z:C});continue}}else if(l.kind===Ve.FIREBALL){if(_===3){this.damagePlayer(E,l.damage,-h,-u,!1),this.fireImpact(x,C,!1),this.removeBullet(o),o--;continue}if(_===1||_===4){this.fireImpact(x,C,!0),this.removeBullet(o),o--;continue}}l.x+=h*f,l.y+=d*f,l.z+=u*f,l.left-=f,l.left<=1e-6&&(l.kind===Ve.FIREBALL&&this.fireImpact(l.x,l.z,!0),this.removeBullet(o),o--)}}explode(t,e,n,s,r,a,o){this.emit({type:"explosion",x:t,y:e,z:n,r:s});for(let l=0;l<this.zcount;l++){let c=this.zombies[l];if(c.state===bt.DYING)continue;let h=c.x-t,d=c.z-n,u=Math.hypot(h,d);if(u>s+c.radius)continue;let f=Math.max(.3,1-Math.max(0,u-c.radius)/s);this.damageZombie(l,r*f,u>.001?h/u:0,u>.001?d/u:1,a*f,!1,Math.min(e,_e[c.type].height*.6))}for(let l of this.ps){let c=Math.hypot(l.x-t,l.z-n);c<s+ie.radius&&!l.dead&&this.damagePlayer(l,r*Math.max(.3,1-c/s)*.2,t-l.x,n-l.z,!0)}for(let l=0;l<this.pcount;l++){let c=this.props[l];c.kind!==yn.BARREL||c.fuse>=0||Math.hypot(c.x-t,c.z-n)<s+.4&&(c.hp=0,c.fuse=.1+this.rng.next()*.12)}for(let l=this.walls.length-1;l>=0;l--){let c=this.walls[l],h=_n(t,c.cx*2,c.cx*2+2),d=_n(n,c.cz*2,c.cz*2+2);Math.hypot(t-h,n-d)<s*.7&&this.damageWall(c,r*.5)}if(o)for(let l=0;l<4;l++){let c=this.rng.next()*Ta;this.addBullet({kind:Ve.BOMBLET,owner:0,x:t,y:Math.max(.3,e),z:n,vx:Math.cos(c)*5,vy:6,vz:Math.sin(c)*5,left:50,fuse:.6,gravity:18,damage:r*.45,radius:s*.6,knock:a*.6})}}fireImpact(t,e,n){this.emit({type:"fireImpact",x:t,z:e});for(let s=this.walls.length-1;s>=0;s--){let r=this.walls[s];Math.hypot((r.cx+.5)*2-t,(r.cz+.5)*2-e)<2&&this.damageWall(r,220)}for(let s=0;s<this.pcount;s++){let r=this.props[s];r.kind===yn.BARREL&&r.fuse<0&&Math.hypot(r.x-t,r.z-e)<1.8&&(r.hp=0,r.fuse=.15)}if(n)for(let s of this.ps){let r=Math.hypot(s.x-t,s.z-e);r<1.6&&!s.dead&&this.damagePlayer(s,1+7*(1-r/1.6),t-s.x,e-s.z,!1)}}updateProps(t){let e=this.zombies,n=this.grid;for(let s=0;s<this.pcount;s++){let r=this.props[s];if(r.age+=t,r.kind===yn.MINE&&r.fuse<0&&r.age>.6){let a=r.trigger,o=Math.max(0,Math.floor((r.x-a)/2)),l=Math.min(39,Math.floor((r.x+a)/2)),c=Math.max(0,Math.floor((r.z-a)/2)),h=Math.min(39,Math.floor((r.z+a)/2)),d=!1;for(let u=c;u<=h&&!d;u++)for(let f=o;f<=l&&!d;f++){let m=u*40+f;for(let _=n.start[m],g=n.start[m+1];_<g;_++){let p=e[n.items[_]];if(p.state===bt.DYING||p.state===bt.SPAWN)continue;let y=p.x-r.x,b=p.z-r.z,v=a+p.radius;if(y*y+b*b<v*v){d=!0;break}}}d&&(r.fuse=r.delay,this.emit({type:"beep",x:r.x,z:r.z}))}if(r.fuse>=0&&(r.fuse-=t,r.fuse<=0)){let a=r.x,o=r.z,l=r.damage,c=r.radius,h=r.knock,d=r.cluster;this.removeProp(s),s--,this.explode(a,.5,o,c,l,h,d)}}}dropCoins(t,e,n,s){for(let r=0;r<s;r++){let a=Math.max(1,Math.round(n/s));if(this.ccount>=xe.coins){this.coins[this.rng.int(this.ccount)].value+=a;continue}let o=this.coins[this.ccount++],l=this.rng.next()*Ta,c=this.rng.range(1,3.2);o.x=o.ox=t,o.z=o.oz=e,o.y=.6,o.vx=Math.cos(l)*c,o.vz=Math.sin(l)*c,o.vy=this.rng.range(3,6),o.value=a,o.age=0,o.seed=this.rng.next(),o.gravity=18}}updateCoins(t){let e=this.world,n=this.ps,s=this.phase==="wave";for(let r=0;r<this.ccount;r++){let a=this.coins[r];a.age+=t,a.gravity!==0&&(a.vy-=18*t,a.x+=a.vx*t,a.z+=a.vz*t,a.y+=a.vy*t,e.solidAt(a.x,a.z)&&(a.x=a.ox,a.z=a.oz,a.vx=0,a.vz=0),a.y<=0&&(a.y=0,a.vy<-2?(a.vy=-a.vy*.4,a.vx*=.5,a.vz*=.5):(a.vy=0,a.vx=0,a.vz=0,a.gravity=0)));let o=null,l=1/0;for(let d of n){if(d.dead)continue;let u=(d.x-a.x)**2+(d.z-a.z)**2;u<l&&(l=u,o=d)}let c=o?o.x-a.x:0,h=o?o.z-a.z:0;if(o&&(!s||l<o.magnet*o.magnet)&&a.age>.25){let d=Math.sqrt(l)||1e-6,u=(s?11:18)*t;if(u>=d){this.player.money+=a.value,this.player.earned+=a.value,this.emit({type:"coin",value:a.value});let f=--this.ccount;if(r!==f){let m=this.coins[r];this.coins[r]=this.coins[f],this.coins[f]=m}r--;continue}a.x+=c/d*u,a.z+=h/d*u}else if(a.age>45){let d=--this.ccount;if(r!==d){let u=this.coins[r];this.coins[r]=this.coins[d],this.coins[d]=u}r--}}}startWave(){let t=++this.wave,e=c=>Math.max(0,Math.round(c*this.diff.count)),n=[],s=e(8+4*t),r=t>=3?e(2+(t-2)*1.5):0,a=t>=4?e(1+(t-4)/2):0,o=t>=6?e(1+(t-6)/3):0;for(let c=0;c<s;c++)n.push(Kh);for(let c=0;c<r;c++)n.push(Qh);for(let c=0;c<a;c++)n.push(jh);for(let c=0;c<o;c++)n.push(tu);for(let c=n.length-1;c>0;c--){let h=this.rng.int(c+1),d=n[c];n[c]=n[h],n[h]=d}let l=t%xn.bossEvery===0;this.bossMul=l?1+.8*(t/xn.bossEvery-1):1,l&&n.unshift(_s),this.queue=n,this.qi=0,this.spawnT=1,this.phase="wave",this.waveT=0,this.shopReady=!1;for(let c of this.ps)for(let h=0;h<Jt.length;h++)c.owned[h]&&(c.ammo[h]=c.wstats[h].ammoMax);this.emit({type:"waveStart",wave:t,boss:l})}gateDist(t){let e=1/0;for(let n of this.ps)n.dead||(e=Math.min(e,Math.hypot(t.x-n.x,t.z-n.z)));return e}pickGate(t){let e=this.world.gates,n=null,s=-1,r=[];for(let a of e){let o=this.gateDist(a);t?o>s&&(s=o,n=a):o>=14&&r.push(a)}if(t)return n;if(r.length)return r[this.rng.int(r.length)];for(let a of e){let o=this.gateDist(a);o>s&&(s=o,n=a)}return n}updateSpawner(t){if(this.phase!=="wave"||this.qi>=this.queue.length||(this.spawnT-=t,this.spawnT>0))return;let e=Math.min(xe.zombies-8,xn.maxAliveBase+xn.maxAlivePerWave*this.wave);if(this.alive>=e){this.spawnT=.2;return}let n=this.queue[this.qi],s=this.pickGate(n===_s);if(s){let r=n===_s?1:1+this.rng.int(3);for(let a=0;a<r&&this.qi<this.queue.length&&this.alive<e;a++){let o=this.queue[this.qi];if(o===_s&&a>0)break;let l=s.cells[this.rng.int(s.cells.length)],c=this.spawnZombie(o,l.x+this.rng.range(-.5,.5),l.z+this.rng.range(-.5,.5));if(!c)break;this.qi++,o===_s&&(this.boss=c,this.emit({type:"bossSpawn"}))}}this.spawnT=Math.max(.25,.95-.03*this.wave)}checkWaveEnd(){if(this.qi<this.queue.length||this.alive>0){if(this.waveT>300&&this.alive<=12||this.waveT>900)for(let n=0;n<this.zcount;n++)this.zombies[n].state!==bt.DYING&&this.killZombie(this.zombies[n]);return}let t=this.player,e=Math.round((xn.clearBonus+xn.clearBonusPerWave*this.wave)*this.diff.coin);t.money+=e,t.earned+=e,this.phase="cleared",this.phaseT=xn.clearTime,this.emit({type:"waveClear",wave:this.wave,bonus:e})}refreshStats(t=this.player){for(let e=0;e<Jt.length;e++)t.wstats[e]=Jt[e].stats(t.level[e]),t.ammo[e]!==1/0&&t.ammo[e]>t.wstats[e].ammoMax&&(t.ammo[e]=t.wstats[e].ammoMax)}applyPassives(){let t=this.player.passive;for(let e of this.ps)e.passive={...t},e.maxHp=ie.hp+25*t.hp,e.speedMul=1+.05*t.speed,e.magnet=ie.magnet+1.2*t.magnet,e.killHeal=t.killheal}getShop(t=0){let e=t===1&&this.p2?this.p2:this.player,n=Jt.map((a,o)=>{let l=e.owned[o],c=e.level[o],h=l?c<Pi?a.upg*c:0:a.price;return{index:o,id:a.id,name:a.name,icon:a.icon,desc:a.desc,kind:a.kind,owned:l,level:c,maxLevel:Pi,cost:h,affordable:h>0&&this.player.money>=h,stats:e.wstats[o],ammo:e.ammo[o]}}),s=xs.map(a=>{let o=this.player.passive[a.id],l=o<a.max?a.base*(o+1):0;return{id:a.id,name:a.name,desc:a.desc,level:o,maxLevel:a.max,cost:l,affordable:l>0&&this.player.money>=l}}),r=60+15*this.wave;return{money:this.player.money,hp:e.hp,maxHp:e.maxHp,weapons:n,passives:s,medkit:{cost:r,affordable:this.player.money>=r&&e.hp<e.maxHp}}}buy(t,e,n=0){let s=n===1&&this.p2?this.p2:this.player,r=this.player;if(this.phase!=="intermission")return{ok:!1,msg:"\u53EA\u80FD\u5728\u4E24\u6CE2\u4E4B\u95F4\u8D2D\u7269"};if(s.dead)return{ok:!1,msg:"\u5012\u4E0B\u65F6\u4E0D\u80FD\u8D2D\u7269"};let a=0;if(t==="weapon"){let o=e,l=Jt[o];if(!Number.isInteger(o)||!l)return{ok:!1,msg:"\u65E0\u6548\u5546\u54C1"};if(a=s.owned[o]?s.level[o]<Pi?l.upg*s.level[o]:0:l.price,a<=0)return{ok:!1,msg:"\u5DF2\u6EE1\u7EA7"};if(r.money<a)return{ok:!1,msg:"\u91D1\u5E01\u4E0D\u8DB3"};r.money-=a,s.owned[o]?(s.level[o]++,this.refreshStats(s),s.ammo[o]=s.wstats[o].ammoMax):(s.owned[o]=!0,s.level[o]=1,this.refreshStats(s),s.ammo[o]=s.wstats[o].ammoMax,this.switchWeapon(s,o))}else if(t==="passive"){let o=xs.find(c=>c.id===e);if(!o)return{ok:!1,msg:"\u65E0\u6548\u5546\u54C1"};if(a=s.passive[e]<o.max?o.base*(s.passive[e]+1):0,a<=0)return{ok:!1,msg:"\u5DF2\u6EE1\u7EA7"};if(r.money<a)return{ok:!1,msg:"\u91D1\u5E01\u4E0D\u8DB3"};r.money-=a;let l=r.maxHp;r.passive[e]++,this.applyPassives();for(let c of this.ps)c.maxHp>l&&(c.hp+=c.maxHp-l)}else if(t==="medkit"){if(a=60+15*this.wave,s.hp>=s.maxHp)return{ok:!1,msg:"\u751F\u547D\u5DF2\u6EE1"};if(r.money<a)return{ok:!1,msg:"\u91D1\u5E01\u4E0D\u8DB3"};r.money-=a,s.hp=s.maxHp}else return{ok:!1,msg:"\u65E0\u6548\u5546\u54C1"};return this.emit({type:"buy",who:s.who}),{ok:!0,msg:"\u8D2D\u4E70\u6210\u529F"}}serialize(){let t=this.player;return{v:eu,wave:this.wave,money:t.money,hp:t.hp,kills:t.kills,earned:t.earned,time:this.time,difficulty:this.difficulty,owned:t.owned.slice(),level:t.level.slice(),passive:{...t.passive},p2:this.p2?{hp:this.p2.hp,owned:this.p2.owned.slice(),level:this.p2.level.slice()}:null}}applySave(t){if(!t||typeof t!="object"||t.v!==eu)return!1;let e=this.player,n=(r,a,o,l)=>typeof r=="number"&&Number.isFinite(r)?_n(r,o,l):a;if(this.wave=Math.floor(n(t.wave,0,0,9999)),e.money=Math.floor(n(t.money,0,0,1e9)),e.kills=Math.floor(n(t.kills,0,0,1e9)),e.earned=n(t.earned,0,0,1e9),this.time=n(t.time,0,0,1e9),Array.isArray(t.owned)&&Array.isArray(t.level))for(let r=0;r<Jt.length;r++)e.owned[r]=r===0||!!t.owned[r],e.level[r]=Math.floor(n(t.level[r],1,1,Pi));let s=t.passive&&typeof t.passive=="object"?t.passive:{};for(let r of xs)e.passive[r.id]=Math.floor(n(s[r.id],0,0,r.max));if(this.applyPassives(),this.p2&&t.p2&&typeof t.p2=="object"){let r=this.p2;if(Array.isArray(t.p2.owned)&&Array.isArray(t.p2.level))for(let a=0;a<Jt.length;a++)r.owned[a]=a===0||!!t.p2.owned[a],r.level[a]=Math.floor(n(t.p2.level[a],1,1,Pi));r.hp=n(t.p2.hp,r.maxHp,1,r.maxHp)}for(let r of this.ps){this.refreshStats(r);for(let a=0;a<Jt.length;a++)r.ammo[a]=r.wstats[a].ammoMax}return e.hp=n(t.hp,e.maxHp,1,e.maxHp),e.weapon=0,Li(t.difficulty)&&(this.difficulty=t.difficulty,this.diff=ys[t.difficulty]),this.phase="intermission",this.phaseT=xn.breakTime,this.shopReady=this.wave>0,!0}};var nc=[];for(let i=0;i<16;i++)nc.push([Math.cos(i/16*Math.PI*2),Math.sin(i/16*Math.PI*2)]);var Bf=["railgun","rocket","shotgun","uzi","pistol"],kf=["uzi","shotgun","hp","grenade","barrel","speed","mine","rocket","railgun","magnet","charge","wall","killheal"],Ea=class{constructor(){this.tick=0,this.inp=Ss(),this.ax=0,this.ay=0,this.az=0,this.adx=0,this.ady=0,this.adz=1}update(t){let e=this.inp,n=t.player,s=t.world,r=t.zombies;if(this.tick++,e.fire=!1,e.firePressed=!1,e.sprint=!1,e.switchTo=-1,e.cycle=0,e.mx=0,e.mz=0,n.dead)return e;let a=null,o=1/0,l=0;for(let p=0;p<t.zcount;p++){let y=r[p];if(y.state===bt.DYING||y.state===bt.SPAWN)continue;let b=Math.hypot(y.x-n.x,y.z-n.z);b<11&&l++,b<o&&b<45&&s.losClear(n.x,n.z,y.x,y.z)&&(o=b,a=y)}if(a){let p=n.x,y=ie.eye,b=n.z,v=a.x-p,S=_e[a.type].height*.6-y,E=a.z-b,x=Math.hypot(v,S,E)||1;this.ax=p,this.ay=y,this.az=b,this.adx=v/x,this.ady=S/x,this.adz=E/x;let w=o<(t.wstats[n.weapon].range||26)*.85;e.fire=w,w&&!t.wstats[n.weapon].auto&&(e.firePressed=this.tick%4===0)}e.ax=this.ax,e.ay=this.ay,e.az=this.az,e.adx=this.adx,e.ady=this.ady,e.adz=this.adz,this.tick%30===1&&(e.switchTo=this.chooseWeapon(t,o));let c=40-n.x,h=40-n.z,d=null,u=25;for(let p=0;p<t.ccount;p++){let y=t.coins[p],b=Math.hypot(y.x-n.x,y.z-n.z);b<u&&(u=b,d=y)}d&&(c=d.x-n.x,h=d.z-n.z);let f=Math.hypot(c,h)||1;c/=f,h/=f;let m=-1/0,_=0,g=0;for(let p=-1;p<16;p++){let y=p<0?0:nc[p][0],b=p<0?0:nc[p][1],v=n.x+y*1.6,S=n.z+b*1.6;if(p>=0&&s.solidAt(v,S))continue;let E=0;for(let I=0;I<t.zcount;I++){let N=r[I];if(N.state===bt.DYING||N.state===bt.SPAWN)continue;let F=(N.x-v)**2+(N.z-S)**2;F<196&&(E+=1/(F+.5))}let x=Math.floor(v/2),w=Math.floor(S/2),C=0;for(let I=-1;I<=1;I++)for(let N=-1;N<=1;N++)(I||N)&&s.isSolid(x+I,w+N)&&C++;let R=-E*10-C*(l>0?.35:.03)+(y*c+b*h)*(l>0?.15:1.2);p<0&&l>0&&(R-=.6),R>m&&(m=R,_=y,g=b)}return e.mx=_,e.mz=g,e.sprint=l>=3&&n.stamina>30,e}chooseWeapon(t,e){let n=t.player;for(let s of Bf){let r=Jt.findIndex(a=>a.id===s);if(!(!n.owned[r]||n.ammo[r]<=0)&&!(s==="rocket"&&e<8)&&!(s==="shotgun"&&e>10))return r}return 0}shop(t){let e=t.player;for(let n=0;n<60;n++){let s=t.getShop(),r=!1;for(let o of kf){let l=s.weapons.find(h=>h.id===o&&!h.owned);if(l&&l.affordable){t.buy("weapon",l.index),r=!0;break}let c=s.passives.find(h=>h.id===o);if(c&&c.affordable&&(o!=="hp"||e.hp<e.maxHp*.9||e.maxHp<150)){t.buy("passive",o),r=!0;break}}if(r)continue;let a=null;for(let o of s.weapons)o.owned&&o.affordable&&(!a||o.cost<a.cost)&&(a=o);if(a){t.buy("weapon",a.index);continue}break}e.hp<e.maxHp*.5&&t.buy("medkit")}};var re=i=>Math.round(i*100)/100,ui=(i,t,e)=>i<t?t:i>e?e:i,Ce=i=>typeof i=="number"&&Number.isFinite(i),fr=(i,t)=>{if(!Array.isArray(i)||i.length<t)return!1;for(let e=0;e<t;e++)if(!Ce(i[e]))return!1;return!0},Gf=i=>Number.isInteger(i)&&i>=0&&i<_e.length,Hf=i=>Number.isInteger(i)&&i>=0&&i<=4,Vf=new Set(["intermission","wave","cleared","over"]);function Aa(i){let t=new Array(i.zcount);for(let l=0;l<i.zcount;l++){let c=i.zombies[l];t[l]=[c.id,re(c.x),re(c.z),re(c.yaw),c.type,c.state,re(c.t),re(c.phase),c.moving?1:0]}let e=new Array(i.bcount);for(let l=0;l<i.bcount;l++){let c=i.bullets[l];e[l]=[c.kind,re(c.x),re(c.y),re(c.z),re(c.vx),re(c.vy),re(c.vz),re(c.age)]}let n=new Array(i.ccount);for(let l=0;l<i.ccount;l++){let c=i.coins[l];n[l]=[re(c.x),re(c.y),re(c.z),c.value,re(c.age),c.seed]}let s=new Array(i.pcount);for(let l=0;l<i.pcount;l++){let c=i.props[l];s[l]=[c.id,c.kind,re(c.x),re(c.z),re(c.fuse),re(c.age)]}let r=i.walls.map(l=>[l.cx,l.cz,Math.round(l.hp),l.maxHp]),a=i.ps.map(l=>({x:re(l.x),z:re(l.z),yaw:re(l.yaw),hp:re(l.hp),maxHp:l.maxHp,st:Math.round(l.stamina),w:l.weapon,rec:re(l.recoil),ch:re(l.charge),spr:l.sprinting?1:0,mov:l.moving?1:0,walk:re(l.walk),dead:l.dead?1:0,inv:re(l.invuln),rt:re(l.respawnT),owned:l.owned,level:l.level,ammo:l.ammo.map(c=>c===1/0?-1:c),skin:l.skin,gun:l.gun})),o=i.boss;return{v:1,t:re(i.time),wave:i.wave,phase:i.phase,phaseT:re(i.phaseT),waveT:re(i.waveT),alive:i.alive,rem:i.remaining,ready:i.shopReady?1:0,money:i.player.money,earned:i.player.earned,kills:i.player.kills,diff:i.difficulty,pas:{...i.player.passive},boss:o&&o.state!==bt.DYING?[o.id,re(o.hp),o.maxHp]:null,zs:t,bs:e,cs:n,ps:s,ws:r,pl:a}}function iu(i,t){if(!t||t.v!==1||!Array.isArray(t.zs)||!Array.isArray(t.pl)||t.pl.length<1||t.pl.length>2||!Array.isArray(t.bs)||!Array.isArray(t.cs)||!Array.isArray(t.ps)||!Array.isArray(t.ws)||t.zs.length>i.zombies.length||t.bs.length>i.bullets.length||t.cs.length>i.coins.length||t.ps.length>i.props.length||t.ws.length>xe.walls||!t.zs.every(a=>Array.isArray(a)&&a.length>=9&&Ce(a[1])&&Ce(a[2])&&Gf(a[4]))||!t.bs.every(a=>fr(a,8)&&Hf(a[0]))||!t.cs.every(a=>fr(a,6))||!t.ps.every(a=>fr(a,6)&&Number.isInteger(a[1])&&a[1]>=0&&a[1]<=2)||!t.ws.every(a=>fr(a,4)&&Number.isInteger(a[0])&&Number.isInteger(a[1])&&a[0]>=0&&a[0]<40&&a[1]>=0&&a[1]<40)||!t.pl.every(a=>a&&typeof a=="object"&&Ce(a.x)&&Ce(a.z)&&Ce(a.yaw)&&Ce(a.hp)&&Ce(a.maxHp)&&Ce(a.st)&&Ce(a.rec)&&Ce(a.ch)&&Ce(a.walk)&&Ce(a.inv)&&(a.rt===void 0||Ce(a.rt))&&(a.rt===void 0||a.rt>=0)&&Number.isInteger(a.w)&&a.w>=0&&a.w<Jt.length&&Array.isArray(a.owned)&&a.owned.length===Jt.length&&a.owned.every(o=>typeof o=="boolean")&&Array.isArray(a.level)&&a.level.length===Jt.length&&a.level.every(o=>Number.isInteger(o)&&o>=1&&o<=Pi)&&Array.isArray(a.ammo)&&a.ammo.length===Jt.length&&a.ammo.every(o=>o===-1||Number.isInteger(o)&&o>=0)&&Number.isInteger(a.skin)&&a.skin>=0&&a.skin<un.length&&Number.isInteger(a.gun)&&a.gun>=0&&a.gun<ze.length)||!Ce(t.t)||!Ce(t.phaseT)||!Ce(t.waveT)||!Ce(t.money)||!Ce(t.earned)||!Ce(t.kills)||!Number.isInteger(t.wave)||t.wave<0||!Li(t.diff)||!Vf.has(t.phase)||!Number.isInteger(t.alive)||t.alive<0||t.alive>i.zombies.length||!Number.isInteger(t.rem)||t.rem<t.alive||t.rem>1e5||t.boss!==null&&t.boss!==void 0&&!fr(t.boss,3)||t.t<i.time-1e-6)return!1;let e=new Map;for(let a=0;a<i.zcount;a++){let o=i.zombies[a];e.set(o.id,o)}let n=0,s=null;for(let a of t.zs){if(n>=i.zombies.length||!Array.isArray(a)||!_e[a[4]])break;let o=i.zombies[n++],l=e.get(a[0]),c=_e[a[4]];o.id=a[0],o.px=l?l.tx:a[1],o.pz=l?l.tz:a[2],o.tx=a[1],o.tz=a[2],o.x=o.px,o.z=o.pz,o.yaw=a[3],o.type=a[4],o.state=a[5],o.t=a[6],o.phase=a[7],o.moving=!!a[8],o.flash=0,o.hp=1,o.maxHp=1,o.radius=c.radius,o.heavy=!!c.heavy,t.boss&&t.boss[0]===a[0]&&(s=o,o.hp=t.boss[1],o.maxHp=t.boss[2])}i.zcount=n,i.alive=t.alive,i.boss=s,i.remoteRemaining=t.rem,i.queue=[],i.qi=0;let r=0;for(let a of t.bs){if(r>=i.bullets.length)break;let o=i.bullets[r++];o.kind=a[0],o.x=a[1],o.y=a[2],o.z=a[3],o.vx=a[4],o.vy=a[5],o.vz=a[6],o.age=a[7]}i.bcount=r,r=0;for(let a of t.cs){if(r>=i.coins.length)break;let o=i.coins[r++];o.x=a[0],o.y=a[1],o.z=a[2],o.value=a[3],o.age=a[4],o.seed=a[5],o.gravity=0,o.vx=0,o.vy=0,o.vz=0}i.ccount=r,r=0;for(let a of t.ps){if(r>=i.props.length)break;let o=i.props[r++];o.id=a[0],o.kind=a[1],o.x=a[2],o.z=a[3],o.fuse=a[4],o.age=a[5],o.solid=a[1]===0}i.pcount=r;for(let a of i.walls)i.world.clearWall(a.cx,a.cz);i.walls=t.ws.map(a=>({cx:a[0],cz:a[1],hp:a[2],maxHp:a[3]}));for(let a of i.walls)i.world.setWall(a.cx,a.cz,1);for(let a=0;a<t.pl.length;a++){let o=t.pl[a],l=a===0?i.player:i.p2||i.enableCoop();l.px=l.tx===void 0?o.x:l.tx,l.pz=l.tz===void 0?o.z:l.tz,l.tx=o.x,l.tz=o.z,l.x=l.px,l.z=l.pz,l.yaw=o.yaw,l.hp=o.hp,l.maxHp=o.maxHp,l.stamina=o.st,l.weapon=o.w,l.recoil=o.rec,l.charge=o.ch,l.sprinting=!!o.spr,l.moving=!!o.mov,l.walk=o.walk,l.dead=!!o.dead,l.invuln=o.inv,l.respawnT=Number.isFinite(o.rt)?Math.max(0,o.rt):0,l.owned=o.owned.slice(),l.level=o.level.slice(),l.ammo=o.ammo.map(c=>c<0?1/0:c),l.wstats=Jt.map((c,h)=>c.stats(l.level[h])),l.skin=o.skin|0,l.gun=o.gun|0}if(t.pl.length<2&&i.p2&&(i.p2=null,i.ps=[i.player]),i.time=t.t,i.wave=t.wave,i.phase=t.phase,i.phaseT=t.phaseT,i.waveT=t.waveT,i.shopReady=!!t.ready,i.player.money=t.money,i.player.earned=t.earned,i.player.kills=t.kills,t.pas&&typeof t.pas=="object")for(let a of i.ps)for(let o of xs){let l=t.pas[o.id];a.passive[o.id]=typeof l=="number"&&Number.isFinite(l)?Math.floor(ui(l,0,o.max)):0}return Li(t.diff)&&(i.difficulty=t.diff,i.diff=ys[t.diff]),!0}function su(i,t){if(!Array.isArray(t)||t.length<13)return!1;for(let a=0;a<13;a++)if(!Number.isFinite(t[a]))return!1;let e=ui(t[8],-1,1),n=ui(t[9],-1,1),s=ui(t[10],-1,1),r=Math.hypot(e,n,s);return r>1e-6?(i.mx=ui(t[0],-1,1),i.mz=ui(t[1],-1,1),i.sprint=!!t[2],i.fire=!!t[3],i.firePressed=i.firePressed||!!t[4],i.ax=ui(t[5],-2,82),i.ay=ui(t[6],-2,12),i.az=ui(t[7],-2,82),i.adx=e/r,i.ady=n/r,i.adz=s/r,t[11]>=0&&(i.switchTo=t[11]|0),t[12]&&(i.cycle=t[12]>0?1:-1),i.detonate=i.detonate||!!(t.length>13&&t[13]),!0):!1}function ru(i,t){for(let e=0;e<i.zcount;e++){let n=i.zombies[e];n.x=n.px+(n.tx-n.px)*t,n.z=n.pz+(n.tz-n.pz)*t}for(let e of i.ps)e.x=e.px+(e.tx-e.px)*t,e.z=e.pz+(e.tz-e.pz)*t}var Wf=[{urls:"stun:stun.l.google.com:19302"}],gr=class{constructor(t){this.h=t,this.role=null,this.room="",this.ws=null,this.pc=null,this.ctrl=null,this.state=null,this.open=!1,this.closed=!1,this.pending=[],this.iceOverride=t.ice||null,this.key="",this.token="",this.tries=0,this.watch=null,this.blip=null,this.refresh=null,this.sigQ=Promise.resolve();try{this.key=new URLSearchParams(location.search).get("key")||""}catch{}}static supported(){return typeof WebSocket<"u"&&typeof RTCPeerConnection<"u"&&/^https?:$/.test(location.protocol)}connect(t,e){this.role=t,this.room=e||"",this.token="";let n=location.protocol==="https:"?"wss":"ws",s;try{s=new WebSocket(`${n}://${location.host}/ws?role=${t}&room=${encodeURIComponent(this.room)}${this.key?"&key="+encodeURIComponent(this.key):""}`)}catch{this.fail("\u65E0\u6CD5\u8FDE\u63A5\u4FE1\u4EE4\u670D\u52A1\u5668");return}this.ws=s,s.onopen=()=>this.h.onStatus("\u6B63\u5728\u8FDE\u63A5\u670D\u52A1\u5668\u2026"),s.onerror=()=>{this.open||this.fail("\u4FE1\u4EE4\u670D\u52A1\u5668\u8FDE\u63A5\u5931\u8D25")},s.onclose=()=>{this.open||this.fail("\u4E0E\u4FE1\u4EE4\u670D\u52A1\u5668\u7684\u8FDE\u63A5\u5DF2\u65AD\u5F00")},s.onmessage=r=>{this.sigQ=this.sigQ.then(()=>this.onSignal(r.data)).catch(a=>{this.fail("\u5EFA\u7ACB\u8FDE\u63A5\u5931\u8D25\uFF1A"+(a&&a.message?a.message:a))})}}send(t){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}async onSignal(t){if(this.closed)return;let e;try{e=JSON.parse(t)}catch{return}if(e.sys==="room"){this.room=e.code,this.token=typeof e.token=="string"?e.token:"",this.h.onStatus(this.role==="host"?`\u623F\u95F4\u53F7\uFF1A${e.code}\u3000\u7B49\u5F85\u961F\u53CB\u52A0\u5165\u2026`:`\u5DF2\u52A0\u5165\u623F\u95F4 ${e.code}\uFF0C\u6B63\u5728\u8FDE\u63A5\u623F\u4E3B\u2026`);return}if(e.sys==="joined"){this.h.onStatus(`\u961F\u53CB\u5DF2\u52A0\u5165\uFF08\u623F\u95F4 ${this.room}\uFF09\uFF0C\u6B63\u5728\u5EFA\u7ACB\u70B9\u5BF9\u70B9\u8FDE\u63A5\u2026`),await this.startOffer();return}if(e.sys==="gone"){this.open||this.fail("\u5BF9\u65B9\u5DF2\u79BB\u5F00");return}if(e.sys==="error"||e.sys==="full"){this.fail(e.msg||"\u65E0\u6CD5\u52A0\u5165\u623F\u95F4");return}if(!(!e.sdp&&!e.cand)&&!(this.role==="host"&&!this.pc)){if(e.sdp&&e.sdp.type==="offer"&&this.pc&&this.dropPc(),await this.ensurePc(),e.sdp){try{await this.pc.setRemoteDescription(e.sdp)}catch{return}for(let n of this.pending)try{await this.pc.addIceCandidate(n)}catch{}if(this.pending.length=0,e.sdp.type==="offer"){let n=await this.pc.createAnswer();await this.pc.setLocalDescription(n),this.send({sdp:this.pc.localDescription}),this.armWatch()}}else if(e.cand)if(this.pc.remoteDescription)try{await this.pc.addIceCandidate(e.cand)}catch{}else this.pending.length<100&&this.pending.push(e.cand)}}armWatch(){clearTimeout(this.watch),this.watch=setTimeout(()=>{this.watch=null,!this.open&&!this.closed&&this.retry("\u8FDE\u63A5\u8D85\u65F6")},12e3)}retry(t){if(!(this.closed||this.open)){if(this.tries>=3||!this.ws||this.ws.readyState!==1){this.fail(t);return}this.tries++,this.h.onStatus(`${t}\uFF0C\u6B63\u5728\u91CD\u8BD5\uFF08\u7B2C ${this.tries} \u6B21\uFF09\u2026`),this.dropPc(),this.role==="host"?setTimeout(()=>{!this.closed&&!this.open&&!this.pc&&this.startOffer().catch(e=>this.fail("\u5EFA\u7ACB\u8FDE\u63A5\u5931\u8D25\uFF1A"+e.message))},1500):this.watch=setTimeout(()=>{this.watch=null,!this.open&&!this.closed&&!this.pc&&this.retry("\u7B49\u5F85\u623F\u4E3B\u91CD\u8FDE\u8D85\u65F6")},2e4)}}dropPc(){clearTimeout(this.watch),this.watch=null;try{this.pc&&this.pc.close()}catch{}this.pc=this.ctrl=this.state=null,this.pending.length=0}async ensurePc(){if(!this.pc){let t=await this.fetchIce();this.pc=new RTCPeerConnection({iceServers:t.servers,iceTransportPolicy:t.policy||"all"}),this.bind(this.pc)}return this.pc}async fetchIce(){if(this.iceOverride)return this.iceOverride;try{let t=await fetch(`/ice?room=${encodeURIComponent(this.room)}${this.token?"&token="+encodeURIComponent(this.token):""}${this.key?"&key="+encodeURIComponent(this.key):""}`,{cache:"no-store"});if(t.ok){let e=await t.json();if(e&&Array.isArray(e.iceServers)&&e.iceServers.length)return{servers:e.iceServers,policy:"all"}}}catch{}return{servers:Wf,policy:"all"}}async path(){if(!this.pc||!this.pc.getStats)return null;try{let t=await this.pc.getStats(),e=new Map,n=null;if(t.forEach(a=>{(a.type==="local-candidate"||a.type==="remote-candidate")&&e.set(a.id,a),a.type==="candidate-pair"&&(a.state==="succeeded"||a.nominated)&&(!n||a.nominated)&&(n=a)}),!n)return null;let s=e.get(n.localCandidateId),r=e.get(n.remoteCandidateId);return{local:s?s.candidateType:"?",remote:r?r.candidateType:"?",protocol:s?s.protocol:"?",rtt:n.currentRoundTripTime}}catch{return null}}async startOffer(){let t=await this.ensurePc();this.ctrl=t.createDataChannel("ctrl",{ordered:!0}),this.state=t.createDataChannel("state",{ordered:!1,maxRetransmits:0}),this.bind(t);let e=await t.createOffer();await t.setLocalDescription(e),this.send({sdp:t.localDescription}),this.armWatch()}bind(t){t.onicecandidate=e=>{e.candidate&&this.send({cand:e.candidate})},t.onconnectionstatechange=()=>{if(t!==this.pc)return;let e=t.connectionState;if(e==="connected"){clearTimeout(this.blip),this.blip=null;return}if(e==="failed"||e==="closed")!this.open&&e==="failed"?this.retry("\u4E0E\u961F\u53CB\u7684\u8FDE\u63A5\u4E2D\u65AD"):this.fail("\u4E0E\u961F\u53CB\u7684\u8FDE\u63A5\u5DF2\u65AD\u5F00");else if(e==="disconnected"){if(!this.open){this.retry("\u4E0E\u961F\u53CB\u7684\u8FDE\u63A5\u4E2D\u65AD");return}clearTimeout(this.blip),this.blip=setTimeout(()=>{this.blip=null,this.pc===t&&t.connectionState!=="connected"&&this.fail("\u4E0E\u961F\u53CB\u7684\u8FDE\u63A5\u5DF2\u65AD\u5F00")},8e3)}},t.ondatachannel=e=>{e.channel.label==="ctrl"?this.ctrl=e.channel:this.state=e.channel,this.bindChannel(e.channel)};for(let e of[this.ctrl,this.state])e&&this.bindChannel(e)}bindChannel(t){t.onopen=()=>{t===this.ctrl&&(this.open=!0,this.tries=0,clearTimeout(this.watch),this.watch=null,this.h.onOpen(),clearInterval(this.refresh),this.refresh=setInterval(()=>{this.refreshIce()},3e5))},t.onclose=()=>{t===this.ctrl&&this.fail("\u4E0E\u961F\u53CB\u7684\u8FDE\u63A5\u5DF2\u65AD\u5F00")},t.onmessage=e=>{if(t===this.state){this.h.onState(e.data);return}let n;try{n=JSON.parse(e.data)}catch{return}this.h.onCtrl(n)}}async refreshIce(){if(this.closed||!this.pc)return;let t=await this.fetchIce();if(!(this.closed||!this.pc))try{this.pc.setConfiguration({iceServers:t.servers,iceTransportPolicy:t.policy||"all"})}catch{}}sendCtrl(t){this.ctrl&&this.ctrl.readyState==="open"&&this.ctrl.send(JSON.stringify(t))}sendState(t){this.state&&this.state.readyState==="open"&&this.state.bufferedAmount<65536&&this.state.send(JSON.stringify(t))}fail(t){this.closed||(this.closed=!0,this.cleanup(),this.h.onClose(t))}close(){this.closed||(this.closed=!0,this.cleanup())}cleanup(){this.open=!1,clearTimeout(this.watch),clearTimeout(this.blip),clearInterval(this.refresh),this.watch=this.blip=this.refresh=null;try{this.pc&&this.pc.close()}catch{}try{this.ws&&this.ws.close()}catch{}this.pc=this.ws=this.ctrl=this.state=null}};var Nu=0,Dc=1,Du=2;var Zr=1,Uu=2,Ys=3,qi=0,ln=1,ti=2,as=0,$s=1,Yi=2,Uc=3,Fc=4,Fu=5;var os=100,Ou=101,zu=102,Bu=103,ku=104,Gu=200,Hu=201,Vu=202,Wu=203,Oc=204,zc=205,Xu=206,qu=207,Yu=208,$u=209,Zu=210,Ju=211,Ku=212,Qu=213,ju=214,ja=0,to=1,eo=2,zs=3,no=4,io=5,so=6,ro=7,Io=0,td=1,ed=2,ei=0,Bc=1,kc=2,Gc=3,Hc=4,Vc=5,Wc=6,Xc=7;var qc=300,ls=301,Zs=302,Po=303,Lo=304,Bs=1e3,Zn=1001,ao=1002,ke=1003,nd=1004;var Jr=1005;var We=1006,No=1007;var Hn=1008;var mn=1009,Yc=1010,$c=1011,Js=1012,Do=1013,Vn=1014,Dn=1015,Wn=1016,Uo=1017,Fo=1018,cs=1020,Zc=35902,Jc=35899,Kc=1021,Qc=1022,Xn=1023,_i=1026,bi=1027,Oo=1028,zo=1029,$i=1030,Bo=1031;var ko=1033,Kr=33776,Qr=33777,jr=33778,ta=33779,Go=35840,Ho=35841,Vo=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,$o=37488,Zo=37489,ea=37490,Jo=37491,Ko=37808,Qo=37809,jo=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,dl=36494,fl=36495,pl=36283,ml=36284,na=36285,gl=36286;var wr=2300,oo=2301,Ka=2302,Tc=2303,Ec=2400,Ac=2401,Rc=2402;var id=3200;var xl=0,sd=1,wi="",an="srgb",Tr="srgb-linear",Er="linear",ce="srgb";var Qa=7680;var rd=519,ad=512,od=513,ld=514,jc=515,cd=516,hd=517,th=518,eh=519,ud=35044,_l=35048;var nh="300 es",Nn=2e3,ks=2001;function Xf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){let i=Ar("canvas");return i.style.display="block",i}var au={},Gs=null;function ih(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function fd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=fd(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=fd(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function br(...i){let t=i.join(" ");t in au||(au[t]=!0,Ot(...i))}function pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var md={[ja]:ja,[eo]:so,[no]:no,[zs]:io,[to]:to,[so]:eo,[ro]:ro,[io]:zs},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,lo=180/Math.PI;function ia(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Yf(i,t){return(i%t+t)%t}function sc(i,t,e){return(1-e)*i+e*t}function gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $f(i,t){if(t.constructor===Float32Array)return i;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zf(i,t){if(t.constructor===Float32Array)return i;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ch=class ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;var qt=ch,Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*_;g<0&&(u=-u,f=-f,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);p=Math.sin(p*y)/b,o=Math.sin(o*y)/b,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var B=hh,rc=new B,ou=new Kn,uh=class uh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],y=s[1],b=s[4],v=s[7],S=s[2],E=s[5],x=s[8];return r[0]=a*_+o*y+l*S,r[3]=a*g+o*b+l*E,r[6]=a*p+o*v+l*x,r[1]=c*_+h*y+d*S,r[4]=c*g+h*b+d*E,r[7]=c*p+h*v+d*x,r[2]=u*_+f*y+m*S,r[5]=u*g+f*b+m*E,r[8]=u*p+f*v+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;var Bt=uh,ac=new Bt,lu=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jf(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var ee=Jf();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=Ar("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kf=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ia(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Qf=0,lc=new B,on=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=We,a=Hn,o=Xn,l=mn,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=ia(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=qc;on.DEFAULT_ANISOTROPY=1;var dh=class dh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(f+1)/2,S=(p+1)/2,E=(h+u)/4,x=(d+_)/4,w=(m+g)/4;return b>v&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=x/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;var be=dh,ho=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Co=class Co{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,_,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Co().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jf,t,tp)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Di.crossVectors(n,vn),Di.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Di.crossVectors(n,vn)),Di.normalize(),Ra.crossVectors(vn,Di),s[0]=Di.x,s[4]=Ra.x,s[8]=vn.x,s[1]=Di.y,s[5]=Ra.y,s[9]=vn.y,s[2]=Di.z,s[6]=Ra.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],y=n[3],b=n[7],v=n[11],S=n[15],E=s[0],x=s[4],w=s[8],C=s[12],R=s[1],I=s[5],N=s[9],F=s[13],P=s[2],H=s[6],X=s[10],k=s[14],j=s[3],V=s[7],K=s[11],tt=s[15];return r[0]=a*E+o*R+l*P+c*j,r[4]=a*x+o*I+l*H+c*V,r[8]=a*w+o*N+l*X+c*K,r[12]=a*C+o*F+l*k+c*tt,r[1]=h*E+d*R+u*P+f*j,r[5]=h*x+d*I+u*H+f*V,r[9]=h*w+d*N+u*X+f*K,r[13]=h*C+d*F+u*k+f*tt,r[2]=m*E+_*R+g*P+p*j,r[6]=m*x+_*I+g*H+p*V,r[10]=m*w+_*N+g*X+p*K,r[14]=m*C+_*F+g*k+p*tt,r[3]=y*E+b*R+v*P+S*j,r[7]=y*x+b*I+v*H+S*V,r[11]=y*w+b*N+v*X+S*K,r[15]=y*C+b*F+v*k+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15],y=l*f-c*u,b=o*f-c*d,v=o*u-l*d,S=a*f-c*h,E=a*u-l*h,x=a*d-o*h;return e*(_*y-g*b+p*v)-n*(m*y-g*S+p*E)+s*(m*b-_*S+p*x)-r*(m*v-_*E+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],y=e*o-n*a,b=e*l-s*a,v=e*c-r*a,S=n*l-s*o,E=n*c-r*o,x=s*c-r*l,w=h*_-d*m,C=h*g-u*m,R=h*p-f*m,I=d*g-u*_,N=d*p-f*_,F=u*p-f*g,P=y*F-b*N+v*I+S*R-E*C+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return t[0]=(o*F-l*N+c*I)*H,t[1]=(s*N-n*F-r*I)*H,t[2]=(_*x-g*E+p*S)*H,t[3]=(u*E-d*x-f*S)*H,t[4]=(l*R-a*F-c*C)*H,t[5]=(e*F-s*R+r*C)*H,t[6]=(g*v-m*x-p*b)*H,t[7]=(h*x-u*v+f*b)*H,t[8]=(a*N-o*R+c*w)*H,t[9]=(n*R-e*N-r*w)*H,t[10]=(m*E-_*v+p*y)*H,t[11]=(d*v-h*E-f*y)*H,t[12]=(o*C-a*I-l*w)*H,t[13]=(e*I-n*C+s*w)*H,t[14]=(_*b-m*S-g*y)*H,t[15]=(h*S-d*b+u*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,_=a*h,g=a*d,p=o*d,y=l*c,b=l*h,v=l*d,S=n.x,E=n.y,x=n.z;return s[0]=(1-(_+p))*S,s[1]=(f+v)*S,s[2]=(m-b)*S,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(u+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+b)*x,s[9]=(g-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,h=1/o,d=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Nn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ks)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Nn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===ks)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Co.prototype.isMatrix4=!0;var de=Co,ws=new B,On=new de,jf=new B(0,0,0),tp=new B(1,1,1),Di=new B,Ra=new B,vn=new B,hu=new de,uu=new Kn,yi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ep=0,du=new B,Ts=new Kn,di=new de,Ca=new B,xr=new B,np=new B,ip=new Kn,fu=new B(1,0,0),pu=new B(0,1,0),mu=new B(0,0,1),gu={type:"added"},sp={type:"removed"},Es={type:"childadded",child:null},cc={type:"childremoved",child:null},Xe=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new yi,n=new Kn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Bt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return du.copy(t).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(xr,Ca,this.up):di.lookAt(Ca,xr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(di),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Es.child=t,this.dispatchEvent(Es),Es.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sp),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new B(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},rp={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Yf(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hc(a,r,t+1/3),this.g=hc(a,r,t),this.b=hc(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ee.workingToColorSpace(tn.copy(this),t),Math.round(ne(tn.r*255,0,255))*65536+Math.round(ne(tn.g*255,0,255))*256+Math.round(ne(tn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=an){ee.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Ia);let n=sc(Ui.h,Ia.h,e),s=sc(Ui.s,Ia.s,e),r=sc(Ui.l,Ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Vt;Vt.NAMES=xd;var Ir=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Pr=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new B,fi=new B,uc=new B,pi=new B,As=new B,Rs=new B,xu=new B,dc=new B,fc=new B,pc=new B,mc=new be,gc=new be,xc=new be,Bi=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),fi.subVectors(n,e),uc.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(fi),l=zn.dot(uc),c=fi.dot(fi),h=fi.dot(uc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(xc,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),fi.subVectors(t,e),zn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),zn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,n),Rs.subVectors(r,n),dc.subVectors(t,n);let l=As.dot(dc),c=Rs.dot(dc);if(l<=0&&c<=0)return e.copy(n);fc.subVectors(t,s);let h=As.dot(fc),d=Rs.dot(fc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(As,a);pc.subVectors(t,r);let f=As.dot(pc),m=Rs.dot(pc);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Rs,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return xu.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(xu,o);let p=1/(g+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(As,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),La.subVectors(this.max,_r),Cs.subVectors(t.a,_r),Is.subVectors(t.b,_r),Ps.subVectors(t.c,_r),Fi.subVectors(Is,Cs),Oi.subVectors(Ps,Is),ji.subVectors(Cs,Ps);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-ji.z,ji.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,ji.z,0,-ji.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-ji.y,ji.x,0];return!_c(e,Cs,Is,Ps,La)||(e=[1,0,0,0,1,0,0,0,1],!_c(e,Cs,Is,Ps,La))?!1:(Na.crossVectors(Fi,Oi),e=[Na.x,Na.y,Na.z],_c(e,Cs,Is,Ps,La))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new B,new B,new B,new B,new B,new B,new B,new B],Bn=new B,Pa=new Qn,Cs=new B,Is=new B,Ps=new B,Fi=new B,Oi=new B,ji=new B,_r=new B,La=new B,Na=new B,ts=new B;function _c(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ie=new B,Da=new qt,ap=0,dn=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ud,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zf(t,this.array)}};var Lr=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},op=new Qn,yr=new B,yc=new B,vi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(yc)),this.expandByPoint(yr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lp=0,Ln=new de,vc=new Xe,Ls=new B,Mn=new Qn,vr=new Qn,Be=new B,qe=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xf(t)?Nr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(Mn.min,vr.min),Mn.expandByPoint(Be),Be.addVectors(Mn.max,vr.max),Mn.expandByPoint(Be)):(Mn.expandByPoint(vr.min),Mn.expandByPoint(vr.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Be.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(t,c),Be.add(Ls)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new B,l[C]=new B;let h=new B,d=new B,u=new B,f=new qt,m=new qt,_=new qt,g=new B,p=new B;function y(C,R,I){c[C]=c[R]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,I),d.sub(h),u.sub(h),m.sub(f),_.sub(f);let N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(N),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(N),o[C].add(g),o[R].add(g),o[I].add(g),l[C].add(p),l[R].add(p),l[I].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,R=b.length;C<R;++C){let I=b[C],N=I.start,F=I.count;for(let P=N,H=N+F;P<H;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new B,S=new B,E=new B,x=new B;function w(C){E.fromBufferAttribute(s,C),x.copy(E);let R=o[C];v.copy(R),v.sub(E.multiplyScalar(E.dot(R))).normalize(),S.crossVectors(x,R);let N=S.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,N)}for(let C=0,R=n.count;C<R;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new dn(u,h,d)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mc=new B,cp=new B,hp=new Bt,kn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mc.subVectors(n,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hp.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},up=0,Mi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=$s,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=zc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new B,Sc=new B,Ua=new B,Fa=new B,Dr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sc.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Fa.copy(this.origin).sub(Sc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ua),o=Fa.dot(this.direction),l=-Fa.dot(Ua),c=Fa.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sc).addScaledVector(Ua,u),f}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,p=n.x-a.x,y=n.y-a.y,b=n.z-a.z,v=Math.abs(l),S=Math.abs(c),E=Math.abs(h),x,w,C,R,I,N,F,P,H,X,k,j;if(v>=S&&v>=E?(C=l,N=d,H=m,j=p,l>=0?(x=c,w=h,R=u,I=f,F=_,P=g,X=y,k=b):(x=h,w=c,R=f,I=u,F=g,P=_,X=b,k=y)):S>=E?(C=c,N=u,H=_,j=y,c>=0?(x=h,w=l,R=f,I=d,F=g,P=m,X=b,k=p):(x=l,w=h,R=d,I=f,F=m,P=g,X=p,k=b)):(C=h,N=f,H=g,j=b,h>=0?(x=l,w=c,R=d,I=u,F=m,P=_,X=p,k=y):(x=c,w=l,R=u,I=d,F=_,P=m,X=y,k=p)),C===0)return null;let V=x/C,K=w/C,tt=1/C,wt=R-V*N,Lt=I-K*N,Y=F-V*H,et=P-K*H,yt=X-V*j,Nt=k-K*j,vt=yt*et-Nt*Y,Ht=wt*Nt-Lt*yt,Ae=Y*Lt-et*wt;if(s){if(vt<0||Ht<0||Ae<0)return null}else if((vt<0||Ht<0||Ae<0)&&(vt>0||Ht>0||Ae>0))return null;let Ft=vt+Ht+Ae;if(Ft===0)return null;let he=tt*(vt*N+Ht*H+Ae*j);return(Ft>0?he<0:he>0)?null:this.at(he/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new de,es=new Dr,Oa=new vi,yu=new B,za=new B,Ba=new B,ka=new B,bc=new B,Ga=new B,vu=new B,Ha=new B,we=class extends Xe{constructor(t=new qe,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(bc.fromBufferAttribute(d,t),a?Ga.addScaledVector(bc,h):Ga.addScaledVector(bc.sub(e),h))}e.add(Ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Oa.containsPoint(es.origin)===!1&&(es.intersectSphere(Oa,yu)===null||es.origin.distanceToSquared(yu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),es.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=b;v<S;v+=3){let E=o.getX(v),x=o.getX(v+1),w=o.getX(v+2);s=Va(this,p,t,n,c,h,d,E,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let y=o.getX(g),b=o.getX(g+1),v=o.getX(g+2);s=Va(this,a,t,n,c,h,d,y,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=b;v<S;v+=3){let E=v,x=v+1,w=v+2;s=Va(this,p,t,n,c,h,d,E,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let y=g,b=g+1,v=g+2;s=Va(this,a,t,n,c,h,d,y,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function dp(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qi,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ha);return c<e.near||c>e.far?null:{distance:c,point:Ha.clone(),object:i}}function Va(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,za),i.getVertexPosition(l,Ba),i.getVertexPosition(c,ka);let h=dp(i,t,e,n,za,Ba,ka,vu);if(h){let d=new B;Bi.getBarycoord(vu,za,Ba,ka,d),s&&(h.uv=Bi.getInterpolatedAttribute(s,o,l,c,d,new qt)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,o,l,c,d,new qt)),a&&(h.normal=Bi.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Bi.getNormal(za,Ba,ka,u.normal),h.face=u,h.barycoord=d}return h}var Ur=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ke,h=ke,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new de,Mu=new de,Wa=[],Su=new Qn,fp=new de,Mr=new we,Sr=new vi,Fr=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Su.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Sr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Mu.multiplyMatrices(n,Ns),Mr.matrixWorld=Mu,Mr.raycast(t,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Oo,Dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ns=new vi,pp=new qt(.5,.5),Xa=new B,ki=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],y=r[12],b=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,p-m,S-y).normalize(),s[1].setComponents(c+a,f+h,p+m,S+y).normalize(),s[2].setComponents(c+o,f+d,p+_,S+b).normalize(),s[3].setComponents(c-o,f-d,p-_,S-b).normalize(),n)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,f-u,p-g,S-v).normalize();else if(s[4].setComponents(c-l,f-u,p-g,S-v).normalize(),e===Nn)s[5].setComponents(c+l,f+u,p+g,S+v).normalize();else if(e===ks)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=pp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new de,fo=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ws=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new de,Cc=new Dr,qa=new vi,Ya=new B,Or=class extends Xe{constructor(t=new qe,e=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,t.ray.intersectsSphere(qa)===!1)return;wu.copy(s).invert(),Cc.copy(t.ray).applyMatrix4(wu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,_=f;m<_;m++){let g=c.getX(m);Ya.fromBufferAttribute(d,g),Tu(Ya,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,_=f;m<_;m++)Ya.fromBufferAttribute(d,m),Tu(Ya,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(i,t,e,n,s,r,a){let o=Cc.distanceSqToPoint(i);if(o<e){let l=new B;Cc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var zr=class extends on{constructor(t=[],e=ls,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Br=class extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends on{constructor(t,e,n=Vn,s,r,a,o=ke,l=ke,c,h=_i,d=1){if(h!==_i&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},kr=class extends Si{constructor(t,e=Vn,n=ls,s,r,a=ke,o=ke,l,c=_i){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fn=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(d,2));function m(_,g,p,y,b,v,S,E,x,w,C){let R=v/x,I=S/w,N=v/2,F=S/2,P=E/2,H=x+1,X=w+1,k=0,j=0,V=new B;for(let K=0;K<X;K++){let tt=K*I-F;for(let wt=0;wt<H;wt++){let Lt=wt*R-N;V[_]=Lt*y,V[g]=tt*b,V[p]=P,c.push(V.x,V.y,V.z),V[_]=0,V[g]=0,V[p]=E>0?1:-1,h.push(V.x,V.y,V.z),d.push(wt/x),d.push(1-K/w),k+=1}}for(let K=0;K<w;K++)for(let tt=0;tt<x;tt++){let wt=u+tt+H*K,Lt=u+tt+H*(K+1),Y=u+(tt+1)+H*(K+1),et=u+(tt+1)+H*K;l.push(wt,Lt,et),l.push(Lt,Y,et),j+=6}o.addGroup(f,j,C),f+=j,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gi=class i extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ss=class i extends qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,_=[],g=n/2,p=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(f,2));function y(){let v=new B,S=new B,E=0,x=(e-t)/n;for(let w=0;w<=r;w++){let C=[],R=w/r,I=R*(e-t)+t;for(let N=0;N<=s;N++){let F=N/s,P=F*l+o,H=Math.sin(P),X=Math.cos(P);S.x=I*H,S.y=-R*n+g,S.z=I*X,d.push(S.x,S.y,S.z),v.set(H,x,X).normalize(),u.push(v.x,v.y,v.z),f.push(F,1-R),C.push(m++)}_.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let R=_[C][w],I=_[C+1][w],N=_[C+1][w+1],F=_[C][w+1];(t>0||C!==0)&&(h.push(R,I,F),E+=3),(e>0||C!==r-1)&&(h.push(I,N,F),E+=3)}c.addGroup(p,E,0),p+=E}function b(v){let S=m,E=new qt,x=new B,w=0,C=v===!0?t:e,R=v===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),m++;let I=m;for(let N=0;N<=s;N++){let P=N/s*l+o,H=Math.cos(P),X=Math.sin(P);x.x=C*X,x.y=g*R,x.z=C*H,d.push(x.x,x.y,x.z),u.push(0,R,0),E.x=H*.5+.5,E.y=X*.5*R+.5,f.push(E.x,E.y),m++}for(let N=0;N<s;N++){let F=S+N,P=I+N;v===!0?h.push(P,P+1,F):h.push(P+1,P,F),w+=3}c.addGroup(p,w,v===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var po=class i extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new B,v=new B,S=new B;for(let E=0;E<e.length;E+=3)f(e[E+0],b),f(e[E+1],v),f(e[E+2],S),l(b,v,S,y)}function l(y,b,v,S){let E=S+1,x=[];for(let w=0;w<=E;w++){x[w]=[];let C=y.clone().lerp(v,w/E),R=b.clone().lerp(v,w/E),I=E-w;for(let N=0;N<=I;N++)N===0&&w===E?x[w][N]=C:x[w][N]=C.clone().lerp(R,N/I)}for(let w=0;w<E;w++)for(let C=0;C<2*(E-w)-1;C++){let R=Math.floor(C/2);C%2===0?(u(x[w][R+1]),u(x[w+1][R]),u(x[w][R])):(u(x[w][R+1]),u(x[w+1][R+1]),u(x[w+1][R]))}}function c(y){let b=new B;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let y=new B;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let v=g(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;a.push(v,1-S)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){let b=a[y+0],v=a[y+2],S=a[y+4],E=Math.max(b,v,S),x=Math.min(b,v,S);E>.9&&x<.1&&(b<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,b){let v=y*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function m(){let y=new B,b=new B,v=new B,S=new B,E=new qt,x=new qt,w=new qt;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),E.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),S.copy(y).add(b).add(v).divideScalar(3);let I=g(S);_(E,R+0,y,I),_(x,R+2,b,I),_(w,R+4,v,I)}}function _(y,b,v,S){S<0&&y.x===1&&(a[b]=y.x-1),v.x===0&&v.z===0&&(a[b]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hr=class i extends po{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hi=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let y=p*u-a;for(let b=0;b<c;b++){let v=b*d-r;m.push(v,-y,0),_.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let b=y+c*p,v=y+c*(p+1),S=y+1+c*(p+1),E=y+1+c*p;f.push(b,v,E),f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eu(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var _d={clone:hs,merge:nn},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mo=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pn=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Io,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},go=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xo=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:r=t,o=2*e-n;break;case Rc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:a=t,l=2*n-e;break;case Rc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,y=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,b=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+y*a[c+S]+b*a[l+S]+v*a[d+S];return r}},yo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},vo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mo=class extends Vi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),_=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let _=a[c+m],g=a[l+m],p=f*u+m*2,y=d[p],b=d[p+1],v=t*u+m*2,S=h[v],E=h[v+1],x=yp(n,e,y,S,s);r[m]=yd(x,_,b,E,g)}return r}};function yd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function _p(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function yp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=yd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=_p(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$a(t.settings)&&(n.settings={inTangents:Ds(t.settings.inTangents,Array),outTangents:Ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$a(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$a(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=oo;var Wi=class extends bn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=wr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="color";var bo=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};bo.prototype.ValueTypeName="number";var wo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends bn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=wr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};To.prototype.ValueTypeName="vector";var Eo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new Eo,Ao=class{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wr=class extends Xs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wc=new de,Cu=new B,Iu=new B,Xr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Za=new B,Ja=new Kn,$n=new B,qr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Za,Ja,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Za,Ja,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new B,Pu=new qt,Lu=new qt,en=class extends qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Lu),e.subVectors(Lu,Pu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ic=class extends Xr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},rs=class extends Xs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ic}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Yr=class extends qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pc=class extends Xr{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Us=-90,Fs=1,qs=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new en(Us,Fs,t,e);r.layers=this.layers,this.add(r);let a=new en(Us,Fs,t,e);a.layers=this.layers,this.add(a);let o=new en(Us,Fs,t,e);o.layers=this.layers,this.add(o);let l=new en(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new en(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ro=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",vp=new RegExp("["+ah+"]","g"),oh="[^"+ah+"]",Mp="[^"+ah.replace("\\.","")+"]",Sp=/((?:WC+[\/:])*)/.source.replace("WC",oh),bp=/(WCOD+)?/.source.replace("WCOD",Mp),wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Ep=new RegExp("^"+Sp+bp+wp+Tp+"$"),Ap=["material","materials","bones","map"],Lc=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(t){let e=Ep.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ap.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Lc;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ny=new Float32Array(1);var fh=class fh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};fh.prototype.isMatrix2=!0;var Nc=fh;function lh(i,t,e,n){let s=Rp(n);switch(e){case Kc:return i*t;case Oo:return i*t/s.components*s.byteLength;case zo:return i*t/s.components*s.byteLength;case $i:return i*t*2/s.components*s.byteLength;case Bo:return i*t*2/s.components*s.byteLength;case Qc:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case ko:return i*t*4/s.components*s.byteLength;case Kr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Wo:return Math.max(i,16)*Math.max(t,8)/4;case Go:case Vo:return Math.max(i,8)*Math.max(t,8)/2;case Xo:case qo:case $o:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case ea:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ul:case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case na:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rp(i){switch(i){case mn:case Yc:return{byteLength:1,components:1};case Js:case $c:case Wn:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case Vn:case Do:case Dn:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ip(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,em=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Sm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Am=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,km=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,m0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,w0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,T0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,O0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,z0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,B0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,W0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,X0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Z0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,K0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Q0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,eg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ig=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ag=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,og=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Pp,alphahash_pars_fragment:Lp,alphamap_fragment:Np,alphamap_pars_fragment:Dp,alphatest_fragment:Up,alphatest_pars_fragment:Fp,aomap_fragment:Op,aomap_pars_fragment:zp,batching_pars_vertex:Bp,batching_vertex:kp,begin_vertex:Gp,beginnormal_vertex:Hp,bsdfs:Vp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Zp,color_fragment:Jp,color_pars_fragment:Kp,color_pars_vertex:Qp,color_vertex:jp,common:tm,defaultnormal_vertex:em,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:am,colorspace_pars_fragment:om,envmap_fragment:lm,envmap_common_pars_fragment:cm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:Sm,envmap_vertex:dm,fog_vertex:fm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:_m,lights_lambert_fragment:ym,lights_lambert_pars_fragment:vm,lights_pars_begin:Mm,lights_toon_fragment:bm,lights_toon_pars_fragment:wm,lights_phong_fragment:Tm,lights_phong_pars_fragment:Em,lights_physical_fragment:Am,lights_physical_pars_fragment:Rm,lights_fragment_begin:Cm,lights_fragment_maps:Im,lights_fragment_end:Pm,lightprobes_pars_fragment:Lm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Fm,map_fragment:Om,map_pars_fragment:zm,map_particle_fragment:Bm,map_particle_pars_fragment:km,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Vm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:$m,normal_fragment_maps:Zm,normal_pars_fragment:Jm,normal_pars_vertex:Km,normal_vertex:Qm,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:a0,project_vertex:o0,dithering_fragment:l0,dithering_pars_fragment:c0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:f0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:x0,skinning_vertex:_0,skinnormal_vertex:y0,specularmap_fragment:v0,specularmap_pars_fragment:M0,tonemapping_fragment:S0,tonemapping_pars_fragment:b0,transmission_fragment:w0,transmission_pars_fragment:T0,uv_pars_fragment:E0,uv_pars_vertex:A0,uv_vertex:R0,worldpos_vertex:C0,background_vert:I0,background_frag:P0,backgroundCube_vert:L0,backgroundCube_frag:N0,cube_vert:D0,cube_frag:U0,depth_vert:F0,depth_frag:O0,distance_vert:z0,distance_frag:B0,equirect_vert:k0,equirect_frag:G0,linedashed_vert:H0,linedashed_frag:V0,meshbasic_vert:W0,meshbasic_frag:X0,meshlambert_vert:q0,meshlambert_frag:Y0,meshmatcap_vert:$0,meshmatcap_frag:Z0,meshnormal_vert:J0,meshnormal_frag:K0,meshphong_vert:Q0,meshphong_frag:j0,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:ag,shadow_frag:og,sprite_vert:lg,sprite_frag:cg},_t={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},ii={basic:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:nn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:nn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:nn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:nn([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:nn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:nn([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:nn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:nn([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:nn([_t.common,_t.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:nn([_t.lights,_t.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};ii.physical={uniforms:nn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var yl={r:0,b:0,g:0},hg=new de,Vd=new Bt;Vd.set(-1,0,0,0,1,0,0,0,1);function ug(i,t,e,n,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=t.get(b,v)}return b}function m(y){let b=!1,v=f(y);v===null?g(a,o):v&&v.isColor&&(g(v,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,b){let v=f(b);v&&v.isCubeTexture?(c===void 0&&(c=new we(new fn(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:hs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=ee.getTransfer(v.colorSpace)!==ce,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new we(new Hi(2,2),new jn({name:"BackgroundMaterial",uniforms:hs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ee.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,b){y.getRGB(yl,rh(i)),e.buffers.color.setClear(yl.r,yl.g,yl.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:m,addToRenderList:_,dispose:p}}function dg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,N,F,P,H){let X=!1,k=d(I,P,F,N);r!==k&&(r=k,c(r.object)),X=f(I,P,F,H),X&&m(I,P,F,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(I,N,F,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,N,F,P){let H=P.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let k=I.isInstancedMesh===!0?I.id:0,j=X[k];j===void 0&&(j={},X[k]=j);let V=j[F.id];V===void 0&&(V={},j[F.id]=V);let K=V[H];return K===void 0&&(K=u(l()),V[H]=K),K}function u(I){let N=[],F=[],P=[];for(let H=0;H<e;H++)N[H]=0,F[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,N,F,P){let H=r.attributes,X=N.attributes,k=0,j=F.getAttributes();for(let V in j)if(j[V].location>=0){let tt=H[V],wt=X[V];if(wt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(wt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(wt=I.instanceColor)),tt===void 0||tt.attribute!==wt||wt&&tt.data!==wt.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function m(I,N,F,P){let H={},X=N.attributes,k=0,j=F.getAttributes();for(let V in j)if(j[V].location>=0){let tt=X[V];tt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor));let wt={};wt.attribute=tt,tt&&tt.data&&(wt.data=tt.data),H[V]=wt,k++}r.attributes=H,r.attributesNum=k,r.index=P}function _(){let I=r.newAttributes;for(let N=0,F=I.length;N<F;N++)I[N]=0}function g(I){p(I,0)}function p(I,N){let F=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;F[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),H[I]!==N&&(i.vertexAttribDivisor(I,N),H[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let F=0,P=N.length;F<P;F++)N[F]!==I[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function b(I,N,F,P,H,X,k){k===!0?i.vertexAttribIPointer(I,N,F,H,X):i.vertexAttribPointer(I,N,F,P,H,X)}function v(I,N,F,P){_();let H=P.attributes,X=F.getAttributes(),k=N.defaultAttributeValues;for(let j in X){let V=X[j];if(V.location>=0){let K=H[j];if(K===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let tt=K.normalized,wt=K.itemSize,Lt=t.get(K);if(Lt===void 0)continue;let Y=Lt.buffer,et=Lt.type,yt=Lt.bytesPerElement,Nt=et===i.INT||et===i.UNSIGNED_INT||K.gpuType===Do;if(K.isInterleavedBufferAttribute){let vt=K.data,Ht=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ae=K.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ft=0;Ft<V.locationSize;Ft++)p(V.location+Ft,vt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ft=0;Ft<V.locationSize;Ft++)g(V.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ft=0;Ft<V.locationSize;Ft++)b(V.location+Ft,wt/V.locationSize,et,tt,Ht*yt,(Ae+wt/V.locationSize*Ft)*yt,Nt)}else{if(K.isInstancedBufferAttribute){for(let vt=0;vt<V.locationSize;vt++)p(V.location+vt,K.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let vt=0;vt<V.locationSize;vt++)g(V.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let vt=0;vt<V.locationSize;vt++)b(V.location+vt,wt/V.locationSize,et,tt,wt*yt,wt/V.locationSize*vt*yt,Nt)}}else if(k!==void 0){let tt=k[j];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(V.location,tt);break;case 3:i.vertexAttrib3fv(V.location,tt);break;case 4:i.vertexAttrib4fv(V.location,tt);break;default:i.vertexAttrib1fv(V.location,tt)}}}}y()}function S(){C();for(let I in n){let N=n[I];for(let F in N){let P=N[F];for(let H in P){let X=P[H];for(let k in X)h(X[k].object),delete X[k];delete P[H]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let F in N){let P=N[F];for(let H in P){let X=P[H];for(let k in X)h(X[k].object),delete X[k];delete P[H]}}delete n[I.id]}function x(I){for(let N in n){let F=n[N];for(let P in F){let H=F[P];if(H[I.id]===void 0)continue;let X=H[I.id];for(let k in X)h(X[k].object),delete X[k];delete H[I.id]}}}function w(I){for(let N in n){let F=n[N],P=I.isInstancedMesh===!0?I.id:0,H=F[P];if(H!==void 0){for(let X in H){let k=H[X];for(let j in k)h(k[j].object),delete k[j];delete H[X]}delete F[P],Object.keys(F).length===0&&delete n[N]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function fg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Xn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==mn&&x!==Dn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:S,samples:E}}function mg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,b=y*4,v=p.clippingState||null;l.value=v,v=h(m,u,b,f);for(let S=0;S!==b;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)a.copy(d[b]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var aa=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new fn(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:as});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=We),new qs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Md=256,gg=3,xg=20,Wd=256,Xd=16,_g=3,yg=new B,vg=new Vt,Ml=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new we(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=yg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(vg));let g=new qs(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,gd(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Zs?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sd(t,!1,!1),n=Math.log2(t)-gg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ls||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mg(),this._integrationMaterial=Sg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_g)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Wd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Sd(i,t,e){return new aa(i,{minFilter:Hn,generateMipmaps:t,type:Wn,colorSpace:Tr,depthBuffer:e})}function oa(i,t,e){return new jn({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:ln,blending:as,depthTest:!1,depthWrite:!1})}function Mg(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sg(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bg(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bd(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wd(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Po||f===Lo)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new aa(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Po||f===Lo,_=f===ls||f===Zs;if(m||_){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ml(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return m&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Ml(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Po?u.mapping=ls:f===Lo&&(u.mapping=Zs),u}function l(u){let f=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Tg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&br("WebGLRenderer: "+n+" extension not supported."),s}}}function Eg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function d(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=_!==null?_.array.length:g.array.length/3-1,b=g.count>=65535?Nr:Lr,v=new b(Math.ceil(y/3)*6,1),S=v.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,C=0;w<y;w+=3){let R=x[w+0],I=x[w+1],N=x[w+2];S[C++]=R,S[C++]=I,S[C++]=I,S[C++]=N,S[C++]=N,S[C++]=R}}else{p=g.version;for(let x=0,w=0;x<y;x+=3){let C=x+0,R=x+1,I=x+2;S[w++]=C,S[w++]=R,S[w++]=R,S[w++]=I,S[w++]=I,S[w++]=C}}v.version=p;let E=r.get(m);E&&t.remove(E),r.set(m,v)}function u(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Ag(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Rg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cg(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let v=o.attributes.position.count*b,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*S*4*d),x=new Rr(E,v,S,d);x.type=Dn,x.needsUpdate=!0;let w=b*4;for(let R=0;R<d;R++){let I=g[R],N=p[R],F=y[R],P=v*S*4*R;for(let H=0;H<I.count;H++){let X=H*w;f===!0&&(s.fromBufferAttribute(I,H),E[P+X+0]=s.x,E[P+X+1]=s.y,E[P+X+2]=s.z,E[P+X+3]=0),m===!0&&(s.fromBufferAttribute(N,H),E[P+X+4]=s.x,E[P+X+5]=s.y,E[P+X+6]=s.z,E[P+X+7]=0),_===!0&&(s.fromBufferAttribute(F,H),E[P+X+8]=s.x,E[P+X+9]=s.y,E[P+X+10]=s.z,E[P+X+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new qt(v,S)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ig(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Pg={[Bc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[Gc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function Lg(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qe;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));let d=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new we(h,d),f=new Yr(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,y=null,b=[],v=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),l!==null&&l.setSize(S,E);for(let x=0;x<b.length;x++){let w=b[x];w.setSize&&w.setSize(S,E)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let E=a.width,x=a.height;b.length>0&&o===null&&(o=new Sn(E,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(E,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Si(E,x),r===!0&&(c.format=bi,c.type=cs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<b.length;C++){let R=b[C];R.setSize&&R.setSize(E,x),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,E){if(g||S.toneMapping===ei&&b.length===0)return!1;if(y=E,E!==null){let x=E.width,w=E.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return v===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=ei,!0},this.hasRenderPass=function(){return v},this.end=function(S,E){S.toneMapping=p,g=!0;let x=a,w=o;for(let C=0;C<b.length;C++){let R=b[C];R.enabled!==!1&&(R.render(S,w,x,E),R.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,d.defines={},ee.getTransfer(m)===ce&&(d.defines.SRGB_TRANSFER="");let C=Pg[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(y),S.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var qd=new on,Yd=new Si(1,1),$d=new kr(1),Zd=new Rr,Jd=new uo,Kd=new zr,Td=[],Ed=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function Qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bl(i,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),De(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),De(e,n)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,n))return;Ad.set(n),i.uniformMatrix4fv(this.addr,!1,Ad),De(e,n)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function wl(i){return i.version===0&&(i.compareFunction=eh,i.needsUpdate=!0),i}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wl(Yd):r=qd,e.setTexture2D(t||r,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jd,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wl($d):r=Kd,e.setTextureCube(t||r,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zd,s)}function Qg(i){switch(i){case 5126:return Ng;case 35664:return Dg;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return zg;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return Gg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}function jg(i,t){i.uniform1fv(this.addr,t)}function tx(i,t){let e=Qs(t,this.size,2);i.uniform2fv(this.addr,e)}function ex(i,t){let e=Qs(t,this.size,3);i.uniform3fv(this.addr,e)}function nx(i,t){let e=Qs(t,this.size,4);i.uniform4fv(this.addr,e)}function ix(i,t){let e=Qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sx(i,t){let e=Qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rx(i,t){let e=Qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ax(i,t){i.uniform1iv(this.addr,t)}function ox(i,t){i.uniform2iv(this.addr,t)}function lx(i,t){i.uniform3iv(this.addr,t)}function cx(i,t){i.uniform4iv(this.addr,t)}function hx(i,t){i.uniform1uiv(this.addr,t)}function ux(i,t){i.uniform2uiv(this.addr,t)}function dx(i,t){i.uniform3uiv(this.addr,t)}function fx(i,t){i.uniform4uiv(this.addr,t)}function px(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=wl(Yd):a=qd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function mx(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jd,r[a])}function gx(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wl($d):a=Kd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function xx(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zd,r[a])}function _x(i){switch(i){case 5126:return jg;case 35664:return tx;case 35665:return ex;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qg(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_x(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Id(i,t){i.seq.push(t),i.map[t.id]=t}function yx(i,t,e){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),a=ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Id(e,c===void 0?new gh(o,i,t):new xh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new _h(o),Id(e,d)),e=d}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);yx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vx=37297,Mx=0;function Sx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ld=new Bt;function bx(i){ee._getMatrix(Ld,ee.workingColorSpace,i);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Er:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sx(i.getShaderSource(t),o)}else return r}function wx(i,t){let e=bx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tx={[Bc]:"Linear",[kc]:"Reinhard",[Gc]:"Cineon",[Hc]:"ACESFilmic",[Wc]:"AgX",[Xc]:"Neutral",[Vc]:"Custom"};function Ex(i,t){let e=Tx[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vl=new B;function Ax(){ee.getLuminanceCoefficients(vl);let i=vl.x.toFixed(4),t=vl.y.toFixed(4),e=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function Cx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ix(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ra(i){return i!==""}function Dd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(Px,Lx)}function Lx(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yh(e)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(Nx,Dx)}function Dx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ux={[Zr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Fx(i){return Ux[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ox={[Zs]:"ENVMAP_MODE_REFRACTION"};function zx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ox[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[Io]:"ENVMAP_BLENDING_MULTIPLY",[td]:"ENVMAP_BLENDING_MIX",[ed]:"ENVMAP_BLENDING_ADD"};function kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[i.combine]||"ENVMAP_BLENDING_NONE"}function Gx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Fx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zx(e),d=kx(e),u=Rx(e),f=Cx(r),m=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ra).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ra).join(`
`),g.length>0&&(g+=`
`)):(_=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),g=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Yt.tonemapping_pars_fragment:"",e.toneMapping!==ei?Ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=yh(a),a=Dd(a,e),a=Ud(a,e),o=yh(o),o=Dd(o,e),o=Ud(o,e),a=Fd(a),o=Fd(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+_+a,b=p+g+o,v=Pd(s,s.VERTEX_SHADER,y),S=Pd(s,s.FRAGMENT_SHADER,b);s.attachShader(m,v),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(S)||"",P=I.trim(),H=N.trim(),X=F.trim(),k=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,S);else{let V=Nd(s,v,"vertex"),K=Nd(s,S,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+V+`
`+K)}else P!==""?Ot("WebGLProgram: Program Info Log:",P):(H===""||X==="")&&(j=!1);j&&(R.diagnostics={runnable:k,programLog:P,vertexShader:{log:H,prefix:_},fragmentShader:{log:X,prefix:g}})}s.deleteShader(v),s.deleteShader(S),x=new Ks(s,m),w=Ix(s,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,vx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=S,this}var Hx=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=Hx++,this.code=t,this.usedTimes=0}};function Vx(i){return i===$i||i===ea||i===na}function Wx(i,t,e,n,s,r){let a=new Cr,o=new vh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,C,R,I,N){let F=R.fog,P=I.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||H,X),j=u[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&Ot("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,tt=K!==void 0?K.length:0,wt=0;P.morphAttributes.position!==void 0&&(wt=1),P.morphAttributes.normal!==void 0&&(wt=2),P.morphAttributes.color!==void 0&&(wt=3);let Lt,Y,et,yt;if(j){let xt=ii[j];Lt=xt.vertexShader,Y=xt.fragmentShader}else{Lt=x.vertexShader,Y=x.fragmentShader;let xt=o.getVertexShaderStage(x),ue=o.getFragmentShaderStage(x);o.update(x,xt,ue),et=xt.id,yt=ue.id}let Nt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ht=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,Ft=!!x.map,he=!!x.matcap,fe=!!k,Qt=fe&&k.isPMREMTexture===!0,Ge=!!x.aoMap,Pe=!!x.lightMap,hn=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,qn=!!x.displacementMap,Ue=!!x.emissiveMap,An=!!x.metalnessMap,Rn=!!x.roughnessMap,Cn=x.anisotropy>0,U=x.clearcoat>0,In=x.diffuseRoughness>0,Me=x.dispersion>0,Se=x.retroreflectivity>0,pt=x.iridescence>0,Le=x.sheen>0,Ut=x.transmission>0,kt=Cn&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,M=U&&!!x.clearcoatNormalMap,z=U&&!!x.clearcoatRoughnessMap,nt=In&&!!x.diffuseRoughnessMap,Q=pt&&!!x.iridescenceMap,at=pt&&!!x.iridescenceThicknessMap,ut=Le&&!!x.sheenColorMap,$=Le&&!!x.sheenRoughnessMap,Z=!!x.specularMap,lt=!!x.specularColorMap,L=!!x.specularIntensityMap,J=Ut&&!!x.transmissionMap,q=Ut&&!!x.thicknessMap,ct=!!x.gradientMap,rt=!!x.alphaMap,ot=x.alphaTest>0,Pt=!!x.alphaHash,Xt=!!x.extensions,it=ei;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Dt=Qt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Wt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:Y,defines:x.defines,customVertexShaderID:et,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&I.instanceColor!==null,instancingMorph:Ht&&I.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ft,matcap:he,envMap:fe,envMapMode:fe&&k.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Dt.length-1:null,envMapSize:Qt?Dt[0].width:null,aoMap:Ge,lightMap:Pe,bumpMap:hn,normalMap:Te,displacementMap:qn,emissiveMap:Ue,normalMapObjectSpace:Te&&x.normalMapType===sd,normalMapTangentSpace:Te&&x.normalMapType===xl,packedNormalMap:Te&&x.normalMapType===xl&&Vx(x.normalMap.format),metalnessMap:An,roughnessMap:Rn,anisotropy:Cn,anisotropyMap:kt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:In,diffuseRoughnessMap:nt,dispersion:Me,retroreflection:Se,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Le,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:Z,specularColorMap:lt,specularIntensityMap:L,transmission:Ut,transmissionMap:J,thicknessMap:q,gradientMap:ct,opaque:x.transparent===!1&&x.blending===$s&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:ot,alphaHash:Pt,combine:x.combine,mapUv:Ft&&f(x.map.channel),aoMapUv:Ge&&f(x.aoMap.channel),lightMapUv:Pe&&f(x.lightMap.channel),bumpMapUv:hn&&f(x.bumpMap.channel),normalMapUv:Te&&f(x.normalMap.channel),displacementMapUv:qn&&f(x.displacementMap.channel),emissiveMapUv:Ue&&f(x.emissiveMap.channel),metalnessMapUv:An&&f(x.metalnessMap.channel),roughnessMapUv:Rn&&f(x.roughnessMap.channel),anisotropyMapUv:kt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:lt&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:J&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:rt&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Te||Cn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Ft||rt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:wt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ft&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===ce,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ti,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(w,x),p(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=u[x.type],C;if(w){let R=ii[w];C=_d.clone(R.uniforms)}else C=x.uniforms;return C}function b(x,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Gx(i,w,x,s),c.push(C),h.set(w,C)),C}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:E}}function Xx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,_,g,p){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=g,y.group=p),t++,y}function l(u,f,m,_,g,p,y){y.reversedDepth===!0&&(g=-g);let b=o(u,f,m,_,g,p);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,f,m,_,g,p){let y=o(u,f,m,_,g,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||qx),n.length>1&&n.sort(f||zd),s.length>1&&s.sort(f||zd)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Yx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bd,i.set(n,[a])):s>=r.length?(a=new Bd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Vt};break;case"SpotLight":e={position:new B,direction:new B,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jx=0;function Kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qx(i){let t=new $x,e=Zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new de,a=new de;function o(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,y=0,b=0,v=0,S=0,E=0,x=0,w=0,C=0,R=0;c.sort(Kx);for(let N=0,F=c.length;N<F;N++){let P=c[N],H=P.color,X=P.intensity,k=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===$i?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*X,d+=H.g*X,u+=H.b*X;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],X);R++}else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=j;let wt=K.getViewportCount();for(let Lt=0;Lt<wt;Lt++)n.sunShadowMatrix[_+Lt]=K.getMatrix(Lt),n.sunShadowCascade[_+Lt]=K._cascadeData[Lt];_+=wt,m++}n.sun[f]=V,f++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=j,n.directionalShadowMatrix[g]=P.shadow.matrix,S++}n.directional[g]=V,g++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(H).multiplyScalar(X),V.distance=k,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[y]=V;let K=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,K.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[y]=K.matrix,P.castShadow){let tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.spotShadow[y]=tt,n.spotShadowMap[y]=j,x++}y++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(H).multiplyScalar(X),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=V,b++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let K=P.shadow,tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=P.shadow.matrix,E++}n.point[p]=V,p++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(X),V.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[v]=V,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==y||I.rectAreaLength!==b||I.hemiLength!==v||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==E||I.numSpotShadows!==x||I.numSpotMaps!==w||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=b,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=y,I.rectAreaLength=b,I.hemiLength=v,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=E,I.numSpotShadows=x,I.numSpotMaps=w,I.numLightProbes=R,n.version=Jx++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(v.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function kd(i){let t=new Qx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kd(i),t.set(s,[o])):r>=a.length?(o=new kd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],i_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Gd=new de,sa=new B,mh=new B;function s_(i,t,e){let n=new ki,s=new qt,r=new qt,a=new be,o=new go,l=new xo,c={},h=e.maxTextureSize,d={[qi]:ln,[ln]:qi,[ti]:ti},u=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new we(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let p=this.type;this.render=function(E,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Uu&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(as),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=p!==this.type;F&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=E.length;P<H;P++){let X=E[P],k=X.shadow;if(k===void 0){Ot("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ys){if(X.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Sn(s.x,s.y,{format:$i,type:Wn,minFilter:We,magFilter:We,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Si(s.x,s.y,Dn),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=_i,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ke,k.map.depthTexture.magFilter=ke}else X.isPointLight?(k.map=new aa(s.x),k.map.depthTexture=new kr(s.x,Vn)):(k.map=new Sn(s.x,s.y),k.map.depthTexture=new Si(s.x,s.y,Vn)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=_i,this.type===Zr?(k.map.depthTexture.compareFunction=V?th:jc,k.map.depthTexture.minFilter=We,k.map.depthTexture.magFilter=We):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ke,k.map.depthTexture.magFilter=ke);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,w);let tt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let wt=0;wt<K;wt++){let Lt=k.getCamera(wt);if(X.isPointLight){let Y=k.camera,et=k.matrix,yt=X.distance||Y.far;yt!==Y.far&&(Y.far=yt,Y.updateProjectionMatrix()),sa.setFromMatrixPosition(X.matrixWorld),Y.position.copy(sa),mh.copy(Y.position),mh.add(n_[wt]),Y.up.copy(i_[wt]),Y.lookAt(mh),Y.updateMatrixWorld(),et.makeTranslation(-sa.x,-sa.y,-sa.z),Gd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Gd,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(k.map),i.clear());let Y=k.getViewport(wt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}n=k.getFrustum(wt),v(x,w,Lt,X,tt,this.type)}k.isPointLightShadow!==!0&&this.type===Ys&&y(k,w),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,I)};function y(E,x){let w=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Sn(s.x,s.y,{format:$i,type:Wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,w,f,_,null)}function b(E,x,w,C){let R=null,I=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,F=x.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let H=P[F];H===void 0&&(H=R.clone(),P[F]=H,x.addEventListener("dispose",S)),R=H}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Ys?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=w}return R}function v(E,x,w,C,R,I){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Ys)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let P=t.update(E),H=E.material;if(Array.isArray(H)){let X=P.groups;for(let k=0,j=X.length;k<j;k++){let V=X[k],K=H[V.materialIndex];if(K&&K.visible){let tt=b(E,K,C,I);E.onBeforeShadow(i,E,x,w,P,tt,V),i.renderBufferDirect(w,null,P,tt,E,V),E.onAfterShadow(i,E,x,w,P,tt,V)}}}else if(H.visible){let X=b(E,H,C,I);E.onBeforeShadow(i,E,x,w,P,X,null),i.renderBufferDirect(w,null,P,X,E,null),E.onAfterShadow(i,E,x,w,P,X,null)}}let F=E.children;for(let P=0,H=F.length;P<H;P++)v(F[P],x,w,C,R,I)}function S(E){E.target.removeEventListener("dispose",S);for(let w in c){let C=c[w],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function r_(i,t){function e(){let L=!1,J=new be,q=null,ct=new be(0,0,0,0);return{setMask:function(rt){q!==rt&&!L&&(i.colorMask(rt,rt,rt,rt),q=rt)},setLocked:function(rt){L=rt},setClear:function(rt,ot,Pt,Xt,it){it===!0&&(rt*=Xt,ot*=Xt,Pt*=Xt),J.set(rt,ot,Pt,Xt),ct.equals(J)===!1&&(i.clearColor(rt,ot,Pt,Xt),ct.copy(J))},reset:function(){L=!1,q=null,ct.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,q=null,ct=null,rt=null;return{setReversed:function(ot){if(J!==ot){let Pt=t.get("EXT_clip_control");ot?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),J=ot;let Xt=rt;rt=null,this.setClear(Xt)}},getReversed:function(){return J},setTest:function(ot){ot?vt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(ot){q!==ot&&!L&&(i.depthMask(ot),q=ot)},setFunc:function(ot){if(J&&(ot=md[ot]),ct!==ot){switch(ot){case ja:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case no:i.depthFunc(i.EQUAL);break;case io:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=ot}},setLocked:function(ot){L=ot},setClear:function(ot){rt!==ot&&(rt=ot,J&&(ot=1-ot),i.clearDepth(ot))},reset:function(){L=!1,q=null,ct=null,rt=null,J=!1}}}function s(){let L=!1,J=null,q=null,ct=null,rt=null,ot=null,Pt=null,Xt=null,it=null;return{setTest:function(Dt){L||(Dt?vt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Dt){J!==Dt&&!L&&(i.stencilMask(Dt),J=Dt)},setFunc:function(Dt,Wt,xt){(q!==Dt||ct!==Wt||rt!==xt)&&(i.stencilFunc(Dt,Wt,xt),q=Dt,ct=Wt,rt=xt)},setOp:function(Dt,Wt,xt){(ot!==Dt||Pt!==Wt||Xt!==xt)&&(i.stencilOp(Dt,Wt,xt),ot=Dt,Pt=Wt,Xt=xt)},setLocked:function(Dt){L=Dt},setClear:function(Dt){it!==Dt&&(i.clearStencil(Dt),it=Dt)},reset:function(){L=!1,J=null,q=null,ct=null,rt=null,ot=null,Pt=null,Xt=null,it=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],_=null,g=!1,p=null,y=null,b=null,v=null,S=null,E=null,x=null,w=new Vt(0,0,0),C=0,R=!1,I=null,N=null,F=null,P=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=j>=2);let K=null,tt={},wt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Y=new be().fromArray(wt),et=new be().fromArray(Lt);function yt(L,J,q,ct){let rt=new Uint8Array(4),ot=i.createTexture();i.bindTexture(L,ot),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<q;Pt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(J+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return ot}let Nt={};Nt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(zs),hn(!1),Te(Dc),vt(i.CULL_FACE),Ge(as);function vt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ht(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ae(L,J){return u[L]!==J?(i.bindFramebuffer(L,J),u[L]=J,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=J),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Ft(L,J){let q=m,ct=!1;if(L){q=f.get(J),q===void 0&&(q=[],f.set(J,q));let rt=L.textures;if(q.length!==rt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Pt=rt.length;ot<Pt;ot++)q[ot]=i.COLOR_ATTACHMENT0+ot;q.length=rt.length,ct=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ct=!0);ct&&i.drawBuffers(q)}function he(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let fe={[os]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};fe[Bu]=i.MIN,fe[ku]=i.MAX;let Qt={[Gu]:i.ZERO,[Hu]:i.ONE,[Vu]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[Wu]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[qu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[Ku]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(L,J,q,ct,rt,ot,Pt,Xt,it,Dt){if(L===as){g===!0&&(Ht(i.BLEND),g=!1);return}if(g===!1&&(vt(i.BLEND),g=!0),L!==Fu){if(L!==p||Dt!==R){if((y!==os||S!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,S=os),Dt)switch(L){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",L);break}else switch(L){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",L);break}b=null,v=null,E=null,x=null,w.set(0,0,0),C=0,p=L,R=Dt}return}rt=rt||J,ot=ot||q,Pt=Pt||ct,(J!==y||rt!==S)&&(i.blendEquationSeparate(fe[J],fe[rt]),y=J,S=rt),(q!==b||ct!==v||ot!==E||Pt!==x)&&(i.blendFuncSeparate(Qt[q],Qt[ct],Qt[ot],Qt[Pt]),b=q,v=ct,E=ot,x=Pt),(Xt.equals(w)===!1||it!==C)&&(i.blendColor(Xt.r,Xt.g,Xt.b,it),w.copy(Xt),C=it),p=L,R=!1}function Pe(L,J){L.side===ti?Ht(i.CULL_FACE):vt(i.CULL_FACE);let q=L.side===ln;J&&(q=!q),hn(q),L.blending===$s&&L.transparent===!1?Ge(as):Ge(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ct=L.stencilWrite;o.setTest(ct),ct&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function hn(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Te(L){L!==Nu?(vt(i.CULL_FACE),L!==N&&(L===Dc?i.cullFace(i.BACK):L===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),N=L}function qn(L){L!==F&&(k&&i.lineWidth(L),F=L)}function Ue(L,J,q){L?(vt(i.POLYGON_OFFSET_FILL),(P!==J||H!==q)&&(P=J,H=q,a.getReversed()&&(J=-J,q=-q),i.polygonOffset(J,q))):Ht(i.POLYGON_OFFSET_FILL)}function An(L){L?vt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function Rn(L){L===void 0&&(L=i.TEXTURE0+X-1),K!==L&&(i.activeTexture(L),K=L)}function Cn(L,J,q){q===void 0&&(K===null?q=i.TEXTURE0+X-1:q=K);let ct=tt[q];ct===void 0&&(ct={type:void 0,texture:void 0},tt[q]=ct),(ct.type!==L||ct.texture!==J)&&(K!==q&&(i.activeTexture(q),K=q),i.bindTexture(L,J||Nt[L]),ct.type=L,ct.texture=J)}function U(){let L=tt[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function In(){try{i.compressedTexImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function Se(){try{i.texSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function pt(){try{i.texSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function kt(){try{i.texStorage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function A(){try{i.texStorage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function M(){try{i.texImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function z(){try{i.texImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function nt(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function Q(L,J){d[L]!==J&&(i.pixelStorei(L,J),d[L]=J)}function at(L){Y.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function ut(L){et.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),et.copy(L))}function $(L,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let ct=q.get(L);ct===void 0&&(ct=i.getUniformBlockIndex(J,L.name),i.uniformBlockBinding(J,ct,ct),q.set(L,ct))}function Z(L,J,q){let rt=c.get(J).get(L);l[rt]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,rt,q),l[rt]=q)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,tt={},u={},l={},f=new WeakMap,m=[],_=null,g=!1,p=null,y=null,b=null,v=null,S=null,E=null,x=null,w=new Vt(0,0,0),C=0,R=!1,I=null,N=null,F=null,P=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ht,bindFramebuffer:Ae,drawBuffers:Ft,useProgram:he,setBlending:Ge,setMaterial:Pe,setFlipSided:hn,setCullFace:Te,setLineWidth:qn,setPolygonOffset:Ue,setScissorTest:An,activeTexture:Rn,bindTexture:Cn,unbindTexture:U,compressedTexImage2D:In,compressedTexImage3D:Me,texImage2D:M,texImage3D:z,pixelStorei:Q,getParameter:nt,updateUBOMapping:$,uniformBlockBinding:Z,texStorage2D:kt,texStorage3D:A,texSubImage2D:Se,texSubImage3D:pt,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ut,scissor:at,viewport:ut,reset:lt}}function a_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,_=new FinalizationRegistry(A=>m.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return g?new OffscreenCanvas(A,M):Ar("canvas")}function y(A,M,z){let nt=1,Q=kt(A);if((Q.width>z||Q.height>z)&&(nt=z/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(nt*Q.width),ut=Math.floor(nt*Q.height);u===void 0&&(u=p(at,ut));let $=M?p(at,ut):u;return $.width=at,$.height=ut,$.getContext("2d").drawImage(A,0,0,at,ut),Ot("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ut+")."),$}else return"data"in A&&Ot("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function b(A){return A.generateMipmaps}function v(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,M,z,nt,Q,at=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8),z===i.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),z===i.SHORT&&ut&&($=ut.R16_SNORM_EXT)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),M===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8),z===i.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),z===i.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),z===i.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),M===i.RGBA){let Z=at?Er:ee.getTransfer(Q);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=Z===ce?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),z===i.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(A,M){let z;return A?M===null||M===Vn||M===cs?z=i.DEPTH24_STENCIL8:M===Dn?z=i.DEPTH32F_STENCIL8:M===Js&&(z=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vn||M===cs?z=i.DEPTH_COMPONENT24:M===Dn?z=i.DEPTH_COMPONENT32F:M===Js&&(z=i.DEPTH_COMPONENT16),z}function w(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==ke&&A.minFilter!==We?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=new WeakRef(A);n.get(A).__ref=M,m.add(M),_.register(A,M,M)}function R(A){let M=n.get(A).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function I(A){F(A.target)}function N(A){P(A.target)}function F(A){A.removeEventListener("dispose",I),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function P(A){A.removeEventListener("dispose",N),R(A),j(A)}function H(){for(let A of m){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):F(M))}m.clear(),d.clear()}function X(A){let M=n.get(A);if(M.__webglInit===void 0)return;let z=A.source,nt=f.get(z);if(nt){let Q=nt[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(A),Object.keys(nt).length===0&&f.delete(z)}n.remove(A)}function k(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let z=A.source,nt=f.get(z);delete nt[M.__cacheKey],a.memory.textures--}function j(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&F(z),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let at=0;at<M.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(M.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let nt=A.textures;for(let Q=0,at=nt.length;Q<at;Q++){let ut=n.get(nt[Q]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(nt[Q])}n.remove(A)}let V=0;function K(){V=0}function tt(){return V}function wt(A){V=A}function Lt(){let A=V;return A>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,A}function Y(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function et(A,M){let z=n.get(A);if(A.isVideoTexture&&Le(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let nt=A.image;if(nt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(z,A,M);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function yt(A,M){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Pe(z,A,M);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function Nt(A,M){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Pe(z,A,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function vt(A,M){let z=n.get(A);if(A.version>0&&z.__version!==A.version){hn(z,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let Ht={[Bs]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},Ae={[ke]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[No]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},Ft={[ad]:i.NEVER,[eh]:i.ALWAYS,[od]:i.LESS,[jc]:i.LEQUAL,[ld]:i.EQUAL,[th]:i.GEQUAL,[cd]:i.GREATER,[hd]:i.NOTEQUAL};function he(A,M){if(M.type===Dn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===We||M.magFilter===No||M.magFilter===Jr||M.magFilter===Hn||M.minFilter===We||M.minFilter===No||M.minFilter===Jr||M.minFilter===Hn)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ht[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ht[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ht[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ae[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ae[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ke||M.minFilter!==Jr&&M.minFilter!==Hn||M.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function fe(A,M){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",I),C(M));let nt=M.source,Q=f.get(nt);Q===void 0&&(Q={},f.set(nt,Q));let at=Y(M);if(at!==A.__cacheKey){Q[at]===void 0&&(Q[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[at].usedTimes++;let ut=Q[A.__cacheKey];ut!==void 0&&(Q[A.__cacheKey].usedTimes--,ut.usedTimes===0&&k(M)),A.__cacheKey=at,A.__webglTexture=Q[at].texture}return z}function Qt(A,M,z){return Math.floor(Math.floor(A/z)/M)}function Ge(A,M,z,nt){let at=A.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,nt,M.data);else{at.sort((L,J)=>L.start-J.start);let ut=0;for(let L=1;L<at.length;L++){let J=at[ut],q=at[L],ct=J.start+J.count,rt=Qt(q.start,M.width,4),ot=Qt(J.start,M.width,4);q.start<=ct+1&&rt===ot&&Qt(q.start+q.count-1,M.width,4)===rt?J.count=Math.max(J.count,q.start+q.count-J.start):(++ut,at[ut]=q)}at.length=ut+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let L=0,J=at.length;L<J;L++){let q=at[L],ct=Math.floor(q.start/4),rt=Math.ceil(q.count/4),ot=ct%M.width,Pt=Math.floor(ct/M.width),Xt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,ot,Pt,Xt,it,z,nt,M.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Pe(A,M,z){let nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=fe(A,M),at=M.source;e.bindTexture(nt,A.__webglTexture,i.TEXTURE0+z);let ut=n.get(at);if(at.version!==ut.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=ee.getPrimaries(ee.workingColorSpace),Dt=M.colorSpace===wi?null:ee.getPrimaries(M.colorSpace),Wt=M.colorSpace===wi||it===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=y(M.image,!1,s.maxTextureSize);Z=Ut(M,Z);let lt=r.convert(M.format,M.colorSpace),L=r.convert(M.type),J=E(M.internalFormat,lt,L,M.normalized,M.colorSpace,M.isVideoTexture);he(nt,M);let q,ct=M.mipmaps,rt=M.isVideoTexture!==!0,ot=ut.__version===void 0||Q===!0,Pt=at.dataReady,Xt=w(M,Z);if(M.isDepthTexture)J=x(M.format===bi,M.type),ot&&(rt?e.texStorage2D(i.TEXTURE_2D,1,J,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,lt,L,null));else if(M.isDataTexture)if(ct.length>0){rt&&ot&&e.texStorage2D(i.TEXTURE_2D,Xt,J,ct[0].width,ct[0].height);for(let it=0,Dt=ct.length;it<Dt;it++)q=ct[it],rt?Pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,L,q.data):e.texImage2D(i.TEXTURE_2D,it,J,q.width,q.height,0,lt,L,q.data);M.generateMipmaps=!1}else rt?(ot&&e.texStorage2D(i.TEXTURE_2D,Xt,J,Z.width,Z.height),Pt&&Ge(M,Z,lt,L)):e.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,lt,L,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,J,ct[0].width,ct[0].height,Z.depth);for(let it=0,Dt=ct.length;it<Dt;it++)if(q=ct[it],M.format!==Xn)if(lt!==null)if(rt){if(Pt)if(M.layerUpdates.size>0){let Wt=lh(q.width,q.height,M.format,M.type);for(let xt of M.layerUpdates){let ue=q.data.subarray(xt*Wt/q.data.BYTES_PER_ELEMENT,(xt+1)*Wt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,xt,q.width,q.height,1,lt,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Z.depth,lt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,J,q.width,q.height,Z.depth,0,q.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Z.depth,lt,L,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,J,q.width,q.height,Z.depth,0,lt,L,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&ot&&e.texStorage2D(i.TEXTURE_2D,Xt,J,ct[0].width,ct[0].height);for(let it=0,Dt=ct.length;it<Dt;it++)q=ct[it],M.format!==Xn?lt!==null?rt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,J,q.width,q.height,0,q.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,L,q.data):e.texImage2D(i.TEXTURE_2D,it,J,q.width,q.height,0,lt,L,q.data)}else if(M.isDataArrayTexture)if(rt){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,J,Z.width,Z.height,Z.depth),Pt)if(M.layerUpdates.size>0){let it=lh(Z.width,Z.height,M.format,M.type);for(let Dt of M.layerUpdates){let Wt=Z.data.subarray(Dt*it/Z.data.BYTES_PER_ELEMENT,(Dt+1)*it/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,Z.width,Z.height,1,lt,L,Wt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,lt,L,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,lt,L,Z.data);else if(M.isData3DTexture)rt?(ot&&e.texStorage3D(i.TEXTURE_3D,Xt,J,Z.width,Z.height,Z.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,lt,L,Z.data)):e.texImage3D(i.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,lt,L,Z.data);else if(M.isFramebufferTexture){if(ot)if(rt)e.texStorage2D(i.TEXTURE_2D,Xt,J,Z.width,Z.height);else{let it=Z.width,Dt=Z.height;for(let Wt=0;Wt<Xt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,J,it,Dt,0,lt,L,null),it>>=1,Dt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),Z.parentNode!==it){it.appendChild(Z),d.add(M),it.onpaint=Dt=>{let Wt=Dt.changedElements;for(let xt of d)Wt.includes(xt.image)&&(xt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Wt=i.RGBA,xt=i.RGBA,ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Wt,xt,ue,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&ot){let it=kt(ct[0]);e.texStorage2D(i.TEXTURE_2D,Xt,J,it.width,it.height)}for(let it=0,Dt=ct.length;it<Dt;it++)q=ct[it],rt?Pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,L,q):e.texImage2D(i.TEXTURE_2D,it,J,lt,L,q);M.generateMipmaps=!1}else if(rt){if(ot){let it=kt(Z);e.texStorage2D(i.TEXTURE_2D,Xt,J,it.width,it.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,L,Z)}else e.texImage2D(i.TEXTURE_2D,0,J,lt,L,Z);b(M)&&M.mipmapsAutoUpdate===!0&&v(nt),ut.__version=at.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function hn(A,M,z){if(M.image.length!==6)return;let nt=fe(A,M),Q=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let at=n.get(Q);if(Q.version!==at.__version||nt===!0){e.activeTexture(i.TEXTURE0+z);let ut=ee.getPrimaries(ee.workingColorSpace),$=M.colorSpace===wi?null:ee.getPrimaries(M.colorSpace),Z=M.colorSpace===wi||ut===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let lt=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,J=[];for(let xt=0;xt<6;xt++)!lt&&!L?J[xt]=y(M.image[xt],!0,s.maxCubemapSize):J[xt]=L?M.image[xt].image:M.image[xt],J[xt]=Ut(M,J[xt]);let q=J[0],ct=r.convert(M.format,M.colorSpace),rt=r.convert(M.type),ot=E(M.internalFormat,ct,rt,M.normalized,M.colorSpace),Pt=M.isVideoTexture!==!0,Xt=at.__version===void 0||nt===!0,it=Q.dataReady,Dt=w(M,q);he(i.TEXTURE_CUBE_MAP,M);let Wt;if(M.isDepthTexture){if(ot=x(M.format===bi,M.type),Xt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ot,q.width,q.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ot,q.width,q.height,0,ct,rt,null)}else if(lt){Pt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ot,q.width,q.height);for(let xt=0;xt<6;xt++){Wt=J[xt].mipmaps;for(let ue=0;ue<Wt.length;ue++){let Fe=Wt[ue];M.format!==Xn?ct!==null?Pt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,0,0,Fe.width,Fe.height,ct,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,ot,Fe.width,Fe.height,0,Fe.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,0,0,Fe.width,Fe.height,ct,rt,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,ot,Fe.width,Fe.height,0,ct,rt,Fe.data)}}}else{if(Wt=M.mipmaps,Pt&&Xt){Wt.length>0&&Dt++;let xt=kt(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ot,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(L){Pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,J[xt].width,J[xt].height,ct,rt,J[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ot,J[xt].width,J[xt].height,0,ct,rt,J[xt].data);for(let ue=0;ue<Wt.length;ue++){let Ci=Wt[ue].image[xt].image;Pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,0,0,Ci.width,Ci.height,ct,rt,Ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,ot,Ci.width,Ci.height,0,ct,rt,Ci.data)}}else{Pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ct,rt,J[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ot,ct,rt,J[xt]);for(let ue=0;ue<Wt.length;ue++){let Fe=Wt[ue];Pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,0,0,ct,rt,Fe.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,ot,ct,rt,Fe.image[xt])}}}b(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),at.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Te(A,M,z,nt,Q,at){let ut=r.convert(z.format,z.colorSpace),$=r.convert(z.type),Z=E(z.internalFormat,ut,$,z.normalized,z.colorSpace),lt=n.get(M),L=n.get(z);if(L.__renderTarget=M,!lt.__hasExternalTextures){let J=Math.max(1,M.width>>at),q=Math.max(1,M.height>>at);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,Z,J,q,M.depth,0,ut,$,null):e.texImage2D(Q,at,Z,J,q,0,ut,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,L.__webglTexture,0,Se(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,L.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(A,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let nt=M.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,at=x(M.stencilBuffer,Q),ut=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),at,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),at,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,at,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,A)}else{let nt=M.textures;for(let Q=0;Q<nt.length;Q++){let at=nt[Q],ut=r.convert(at.format,at.colorSpace),$=r.convert(at.type),Z=E(at.internalFormat,ut,$,at.normalized,at.colorSpace);pt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),Z,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(A,M,z){let nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(M.depthTexture);Q.__renderTarget=M;let at=nt?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||at.width!==M.width||at.height!==M.height)&&(at.width=M.width,at.height=M.height,M.depthTexture.needsUpdate=!0),nt?vt(M.depthTexture,0):et(M.depthTexture,0);let ut=Q.__webglTexture,$=Se(M),Z=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,lt=M.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===_i)pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Z,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Z,ut,0);else if(M.depthTexture.format===bi)pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Z,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(A){let M=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=nt}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let nt=0;nt<6;nt++)Ue(M.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Ue(M.__webglFramebuffer[0],A,0):Ue(M.__webglFramebuffer,A,0);else if(z){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=i.createRenderbuffer(),qn(M.__webglDepthbuffer[nt],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),qn(M.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(A,M,z){let nt=n.get(A);M!==void 0&&Te(nt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&An(A)}function Cn(A){let M=A.texture,z=n.get(A),nt=n.get(M);A.addEventListener("dispose",N),C(A);let Q=A.textures,at=A.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=M.version,a.memory.textures++),at){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let Z=0;Z<M.mipmaps.length;Z++)z.__webglFramebuffer[$][Z]=i.createFramebuffer()}else z.__webglFramebuffer[$]=i.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)z.__webglFramebuffer[$]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ut)for(let $=0,Z=Q.length;$<Z;$++){let lt=n.get(Q[$]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let Z=Q[$];z.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let lt=r.convert(Z.format,Z.colorSpace),L=r.convert(Z.type),J=E(Z.internalFormat,lt,L,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),q=Se(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,J,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),qn(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),he(i.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)Te(z.__webglFramebuffer[$][Z],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else Te(z.__webglFramebuffer[$],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,Z=Q.length;$<Z;$++){let lt=Q[$],L=n.get(lt),J=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,L.__webglTexture),he(J,lt),Te(z.__webglFramebuffer,A,lt,i.COLOR_ATTACHMENT0+$,J,0),b(lt)&&v(J)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,nt.__webglTexture),he($,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)Te(z.__webglFramebuffer[Z],A,M,i.COLOR_ATTACHMENT0,$,Z);else Te(z.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,$,0);b(M)?v($):M.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&An(A)}function U(A){let M=A.textures;for(let z=0,nt=M.length;z<nt;z++){let Q=M[z];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let at=S(A),ut=n.get(Q).__webglTexture;e.bindTexture(at,ut),v(at),e.unbindTexture()}}}let In=[];function Me(A){if(A.samples>0){if(pt(A)===!1){let M=A.textures,z=A.width,nt=A.height,Q=i.COLOR_BUFFER_BIT,at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(A),$=M.length>1;if($)for(let lt=0;lt<M.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<M.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let L=n.get(M[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,z,nt,0,0,z,nt,Q,i.NEAREST),l===!0&&(In.length=0,In.push(i.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&In.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,In))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let lt=0;lt<M.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let L=n.get(M[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Se(A){return Math.min(s.maxSamples,A.samples)}function pt(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Le(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ut(A,M){let z=A.colorSpace,nt=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Tr&&z!==wi&&(ee.getTransfer(z)===ce?(nt!==Xn||Q!==mn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",z)),M}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=wt,this.setTexture2D=et,this.setTexture2DArray=yt,this.setTexture3D=Nt,this.setTextureCube=vt,this.rebindTextures=Rn,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=pt,this.dispose=H}function o_(i,t){function e(n,s=wi){let r,a=ee.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return i.BYTE;if(n===$c)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Do)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===Qc)return i.RGB;if(n===Xn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===zo)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===Bo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===Kr||n===Qr||n===jr||n===ta)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Ho||n===Vo||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===ea||n===Jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$o)return r.COMPRESSED_R11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ko||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===dl||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===na||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Sh,p={},y=e.getContextAttributes(),b=null,v=null,S=[],E=[],x=new qt,w=null,C=null,R=new en;R.viewport=new be;let I=new en;I.viewport=new be;let N=[R,I],F=new Ro,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=S[Y];return et===void 0&&(et=new Vs,S[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=S[Y];return et===void 0&&(et=new Vs,S[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=S[Y];return et===void 0&&(et=new Vs,S[Y]=et),et.getHandSpace()};function X(Y){let et=E.indexOf(Y.inputSource);if(et===-1)return;let yt=S[et];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||a),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<S.length;Y++){let et=E[Y];et!==null&&(E[Y]=null,S[Y].disconnect(et))}P=null,H=null,g.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,v=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Nt=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?bi:_i,Nt=y.stencil?cs:Vn);let Ht={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Sn(u.textureWidth,u.textureHeight,{format:Xn,type:mn,depthTexture:new Si(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Sn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Y){for(let et=0;et<Y.removed.length;et++){let yt=Y.removed[et],Nt=E.indexOf(yt);Nt>=0&&(E[Nt]=null,S[Nt].disconnect(yt))}for(let et=0;et<Y.added.length;et++){let yt=Y.added[et],Nt=E.indexOf(yt);if(Nt===-1){for(let Ht=0;Ht<S.length;Ht++)if(Ht>=E.length){E.push(yt),Nt=Ht;break}else if(E[Ht]===null){E[Ht]=yt,Nt=Ht;break}if(Nt===-1)break}let vt=S[Nt];vt&&vt.connect(yt)}}function V(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let et=Y.near,yt=Y.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),F.near=I.near=R.near=et,F.far=I.far=R.far=yt,(P!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,H=F.far),F.layers.mask=Y.layers.mask|6,R.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;let Nt=Y.parent,vt=F.cameras;V(F,Nt);for(let Ht=0;Ht<vt.length;Ht++)V(vt[Ht],Nt);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,F,Nt)};function K(Y,et,yt){yt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=lo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let tt=null;function wt(Y,et){if(h=et.getViewerPose(c||a),m=et,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Nt=!1;yt.length!==F.cameras.length&&(F.cameras.length=0,Nt=!0);for(let Ft=0;Ft<yt.length;Ft++){let he=yt[Ft],fe=null;if(f!==null)fe=f.getViewport(he);else{let Ge=d.getViewSubImage(u,he);fe=Ge.viewport,Ft===0&&(t.setRenderTargetTextures(v,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(v))}let Qt=N[Ft];Qt===void 0&&(Qt=new en,Qt.layers.enable(Ft),Qt.viewport=new be,N[Ft]=Qt),Qt.matrix.fromArray(he.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(he.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(fe.x,fe.y,fe.width,fe.height),Ft===0&&(F.matrix.copy(Qt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Nt===!0&&F.cameras.push(Qt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ft=d.getDepthInformation(yt[0]);Ft&&Ft.isValid&&Ft.texture&&g.init(Ft,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ft=0;Ft<yt.length;Ft++){let he=yt[Ft].camera;if(he){let fe=p[he];fe||(fe=new Gr,p[he]=fe);let Qt=d.getCameraImage(he);fe.sourceTexture=Qt}}}}for(let yt=0;yt<S.length;yt++){let Nt=E[yt],vt=S[yt];Nt!==null&&vt!==void 0&&vt.update(Nt,et,c||a)}tt&&tt(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}let Lt=new Hd;Lt.setAnimationLoop(wt),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},h_=new de,Qd=new Bt;Qd.set(-1,0,0,0,1,0,0,0,1);function u_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,rh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,b,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),b=y.envMap,v=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,t,e,n){let s={},r={};function a(y,b){let v=b.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,b){let v=s[y.id];v===void 0&&(m(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let S=b.program;n.updateUBOMapping(y,S);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let b=i.createBuffer(),v=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,x=v.length;E<x;E++){let w=v[E];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)h(w[C],E,C,S);else h(w,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,v,S){if(u(y,b,v,S)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let R=x[C],I=_(R,!0);d(R,y.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function d(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function u(y,b,v,S){let E=y.value,x=b+"_"+v;if(Array.isArray(E)){S[x]===void 0&&(S[x]=[]);let w=S[x],C=!1;for(let R=0;R<E.length;R++)f(E[R],w,R)===!0&&(C=!0);return C}return f(E,S,x)}function f(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let S=b[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function m(y){let b=y.uniforms,v=0,S=16;for(let x=0,w=b.length;x<w;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,I=C.length;R<I;R++){let N=C[R],F=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(b[x])||Array.isArray(N.value),H=v;for(let k=0,j=F.length;k<j;k++){let V=F[k],K=_(V,P),tt=v%S,wt=tt%K.boundary,Lt=tt+wt;v+=wt,Lt!==0&&S-Lt<K.storage&&(v+=S-Lt),k===0&&(H=v),v+=K.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((v-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let E=v%S;return E>0&&(v+=S-E),y.__size=v,y.__cache={},this}function _(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let b=y.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var f_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function p_(){return ni===null&&(ni=new Ur(f_,16,16,$i,Wn),ni.name="DFG_LUT",ni.minFilter=We,ni.magFilter=We,ni.wrapS=Zn,ni.wrapT=Zn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Sl=class{constructor(t={}){let{canvas:e=dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=mn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,g=new Set([ko,Bo,zo]),p=new Set([mn,Vn,Js,cs,Uo,Fo]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,E=null,x=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,F=null,P=null,H=null;this._outputColorSpace=an;let X=0,k=0,j=null,V=-1,K=null,tt=new be,wt=new be,Lt=null,Y=new Vt(0),et=0,yt=e.width,Nt=e.height,vt=1,Ht=null,Ae=null,Ft=new be(0,0,yt,Nt),he=new be(0,0,yt,Nt),fe=!1,Qt=new ki,Ge=new fo,Pe=!1,hn=!1,Te=new de,qn=new B,Ue=new be,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function Cn(){return j===null?vt:1}let U=n;function In(T,D){return e.getContext(T,D)}let Me,Se,pt,Le,Ut,kt,A,M,z,nt,Q,at,ut,$,Z,lt,L,J,q,ct,rt,ot,Pt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),U===null){let D="webgl2";if(U=In(D,T),U===null)throw In(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(T){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),zt("WebGLRenderer: "+T.message),T}function Xt(){Me=new Tg(U),Me.init(),rt=new o_(U,Me),Se=new pg(U,Me,t,rt),pt=new r_(U,Me),Se.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),F=U.createFramebuffer(),P=U.createFramebuffer(),H=U.createFramebuffer(),Le=new Rg(U),Ut=new Xx,kt=new a_(U,Me,pt,Ut,Se,rt,Le),A=new wg(R),M=new Ip(U),ot=new dg(U,M),z=new Eg(U,M,Le,ot),nt=new Ig(U,z,M,ot,Le),J=new Cg(U,Se,kt),Z=new mg(Ut),Q=new Wx(R,A,Me,Se,ot,Z),at=new u_(R,Ut),ut=new Yx,$=new jx(Me),L=new ug(R,A,pt,nt,m,l),lt=new s_(R,nt,Se),Pt=new d_(U,Le,Se,pt),q=new fg(U,Me,Le),ct=new Ag(U,Me,Le),Le.programs=Q.programs,R.capabilities=Se,R.extensions=Me,R.properties=Ut,R.renderLists=ut,R.shadowMap=lt,R.state=pt,R.info=Le}_!==mn&&(C=new Lg(_,e.width,e.height,o,s,r));let it=new bh(R,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(T){T!==void 0&&(vt=T,this.setSize(yt,Nt,!1))},this.getSize=function(T){return T.set(yt,Nt)},this.setSize=function(T,D,W=!0){if(it.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,Nt=D,e.width=Math.floor(T*vt),e.height=Math.floor(D*vt),W===!0&&(e.style.width=T+"px",e.style.height=D+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(yt*vt,Nt*vt).floor()},this.setDrawingBufferSize=function(T,D,W){yt=T,Nt=D,vt=W,e.width=Math.floor(T*W),e.height=Math.floor(D*W),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(_===mn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(Ft)},this.setViewport=function(T,D,W,O){T.isVector4?Ft.set(T.x,T.y,T.z,T.w):Ft.set(T,D,W,O),pt.viewport(tt.copy(Ft).multiplyScalar(Cn()).round())},this.getScissor=function(T){return T.copy(he)},this.setScissor=function(T,D,W,O){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,D,W,O),pt.scissor(wt.copy(he).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){pt.setScissorTest(fe=T)},this.setOpaqueSort=function(T){Ht=T},this.setTransparentSort=function(T){Ae=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,W=!0){let O=0;if(T){let G=!1;if(j!==null){let dt=j.texture.format;G=g.has(dt)}if(G){let dt=j.texture.type,Et=p.has(dt),ht=L.getClearColor(),Mt=L.getClearAlpha(),It=ht.r,Gt=ht.g,jt=ht.b;Et?(y[0]=It,y[1]=Gt,y[2]=jt,y[3]=Mt,U.clearBufferuiv(U.COLOR,0,y)):(b[0]=It,b[1]=Gt,b[2]=jt,b[3]=Mt,U.clearBufferiv(U.COLOR,0,b))}else O|=U.COLOR_BUFFER_BIT}D&&(O|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&U.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),L.dispose(),ut.dispose(),$.dispose(),kt.dispose(),Ut.dispose(),A.dispose(),nt.dispose(),z.dispose(),ot.dispose(),Pt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Gh),it.removeEventListener("sessionend",Hh),Ji.stop()};function Dt(T){T.preventDefault(),ih("WebGLRenderer: Context Lost."),I=!0}function Wt(){ih("WebGLRenderer: Context Restored."),I=!1;let T=Le.autoReset,D=lt.enabled,W=lt.autoUpdate,O=lt.needsUpdate,G=lt.type;Xt(),Le.autoReset=T,lt.enabled=D,lt.autoUpdate=W,lt.needsUpdate=O,lt.type=G}function xt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ue(T){let D=T.target;D.removeEventListener("dispose",ue),Fe(D)}function Fe(T){Ci(T),Ut.remove(T)}function Ci(T){let D=Ut.get(T).programs;D!==void 0&&(D.forEach(function(W){Q.releaseProgram(W)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,W,O,G,dt){D===null&&(D=An);let Et=G.isMesh&&G.matrixWorld.determinantAffine()<0,ht=Tf(T,D,W,O,G);pt.setMaterial(O,Et);let Mt=W.index,It=1;if(O.wireframe===!0){if(Mt=z.getWireframeAttribute(W),Mt===void 0)return;It=2}let Gt=W.drawRange,jt=W.attributes.position,At=Gt.start*It,te=(Gt.start+Gt.count)*It;dt!==null&&(At=Math.max(At,dt.start*It),te=Math.min(te,(dt.start+dt.count)*It)),Mt!==null?(At=Math.max(At,0),te=Math.min(te,Mt.count)):jt!=null&&(At=Math.max(At,0),te=Math.min(te,jt.count));let Re=te-At;if(Re<0||Re===1/0)return;ot.setup(G,O,ht,W,Mt);let me,pe=q;if(Mt!==null&&(me=M.get(Mt),pe=ct,pe.setIndex(me)),G.isMesh)O.wireframe===!0?(pt.setLineWidth(O.wireframeLinewidth*Cn()),pe.setMode(U.LINES)):pe.setMode(U.TRIANGLES);else if(G.isLine){let Ke=O.linewidth;Ke===void 0&&(Ke=1),pt.setLineWidth(Ke*Cn()),G.isLineSegments?pe.setMode(U.LINES):G.isLineLoop?pe.setMode(U.LINE_LOOP):pe.setMode(U.LINE_STRIP)}else G.isPoints?pe.setMode(U.POINTS):G.isSprite&&pe.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))pe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ke=G._multiDrawStarts,Rt=G._multiDrawCounts,rn=G._multiDrawCount,ae=Mt?M.get(Mt).bytesPerElement:1,Ki=Ut.get(O).currentProgram.getUniforms();for(let Qe=0;Qe<rn;Qe++)Ki.setValue(U,"_gl_DrawID",Qe),pe.render(Ke[Qe]/ae,Rt[Qe])}else if(G.isInstancedMesh)pe.renderInstances(At,Re,G.count);else if(W.isInstancedBufferGeometry){let Ke=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rt=Math.min(W.instanceCount,Ke);pe.renderInstances(At,Re,Rt)}else pe.render(At,Re)};function kh(T,D,W,O){N!==null&&T.isNodeMaterial&&N.setObject(O,T),Pe===!0&&Z.setState(T,W,!1),T.transparent===!0&&T.side===ti&&T.forceSinglePass===!1?(T.side=ln,T.needsUpdate=!0,cr(T,D,O),T.side=qi,T.needsUpdate=!0,cr(T,D,O),T.side=ti):cr(T,D,O)}this.compile=function(T,D,W=null){W===null&&(W=T),N!==null&&N.renderStart(T,D,W),E=$.get(W),E.init(D),w.push(E),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),T!==W&&T.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),hn=this.localClippingEnabled,Pe=Z.init(this.clippingPlanes,hn),Pe===!0&&Z.setGlobalState(this.clippingPlanes,D),N!==null&&lt.render(E.state.shadowsArray,W,D);let O=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let dt=G.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){let ht=dt[Et];kh(ht,W,D,G),O.add(ht)}else kh(dt,W,D,G),O.add(dt)}),E=w.pop(),N!==null&&N.renderEnd(),O},this.compileAsync=function(T,D,W=null){let O=this.compile(T,D,W);return new Promise(G=>{function dt(){if(O.forEach(function(Et){let Mt=Ut.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&O.delete(Et)}),O.size===0){G(T);return}setTimeout(dt,10)}Me.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let jl=null;function bf(T){jl&&jl(T)}function Gh(){Ji.stop()}function Hh(){Ji.start()}let Ji=new Hd;Ji.setAnimationLoop(bf),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(T){jl=T,it.setAnimationLoop(T),T===null?Ji.stop():Ji.start()},it.addEventListener("sessionstart",Gh),it.addEventListener("sessionend",Hh),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,D);let W=it.enabled===!0&&it.isPresenting===!0,O=C!==null&&(j===null||W)&&C.begin(R,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,D,j),E=$.get(T,w.length),E.init(D),E.state.textureUnits=kt.getTextureUnits(),w.push(E),Te.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ge.setFromArrayCamera(D):Qt.setFromProjectionMatrix(Te,Nn,D.reversedDepth),hn=this.localClippingEnabled,Pe=Z.init(this.clippingPlanes,hn),S=ut.get(T,x.length),S.init(),x.push(S),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&tc(Et,D,-1/0,R.sortObjects)}tc(T,D,0,R.sortObjects),S.finish(),N!==null&&N.updateLights(E.state.lightsArray),R.sortObjects===!0&&S.sort(Ht,Ae),Rn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Rn&&L.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&Z.beginShadows();let G=E.state.shadowsArray;if(lt.render(G,T,D),Pe===!0&&Z.endShadows(),(O&&C.hasRenderPass())===!1){let Et=S.opaque,ht=S.transmissive;if(E.setupLights(),D.isArrayCamera){let Mt=D.cameras;if(ht.length>0)for(let It=0,Gt=Mt.length;It<Gt;It++){let jt=Mt[It];Wh(Et,ht,T,jt)}Rn&&L.render(T);for(let It=0,Gt=Mt.length;It<Gt;It++){let jt=Mt[It];Vh(S,T,jt,jt.viewport)}}else ht.length>0&&Wh(Et,ht,T,D),Rn&&L.render(T),Vh(S,T,D)}j!==null&&k===0&&(kt.updateMultisampleRenderTarget(j),kt.updateRenderTargetMipmap(j)),O&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,D),ot.resetDefaultState(),V=-1,K=null,w.pop(),w.length>0?(E=w[w.length-1],kt.setTextureUnits(E.state.textureUnits),Pe===!0&&Z.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,N!==null&&N.renderEnd()};function tc(T,D,W,O){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Et=D.isArrayCamera?Ge:Qt;if(!T.frustumCulled||T.intersectsFrustum(Et)){O&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);let ht=nt.update(T),Mt=T.material;Mt.visible&&S.push(T,ht,Mt,W,Ue.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let Et=D.isArrayCamera?Ge:Qt;if(!T.frustumCulled||T.intersectsFrustum(Et)){let ht=nt.update(T),Mt=T.material;if(O&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ue.copy(ht.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(Mt)){let It=ht.groups;for(let Gt=0,jt=It.length;Gt<jt;Gt++){let At=It[Gt],te=Mt[At.materialIndex];te&&te.visible&&S.push(T,ht,te,W,Ue.z,At,D)}}else Mt.visible&&S.push(T,ht,Mt,W,Ue.z,null,D)}}}let dt=T.children;for(let Et=0,ht=dt.length;Et<ht;Et++)tc(dt[Et],D,W,O)}function Vh(T,D,W,O){let{opaque:G,transmissive:dt,transparent:Et}=T;E.setupLightsView(W),Pe===!0&&Z.setGlobalState(R.clippingPlanes,W),O&&pt.viewport(tt.copy(O)),G.length>0&&_a(G,D,W),dt.length>0&&_a(dt,D,W),Et.length>0&&_a(Et,D,W),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Wh(T,D,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let At=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new Sn(1,1,{generateMipmaps:!0,type:At?Wn:mn,minFilter:Hn,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let dt=E.state.transmissionRenderTarget[O.id],Et=O.viewport||tt;dt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),Mt=R.getActiveCubeFace(),It=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(Y),et=R.getClearAlpha(),et<1&&R.setClearColor(16777215,.5),R.clear(),Rn&&L.render(W);let Gt=R.toneMapping;R.toneMapping=ei;let jt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),Pe===!0&&Z.setGlobalState(R.clippingPlanes,O),_a(T,W,O),kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let te=0,Re=D.length;te<Re;te++){let me=D[te],{object:pe,geometry:Ke,material:Rt,group:rn}=me;if(Rt.side===ti&&pe.layers.test(O.layers)){let ae=Rt.side;Rt.side=ln,Rt.needsUpdate=!0,Xh(pe,W,O,Ke,Rt,rn),Rt.side=ae,Rt.needsUpdate=!0,At=!0}}At===!0&&(kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt))}R.setRenderTarget(ht,Mt,It),R.setClearColor(Y,et),jt!==void 0&&(O.viewport=jt),R.toneMapping=Gt}function _a(T,D,W){let O=D.isScene===!0?D.overrideMaterial:null;for(let G=0,dt=T.length;G<dt;G++){let Et=T[G],{object:ht,geometry:Mt,group:It}=Et,Gt=Et.material;Gt.allowOverride===!0&&O!==null&&(Gt=O),ht.layers.test(W.layers)&&Xh(ht,D,W,Mt,Gt,It)}}function Xh(T,D,W,O,G,dt){N!==null&&G.isNodeMaterial&&N.setObject(T,G),T.onBeforeRender(R,D,W,O,G,dt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(R,D,W,O,T,dt),G.transparent===!0&&G.side===ti&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,R.renderBufferDirect(W,D,O,G,T,dt),G.side=qi,G.needsUpdate=!0,R.renderBufferDirect(W,D,O,G,T,dt),G.side=ti):R.renderBufferDirect(W,D,O,G,T,dt),T.onAfterRender(R,D,W,O,G,dt)}function qh(T){let D=0;for(let W of T)W.texture!==null&&D++;return D}function cr(T,D,W){D.isScene!==!0&&(D=An);let O=Ut.get(T),G=E.state.lights,dt=E.state.shadowsArray,Et=G.state.version,ht=Q.getParameters(T,G.state,dt,D,W,E.state.lightProbeGridArray),Mt=Q.getProgramCacheKey(ht),It=O.programs;O.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,O.fog=D.fog;let Gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;O.envMap=A.get(T.envMap||O.environment,Gt),O.envMapRotation=O.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",ue),It=new Map,O.programs=It,O.programVariants=new Map);let jt=It.get(Mt);if(jt!==void 0){if(O.currentProgram===jt&&O.lightsStateVersion===Et)return $h(T,ht),jt}else ht.uniforms=Q.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,W,ht),T.onBeforeCompile(ht,R),jt=Q.acquireProgram(ht,Mt),It.set(Mt,jt),O.uniforms=ht.uniforms;let At=O.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(At.clippingPlanes=Z.uniform),$h(T,ht),O.needsLights=Af(T),O.lightsStateVersion=Et,O.needsLights&&(At.ambientLightColor.value=G.state.ambient,At.lightProbe.value=G.state.probe,At.sunLights.value=G.state.sun,At.sunLightShadows.value=G.state.sunShadow,At.directionalLights.value=G.state.directional,At.directionalLightShadows.value=G.state.directionalShadow,At.spotLights.value=G.state.spot,At.spotLightShadows.value=G.state.spotShadow,At.rectAreaLights.value=G.state.rectArea,At.ltc_1.value=G.state.rectAreaLTC1,At.ltc_2.value=G.state.rectAreaLTC2,At.pointLights.value=G.state.point,At.pointLightShadows.value=G.state.pointShadow,At.hemisphereLights.value=G.state.hemi,At.sunShadowMatrix.value=G.state.sunShadowMatrix,At.sunShadowCascade.value=G.state.sunShadowCascade,At.directionalShadowMatrix.value=G.state.directionalShadowMatrix,At.spotLightMatrix.value=G.state.spotLightMatrix,At.spotLightMap.value=G.state.spotLightMap,At.pointShadowMatrix.value=G.state.pointShadowMatrix),O.numLightProbeGrids=qh(E.state.lightProbeGridArray),O.currentProgram=jt,O.uniformsList=null,jt}function wf(T,D,W,O,G){let dt=Ut.get(T),Et=dt.currentProgram.id+","+O+","+G,ht=dt.programVariants.get(Et);return ht===void 0?(ht=cr(T,D,W),dt.programVariants.set(Et,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=O,dt.toneMapping=G),ht}function Yh(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=Ks.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function $h(T,D){let W=Ut.get(T);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Tf(T,D,W,O,G){D.isScene!==!0&&(D=An),kt.resetTextureUnits();let dt=D.fog,Et=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?D.environment:null,ht=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ee.workingColorSpace,Mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,It=A.get(O.envMap||Et,Mt),Gt=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,jt=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),At=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,Re=!!W.morphAttributes.color,me=ei;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(me=R.toneMapping);let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ke=pe!==void 0?pe.length:0,Rt=Ut.get(O),rn=E.state.lights;if(Pe===!0&&(hn===!0||T!==K)){let Ee=T===K&&O.id===V;Z.setState(O,T,Ee)}let ae=!1,Ki=!1;O.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==rn.state.version||G.isBatchedMesh&&Rt.batching===!1||!G.isBatchedMesh&&Rt.batching===!0||G.isBatchedMesh&&Rt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Rt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Rt.instancing===!1||!G.isInstancedMesh&&Rt.instancing===!0||G.isSkinnedMesh&&Rt.skinning===!1||!G.isSkinnedMesh&&Rt.skinning===!0||G.isInstancedMesh&&Rt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Rt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Rt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Rt.instancingMorph===!1&&G.morphTexture!==null||Rt.envMap!==It||O.fog===!0&&Rt.fog!==dt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Z.numPlanes||Rt.numIntersection!==Z.numIntersection)||Rt.vertexAlphas!==Gt||Rt.vertexTangents!==jt||Rt.morphTargets!==At||Rt.morphNormals!==te||Rt.morphColors!==Re||Rt.morphTargetsCount!==Ke||Rt.numLightProbeGrids!==qh(E.state.lightProbeGridArray)?ae=!0:(Rt.outputColorSpace!==ht||Rt.toneMapping!==me)&&(Ki=!0):(ae=!0,Rt.__version=O.version);let Qe=Rt.currentProgram;(ae===!0||Ki===!0)&&(Qe=Ki===!0?wf(O,D,G,ht,me):cr(O,D,G),N&&O.isNodeMaterial&&N.onUpdateProgram(O,Qe,Rt));let ya=!1,Ii=!1,Qi=!1,se=Qe.getUniforms(),He=Rt.uniforms;if(pt.useProgram(Qe.program)&&(ya=!0,Ii=!0,Qi=!0),O.id!==V&&(V=O.id,Ii=!0),ya||K!==T){pt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),se.setValue(U,"projectionMatrix",T.projectionMatrix),se.setValue(U,"viewMatrix",T.matrixWorldInverse);let Oe=se.map.cameraPosition;Oe!==void 0&&Oe.setValue(U,qn.setFromMatrixPosition(T.matrixWorld)),Se.logarithmicDepthBuffer&&se.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&se.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Ii=!0,Qi=!0)}if(Rt.needsLights&&(rn.state.sunShadowMap.length>0&&se.setValue(U,"sunShadowMap",rn.state.sunShadowMap,kt),rn.state.directionalShadowMap.length>0&&se.setValue(U,"directionalShadowMap",rn.state.directionalShadowMap,kt),rn.state.spotShadowMap.length>0&&se.setValue(U,"spotShadowMap",rn.state.spotShadowMap,kt),rn.state.pointShadowMap.length>0&&se.setValue(U,"pointShadowMap",rn.state.pointShadowMap,kt)),G.isSkinnedMesh){se.setOptional(U,G,"bindMatrix"),se.setOptional(U,G,"bindMatrixInverse");let Ee=G.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),se.setValue(U,"boneTexture",Ee.boneTexture,kt))}G.isBatchedMesh&&(se.setOptional(U,G,"batchingTexture"),se.setValue(U,"batchingTexture",G._matricesTexture,kt),se.setOptional(U,G,"batchingIdTexture"),se.setValue(U,"batchingIdTexture",G._indirectTexture,kt),se.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&se.setValue(U,"batchingColorTexture",G._colorsTexture,kt));let Fn=W.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&J.update(G,W,Qe),(Ii||Rt.receiveShadow!==G.receiveShadow)&&(Rt.receiveShadow=G.receiveShadow,se.setValue(U,"receiveShadow",G.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&D.environment!==null&&(He.envMapIntensity.value=D.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=p_()),Ii){if(se.setValue(U,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights&&Ef(He,Qi),dt&&O.fog===!0&&at.refreshFogUniforms(He,dt),at.refreshMaterialUniforms(He,O,vt,Nt,E.state.transmissionRenderTarget[T.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ee=v,Oe=0;for(let li of E.state.lightProbeGridArray)li.texture!==null&&(Ee.textures[Oe]=li.texture,Ee.min[Oe]=li.boundingBox.min,Ee.max[Oe]=li.boundingBox.max,Ee.resolution[Oe]=li.resolution,Oe++);for(let li in Ee)Ee[li].length=Oe;He.probesSH.value=Ee.textures,He.probesMin.value=Ee.min,He.probesMax.value=Ee.max,He.probesResolution.value=Ee.resolution}Ks.upload(U,Yh(Rt),He,kt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ks.upload(U,Yh(Rt),He,kt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&se.setValue(U,"center",G.center),se.setValue(U,"modelViewMatrix",G.modelViewMatrix),se.setValue(U,"normalMatrix",G.normalMatrix),se.setValue(U,"modelMatrix",G.matrixWorld),O.uniformsGroups!==void 0){let Ee=O.uniformsGroups;for(let Oe=0,li=Ee.length;Oe<li;Oe++){let Jh=Ee[Oe];Pt.update(Jh,Qe),Pt.bind(Jh,Qe)}}return Qe}function Ef(T,D){T.ambientLightColor.needsUpdate=D,T.lightProbe.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function Af(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,D,W){let O=Ut.get(T);O.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ut.get(T.texture).__webglTexture=D,Ut.get(T.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let W=Ut.get(T);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,W=0){j=T,X=D,k=W;let O=null,G=!1,dt=!1;if(T){let ht=Ut.get(T);if(ht.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),tt.copy(T.viewport),wt.copy(T.scissor),Lt=T.scissorTest,pt.viewport(tt),pt.scissor(wt),pt.setScissorTest(Lt),V=-1;return}else if(ht.__webglFramebuffer===void 0)kt.setupRenderTarget(T);else if(ht.__hasExternalTextures)kt.rebindTextures(T,Ut.get(T.texture).__webglTexture,Ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(ht.__boundDepthTexture!==Gt){if(Gt!==null&&Ut.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(T)}}let Mt=T.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let It=Ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[D])?O=It[D][W]:O=It[D],G=!0):T.samples>0&&kt.useMultisampledRTT(T)===!1?O=Ut.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?O=It[W]:O=It,tt.copy(T.viewport),wt.copy(T.scissor),Lt=T.scissorTest}else tt.copy(Ft).multiplyScalar(vt).floor(),wt.copy(he).multiplyScalar(vt).floor(),Lt=fe;if(W!==0&&(O=F),pt.bindFramebuffer(U.FRAMEBUFFER,O)&&pt.drawBuffers(T,O),pt.viewport(tt),pt.scissor(wt),pt.setScissorTest(Lt),G){let ht=Ut.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ht.__webglTexture,W)}else if(dt){let ht=D;for(let Mt=0;Mt<T.textures.length;Mt++){let It=Ut.get(T.textures[Mt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Mt,It.__webglTexture,W,ht)}}else if(T!==null&&W!==0){let ht=Ut.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,W)}V=-1};function Zh(T){let D=Ut.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=Se.textureFormatReadable(T.format),D.__typeReadable=Se.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,W,O,G,dt,Et,ht=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){pt.bindFramebuffer(U.FRAMEBUFFER,Mt);try{let It=T.textures[ht],Gt=It.format,jt=It.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let At=Zh(It);if(At.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-O&&W>=0&&W<=T.height-G&&U.readPixels(D,W,O,G,rt.convert(Gt),rt.convert(jt),dt)}finally{let It=j!==null?Ut.get(j).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,D,W,O,G,dt,Et,ht=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(D>=0&&D<=T.width-O&&W>=0&&W<=T.height-G){pt.bindFramebuffer(U.FRAMEBUFFER,Mt);let It=T.textures[ht],Gt=It.format,jt=It.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let At=Zh(It);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(D,W,O,G,rt.convert(Gt),rt.convert(jt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Re=j!==null?Ut.get(j).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Re);let me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await pd(U,me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(te),U.deleteSync(me),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,W=0){let O=Math.pow(2,-W),G=Math.floor(T.image.width*O),dt=Math.floor(T.image.height*O),Et=D!==null?D.x:0,ht=D!==null?D.y:0;kt.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Et,ht,G,dt),pt.unbindTexture()},this.copyTextureToTexture=function(T,D,W=null,O=null,G=0,dt=0){let Et,ht,Mt,It,Gt,jt,At,te,Re,me=T.isCompressedTexture?T.mipmaps[dt]:T.image;if(W!==null)Et=W.max.x-W.min.x,ht=W.max.y-W.min.y,Mt=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,Gt=W.min.y,jt=W.isBox3?W.min.z:0;else{let se=Math.pow(2,-G);Et=Math.floor(me.width*se),ht=Math.floor(me.height*se),T.isDataArrayTexture?Mt=me.depth:T.isData3DTexture?Mt=Math.floor(me.depth*se):Mt=1,It=0,Gt=0,jt=0}O!==null?(At=O.x,te=O.y,Re=O.z):(At=0,te=0,Re=0);let pe=rt.convert(D.format),Ke=rt.convert(D.type),Rt;D.isData3DTexture?(kt.setTexture3D(D,0),Rt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(kt.setTexture2DArray(D,0),Rt=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(D,0),Rt=U.TEXTURE_2D),pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let rn=pt.getParameter(U.UNPACK_ROW_LENGTH),ae=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),Ki=pt.getParameter(U.UNPACK_SKIP_PIXELS),Qe=pt.getParameter(U.UNPACK_SKIP_ROWS),ya=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,It),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);let Ii=T.isDataArrayTexture||T.isData3DTexture,Qi=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let se=Ut.get(T),He=Ut.get(D),Fn=Ut.get(se.__renderTarget),Ee=Ut.get(He.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,Fn.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Oe=0;Oe<Mt;Oe++)Ii&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(T).__webglTexture,G,jt+Oe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(D).__webglTexture,dt,Re+Oe)),U.blitFramebuffer(It,Gt,It+Et,Gt+ht,At,te,At+Et,te+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Ut.has(T)){let se=Ut.get(T),He=Ut.get(D);pt.bindFramebuffer(U.READ_FRAMEBUFFER,P),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Fn=0;Fn<Mt;Fn++)Ii?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.__webglTexture,G,jt+Fn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,se.__webglTexture,G),Qi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.__webglTexture,dt,Re+Fn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,He.__webglTexture,dt),G!==0?U.blitFramebuffer(It,Gt,It+Et,Gt+ht,At,te,At+Et,te+ht,U.COLOR_BUFFER_BIT,U.NEAREST):Qi?U.copyTexSubImage3D(Rt,dt,At,te,Re+Fn,It,Gt,Et,ht):U.copyTexSubImage2D(Rt,dt,At,te,It,Gt,Et,ht);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Qi?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Rt,dt,At,te,Re,Et,ht,Mt,pe,Ke,me.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Rt,dt,At,te,Re,Et,ht,Mt,pe,me.data):U.texSubImage3D(Rt,dt,At,te,Re,Et,ht,Mt,pe,Ke,me):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,At,te,Et,ht,pe,Ke,me.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,At,te,me.width,me.height,pe,me.data):U.texSubImage2D(U.TEXTURE_2D,dt,At,te,Et,ht,pe,Ke,me);pt.pixelStorei(U.UNPACK_ROW_LENGTH,rn),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ki),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Qe),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,ya),dt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Rt),pt.unbindTexture()},this.initRenderTarget=function(T){Ut.get(T).__webglFramebuffer===void 0&&kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?kt.setTextureCube(T,0):T.isData3DTexture?kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?kt.setTexture2DArray(T,0):kt.setTexture2D(T,0),pt.unbindTexture()},this.resetState=function(){X=0,k=0,j=null,pt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var $e=class{constructor(t=0){this.pos=[],this.nor=[],this.col=[],this.uv=[],this.idx=[],this.round=t}box(t,e,n,s,r,a,o,l=0){let c=Math.min(this.round*Math.min(s,r,a),s/2,r/2,a/2);if(c>1e-4)return this.rbox(t,e,n,s,r,a,c,o,l);let h=t-s/2,d=t+s/2,u=e-r/2,f=e+r/2,m=n-a/2,_=n+a/2,g=[[[1,0,0],[d,u,_],[d,u,m],[d,f,m],[d,f,_]],[[-1,0,0],[h,u,m],[h,u,_],[h,f,_],[h,f,m]],[[0,1,0],[h,f,_],[d,f,_],[d,f,m],[h,f,m]],[[0,-1,0],[h,u,m],[d,u,m],[d,u,_],[h,u,_]],[[0,0,1],[h,u,_],[d,u,_],[d,f,_],[h,f,_]],[[0,0,-1],[d,u,m],[h,u,m],[h,f,m],[d,f,m]]];for(let[p,y,b,v,S]of g){let E=this.pos.length/3;for(let x of[y,b,v,S])this.pos.push(x[0],x[1],x[2]),this.nor.push(p[0],p[1],p[2]),this.col.push(o.r,o.g,o.b),l>0?p[1]!==0?this.uv.push(x[0]*l,x[2]*l):p[0]!==0?this.uv.push(x[2]*l,x[1]*l):this.uv.push(x[0]*l,x[1]*l):this.uv.push(0,0);this.idx.push(E,E+1,E+2,E,E+2,E+3)}return this}rbox(t,e,n,s,r,a,o,l,c){let h=[s/2,r/2,a/2],d=[];for(let g=0;g<3;g++)for(let p of[-1,1]){let y=(g+1)%3,b=(g+2)%3;for(let v of[-1,1])for(let S of[-1,1]){let E=[0,0,0],x=[0,0,0];E[g]=p*h[g],E[y]=v*(h[y]-o),E[b]=S*(h[b]-o),x[g]=p;let w=t+E[0],C=e+E[1],R=n+E[2];d[(g*2+(p>0?1:0))*4+(v>0?1:0)+(S>0?2:0)]=this.pos.length/3,this.pos.push(w,C,R),this.nor.push(x[0],x[1],x[2]),this.col.push(l.r,l.g,l.b),c>0?g===1?this.uv.push(w*c,R*c):g===0?this.uv.push(R*c,C*c):this.uv.push(w*c,C*c):this.uv.push(0,0)}}let u=(g,p,y)=>d[(g*2+(p>0?1:0))*4+(y[(g+1)%3]>0?1:0)+(y[(g+2)%3]>0?2:0)],f=this.pos,m=(g,p,y)=>{let b=f[g*3]-t,v=f[g*3+1]-e,S=f[g*3+2]-n,E=f[p*3]-f[g*3],x=f[p*3+1]-f[g*3+1],w=f[p*3+2]-f[g*3+2],C=f[y*3]-f[g*3],R=f[y*3+1]-f[g*3+1],I=f[y*3+2]-f[g*3+2],N=x*I-w*R,F=w*C-E*I,P=E*R-x*C,H=b+(E+C)/3,X=v+(x+R)/3,k=S+(w+I)/3;N*H+F*X+P*k>=0?this.idx.push(g,p,y):this.idx.push(g,y,p)},_=(g,p,y,b)=>{m(g,p,y),m(g,y,b)};for(let g=0;g<3;g++)for(let p of[-1,1]){let y=(g+1)%3,b=(g+2)%3,v=[0,0,0];v[g]=p,v[y]=-1,v[b]=-1;let S=u(g,p,v);v[y]=1;let E=u(g,p,v);v[b]=1;let x=u(g,p,v);v[y]=-1;let w=u(g,p,v);_(S,E,x,w)}for(let g=0;g<3;g++)for(let p=g+1;p<3;p++){let y=3-g-p;for(let b of[-1,1])for(let v of[-1,1]){let S=[0,0,0];S[g]=b,S[p]=v,S[y]=-1;let E=u(g,b,S),x=u(p,v,S);S[y]=1;let w=u(g,b,S),C=u(p,v,S);_(E,w,C,x)}}for(let g of[-1,1])for(let p of[-1,1])for(let y of[-1,1]){let b=[g,p,y];m(u(0,g,b),u(1,p,b),u(2,y,b))}return this}build(){let t=new qe;return t.setAttribute("position",new ge(this.pos,3)),t.setAttribute("normal",new ge(this.nor,3)),t.setAttribute("color",new ge(this.col,3)),t.setAttribute("uv",new ge(this.uv,2)),t.setIndex(this.idx),t.computeBoundingSphere(),t}};function Un(i,t,e,{shadow:n=!1,colors:s=!0}={}){let r=new Fr(i,t,e);return r.instanceMatrix.setUsage(_l),s&&(r.instanceColor=new is(new Float32Array(e*3).fill(1),3),r.instanceColor.setUsage(_l)),r.frustumCulled=!1,r.castShadow=n,r.count=0,r}function si(i,t,e,n,s,r,a,o,l,c,h,d,u){let f=Math.cos(a),m=Math.sin(a),_=h*l,g=d*c,p=u*l,y=_,b=f*g-m*p,v=m*g+f*p,S=Math.cos(r),E=Math.sin(r),x=a+o,w=Math.cos(x),C=Math.sin(x);i[t]=S*l,i[t+1]=0,i[t+2]=-E*l,i[t+3]=0,i[t+4]=E*C*c,i[t+5]=w*c,i[t+6]=S*C*c,i[t+7]=0,i[t+8]=E*w*l,i[t+9]=-C*l,i[t+10]=S*w*l,i[t+11]=0,i[t+12]=e+S*y+E*v,i[t+13]=n+b,i[t+14]=s-E*y+S*v,i[t+15]=1}function wn(i,t,e,n,s,r,a,o,l){let c=Math.cos(r),h=Math.sin(r);i[t]=c*a,i[t+1]=0,i[t+2]=-h*a,i[t+3]=0,i[t+4]=0,i[t+5]=o,i[t+6]=0,i[t+7]=0,i[t+8]=h*l,i[t+9]=0,i[t+10]=c*l,i[t+11]=0,i[t+12]=e,i[t+13]=n,i[t+14]=s,i[t+15]=1}function wh(i,t,e,n,s,r,a,o,l,c){let h=o,d=-r,u=Math.hypot(h,d);u<1e-5&&(h=1,d=0,u=1),h/=u,d/=u;let f=a*d,m=o*h-r*d,_=-a*h;i[t]=h*c,i[t+1]=0,i[t+2]=d*c,i[t+3]=0,i[t+4]=f*c,i[t+5]=m*c,i[t+6]=_*c,i[t+7]=0,i[t+8]=r*l,i[t+9]=a*l,i[t+10]=o*l,i[t+11]=0,i[t+12]=e,i[t+13]=n,i[t+14]=s,i[t+15]=1}function la(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ca(i,t,e=!0){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d");t(s,i);let r=new Br(n);return r.colorSpace=an,e&&(r.wrapS=r.wrapT=Bs),r.magFilter=We,r.minFilter=Hn,r.generateMipmaps=!0,r}function ha(i,t,e,n,s){for(let r=0;r<s;r++){i.fillStyle=n[Math.floor(e()*n.length)];let a=e()<.15?2:1;i.fillRect(Math.floor(e()*t),Math.floor(e()*t),a,a)}}function jd(){let i=ca(128,(r,a)=>{let o=la(11);r.fillStyle="#3b4734",r.fillRect(0,0,a,a);for(let l=0;l<16;l++){let c=o()*a,h=o()*a,d=12+o()*22,u=o()<.55;for(let f of[-a,0,a])for(let m of[-a,0,a]){let _=r.createRadialGradient(c+f,h+m,0,c+f,h+m,d);_.addColorStop(0,u?"rgba(20,26,18,0.16)":"rgba(110,120,86,0.10)"),_.addColorStop(1,u?"rgba(20,26,18,0)":"rgba(110,120,86,0)"),r.fillStyle=_,r.fillRect(c+f-d,h+m-d,d*2,d*2)}}ha(r,a,o,["#45533c","#333e2d","#4d5039","#404d38","#2c3527"],2600)}),t=ca(64,(r,a)=>{let o=la(23);r.fillStyle="#3b322e",r.fillRect(0,0,a,a);let l=["#6b4a3c","#624335","#73503f","#5a3d31","#684838"];for(let c=0;c<8;c++){let h=c%2?8:0;for(let d=-16;d<a;d+=16)r.fillStyle=l[Math.floor(o()*l.length)],r.fillRect(d+h+1,c*8+1,15,7),o()<.3&&(r.fillStyle="rgba(0,0,0,0.12)",r.fillRect(d+h+1,c*8+5,15,3))}ha(r,a,o,["rgba(0,0,0,0.2)","rgba(255,255,255,0.05)"],500)}),e=ca(64,(r,a)=>{let o=la(37);r.fillStyle="#6a4b2a",r.fillRect(0,0,a,a);for(let l=0;l<a;l+=8)r.fillStyle=["#7a5630","#6f4e2b","#80603a"][Math.floor(o()*3)],r.fillRect(0,l,a,7),r.fillStyle="rgba(0,0,0,0.3)",r.fillRect(0,l+7,a,1);r.fillStyle="#4d351c",r.fillRect(0,0,a,5),r.fillRect(0,a-5,a,5),r.fillRect(0,0,5,a),r.fillRect(a-5,0,5,a),r.fillStyle="#3c2915";for(let[l,c]of[[2,2],[a-4,2],[2,a-4],[a-4,a-4]])r.fillRect(l,c,2,2);ha(r,a,o,["rgba(0,0,0,0.2)","rgba(255,230,180,0.07)"],400)}),n=ca(64,(r,a)=>{let o=la(41);r.fillStyle="#3a3f47",r.fillRect(0,0,a,a),ha(r,a,o,["#41464f","#33383f","#484d56","#2e3238"],900),r.fillStyle="rgba(0,0,0,0.2)",r.fillRect(0,0,a,1),r.fillRect(0,32,a,1),r.fillRect(0,0,1,a),r.fillRect(32,0,1,a),r.fillStyle="rgba(0,0,0,0.12)";for(let l=0;l<6;l++)r.fillRect(Math.floor(o()*a),Math.floor(o()*a),1,6+Math.floor(o()*10))}),s=ca(64,(r,a)=>{let o=la(53);r.fillStyle="#56606b",r.fillRect(0,0,a,a),ha(r,a,o,["#5f6a76","#4c5560","#687380"],500),r.fillStyle="#39414a",r.fillRect(0,0,a,2),r.fillRect(0,a-2,a,2),r.fillRect(0,0,2,a),r.fillRect(a-2,0,2,a);for(let l=-64;l<a;l+=12)r.fillStyle="#a98a34",r.fillRect(l,a-12,6,8),r.fillStyle="#3d444c",r.fillRect(l+6,a-12,6,8);r.fillStyle="#8b97a5";for(let[l,c]of[[5,5],[a-8,5],[5,a-20],[a-8,a-20]])r.fillRect(l,c,3,3)});return{ground:i,brick:t,crate:e,concrete:n,plate:s}}var Ze=xe.particles,Th=xe.decals,El=class{constructor(t){this.scene=t,this.budget=1,this.flashK=1,this.cx=0,this.cy=0,this.cz=0,this.px=new Float32Array(Ze),this.py=new Float32Array(Ze),this.pz=new Float32Array(Ze),this.vx=new Float32Array(Ze),this.vy=new Float32Array(Ze),this.vz=new Float32Array(Ze),this.life=new Float32Array(Ze),this.max=new Float32Array(Ze),this.size=new Float32Array(Ze),this.grav=new Float32Array(Ze),this.drag=new Float32Array(Ze),this.cr=new Float32Array(Ze),this.cg=new Float32Array(Ze),this.cb=new Float32Array(Ze),this.head=0,this.alive=0,this.pMesh=Un(new fn(1,1,1),new Ye({color:16777215}),Ze),t.add(this.pMesh);let e=new Gi(1,9);e.rotateX(-Math.PI/2),this.dMesh=Un(e,new Ye({color:16777215,transparent:!0,opacity:.8,depthWrite:!1}),Th),this.dMesh.renderOrder=1,this.dCount=0,this.dHead=0,t.add(this.dMesh),this.flashes=[];let n=new Hr(1,1);for(let r=0;r<8;r++){let a=new we(n,new Ye({color:16752704,transparent:!0,opacity:0,blending:Yi,depthWrite:!1}));a.visible=!1,a.frustumCulled=!1,t.add(a),this.flashes.push({m:a,t:1,r:1})}this.flashI=0,this.beams=[];let s=new fn(1,1,1);for(let r=0;r<4;r++){let a=new we(s,new Ye({color:9431551,transparent:!0,opacity:0,blending:Yi,depthWrite:!1}));a.visible=!1,a.frustumCulled=!1,t.add(a),this.beams.push({m:a,t:1})}this.beamI=0,this._v=new B,this._v2=new B}particle(t,e,n,s,r,a,o,l,c,h,d,u,f){let m=this.head;this.head=(this.head+1)%Ze,this.px[m]=t,this.py[m]=e,this.pz[m]=n,this.vx[m]=s,this.vy[m]=r,this.vz[m]=a,this.life[m]=o,this.max[m]=o,this.size[m]=l,this.grav[m]=u,this.drag[m]=f,this.cr[m]=c,this.cg[m]=h,this.cb[m]=d}burst(t,e,n,s,r,a,o,l,c,h,d,u,f,m,_,g=1){t=Math.max(1,Math.round(t*this.budget));for(let p=0;p<t;p++){let y=Math.random()*Math.PI*2,b=o*(.35+Math.random()*.65),v=Math.cos(y)*g,S=Math.sin(y)*g,E=r*o*.6+v*b,x=a*o*.6+S*b;this.particle(e,n,s,E,l*(.4+Math.random()*.8),x,c*(.6+Math.random()*.6),h*(.6+Math.random()*.7),d,u,f,m,_)}}blood(t,e,n,s,r,a,o){let l=o?.5:.22;this.burst(a?10:4,t,e,n,s,r,a?4.5:3,2.2,.55,.09,l,.02,.02,12,1.5)}bloodPool(t,e,n){this.burst(6,t,.15,e,0,0,2.5,3,.7,.12,.2,.02,.02,12,1.5);let s=2+(Math.random()*2|0);for(let r=0;r<s;r++)this.decal(t+(Math.random()-.5)*n*2.6,e+(Math.random()-.5)*n*2.6,n*(.5+Math.random()*.7),.05+Math.random()*.04)}decal(t,e,n,s){let r=this.dHead;this.dHead=(this.dHead+1)%Th,this.dCount<Th&&this.dCount++;let a=this.dMesh.instanceMatrix.array,o=r*16;wn(a,o,t,.025+r%7*.0015,e,Math.random()*6.28,n,1,n*(.7+Math.random()*.6));let l=this.dMesh.instanceColor.array,c=r*3;l[c]=s,l[c+1]=.012,l[c+2]=.012,this.dMesh.count=this.dCount,this.dMesh.instanceMatrix.needsUpdate=!0,this.dMesh.instanceColor.needsUpdate=!0}sparks(t,e,n){this.burst(5,t,e,n,0,0,5,2.5,.22,.05,1,.85,.4,9,1,1),this.particle(t,e,n,0,.5,0,.25,.22,.35,.35,.35,-1,2)}explosion(t,e,n,s){let r=26+s*5;this.burst(r,t,e,n,0,0,s*2.6,s*1.6,.45,.34,1,.55,.12,2,2.2),this.burst(r*.5,t,e+.2,n,0,0,s*1.4,s*1.8,.9,.5,.22,.2,.2,-1.5,1.6),this.burst(r*.6,t,e,n,0,0,s*4,s*3,.5,.1,1,.9,.5,14,.6);let a=this.flashes[this.flashI];this.flashI=(this.flashI+1)%this.flashes.length,a.t=0,a.r=s,a.m.position.set(t,e+.3,n),a.m.visible=!0,this.decal(t,n,s*.75,.05)}fireImpact(t,e){this.burst(12,t,.4,e,0,0,3.5,3.5,.4,.26,1,.45,.1,3,2)}trail(t,e,n,s,r,a,o){this.particle(t+(Math.random()-.5)*.1,e+(Math.random()-.5)*.1,n+(Math.random()-.5)*.1,0,.3,0,.35,o,s,r,a,-1,1)}debris(t,e,n,s,r){this.burst(14,t,1.1,e,0,0,4.5,4,.7,.2,n,s,r,14,.8)}beam(t,e,n,s,r,a){let o=this.beams[this.beamI];this.beamI=(this.beamI+1)%this.beams.length;let l=Math.hypot(s-t,r-e,a-n);o.m.position.set((t+s)/2,(e+r)/2,(n+a)/2),o.m.scale.set(.09,.09,l),this._v.set(s,r,a),o.m.lookAt(this._v),o.t=0,o.m.visible=!0}setCam(t){this.cx=t.x,this.cy=t.y,this.cz=t.z}update(t){let e=this.pMesh.instanceMatrix.array,n=this.pMesh.instanceColor.array,s=0;for(let r=0;r<Ze;r++){if(this.life[r]<=0||(this.life[r]-=t,this.life[r]<=0))continue;let a=Math.max(0,1-this.drag[r]*t);this.vx[r]*=a,this.vz[r]*=a,this.vy[r]=this.vy[r]*a-this.grav[r]*t,this.px[r]+=this.vx[r]*t,this.py[r]+=this.vy[r]*t,this.pz[r]+=this.vz[r]*t,this.py[r]<.04&&(this.py[r]=.04,this.vy[r]*=-.3,this.vx[r]*=.55,this.vz[r]*=.55);let o=this.px[r]-this.cx,l=this.py[r]-this.cy,c=this.pz[r]-this.cz;if(o*o+l*l+c*c<2.2)continue;let h=this.life[r]/this.max[r],d=this.size[r]*(h<.5?h*2:1),u=s*16;e[u]=d,e[u+1]=0,e[u+2]=0,e[u+3]=0,e[u+4]=0,e[u+5]=d,e[u+6]=0,e[u+7]=0,e[u+8]=0,e[u+9]=0,e[u+10]=d,e[u+11]=0,e[u+12]=this.px[r],e[u+13]=this.py[r],e[u+14]=this.pz[r],e[u+15]=1,n[s*3]=this.cr[r],n[s*3+1]=this.cg[r],n[s*3+2]=this.cb[r],s++}this.alive=s,this.pMesh.count=s,this.pMesh.instanceMatrix.needsUpdate=!0,this.pMesh.instanceColor.needsUpdate=!0;for(let r of this.flashes){if(!r.m.visible)continue;if(r.t+=t/.24,r.t>=1){r.m.visible=!1;continue}let a=r.r*(.35+.75*r.t);r.m.scale.set(a,a,a),r.m.material.opacity=.85*(1-r.t)*this.flashK}for(let r of this.beams){if(!r.m.visible)continue;if(r.t+=t/.28,r.t>=1){r.m.visible=!1;continue}let a=.1*(1-r.t)+.01;r.m.scale.x=a,r.m.scale.y=a,r.m.material.opacity=.95*(1-r.t)}}clear(){this.life.fill(0),this.dCount=0,this.dHead=0,this.dMesh.count=0;for(let t of this.flashes)t.m.visible=!1;for(let t of this.beams)t.m.visible=!1}};var Eh=xe.zombies,le=i=>new Vt(i),Ah=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},ua=.3;function Rh(i,t=ze[0],e=0){let n=new $e(e),s=le(t.dark),r=le(t.body),a=le(t.accent),o=le(t.body),l=le(10695721),c=le(12751644),h=le(4572384);switch(i){case"pistol":n.box(0,-.05,.04,.045,.11,.055,s).box(0,.02,-.07,.045,.055,.22,r);break;case"uzi":n.box(0,0,-.06,.06,.09,.3,r).box(0,-.11,0,.04,.16,.055,s).box(0,.01,-.27,.03,.03,.14,s);break;case"shotgun":n.box(0,0,.12,.05,.08,.24,a).box(0,.02,-.3,.05,.05,.7,r).box(0,-.03,-.25,.07,.05,.2,a);break;case"grenade":n.box(0,0,-.12,.1,.13,.1,o).box(0,.08,-.12,.04,.04,.04,r);break;case"barrel":n.box(0,0,-.16,.2,.26,.2,l).box(0,.05,-.16,.21,.04,.21,c);break;case"wall":n.box(0,0,-.2,.32,.22,.05,le(8017456)).box(0,0,-.228,.32,.04,.01,s);break;case"mine":n.box(0,-.03,-.15,.22,.06,.22,o).box(0,.01,-.15,.05,.03,.05,l);break;case"charge":n.box(0,0,-.15,.2,.14,.16,s).box(0,.09,-.15,.02,.1,.02,r).box(0,0,-.235,.1,.06,.01,c);break;case"rocket":n.box(0,.03,-.15,.11,.11,.8,o).box(0,-.06,-.02,.04,.1,.05,s).box(0,.03,.28,.14,.14,.08,s);break;case"railgun":n.box(0,.02,-.35,.07,.09,.9,r).box(0,.02,-.35,.075,.02,.7,h).box(0,-.07,.02,.045,.11,.06,s);break;default:n.box(0,0,0,.05,.05,.2,r)}return n.build()}var m_={pistol:-.2,uzi:-.36,shotgun:-.66,rocket:-.56,railgun:-.82};function Ch(i,t){let e=i.attributes.position,n=e.count,s=new Float32Array(n*3),r=new Vt;for(let a=0;a<n;a++)t(e.getY(a),r),s[a*3]=r.r,s[a*3+1]=r.g,s[a*3+2]=r.b;return i.setAttribute("color",new dn(s,3)),i}var Al=class{constructor(t){this.canvas=t,(this.renderer=new Sl({canvas:t,antialias:!0,powerPreference:"high-performance"})).setClearColor(1054755),this.scene=new Pr,this.scene.fog=new Ir(1054755,.021),this.camera=new en(75,1,.08,260),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.quality={pr:1,shadows:!1,blob:!0,particles:1},this.tex=jd(),this.fx=new El(this.scene),this.col=new Vt,this.camDist=4.4,this.shake=0,this.muzzleT=0,this.boomT=0,this.orbit=0,this.time=0,this.worldBuilt=!1,this.weaponIndex=-1,this.comfort={bob:0,shake:0,flash:1,round:!0},this.motion=0,this.deadY=0,this.hasPrev=!1,this.prevX=0,this.prevZ=0,this.prevYaw=0,this.guns=Jt.map(n=>Rh(n.id,ze[0],ua)),this.buildLights(),this.buildSky(),this.buildZombies(),this.buildDynamic(),this.buildPlayer()}buildLights(){let t=this.scene;this.hemi=new Wr(10466524,3814700,2),t.add(this.hemi),this.moon=new $r(12570879,2.2),this.moon.position.set(30,50,20),t.add(this.moon),t.add(this.moon.target);let e=this.moon.shadow.camera;e.left=-40,e.right=40,e.top=40,e.bottom=-40,e.near=1,e.far=150,this.moon.shadow.mapSize.set(2048,2048),this.moon.shadow.bias=-6e-4,this.moon.shadow.normalBias=.04,this.torch=new rs(16769712,30,38,1.2),t.add(this.torch),this.muzzleLight=new rs(16760928,0,16,1.6),this.camera.add(this.muzzleLight),this.muzzleLight.position.set(.2,-.1,-.9),this.boomLight=new rs(16748608,0,45,1.5),t.add(this.boomLight)}buildSky(){let e=new Float32Array(960);for(let a=0;a<320;a++){let o=Ah(a,1)*Math.PI*2,l=.12+Ah(a,2)*1.35,c=230;e[a*3]=40+Math.cos(o)*Math.cos(l)*c,e[a*3+1]=Math.sin(l)*c,e[a*3+2]=40+Math.sin(o)*Math.cos(l)*c}let n=new qe;n.setAttribute("position",new dn(e,3));let s=new Or(n,new Ws({color:13621503,size:1.6,sizeAttenuation:!1,fog:!1}));s.frustumCulled=!1,this.scene.add(s);let r=new we(new Gi(10,24),new Ye({color:14674175,fog:!1}));r.position.set(-70,130,-120),r.lookAt(40,0,40),this.scene.add(r)}buildZombies(){let t=new pn({vertexColors:!0}),e=(m,_=t,g=Eh,p=!0)=>{let y=m(0),b=m(ua),v=Un(this.comfort.round?b:y,_,g,{shadow:p});return v.userData.box=y,v.userData.round=b,this.scene.add(v),v},n=le(10465423),s=le(6122362),r=le(3882826),a=le(2303275),o=le(2830122),l=le(4855058),c=(m,_,g,p,y,b,v)=>S=>new $e(S).box(p,y,b,m,_,g,v).build(),h=m=>new $e(m).box(0,0,0,.4,.4,.4,n).box(0,.2,-.01,.42,.1,.42,o).box(0,-.1,m?.185:.2,.16,.05,.02,l).build(),d=m=>new $e(m).box(0,-.3,0,.22,.6,.22,r).box(0,-.675,.02,.23,.15,.27,a).build(),u=m=>m?.172:.2;this.zTorso=e(c(.5,.62,.28,0,0,0,s)),this.zHead=e(h),this.zArmL=e(c(.17,.62,.17,0,-.31,0,n)),this.zArmR=e(c(.17,.62,.17,0,-.31,0,n)),this.zLegL=e(d),this.zLegR=e(d),this.zParts=[this.zTorso,this.zHead,this.zArmL,this.zArmR,this.zLegL,this.zLegR],this.zEyes=e(m=>new $e(m).box(-.1,.04,u(m),.08,.06,.03,le(16777215)).box(.1,.04,u(m),.08,.06,.03,le(16777215)).build(),new Ye({color:16777215}),Eh,!1),this.zHorns=e(m=>new $e(m).box(-.14,.28,.02,.07,.2,.07,le(2759194)).box(.14,.28,.02,.07,.2,.07,le(2759194)).build(),new pn({vertexColors:!0}),64,!1);let f=new Gi(1,12);f.rotateX(-Math.PI/2),this.zShadow=Un(f,new Ye({color:0,transparent:!0,opacity:.34,depthWrite:!1}),Eh+2,{colors:!1}),this.zShadow.renderOrder=2,this.scene.add(this.zShadow)}buildDynamic(){let t=f=>(this.scene.add(f),f),e=new Ye({color:16777215});this.bullets=t(Un(new fn(1,1,1),e,xe.bullets));let n=new ss(.17,.17,.045,10);n.rotateZ(Math.PI/2),this.coins=t(Un(n,new pn({color:16765514,emissive:9071120}),xe.coins));let s=new pn({vertexColors:!0}),r=le(11745838),a=le(14066976),o=le(4872762),l=le(2500910),c=new ss(.42,.42,1.15,12);c.translate(0,.575,0),this.barrels=t(Un(Ch(c,(f,m)=>f>.45&&f<.7?m.copy(a):m.copy(r)),s,xe.props,{shadow:!0}));let h=new ss(.3,.36,.1,10);h.translate(0,.05,0),this.mines=t(Un(Ch(h,(f,m)=>f>.09?m.copy(r):m.copy(o)),s,xe.props));let d=new fn(.32,.2,.32);d.translate(0,.1,0),this.charges=t(Un(Ch(d,(f,m)=>f>.19?m.copy(a):m.copy(l)),s,xe.props));let u=new fn(2,2.2,2);u.translate(0,2.2/2,0),this.walls=t(Un(u,new pn({map:this.tex.plate}),xe.walls,{shadow:!0}))}buildPlayer(){let t=new pn({vertexColors:!0});this.avatars=[this.makeAvatar(t),this.makeAvatar(t)],this.vm=new Gn,this.vm.position.set(.27,-.24,-.5),this.vm.scale.setScalar(.8),this.vmGun=new we(this.guns[0],t),this.vmGun.frustumCulled=!1,this.vmFlash=new we(new fn(.16,.16,.16),new Ye({color:16765040,transparent:!0,opacity:.95,blending:Yi,depthWrite:!1})),this.vmFlash.visible=!1,this.vmFlash.frustumCulled=!1,this.vm.add(this.vmGun,this.vmFlash),this.vm.visible=!1,this.camera.add(this.vm),this.legAmp=0,this.vmGuns=null,this.vmGunSkin=-1}makeAvatar(t){let e=()=>{let r=new we(new qe,t);return r.matrixAutoUpdate=!1,r.frustumCulled=!1,r.castShadow=!0,r},n=new Gn,s={root:n,torso:e(),head:e(),armL:e(),armR:e(),legL:e(),legR:e(),holder:new Gn,gun:e(),skin:-1,gunSkin:-1,weapon:-1,guns:[]};return s.holder.position.set(.17,1.27,.42),s.gun.rotation.y=Math.PI,s.holder.add(s.gun),n.add(s.torso,s.head,s.armL,s.armR,s.legL,s.legR,s.holder),n.visible=!1,this.scene.add(n),s}paintAvatar(t,e,n){if(t.skin!==e){t.skin=e;let s=un[e]||un[0],r=le(s.shirt),a=le(s.vest),o=le(s.helm),l=le(s.pants),c=le(s.skin),h=le(1974308),d=this.comfort.round?ua:0,u=(f,m)=>{f.geometry.dispose(),f.geometry=m.build()};u(t.torso,new $e(d).box(0,0,0,.5,.62,.28,r).box(0,.02,.15,.34,.3,.04,a)),u(t.head,new $e(d).box(0,0,0,.38,.38,.38,c).box(0,.17,-.01,.44,.14,.44,o).box(0,.06,d?.185:.2,.3,.1,.03,le(1119256)));for(let f of[t.armL,t.armR])u(f,new $e(d).box(0,-.31,0,.17,.62,.17,r).box(0,-.56,0,.18,.12,.18,c));for(let f of[t.legL,t.legR])u(f,new $e(d).box(0,-.3,0,.22,.6,.22,l).box(0,-.675,.02,.23,.15,.27,h))}if(t.gunSkin!==n){t.gunSkin=n,t.weapon=-1;for(let s of t.guns)s.dispose();t.guns=Jt.map(s=>Rh(s.id,ze[n]||ze[0],this.comfort.round?ua:0))}}setWorld(t){if(this.worldBuilt)return;this.worldBuilt=!0;let e=this.tex,n=this.col,s=new Hi(80,80);s.rotateX(-Math.PI/2),e.ground.repeat.set(20,20);let r=new we(s,new pn({map:e.ground}));r.position.set(80/2,0,80/2),r.receiveShadow=!0,this.scene.add(r);let a=new Hi(500,500);a.rotateX(-Math.PI/2);let o=new we(a,new Ye({color:329482}));o.position.set(80/2,-.06,80/2),this.scene.add(o);let l={1:new $e,2:new $e,3:new $e};for(let f=0;f<40;f++)for(let m=0;m<40;m++){let _=f*40+m,g=t.type[_];if(g===0||g>3)continue;let p=t.height[_],y=g===2?.8+.35*Ah(m>>2,f>>2):g===3?1.05:.9;l[g].box((m+.5)*2,p/2,(f+.5)*2,2,p,2,n.setScalar(y),.5)}let c={1:new pn({map:e.concrete,vertexColors:!0}),2:new pn({map:e.brick,vertexColors:!0}),3:new pn({map:e.crate,vertexColors:!0})};this.worldMeshes=[];for(let f of[1,2,3]){let m=new we(l[f].build(),c[f]);m.castShadow=!0,m.receiveShadow=!0,this.scene.add(m),this.worldMeshes.push(m)}let h=new $e,d=le(197379),u=le(9050644);for(let f of t.gates){if(Math.abs(f.nx)>.5||Math.abs(f.nz)>.5){let _=f.x+f.nx*1.04,g=f.z+f.nz*1.04,p=Math.abs(f.nz)>.5,y=f.cells.length>1?3.7:1.9;h.box(_,1.4,g,p?y:.1,2.8,p?.1:y,d),h.box(_,2.9,g,p?y+.4:.16,.2,p?.16:y+.4,u),h.box(_-(p?y/2+.1:0),1.4,g-(p?0:y/2+.1),p?.2:.16,2.8,p?.16:.2,u),h.box(_+(p?y/2+.1:0),1.4,g+(p?0:y/2+.1),p?.2:.16,2.8,p?.16:.2,u)}h.box(f.x,.012,f.z,1.7,.02,1.7,d),h.box(f.x,.016,f.z,1.9,.012,.08,u).box(f.x,.016,f.z,.08,.012,1.9,u)}this.scene.add(new we(h.build(),new Ye({vertexColors:!0})))}setQuality(t){let e=this.quality.shadows;this.quality={...t},this.fx.budget=t.particles,this.zShadow.visible=t.blob,this.renderer.shadowMap.enabled=t.shadows,this.moon.castShadow=t.shadows,this.zParts.forEach(n=>{n.castShadow=t.shadows}),e!==t.shadows&&this.scene.traverse(n=>{n.material&&(n.material.needsUpdate=!0)}),this.resize()}resize(){let t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.pr)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}setFov(t){this.camera.fov!==t&&(this.camera.fov=t,this.camera.updateProjectionMatrix())}setComfort(t){let e=this.comfort.round;if(Object.assign(this.comfort,t),this.comfort.round!==e){let n=s=>{s.geometry=this.comfort.round?s.userData.round:s.userData.box};this.zParts.forEach(n),n(this.zEyes),n(this.zHorns);for(let s of this.avatars)s.skin=-1,s.gunSkin=-1}this.fx.flashK=this.comfort.flash,this.vmFlash.material.opacity=.95*(.4+.6*this.comfort.flash)}setWeapon(t,e){let n=this.comfort.round?ua:0;if(this.weaponIndex===t&&this.vmGunSkin===e&&this.vmRound===n)return;if(this.weaponIndex=t,this.vmGunSkin=e,!this.vmGuns||this.vmGunsSkin!==e||this.vmRound!==n){if(this.vmGuns)for(let r of this.vmGuns)r.dispose();this.vmGunsSkin=e,this.vmRound=n,this.vmGuns=Jt.map(r=>Rh(r.id,ze[e]||ze[0],n))}this.vmGun.geometry=this.vmGuns[t];let s=m_[Jt[t].id];this.vmFlash.position.set(0,.02,s===void 0?-.3:s)}shot(){this.muzzleT=.06}boom(t,e,n,s){this.boomLight.position.set(t,e+1,n),this.boomT=.3,this.shake=Math.min(1.6,this.shake+.9)}updateZombies(t,e){let n=t.zombies,s=t.zcount,r=this.col,a=this.camera.position,o=e*e,l=this.zTorso.instanceMatrix.array,c=this.zHead.instanceMatrix.array,h=this.zArmL.instanceMatrix.array,d=this.zArmR.instanceMatrix.array,u=this.zLegL.instanceMatrix.array,f=this.zLegR.instanceMatrix.array,m=this.zEyes.instanceMatrix.array,_=this.zShadow.instanceMatrix.array,g=this.zEyes.instanceColor.array,p=this.zHorns.instanceMatrix.array,y=0,b=0;for(let v=0;v<s;v++){let S=n[v],E=_e[S.type],x=S.x-a.x,w=S.z-a.z;if(x*x+w*w<o)continue;let C=0,R=.12,I=1,N=0,F=-1.3,P=-1.3,H=S.phase;switch(S.state){case bt.SPAWN:{C=-(1-Math.min(1,S.t/E.spawnTime))*E.height*.92,R=0,F=P=-.4;break}case bt.ATTACK:case bt.WALL:{let et=S.t/E.windup;if(et<1)F=P=-1.3-1.3*et,R=.12-.3*et;else{let yt=Math.min(1,(S.t-E.windup)/.12);F=P=-2.6+2*yt,R=-.18+.55*yt}break}case bt.CAST:F=P=-2.7,R=-.1;break;case bt.CHARGE:S.t<.8?(F=P=-2.3,R=-.3):(F=P=-1.5,R=.5,N=Math.sin(H)*.85);break;case bt.DYING:{let et=Math.min(1,S.t/.4),yt=1-(1-et)*(1-et);if(R=-1.5*yt,C=.17*yt,F=P=-.5,S.t>.6){let Nt=(S.t-.6)/.3;C-=Nt*.7,I=1-Nt*.5}break}default:N=S.moving?Math.sin(H)*.6:0,F=-1.3+Math.sin(H)*.12,P=-1.3-Math.sin(H)*.12}let X=E.sh*I,k=E.sw*I,j=b*16,V=b*3;si(l,j,S.x,C,S.z,S.yaw,R,0,k,X,0,1.06,0),si(c,j,S.x,C,S.z,S.yaw,R,0,k,X,0,1.58,0),si(h,j,S.x,C,S.z,S.yaw,R,F,k,X,-.335,1.33,0),si(d,j,S.x,C,S.z,S.yaw,R,P,k,X,.335,1.33,0),si(u,j,S.x,C,S.z,S.yaw,R,N,k,X,-.13,.75,0),si(f,j,S.x,C,S.z,S.yaw,R,-N,k,X,.13,.75,0),si(m,j,S.x,C,S.z,S.yaw,R,0,k,X,0,1.58,0),E.horns&&y<64&&(si(p,y*16,S.x,C,S.z,S.yaw,R,0,k,X,0,1.58,0),y++);let K=S.flash>0?1+1.8*this.comfort.flash:1,tt=E.tint[0]*K,wt=E.tint[1]*K,Lt=E.tint[2]*K;for(let et=0;et<6;et++){let yt=this.zParts[et].instanceColor.array;yt[V]=tt,yt[V+1]=wt,yt[V+2]=Lt}r.setHex(E.eye),g[V]=r.r,g[V+1]=r.g,g[V+2]=r.b;let Y=S.radius*1.3*(S.state===bt.SPAWN?Math.min(1,S.t/E.spawnTime):1);wn(_,j,S.x,.035,S.z,0,Y,1,Y),b++}for(let v of this.zParts)v.count=b,v.instanceMatrix.needsUpdate=!0,v.instanceColor.needsUpdate=!0;return this.zEyes.count=b,this.zEyes.instanceMatrix.needsUpdate=!0,this.zEyes.instanceColor.needsUpdate=!0,this.zHorns.count=y,this.zHorns.instanceMatrix.needsUpdate=!0,b}updateBullets(t,e){let n=t.bullets,s=t.bcount,r=this.bullets.instanceMatrix.array,a=this.bullets.instanceColor.array;for(let o=0;o<s;o++){let l=n[o],c=o*16,h=o*3,d=Math.hypot(l.vx,l.vy,l.vz)||1;switch(l.kind){case Ve.BULLET:wh(r,c,l.x,l.y,l.z,l.vx/d,l.vy/d,l.vz/d,Math.min(1.5,d*e*1.2),.045),a[h]=1,a[h+1]=.9,a[h+2]=.5;break;case Ve.ROCKET:wh(r,c,l.x,l.y,l.z,l.vx/d,l.vy/d,l.vz/d,.7,.14),a[h]=1,a[h+1]=.55,a[h+2]=.2,this.fx.trail(l.x,l.y,l.z,.9,.5,.15,.16);break;case Ve.GRENADE:wn(r,c,l.x,l.y,l.z,l.age*9,.16,.16,.16),a[h]=.3,a[h+1]=.42,a[h+2]=.22;break;case Ve.BOMBLET:wn(r,c,l.x,l.y,l.z,l.age*12,.12,.12,.12),a[h]=1,a[h+1]=.5,a[h+2]=.15;break;default:wn(r,c,l.x,l.y,l.z,l.age*14,.36,.36,.36),a[h]=1,a[h+1]=.42,a[h+2]=.08,this.fx.trail(l.x,l.y,l.z,1,.4,.08,.2)}}this.bullets.count=s,this.bullets.instanceMatrix.needsUpdate=!0,this.bullets.instanceColor.needsUpdate=!0}updateProps(t){let e=t.props,n=t.pcount,s=0,r=0,a=0,o=this.comfort.flash<1,l=Math.sin(this.time*(o?7:18))>0,c=o?1.6:3,h=o?1.5:2;for(let m=0;m<n;m++){let _=e[m];if(_.kind===yn.BARREL){let g=s*16;wn(this.barrels.instanceMatrix.array,g,_.x,0,_.z,_.id*1.7,1,1,1),this.barrels.instanceColor.array.set([1,_.fuse>=0&&l?h:1,_.fuse>=0&&l?h:1],s*3),s++}else if(_.kind===yn.MINE){wn(this.mines.instanceMatrix.array,r*16,_.x,0,_.z,0,1,1,1);let g=_.fuse>=0?l?c:.6:1;this.mines.instanceColor.array.set([g,_.fuse>=0&&l?.4:1,_.fuse>=0&&l?.4:1],r*3),r++}else{wn(this.charges.instanceMatrix.array,a*16,_.x,0,_.z,_.id*.9,1,1,1);let g=_.fuse>=0?l?c:.6:1;this.charges.instanceColor.array.set([g,_.fuse>=0&&l?.4:1,_.fuse>=0&&l?.4:1],a*3),a++}}for(let[m,_]of[[this.barrels,s],[this.mines,r],[this.charges,a]])m.count=_,m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0;let d=t.walls,u=this.walls.instanceMatrix.array,f=this.walls.instanceColor.array;for(let m=0;m<d.length;m++){wn(u,m*16,(d[m].cx+.5)*2,0,(d[m].cz+.5)*2,0,1,1,1);let _=Math.max(0,d[m].hp/d[m].maxHp);f[m*3]=.45+.55*_,f[m*3+1]=.3+.7*_,f[m*3+2]=.3+.7*_}this.walls.count=d.length,this.walls.instanceMatrix.needsUpdate=!0,this.walls.instanceColor.needsUpdate=!0}updateCoins(t){let e=t.coins,n=t.ccount,s=this.coins.instanceMatrix.array,r=0;for(let a=0;a<n;a++){let o=e[a];o.age>40&&Math.sin(o.age*14)>0||(wn(s,r*16,o.x,.24+o.y+Math.sin(this.time*4+o.seed*6.28)*.05,o.z,this.time*5+o.seed*6.28,1,1,1),r++)}this.coins.count=r,this.coins.instanceMatrix.needsUpdate=!0}updatePlayer(t,e,n,s,r){let a=t.ps[r]||t.player,l=e==="fps"||this.camDist<.9;this.legAmp+=((a.moving&&!a.dead?1:0)-this.legAmp)*Math.min(1,s*10);for(let c=0;c<this.avatars.length;c++){let h=this.avatars[c],d=t.ps[c],u=c===r;if(h.root.visible=!!d&&!(u&&l)&&!d.dead,!h.root.visible)continue;this.paintAvatar(h,d.skin|0,d.gun|0),h.weapon!==d.weapon&&(h.weapon=d.weapon,h.gun.geometry=h.guns[d.weapon]);let f=Math.sin(d.walk)*.75*(d.moving?1:0),m=-1.42-(u?n:0)*.9;h.root.position.set(d.x,0,d.z),h.root.rotation.y=d.yaw;let _=(g,p,y,b)=>{si(g.matrix.elements,0,0,0,0,0,.06,p,1,1,y,b,0),g.matrixWorldNeedsUpdate=!0};_(h.torso,0,0,1.06),_(h.head,u?-n*.5:0,0,1.58),_(h.armL,m,-.335,1.33),_(h.armR,m,.335,1.33),_(h.legL,f,-.13,.75),_(h.legR,-f,.13,.75),h.holder.rotation.x=u?-n:0,h.holder.position.z=.42-d.recoil*.05}if(this.vm.visible=l&&!a.dead,a.dead||this.setWeapon(a.weapon,a.gun|0),l){let c=this.world,h=c?c.raycast(a.x,ie.eye,a.z,Math.sin(a.yaw)*Math.cos(n),Math.sin(n),Math.cos(a.yaw)*Math.cos(n),.9):-1,d=h>=0?Math.max(0,h-.3):1,u=this.legAmp*this.comfort.bob;this.vm.position.set(.27+Math.cos(a.walk)*.006*u,-.24+Math.sin(a.walk*2)*.008*u-(1-d)*.12,-.5*d+a.recoil*.06),this.vm.rotation.x=a.recoil*.13-(1-d)*.5}this.vmFlash.visible=this.muzzleT>0,this.muzzleT>0&&(this.vmFlash.rotation.z=Math.random()*3),this.muzzleLight.intensity=this.muzzleT>0?28*this.comfort.flash:0,this.muzzleT-=s}updateCamera(t,e,n,s,r,a){let o=this.camera;if(t==="menu")this.orbit+=r*.07,o.position.set(40+Math.cos(this.orbit)*36,21,40+Math.sin(this.orbit)*36),o.rotation.set(0,0,0),o.lookAt(40,1,40),this.camDist=4.5,this.torch.position.set(40,16,40),this.torch.intensity=120,this.motion=0,this.hasPrev=!1,this.deadY=0;else{let l=s.ps[a]||s.player;if(l.dead&&s.p2){let b=a===0?s.p2:s.player;b.dead||(l=b)}let c=Math.sin(e),h=Math.cos(e),d=Math.cos(n),u=Math.sin(n),f=c*d,m=u,_=h*d;if(t==="fps"){let b=Math.sin(l.walk*2)*.03*this.legAmp*this.comfort.bob;this.deadY+=((l.dead?1.1:0)-this.deadY)*Math.min(1,r*3),o.position.set(l.x,ie.eye+b-this.deadY,l.z)}else{let b=s.world,v=-h,S=c,E=.6,x=b.raycast(l.x,1.75,l.z,v,0,S,E+.3);x>=0&&(E=Math.max(0,x-.3));let w=l.x+v*E,C=1.95,R=l.z+S*E,I=l.dead?6:4.5,N=b.raycast(w,C,R,-f,-m,-_,I+.35);N>=0&&(I=Math.max(.4,N-.35)),m>.001&&(I=Math.min(I,(C-.3)/m)),this.camDist=I<this.camDist?I:this.camDist+(I-this.camDist)*Math.min(1,r*5);let F=this.camDist;o.position.set(w-f*F,C-m*F+.3,R-_*F)}let g=n,p=e+Math.PI,y=0;if(this.shake>.001){let b=this.shake*.03*this.comfort.shake;g+=(Math.random()-.5)*b,p+=(Math.random()-.5)*b,y=(Math.random()-.5)*b*.6,this.shake*=Math.exp(-7*r)}if(o.rotation.set(g,p,y),r>0){let b=o.position.x-this.prevX,v=o.position.z-this.prevZ,S=e-this.prevYaw;if(S-=Math.round(S/(Math.PI*2))*Math.PI*2,this.hasPrev&&b*b+v*v<1){let E=Math.min(1,Math.max(Math.hypot(b,v)/r/7,Math.abs(S)/r/4.5));this.motion+=(E-this.motion)*Math.min(1,r*(E>this.motion?10:3))}else this.motion=0;this.prevX=o.position.x,this.prevZ=o.position.z,this.prevYaw=e,this.hasPrev=!0}this.torch.position.set(l.x,3.2,l.z),this.torch.intensity=30,this.moon.position.set(l.x+30,50,l.z+20),this.moon.target.position.set(l.x,0,l.z),this.moon.target.updateMatrixWorld()}o.updateMatrixWorld()}aim(t){let e=this.camera.matrixWorld.elements;t.ax=e[12],t.ay=e[13],t.az=e[14],t.adx=-e[8],t.ady=-e[9],t.adz=-e[10]}render(t,e,n,s,r,a=0){this.time+=r,this.world=t.world;let o=this.updateZombies(t,e==="fps"?.5:1.4);if(this.updateBullets(t,r),this.updateProps(t),this.updateCoins(t),this.updatePlayer(t,e==="menu"?"tps":e,s,r,a),this.updateCamera(e,n,s,t,r,a),this.quality.blob){let l=o;for(let c of t.ps)c.dead||(wn(this.zShadow.instanceMatrix.array,l*16,c.x,.035,c.z,0,.55,1,.55),l++);this.zShadow.count=l,this.zShadow.instanceMatrix.needsUpdate=!0}else this.zShadow.count=0;this.fx.setCam(this.camera.position),this.fx.update(r),this.boomT>0?(this.boomT-=r,this.boomLight.intensity=Math.max(0,this.boomT/.3)*260*this.comfort.flash):this.boomLight.intensity=0,this.renderer.render(this.scene,this.camera)}};var Rl=class{constructor(){this.ctx=null,this.master=null,this.noiseBuf=null,this.volume=.6,this.voices=0,this.lx=0,this.lz=0,this.lyaw=0,this.last={}}unlock(){try{if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume;let e=this.ctx.createDynamicsCompressor();this.master.connect(e),e.connect(this.ctx.destination);let n=Math.floor(this.ctx.sampleRate*1.5),s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=s.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;this.noiseBuf=s,this.ambience()}this.ctx.state==="suspended"&&this.ctx.resume()}catch{this.ctx=null}}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}setListener(t,e,n){this.lx=t,this.lz=e,this.lyaw=n}ok(){return!!this.ctx&&this.ctx.state==="running"&&this.voices<26}gate(t,e){let n=this.ctx.currentTime;return this.last[t]!==void 0&&n-this.last[t]<e?!1:(this.last[t]=n,!0)}out(t,e){if(e&&this.ctx.createStereoPanner){let n=this.ctx.createStereoPanner();n.pan.value=e,t.connect(n),n.connect(this.master)}else t.connect(this.master)}at(t,e){let n=t-this.lx,s=e-this.lz,r=Math.hypot(n,s);if(r>48)return null;let a=1/(1+r/7*(r/7)),o=r<.5?0:Math.max(-.85,Math.min(.85,(n*-Math.cos(this.lyaw)+s*Math.sin(this.lyaw))/r));return[a,o]}tone(t,e,n,s,r,a=0,o=0,l=0){if(!(!this.ok()||r<=.002))try{let c=this.ctx,h=c.currentTime+o,d=c.createOscillator();d.type=t,d.frequency.setValueAtTime(e,h),n!==e&&d.frequency.exponentialRampToValueAtTime(Math.max(1,n),h+s);let u=c.createGain();u.gain.setValueAtTime(1e-4,h),u.gain.linearRampToValueAtTime(r,h+.006),u.gain.exponentialRampToValueAtTime(1e-4,h+s);let f=d;if(l>0){let m=c.createBiquadFilter();m.type="lowpass",m.frequency.value=l,d.connect(m),f=m}f.connect(u),this.out(u,a),d.start(h),d.stop(h+s+.03),this.voices++,d.onended=()=>{this.voices--}}catch{}}noise(t,e,n,s,r,a=0,o=0,l=.8){if(!(!this.ok()||e<=.002))try{let c=this.ctx,h=c.currentTime+o,d=c.createBufferSource();d.buffer=this.noiseBuf,d.loop=!0;let u=c.createBiquadFilter();u.type=n,u.Q.value=l,u.frequency.setValueAtTime(s,h),r!==s&&u.frequency.exponentialRampToValueAtTime(Math.max(20,r),h+t);let f=c.createGain();f.gain.setValueAtTime(e,h),f.gain.exponentialRampToValueAtTime(1e-4,h+t),d.connect(u),u.connect(f),this.out(f,a),d.start(h,Math.random()),d.stop(h+t+.03),this.voices++,d.onended=()=>{this.voices--}}catch{}}ambience(){try{let t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=240;let s=t.createGain();s.gain.value=.045;let r=t.createOscillator();r.frequency.value=.13;let a=t.createGain();a.gain.value=.025,r.connect(a),a.connect(s.gain),e.connect(n),n.connect(s),s.connect(this.master),e.start(),r.start()}catch{}}shot(t){if(this.ok())switch(t){case"pistol":this.noise(.12,.5,"bandpass",1900,500),this.tone("square",190,55,.08,.28);break;case"uzi":this.gate("uzi",.04)&&(this.noise(.07,.34,"bandpass",2600,900),this.tone("square",230,90,.05,.2));break;case"shotgun":this.noise(.26,.75,"lowpass",2600,280),this.tone("sine",130,38,.22,.55);break;case"rocket":this.noise(.5,.4,"bandpass",420,1700),this.tone("sawtooth",110,60,.3,.2,0,0,500);break;case"railgun":this.tone("sawtooth",1900,180,.36,.3),this.noise(.22,.3,"highpass",2500,1200);break;default:this.noise(.05,.2,"bandpass",2200,1200)}}throwSfx(){this.noise(.18,.2,"bandpass",500,1400)}explosion(t,e,n){if(!this.ok())return;let s=this.at(t,e);if(!s)return;let r=s[0]*Math.min(1.3,.6+n*.12);this.noise(.9,.9*r,"lowpass",950,60,s[1]),this.tone("sine",95,26,.7,.8*r,s[1])}hit(t,e){!this.ok()||!this.gate("hit",.03)||(this.noise(.05,.2,"lowpass",1e3,400),e&&this.tone("sine",1250,900,.05,.12),t&&this.tone("triangle",320,120,.09,.14))}zdie(t,e,n){if(!this.ok()||!this.gate("zdie",.05))return;let s=this.at(t,e);if(!s)return;if(n){this.tone("sawtooth",90,28,1.4,.7,s[1],0,700),this.noise(1.2,.5,"lowpass",500,80,s[1]);return}let r=120+Math.random()*70;this.tone("sawtooth",r,r*.35,.42,.22*s[0],s[1],0,650)}groan(t,e){if(!this.ok()||!this.gate("groan",.35))return;let n=this.at(t,e);if(!n)return;let s=70+Math.random()*45;this.tone("sawtooth",s,s*.8,.75,.1*n[0],n[1],0,420)}coin(){this.ok()&&this.gate("coin",.045)&&(this.tone("sine",1320,1320,.06,.16),this.tone("sine",1760,1760,.1,.16,0,.05))}hurt(){this.tone("square",170,65,.2,.38,0,0,900),this.noise(.12,.25,"lowpass",700,200)}empty(){this.ok()&&this.gate("empty",.15)&&this.tone("square",950,700,.03,.14)}swap(){this.noise(.035,.2,"bandpass",2600,1800)}place(){this.tone("sine",210,85,.11,.4),this.noise(.04,.2,"bandpass",1500,800)}deny(){this.ok()&&this.gate("deny",.2)&&(this.tone("square",150,140,.09,.2),this.tone("square",120,110,.12,.2,0,.1))}horn(){this.tone("sawtooth",196,196,.75,.2,0,0,950),this.tone("sawtooth",294,294,.75,.16,0,.02,950)}clear(){[523,659,784,1047].forEach((t,e)=>this.tone("sine",t,t,.14,.2,0,e*.09))}roar(){this.tone("sawtooth",75,42,1.3,.6,0,0,600),this.noise(1.2,.45,"lowpass",420,90)}fireball(t,e){let n=this.at(t,e);n&&this.noise(.32,.3*n[0],"bandpass",700,1900,n[1])}fireImpact(t,e){let n=this.at(t,e);n&&this.noise(.35,.45*n[0],"lowpass",1400,200,n[1])}beep(t,e){let n=this.at(t,e);n&&this.tone("sine",1500,1500,.06,.2*n[0],n[1])}bounce(t,e){let n=this.at(t,e);n&&this.gate("bounce",.05)&&this.tone("sine",520,300,.05,.16*n[0],n[1])}thud(t,e){let n=this.at(t,e);n&&this.gate("thud",.08)&&this.tone("sine",115,55,.09,.35*n[0],n[1])}crash(t,e){let n=this.at(t,e);n&&this.noise(.45,.6*n[0],"lowpass",1300,180,n[1])}buy(){this.tone("sine",880,880,.07,.2),this.tone("sine",1320,1320,.12,.2,0,.07)}ui(){this.tone("sine",660,660,.04,.14)}dead(){this.tone("sawtooth",220,36,1.3,.45,0,0,900)}};var ri=i=>document.getElementById(i),Ih=i=>i===1/0?"\u221E":String(Math.round(i)),da=168,tf=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function g_(i){let t=i.stats,e=Ih(t.ammoMax);switch(i.kind){case"bullet":return`\u4F24\u5BB3 ${t.damage}${t.pellets>1?"\xD7"+t.pellets:""} \xB7 \u5C04\u901F ${t.rate.toFixed(1)}/s \xB7 \u5C04\u7A0B ${t.range}m \xB7 \u5F39\u836F ${e}`;case"rail":return`\u4F24\u5BB3 ${t.damage} \xB7 \u8D2F\u7A7F\u76F4\u7EBF \xB7 \u5C04\u901F ${t.rate.toFixed(1)}/s \xB7 \u5F39\u836F ${e}`;case"rocket":return`\u4F24\u5BB3 ${t.damage} \xB7 \u534A\u5F84 ${t.radius.toFixed(1)}m \xB7 \u5F39\u836F ${e}`;case"wall":return`\u8010\u4E45 ${t.hp} \xB7 \u6570\u91CF ${e}`;default:return`\u4F24\u5BB3 ${t.damage} \xB7 \u534A\u5F84 ${t.radius.toFixed(1)}m \xB7 \u5F39\u836F ${e}${t.cluster?" \xB7 \u5206\u88C2":""}`}}var Cl=class{constructor(){this.hud=ri("hud"),this.e={};for(let t of["hp-bar","hp-fill","hp-text","st-fill","money-text","wave-text","left-text","minimap","boss","boss-fill","crosshair","hitmarker","banner","banner-big","banner-small","toast","hint","weapon-bar","ammo-name","ammo-num","vignette","tunnel","dmg","perf","lockhint"])this.e[t]=ri(t);this.c={},this.t={banner:0,toast:0,hit:0,vig:0,map:0},this.flashK=1,this.slots=Jt.map((t,e)=>{let n=document.createElement("div");return n.className="slot",n.innerHTML=`<b>${(e+1)%10}</b><span class="ic">${t.icon}</span><i></i>`,this.e["weapon-bar"].appendChild(n),{el:n,am:n.querySelector("i"),key:""}}),this.mapCtx=this.e.minimap.getContext("2d"),this.mapBase=null,this.mapS=da/40,this.screens=["menu","lobby","skins","pause","shop","over","settings","help"],this.shopPanel=ri("shop-panel"),this.overPanel=ri("over-panel"),this.skinsPanel=ri("skins-panel"),this.bindSkins(),this.onBuy=null,this.onShopClose=null,this.onAgain=null,this.onMenu=null,this.shopPanel.addEventListener("click",t=>{let e=t.target.closest("button");if(e){if(e.id==="shop-close"){this.onShopClose&&this.onShopClose();return}e.dataset.kind&&this.onBuy&&this.onBuy(e.dataset.kind,e.dataset.kind==="weapon"?+e.dataset.id:e.dataset.id)}}),this.overPanel.addEventListener("click",t=>{let e=t.target.closest("button");e&&(e.id==="btn-again"&&this.onAgain?this.onAgain():e.id==="btn-over-menu"&&this.onMenu&&this.onMenu())})}show(t){for(let e of this.screens)ri(e).classList.toggle("hidden",e!==t)}setScale(t){this.hud.style.setProperty("--s",t.toFixed(3))}setHud(t){this.hud.classList.toggle("hidden",!t)}text(t,e,n){this.c[t]!==n&&(this.c[t]=n,e.textContent=n)}css(t,e,n,s){this.c[t]!==s&&(this.c[t]=s,e.style[n]=s)}cls(t,e,n,s){this.c[t]!==s&&(this.c[t]=s,e.classList.toggle(n,s))}banner(t,e="",n=2200){this.e["banner-big"].textContent=t,this.e["banner-small"].textContent=e,this.e.banner.classList.add("show"),this.t.banner=n/1e3}toast(t,e=1600){this.e.toast.textContent=t,this.e.toast.classList.add("show"),this.t.toast=e/1e3}hint(t){this.e.hint.textContent=t,this.e.hint.style.opacity=t?1:0}setTunnel(t){let e=(Math.max(0,Math.min(1,t))*.85).toFixed(2);this.c.tunnel!==e&&(this.c.tunnel=e,this.e.tunnel.style.opacity=e)}hit(t){this.e.hitmarker.classList.toggle("kill",t),this.e.hitmarker.style.opacity=1,this.t.hit=.14}hurt(t,e,n,s){this.t.vig=Math.min(1,.35+t/40);let r=e*Math.sin(s)+n*Math.cos(s),a=-e*Math.cos(s)+n*Math.sin(s),o=document.createElement("div");for(o.className="dmg-arc",o.style.transform=`rotate(${Math.atan2(a,r)}rad)`,this.e.dmg.appendChild(o),setTimeout(()=>o.remove(),1200);this.e.dmg.children.length>8;)this.e.dmg.firstChild.remove()}clearTransient(){this.t.banner=this.t.toast=this.t.hit=this.t.vig=0,this.e.banner.classList.remove("show"),this.e.toast.classList.remove("show"),this.e.dmg.textContent="",this.e.vignette.style.opacity=0,this.e.hitmarker.style.opacity=0,this.setTunnel(0)}buildMap(t){let e=da/40,n=document.createElement("canvas");n.width=n.height=da;let s=n.getContext("2d");s.fillStyle="#1c231a",s.fillRect(0,0,da,da);let r={1:"#4d545e",2:"#80604c",3:"#8c6d3c"};for(let a=0;a<40;a++)for(let o=0;o<40;o++){let l=t.type[a*40+o];r[l]&&(s.fillStyle=r[l],s.fillRect(o*e,a*e,e+.5,e+.5))}this.mapBase=n,this.mapS=e}drawMap(t,e,n=0){let s=this.mapCtx,r=this.mapS,a=r/2;this.mapBase&&s.drawImage(this.mapBase,0,0),s.fillStyle="#d9a520";for(let o of t.walls)s.fillRect(o.cx*r,o.cz*r,r,r);s.fillStyle="#f2d24a";for(let o=0;o<t.ccount;o++)s.fillRect(t.coins[o].x*a-1,t.coins[o].z*a-1,2,2);for(let o=0;o<t.zcount;o++){let l=t.zombies[o];if(l.state===bt.DYING)continue;let c=_e[l.type].boss?7:l.type===3?5:3;s.fillStyle=_e[l.type].boss?"#ff3df0":l.type===2?"#ff7a2a":"#e23b2e",s.fillRect(l.x*a-c/2,l.z*a-c/2,c,c)}for(let o=0;o<t.ps.length;o++){let l=t.ps[o];l.dead||(s.save(),s.translate(l.x*a,l.z*a),s.rotate(Math.PI-(o===n?e:l.yaw)),s.fillStyle=o===n?"#fff":"#67b7ff",s.beginPath(),s.moveTo(0,-6),s.lineTo(4.5,5),s.lineTo(0,2.5),s.lineTo(-4.5,5),s.closePath(),s.fill(),s.restore())}}update(t,e,n){let s=n.me||t.player,r=this.e,a=this.t;this.text("hp",r["hp-text"],String(Math.ceil(s.hp))),this.css("hpw",r["hp-fill"],"width",(100*s.hp/s.maxHp).toFixed(1)+"%"),this.cls("hplow",r["hp-bar"],"low",s.hp/s.maxHp<.3&&s.hp>0),this.css("stw",r["st-fill"],"width",(100*s.stamina/ie.stamina).toFixed(0)+"%"),this.text("money",r["money-text"],String(t.player.money));let o="",l="";t.phase==="intermission"?(o=t.wave===0?"\u51C6\u5907\u6218\u6597":`\u7B2C ${t.wave} \u6CE2\u5B8C\u6210`,l=`\u4E0B\u4E00\u6CE2 ${Math.max(1,Math.ceil(t.phaseT))} \u79D2 \xB7 B \u5546\u5E97 \xB7 Enter \u7ACB\u5373\u5F00\u59CB`):t.phase==="wave"?(o=`\u7B2C ${t.wave} \u6CE2`,l=`\u5269\u4F59 ${t.remaining}`):t.phase==="cleared"&&(o="\u6E05\u573A\uFF01",l=""),this.text("wave",r["wave-text"],o),this.text("left",r["left-text"],l);let c=s.weapon,h=Jt[c];this.text("wname",r["ammo-name"],`${h.name}  Lv.${s.level[c]}`),this.text("ammo",r["ammo-num"],Ih(s.ammo[c]));for(let _=0;_<this.slots.length;_++){let g=this.slots[_],p=(s.owned[_]?"o":"")+(_===c?"a":"")+(s.ammo[_]<=0?"e":"")+s.level[_]+"|"+s.ammo[_];p!==g.key&&(g.key=p,g.el.className="slot"+(s.owned[_]?" owned":"")+(_===c?" active":"")+(s.ammo[_]<=0?" empty":""),g.am.textContent=s.owned[_]?Ih(s.ammo[_]):"")}let u=(5+(s.wstats[c].spread||.03)*380+s.recoil*7).toFixed(0)+"px";this.c.gapv!==u&&(this.c.gapv=u,r.crosshair.style.setProperty("--gap",u));let f=t.boss,m=!!f&&f.state!==bt.DYING;if(this.cls("boss",r.boss,"hidden",!m),m&&this.css("bossw",r["boss-fill"],"width",(100*Math.max(0,f.hp)/f.maxHp).toFixed(1)+"%"),a.banner>0&&(a.banner-=e,a.banner<=0&&r.banner.classList.remove("show")),a.toast>0&&(a.toast-=e,a.toast<=0&&r.toast.classList.remove("show")),a.hit>0&&(a.hit-=e,a.hit<=0&&(r.hitmarker.style.opacity=0)),a.vig>0||s.hp/s.maxHp<.3){a.vig=Math.max(0,a.vig-e*1.6);let _=s.hp>0&&s.hp/s.maxHp<.3?.25+.12*Math.sin(t.time*6):0;this.css("vig",r.vignette,"opacity",(Math.max(a.vig,_)*this.flashK).toFixed(2))}else this.css("vig",r.vignette,"opacity","0");this.cls("lock",r.lockhint,"hidden",!(n.playing&&n.needLock)),a.map-=e,a.map<=0&&(a.map=.12,this.drawMap(t,n.yaw,n.my|0)),this.cls("perf",r.perf,"hidden",!n.showPerf),n.showPerf&&n.perf&&this.text("perft",r.perf,n.perf)}bindSkins(){this.skinsPanel.addEventListener("click",t=>{let e=t.target.closest("button");if(e){if(e.id==="skins-close"){this.onSkinsClose&&this.onSkinsClose();return}e.dataset.kind&&this.onSkin&&this.onSkin(e.dataset.kind,e.dataset.id)}}),this.onSkin=null,this.onSkinsClose=null}renderSkins(t,e=""){let n=a=>"#"+a.toString(16).padStart(6,"0"),s=(a,o,l,c)=>{let d=(a==="skin"?[o.shirt,o.vest,o.helm,o.pants]:[o.body,o.dark,o.accent]).map(f=>`<i style="background:${n(f)}"></i>`).join(""),u=c?'<button class="buy" disabled>\u4F7F\u7528\u4E2D</button>':l?`<button class="buy" data-kind="${a}" data-id="${o.id}">\u88C5\u5907</button>`:`<button class="buy" data-kind="${a}" data-id="${o.id}" ${t.wallet>=o.price?"":"disabled"}>\u8D2D\u4E70 ${o.price} \u52CB\u7AE0</button>`;return`<div class="card ${l?"owned":""}"><div class="card-top"><span class="name">${o.name}</span><span class="sw">${d}</span></div>${u}</div>`},r=[`<div class="shop-head"><h2>\u76AE\u80A4\u5546\u5E97</h2><div class="shop-info"><span class="money">\u{1F396} ${t.wallet} \u52CB\u7AE0</span></div></div>`,'<p class="sub" style="margin:0 0 10px;text-align:left">\u6BCF\u5C40\u7ED3\u7B97\u65F6\u6309"\u5C40\u5185\u91D1\u5E01\u7684 10% + \u6CE2\u6570 \xD7 20"\u53D1\u653E\u52CB\u7AE0\u3002\u76AE\u80A4\u548C\u67AA\u76AE\u80A4\u6C38\u4E45\u4FDD\u7559\u3002</p>','<div class="shop-grid">'];for(let a of un)r.push(s("skin",a,t.owned.includes(a.id),t.skin===a.id));r.push('</div><div class="shop-grid" style="margin-top:9px">');for(let a of ze)r.push(s("gun",a,t.guns.includes(a.id),t.gun===a.id));r.push(`</div><div class="shop-foot"><span id="shop-msg">${tf(e)}</span><button id="skins-close" class="primary">\u8FD4\u56DE</button></div>`),this.skinsPanel.innerHTML=r.join("")}lobbyStatus(t,e){ri("lobby-status").textContent=t,ri("btn-lobby-start").classList.toggle("hidden",!e)}pauseNote(t){ri("pause-note").textContent=t,ri("btn-resume").classList.toggle("hidden",t==="\u623F\u4E3B\u5DF2\u6682\u505C")}renderShop(t,e="",n=0){let s=t.getShop(n),r=[];r.push(`<div class="shop-head"><h2>\u8865\u7ED9\u5546\u5E97</h2><div class="shop-info"><span class="money">\u{1F4B0} ${s.money}</span><span class="hp">\u2764 ${Math.ceil(s.hp)}/${s.maxHp}</span></div></div>`),r.push('<div class="shop-grid">');for(let o of s.weapons){let l=Array.from({length:o.maxLevel},(h,d)=>`<i class="${d<o.level?"on":""}"></i>`).join(""),c=o.cost<=0?'<button class="buy" disabled>\u5DF2\u6EE1\u7EA7</button>':`<button class="buy" data-kind="weapon" data-id="${o.index}" ${o.affordable?"":"disabled"}>${o.owned?"\u5347\u7EA7":"\u8D2D\u4E70"} $${o.cost}</button>`;r.push(`<div class="card ${o.owned?"owned":""}"><div class="card-top"><span class="icon">${o.icon}</span><span class="name">${o.name}</span><span class="pips">${l}</span></div><div class="desc">${o.desc}</div><div class="stats">${g_(o)}</div>${c}</div>`)}r.push('</div><div class="shop-passives">');for(let o of s.passives){let l=Array.from({length:o.maxLevel},(h,d)=>`<i class="${d<o.level?"on":""}"></i>`).join(""),c=o.cost<=0?'<button class="buy" disabled>\u5DF2\u6EE1\u7EA7</button>':`<button class="buy" data-kind="passive" data-id="${o.id}" ${o.affordable?"":"disabled"}>\u5347\u7EA7 $${o.cost}</button>`;r.push(`<div class="card ${o.level>0?"owned":""}"><div class="card-top"><span class="name">${o.name}</span><span class="pips">${l}</span></div><div class="desc">${o.desc}</div>${c}</div>`)}let a=s.medkit;r.push(`<div class="card"><div class="card-top"><span class="icon">\u{1FA79}</span><span class="name">\u6025\u6551\u5305</span></div><div class="desc">\u7ACB\u5373\u56DE\u6EE1\u751F\u547D</div><button class="buy" data-kind="medkit" ${a.affordable?"":"disabled"}>\u8D2D\u4E70 $${a.cost}</button></div>`),r.push(`</div><div class="shop-foot"><span id="shop-msg">${tf(e)}</span><button id="shop-close" class="primary">\u7EE7\u7EED\u6218\u6597 (Enter)</button></div>`),this.shopPanel.innerHTML=r.join("")}renderOver(t,e,n,s=0){let r=t.player,a=Math.floor(t.time/60),o=String(Math.floor(t.time%60)).padStart(2,"0");this.overPanel.innerHTML=`<h2>\u4F60\u5012\u4E0B\u4E86</h2>
      <div class="over-stats"><div><b>${Math.max(1,t.wave)}</b><span>\u575A\u6301\u5230\u7B2C\u51E0\u6CE2</span></div><div><b>${r.kills}</b><span>\u51FB\u6740</span></div>
      <div><b>${a}:${o}</b><span>\u5B58\u6D3B\u65F6\u95F4</span></div><div><b>${r.earned}</b><span>\u7D2F\u8BA1\u91D1\u5E01</span></div></div>
      ${n?'<p class="newbest">\u65B0\u7EAA\u5F55\uFF01</p>':`<p class="bestline">\u6700\u4F73\u7EAA\u5F55\uFF1A\u7B2C ${e.wave} \u6CE2 \xB7 ${e.kills} \u51FB\u6740</p>`}
      <p class="bestline">\u672C\u5C40\u83B7\u5F97 \u{1F396} ${s} \u52CB\u7AE0</p>
      <button id="btn-again" class="primary">\u518D\u6765\u4E00\u5C40</button><button id="btn-over-menu">\u8FD4\u56DE\u4E3B\u83DC\u5355</button>`}};var Zt=i=>document.getElementById(i),Ti=(i,t,e)=>i<t?t:i>e?e:i,En={get(i,t){try{let e=localStorage.getItem(i);return e===null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}},del(i){try{localStorage.removeItem(i)}catch{}}},rf="zc3d.settings.v1",Lh="zc3d.best.v1",ar="zc3d.run.v1",af="zc3d.meta.v1";function x_(){let i={sens:1,fov:75,volume:.6,quality:"auto",camera:"tps",difficulty:1,showFps:!1,invertY:!1,bob:0,shake:0,tunnel:!0,softFlash:!0,round:!0},t=En.get(rf,null);if(!t||typeof t!="object")return i;let e=(n,s,r,a)=>typeof n=="number"&&Number.isFinite(n)?Ti(n,s,r):a;return i.sens=e(t.sens,.2,3,i.sens),i.fov=e(t.fov,60,100,i.fov),i.volume=e(t.volume,0,1,i.volume),["auto","low","medium","high"].includes(t.quality)&&(i.quality=t.quality),(t.camera==="fps"||t.camera==="tps")&&(i.camera=t.camera),Li(t.difficulty)&&(i.difficulty=t.difficulty),i.showFps=!!t.showFps,i.invertY=!!t.invertY,i.bob=e(t.bob,0,1,i.bob),i.shake=e(t.shake,0,1,i.shake),i.tunnel=t.tunnel===void 0?i.tunnel:!!t.tunnel,i.softFlash=t.softFlash===void 0?i.softFlash:!!t.softFlash,i.round=t.round===void 0?i.round:!!t.round,i}function __(){let i={wallet:0,owned:[un[0].id],guns:[ze[0].id],skin:un[0].id,gun:ze[0].id},t=En.get(af,null);return!t||typeof t!="object"||(Number.isFinite(t.wallet)&&t.wallet>=0&&(i.wallet=Math.floor(t.wallet)),Array.isArray(t.owned)&&(i.owned=un.filter(e=>e.price===0||t.owned.includes(e.id)).map(e=>e.id)),Array.isArray(t.guns)&&(i.guns=ze.filter(e=>e.price===0||t.guns.includes(e.id)).map(e=>e.id)),i.owned.includes(t.skin)&&(i.skin=t.skin),i.guns.includes(t.gun)&&(i.gun=t.gun)),i}function Uh(i){let t=Zt("error");t.textContent="\u51FA\u9519\u4E86\uFF1A"+i,t.classList.remove("hidden")}window.addEventListener("error",i=>Uh(`${i.message} (${i.filename?i.filename.split("/").pop():""}:${i.lineno})`));window.addEventListener("unhandledrejection",i=>Uh(String(i.reason&&i.reason.message||i.reason)));var ps=Zt("c"),Kt;try{Kt=new Al(ps)}catch(i){throw Uh("\u65E0\u6CD5\u521D\u59CB\u5316 WebGL\uFF1A"+i.message+"\u3002\u8BF7\u4F7F\u7528\u65B0\u7248 Chrome / Edge\uFF0C\u5E76\u786E\u8BA4\u6D4F\u89C8\u5668\u5DF2\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002"),i}var ft=new Cl,$t=new Rl;window.addEventListener("pointerdown",()=>$t.unlock(),{capture:!0,passive:!0});window.addEventListener("keydown",()=>$t.unlock(),{capture:!0});var St=x_(),cn=__(),Fh=()=>En.set(rf,St),of=()=>En.set(af,cn),lf=()=>Math.max(0,un.findIndex(i=>i.id===cn.skin)),cf=()=>Math.max(0,ze.findIndex(i=>i.id===cn.gun)),Tt="menu",st=new hi({difficulty:St.difficulty}),sn=null,oi=Math.PI,er=-.12,ds=St.camera,nr=!1,Hl=0,Nh=0,Ei=!1,Tn=new Set,Yl=!1,Vl=!1,Wl=!1,Xl=-1,ir=0,ai=Ss(),gt=null,gn=0,Zi=null,hf=0,uf=0,Oh=0,js=0,df=50,us=0,Il=0,Pl=!1,Ll=-1,Nl=0,Dl=!1,ma=!1,Ai=!1,ff=null,fs=()=>st.ps[gn]||st.player,fa={low:{pr:.75,shadows:!1,blob:!0,particles:.5},medium:{pr:1,shadows:!1,blob:!0,particles:.8},high:{pr:2,shadows:!0,blob:!1,particles:1}},sr=2;function $l(){let i=St.quality==="auto"?[fa.low,fa.medium,fa.high][sr]:fa[St.quality]||fa.medium;Kt.setQuality(i)}function y_(){Kt.setFov(St.fov),$t.setVolume(St.volume),$l(),Kt.setComfort({bob:St.bob,shake:St.shake,flash:St.softFlash?.3:1,round:St.round}),ft.flashK=St.softFlash?.45:1}Kt.setWorld(st.world);ft.buildMap(st.world);function ga(){let i=En.get(ar,null),t=!!i&&typeof i=="object"&&i.v===1&&i.wave>0,e=Zt("btn-continue");e.classList.toggle("hidden",!t),t&&(e.textContent=`\u7EE7\u7EED\u6E38\u620F\uFF08\u7B2C ${i.wave} \u6CE2\u540E\uFF09`);let n=En.get(Lh,null);Zt("best").textContent=n&&n.wave?`\u6700\u4F73\u7EAA\u5F55\uFF1A\u7B2C ${n.wave} \u6CE2 \xB7 ${n.kills} \u51FB\u6740 \xB7 \u{1F396} ${cn.wallet} \u52CB\u7AE0`:`\u{1F396} ${cn.wallet} \u52CB\u7AE0`,document.querySelectorAll(".diff button").forEach(s=>s.classList.toggle("on",+s.dataset.diff===St.difficulty))}function xa(){!gt&&st.wave>0&&(st.phase==="intermission"||st.phase==="cleared")&&(En.set(ar,st.serialize()),Ai=!0)}function zh(){if(st.settled||st.wave<1)return 0;st.settled=!0;let i=Math.floor(st.player.earned*ec.coinRate)+st.wave*ec.perWave;return cn.wallet+=i,of(),i}function Zl(i,t=0){st=i,gn=t,sn=null,oi=Math.PI,er=-.12,ds=St.camera;let e=fs();e.skin=lf(),e.gun=cf(),js=0,us=0,Il=0,Pl=!1,Ll=-1,Nl=0,Dl=!1,Zi=null,Oh=0,ma=!1,P_(),Ai=!1,Dh="",Kt.fx.clear(),Kt.shake=0,Kt.muzzleT=0,Kt.boomT=0,ft.clearTransient(),ft.show(null),ft.setHud(!0),ft.hint("WASD \u79FB\u52A8 \xB7 \u9F20\u6807\u7784\u51C6 \xB7 \u5DE6\u952E\u5C04\u51FB \xB7 Q/E \u6216\u6EDA\u8F6E\u6362\u67AA \xB7 V \u5207\u6362\u89C6\u89D2 \xB7 Shift \u51B2\u523A"),Gl=14,Tt="playing",$t.unlock(),lr(),zl=4,pa=0,Fl=0,Ol=0}function rr(){$t.unlock(),zh();let i=!!gt&&!Ai;ms(),i||En.del(ar),Ai=!1,Zl(new hi({difficulty:St.difficulty}),0)}function v_(){let i=En.get(ar,null);if(!i||typeof i!="object"||i.v!==1)return rr();let t=new hi({difficulty:St.difficulty,save:i});if(t.wave<=0)return rr();ms(),Zl(t,0),Ai=!0}function or(){if(Tt==="playing"){if(gt&&gt.role==="guest"){ft.toast("\u8054\u673A\u4E2D\u7531\u623F\u4E3B\u6682\u505C",1800);return}Tt="paused",Ri(),gs(),xa(),ft.pauseNote(gt&&gt.role==="host"?"\u5DF2\u6682\u505C\uFF0C\u961F\u53CB\u4E5F\u4F1A\u6682\u505C":""),ft.show("pause"),gt&&gt.role==="host"&&gt.sendCtrl({t:"pause",on:!0})}}function Bh(){Tt!=="paused"||ma||(Tt="playing",ft.show(null),$t.unlock(),lr(),gt&&gt.role==="host"&&gt.sendCtrl({t:"pause",on:!1}))}function Jl(){if(Tt==="playing"){if(st.phase!=="intermission"){ft.toast("\u53EA\u80FD\u5728\u4E24\u6CE2\u4E4B\u95F4\u8D2D\u7269"),$t.deny();return}if(gt&&gt.role==="guest"){gt.sendCtrl({t:"shopReq",on:!0});return}Tt="shop",Ri(),gs(),st.shopReady=!1,xa(),ft.renderShop(st,"",gn),ft.show("shop"),gt&&gt.role==="host"&&gt.sendCtrl({t:"shop",on:!0})}}function Kl(){if(Tt==="shop"){if(gt&&gt.role==="guest"){gt.sendCtrl({t:"shopReq",on:!1});return}Tt="playing",ft.show(null),xa(),lr(),gt&&gt.role==="host"&&gt.sendCtrl({t:"shop",on:!1})}}function pf(){if(Tt==="dead")return;Tt="dead",Ri(),gs(),Ai&&(En.del(ar),Ai=!1);let i=st.player,t=En.get(Lh,null)||{wave:0,kills:0},e=st.wave>(t.wave||0);e&&En.set(Lh,{wave:st.wave,kills:i.kills,time:Math.round(st.time)});let n=zh();ft.hint(""),ft.renderOver(st,t,e,n),ft.show("over"),gt&&gt.role==="host"&&gt.sendCtrl({t:"over"})}function Ql(){let i=Ai;zh(),i&&En.del(ar),Ai=!1,ms(),Tt="menu",Ri(),gs(),st=new hi({difficulty:St.difficulty}),Kt.fx.clear(),Kt.shake=0,ft.hint(""),ft.setHud(!1),ga(),ft.show("menu")}var mf="menu",gf="menu";function xf(i){mf=i,N_(),ft.show("settings")}function _f(i){gf=i,ft.show("help")}function M_(){ft.renderSkins(cn,""),ft.show("skins")}function Ul(){if(!gr.supported()){ft.toast("\u8054\u673A\u9700\u8981\u5148\u8FD0\u884C node server.mjs\uFF0C\u518D\u4ECE\u5B83\u7ED9\u51FA\u7684\u7F51\u5740\u6253\u5F00\u9875\u9762",4500),$t.deny();return}ms(),Tt="lobby",ft.lobbyStatus(""),ft.show("lobby")}function ms(){gt&&(gt.close(),gt=null),ma=!1,Zi=null}function ql(i,t){ms(),gt=new gr({onStatus:e=>ft.lobbyStatus(e,!1),onOpen:()=>{let e=i==="host"?"\u961F\u53CB\u5DF2\u8FDE\u63A5\uFF0C\u53EF\u4EE5\u5F00\u59CB\u4E86":"\u5DF2\u8FDE\u63A5\uFF0C\u7B49\u5F85\u623F\u4E3B\u5F00\u59CB\u2026";ft.lobbyStatus(e,i==="host"),i!=="host"&&gt.sendCtrl({t:"hello",skin:lf(),gun:cf()}),setTimeout(async()=>{let n=gt&&await gt.path();n&&ft.lobbyStatus(`${e}\uFF08${S_(n)}\uFF09`,i==="host")},1500)},onCtrl:e=>R_(e),onState:e=>C_(e),onClose:e=>b_(e),ice:ff}),gt.connect(i,t)}var S_=i=>{let t=[i.local,i.remote];return(t.includes("relay")?"\u7ECF TURN \u4E2D\u7EE7":t.includes("srflx")||t.includes("prflx")?"STUN \u7A7F\u900F":"\u5C40\u57DF\u7F51\u76F4\u8FDE")+(i.rtt?`\uFF0C\u5EF6\u8FDF ${Math.round(i.rtt*1e3)} ms`:"")};function yf(){if(!gt||gt.role!=="host"||!gt.open)return;gt.sendCtrl({t:"start",difficulty:St.difficulty});let i=new hi({difficulty:St.difficulty,coop:!0});Zl(i,0),i.p2.skin=hf,i.p2.gun=uf}function b_(i){let t=gt&&gt.role==="host";gt=null,ma=!1,Zi=null,Tt==="lobby"?ft.lobbyStatus(i+"\uFF0C\u8BF7\u91CD\u8BD5",!1):t&&(Tt==="playing"||Tt==="shop"||Tt==="paused")?st.p2&&(st.p2=null,st.ps=[st.player],ft.toast("\u961F\u53CB\u5DF2\u65AD\u5F00\u8FDE\u63A5\uFF0C\u4F60\u7EE7\u7EED\u72EC\u81EA\u6218\u6597",3500)):Tt==="dead"?ft.toast(i,3500):Tt!=="menu"&&(ft.toast(i,3500),Ql())}function w_(i){Zi&&su(Zi,i)&&(Oh=performance.now())}function T_(i,t,e,n,s=!1){let r=(a,o)=>Math.round(a*o)/o;return[r(i.mx,100),r(i.mz,100),i.sprint?1:0,i.fire?1:0,t?1:0,r(i.ax,100),r(i.ay,100),r(i.az,100),r(i.adx,1e3),r(i.ady,1e3),r(i.adz,1e3),e,n,s?1:0]}function E_(i){i&&Tt!=="shop"?(Tt="shop",Ri(),gs(),ft.renderShop(st,"",gn),ft.show("shop")):!i&&Tt==="shop"&&(Tt="playing",ft.show(null),lr())}function A_(i){ma=i,i&&(Tt==="playing"||Tt==="shop")?(Tt="paused",Ri(),gs(),ft.pauseNote("\u623F\u4E3B\u5DF2\u6682\u505C"),ft.show("pause")):!i&&Tt==="paused"&&(Tt="playing",ft.show(null),lr())}function R_(i){if(!i||typeof i!="object"||!gt)return;let t=gt.role==="host";switch(i.t){case"hello":if(t&&Tt!=="lobby"){gt.sendCtrl({t:"busy"});break}hf=Ti(i.skin|0,0,un.length-1),uf=Ti(i.gun|0,0,ze.length-1);break;case"busy":t||(ms(),Tt="lobby",Ri(),gs(),ft.setHud(!1),ft.show("lobby"),ft.lobbyStatus("\u623F\u4E3B\u6B63\u5728\u6E38\u620F\u4E2D\uFF0C\u65E0\u6CD5\u52A0\u5165",!1));break;case"in":t&&(Zi||(Zi=Ss()),w_(i.i));break;case"buy":if(t){let e=st.buy(i.kind,i.id,1);Tt==="shop"&&ft.renderShop(st,e.ok?"":e.msg,gn),gt&&gt.sendCtrl({t:"buyResult",ok:e.ok,msg:e.msg})}break;case"buyResult":{if(t||Tt!=="shop")break;let e=["\u91D1\u5E01\u4E0D\u8DB3","\u5DF2\u6EE1\u7EA7","\u5012\u4E0B\u65F6\u4E0D\u80FD\u8D2D\u7269","\u53EA\u80FD\u5728\u4E24\u6CE2\u4E4B\u95F4\u8D2D\u7269","\u65E0\u6548\u5546\u54C1"];ft.renderShop(st,i.ok?"":e.includes(i.msg)?i.msg:"\u8D2D\u4E70\u5931\u8D25",gn);break}case"shopReq":t&&(i.on?Jl():Kl());break;case"shop":t||E_(!!i.on);break;case"start":if(!t&&(Tt==="lobby"||Tt==="menu")){let e=new hi({difficulty:i.difficulty});e.enableCoop(),Zl(e,1)}break;case"ev":if(!t&&Array.isArray(i.e)&&(Tt==="playing"||Tt==="shop"))for(let e of i.e)e&&typeof e.type=="string"&&st.events.push(e);break;case"pause":t||A_(!!i.on);break;case"over":!t&&Tt!=="dead"&&pf();break;default:break}}function C_(i){if(!gt||gt.role!=="guest"||Tt!=="playing"&&Tt!=="shop")return;let t;try{t=JSON.parse(i)}catch{return}if(!iu(st,t))return;let e=performance.now();js&&(df=Ti(e-js,16,200)),js=e}var I_=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyQ","KeyE","KeyV","KeyB","KeyP","KeyR","Tab","Enter"]);function Ri(){Tn.clear(),Yl=!1,Vl=!1,Wl=!1,Xl=-1,ir=0}function P_(){Hl=0,Nh=0}function lr(){if(!Ei){if(!ps.requestPointerLock){Ei=!0;return}if(!(navigator.userActivation&&!navigator.userActivation.isActive))try{let i=ps.requestPointerLock();i&&typeof i.catch=="function"&&i.catch(ef)}catch{ef()}}}function ef(){if(nr||Ei)return;let i=performance.now();i-Nh>2e3&&(Hl=0),Nh=i,++Hl>=3&&(Ei=!0,ft.toast("\u9F20\u6807\u9501\u5B9A\u4E0D\u53EF\u7528\uFF0C\u5DF2\u6539\u7528\u666E\u901A\u9F20\u6807\u6A21\u5F0F",3200))}function gs(){try{document.pointerLockElement===ps&&document.exitPointerLock&&document.exitPointerLock()}catch{}}document.addEventListener("pointerlockchange",()=>{nr=document.pointerLockElement===ps,nr?Hl=0:Tt==="playing"&&!Ei&&!sn&&or()});window.addEventListener("keydown",i=>{if(!i.repeat){if(i.code==="F3"){i.preventDefault(),St.showFps=!St.showFps,Fh();return}if(Tt==="playing"){if((I_.has(i.code)||/^Digit\d$/.test(i.code))&&i.preventDefault(),Tn.add(i.code),i.code==="KeyV")ds=ds==="fps"?"tps":"fps",ft.toast(ds==="fps"?"\u7B2C\u4E00\u4EBA\u79F0":"\u7B2C\u4E09\u4EBA\u79F0",900);else if(i.code==="KeyB")Jl();else if(i.code==="KeyP"||i.code==="Escape")or();else if(i.code==="Enter")st.phase==="intermission"&&(st.phaseT=Math.min(st.phaseT,.3));else if(i.code==="KeyR")Wl=!0;else if(i.code==="KeyQ")ir=-1;else if(i.code==="KeyE")ir=1;else if(/^Digit\d$/.test(i.code)){let t=+i.code.slice(5);Xl=t===0?9:t-1}}else Tt==="shop"?(i.code==="Enter"||i.code==="KeyB"||i.code==="Escape")&&(i.preventDefault(),Kl()):Tt==="paused"&&i.code==="KeyP"&&Bh()}});window.addEventListener("keyup",i=>Tn.delete(i.code));window.addEventListener("blur",()=>{Ri(),Tt==="playing"&&!sn&&or()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Ri(),Tt==="playing"&&!sn&&or())});ps.addEventListener("mousedown",i=>{if(Tt==="playing"){if(i.preventDefault(),!nr&&!Ei){lr();return}i.button===0&&(Yl=!0,Vl=!0)}});window.addEventListener("mouseup",i=>{i.button===0&&(Yl=!1)});document.addEventListener("mousemove",i=>{if(Tt!=="playing"||!nr&&!Ei)return;let t=Ti(i.movementX||0,-250,250),e=Ti(i.movementY||0,-250,250);oi-=t*.0022*St.sens,er=Ti(er-e*.0022*St.sens*(St.invertY?-1:1),-1.3,1.3)});window.addEventListener("wheel",i=>{Tt==="playing"&&(i.preventDefault(),i.deltaY!==0&&(ir=i.deltaY>0?1:-1))},{passive:!1});window.addEventListener("contextmenu",i=>{Tt==="playing"&&i.preventDefault()});function vf(){Kt.resize(),ft.setScale(Ti(Math.min(window.innerWidth/1280,window.innerHeight/720),.5,1.15))}window.addEventListener("resize",vf);vf();ps.addEventListener("webglcontextlost",i=>{i.preventDefault(),Tt==="playing"&&or(),ft.toast("\u56FE\u5F62\u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u6B63\u5728\u6062\u590D\u2026",3e3)});function nf(){let i=(Tn.has("KeyW")||Tn.has("ArrowUp")?1:0)-(Tn.has("KeyS")||Tn.has("ArrowDown")?1:0),t=(Tn.has("KeyD")||Tn.has("ArrowRight")?1:0)-(Tn.has("KeyA")||Tn.has("ArrowLeft")?1:0),e=Math.sin(oi),n=Math.cos(oi);return ai.mx=e*i-n*t,ai.mz=n*i+e*t,ai.sprint=Tn.has("ShiftLeft")||Tn.has("ShiftRight"),ai.fire=Yl,ai.firePressed=Vl,ai.detonate=Wl,Kt.aim(ai),ai.switchTo=Xl,ai.cycle=ir,Vl=!1,Wl=!1,Xl=-1,ir=0,ai}function tr(){let i=st.events;if(!i.length)return;let t=e=>e.who===void 0||e.who===gn;for(let e=0;e<i.length;e++){let n=i[e];try{switch(n.type){case"shot":{let s=Jt[n.weapon];s&&$t.shot(s.id),t(n)&&Kt.shot();break}case"throw":$t.throwSfx();break;case"hit":{let s=_e[n.ztype];if(!s)break;Kt.fx.blood(n.x,n.y,n.z,n.dx,n.dz,n.kill,s.boss),$t.hit(n.kill,n.head),t(n)&&ft.hit(n.kill);break}case"zdie":{let s=_e[n.ztype];if(!s)break;Kt.fx.bloodPool(n.x,n.z,s.radius),$t.zdie(n.x,n.z,s.boss);break}case"explosion":Kt.fx.explosion(n.x,n.y,n.z,n.r),$t.explosion(n.x,n.z,n.r),Kt.boom(n.x,n.y,n.z,n.r);break;case"rail":Kt.fx.beam(n.x,n.y,n.z,n.ex,n.ey,n.ez);break;case"spark":Kt.fx.sparks(n.x,n.y,n.z);break;case"coin":$t.coin();break;case"hurt":t(n)&&($t.hurt(),ft.hurt(n.dmg,n.sx,n.sz,oi),Kt.shake=Math.min(1.5,Kt.shake+.5));break;case"empty":$t.empty(),t(n)&&ft.toast("\u5F39\u836F\u8017\u5C3D\uFF0C\u5DF2\u5207\u6362\u5230\u624B\u67AA");break;case"switch":$t.swap();break;case"place":$t.place();break;case"denied":t(n)&&($t.deny(),ft.toast(n.msg));break;case"detonate":$t.ui();break;case"waveStart":ft.banner(`\u7B2C ${n.wave} \u6CE2`,n.boss?"\u50F5\u5C38\u738B\u6765\u88AD\uFF01":""),$t.horn();break;case"waveClear":ft.banner("\u6E05\u573A\uFF01",`\u5956\u52B1 $${n.bonus}`),$t.clear();break;case"bossSpawn":case"bossCharge":$t.roar();break;case"bossDead":ft.banner("\u50F5\u5C38\u738B\u5012\u4E0B\u4E86","",2600);break;case"fireball":$t.fireball(n.x,n.z);break;case"fireImpact":Kt.fx.fireImpact(n.x,n.z),$t.fireImpact(n.x,n.z);break;case"beep":$t.beep(n.x,n.z);break;case"bounce":$t.bounce(n.x,n.z);break;case"wallHit":Kt.fx.debris(n.x,n.z,.35,.38,.42),$t.thud(n.x,n.z);break;case"wallBreak":Kt.fx.debris(n.x,n.z,.35,.38,.42),$t.crash(n.x,n.z);break;case"buy":$t.buy();break;case"dead":t(n)&&$t.dead();break;case"down":t(n)&&ft.banner("\u4F60\u5012\u4E0B\u4E86",`${Math.ceil(fs().respawnT)} \u79D2\u540E\u590D\u6D3B\uFF08\u6B66\u5668\u5168\u4E22\uFF09`,2600);break;case"revive":t(n)&&ft.banner("\u590D\u6D3B","\u53EA\u5269\u624B\u67AA\uFF0C\u961F\u53CB\u8FD8\u5728\u6218\u6597",2e3);break;default:break}}catch{}}i.length=0}var pa=0,Fl=0,Ol=0,zl=4;function L_(i){if(St.quality!=="auto"||sr===0)return;if(zl>0){zl-=i;return}if(pa+=i,Fl++,pa<2.5)return;let t=Fl/pa;pa=0,Fl=0,t<42?++Ol>=2&&(sr--,Ol=0,zl=3,$l(),ft.toast("\u5E27\u7387\u504F\u4F4E\uFF0C\u5DF2\u81EA\u52A8\u964D\u4F4E\u753B\u8D28",2600)):Ol=0}var sf=performance.now(),Bl=60,kl=0,Gl=0,Ph=1,Dh="";function Mf(i){requestAnimationFrame(Mf);let t=(i-sf)/1e3;sf=i,t>0||(t=1/60),t>.25&&(t=.25);let e=performance.now();if(!window.__hold){if(Tt==="playing"){if(gt&&gt.role==="guest"){let r=nf();r.firePressed&&(Pl=!0),r.detonate&&(Dl=!0),r.switchTo>=0&&(Ll=r.switchTo),r.cycle&&(Nl=r.cycle),Il+=t,Il>=1/65&&(Il=0,gt.sendCtrl({t:"in",i:T_(r,Pl,Ll,Nl,Dl)}),Pl=!1,Dl=!1,Ll=-1,Nl=0),js&&ru(st,Math.min(1,(i-js)/df)),st.shopReady=!1}else{let r=sn?sn.update(st):nf();sn&&(oi=Math.atan2(r.adx,r.adz),er=Math.asin(Ti(r.ady,-1,1)));let a=Zi;a&&performance.now()-Oh>300&&(a.mx=0,a.mz=0,a.sprint=!1,a.fire=!1,a.firePressed=!1,a.switchTo=-1,a.cycle=0);let o=t,l=0;for(;o>1e-5&&l<3;){let c=Math.min(o,.03333333333333333);st.step(c,r,a),r.firePressed=!1,r.detonate=!1,r.switchTo=-1,r.cycle=0,a&&(a.firePressed=!1,a.detonate=!1,a.switchTo=-1,a.cycle=0),o-=c,l++}gt&&(st.events.length&&gt.sendCtrl({t:"ev",e:st.events}),us+=t,us>=.05&&(us=0,gt.sendState(Aa(st)))),st.shopReady&&(sn?(sn.shop(st),st.shopReady=!1):(xa(),Jl()))}tr();let s=fs();if($t.setListener(s.x,s.z,oi),Ph-=t,Ph<=0&&st.zcount>0){Ph=.5+Math.random();let r=st.zombies[Math.random()*st.zcount|0];r.state!==bt.DYING&&$t.groan(r.x,r.z)}Gl>0&&(Gl-=t,Gl<=0&&ft.hint("")),st.phase==="over"&&pf(),L_(t)}else if(gt&&gt.role==="host"&&(Tt==="shop"||Tt==="paused"))st.events.length&&gt.sendCtrl({t:"ev",e:st.events}),tr(),us+=t,us>=.1&&(us=0,gt.sendState(Aa(st)));else if(Tt==="shop"&&gt&&gt.role==="guest"){tr();let s=fs(),r=`${st.player.money}|${s.owned.join()}|${s.level.join()}|${JSON.stringify(s.passive)}|${Math.ceil(s.hp)}`;r!==Dh&&(Dh=r,ft.renderShop(st,"",gn))}}kl+=(performance.now()-e-kl)*.1;let n=Tt==="paused"||Tt==="shop";if(Kt.render(st,Tt==="menu"?"menu":ds,oi,er,n?0:t,gn),ft.setTunnel(St.tunnel&&Tt==="playing"?Kt.motion:0),Tt!=="menu"&&Tt!=="lobby"){let s=Kt.renderer.info.render,r=St.quality==="auto"?`\u81EA\u52A8(${["","\u4F4E","\u4E2D","\u9AD8"][sr]})`:{low:"\u4F4E",medium:"\u4E2D",high:"\u9AD8"}[St.quality];ft.update(st,t,{yaw:oi,me:fs(),my:gn,playing:Tt==="playing",needLock:!nr&&!Ei&&!sn,showPerf:St.showFps,perf:`FPS ${Bl.toFixed(0)}   \u6A21\u62DF ${kl.toFixed(2)} ms
\u7ED8\u5236\u8C03\u7528 ${s.calls}   \u4E09\u89D2\u5F62 ${s.triangles}
\u50F5\u5C38 ${st.alive}   \u5B50\u5F39 ${st.bcount}   \u7C92\u5B50 ${Kt.fx.alive}
\u753B\u8D28 ${r}   \u50CF\u7D20\u6BD4 ${Kt.renderer.getPixelRatio().toFixed(2)}${gt?`
\u8054\u673A ${gt.role==="host"?"\u623F\u4E3B":"\u5BA2\u4EBA"}   \u623F\u95F4 ${gt.room}`:""}`})}Bl+=(1/t-Bl)*.05}var Sf=i=>`${i}\xB0 \u2248 \u6C34\u5E73${Math.round(2*Math.atan(Math.tan(i*Math.PI/360)*16/9)*180/Math.PI)}\xB0`;function N_(){Zt("set-sens").value=St.sens,Zt("out-sens").textContent=St.sens.toFixed(2),Zt("set-fov").value=St.fov,Zt("out-fov").textContent=Sf(St.fov),Zt("set-vol").value=St.volume,Zt("out-vol").textContent=Math.round(St.volume*100)+"%",Zt("set-quality").value=St.quality,Zt("set-camera").value=St.camera,Zt("set-fps").checked=St.showFps,Zt("set-invert").checked=St.invertY,Zt("set-bob").value=Math.round(St.bob*100),Zt("out-bob").textContent=Math.round(St.bob*100)+"%",Zt("set-shake").value=Math.round(St.shake*100),Zt("out-shake").textContent=Math.round(St.shake*100)+"%",Zt("set-tunnel").checked=St.tunnel,Zt("set-flash").checked=St.softFlash,Zt("set-round").checked=St.round}var Je=(i,t)=>{Zt(i).addEventListener("click",()=>{$t.unlock(),$t.ui(),t()})};Je("btn-new",rr);Je("btn-continue",v_);Je("btn-settings",()=>xf("menu"));Je("btn-help",()=>_f("menu"));Je("btn-help2",()=>_f("pause"));Je("btn-skins",M_);Je("btn-online",Ul);Je("btn-resume",Bh);Je("btn-pause-settings",()=>xf("pause"));Je("btn-restart",rr);Je("btn-quit",Ql);Je("btn-settings-back",()=>{Fh(),ft.show(mf)});Je("btn-help-back",()=>ft.show(gf));Je("btn-host",()=>ql("host",""));Je("btn-join",()=>{let i=Zt("join-code").value.trim().toUpperCase();if(i.length<3){ft.lobbyStatus("\u8BF7\u8F93\u5165\u623F\u4E3B\u7ED9\u4F60\u7684 4 \u4F4D\u623F\u95F4\u53F7",!1);return}ql("guest",i)});Je("btn-lobby-start",yf);Je("btn-lobby-back",()=>{ms(),Tt="menu",ga(),ft.show("menu")});document.querySelectorAll(".diff button").forEach(i=>i.addEventListener("click",()=>{St.difficulty=+i.dataset.diff,Fh(),$t.ui(),ga()}));Zt("set-sens").addEventListener("input",i=>{St.sens=+i.target.value,Zt("out-sens").textContent=St.sens.toFixed(2)});Zt("set-fov").addEventListener("input",i=>{St.fov=+i.target.value,Zt("out-fov").textContent=Sf(St.fov),Kt.setFov(St.fov)});Zt("set-bob").addEventListener("input",i=>{St.bob=+i.target.value/100,Zt("out-bob").textContent=Math.round(St.bob*100)+"%",Kt.setComfort({bob:St.bob})});Zt("set-shake").addEventListener("input",i=>{St.shake=+i.target.value/100,Zt("out-shake").textContent=Math.round(St.shake*100)+"%",Kt.setComfort({shake:St.shake})});Zt("set-tunnel").addEventListener("change",i=>{St.tunnel=i.target.checked});Zt("set-flash").addEventListener("change",i=>{St.softFlash=i.target.checked,Kt.setComfort({flash:St.softFlash?.3:1}),ft.flashK=St.softFlash?.45:1});Zt("set-round").addEventListener("change",i=>{St.round=i.target.checked,Kt.setComfort({round:St.round})});Zt("set-vol").addEventListener("input",i=>{St.volume=+i.target.value,Zt("out-vol").textContent=Math.round(St.volume*100)+"%",$t.setVolume(St.volume)});Zt("set-quality").addEventListener("change",i=>{St.quality=i.target.value,sr=2,$l()});Zt("set-camera").addEventListener("change",i=>{St.camera=i.target.value,ds=St.camera});Zt("set-fps").addEventListener("change",i=>{St.showFps=i.target.checked});Zt("set-invert").addEventListener("change",i=>{St.invertY=i.target.checked});ft.onBuy=(i,t)=>{if(gt&&gt.role==="guest"){gt.sendCtrl({t:"buy",kind:i,id:t}),ft.renderShop(st,"\u5DF2\u53D1\u9001\uFF0C\u7B49\u5F85\u623F\u4E3B\u786E\u8BA4\u2026",gn);return}let e=st.buy(i,t,gn);e.ok&&xa(),ft.renderShop(st,e.ok?"":e.msg,gn),tr()};ft.onShopClose=Kl;ft.onAgain=rr;ft.onMenu=Ql;ft.onSkin=(i,t)=>{let e=i==="skin"?un:ze,n=i==="skin"?cn.owned:cn.guns,s=i==="skin"?"skin":"gun",r=e.find(a=>a.id===t);if(r){if(n.includes(t))$t.ui();else{if(cn.wallet<r.price){$t.deny(),ft.renderSkins(cn,"\u52CB\u7AE0\u4E0D\u8DB3");return}cn.wallet-=r.price,n.push(t),$t.buy()}cn[s]=t,of(),ft.renderSkins(cn,""),ga()}};ft.onSkinsClose=()=>ft.show("menu");window.__zc={get game(){return st},get state(){return Tt},view:Kt,ui:ft,settings:St,meta:cn,me:fs,start:rr,toMenu:Ql,pause:or,resume:Bh,openShop:Jl,closeShop:Kl,applyQuality:$l,setBot(i){sn=i?new Ea:null},setNoLock(i){Ei=!!i},setIce(i,t){ff=i?{servers:i,policy:t||"all"}:null},setCamera(i){ds=i},look(i,t){oi=i,er=t},fastForward(i){let t=.016666666666666666;for(let e=0;e<i&&st.phase!=="over";e+=t)st.shopReady&&(sn.shop(st),st.shopReady=!1),st.step(t,sn.update(st)),st.events.length>2e3&&(st.events.length=0);return tr(),this.info()},async simNet(i){if(!gt||gt.role!=="host"||!sn||Tt!=="playing")return{error:"\u9700\u8981\u623F\u4E3B\u8054\u673A\u3001\u5DF2\u5F00\u59CB\u6E38\u620F\u4E14 setBot(true)"};window.__hold=!0;let t=performance.now(),e=0;for(;performance.now()-t<i*1e3&&st.phase!=="over";){let n=performance.now();for(let s=0;s<3;s++)st.shopReady&&(sn.shop(st),st.shopReady=!1),st.step(1/60,sn.update(st)),st.events.length&&gt.sendCtrl({t:"ev",e:st.events}),tr();gt.sendState(Aa(st)),e++,await new Promise(s=>setTimeout(s,Math.max(0,50-(performance.now()-n))))}return window.__hold=!1,{snapshots:e,seconds:Math.round((performance.now()-t)/100)/10,wave:st.wave,zombies:st.alive,kills:st.player.kills}},lobby:Ul,host:()=>{Ul(),ql("host","")},join:i=>{Ul(),ql("guest",i)},hostStart:yf,net:()=>gt,info(){let i=Kt.renderer.info.render;return{fps:Bl,simMs:kl,calls:i.calls,tris:i.triangles,zombies:st.alive,particles:Kt.fx.alive,pr:Kt.renderer.getPixelRatio(),autoLevel:sr,state:Tt,phase:st.phase,wave:st.wave,hp:fs().hp,money:st.player.money,kills:st.player.kills,role:gt?gt.role:null,myIndex:gn,connected:!!(gt&&gt.open),room:gt?gt.room:""}}};y_();ga();ft.show("menu");requestAnimationFrame(Mf);})();
