// Normalise the decoded size for CDN responses, preserving the original file hashes.
const originalFetch=window.fetch.bind(window);
window.fetch=async(...args)=>{
 const paths={
  '/world-ifs-adoption.json':'ifs-t1.json',
  '/world-ifs-t2-adoption.json':'ifs-t2.json',
  '/continuous-assets/GOAL-LANDMARK-2026-IFS-T2-EXTERIOR/asset.glb':'ifs-t2.glb'
 };
 if(typeof args[0]==='string'&&Object.hasOwn(paths,args[0]))args[0]=new URL(paths[args[0]],location.href);
 const r=await originalFetch(...args);
 if(!r.ok||!r.body||(!r.headers.has('content-encoding')&&r.headers.has('content-length')))return r;
 const bytes=await r.arrayBuffer(),headers=new Headers(r.headers);
 headers.delete('content-encoding');headers.set('content-length',bytes.byteLength);
 const decoded=new Response(bytes,{status:r.status,headers});
 Object.defineProperty(decoded,'url',{value:r.url});
 return decoded;
};
const routes={...{"2026-01":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=dufu-dry-terrace-walk-250&dufuTerraceLongWalk=linked-dry-r1&dufuTerrace=on&dufuGallery=on&dufuGalleryFinish=on&galleryCourt=fit-r1&dufuFinish=facade-r1&dufuHero=on&dufuStreetApproach=forecourt-r2&dufuEastStair=paving-r1&dufuGalleryPodium=stone-seats-r1&dufuJianggePlazas=opposite-courts-r1&dufuJianggeCrossing=marked-links-r1&dufuNorthStele=double-eave-r1&dufuGutanLane=stone-lane-r1&dufuWalkSideFabric=poetry-court-r1&islePlants=orthophoto-belts-r1&dufuNorthOverlook=stone-return-r1&semanticCover=forest-floor-r1&residentialCells=250","2026-02":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=tianxin-wall-foot-walk&tianxin=coarse-r1&tianxinFinish=daylight-surfaces-r2&tianxinParkWalk=stone-r1&tianxinWallSection=photo-relief-r1&tianxinMasonry=ashlar-and-openings-r1&tianxinNorthGate=arched-upper-court-r1&tianxinChonglie=granite-gate-and-stair-r1&islePlants=orthophoto-belts-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&tianxinMainHall=west-entry-r1&residentialCells=250","2026-03":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=kaifu-court-walk&kaifu=roof-r2&kaifuGround=paving-r1&kaifuCourtFinish=on&kaifuNorth=facade-r1&kaifuNorthCourt=joined-r1&kaifuWarmRoof=ridge-r1&kaifuNorthBench=rails-r1&kaifuWalk=long-r1&kaifuNorthCourtDetail=stone-axis-r1&kaifuSanshengEntry=arched-stone-r1&kaifuWestCourt=raised-tree-bed-r1&kaifuQingtaiBridge=granite-arch-r1&kaifuAncestralHall=timber-threshold-r1&kaifuBellDrumCourt=paired-towers-r1&islePlants=orthophoto-belts-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&kaifuSouthGate=through-west-arch-r1&residentialCells=250","2026-04":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=yuelu-modern-gate-through-walk&yueluModernWalk=public-approach-r1&academySiting=gate-r1&academyLook=academy-front&yueluGateWalk=through-r1&lectureHall=court-r1&yueluYinmaPavilion=thatch-and-stone-r1&yueluHexiStage=open-timber-stage-r1&yueluLibrary=three-tier-court-r1&yueluModernSecondGate=stone-portals-r1&yueluLibraryPonds=paired-stone-courts-r1&islePlants=orthophoto-belts-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&yueluDacheng=terrace-and-cypresses-r1&yueluLectureSide=banxue-porch-r1&residentialCells=250","2026-05":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=aiwan-qingfeng-valley-walk&aiwanEntry=east-r1&aiwanValley=pond-r1&aiwanLook=aiwan-material&aiwanValleyClose=rooted-stone-r1&aiwanPondShore=rooted-waterline-r1&aiwanFanghe=thatch-and-stone-r1&islePlants=orthophoto-belts-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&aiwanFangheApron=flagstones-and-ferns-r1&residentialCells=250","2026-06":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=ifs-street-walk-250&ifsStreetWalk=retail-r1&ifsPodium=exterior-r1&ifsT1=facade-r1&ifsT2Height=architectural-r1&ifsStreetDetail=threshold-r1&ifsSouthEscalators=triple-porch-r1&ifsWestFrontage=fritted-glass-r1&islePlants=orthophoto-belts-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&ifsDongpailou=north-footway-r1&ifsNorthShop=corner-glass-r1&ifsStreetRoute=west&huangxingWalk=bronze-to-pozi-r1&ifsSimenCrossing=zebra-simen-r1&ifsSouthwestL1=vestibule-r1&residentialCells=250","2026-07":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=heiwado-flagship-entry-walk&heiwadoLongWalk=frontage-r2&heiwado=study-r1&heiwadoGround=apron-r1&heiwadoWalk=street-r1&heiwadoShowcaseDepth=display-windows-r1&heiwadoNorthPodium=curved-skirting-r1&heiwadoMetroForecourt=stone-glass-r1&heiwadoQingshijing=lane-frontage-r1&islePlants=orthophoto-belts-r1&heiwadoEntry=west-shop-r1&heiwadoQingshijingEast=stone-shop-lane-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&residentialCells=250","2026-08":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=station-west-plaza-walk&stationSite=reference-r1&stationWalk=plaza-r1&stationForecourt=photo-grid-r1&stationWestFrontage=stone-glass-r1&stationMetroFour=south-portal-r1&stationMetroFive=north-transfer-r1&stationFountain=central-apron-r1&stationNorthBus=guarded-apron-r1&stationSouthApron=parking-edge-r1&islePlants=orthophoto-belts-r1&stationCanopyEdge=september-approach-r1&stationWestEntrance=vestibule-r1&stationHall=hibiscus-hall-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&stationNorthPlanters=red-boxes-r1&stationSouthDisplay=display-bays-r1&residentialCells=250","2026-09":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=meixi-arts-museum-court-walk&meixiArts=foyer-r1&meixiWalk=plaza-r1&outside=seams-r2&meixiFoyerScreen=recessed-lattice-r1&meixiWestTerraces=formed-landscape-r1&meixiSouthPlazaFans=stone-folds-r1&meixiPromenade=stone-shore-east-bridge-r1&meixiMuseumEdge=curved-glazing-r1&islePlants=orthophoto-belts-r1&meixiMuseumCourt=hedge-stone-links-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&meixiBeach=festival-shore-r1&residentialFinish=stock-r1&residentialCells=250","2026-10":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=orange-sculpture-plaza-walk&orangeSculpture=granite-portrait-r1&orangeWentian=tip-terrace-r1&islePlants=orthophoto-belts-r1&orangeSculptureGarden=layered-forecourt-r1&wentianApproach=park-verges-r1&orangeSculptureUnderstory=woodland-layers-r1&orangeStone=dressed-and-split-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&residentialCells=250","2026-11":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=taiping-jia-yi-bookshop-walk&taipingNorth=gate-granary-r1&taipingSouth=jinxian-jiayi-r1&islePlants=orthophoto-belts-r1&taipingBookshop=old-tongyi-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&taipingYichun=xipailou-stage-r1&residentialCells=250","2026-12":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=first-normal-visitor-walk-2026&firstNormal2026=visitor-courts-r1&islePlants=orthophoto-belts-r1&firstNorthEntry=stone-iron-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&residentialCells=250","2026-13":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=hunan-broadcasting-forecourt&hbs=campus-r1&hbsImages=shared-r1&hbsArcade=stone-glass-r1&hbsArcadeStone=granite-collars-r1&islePlants=orthophoto-belts-r1&hbsForecourtEdge=layered-beds-r1&expoSouth=mango-forecourt-r1&hbsExpoEntrance=permanent-portal-r1&expoEastTerrace=terrace-links-r1&expoForecourt=stone-panel-walk-r1&jinyinggeAnkang=west-sidewalk-r1&hbsAnkangLamps=six-tier-globes-r1&hbsAnkangJunction=signals-and-sign-r1&hbsHuizhanShops=stone-shopfront-r1&hbsStudioWest=media-apron-r1&semanticCover=forest-floor-r1&residentialCells=250","2026-14":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=martyrs-modern-axis-walk&martyrsModern=south-axis-r1&islePlants=orthophoto-belts-r1&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&residentialCells=250","2026-15":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=huayuan-shore-walk-250&hbs=campus-r1&hbsForecourtEdge=layered-beds-r1&semanticCover=forest-floor-r1&residentialCells=250","1975-01":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=wuyi-west-walk&wuyiWest=walk-r1&wuyiGrade=west-r1&wuyiContext=street-r1&wuyiFrontages=shallow-r1&wuyiPaving=worn-edges-r1&wuyiGround=courses-r1&wuyiWall=plaster-brick-r1&wuyiWallMix=0.68&wuyiCorner=return-r1&wuyiContact=shade-r1&wuyiEdge=connection-r1&wuyiHeadband=line-r1&wuyiSouthFinish=ground-r1&wuyiStreetTrees=sparse-r1&wuyiTerminalFrontage=coat-r1&wuyiGroundTone=reviewed-r1&wuyiSoil=dry-verge-r1&naturalWuyiBark=source-r1&wuyiSections=h08-r1&frontages1975=street-r1&eastBankHouses=grey-r1&wuyiThresholds=deep-r1&wuyiCycles=period-bicycles-r1&wuyiNorthShoulder=stone-courses-r1&wuyiVisibleFronts=deep-window-bays-r1&wuyiStreetEntries=covered-recesses-r1&wuyiUtilityPosts=conical-roadside-r1&wuyiSouthKerb=joined-edge-r1&wuyiFriendshipWalk=lane-court-r1&wuyiSquareIsland=raised-terraces-r1","1975-02":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=xiangjiang-west-channel-main-span&bridgeMainSpanWalk=south-footway-r1&bridge1975=width-r1&bridgeLook=arch-r1&bridgeDeckFinish=aggregate-r1&bridgeRail1975=opening-r1&islandBranch=study-r1&islandFootway=shoulder-r1&isleParkRoad=white-surface-r1&isleGroveLandscape=grove-edges-r1&isleBranchClearing=grass-earth-r1&isleCustoms=arcade-approach-r1&isleWorkersPalace=red-brick-porch-r1&workersPalaceArrival=front-court-loop-r1","1975-03":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=wangyue-yingwan-dry-walk-1975&wangyue1975=study-r1&wangyueDryWalk=town-side-r1&west=yingwan-r1&frontages1975=street-r1&yingwanLane=timber-shops-r1&yingwanHomes=residential-edge-r1&yingwanSlopeLane=earth-stone-r1","1975-04":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=martyrs-south-approach&park=martyrs-r1&martyrsPlatform=granite-r1&martyrsStair=lateral-r1&martyrsCrown=profile-r1&martyrsStone=marble-r1&naturalParkTrees=source-r1&frontages1975=street-r1&parkLakes=photo-r1&martyrsPath=south-promenade-r1&martyrsSouthDetail=stone-rails-r1&martyrsPlaque=incised-r1&martyrsPromenadePlanting=young-evergreens-r1&martyrsSouthAccess=east-garden-r1&martyrsSouthCourt=stone-landing-r1&martyrsMemorialGallery=three-pavilions-r1&martyrsAxisVerge=turf-shoulders-r1&martyrsSouthPortico=closed-porch-r1&martyrsWestTerrace=granite-balustrade-r1","1975-05":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=hnu-campus-walk-1975&campus1975=group-r1&campusDetails=frontages-r1&scienceEastEntry=porch-r1&hnuCampusWalk=eaves-and-forecourt-r1&library1975=placement-r1&hnuEngineering=massing-r1&hnuSquareEdge=period-globes-r1&hnuAuditoriumSide=piers-and-reveals-r1&hnuLibraryThreshold=stone-portico-r1&hnuAuditoriumFront=planted-apron-r1&hnuLibrarySouth=side-verge-r1&hnuScienceApproach=east-court-r1&hnuShengli=four-courts-r1&hnuShengliInner=cross-court-r1&hnuNorthCampus=engineering-dormitory-r1&hnuSeventhEntry=arch-and-stair-r1","1975-06":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=first-normal-campus-walk-1975&firstNormal=campus-r1&naturalParkTrees=source-r1&firstNormalCourt=west-detail-r1&firstNormalTorch=roof-r1&firstNormalEdge=roadside-boundary-r1&firstNormalGallery=low-wing-veranda-r1&firstNormalStreetVerge=joined-forecourt-r1&firstNormalSouthRange=yard-stone-r1&firstNormalJunzi=south-slope-r1&firstNormalWell=stone-court-r1","1975-07":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=xiaowumen-arrival-walk-1975&oldStation=arrival-r1&frontages1975=street-r1&stationClose=photo-r1&stationSouthWing=clerestory-r1&stationPlatform=trackside-awning-r1&stationGateDepth=stone-threshold-r1&stationInnerForecourt=hall-approach-r1","1975-08":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=tianxin-teahouse-park-walk-1975&teahouse1975=proxy-r1&tianxinPark1975=terrace-r1&frontages1975=street-r1&teahouseWindows=framed-r1&tianxinParkVerge=raised-stone-r1&teahouseApron=stone-foreband-r1&tianxinStairGrove=wooded-slope-r1","1975-09":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=aiwan-1975-bank-and-valley-walk&aiwan1975Walk=dry-forest-r1&aiwan1975Finish=photo-1973&aiwan1975Rail=photo-r1&aiwanUnderstory=stock-r2&aiwan1975Stones=photo-rockery-r1&aiwan1975Bank=period-bank-r1&aiwan1975BankFinish=fieldstone-r1&aiwan1975Woodland=framed-groves-r1","1975-10":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=museum-1975-precinct-walk&museum1975=precinct-r1&frontages1975=street-r1&museumCourtyard=photo-details-r1&museumIntergallery=photo-wall-r1&museumDisplayEntrance=recessed-glazing-r1&museumOriginalGallery=brick-bays-r1&museumOriginalHall=stair-landing-r1&museumLandscape=slope-and-court-r1&museumDisplayRelief=upper-bays-r1&museumDisplayPorch=doorstep-walk-r1&museumMainPorch=joined-route-r1","1975-11":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=zhongshan-1975-walk&zhongshanRoad=h08-r1&frontages1975=street-r1&zhongshanStreet=detail-r1&zhongshanAt=shops-south","1975-12":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&sceneBundle=three-era-walks-r1&era=1975&focus=hunan-hotel-1975-colonnade-walk&hotelLawn=layered-verge-r1","1975-13":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=dongfeng-exhibition-field-walk-1975&dongfengExhibitionWalk=field-forecourt-r1&dongfengStand=field-steps-r1&dongfengFieldEdge=aggregate-r1&dongfengExhibitionFront=joined-stone-r1&dongfengPorticoSide=joined-east-r1","1975-14":"?era=1975&tour=three-era-city-r1&demo=route&walkthrough=connected-r1&stops=all&chuangye1975=court-r1&focus=outer-chuangye-court-1975&outer1975=reviewed-r1","1975-15":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=csu-twin-halls-south-walk-1975&csuTwinHalls=massing-r1&csuBrick=w04","1871-01":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=chengnan-academy-walk&chengnan=surround-r1&chengnanAt=approach250&chengnanDetail=courts-r1&chengnanGarden=stepped-garden-r1&chengnanMoonCourt=round-terrace-r1&chengnanFoothill=brick-lane-r1&chengnanTempleCourt=pan-forecourt-r1&chengnanLectureCourt=lecture-porch-r1&chengnanSideCourt=lize-rain-room-r1&chengnanGateCourt=leaf-and-stone-r1","1871-02":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=qing-chaozong-gate-quay-walk&chaozongGate1871=river-passage-r1&chaozongPaving=granite-r1&chaozongFrontage=timber-r1&qingFrontages=fronts-r1&qingRoofscape=profiles-r1&qingCourtyardFabric=courts-r1&chaozongShopEaves=shop-eaves-r1&chaozongLanding=river-trade-r1&chaozongStreetDepth=timber-kerb-r1&chaozongOuterApron=stone-shoulders-r1&chaozongEaveBays=workbench-shelf-r1","1871-03":"?era=1871&tour=three-era-city-r1&demo=route&walkthrough=connected-r1&gongyuan=layout-r1&gongyuanLane=stone-r1&gongyuanStreet=front-r1&gongyuanInner=court-r1&gongyuanWalk=yard-r1&gongyuanGates=paired-frames-r1&gongyuanLaneClose=drain-mouth-r1&gongyuanEastForecourt=east-yuan-r1&gongyuanWestService=transcription-court-r1&gongyuanSpring=east-well-court-r1&gongyuanZhigong=five-bay-hall-r1&qingFrontages=fronts-r1&qingRoofscape=profiles-r1&qingCourtyardFabric=courts-r1&focus=gongyuan-zhigong-walk-1871&gongyuanEastCells=threshold-rows-r1&gongyuanFrontScreen=paired-entries-r1&gongyuanStreetEdge=stone-verges-r1&gongyuanMingyuanFoot=stone-plinth-r1&gongyuanWestWorkroom=opened-bay-r1","1871-04":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=tianxin-old-stairs-to-wall&tianxin1871=period-r1&tianxinStairRail=masonry-r1&tianxinForewing=gallery-r1&tianxinWallFoot=low-houses-r1&tianxinCrown=stone-r1&tianxinInnerApproach=stair-court-r1&tianxinPlinth=stair-ashlar-r1","1871-05":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=yuelu-lecture-1871-precinct-walk&yueluVisit=precinct-r1&yueluLecture1871=massing-r1&yueluLectureFinish=reference-r1&yueluLectureTimber=close-grain-r1&yueluCourt=reference-r1&yueluCourtStone=dressed-stone-r1&yueluGateClose=drum-stones-r1&yueluSideStudies=paired-rooms-r1&yueluSecondGate=three-stone-frames-r1&yueluWenchang=rear-court-r1&yueluWenquan=stone-spring-r1&yueluMoonPlatform=flagged-gallery-r1&yueluWenchangFabric=gallery-sills-r1&yueluQingLectureInterior=inscribed-hall-r1","1871-06":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=aiwan-qing-forest-walk&aiwanQing=stonework-r1&aiwanQingWalk=forest-r1&aiwanQingBrook=rock-run-r1&aiwanQingRavine=gravel-edge-r1","1871-07":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=liuyang-inner-street-walk&qingEastFrontage=study-r1&liuyangStreet=paving-r1&qingFrontages=fronts-r1&liuyangGateClose=portal-r1&liuyangYuyuan=pond-gallery-r1&liuyangZhaoLane=stone-passage-r1&liuyangGateOut=approach-r1&liuyangOuterVerge=earth-banks-r1&liuyangGateFabric=stone-vault-r1&liuyangYuyuanCourt=pool-court-r1","1871-08":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=xiangchun-inner-street-1871&northCrossing=sketch-r1&northPrecinct=masonry-r1&northShrine=shrine-approach-r1&northOuterPlots=field-verge-r1&northStreetCourt=oil-lane-r1&northInnerStreet=stone-arch-r1&northGateFinish=vault-and-eaves-r1&northFlagstone=stepped-edges-r1&northFrontages=shop-joinery-r1","1871-09":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=qing-east-bank-river-street&qingEastBankWalk=river-street-r1&qingEastBankDetail=timber-stone-r1&liushuiCrossing=stone-crossing-r1&qingEastBankSaltSlope=bank-footway-r1&qingEastBankLanding=daximen-apron-r1&qingEastBankShopLane=doorstone-path-r1","1871-10":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=changsha-county-precinct-walk&chaozongPaving=granite-r1&chaozongFrontage=timber-r1&chaozongLaneClose=stone-threshold-r1&qingFrontages=fronts-r1&qingRoofscape=profiles-r1&qingCourtyardFabric=courts-r1&chaozongShopEaves=shop-eaves-r1&chaozongYongqing=county-lane-r1&chaozongShouxing=three-hall-court-r1&chaozongCounty=county-precinct-r1&qingGround=earth-r1&chaozongCountyFabric=entry-courses-r1&countyGallery=step-and-stone-r1&countyWestGallery=timber-and-stone-r1&chaozongEaveBays=workbench-shelf-r1","1871-11":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=qing-pozi-huogong-walk&pozi1871=fire-temple-r1&poziStage=covered-stage-r1&poziEdge=stone-lane-r1","1871-12":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=qing-kaifu-outer-walk&kaifu1871=oil-street-lake-r1&kaifuTeaPorch=rest-r1&kaifuShoreVerge=dry-bank-r1","1871-13":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=qing-shuilu-ferry-walk&shuilu1871=paired-ferry-r1&shuiluIsleVerge=dry-shore-r1&shuiluSteps=both-r1","1871-14":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=xiangchun-pengjia-channel-turn&northWellLane=wall-foot-well-r1&northCrossing=sketch-r1&northPrecinct=masonry-r1&northShrine=shrine-approach-r1&northOuterPlots=field-verge-r1&northStreetCourt=oil-lane-r1","1871-15":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=qing-baisha-spring-walk&baisha1871=paired-springs-r1&baishaFieldEdge=earth-banks-r1"},"hbs":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=hunan-broadcasting-forecourt&hbs=campus-r1&hbsImages=shared-r1&hbsArcade=stone-glass-r1&hbsArcadeStone=granite-collars-r1&islePlants=orthophoto-belts-r1&hbsForecourtEdge=layered-beds-r1&expoSouth=mango-forecourt-r1&hbsExpoEntrance=permanent-portal-r1&expoEastTerrace=terrace-links-r1&expoForecourt=stone-panel-walk-r1&jinyinggeAnkang=west-sidewalk-r1&hbsAnkangLamps=six-tier-globes-r1&hbsAnkangJunction=signals-and-sign-r1&hbsHuizhanShops=stone-shopfront-r1&hbsStudioWest=media-apron-r1&semanticCover=forest-floor-r1","orange":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=2026&focus=orange-isle-wentian-tip-walk&orangeWentian=tip-terrace-r1&islePlants=orthophoto-belts-r1&wentianApproach=park-verges-r1&wentianPlants=layered-beds-r1&semanticCover=forest-floor-r1&orangeSculpture=granite-portrait-r1&orangeSculptureGarden=layered-forecourt-r1&orangeSculptureUnderstory=woodland-layers-r1&orangeStone=dressed-and-split-r1","wuyi":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1975&focus=wuyi-west-walk&wuyiWest=walk-r1&wuyiGrade=west-r1&wuyiContext=street-r1&wuyiFrontages=shallow-r1&wuyiPaving=worn-edges-r1&wuyiGround=courses-r1&wuyiWall=plaster-brick-r1&wuyiWallMix=0.68&wuyiCorner=return-r1&wuyiContact=shade-r1&wuyiEdge=connection-r1&wuyiHeadband=line-r1&wuyiSouthFinish=ground-r1&wuyiStreetTrees=sparse-r1&wuyiTerminalFrontage=coat-r1&wuyiGroundTone=reviewed-r1&wuyiSoil=dry-verge-r1&naturalWuyiBark=source-r1&wuyiSections=h08-r1&frontages1975=street-r1&eastBankHouses=grey-r1&wuyiThresholds=deep-r1&wuyiCycles=period-bicycles-r1&wuyiNorthShoulder=stone-courses-r1&wuyiVisibleFronts=deep-window-bays-r1&wuyiStreetEntries=covered-recesses-r1&wuyiUtilityPosts=conical-roadside-r1&wuyiSouthKerb=joined-edge-r1&wuyiFriendshipWalk=lane-court-r1&wuyiSquareIsland=raised-terraces-r1","yuelu":"?tour=three-era-city-r1&demo=route&walkthrough=connected-r1&era=1871&focus=yuelu-lecture-1871-precinct-walk&yueluVisit=precinct-r1&yueluLecture1871=massing-r1&yueluLectureFinish=reference-r1&yueluLectureTimber=close-grain-r1&yueluCourt=reference-r1&yueluCourtStone=dressed-stone-r1&yueluGateClose=drum-stones-r1&yueluSideStudies=paired-rooms-r1&yueluSecondGate=three-stone-frames-r1&yueluWenchang=rear-court-r1&yueluWenquan=stone-spring-r1&yueluMoonPlatform=flagged-gallery-r1&yueluWenchangFabric=gallery-sills-r1&yueluQingLectureInterior=inscribed-hall-r1"};
const route=new URLSearchParams(location.search).get('route');
const home=new URL('../../../../',location.href);
if(!Object.hasOwn(routes,route))location.replace(home);
else{
 const first=location.href;
 const menu=document.createElement('nav');
 menu.id='visitor';
 menu.innerHTML='<a href="../../../../">‹ 全部景点</a><b></b><button>回起点</button><button>复制链接</button>';
 menu.querySelector('b').textContent={...{"2026-01":"2026 杜甫江阁","2026-02":"2026 天心阁与城角","2026-03":"2026 开福寺北院","2026-04":"2026 岳麓书院","2026-05":"2026 爱晚亭","2026-06":"2026 五一广场国金双塔","2026-07":"2026 平和堂五一店","2026-08":"2026 长沙站","2026-09":"2026 梅溪湖文化艺术中心","2026-10":"2026 橘子洲 · 青年艺术雕塑","2026-11":"2026 太平街贾谊故居","2026-12":"2026 第一师范城南校区","2026-13":"2026 广电中心 · 金鹰大厦","2026-14":"2026 烈士公园与烈士塔","2026-15":"2026 华远国际中心岸线","1975-01":"1975 五一路西段","1975-02":"1975 湘江一桥与橘子洲","1975-03":"1975 溁湾镇与望月湖","1975-04":"1975 烈士塔与烈士公园","1975-05":"1975 湖大科学馆至大礼堂","1975-06":"1975 第一师范城南校区","1975-07":"1975 小吴门长沙老站","1975-08":"1975 天心公园存墙与茶楼","1975-09":"1975 爱晚亭","1975-10":"1975 湖南省博物馆旧馆区","1975-11":"1975 中山路与钟楼","1975-12":"1975 湖南宾馆","1975-13":"1975 湖南省展览馆","1975-14":"1975 长沙铁道学院创业楼","1975-15":"1975 中南矿冶学院民主楼与和平楼","1871-01":"1871 城南书院","1871-02":"1871 潮宗街与西墙","1871-03":"1871 湖南贡院","1871-04":"1871 天心阁旧阁与东南城墙","1871-05":"1871 岳麓书院讲堂","1871-06":"1871 岳麓山与爱晚亭","1871-07":"1871 浏阳门与城东街巷","1871-08":"1871 湘春门外与北正街","1871-09":"1871 湘江东岸沿河街","1871-10":"1871 长沙县署","1871-11":"1871 坡子街西墙南段","1871-12":"1871 开福寺旧址","1871-13":"1871 橘子洲旧洲景","1871-14":"1871 城北便河与新开河","1871-15":"1871 黄道门外白沙与南沙井"},hbs:'2026 广电中心',orange:'2026 橘子洲',wuyi:'1975 五一路',yuelu:'1871 岳麓书院'}[route];
 menu.querySelector('a').href=home.href+'#'+new URLSearchParams(routes[route]).get('era');
 const [reset,share]=menu.querySelectorAll('button');
 if(route==='2026-15'&&new URL(first).searchParams.get('sky')==='dusk')routes[route]+='&sky=dusk';
 if(route==='1975-02'){
   const dest=new URL(first),grove=dest.searchParams.get('bridgePath')==='grove';
   if(grove){
     const q=new URLSearchParams(routes[route]);
     q.set('focus','orange-isle-1975-grove-walk');
     q.delete('bridgeMainSpanWalk');
     routes[route]='?'+q;
     dest.searchParams.delete('bridgePath');
     menu.querySelector('b').textContent='1975 南支桥至公廨';
   }else dest.searchParams.set('bridgePath','grove');
   const link=document.createElement('a');
   link.href=dest.href;link.textContent=grove?'走西汊主跨':'走南支桥至公廨';
   menu.insertBefore(link,reset);
 }
 if(route==='2026-04'){
   const paths=[
     ['','书院主线','yuelu-modern-gate-through-walk'],
     ['yinma','饮马池北岸与西岸','yuelu-modern-gate-through-walk'],
     ['dacheng','文庙大成殿','yuelu-dacheng-court-walk'],
     ['library','二门至御书楼','yuelu-library-court-walk'],
     ['ponds','御书楼双池','yuelu-library-ponds-walk'],
     ['banxue','半学斋','yuelu-lecture-side-walk']
   ];
   const dest=new URL(first),current=paths.find(([key])=>key===dest.searchParams.get('academy'))||paths[0];
   const q=new URLSearchParams(routes[route]);
   q.set('focus',current[2]);
   if(current[0]==='yinma')q.set('academy','yinma');
   routes[route]='?'+q;
   const picker=document.createElement('select');
   picker.setAttribute('aria-label','切换书院路线');
   picker.style.cssText='color:#ffe0a6;background:#193838;border:1px solid #748878;border-radius:6px;padding:6px;font:inherit;cursor:pointer';
   for(const [key,label] of paths)picker.add(new Option(label,key,false,key===current[0]));
   picker.onchange=()=>{
     if(picker.value)dest.searchParams.set('academy',picker.value);
     else dest.searchParams.delete('academy');
     location.assign(dest.href);
   };
   menu.insertBefore(picker,reset);
   menu.style.flexWrap='wrap';menu.style.maxWidth='calc(100vw - 42px)';
 }
 if(route==='2026-13'){
   const stops=[
     ['main','金鹰大厦','hunan-broadcasting-forecourt'],
     ['expo','会展中心','hbs-area-expo-south-plaza'],
     ['tower','金鹰阁','hbs-area-jinyingge'],
     ['shops','安康路','hbs-area-jinyingge-ankang']
   ];
   const active=stops.find(([key])=>key===new URL(first).searchParams.get('hbsView'))||stops[0];
   const q=new URLSearchParams(routes[route]);
   q.set('focus',active[2]);
   if(active[0]==='expo')q.set('expoAt','entry');
   if(active[0]==='shops')q.set('ankangAt','shops');
   routes[route]='?'+q;
   menu.querySelector('b').textContent='2026 · '+active[1];
   for(const stop of stops){
     if(stop===active)continue;
     const target=new URL(first),link=document.createElement('a');
     if(stop===stops[0])target.searchParams.delete('hbsView');
     else target.searchParams.set('hbsView',stop[0]);
     link.href=target.href;link.textContent=stop[1];
     menu.insertBefore(link,reset);
   }
   menu.style.flexWrap='wrap';menu.style.maxWidth='calc(100vw - 42px)';
 }
 if(route==='2026-12'){
   const target=new URL(first),west=target.searchParams.get('schoolPath')==='west';
   if(west){
     routes[route]+='&schoolPath=west';
     target.searchParams.delete('schoolPath');
     menu.querySelector('b').textContent='第一师范 · 书院路';
   }else target.searchParams.set('schoolPath','west');
   const branch=document.createElement('a');
   branch.href=target.href;branch.textContent=west?'进校园':'走书院路';
   menu.insertBefore(branch,reset);
   menu.style.flexWrap='wrap';menu.style.maxWidth='calc(100vw - 42px)';
 }
 if(route==='2026-06'){
   const target=new URL(first),east=target.searchParams.get('ifsRoute')==='east';
   const full=target.searchParams.get('ifsRoute')==='full';
   const all=new URL(first);all.searchParams.set('ifsRoute','full');
   routes[route]+='&ifsEastFrontage=caie-r1';
   if(full)routes[route]=routes[route].replace('ifsStreetRoute=west','ifsStreetRoute=full');
   if(east){
     const q=new URLSearchParams(routes[route]);
     q.set('ifsEastFrontage','caie-r1');q.set('focus','ifs-east-street-walk');
     routes[route]='?'+q;
     target.searchParams.delete('ifsRoute');
   }else target.searchParams.set('ifsRoute','east');
   const branch=document.createElement('a');
   branch.href=target.href;
   if(!full){
     const both=document.createElement('a');both.href=all.href;both.textContent='走全程';menu.insertBefore(both,reset);
   }
   branch.textContent=east?'走黄兴中路':'走蔡锷中路';
   menu.querySelector('b').textContent=full?'国金中心 · 全程':east?'国金中心 · 东段':'国金中心 · 西段';
   menu.insertBefore(branch,reset);
   menu.style.flexWrap='wrap';
   menu.style.maxWidth='calc(100vw - 42px)';
 }
 if(route==='2026-08'){
   const target=new URL(first),south=target.searchParams.get('stationRoute')==='plaza';
   const lane=south&&target.searchParams.get('stationLane')==='west';
   target.searchParams.delete('stationLane');
   if(south){
     routes[route]+='&stationRoute=plaza';
     if(lane)routes[route]+='&stationLane=west';
     target.searchParams.delete('stationRoute');
   }else target.searchParams.set('stationRoute','plaza');
   const branch=document.createElement('a');
   branch.href=target.href;
   branch.textContent=south?'走进广厅':'走南连廊';
   branch.title=south?'切换到钟楼和芙蓉纹广厅路线':'切换到西广场、南连廊和展示窗路线';
   const side=document.createElement('a'),dest=new URL(first);
   dest.searchParams.set('stationRoute','plaza');
   if(lane)dest.searchParams.delete('stationLane');
   else dest.searchParams.set('stationLane','west');
   side.href=dest.href;
   side.textContent=lane?'走南连廊':'走西侧内巷';
   menu.insertBefore(side,reset);
   menu.querySelector('b').textContent=lane?'长沙站 · 内巷推演':south?'长沙站 · 南廊':'长沙站 · 广厅';
   menu.insertBefore(branch,reset);
   menu.style.flexWrap='wrap';
   menu.style.maxWidth='calc(100vw - 42px)';
 }
 reset.onclick=()=>location.replace(first);
 share.onclick=async()=>{try{await navigator.clipboard.writeText(first);share.textContent='已复制'}catch{prompt('复制路线链接',first)}};
 const hint=document.createElement('div');hint.id='hint';hint.textContent='W A S D 行走　·　拖动转向　·　下方播放导览';
 const controls=document.querySelector('#journey-controls');
 document.body.append(menu,controls,hint);
 document.body.dataset.compactWalk='true';
 const pad=document.createElement('div');pad.id='pad';
 for(const [key,name] of [['w','↑'],['a','←'],['s','↓'],['d','→']]){
  const b=document.createElement('button');b.textContent=name;
  const send=type=>document.querySelector('#world').dispatchEvent(new KeyboardEvent(type,{code:'Key'+key.toUpperCase(),key,bubbles:true}));
  b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);send('keydown')};
  b.onlostpointercapture=()=>send('keyup');pad.append(b);
 }
 document.body.append(pad);
 history.replaceState(null,'',routes[route]);
 try{
   if(!navigator.gpu)throw Error('请使用支持 WebGPU 的浏览器，并开启硬件加速。');
   await import('./walk.js?v=77ea97aab1e0ee32');
   await window.demoReady;document.querySelector('#world').focus();
 }catch(e){document.querySelector('#load-message').textContent=e.message;console.error(e)}
 finally{history.replaceState(null,'',first)}
}
