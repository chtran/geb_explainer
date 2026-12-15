/* Reusable nested-regions diagram: All strings -> Well-formed -> Truths / Theorems -> Axioms.
   Used across Chapters III, IV, VIII (and later XIV) to give truth and provability one visual identity. */
(function(){
  const NS='http://www.w3.org/2000/svg';
  const el=(tag,attrs={})=>{
    const n=document.createElementNS(NS,tag);
    for(const [k,v] of Object.entries(attrs)) n.setAttribute(k,v);
    return n;
  };

  window.GEBRegions=function(host){
    host.classList.add('reg-wrap');
    host.innerHTML='';
    const svg=el('svg',{viewBox:'0 0 560 226',class:'reg-svg',role:'img','aria-label':'Nested regions of strings, well-formed statements, truths, theorems, and axioms'});
    const cap=document.createElement('p');
    cap.className='reg-cap small-note';

    // Static outer layers: All strings -> Well-formed statements
    svg.append(
      el('rect',{x:6,y:6,width:548,height:214,rx:14,class:'rg-all'}),
      Object.assign(el('text',{x:18,y:23,class:'rg-lbl'}),{textContent:'All strings'}),
      el('rect',{x:20,y:32,width:520,height:176,rx:12,class:'rg-wff'}),
      Object.assign(el('text',{x:32,y:49,class:'rg-lbl'}),{textContent:'Well-formed statements'})
    );

    // Dynamic layers: Truths, Theorems, Axioms
    const rTruth=el('rect',{rx:10,class:'rg-box rg-truth'});
    const tTruth=el('text',{class:'rg-lbl rg-t-truth'});
    const rThm=el('rect',{rx:9,class:'rg-box rg-thm'});
    const tThm=el('text',{class:'rg-lbl rg-t-thm'});
    const rAx=el('rect',{rx:7,class:'rg-box rg-ax'});
    const tAx=el('text',{class:'rg-lbl rg-t-ax'});
    const gPins=el('g',{class:'rg-pins'});

    svg.append(rTruth,tTruth,rThm,tThm,rAx,tAx,gPins);
    host.append(svg,cap);

    const pinMap=new Map();

    function setBox(rect,lbl,b,defaultLbl){
      rect.setAttribute('x',b.x); rect.setAttribute('y',b.y);
      rect.setAttribute('width',b.w); rect.setAttribute('height',b.h);
      lbl.setAttribute('x',b.lx!==undefined?b.lx:b.x+10);
      lbl.setAttribute('y',b.ly!==undefined?b.ly:b.y+16);
      lbl.textContent=b.label||defaultLbl;
    }

    return {
      update(cfg){
        setBox(rTruth,tTruth,cfg.truths,'Truths');
        setBox(rThm,tThm,cfg.theorems,'Theorems');
        setBox(rAx,tAx,cfg.axioms,'Axioms');
        rTruth.classList.toggle('coincide',!!cfg.truths.coincide);
        tTruth.style.display=cfg.truths.coincide?'none':'';
        rThm.classList.toggle('bad',!!cfg.theorems.bad);
        tThm.classList.toggle('bad',!!cfg.theorems.bad);

        const seen=new Set();
        (cfg.pins||[]).forEach(p=>{
          const id=p.id||p.text;
          seen.add(id);
          let g=pinMap.get(id);
          if(!g){
            g=el('g',{class:'rg-pin'});
            g.append(
              el('rect',{class:'rg-pill',rx:11,height:24,y:-12}),
              el('circle',{class:'rg-dot',r:4,cx:10,cy:0}),
              el('text',{class:'rg-ptxt',x:19,y:4})
            );
            gPins.append(g);
            pinMap.set(id,g);
          }
          g.setAttribute('class','rg-pin '+(p.kind||'ok'));
          g.style.transform=`translate(${p.x}px,${p.y}px)`;
          const txt=g.querySelector('.rg-ptxt');
          txt.textContent=p.text;
          const w=Math.max(44,p.w||(p.text.length*7.4+28));
          g.querySelector('.rg-pill').setAttribute('width',w);
          g.style.opacity=p.hidden?'0':'1';
        });
        for(const [id,g] of pinMap.entries()){
          if(!seen.has(id)){g.remove();pinMap.delete(id);}
        }
        cap.innerHTML=cfg.caption||'';
        cap.hidden=!cfg.caption;
      }
    };
  };
})();
