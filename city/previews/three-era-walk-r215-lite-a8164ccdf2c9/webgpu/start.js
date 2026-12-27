// Normalise the decoded size for CDN responses, preserving the original file hashes.
const originalFetch=window.fetch.bind(window);
window.fetch=async(...args)=>{
 const r=await originalFetch(...args);
 if(!r.ok||!r.body||(!r.headers.has('content-encoding')&&r.headers.has('content-length')))return r;
 const bytes=await r.arrayBuffer(),headers=new Headers(r.headers);
 headers.delete('content-encoding');headers.set('content-length',bytes.byteLength);
 const decoded=new Response(bytes,{status:r.status,headers});
 Object.defineProperty(decoded,'url',{value:r.url});
 return decoded;
};
const routes={"hbs":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=hunan-broadcasting-forecourt&hbs=campus-r1&hbsImages=shared-r1&hbsArcade=stone-glass-r1&hbsArcadeStone=granite-collars-r1&islePlants=orthophoto-belts-r1&hbsForecourtEdge=layered-beds-r1&expoSouth=mango-forecourt-r1&hbsExpoEntrance=permanent-portal-r1&expoEastTerrace=terrace-links-r1&expoForecourt=stone-panel-walk-r1&jinyinggeAnkang=west-sidewalk-r1&hbsAnkangLamps=six-tier-globes-r1&hbsAnkangJunction=signals-and-sign-r1&hbsHuizhanShops=stone-shopfront-r1&hbsStudioWest=media-apron-r1&semanticCover=forest-floor-r1","orange":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=orange-isle-wentian-tip-walk&orangeWentian=tip-terrace-r1&islePlants=orthophoto-belts-r1&wentianApproach=park-verges-r1&wentianPlants=layered-beds-r1&semanticCover=forest-floor-r1&orangeSculpture=granite-portrait-r1&orangeSculptureGarden=layered-forecourt-r1&orangeSculptureUnderstory=woodland-layers-r1&orangeStone=dressed-and-split-r1","wuyi":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=wuyi-west-walk&wuyiWest=walk-r1&wuyiGrade=west-r1&wuyiContext=street-r1&wuyiFrontages=shallow-r1&wuyiPaving=worn-edges-r1&wuyiGround=courses-r1&wuyiWall=plaster-brick-r1&wuyiWallMix=0.68&wuyiCorner=return-r1&wuyiContact=shade-r1&wuyiEdge=connection-r1&wuyiHeadband=line-r1&wuyiSouthFinish=ground-r1&wuyiStreetTrees=sparse-r1&wuyiTerminalFrontage=coat-r1&wuyiGroundTone=reviewed-r1&wuyiSoil=dry-verge-r1&naturalWuyiBark=source-r1&wuyiSections=h08-r1&frontages1975=street-r1&eastBankHouses=grey-r1&wuyiThresholds=deep-r1&wuyiCycles=period-bicycles-r1&wuyiNorthShoulder=stone-courses-r1&wuyiVisibleFronts=deep-window-bays-r1&wuyiStreetEntries=covered-recesses-r1&wuyiUtilityPosts=conical-roadside-r1&wuyiSouthKerb=joined-edge-r1&wuyiFriendshipWalk=lane-court-r1&wuyiSquareIsland=raised-terraces-r1","yuelu":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=yuelu-lecture-1871-precinct-walk&yueluVisit=precinct-r1&yueluLecture1871=massing-r1&yueluLectureFinish=reference-r1&yueluLectureTimber=close-grain-r1&yueluCourt=reference-r1&yueluCourtStone=dressed-stone-r1&yueluGateClose=drum-stones-r1&yueluSideStudies=paired-rooms-r1&yueluSecondGate=three-stone-frames-r1&yueluWenchang=rear-court-r1&yueluWenquan=stone-spring-r1&yueluMoonPlatform=flagged-gallery-r1&yueluWenchangFabric=gallery-sills-r1&yueluQingLectureInterior=inscribed-hall-r1"};
const route=new URLSearchParams(location.search).get('route');
const home=new URL('../../../../',location.href);
if(!Object.hasOwn(routes,route))location.replace(home);
else{
 const first=location.href;
 const menu=document.createElement('nav');
 menu.id='visitor';
 menu.innerHTML='<a href="../../../../">‹ 四景</a><b></b><button>回起点</button><button>复制链接</button>';
 menu.querySelector('b').textContent={hbs:'2026 广电中心',orange:'2026 橘子洲',wuyi:'1975 五一路',yuelu:'1871 岳麓书院'}[route];
 const [reset,share]=menu.querySelectorAll('button');
 reset.onclick=()=>location.reload();
 share.onclick=async()=>{try{await navigator.clipboard.writeText(first);share.textContent='已复制'}catch{prompt('复制路线链接',first)}};
 const hint=document.createElement('div');hint.id='hint';hint.textContent='W A S D 行走　·　拖动转向　·　下方播放导览';
 const controls=document.querySelector('#journey-controls');
 document.body.append(menu,controls,hint);
 document.body.dataset.compactWalk='true';
 const pad=document.createElement('div');pad.id='pad';
 for(const [key,name] of [['w','↑'],['a','←'],['s','↓'],['d','→']]){
  const b=document.createElement('button');b.textContent=name;
  const send=type=>document.querySelector('#world').dispatchEvent(new KeyboardEvent(type,{code:'Key'+key.toUpperCase(),key,bubbles:true}));
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);send('keydown')};
  b.onlostpointercapture=()=>send('keyup');pad.append(b);
 }
 document.body.append(pad);
 history.replaceState(null,'',routes[route]);
 try{
   if(!navigator.gpu)throw Error('请使用支持 WebGPU 的浏览器，并开启硬件加速。');
   await import('./walk.js');
   await window.demoReady;document.querySelector('#world').focus();
 }catch(e){document.querySelector('#load-message').textContent=e.message;console.error(e)}
 finally{history.replaceState(null,'',first)}
}
