// Mini animazioni degli esercizi in palestra. Non sono filmati: sono figure disegnate dal codice, quindi pesano pochi KB in tutto e funzionano senza rete.
// Ogni esercizio: n nome, g muscoli, r parole che lo riconoscono fra gli esercizi scritti da chi usa l'app, c come si fa, e errore da evitare,
// f(p) la posa con p da 0 (partenza) a 1 (arrivo). La posa usa: to busto [bacino, spalla], te testa, br braccia, ga gambe, pi piedi, mv parti che si muovono [punti, spessore], di dischi [x,y,raggio].
// s parti ferme [punti, spessore, 'p' se è imbottito], m cosa si colora: to, br (braccio), av (avambraccio), co (coscia), po (polpaccio)
{
const mix=(a,b,p)=>Array.isArray(a)?a.map((x,i)=>x+(b[i]-x)*p):a+(b-a)*p;
const pol=(c,l,g)=>[c[0]+l*Math.cos(g*Math.PI/180),c[1]+l*Math.sin(g*Math.PI/180)];
// Gomito o ginocchio: dati i due estremi e le lunghezze, v dice da che parte si piega
const art=(a,b,v=1,l1=22,l2=22)=>{let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const D=Math.min(d,l1+l2-.3),e=[a[0]+dx/d*D,a[1]+dy/d*D],x=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-x*x));return[a,[a[0]+dx/d*x-dy/d*h*v,a[1]+dy/d*x+dx/d*h*v],e]};
const br=(s,h,v=1)=>art(s,h,v),ga=(b,c,v=-1)=>art(b,c,v,34,34);
const te=(b,s,k=16)=>{const d=Math.hypot(s[0]-b[0],s[1]-b[1]);return[s[0]+(s[0]-b[0])/d*k,s[1]+(s[1]-b[1])/d*k]};
const pie=(c,g=10)=>[c,pol(c,11,g)];
const T0=[[20,142],[180,142]];
// Pacco pesi: guide ferme e blocco che sale
const pac=x=>[[[[x-8,16],[x-8,142]],2],[[[x+8,16],[x+8,142]],2],[[[x-6,136],[x+6,136]],9],[[[x-6,126],[x+6,126]],9]];
const sale=(x,p,k=34)=>[[[x-6,115-k*p],[x+6,115-k*p]],9];
const sedia=(x,y=110)=>[[[[x-10,y],[x+24,y]],8,'p'],[[[x+4,y+4],[x+4,142]],5]];
const E={
chest:{n:'Chest press',g:'Chest, shoulders, triceps',r:'chest ?press|pressa (?:per )?(?:il )?petto|petto macchina|macchina petto|chest press.*',m:['br','to'],s:[...pac(32),[[[32,16],[120,16]],3],...sedia(74),[[[61,50],[64,104]],8,'p']],
 f(p){const b=[76,102],s=[72,58],h=mix([88,68],[113,64],p);return{to:[b,s],te:te(b,s),br:br(s,h,1),ga:ga(b,[110,134]),pi:pie([110,134]),mv:[[[[120,16],[h[0]+2,h[1]]],4],[[[32,16],[32,110-34*p]],1.5],sale(32,p)],di:[[...h,4]]}},
 c:['Set the seat so the handles are at mid-chest height.','Back against the pad, shoulder blades pulled together.','Push forward, then come back slowly.'],e:'Don’t snap your elbows straight and keep your shoulders on the pad.'},
pectoral:{n:'Pectoral machine',g:'Chest',r:'pec(?:toral)?(?: ?(?:machine|deck))?|butterfly|croci (?:alla )?macchina|pectoral machine.*',m:['to'],v:1,s:[[[[100,40],[100,112]],20,'p'],[[[84,112],[116,112]],8,'p'],[[[100,116],[100,142]],5],[[[40,14],[160,14]],4],[[[100,14],[100,36]],4]],
 f(p){const A=k=>{const s=[100+k*15,58],g=mix([s[0]+k*21,62],[100+k*9,66],p),h=mix([s[0]+k*23,40],[100+k*6,44],p);return[s,g,h]};const L=A(-1),R=A(1);return{to:[[100,104],[100,60]],te:[100,38],br:L,br2:R,ga:[[92,106],[86,112],[86,136]],ga2:[[108,106],[114,112],[114,136]],mv:[[[[60,14],[L[1][0]-2,L[1][1]],L[2]],4],[[[140,14],[R[1][0]+2,R[1][1]],R[2]],4]]}},
 c:['Set the seat with your elbows at shoulder height or just below.','Bring your arms together in front of your chest, like a hug.','Pause for a moment, then open slowly.'],e:'Don’t open too far back: you should feel your chest stretch, not your shoulder.'},
spalle:{n:'Shoulder press',g:'Shoulders, triceps',r:'shoulder(?: ?press)?|lento (?:avanti|macchina|manubri)|military|pressa (?:per )?(?:le )?spalle|distensioni (?:sopra|spalle).*|(?:dumbbell )?(?:overhead|shoulder) press|shoulder press.*',m:['br'],s:[...pac(36),[[[36,16],[70,16]],3],...sedia(90),[[[78,50],[80,104]],8,'p']],
 f(p){const b=[92,102],s=[89,58],h=mix([104,50],[95,16],p);return{to:[b,s],te:te(b,s),br:br(s,h,1),ga:ga(b,[126,134]),pi:pie([126,134]),mv:[[[[62,mix(66,30,p)],[h[0],h[1]]],4],[[[36,16],[36,110-34*p]],1.5],sale(36,p)],di:[[...h,4]]}},
 c:['Handles at shoulder height, back against the pad.','Push up without arching your back.','Lower slowly to ear level or just below.'],e:'If your back leaves the pad, the weight is too heavy.'},
laterali:{n:'Lateral raises',g:'Shoulders',r:'alzat[ae] lateral[ie].*|lateral raise|laterali|lateral raises?|side raises?|lateral raises.*',m:['br'],v:1,s:[],
 f(p){const A=k=>{const s=[100+k*15,42],a=mix(82,4,p),g=pol(s,22,k>0?a:180-a),h=pol(g,20,k>0?a-6:186-a);return[s,g,h]};const L=A(-1),R=A(1);return{to:[[100,82],[100,42]],te:[100,20],br:L,br2:R,ga:[[93,84],[90,112],[88,138]],ga2:[[107,84],[110,112],[112,138]],di:[[...L[2],6],[...R[2],6]]}},
 c:['Standing or seated, elbows slightly bent.','Raise your arms to the side up to shoulder height.','Lower slowly, don’t let them drop.'],e:'Don’t swing your body or shrug your shoulders towards your ears.'},
lat:{n:'Lat pulldown',g:'Back, biceps',r:'lat(?: ?(?:machine|pulldown|pull ?down|avanti))?|lat machine.*|tirate al petto|pulldown|pull ?down|lat pulldown.*',m:['to','br'],s:[...pac(160),[[[96,12],[160,12]],4],...sedia(84),[[[106,92],[122,92]],9,'p']],
 f(p){const b=[86,102],s=mix([86,58],[80,59],p),h=mix([99,20],[98,60],p);return{to:[b,s],te:te(b,s),br:br(s,h,1),ga:ga(b,[120,134]),pi:pie([120,134]),mv:[[[[98,12],[h[0],h[1]]],2],[[[h[0]-10,h[1]+3],[h[0],h[1]],[h[0]+10,h[1]+3]],4],[[[160,12],[160,110-34*p]],1.5],sale(160,p)]}},
 c:['Thighs held under the pads, chest up.','Pull the bar to your upper chest, leading with your elbows.','Go back up slowly until your arms are almost straight.'],e:'Don’t pull behind your neck and don’t throw yourself backwards.'},
pulley:{n:'Seated row',g:'Back, biceps',r:'pulley(?: basso)?|rematore(?: (?:al )?(?:cavo|macchina|seduto))?|low row|seated row|row|.*row|seated row.*',m:['to','br'],s:[...pac(172),[[[44,116],[84,116]],8,'p'],[[[64,120],[64,142]],5],[[[136,92],[140,128]],7]],
 f(p){const b=[66,108],s=mix([74,65],[65,64],p),h=mix([113,84],[82,88],p);return{to:[b,s],te:te(b,s),br:br(s,h,1),ga:ga(b,[127,112]),pi:pie([127,112],-75),mv:[[[h,[164,84]],2],[[[164,84],[164,110-34*p]],1.5],sale(172,p)],di:[[...h,4]]}},
 c:['Knees slightly bent, back straight.','Pull the handle to your stomach, elbows close to your body.','Squeeze your shoulder blades, then go forward slowly.'],e:'Don’t use your back as a swing: your torso barely moves.'},
trazioni:{n:'Pull-ups',g:'Back, biceps',r:'trazion[ie].*|pull ?up|chin ?up|easy power|pull-?ups?|chin-?ups?|pull-ups.*',m:['to','br'],s:[[[[60,10],[140,10]],5],[[[60,10],[60,142]],4],[[[140,10],[140,142]],4]],
 f(p){const s=mix([98,56],[96,28],p),b=[s[0]-2,s[1]+44],h=[102,13];return{to:[b,s],te:[s[0]+3,s[1]-15],br:br(s,h,1),ga:ga(b,[b[0]-20,b[1]+32]),pi:pie([b[0]-20,b[1]+32],100),di:[]}},
 c:['Grip slightly wider than your shoulders.','Pull up until your chin reaches the bar.','Lower slowly until your arms are almost straight.'],e:'If you can’t, use the assisted machine or a band instead of swinging.'},
pushdown:{n:'Triceps pushdown',g:'Triceps',r:'push ?down|tricipiti.*|french press.*|estension[ie] tricipiti|triceps.*|overhead triceps.*|triceps pushdown.*',m:['br'],s:[...pac(160),[[[114,12],[160,12]],4]],
 f(p){const b=[84,71],s=[87,27],g=[87,49],h=pol(g,22,mix(-38,64,p));return{to:[b,s],te:te(b,s),br:[s,g,h],ga:ga(b,[84,138]),pi:pie([84,138]),mv:[[[[116,12],h],2],[[[h[0]-3,h[1]-7],[h[0]+3,h[1]+7]],4],[[[160,12],[160,110-34*p]],1.5],sale(160,p)]}},
 c:['Elbows close to your sides and still.','Push down until your arms are straight.','Come up slowly until your elbows are at 90 degrees.'],e:'If your elbows flare or move forward, take some weight off.'},
curl:{n:'Biceps curl',g:'Biceps',r:'curl(?! gamb)(?!.*leg).*|bicipiti.*|panca scott|scott|hammer.*|(?:barbell|dumbbell|hammer|preacher|cable) curl|biceps.*|biceps curl.*',m:['br'],s:[...pac(168)],
 f(p){const b=[84,71],s=[86,27],g=[88,49],h=pol(g,22,mix(70,-62,p));return{to:[b,s],te:te(b,s),br:[s,g,h],ga:ga(b,[84,138]),pi:pie([84,138]),mv:[[[[146,136],h],2],[[[168,16],[168,110-34*p]],1.5],sale(168,p)],di:[[...h,5]]}},
 c:['Standing, elbows still by your sides.','Bend your arms and bring your hands to your shoulders.','Lower slowly until they’re almost straight.'],e:'Don’t swing your back to lift the weight.'},
panca:{n:'Bench press',g:'Chest, triceps, shoulders',r:'panca(?: piana| inclinata| declinata)?(?: .*)?|bench.*|distensioni (?:su )?panca.*|(?:incline |decline )?(?:dumbbell )?(?:bench |incline )press|bench press.*',m:['br','to'],s:[[[[40,104],[122,104]],9,'p'],[[[54,108],[54,142]],5],[[[110,108],[110,142]],5]],
 f(p){const b=[112,94],s=[68,94],h=mix([76,80],[68,50],p);return{to:[b,s],te:[51,93],br:br(s,h,1),ga:ga(b,[142,136]),pi:pie([142,136]),di:[[h[0],h[1]-2,15],[h[0],h[1]-2,3]]}},
 c:['Feet on the floor, shoulder blades together, eyes under the bar.','Lower with control until you touch mid-chest.','Push up until your arms are straight.'],e:'With heavy weights ask for a spotter, or use the safety catches.'},
legpress:{n:'Leg press',g:'Thighs, glutes',r:'leg ?press.*|pressa(?: gambe| 45.*| orizzontale)?|leg press.*',m:['co'],s:[[[[24,76],[60,122]],9,'p'],[[[58,126],[80,126]],8,'p'],[[[66,130],[66,142]],5],[[[92,134],[168,58]],4]],
 f(p){const b=[70,114],s=[41,81],q=mix(41,64,p),c=[b[0]+q*.72,b[1]-q*.69],d=[c[0]+5,c[1]-5];return{to:[b,s],te:te(b,s,15),br:br(s,[74,112],1),ga:ga(b,c,-1),pi:[[c[0]-4,c[1]+1],[c[0]-10,c[1]-11]],mv:[[[[d[0]-14,d[1]-14],[d[0]+12,d[1]+12]],6]],di:[[d[0]+11,d[1]-9,11]]}},
 c:['Back and hips always on the pad, feet shoulder-width apart.','Lower until your knees are at about 90 degrees.','Push with your whole foot and go back up.'],e:'Don’t lock your knees at the top and don’t let your hips lift at the bottom.'},
legext:{n:'Leg extension',g:'Front of the thigh',r:'leg ?ext(?:ension)?.*|estension[ie] gambe|quadricipiti|leg extension.*',m:['co'],s:[...pac(30),...sedia(80,102),[[[62,46],[68,96]],8,'p'],[[[84,106],[112,106]],6]],
 f(p){const b=[78,93],s=[72,49],k=[112,94],c=pol(k,34,mix(98,8,p)),q=pol(k,29,mix(98,8,p)),n=mix(98,8,p);return{to:[b,s],te:te(b,s),br:br(s,[88,90],1),ga:[b,k,c],pi:[c,pol(c,10,n-85)],mv:[[[[112,106],pol(q,6,n-90)],4],[[[30,16],[30,110-34*p]],1.5],sale(30,p)],di:[[...pol(q,7,n-90),5]]}},
 c:['Knees in line with the pivot, pad above your ankles.','Straighten your legs without swinging.','Hold for a second at the top, then lower slowly.'],e:'Don’t kick: if the weight slams, you’re going too fast.'},
legcurl:{n:'Leg curl',g:'Back of the thigh',r:'leg ?curl.*|curl gambe|femorali.*|flession[ie] gambe|leg curl.*',m:['co'],s:[[[[34,94],[116,94]],9,'p'],[[[50,98],[50,142]],5],[[[106,98],[106,142]],5]],
 f(p){const b=[86,83],s=[43,82],k=[119,84],n=mix(6,-104,p),c=pol(k,34,n),q=pol(k,28,n);return{to:[b,s],te:[28,78],br:[s,[40,100],[54,112]],ga:[b,k,c],pi:[c,pol(c,10,n+80)],mv:[[[[119,98],[119,98],pol(q,8,n-90)],4]],di:[[...pol(q,8,n-90),5]]}},
 c:['Knees in line with the pivot, pad above your heels.','Bring your heels towards your glutes.','Lower slowly, without slamming the weight.'],e:'Don’t lift your hips off the bench to help yourself.'},
abductor:{n:'Hip abduction machine',g:'Outer thigh, glutes',r:'abdu[ct]+or.*|abduttor[ie].*|glute[io] medio|.*abduct.*|hip abduction machine.*',m:['co'],v:1,s:[[[[100,44],[100,104]],22,'p'],[[[82,112],[118,112]],8,'p'],[[[100,116],[100,142]],5]],
 f(p){const G=k=>[[100+k*9,104],mix([100+k*16,110],[100+k*38,106],p),mix([100+k*15,137],[100+k*42,134],p)];const L=G(-1),R=G(1);return{to:[[100,102],[100,60]],te:[100,38],br:[[85,62],[80,82],[84,102]],br2:[[115,62],[120,82],[116,102]],ga:L,ga2:R,mv:[[[[L[1][0]-7,L[1][1]-5],[L[1][0]-7,L[1][1]+9]],6],[[[R[1][0]+7,R[1][1]-5],[R[1][0]+7,R[1][1]+9]],6]]}},
 c:['Back against the pad, cushions outside your knees.','Open your legs, pushing outwards.','Close slowly, without slamming the weight.'],e:'Move slowly: swinging takes all the work away from the muscle.'},
adductor:{n:'Hip adduction machine',g:'Inner thigh',r:'adduct?or.*|adduttor[ie].*|interno coscia|.*adduct.*|hip adduction machine.*',m:['co'],v:1,s:[[[[100,44],[100,104]],22,'p'],[[[82,112],[118,112]],8,'p'],[[[100,116],[100,142]],5]],
 f(p){const G=k=>[[100+k*9,104],mix([100+k*38,106],[100+k*14,110],p),mix([100+k*42,134],[100+k*13,137],p)];const L=G(-1),R=G(1);return{to:[[100,102],[100,60]],te:[100,38],br:[[85,62],[80,82],[84,102]],br2:[[115,62],[120,82],[116,102]],ga:L,ga2:R,mv:[[[[L[1][0]+7,L[1][1]-4],[L[1][0]+7,L[1][1]+9]],5],[[[R[1][0]-7,R[1][1]-4],[R[1][0]-7,R[1][1]+9]],5]]}},
 c:['Back against the pad, cushions inside your knees.','Close your legs, pushing towards the middle.','Open slowly, as far as it’s comfortable.'],e:'Start from a comfortable width: too wide can hurt your groin.'},
squat:{n:'Smith machine squat',g:'Thighs, glutes',r:'squat.*|multipower.*|smith.*|hack.*|(?:smith|hack).*squat|smith machine squat.*',m:['co','to'],s:[[[[88,10],[88,142]],3],[[[70,10],[106,10]],4]],
 f(p){const b=mix([88,71],[64,104],p),s=mix([88,27],[84,65],p),q=s[1]-2;return{to:[b,s],te:[s[0]+6,s[1]-16],br:[s,[s[0]-8,s[1]+18],[s[0]+4,s[1]+2]],ga:ga(b,[94,138]),pi:pie([94,138],4),di:[[88,q,16],[88,q,3]]}},
 c:['Bar on your shoulders, not your neck; feet shoulder-width apart.','Go down as if to sit, back straight.','Push through your heels and come back up.'],e:'Knees follow your toes, never inwards.'},
hipthrust:{n:'Hip thrust',g:'Glutes',r:'hip ?thrust.*|glute ?bridge|ponte glutei|glutei.*|hip thrust.*',m:['to','co'],s:[[[[30,96],[58,96]],12,'p'],[[[34,102],[34,142]],5],[[[54,102],[54,142]],5]],
 f(p){const s=[56,85],b=mix([88,115],[100,87],p);return{to:[b,s],te:mix([42,75],[40,80],p),br:br(s,[b[0]-4,b[1]-8],-1),ga:ga(b,[130,137]),pi:pie([130,137],4),di:[[b[0],b[1]-12,14],[b[0],b[1]-12,3]]}},
 c:['Shoulder blades on the bench, bar on your hips with a pad.','Push your hips up until torso and thighs are in line.','Squeeze your glutes for a second, then lower.'],e:'Don’t arch your back at the top: keep your chin to your chest.'},
calf:{n:'Calf raise machine',g:'Calves',r:'calf.*|polpacc[io].*|.*calf.*|calf raise machine.*',m:['po'],s:[[[[92,139],[118,139]],6],[[[150,2],[150,142]],5]],
 f(p){const y=mix(0,-13,p),c=[90,135+y],b=[88,68+y],s=[90,24+y];return{to:[b,s],te:[92,8+y],br:br(s,[106,22+y],1),ga:[b,[91,101+y],c],pi:[c,[102,134]],mv:[[[[150,20+y*.6],[82,18+y]],5]]}},
 c:['Balls of your feet on the step, heels off.','Rise onto your toes as high as you can.','Pause, then lower below the step.'],e:'Keep your knees still: only your ankles move.'},
crunch:{n:'Crunch machine',g:'Abs',r:'crunch.*|addominal[ie].*|sit ?up|abs?|.*crunch.*|abs|crunch machine.*',m:['to'],s:[...pac(30),...sedia(84),[[[116,128],[116,142]],4]],
 f(p){const b=[86,102],n=mix(-97,-52,p),s=pol(b,44,n),h=pol(s,13,n+70);return{to:[b,s],te:pol(s,16,n+14),br:art(s,pol(s,14,n+45),1),ga:ga(b,[118,134]),pi:pie([118,134]),mv:[[[pol(b,26,n-22),pol(b,52,n-12)],7],[[[30,16],[30,110-34*p]],1.5],sale(30,p)]}},
 c:['Sit with your feet still, hold the handles near your head.','Curl your torso, bringing your ribs to your hips.','Come back slowly, without letting go.'],e:'Don’t pull with your arms or neck: your abs do the work.'},
lombari:{n:'Back extension',g:'Lower back, glutes',r:'(?:panca )?lombar[ie].*|hyper ?extension.*|iperestension[ie].*|back extension|back extensions?|back extension.*',m:['to'],s:[[[[84,92],[98,100]],11,'p'],[[[90,98],[80,142]],5],[[[44,136],[62,142]],6]],
 f(p){const b=[95,84],n=mix(62,-46,p),s=pol(b,43,n);return{to:[b,s],te:pol(s,16,n),br:art(s,pol(b,30,n+14),-1),ga:[b,[76,108],[54,132]],pi:[[54,132],[62,139]],di:[]}},
 c:['Pad under your hips, ankles held, arms crossed.','Lower with a straight back.','Come up until torso and legs are in line.'],e:'Stop when you’re in line: don’t go further back.'},
stacco:{n:'Deadlift',g:'Back, glutes, legs',r:'stacc[oh]i?.*|deadlift.*|rumeno|.*deadlift.*|deadlift.*',m:['to','co'],s:[],
 f(p){const b=mix([64,103],[88,71],p),s=mix([101,80],[90,27],p),h=mix([103,123],[98,70],p);return{to:[b,s],te:mix([116,71],[93,11],p),br:br(s,h,1),ga:ga(b,[90,138]),pi:pie([90,138],4),di:[[h[0]+1,h[1],17],[h[0]+1,h[1],3]]}},
 c:['Bar close to your shins, back straight.','Push with your legs and rise, keeping the bar close to your body.','Lower by moving your hips back first.'],e:'If your back rounds, the weight is too heavy. Learn the movement with an instructor.'},
};
// Andata, pausa, ritorno più lento: 0→1→0 a passi uguali
const P=[0,.08,.3,.62,.9,1,1,.96,.82,.6,.38,.17,.04,0],F=x=>x.toFixed(1),U=L=>L.map(p=>F(p[0])+','+F(p[1])).join(' ');
const anim=(a,V)=>V.every(v=>v===V[0])?'':`<animate attributeName="${a}" dur="3.4s" repeatCount="indefinite" values="${V.join(';')}"/>`;
const C={a:'color-mix(in srgb,var(--ink) 62%,var(--card))',b:'color-mix(in srgb,var(--ink) 42%,var(--card))',m:'color-mix(in srgb,var(--dim) 45%,var(--card))',p:'color-mix(in srgb,var(--dim) 75%,var(--card))'};
const lin=(V,w,c,o='')=>{const S=V.map(U);return`<polyline points="${S[0]}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}>${anim('points',S)}</polyline>`};
const cer=(V,c,x='')=>{const X=V.map(v=>F(v[0])),Y=V.map(v=>F(v[1]));return`<circle cx="${X[0]}" cy="${Y[0]}" r="${V[0][2]}" fill="${c}" ${x}>${anim('cx',X)}${anim('cy',Y)}</circle>`};
const svg=(k,fermo)=>{const e=E[k],Q=(fermo?[.4]:P).map(p=>e.f(p)),q=Q[0],on=x=>e.m.includes(x)?'var(--acc)':C.b,oa=e.m.includes('br')?'var(--acc)':C.a,G=(n,a,b,w,c)=>q[n]?lin(Q.map(x=>x[n].slice(a,b)),w,c):'';
 const din=(q.di||[]).map((d,i)=>cer(Q.map(x=>x.di[i]),d[2]>9?C.m:'var(--ink)',d[2]>9?'fill-opacity=".8" stroke="var(--dim)" stroke-width="1.5"':''));
 return`<svg class="mac" viewBox="10 -14 180 160" ${fermo?'aria-hidden="true"':`role="img" aria-label="Animation: ${e.n}"`}>${lin([T0],2,C.m)}${e.s.map(([L,w,t])=>lin([L],w,t?C.p:C.m)).join('')}${(q.mv||[]).map((m,i)=>lin(Q.map(x=>x.mv[i][0]),m[1],m[1]<2?C.m:C.p)).join('')}${G('to',0,2,e.v?27:18,on('to'))}${cer(Q.map(x=>[...x.te,9.5]),C.b)}${din.filter((_,i)=>q.di[i][2]>9).join('')}${G('pi',0,2,7,C.b)}${G('ga',1,3,10,on('po'))}${G('ga',0,2,13,on('co'))}${G('ga2',1,3,10,on('po'))}${G('ga2',0,2,13,on('co'))}${G('br2',1,3,7.5,C.a)}${G('br2',0,2,9,oa)}${G('br',1,3,7.5,C.a)}${G('br',0,2,9,oa)}${din.filter((_,i)=>q.di[i][2]<=9).join('')}</svg>`};
const R=Object.entries(E).map(([k,e])=>[k,new RegExp(`^(?:${e.r})$`,'i')]);
// Nell'ordine: gambe prima di curl e panca, così «leg curl» non diventa un curl per i bicipiti
const OR=['legcurl','legext','legpress','hipthrust','lombari','crunch','pushdown'];R.sort((a,b)=>{const i=x=>{const n=OR.indexOf(x[0]);return n<0?99:n};return i(a)-i(b)});
globalThis.MAC={E,svg,K:Object.keys(E),trova:n=>{const t=String(n||'').trim().replace(/\s+/g,' ');return R.find(([,r])=>r.test(t))?.[0]||''}};
}
