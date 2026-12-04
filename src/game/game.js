import {drawEarlyNorthWall,drawEarlyPillar,earlyRoomPropsReady} from '../rendering/early-room-props.js';
import {drawSkeletonWarnings} from '../rendering/skeleton-art.js';
import {drawIaidoEffect,resetIaido} from '../rendering/iaido-art.js';
import {drawRemnantHuntGround,drawRemnantSealDoor,drawRemnantProgress,remnantObjective} from '../rendering/remnant-hunt.js';
import {remnantAltar,activateRemnantAltar,remnantFragments} from '../world/remnant-hunt.js';
import {lateActObjective} from '../ui/late-act-objective.js';
import {collapseShake,drawMordoCollapse,drawCollapseEnvironment} from '../rendering/mordo-collapse.js';
import {createBuildView,buildWindowMarkup,mountBuildWindow} from '../ui/build-window.js';
import {createRoomStage} from '../rendering/room-stage.js';
import {drawRoomDoorGlow,drawReadableDoors} from '../rendering/room-exterior.js';
import {roomPlate,roomPlateTexture} from '../rendering/room-plates.js';
import {prepareUtilityDraft,revealUtilityDraft,claimUtilityDraft} from '../progression/utility-draft.js';
import {utilityRouletteMarkup,createUtilityRoulette} from '../ui/utility-roulette.js';
import {captureUtilityVisuals,utilityTransitionEffects,utilityCastEffect,limitUtilityEffects,drawExpandedUtilityStates,drawUtilityEffect} from '../rendering/utility-effects.js';
import {createTrialSceneState} from '../ui/trial-scene-state.js';
import {drawExpeditionForkSign,drawMiddleSanctuary,expeditionForkMark} from '../rendering/expedition-fork.js';
import {revealOpeningReliquary} from '../world/opening-act.js';
import {drawPrecisionAim} from '../rendering/precision-aim.js';
import {drawTrialSeal} from '../rendering/trial-seal.js';
import {applyDefenseStancePose,drawDefenseStance} from '../rendering/defense-stance.js';
import {drawBlessingDoor,drawTrialKeeper} from '../rendering/trial-keeper.js';
import {trialRewardMarkup} from '../ui/trial-reward.js';
import {activateCrossbowGallery,crossbowLeverPoint,crossbowCofferPoint} from '../world/crossbow-gallery.js';
import {drawCrossbowGallery,drawCrossbowGalleryEntrance} from '../rendering/crossbow-gallery.js';
import {activatePoisonNest,poisonSealPoint,poisonCofferPoint} from '../world/poison-nest.js';
import {drawPoisonNestRoom,drawPoisonNestEntrance} from '../rendering/poison-nest-room.js';
import {createEnemyChatter} from '../rendering/enemy-chatter.js';
import {STORY_COPY,returnStoryCopy} from '../ui/story-copy.js';
import {drawSealEngine,drawSealEngineWarning} from '../rendering/seal-engine.js';
import {floorLoadMatches} from '../ui/floor-loading-state.js';
import {clearKingResurrection,tickKingResurrection,drawKingResurrection} from '../rendering/king-resurrection.js';
import {startBossClear,resetBossClear,advanceBossClear,drawBossClear,bossClearState,bossClearShake,BOSS_CLEAR_DURATION,skipBossClear,takeBossClearCues} from '../rendering/boss-clear.js';
import {resetCombatImpacts,advanceCombatImpacts,combatImpactFilter,combatImpactShake,drawCombatImpacts} from '../rendering/combat-impact.js';
import {createBossRewardReveal} from '../ui/boss-reward-reveal.js';
import {resetRollTrail,advanceRollTrail,drawRollTrail} from '../rendering/roll-trail.js';
import {advanceHeroLanding,resetHeroLanding} from '../rendering/hero-landing.js';
import {heroCastPose} from '../rendering/hero-cast-state.js';
import {resetDamageNumbers,advanceDamageNumbers,damageNumberLabels,combatLabelsWithDamage} from '../rendering/damage-numbers.js';
import {drawHighFloorGround} from '../rendering/high-floor-vfx.js';
import {drawEnemyMeleeGround,applyEnemyMeleePose,drawMeleeThreatContours} from '../rendering/enemy-melee-art.js';
import {drawMonsterStatusEffects} from '../rendering/monster-status-effects.js';
import {createEscapeState,ESCAPE_CUES} from '../ui/escape-state.js';
import {prepareEscapeArt,escapeMarkup,escapeResultArtMarkup,createEscapeRenderer} from '../ui/escape-scene.js';
import {createEntranceState,ENTRANCE_CUES} from '../ui/entrance-state.js';
import {createJourneyState,DESCENT_DARK_AT,DESCENT_REVEAL_AT,DESCENT_SECONDS} from '../ui/journey-state.js';
import {clearEncounterTransitions,encounterMoment,drawEncounterGround,drawReturnKey} from '../rendering/encounter-transitions.js';
import {entranceMarkup} from '../ui/entrance-scene.js';
import {prepareNightEntrance,createNightEntranceRenderer} from '../ui/entrance-night.js';
import {STORY_SECONDS,storySeen,rememberStory,prepareStoryArt,storyMarkup,createStoryRenderer} from '../ui/opening-story.js';
import {floorAssetOptions} from '../rendering/asset-packs.js';
import {waitForAssets} from '../rendering/asset-wait.js';
import {wardenShake,drawWardenAwakening} from '../rendering/warden-awakening.js';
import {wardenArriving} from '../combat/warden-arrival.js';
import {floorAssetsLoaded,prepareFloorAssets} from '../rendering/floor-assets.js';
import {createBossDialogue} from '../rendering/boss-dialogue.js';
import {createTitleScene,titleSceneMarkup} from '../ui/title-scene.js';

import {rollAction,rollAvailable,rollInputAvailable,rollCharges,slashRank} from '../combat/roll.js';
import {relicIconMarkup} from '../rendering/relic-icons.js';
import {relicSelectionMarkup,ownedRelicMarkup,createRelicBanner} from '../ui/relic-ui.js';
import {drawChaserSweep} from '../rendering/chaser-sweep.js';
import {drawEnemyBeam,drawEnemyGroundTransitions} from '../rendering/enemy-attack-vfx.js';
import {chargeLaneEnd} from '../combat/enemy-sightline.js';
import {drawHazardContours} from '../rendering/threat-contours.js';
import {drawBossThreatContours,drawBossStateAccents} from '../rendering/boss-threat-contours.js';
import {drawUpperThreatContours} from '../rendering/upper-visuals.js';
import {drawRoyalHallDetails,drawInfernalHallDetails} from '../rendering/upper-hall-art.js';
import {drawInfestedHallDetails} from '../rendering/infested-hall-art.js';
import {drawPrismHallDetails} from '../rendering/prism-hall-art.js';
import {drawArchiveDetails} from '../rendering/archive-art.js';
import {drawGuardHallDetails} from '../rendering/guard-hall-art.js';
import {environmentArtLoaded} from '../rendering/environment-art.js';
import {drawEnvironmentFloorLife,drawEnvironmentTorches} from '../rendering/environment-ambience.js';
import {skillIconMarkup} from '../rendering/skill-icons.js';
import {utilityKeeperAvailable,syncUnlocks} from '../progression/skill-overhaul.js';
import {drawRollHero} from '../rendering/companion-roll-art.js';
import {drawOverhaulEffects} from '../rendering/skill-overhaul-effects.js';
import {resetOrdinaryPresentation,clearOrdinaryActors,tickOrdinaryPresentation,notifyOrdinaryHits,applyOrdinaryPresentation,tickHeroPresentation,applyHeroPresentation} from '../rendering/ordinary-presentation-state.js';
import {resetRemainingBossPresentation,clearRemainingBossActors,enterRemainingBossPresentation,startRemainingBosses,tickRemainingBossPresentation,notifyRemainingBossHits} from '../rendering/remaining-boss-presentation.js';
import {resetPrismPresentation,clearPrismActors,enterPrismPresentation,tickPrismPresentation,notifyPrismHits} from '../rendering/prism-presentation-state.js';
import {resetWardenPresentation,clearWardenActors,enterWardenPresentation,tickWardenPresentation,notifyWardenHits} from '../rendering/warden-presentation-state.js';
import {clearDemonPresentation,tickDemonPresentation,notifyDemonHits} from '../rendering/demon-presentation-state.js';
import {clearVelkarPresentation,startVelkarArrival,tickVelkarPresentation,notifyVelkarHits} from '../rendering/velkar-presentation-state.js';
import {clearMordoPresentation,startMordoArrival,tickMordoPresentation,notifyMordoHits} from '../rendering/mordo-presentation-state.js';
import {drawPlayerBlast,limitPlayerBlasts} from '../rendering/skill-burst-art.js';
import {drawPlayerSkillStates,drawSynergyEffect,limitSynergyEffects} from '../rendering/combat-vfx.js';
import {draftMarkup,mountDraft} from '../ui/skill-draft.js';
import {buildPlaystyleTip} from '../ui/build-playstyle.js';
import {drawSpectralBlade} from '../rendering/spectral-blade.js';
import {bestiaryMarkup,mountBestiary} from '../ui/bestiary.js';
import {doorArrival,doorFramePoint} from '../world/doors.js';
import {roomGeometry} from '../world/room-geometry.js';
import {renderHUDMinimap,updateMobileActions} from '../ui/mobile-hud.js';
import {gruntHealthOffset,bruteHealthOffset,heroStunOffset} from '../rendering/character-sizes.js';
import {drawInfernalAmbience} from '../rendering/infernal-ambience.js';
import {renderJournalPortraits} from '../rendering/journal-portraits.js';
import {drawStoneWalls,outerWalls} from '../rendering/stone-walls.js';
import {RankingClient,rankingError} from '../ranking/ranking-client.js';
import {createRankingUI} from '../ranking/ranking-ui.js';
import {finishRanking,rankingMarkup,rankingSubmissionStatus} from '../ranking/ranking.js';
import {returnStairsLocked,returnDoorsLocked,returnSealText,drawReturnSeal} from '../world/return-seals.js';
import {finalEscapeDuration,startFinalEscape,finalEscapeRequired,FINAL_ESCAPE_DURATION} from '../world/final-escape.js';
import {drawFinalEscape} from '../rendering/final-escape.js';
import {objectPoint,royalReliquaryPoint,royalReliquaryRoom,utilityKeeperPoint} from '../world/object-positions.js';
import {drawBurst,drawSoftField} from '../rendering/ground-visuals.js';
import {readableEffects,drawCombatLabels,combatEffectVisible} from '../combat/combat-readability.js';
import {emitInteraction,drawInteractionEffects,clearInteractionEffects} from '../rendering/interaction-visuals.js';
import {drawXpDrops,drawXpPickup} from '../rendering/xp-shards.js';
import {wardenHealthOffset} from '../rendering/warden-sprite.js';
import {bossPose} from '../rendering/boss-poses.js';
import {enemyHitEffects,mergeEnemyFeedback,advanceFeedback,drawEnemyFeedback,drawBossHealthLoss} from '../rendering/enemy-feedback.js';
import {drawUltimateGround} from '../rendering/ultimate-visuals.js';
import {drawElementHit,limitElementHits} from '../rendering/element-hit-visuals.js';
import {drawDoorFrame,drawPixelActor,observeHeroRoll,notifyHeroShot,clearHeroShots,drawWorldDetails,drawObjectDetails,drawProjectile,drawImpact,drawSpellDetails} from '../rendering/pixel-world.js';
import {bindCombatAction} from '../ui/touch-actions.js';
import {relicPreviewMarkup} from '../ui/relic-preview.js';

import {prismStatus} from '../combat/combat-status.js';

import {drawHitFeedback} from '../rendering/hit-feedback.js';
import {drawBlinkTrail} from '../rendering/blink-visuals.js';
import {drawSupportEffects} from '../rendering/support-sprites.js';
import {drawPursuerWarning} from '../rendering/pursuer-sprite.js';
import {drawRoamingEliteBadge} from '../rendering/special-encounter-visuals.js';
import {drawCriticalSkillStates} from '../rendering/critical-skill-states.js';
import {criticalFeedback,limitCriticalFeedback,drawCriticalBurst} from '../rendering/critical-feedback.js';
import {drawArrowImpact,limitArrowImpacts,drawPrecisionBurst,drawSlashContact} from '../rendering/arrow-impact-visuals.js';
import {deathSummaryMarkup,resultOverviewMarkup,resultBuildMarkup,resultFatalHitMarkup,resultRetryMarkup} from '../ui/ui.js';
import {essenceInfo} from '../progression/essences.js';
import {mobilePortrait} from '../ui/mobile-ui.js';
import {createPractice,practiceBosses,practiceCleared,practicePresetMarkup,remnantPracticePhaseMarkup} from './boss-practice.js';
import {drawThunder} from '../combat/lightning.js';
import {applyLevelReward} from '../progression/progression.js';
import {drawFloorMood,drawRoomStory,floorName} from '../rendering/atmosphere.js';
import {createSoundSystem} from '../ui/sound.js';
import {createCombatAudio} from '../ui/combat-audio.js';
import {drawUpper,drawUpperGround,drawUpperLinks,upperTypes} from '../combat/upper-floors.js';
import {drawLateBossPhase} from '../rendering/boss-phase-hud.js';
import {drawCommander,drawCommanderGround} from '../rendering/commander-visuals.js';
import {enemyName} from '../world/expedition.js';
import {demonPartName} from '../combat/demon.js';
import {demonHealthOffset} from '../rendering/demon-sprite.js';
import {drawDemon,drawDemonGround} from '../rendering/demon-visuals.js';
import {PRISM_SUMMON} from '../combat/combat-tuning.js';
import {drawUltimateStructures,drawPassives} from '../progression/passives.js';
import {fountainPoint,useFountain} from '../world/fountain.js';
import {createHUD} from '../ui/hud.js';
import {iconSVG} from '../rendering/pixel-icons.js';
import {incantationInfo,prepareIncantations,shrineLocked,enterShrine} from '../world/shrine.js';
import {drawReturnEnemy} from '../combat/return-enemies.js';
import {drawInfernal,drawInfernalGround,infernalTypes} from '../combat/infernal-enemies.js';
import {bossHealth} from '../combat/poison.js';
import {drawOpenings} from '../combat/tactics.js';
import {mainSkills,chooseMain,mainChoices,rerollMain,skillGrade} from '../progression/skill-tree.js';
import {drawEssences} from '../progression/essences.js';
import {relicInfo,claimRelic,relicStat,relicSummary,ownedRelics} from '../progression/relics.js';
import {evolutions,pendingEvolution,chooseEvolution,evolutionSummary} from '../progression/evolutions.js';
import {eventOptions,canChooseEvent,chooseEvent} from '../world/adventures.js';
import {returnRoutes,returnRouteSummary,remnantGuidePath} from '../world/routes.js';
import {drawElements} from '../combat/elements.js';
import {drawElites} from '../combat/elites.js';
import {drawHazards,drawPoisonEnemy} from '../combat/poison.js';
import {stepRun,enterRoom,ensureMetrics} from './simulation.js';
import {RunStore,RELEASE} from '../persistence/storage.js';
import {createInput} from '../ui/input.js';
import {SessionLease} from '../persistence/session.js';
import {helpMarkup,historyMarkup,journalMarkup,escapeHtml,diagnostic,downloadJSON} from '../ui/ui.js';
import {CHARGE_DURATION,chargeProfile} from '../combat/balance.js';
import {shieldCooldown} from '../combat/survival.js';
import {heartContainer,healthDisplay} from '../combat/health.js';
import {drawPrism} from '../combat/prism.js';
import {drawPattern} from '../combat/patterns.js';
import {drawRanged} from '../combat/ranged.js';
import {usePotion,ultimateUnlocked,castUltimate,castBlink} from '../combat/abilities.js';
import {drawEnemyDetails,drawBruteGround,bruteLift} from '../combat/brute.js';
import {moveBody,drawObstacles,drawMinimap} from '../world/terrain.js';
import {openChest,prepareChest,prepareTrialLoot,previewTrialLoot,claimTrialLoot,lootLabel} from '../progression/loot.js';
import {xpRequired,skills,combinations,skillChoices,applySkill,rerollSkills,levelChoices,consumeLevelChoice} from '../progression/progression.js';
import {newRun,currentRoom,neighbor,travel,useShrine,canEscape,timeString,roomLocked} from './engine.js';
import {runRandom} from './random.js';
import {utilityImpactFeedback,utilityImpactCues} from '../rendering/utility-impact-feedback.js';
import {utilitySkills,castUtility,utilityUseState} from '../combat/utility.js';
import {utilityGuide} from '../ui/utility-guide.js';
import {preparePresentationAssets} from '../rendering/presentation-assets.js';
import {beginHeroCast,tickHeroCast,clearHeroCast} from '../rendering/hero-cast-state.js';

const returnArrows=['↑','→','↓','←'];
const returnDoorNames=['위쪽 문','오른쪽 문','아래쪽 문','왼쪽 문'];
function returnPathDirection(path){
 if(path.length<2)return -1;
 return returnArrows.findIndex((_,direction)=>neighbor(s,direction)===path[1]);
}
function openingObjective(r){
 if(s.key||s.practice||s.status!=='playing')return '';
 if(s.openingActVersion===1&&s.floor===2&&s.room===1&&r.enemies.length)return '기록 보관소 · 석주 뒤로 광선을 피하세요';
 if(s.openingActVersion===1&&r.openingReliquary&&!r.relicClaimed)return r.enemies.length?'선봉대 유물함 · 수비대를 처치하세요':'선봉대 유물함 · 유물 하나를 선택하세요';
 if(s.floor!==0)return '';
 if(s.room===0&&s.tutorialComplete===false){
  return (touchControls.matches?'왼쪽에서 밀어 이동':'WASD 또는 방향키로 이동')+' · 표시된 문으로';
 }
 if(!r.tutorial)return '';
 if(r.enemies.length){
  return '생존 적 '+r.enemies.length+' · 자동 사격 · '+(touchControls.matches?'구르기 버튼':'Space')+'으로 회피';
 }
 if(!s.player.mainSkill&&r.xpDrops?.length)return '빛나는 경험치에 다가가 첫 주력 사격을 해금하세요';
 if(!s.player.mainSkill&&s.pendingLevels>0)return '레벨 상승 · 첫 주력 사격을 선택하세요';
 return '';
}
function finalRewardsObjective(r){
 if(!s.key||s.practice||s.status!=='playing'||s.campaign!=='expanded'||s.floor!==s.floors.length-1||r.type!=='boss'||!r.used)return '';
 const xp=r.xpDrops?.reduce((total,drop)=>total+drop.value,0)||0;
 const relic=r.relicOffers?.length&&!r.relicClaimed;
 const rewards=[relic&&'왕의 유물함',xp>0&&'남은 경험치 '+xp+' XP'].filter(Boolean);
 return rewards.length?'귀환 전 회수 · '+rewards.join(' · '):'';
}
function drawNavigationHint(message,x,y){
 ctx.save();
 ctx.font='bold 13px Galmuri, monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 const width=Math.ceil(ctx.measureText(message).width)+16,left=Math.round(x-width/2);
 ctx.fillStyle='#191914dd';ctx.fillRect(left,y-10,width,20);
 ctx.strokeStyle='#a78c56';ctx.lineWidth=1;ctx.strokeRect(left+.5,y-9.5,width-1,19);
 ctx.fillStyle='#ffe4a0';ctx.fillText(message,x,y);
 ctx.restore();
}
function drawNavigation(r){
 const rooms=s.floors[s.floor],path=s.key?returnRoutes(s)[s.routePreference||'short']:remnantGuidePath(s);
 const objective=openingObjective(r),entry=objective&&s.floor===0&&s.room===0;
 const direction=returnPathDirection(entry?[s.room,1]:path);
 if(direction>=0&&!roomLocked(s,r)){
  const {x,y}=doorArrival(r,direction);
  drawNavigationHint(returnArrows[direction],x,y);
 }
 if(objective)drawNavigationHint(objective,480,entry?113:84);
 const rewards=finalRewardsObjective(r);
 if(rewards)drawNavigationHint(rewards,480,155);
 renderHUDMinimap(drawMinimap,ctx,rooms,r,path,mapped=>returnArrows.map((_,d)=>neighbor(s,d,rooms.indexOf(mapped))>=0));
}

const $=id=>document.getElementById(id),canvas=$('game'),roomStage=createRoomStage(canvas);
let ctx=roomStage.worldContext;
let storage;try{storage=localStorage;}catch{storage={getItem(){throw Error();},setItem(){throw Error();}};}
const store=new RunStore(storage),rankClient=new RankingClient(storage);
const rankUI=createRankingUI({client:rankClient,panel,stop});
const sound=createSoundSystem(storage);const combatAudio=createCombatAudio(sound);
document.documentElement.classList.toggle('calm-effects',sound.settings.reducedEffects);
document.addEventListener('pointerdown',()=>sound.unlock(),{once:true});document.addEventListener('keydown',()=>sound.unlock(),{once:true});
const updateHUD=createHUD();
let launching=false;
let renderTitleScene=null;
const entrance=createEntranceState();
const escapeScene=createEscapeState();
let escapeAssets=null,renderEscape=null,escapeArmed=0;
document.querySelector('.edition b').textContent='베타 준비 '+RELEASE.replace(/-prebeta$/,'');
const journey=createJourneyState();const trialScene=createTrialSceneState();
let descentFrame=null,journeyArmed=0;
let renderEntrance=null,entranceAssets=null,entranceArmed=0;
let opening=null,renderStory=null,storyHeld=false,storyReplay=false,entranceRequest=0;
let bossDialogue=null,enemyChatter=null;
let practiceDraft=null,utilityRoulette=null,utilitySavePending=false;
let buildView=createBuildView(),buildWindow=null;
let rollBuffer=null;
let s=null,paused=true,mode='title',fx=[],bullets=[],last=performance.now(),accumulator=0,saveTick=0,toastTime=0,saveFailed=false,saveError='';
const room=()=>currentRoom(s),distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const bossRewardReveal=createBossRewardReveal($('overlay'),{onSkip:()=>{skipBossClear(s);syncBossRewardReveal();}});
function syncBossRewardReveal(){return bossRewardReveal.sync(s?.status==='playing'?bossClearState(s,room())?.age:undefined,mode);}
const touchControls=window.matchMedia('(pointer:coarse)');
const relicBannerNode=document.createElement('div');relicBannerNode.id='relicBanner';relicBannerNode.hidden=true;relicBannerNode.setAttribute('role','status');$('game').parentElement.append(relicBannerNode);const relicBanner=createRelicBanner(relicBannerNode);
$('relicStrip').addEventListener('pointerdown',e=>e.stopPropagation());$('relicStrip').addEventListener('click',e=>{if(e.target.closest('[data-relic-detail]')){e.stopPropagation();relicDetails();}});
function notifyRelicLoot(){const loot=room().lastLoot;if(loot?.id==='relic'&&relicInfo(loot.relic))relicBanner.show(s,room(),loot.relic);}
const input=createInput($('stick'),dispatch);
const lease=new SessionLease(storage,()=>{stop('lease-lost');panel('<h2>다른 탭에서 진행 중</h2><p>이 탭은 저장 덮어쓰기를 막기 위해 멈췄습니다.</p><button id="goTitle">입구로</button>');button('goTitle',title);});
function toast(message){$('notice').textContent=message;toastTime=2.8;}
function save(){if(!s||s.status!=='playing')return false;if(s.practice){$('saveStatus').textContent='보스 테스트 · 일반 저장 유지';return true;}lease.heartbeat();if(!lease.active){saveFailed=true;saveError='다른 탭이 진행 중이어서 이 탭은 저장할 수 없습니다.';toast(saveError);return false;}const result=store.write(s);saveFailed=!result.ok;saveError=result.error||'';$('saveStatus').textContent=result.ok?'진행 저장됨':'저장 실패';if(!result.ok)toast(result.error);return result.ok;}
function panel(html){renderTitleScene=null;bossRewardReveal.clear();$('overlay').innerHTML=`<div class="panel" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`;if(!syncBossRewardReveal())$('overlay').firstElementChild.focus();}
const modalFocusables='button:not([disabled]):not([hidden]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
$('overlay').addEventListener('keydown',event=>{
 if(event.key==='Escape'){
  const back=['buildClose','closeBestiary','settingsBack','closeInfo','rankBack','closeJournal','closeBag','leaveRoute','practiceBack','choosePractice','endPractice','titleBack','cancelNewRun'].map($).find(item=>item?.getClientRects().length);
  if(back){event.preventDefault();event.stopPropagation();back.click();return;}
 }
 if(event.key!=='Tab')return;const dialog=$('overlay').firstElementChild;if(!dialog)return;
 const items=[...dialog.querySelectorAll(modalFocusables)].filter(item=>item.getClientRects().length>0);if(!items.length){event.preventDefault();dialog.focus();return;}
 if(event.shiftKey&&(document.activeElement===items[0]||document.activeElement===dialog)){event.preventDefault();items.at(-1).focus();}
 else if(!event.shiftKey&&document.activeElement===items.at(-1)){event.preventDefault();items[0].focus();}
});
function button(id,fn){$(id)?.addEventListener('click',fn);}
function stop(nextMode){if(mode.startsWith('entrance')&&nextMode!==mode)entranceRequest++;rollBuffer=null;bossRewardReveal.clear();clearHeroCast(s?.player);sound.stopCombat();if(mode==='utility')utilityRoulette=null;if(mode.startsWith('trial-')&&nextMode!==mode)trialScene.cancel();if(mode.startsWith('escape')&&!nextMode.startsWith('escape')){escapeScene.cancel();renderEscape=null;}if(['floor-loading','journey-descent'].includes(mode)&&nextMode!==mode)floorLoading=null;if(mode.startsWith('entrance')&&!nextMode.startsWith('entrance')){entrance.suspend();renderEntrance=null;renderStory=null;}if(mode.startsWith('journey')&&!nextMode.startsWith('journey')){journey.cancel();descentFrame=null;}paused=true;mode=nextMode;input.setEnabled(false);accumulator=0;}
function finishEscape(){if(!mode.startsWith('escape'))return;escapeScene.cancel();renderEscape=null;input.reset();accumulator=0;last=performance.now();resultPanel();}
function bindEscapeSkip(){button('escapeSkip',event=>{event.preventDefault();event.stopImmediatePropagation();finishEscape();});}
async function showEscape(){
 const run=s;stop('escape-loading');escapeArmed=performance.now();last=escapeArmed;
 panel('<div class="escape-loading"><p role="status">여명이 밝아옵니다…</p><button id="escapeSkip">결과 보기</button></div>');bindEscapeSkip();
 const art=await (escapeAssets||prepareEscapeArt());
 if(s!==run||mode!=='escape-loading'||!escapeScene.queued(run))return;
 if(!art||document.hidden||mobilePortrait()||performance.now()-escapeArmed>=800){finishEscape();return;}
 if(!escapeScene.start(run)){finishEscape();return;}
 stop('escape');panel(escapeMarkup(timeString(run.elapsed)));bindEscapeSkip();escapeArmed=performance.now();last=escapeArmed;
 try{renderEscape=createEscapeRenderer($('overlay').querySelector('.escape-scene'),art,{reduced:sound.settings.reducedEffects});renderEscape(0);sound.play('gateOpen');}catch{finishEscape();}
}
document.addEventListener('keydown',event=>{if(!mode.startsWith('escape')||!['Escape',' '].includes(event.key))return;event.preventDefault();event.stopImmediatePropagation();if(!event.repeat&&performance.now()-escapeArmed>=150)finishEscape();},true);
function finishEntrance(){if(!entrance.finish(s))return;renderEntrance=null;input.reset();accumulator=0;last=performance.now();resume();}
function skipOpening(){if(mode==='entrance-story'||mode==='entrance-story-loading'){completeStory();return;}finishEntrance();}
function bindEntranceSkip(){button('entranceSkip',event=>{event.preventDefault();event.stopImmediatePropagation();skipOpening();});}
document.addEventListener('keydown',event=>{if(!mode.startsWith('entrance')||!['Escape',' '].includes(event.key))return;if(event.key===' '&&event.target instanceof Element&&event.target.closest('button'))return;event.preventDefault();event.stopImmediatePropagation();if(!event.repeat&&performance.now()-entranceArmed>=150)skipOpening();},true);
document.addEventListener('keydown',event=>{if(mode!=='journey-return'||!['Escape',' '].includes(event.key))return;event.preventDefault();event.stopImmediatePropagation();if(!event.repeat&&performance.now()-journeyArmed>=150)finishJourney(true);},true);
function showTrialScene(kind){
 stop('trial-'+kind);
 if(document.hidden||mobilePortrait()){pause('화면으로 돌아온 뒤 시련을 계속하세요.');return;}
 if(!save()){pause('시련 진행을 저장하지 못했습니다. 저장 상태를 확인한 뒤 계속하세요.');return;}
 const r=room(),entry=kind==='entry';
 const point=r.crossbowGallery?(entry?crossbowLeverPoint:crossbowCofferPoint):r.poisonNest?(entry?poisonSealPoint:poisonCofferPoint):objectPoint(r);
 const [title,hint]=r.crossbowGallery?(entry?['석궁 가동','기둥 뒤로 볼트를 피하고 회랑을 돌파하세요.']:['회랑 돌파','북쪽 보상함에서 보상 하나를 고르세요.']):
  r.poisonNest?(entry?['독 둥지 각성','둥지가 깨어납니다. 둥지와 적을 모두 정리하세요.']:['독 둥지 정화','북쪽 보상함에서 보상 하나를 고르세요.']):
  entry?['봉인된 시련','기록관이 봉인서를 펼칩니다. 시련의 용사를 처치하세요.']:['시련 돌파','기록관에게 말을 걸어 보상을 받으세요.'];
 if(!trialScene.begin(s,kind,{x:point.x,y:point.y+70})){resume();return;}
 panel('<div class="journey-scene journey-return trial-scene" data-trial-kind="'+kind+'"><p id="journeyStatus" role="status">'+title+'</p><p id="journeyHint">'+hint+'</p><button id="journeySkip" type="button">건너뛰기 ▸</button></div>');
 button('journeySkip',()=>finishTrialScene(true));$('journeySkip').focus();
 sound.play(kind==='entry'?'trialOpen':'trialClear');input.reset();last=performance.now();
}
function finishTrialScene(skip=false){
 if(!mode.startsWith('trial-'))return;
 if(!trialScene.current(s)){trialScene.cancel();resume();return;}
 if(!trialScene.finish(s,{skip}))return;
 input.reset();accumulator=0;last=performance.now();resume();
}
document.addEventListener('keydown',event=>{
 if(!mode.startsWith('trial-')||!['Escape',' '].includes(event.key))return;
 event.preventDefault();event.stopImmediatePropagation();if(!event.repeat)finishTrialScene(true);
},true);
function journeyPanel(kind){
 const returnCopy=returnStoryCopy(s);
 panel('<div class="journey-scene journey-'+kind+'"><p id="journeyStatus" role="status">'+(kind==='return'?returnCopy.title:'아래층으로 · '+(s.floor+1)+'층')+'</p><p id="journeyHint">'+(kind==='return'?returnCopy.hint:'탑의 길을 여는 중…')+'</p>'+(kind==='return'?'<button id="journeySkip">건너뛰기 ▸</button>':'<button id="journeyBack">저장 후 입구로</button>')+'</div>');
 journeyArmed=performance.now();button('journeySkip',event=>{event.preventDefault();event.stopImmediatePropagation();finishJourney(true);});button('journeyBack',()=>{if(save())title();});input.reset();last=performance.now();
}
function finishJourney(skip=false){
 const token=journey.current(s);if(!token)return;
 if(token.kind==='return'){
  s.returnNoticePending=false;if(!save()){s.returnNoticePending=true;pause('귀환 안내를 저장하지 못했습니다. 저장 상태를 확인한 뒤 계속하세요.');return;}
 }
 if(!journey.finish(s,{skip}))return;
 descentFrame=null;input.reset();accumulator=0;last=performance.now();resume();
}
function drawDescentBase(token){
 canvas.style.translate='0px 0px';ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.fillStyle='#08090e';ctx.fillRect(0,0,960,540);
 if(token.elapsed<DESCENT_DARK_AT&&descentFrame){ctx.drawImage(descentFrame,0,0);ctx.fillStyle=`rgba(8,9,14,${token.elapsed/DESCENT_DARK_AT})`;ctx.fillRect(0,0,960,540);}
}
function drawJourney(){
 const token=journey.current(s);if(!token||!mode.startsWith('journey'))return;
 if(token.kind==='return'){drawReturnKey(ctx,token,s.player,sound.settings.reducedEffects);drawMordoCollapse(ctx,token,sound.settings.reducedEffects);}
 else{
  if(token.ready&&token.elapsed>=DESCENT_REVEAL_AT){ctx.save();ctx.fillStyle=`rgba(8,9,14,${Math.max(0,(DESCENT_SECONDS-token.elapsed)/(DESCENT_SECONDS-DESCENT_REVEAL_AT))})`;ctx.fillRect(0,0,960,540);ctx.restore();}
  if(s.key&&token.ready){ctx.save();const edge=ctx.createRadialGradient(480,270,180,480,270,560);edge.addColorStop(0,'#4b162800');edge.addColorStop(1,'#4b162830');ctx.fillStyle=edge;ctx.fillRect(0,0,960,540);ctx.restore();}
  if($('journeyHint'))$('journeyHint').textContent=token.ready?'':'탑의 길을 여는 중…';
  if($('journeyBack'))$('journeyBack').hidden=token.ready;
 }
}
async function showStory(replay=false){
 const run=s,token=opening||(opening={time:0,done:false});storyReplay=replay;stop('entrance-story-loading');const request=++entranceRequest;panel('<div class="entrance-loading"><p role="status">이야기를 펼치는 중…</p><button id="entranceSkip">서사 건너뛰기</button></div>');bindEntranceSkip();entranceArmed=performance.now();
 const art=await prepareStoryArt();if(request!==entranceRequest||opening!==token||s!==run||mode!=='entrance-story-loading')return;if(document.hidden||mobilePortrait()){if(replay)title();else pause('화면으로 돌아온 뒤 계속 탐험을 눌러주세요.');return;}
 stop('entrance-story');panel(storyMarkup());bindEntranceSkip();storyHeld=false;button('storyPause',()=>{storyHeld=!storyHeld;$('storyPause').textContent=storyHeld?'계속 보기':'일시정지';});renderStory=createStoryRenderer($('overlay'),art,{reduced:sound.settings.reducedEffects||window.matchMedia('(prefers-reduced-motion: reduce)').matches});renderStory(token.time);$('entranceSkip').focus();last=performance.now();
}
function completeStory(){if(!opening||opening.done)return;opening.done=true;rememberStory();renderStory=null;if(storyReplay){title();return;}showEntrance();}
async function showEntrance(){
 if(opening&&!opening.done){showStory();return;}
 const run=s;stop('entrance-loading');const request=++entranceRequest;entranceArmed=performance.now();
 panel('<div class="entrance-loading"><p role="status">탑의 문을 여는 중…</p><button id="entranceSkip">건너뛰기</button><button id="entranceBack">입구로</button></div>');bindEntranceSkip();button('entranceBack',title);
 const art=await (entranceAssets||prepareNightEntrance());
 if(request!==entranceRequest||s!==run||mode!=='entrance-loading'||!entrance.queued(run))return;
 if(document.hidden||mobilePortrait()){pause('화면으로 돌아온 뒤 계속 탐험을 눌러주세요.');return;}
 if(!art){finishEntrance();return;}
 if(!entrance.start(run))return;
 stop('entrance');panel(entranceMarkup());entranceArmed=performance.now();bindEntranceSkip();
 renderEntrance=createNightEntranceRenderer($('overlay'),art,{reduced:sound.settings.reducedEffects||window.matchMedia('(prefers-reduced-motion: reduce)').matches});renderEntrance(0);$('entranceSkip').focus();input.reset();last=performance.now();
}
let floorLoading=null;
async function loadCurrentFloor(){
 if(!s||s.status!=='playing')return;
 const transition=journey.current(s),descending=transition?.kind==='descent',loadingMode=descending?'journey-descent':'floor-loading';
 if(floorLoadMatches(floorLoading,s,mode,loadingMode))return;
 const task={run:s,floor:s.floor,returning:!!s.key,options:floorAssetOptions(s)};stop(loadingMode);floorLoading=task;
 if(descending)journeyPanel('descent');else{
  panel('<small>SPIREBOUND</small><h2>'+(s.floor+1)+'층 · '+escapeHtml(floorName(s))+'</h2><p role="status">탑의 길을 여는 중…</p><button id="loadingBack">입구로</button>');
  $('overlay').firstElementChild.classList.add('floor-loading-panel');button('loadingBack',()=>{if(save())title();});
 }
 try{
  // On a new run the entrance art was already requested. Let its bounded
  // preparation finish before the large first-floor pack competes for bandwidth.
  if(entrance.queued(task.run)&&entranceAssets)await entranceAssets;
  if(floorLoading!==task||!floorLoadMatches(task,s,mode,loadingMode))return;
  await waitForAssets(prepareFloorAssets(task.floor,task.options));
  if(floorLoading!==task||!floorLoadMatches(task,s,mode,loadingMode))return;
  // Warm room-specific terrain caches while the opaque loading screen is still present.
  mode='floor-warmup';draw();mode=loadingMode;if(descending)drawDescentBase(transition);
  await new Promise(resolve=>requestAnimationFrame(resolve));
  if(floorLoading!==task||!floorLoadMatches(task,s,mode,loadingMode))return;
  floorLoading=null;if(document.hidden||mobilePortrait())pause('화면으로 돌아온 뒤 계속 탐험을 눌러주세요.');else if(descending)journey.markReady(s,transition);else resume();
 }catch{
  if(floorLoading!==task||!floorLoadMatches(task,s,mode,loadingMode))return;
  stop('floor-loading');save();panel('<h2>그림을 불러오지 못했습니다</h2><p>진행은 보존했습니다. 연결을 확인한 뒤 다시 불러오세요.</p><button id="loadingReload">다시 불러오기</button><button id="loadingBack">입구로</button>');
  $('overlay').firstElementChild.classList.add('floor-loading-panel');button('loadingReload',()=>location.reload());button('loadingBack',title);
 }finally{if(floorLoading===task)floorLoading=null;}
}
function resetTransient({loaded=false}={}){entranceRequest++;opening=null;renderStory=null;storyReplay=false;storyHeld=false;rollBuffer=null;clearHeroCast();buildView=createBuildView();buildWindow=null;utilityRoulette=null;utilitySavePending=false;combatAudio.reset();sound.stop();bossRewardReveal.clear();resetBossClear(s);resetCombatImpacts(s);resetRollTrail(s);resetIaido(s);resetHeroLanding(s);clearInteractionEffects(s);resetDamageNumbers(s);trialScene.cancel();escapeScene.cancel();renderEscape=null;escapeAssets=null;floorLoading=null;journey.cancel();descentFrame=null;clearEncounterTransitions();entrance.cancel();renderEntrance=null;entranceAssets=null;bossDialogue=s?createBossDialogue(s,{loaded}):null;enemyChatter=s?createEnemyChatter(s):null;relicBanner.clear();resetWardenPresentation(s?.floors?.flat()||[]);resetPrismPresentation(s?.floors?.flat()||[]);resetRemainingBossPresentation(s?.floors?.flat()||[]);resetOrdinaryPresentation(s?.floors?.flat()||[]);clearMordoPresentation();clearHeroShots(s?.player);clearKingResurrection();clearVelkarPresentation();clearDemonPresentation();fx=[];bullets=s?.projectiles||[];saveTick=0;accumulator=0;last=performance.now();}
function title(){
 stop('title');lease.release();s=null;resetTransient();$('route').hidden=true;$('skill').hidden=true;$('utility').hidden=true;$('interact').hidden=true;
 $('floor').textContent='잊힌 탑의 입구';$('phase').textContent='THE FORSAKEN SPIRE';$('health').textContent='♥♥♥♥♥';$('level').textContent='LV 1';$('timer').textContent='00:00';$('objective').textContent='탑에 들어가 탈출 열쇠를 찾으세요.';
 const loaded=store.read(),exists=!!loaded.run;
 const rankingStatus=exists?rankingSubmissionStatus(loaded.run):null;
 const localContinuation=rankingStatus==='version'||rankingStatus==='closed';
 panel(`${titleSceneMarkup()}<div class="title-menu"><div class="title-logo"><img src="assets/images/title-logo-v1.png" alt="SPIREBOUND" width="2160" height="728"></div><p class="title-motto">살아서 내려와라.</p><nav class="title-main" aria-label="주 메뉴">${exists?`<button class="title-selected" id="continue">계속 탐험 <span>${loaded.run.floor+1}층 · ${timeString(loaded.run.elapsed)}${loaded.recovered?' · 백업 복구 가능':''}${localContinuation?' · 개인 기록':''}</span></button>`:''}<button class="${exists?'':'title-selected'}" id="start">새로운 원정</button><button id="titleRecords">기록실</button><button id="titleSettings">설정</button></nav>${loaded.error?`<div class="title-recovery"><p role="alert">${escapeHtml(loaded.error)}</p><button id="dataRecovery">기록 백업·가져오기</button></div>`:''}<div class="title-links"><button id="rank">명예의 전당</button><button id="bossPractice">전투 훈련</button><button id="storyReplay">서사 다시 보기</button></div><p class="title-footnote">이동하며 자동 공격 · 진행 상황은 이 브라우저에 저장됩니다.</p></div>`);
 $('overlay').firstElementChild.classList.add('title-screen');
 renderTitleScene=createTitleScene($('overlay'));
 button('storyReplay',()=>{opening={time:0,done:false};showStory(true);});
 button('start',()=>{
  if(!exists){start();return;}
  panel('<h2>새로운 원정</h2><p>새 원정을 시작하면 현재 진행 저장이 교체됩니다.<br>완료한 도전 기록은 유지됩니다.</p><button id="cancelNewRun">돌아가기</button><button id="confirmNewRun">현재 저장을 교체하고 시작</button>');
  button('cancelNewRun',title);button('confirmNewRun',()=>start());
 });
 button('rank',()=>rankUI.board(title));button('bossPractice',practiceMenu);button('continue',continueRun);button('titleRecords',titleRecords);button('dataRecovery',()=>location.assign('upgrade.html'));button('titleSettings',settingsPanel);
}
function titleRecords(){
 stop('title-records');
 panel('<small>ARCHIVES</small><h2>기록실</h2><p>지나온 원정과 탑에서 마주칠 존재들을 살펴보세요.</p><div class="title-hub"><button id="records">도전 기록</button><button id="titleBestiary">몬스터 도감</button><button id="guide">조작 안내</button><button id="dataRecovery">기록 백업·가져오기</button></div><button id="titleBack">입구로</button>');
 button('records',()=>showInfo('history'));button('titleBestiary',bestiaryPanel);button('guide',()=>showInfo('help'));button('dataRecovery',()=>location.assign('upgrade.html'));button('titleBack',title);
}
function start(seed,campaign='expanded'){if(launching)return;beginRun(newRun(Number.isInteger(seed)&&seed>=0&&seed<=4294967295?seed:undefined,{campaign,bossLayoutVersion:1,openingCombat:campaign==='expanded',sealedRemnant:true,poisonNest:true,crossbowGallery:true,observatoryGate:true,expeditionForks:true,openingAct:true,middleAct:true}),true);}
async function beginRun(candidate,online){
 if(launching)return;launching=true;stop('rank-start');s=null;
 panel('<h2>새 도전 준비</h2><p id="rankStartStatus">'+(online?'온라인 랭킹에 도전을 연결하는 중…':'로컬 도전을 준비하는 중…')+'</p><button id="rankStartCancel">돌아가기</button>');
 const marker=$('rankStartStatus');button('rankStartCancel',title);
 try{
  if(!await lease.acquire()){title();toast('다른 탭에서 도전 중입니다. 그 탭을 종료한 뒤 다시 시도하세요.');return;}
  if(!marker.isConnected){lease.release();return;}
  if(online)await rankClient.start(candidate);else delete candidate.ranking.online;
  if(!marker.isConnected){lease.release();return;}
  s=candidate;ensureMetrics(s);resetTransient();enterRoom(s);const saved=save();if(!saved){pause('진행을 저장하지 못했습니다. 저장 상태를 확인한 뒤 계속하세요.');return;}entrance.queue(s);opening=storySeen()?null:{time:0,done:false};entranceAssets=prepareNightEntrance();if(document.hidden)pause('다시 화면으로 돌아온 뒤 시작하세요.');else resume();toast(online?'랭킹 도전 시작 · 탈출 후 이름을 남길 수 있습니다.':'로컬 도전 시작 · 온라인 랭킹에는 등록되지 않습니다.');
 }catch(error){
  lease.release();if(!marker.isConnected)return;
 panel('<h2>랭킹 연결 실패</h2><p>'+escapeHtml(rankingError(error))+'</p><p>로컬로 시작해도 플레이와 개인 기록은 저장되지만, 이번 도전은 온라인 순위에 등록되지 않습니다.</p><button class="primary" id="rankStartRetry">다시 연결</button><button id="rankStartLocal">로컬로 시작</button><button id="rankStartCancel">돌아가기</button>');
  button('rankStartRetry',()=>beginRun(candidate,true));button('rankStartLocal',()=>beginRun(candidate,false));button('rankStartCancel',title);
 }finally{launching=false;}
}
async function continueRun(){if(launching)return;launching=true;try{
 if(!await lease.acquire()){toast('다른 탭에서 도전 중입니다. 그 탭을 종료한 뒤 다시 시도하세요.');return;}
 const loaded=store.read();if(!loaded.run){lease.release();title();toast(loaded.error||'이어갈 도전이 없습니다.');return;}
 s=loaded.run;enterShrine(s);ensureMetrics(s);resetTransient({loaded:true});resume();if(loaded.recovered)toast('마지막 정상 백업에서 복구했습니다.');save();}finally{launching=false;}
}
function escapeNotice({fresh=false,mordo=false,origin}={}){
 stop('journey-return');if(document.hidden||mobilePortrait()){pause('화면으로 돌아온 뒤 계속 탐험을 눌러주세요.');return;}
 if(!save()){pause('열쇠 획득을 저장하지 못했습니다. 저장 상태를 확인한 뒤 계속하세요.');return;}
 if(!journey.beginReturn(s,{fresh,origin,mordo})){pause();return;}
 journeyPanel('return');$('journeySkip').focus();
}
function resume(){if(!s||s.status!=='playing'||!s.practice&&!lease.active)return;if(!s.practice&&s.key&&s.floor===0&&room().type==='exit')escapeAssets=prepareEscapeArt();if(!floorAssetsLoaded(s.floor,floorAssetOptions(s))){loadCurrentFloor();return;}if(mobilePortrait()){mode='play';pause('가로로 돌려주세요. 가로 화면에서 계속 탐험을 눌러 재개하세요.');return;}if(s.returnNoticePending){escapeNotice();return;}if(shrineLocked(room())){shrine();return;}if(!s.player.mainSkill&&(s.pendingLevels||mainSkills.some(id=>s.player[id]>0))){mainPanel();return;}if(!s.practice&&(utilitySavePending||s.utilityDraft&&s.utilityDraft.status!=='claimed'&&!s.player.utility)){utilityPanel();return;}preparePresentationAssets(s);syncUnlocks(s);if(pendingEvolution(s.player)){evolutionPanel();return;}if(entrance.queued(s)){showEntrance();return;}if(s.pendingHeal){s.player.hp=Math.min(s.player.max,s.player.hp+1);s.pendingHeal=false;}bossDialogue?.observe();mode='play';paused=false;$('overlay').innerHTML='';canvas.focus();input.setEnabled(true);accumulator=0;last=performance.now();if(s.pendingLevels)levelUp();}
function pause(reason=''){if(!s||s.status!=='playing'||['title','result','level'].includes(mode))return;stop('pause');const ok=save();if(s.practice){practicePause();return;}panel(`<small>TAKE A BREATH</small><h2>잠시 쉬어가기</h2><p>${reason||'게임과 기록 시간이 멈췄습니다.'}<br>${ok?'진행 상황이 저장되었습니다.':escapeHtml(saveError||'저장하지 못했습니다.')+' 진단 기록을 내려받아 보관할 수 있습니다.'}</p><button class="primary" id="resume">계속 탐험</button><button id="quit">저장 후 입구로</button><button id="guide">조작 안내</button><button id="pauseSettings">소리·화면 설정</button><button id="journal">원정 기록 · 도감</button><button id="export">진단 기록 받기</button>`);button('resume',resume);button('quit',()=>{if(save())title();});button('guide',()=>showInfo('help'));button('pauseSettings',settingsPanel);button('export',exportReport);button('journal',journalPanel);}
function settingsPanel(){
 if(mode==='play')pause();if(!['title','pause','result'].includes(mode)){toast('설정은 입구나 일시정지에서 열 수 있습니다.');return;}
 const from=mode,settings=sound.settings;stop('settings');
 panel(`<small>ACCESSIBILITY</small><h2>소리·화면 설정</h2><p>이 브라우저에 저장됩니다. 위험 예고의 색과 모양은 항상 표시됩니다.</p><div class="settings-controls"><button id="soundMute" aria-pressed="${settings.muted}">${settings.muted?'효과음 끔':'효과음 켬'}</button><label for="soundVolume">효과음 크기 <output id="soundValue">${Math.round(settings.volume*100)}%</output></label><input id="soundVolume" type="range" min="0" max="100" step="10" value="${Math.round(settings.volume*100)}"><label class="settings-check"><input id="calmEffects" type="checkbox" ${settings.reducedEffects?'checked':''}> 장식성 화면 효과 줄이기</label></div><button class="primary" id="settingsBack">돌아가기</button>`);
 button('soundMute',()=>{const next=sound.update({muted:!sound.settings.muted});$('soundMute').textContent=next.muted?'효과음 끔':'효과음 켬';$('soundMute').setAttribute('aria-pressed',String(next.muted));if(!next.muted){sound.unlock();sound.play('reward');}});
 $('soundVolume').addEventListener('input',()=>{const next=sound.update({volume:Number($('soundVolume').value)/100});$('soundValue').value=Math.round(next.volume*100)+'%';if(!next.muted&&next.volume>0)sound.unlock();});
 $('calmEffects').addEventListener('change',()=>{const next=sound.update({reducedEffects:$('calmEffects').checked});document.documentElement.classList.toggle('calm-effects',next.reducedEffects);});
 button('settingsBack',()=>from==='title'?title():from==='result'?resultPanel():pause());
}
function showInfo(kind){if(mode==='rank-start')return;const from=mode,during=!!s&&s.status==='playing';if(mode==='level')return;stop('info');if(during)save();panel(kind==='history'?historyMarkup(storage):helpMarkup(s));button('closeInfo',()=>during?pause():from==='title-records'?titleRecords():title());if(kind==='history')button('dataBackup',()=>location.assign('upgrade.html'));}
function exportReport(){downloadJSON('spirebound-report.json',diagnostic(s,saveFailed?'저장 오류 있음':''));}
function closeBuild(){
 if(mode!=='bag'||!s||s.status!=='playing'||!s.practice&&!lease.active)return;
 buildWindow?.remember();input.reset();
 if(!save()){if(mode!=='lease-lost')pause('저장을 완료하지 못했습니다. 다시 저장한 뒤 계속 탐험하세요.');return;}
 if(document.hidden||mobilePortrait()){pause('화면으로 돌아온 뒤 계속 탐험을 눌러주세요.');return;}
 resume();
}
function bag(){
 if(!s||s.status!=='playing'||!['play','pause','bag'].includes(mode)||!s.practice&&!lease.active)return;
 stop('bag');save();if(mode!=='bag')return;
 panel(buildWindowMarkup(s,buildView));const dialog=$('overlay').firstElementChild;dialog.classList.add('build-panel');dialog.setAttribute('aria-labelledby','buildTitle');
 buildWindow=mountBuildWindow(dialog.querySelector('.build-window'),s,buildView,{
  buildClose:closeBuild,closeBag:closeBuild,
  eat:()=>{if(mode!=='bag'||room().enemies.length||!s.player.food||s.pendingHeal||s.player.hp>=s.player.max)return;s.player.food--;s.pendingHeal=true;save();bag();},
  journal:journalPanel,buildBestiary:bestiaryPanel
 });
 dialog.querySelector('[aria-selected="true"]')?.focus();
}
function levelUp(){
 if(!s.player.mainSkill){mainPanel();return;}
 stop('level');const choices=levelChoices(s,()=>runRandom(s));save();
 if(!choices.length){s.player.hp=Math.min(s.player.max,s.player.hp+1);consumeLevelChoice(s);sound.play('growth');emitInteraction(s,'level',room(),{level:s.player.level});resume();return;}
 panel(draftMarkup(s,choices));mountDraft($('overlay').firstElementChild);let consumed=false;
 button('reroll',()=>{if(rerollSkills(s)){save();levelUp();}});
 choices.forEach((k,i)=>button('u'+i,()=>{if(consumed||mode!=='level')return;const was=ultimateUnlocked(s.player),previous=combinations(s.player).map(c=>c.name);if(!applyLevelReward(s,k.id))return;consumed=true;if(k.id==='ultimate')s.skill=0;const unlocked=combinations(s.player).filter(c=>!previous.includes(c.name));if(unlocked.length)toast('조합 완성 · '+unlocked.map(c=>c.name).join(' / '));if(!was&&ultimateUnlocked(s.player)){s.skill=0;toast('궁극기 화살비 해금 · F');}consumeLevelChoice(s);sound.play('growth');emitInteraction(s,'level',room(),{level:s.player.level});resume();save();}));
}
let endResult={ok:true};
function finish(won){if(s.practice){s.status=won?'won':'dead';practiceResult();return;}if(s.status!=='playing')return;s.status=won?'won':'dead';stop('result');finishRanking(s);rankClient.draft(s);endResult=store.complete(s,won);lease.release();if(won&&endResult.ok&&!document.hidden&&!mobilePortrait()&&escapeScene.queue(s,endResult))showEscape();else resultPanel();}
function resultPanel(){
 if(s?.practice){practiceResult();return;}
 const won=s.status==='won',rankDraft=rankClient.draft(s);stop('result');
 panel(`<div class="result-screen ${won?'result-win':'result-loss'}">${resultOverviewMarkup(s,won?escapeResultArtMarkup():'')}${resultFatalHitMarkup(s)}${resultRetryMarkup(s)}${rankingMarkup(s)}${rankDraft?'<button class="primary result-rank" id="rankRegister">'+(rankDraft.receipt?'등록 결과 보기':'이름 남기기 · 랭킹 등록')+'</button>':''}${won?'':deathSummaryMarkup(s)}<p class="result-save">${endResult.ok?'개인 기록을 저장했습니다.':escapeHtml(endResult.error)}</p><div class="result-actions"><button id="again">입구로 돌아가기</button><button id="journal">원정 기록 · 도감</button><button id="export">진단 기록 받기</button></div>${resultBuildMarkup(s)}</div>`);
 renderJournalPortraits($('overlay'));
 button('rankRegister',()=>rankUI.submission(rankDraft,resultPanel));button('again',title);const retrySeed=s.seed,retryCampaign=s.campaign||'classic';button('retryNew',()=>start(undefined,retryCampaign));button('retrySeed',()=>start(retrySeed,retryCampaign));button('journal',journalPanel);button('export',exportReport);
}

function potion(){if(paused)return;ensureMetrics(s);if(!usePotion(s))return;sound.play('reward');toast('회복 물약 · '+(1+relicStat(s.player,'potion'))+'하트 회복');save();}
function dodge(direction=input.direction()){if(paused)return;if(s.roll?.kind==='slash'&&rollCharges(s)>0){rollBuffer={direction,room:room(),until:performance.now()+150};return;}if(!rollAvailable(s))return;const fromX=s.player.x,fromY=s.player.y;if(!castBlink(s,direction)){toast('이 방향은 막혀 있습니다. 다른 방향으로 이동 후 구르기하세요.');return;}sound.play('rollRush');ensureMetrics(s).dodgesUsed++;fx.push({blinkTrail:true,fromX,fromY,x:s.player.x,y:s.player.y,t:.3,duration:.3});}
function skill(){if(paused)return;combatAudio.prepare(s,room());const before=new Map(room().enemies.map(e=>[e,e.hp]));if(!castUltimate(s))return;combatAudio.cast(s,room());const hitEffects=enemyHitEffects(before,room().enemies);notifyMordoHits(room().enemies,hitEffects);notifyVelkarHits(room().enemies,hitEffects);notifyDemonHits(room(),hitEffects);notifyWardenHits(room().enemies,hitEffects);notifyPrismHits(room().enemies,hitEffects);notifyRemainingBossHits(room(),hitEffects);notifyOrdinaryHits(room(),hitEffects);fx=mergeEnemyFeedback(fx,hitEffects);ensureMetrics(s).ultimatesUsed++;toast(s.player.evolutions?.ultimate==='turret'?'궁극기 · 자동 저격 석궁':'궁극기 · 화살비');}
function utility(){if(paused)return;const id=castUtility(s);if(!id){toast(utilityUseState(s).reason);return;}beginHeroCast(s,id);const name=utilitySkills.find(k=>k.id===id).name;const guide=utilityGuide(s);toast(name+' · '+(guide.active||guide.tip));sound.play({focus:'utilityFocus',firstAid:'utilityBlood',guardian:'utilityGuardian',frostWave:'utilityFrost',thunderSigil:'utilitySigil',galeVeil:'utilityGale'}[id]);const flash=utilityCastEffect(s,id);if(flash)fx=limitUtilityEffects([...fx,flash]);save();}
function interaction(){
 if(s?.practice)return null;
 if(!s||s.status!=='playing')return null;const r=room();
 if(r.hasChest&&!r.chestUsed&&!r.enemies.length&&distance(s.player,objectPoint(r,true))<=65)return ['보물 상자 열기',()=>{prepareChest(s);save();if(openChest(s)){notifyRelicLoot();emitInteraction(s,'chest',r,{...objectPoint(r,!!r.hasChest),trap:['elites','boss'].includes(r.lastLoot?.id)});save();toast(lootLabel(room().lastLoot));resume();}}];
 if(r.type==='down'&&r.fountainReady&&distance(s.player,fountainPoint(r))<=70)return [s.player.hp>=s.player.max?'샘물 · 체력이 가득합니다':'샘물 · '+Math.min(3,s.player.max-s.player.hp)+'하트 회복 · 사용 후 소모',()=>{const amount=Math.min(3,s.player.max-s.player.hp);if(!useFountain(s))return;emitInteraction(s,'fountain',r,fountainPoint(r));save();toast('샘물 사용 · '+amount+'하트 회복');}];
 if(!s.key&&r.remnantBattle?.stage==='sealed'&&distance(s.player,remnantAltar)<=62)return ['석제 인장 풀기',()=>{if(activateRemnantAltar(s,r)){sound.play('remnantSeal');save();}}];
 if(utilityKeeperAvailable(s)&&distance(s.player,utilityKeeperPoint(r))<=62)return ['기록관에게 말 걸기 · 액티브',()=>{
  if(prepareUtilityDraft(s,{fromKeeper:true}))utilityPanel();
 }];
 if(r.crossbowGallery&&!r.enemies.length){
  if(r.trialState==='reward'&&distance(s.player,crossbowCofferPoint)<=70)return ['석궁 회랑 보상 받기',rewardPanel];
  if(!s.key&&!r.trialState&&distance(s.player,crossbowLeverPoint)<=68)return ['석궁 회랑 레버 당기기',()=>{
   if(activateCrossbowGallery(s,r))showTrialScene('entry');
  }];
 }
 if(r.poisonNest&&!r.enemies.length){
  if(r.trialState==='reward'&&distance(s.player,poisonCofferPoint)<=70)return ['독 둥지 보상 받기',rewardPanel];
  if(!s.key&&!r.trialState&&distance(s.player,poisonSealPoint)<=68)return ['독 둥지 봉인 풀기',()=>{
   if(activatePoisonNest(s,r))showTrialScene('entry');
  }];
 }
 const interactionPoint=royalReliquaryRoom(s,r)&&r.used?royalReliquaryPoint:objectPoint(r);
 if(distance(s.player,interactionPoint)>78)return null;
 if(r.type==='fountain'&&!r.used&&!r.enemies.length)return [s.player.hp>=s.player.max?'샘물 · 체력이 가득합니다':'샘물 · '+Math.min(3,s.player.max-s.player.hp)+'하트 회복 · 사용 후 소모',()=>{const amount=Math.min(3,s.player.max-s.player.hp);if(!useFountain(s))return;emitInteraction(s,'fountain',r,objectPoint(r));save();toast('샘물 사용 · '+amount+'하트 회복');}];
 if(!s.key&&r.openingReliquary&&!r.used&&!r.enemies.length)return ['선봉대 유물함 열기',()=>{
  if(!revealOpeningReliquary(s,r))return;
  emitInteraction(s,'chest',r,objectPoint(r));relicPanel();
 }];
 if(r.type==='treasure'&&!r.used&&!r.enemies.length)return ['보물 상자 열기',()=>{prepareChest(s);save();if(openChest(s)){notifyRelicLoot();emitInteraction(s,'chest',r,{...objectPoint(r,!!r.hasChest),trap:['elites','boss'].includes(r.lastLoot?.id)});save();toast(lootLabel(room().lastLoot));resume();}}];
 if(r.type==='event'&&!r.enemies.length&&(!r.used||r.trialState==='reward'))return [r.trialState==='reward'?'기록관 · 보상 받기':'기록관에게 말 걸기',()=>r.trialState==='reward'?rewardPanel():eventPanel()];
 if(r.used&&!r.enemies.length&&r.relicOffers&&!r.relicClaimed)return ['유물함 · 선택 또는 지나가기',relicPanel];
 if(r.type==='up'&&s.campaign==='expanded'&&s.floor===8&&!s.floors[8].some(room=>room.type==='boss'&&room.commanderPending===false&&room.used))return ['군단장 처치 후 계단 개방',()=>toast('9층 군단장을 먼저 처치해야 합니다.')];
 if(!roomLocked(s)&&(r.type==='up'||r.type==='boss'&&r.used)&&s.floor<s.floors.length-1)return [(s.floor+2)+'층으로 올라가기',()=>changeFloor(s.floor+1)];
 if(r.type==='down'&&!roomLocked(s)&&(!s.key||!returnStairsLocked(r)))return [s.floor+'층으로 내려가기',()=>changeFloor(s.floor-1)];
 if(r.type==='shrine'&&!r.used&&!r.enemies.length)return ['신전의 축복·저주 · 반드시 하나 선택',shrine];
 if(r.type==='exit'&&s.key&&finalEscapeRequired(s)&&!r.finalEscape)return [r.enemies.some(e=>e.hp>0)?'남은 추격자를 처치하세요':'열쇠로 마지막 봉인 깨기',()=>{if(startFinalEscape(s,r)){escapeAssets=prepareEscapeArt();save();toast(r.finalEscape?.shadowVersion===1?'검은 소환진 · 52초를 버티고 문이 열리면 탈출하세요':s.bossLayoutVersion===1?STORY_COPY.lastSeal:'마지막 봉인이 무너집니다 · 36초를 버티세요.');}}];
 if(canEscape(s))return [finalEscapeRequired(s)?'열린 탈출구로 나가기':'열쇠로 탈출하기',()=>finish(true)];
 if(r.type==='exit'&&r.finalEscape)return null;
 if(r.type==='exit')return ['출구 봉쇄 · 열쇠 필요',()=>toast('최상층 수호자가 열쇠를 지키고 있습니다.')];return null;
}
function shrine(){if(!prepareIncantations(s))return;stop('shrine');save();const r=room();panel('<small>ANCIENT INCANTATION</small><h2>신전의 축복·저주</h2><p>입장 시 축복·저주 중 하나를 반드시 선택합니다. 선택하는 동안 전투는 멈춥니다.<br>선택 후 정예 전투가 시작됩니다. 효과는 이번 도전 동안 유지됩니다.<br>저주 2개 20% · 축복/저주 50% · 축복 2개 30%</p><div class="cards">'+r.incantations.map((id,i)=>{const k=incantationInfo(id);return '<button id="hex'+i+'" class="incantation '+(k.good?'blessing':'curse')+'">'+iconSVG(k.good?'sun':'poison')+'<b>'+k.name+'</b><span>'+(k.good?'축복':'저주')+' · '+k.description+'</span></button>';}).join('')+'</div>');r.incantations.forEach((id,i)=>button('hex'+i,()=>{const before=ownedRelics(s.player);if(useShrine(s,i)){const gained=ownedRelics(s.player).find(key=>!before.includes(key));if(gained)relicBanner.show(s,r,gained);emitInteraction(s,'shrine',r,{x:s.player.x,y:s.player.y,good:!!incantationInfo(id)?.good});save();resume();}}));}

function interact(){if(paused)return;interaction()?.[1]();save();}
function changeFloor(f){
 if(paused||!s)return;const from=s.floor,direction=f-from;let previous=null;
 if(direction===-1){previous=document.createElement('canvas');previous.width=960;previous.height=540;roomStage.capture(previous,room());}
 if(!travel(s,direction))return;
 stop('floor-loading');enterRoom(s);emitInteraction(s,'stairs',room(),{x:s.player.x,y:s.player.y,direction});
 clearWardenActors();clearPrismActors();clearRemainingBossActors();clearOrdinaryActors();enterWardenPresentation(room(),{practice:!!s.practice,returning:!!s.key});enterPrismPresentation(room(),{practice:!!s.practice,returning:!!s.key});enterRemainingBossPresentation(room(),{practice:!!s.practice,returning:!!s.key});fx=[];clearMordoPresentation();clearHeroShots(s?.player);clearKingResurrection();clearVelkarPresentation();clearDemonPresentation();bullets=s.projectiles;
 if(!save()){pause('층 이동을 저장하지 못했습니다. 저장 상태를 확인한 뒤 계속하세요.');return;}
 if(direction===-1&&journey.beginDescent(s,from))descentFrame=previous;
 loadCurrentFloor();
}
function heavyWarningKey(){const a=room().enemies.find(e=>e.variant==='king')?.darkAttack;if(a&&(a.kind==='judgment'||a.finisher))return a.kind+':'+a.step;const p=room().enemies.find(e=>e.type==='pursuer'&&e.attackPhase==='cleaveWarning');return p?'pursuer:'+p.id:'';}
function update(dt){if(!s||paused)return;if(!floorAssetsLoaded(s.floor,floorAssetOptions(s,false))){loadCurrentFloor();return;}if(mobilePortrait()){pause('가로로 돌려주세요. 전투와 기록 시간이 멈췄습니다.');return;}bossDialogue?.observe();const dialogueBefore=bossDialogue?.capture();const beforeRoom=room(),mordoBefore=beforeRoom.enemies.some(e=>e.variant==='king'&&e.hp>0);const beforeWarning=heavyWarningKey();const utilityBefore=captureUtilityVisuals(s);combatAudio.prepare(s,room());tickKingResurrection(room().enemies,0);const beforeRoll=s.roll;const movement=input.movement();const result=stepRun(s,dt,movement);if(rollBuffer){if(result.events.includes('room')||s.status!=='playing'||s.player.hp<=0||s.player.actionStun>0||performance.now()>rollBuffer.until)rollBuffer=null;else if(!s.roll){const queued=rollBuffer;rollBuffer=null;if(queued.room===room())dodge(queued.direction);}}if(result.events.includes('room'))preparePresentationAssets(s);tickHeroCast(s);result.effects.push(...utilityTransitionEffects(utilityBefore,s,result));if(!result.events.includes('room')){result.effects.push(...utilityImpactFeedback(result.damageResults,result.effects));for(const cue of utilityImpactCues(result.damageResults,result.effects))sound.play(cue);}if(result.effects.some(f=>f.utilityFx==='guardianBreak'||f.defenseStance))sound.play('utilityBlock');result.effects.push(...criticalFeedback(result.damageResults,result.effects));if(beforeRoll)observeHeroRoll(s,s.elapsed,beforeRoll);if(result.events.includes('shot')||result.events.includes('repeatShot'))notifyHeroShot(s.player,s.elapsed);for(const cue of tickKingResurrection(room().enemies,dt)){if(cue==='kingResurrection'){sound.stopCombat();sound.play('resurrectionRise');}else sound.play('resurrectionBell');}if(dialogueBefore)bossDialogue.after(dialogueBefore,result);bossDialogue?.tick(dt);enemyChatter?.tick(dt,{scripted:!!bossDialogue?.lines.length});bullets=s.projectiles;for(const effect of result.effects)if(effect.essencePickup)emitInteraction(s,'essence',room(),{x:effect.fromX,y:effect.fromY,color:effect.color});if(heavyWarningKey()&&heavyWarningKey()!==beforeWarning)sound.play('warning');if(result.effects.some(f=>f.xpPickup))sound.play('pickup');if(result.events.includes('shot'))sound.play('shot');combatAudio.update(s,room(),result.effects,result.events);if(result.effects.some(f=>f.hitSource))sound.play('hurt');if(result.events.some(e=>['demonPhase','finalWave'].includes(e)||e==='remnantSplit'&&room().remnantBattle?.version!==2))sound.play('boss');if(result.events.includes('remnantFragment'))toast('봉인조각 '+remnantFragments(s)+'/5'+(remnantFragments(s)===5?' · 커다란 봉인문이 열렸습니다.':''));if(result.events.includes('remnantSplit'))toast(room().remnantBattle?.version===2?'완전체 붕괴 · 분리된 여덟 부위를 격파하세요':'봉인이 분리됩니다 · 다섯 부위를 모두 격파하세요');if(result.events.includes('xpBoss'))sound.play('xpBoss');else if(result.events.includes('xpElite'))sound.play('xpElite');else if(result.events.some(e=>['roomClear','remnantFragment','key','gateReward','finalReady','roamingDefeated','roamingRelic','pursuerReward'].includes(e)))sound.play('reward');if(result.events.includes('room')){clearInteractionEffects(s);clearWardenActors();clearPrismActors();clearRemainingBossActors();clearOrdinaryActors();enterWardenPresentation(room(),{practice:!!s.practice,returning:!!s.key});enterPrismPresentation(room(),{practice:!!s.practice,returning:!!s.key});enterRemainingBossPresentation(room(),{practice:!!s.practice,returning:!!s.key});fx=[];clearMordoPresentation();clearHeroShots(s?.player);clearKingResurrection();clearVelkarPresentation();clearDemonPresentation();}tickMordoPresentation(room().enemies,dt,result.effects);tickVelkarPresentation(room().enemies,dt,result.effects);tickDemonPresentation(room(),dt,result.effects,result.events);tickWardenPresentation(room().enemies,dt,result.effects);tickPrismPresentation(room().enemies,dt,result.effects);tickRemainingBossPresentation(room(),dt,result.effects,result.events);tickOrdinaryPresentation(room(),dt,result.events.includes('room')?[]:result.effects,result.events.includes('room')?[]:result.damageResults);tickHeroPresentation(s.player,dt,result.effects);fx=limitUtilityEffects(limitCriticalFeedback(advanceFeedback(fx,result.effects,dt)));fx=limitPlayerBlasts(limitSynergyEffects(limitArrowImpacts(limitElementHits(fx))));
 advanceCombatImpacts(s,room(),dt,result.events.includes('room')?[]:result.damageResults,result.events.includes('room')?[]:result.effects);
 advanceHeroLanding(s,room(),beforeRoom===room()?beforeRoll:null,dt,{moving:Math.hypot(movement.x,movement.y)>.01,shot:result.events.includes('shot')||result.events.includes('repeatShot'),hit:result.effects.some(f=>f.hitSource),casting:!!heroCastPose(s.player,s.elapsed)});
 advanceRollTrail(s,room(),dt);
 advanceDamageNumbers(s,room(),dt,result.events.includes('room')?[]:result.damageResults);
 const approach=result.events.find(event=>event.startsWith('bossApproach:'));
 if(approach){
  preparePresentationAssets(s);
  encounterMoment(s,room(),'approach');const kind=approach.split(':')[1];
  if(kind==='king')startMordoArrival(room().enemies.find(e=>e.variant==='king'));
  else if(kind==='commander')startVelkarArrival(room().enemies.find(e=>e.variant==='commander'));
  else startRemainingBosses(room(),{partsOnly:true});
  if(!save()){pause('전투 시작을 저장하지 못했습니다. 저장 상태를 확인한 뒤 계속하세요.');return;}
 }
 if(result.events.some(e=>['stairs','key','practiceWon','gateReward'].includes(e))){const death=result.effects.findLast(f=>f.enemyFeedback==='death'&&(result.events.includes('gateReward')?f.bodyTitle:f.boss)&&f.shadowBoss!==1&&!f.split);if(death)startBossClear(s,room(),death);}
 if(s.practice){s.player.xp=0;s.pendingLevels=0;s.levelQueue=[];if(practiceCleared(s)&&!result.events.includes('dead')){finish(true);return;}}
 if(result.events.includes('dead')){finish(false);return;}
 const messages={remnantAwaken:'봉인의 부위와 호위가 깨어납니다.',demonPhase:room().demon?.remnantVersion===1?(room().demon.phase===2?'봉인 가면이 깨어납니다.':'벽 너머 봉인의 거상이 모습을 드러냅니다.'):(room().demon?.phase===2?'대악마가 눈·코·입으로 갈라집니다.':'상단 벽이 무너지고 대악마 본체가 나타납니다.'),returnUnlock:'봉인 해제 · 다시 이동할 수 있습니다.',gateReward:'수문장 격파 · 보스급 경험치와 유물을 획득하세요.',eliteReward:'정예 처치 · 물약 1개 획득',trialReward:'시련 완료 · 기록관에게 말을 걸어 보상을 받으세요.',shield:'보호막이 공격을 막았습니다.',potion:'회복 물약 획득',key:s.bossLayoutVersion===1?STORY_COPY.key:'열쇠 획득! 1층 출구로 귀환하세요.',finalWave:'악마 잔영이 출구를 습격합니다!',finalReady:'마지막 봉인 파괴 · 지금 탈출하세요!',stairs:'중간 보스 격파! 위층 계단이 열렸습니다.'};for(const event of result.events)if(messages[event])toast(messages[event]);
 if(result.events.includes('roomClear')&&!result.events.includes('remnantFragment')){const r=room();emitInteraction(s,'roomClear',r,{unlocked:beforeRoom===r&&!s.key&&!roomLocked(s,r),doors:[0,1,2,3].map(d=>{const next=neighbor(s,d);return next>=0&&!s.floors[s.floor][next].remnantSeal;})});toast('방 클리어 · 물약 획득 '+(r.battlePotions||0)+'개 · 정수 획득 '+(r.collectedEssences||0)+'개 · 바닥 정수 '+(r.essences?.length||0)+'개 · 미수집 경험치 '+(r.xpDrops||[]).reduce((n,d)=>n+d.value,0)+'XP'+(r.relicOffers&&!r.relicClaimed?' · 유물 선택 가능':''));}
 if(result.events.includes('stairs'))encounterMoment(s,room(),'defeat');
 if(result.events.includes('key')){const death=result.effects.findLast(f=>f.enemyFeedback==='death');escapeNotice({fresh:true,mordo:mordoBefore,origin:death?{x:death.x,y:death.y}:undefined});return;}
 if(result.events.includes('trialReward')){if(room().poisonNest)toast('독 둥지 정화 · 북쪽 보상함이 열렸습니다.');if(room().crossbowGallery)toast('회랑 돌파 · 북쪽 보상함이 열렸습니다.');showTrialScene('clear');return;}if(result.events.includes('incantation'))shrine();else if(result.events.includes('level'))levelUp();else if(bossDialogue?.flushDirty())save();saveTick+=dt;if(saveTick>=2||result.events.some(e=>['room','stairs','key','demonPhase','remnantAwaken','remnantFragment','remnantSplit','phoenixRevived'].includes(e))){saveTick=0;save();}if(!paused&&!floorAssetsLoaded(s.floor,floorAssetOptions(s,false)))loadCurrentFloor();
}

function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h);}
function text(t,x,y,c='#c8d3bd',size=12){ctx.fillStyle=c;ctx.font=`${size}px Galmuri, monospace`;ctx.textAlign='center';ctx.fillText(t,x,y);}
function sprite(x,y,type,entity=null){drawPixelActor(ctx,entity||{x,y,type},s?.elapsed||0,s,sound.settings.reducedEffects);}
function draw(){const transition=journey.current(s);if(mode==='journey-descent'&&transition&&(!transition.ready||transition.elapsed<DESCENT_REVEAL_AT)){drawDescentBase(transition);return;}if(mode.startsWith('entrance')){ctx.fillStyle='#08090e';ctx.fillRect(0,0,960,540);return;}if(mode==='floor-loading'){ctx.fillStyle='#08090e';ctx.fillRect(0,0,960,540);return;}relicBanner.update(s,s?room():null,paused,sound.settings.reducedEffects);updateHUD(s);ctx.clearRect(0,0,960,540);rect(0,0,960,540,'#11191b');const infernal=s?.floor>=8,deep=s?.floor>=9;for(let y=40;y<510;y+=30)for(let x=25;x<940;x+=35){let n=((x*17+y*31)%19);rect(x,y,34,29,infernal?(deep?(n<5?'#2d2832':n<12?'#29252e':'#24222b'):(n<5?'#342c2d':n<12?'#302829':'#2a2528')):(n<5?'#283231':n<12?'#252e2d':'#222c2b'));if(n<3)rect(x+4,y+20,12,2,infernal?(deep?'#56404c':'#654039'):'#354039');}drawStoneWalls(ctx,outerWalls,s?.floor||0);if(!s)for(const x of [85,875])for(const y of [82,455]){rect(x-8,y,16,20,'#515b4d');rect(x-4,y-12,8,15,'#cf9854');rect(x-2,y-17,5,12,'#f0cc7c');}
 if(!s){sprite(480,285,'player');return;}const r=room(),plate=roomPlate(s,r);drawFloorMood(ctx,s,r);drawEnvironmentFloorLife(ctx,s,r,sound.settings.reducedEffects);if(!plate)drawWorldDetails(ctx,s,r,sound.settings.reducedEffects);drawCollapseEnvironment(ctx,s,r,sound.settings.reducedEffects);drawEncounterGround(ctx,s,r,sound.settings.reducedEffects);drawRemnantHuntGround(ctx,s,r,sound.settings.reducedEffects);if(r.type==='boss'&&r.used&&r.kingPending===false){rect(463,95,34,24,'#b69854');text('왕관의 유물함',480,76,'#ead18d');}if(r.demonPending&&!r.remnantSeal){drawDemon(ctx,{x:480,y:140,variant:'demon',part:'core',...(s.bossLayoutVersion===1?{remnantVersion:1}:{}),...(r.remnantSeal?{remnantHuntVersion:1}:{})},s.elapsed,sound.settings.reducedEffects);}if(r.commanderPending){drawCommander(ctx,{x:480,y:112,variant:'commander',commander:{phase:1}},s.elapsed);}if(r.kingPending){rect(438,62,84,90,'#554254');rect(450,70,60,60,'#7b3554');drawUpper(ctx,{x:480,y:112,type:'boss',variant:'king',hp:7200,max:7200});}for(let d=0;d<4;d++)if(neighbor(s,d)>=0){const {x,y}=doorFramePoint(r,d);rect(x,y,d%2?29:80,d%2?70:35,'#101b1b');if(roomLocked(s,r))rect(x,y,d%2?20:80,d%2?70:20,'#895c46');drawDoorFrame(ctx,x,y,d%2,roomLocked(s,r),s.floor);}
 if(s.floors.length===6&&s.floor===5&&r.type==='boss'){for(let i=0;i<5;i++){rect(454+i*4,89+i*7,44-i*6,4,'#666b69');}rect(471,88,9,33,'#18201f');rect(486,109,14,8,'#18201f');rect(448,125,8,5,'#777a70');rect(499,122,6,8,'#777a70');text('7층 · 무너진 계단',480,76,'#96998f');if(r.relicOffers&&!r.relicClaimed){rect(463,148,34,24,'#b69854');text('보스 유물함',480,190,'#ead18d');}}
 if(r.hasChest){ctx.save();const chestPosition=objectPoint(r,true);ctx.translate(chestPosition.x-600,chestPosition.y-115);if(!environmentArtLoaded()){rect(583,95,34,24,r.chestUsed?'#4f4b36':'#b69854');rect(598,99,5,9,'#ead18d');}text(r.chestUsed?'빈 상자':'보물 상자',600,environmentArtLoaded()?53:76);ctx.restore();}


 ctx.save();const objectPosition=objectPoint(r);ctx.translate(objectPosition.x-480,objectPosition.y-115);
 if(['up','down','exit','fountain','treasure','shrine'].includes(r.type)||r.type==='boss'&&r.used&&s.floor<s.floors.length-1){if(!environmentArtLoaded())rect(453,85,54,43,'#151f21');if(r.type==='shrine'){if(!environmentArtLoaded())rect(465,88,30,38,r.used?'#50545a':'#9a88bb');text(r.used?'선택 완료 · '+(incantationInfo(r.incantationChoice)?.name||'신전의 축복·저주'):'신전의 축복·저주 · 입장 시 선택',480,environmentArtLoaded()?53:76);}else if(r.type==='fountain'){if(!environmentArtLoaded())rect(456,100,48,25,'#667c76');if(!environmentArtLoaded())rect(462,98,36,18,r.used?'#34423e':'#68b4ac');text(r.used?'메마른 샘':r.middleSanctuary?'순례자의 쉼터':'요정의 샘물',480,environmentArtLoaded()?53:76);}else if(r.type==='treasure'){if(!environmentArtLoaded())rect(463,95,34,24,r.used?'#4f4b36':'#b69854');if(!environmentArtLoaded())rect(478,99,5,9,'#ead18d');text(r.openingReliquary&&!r.relicClaimed?'선봉대 유물함':r.used?'빈 상자':'보물 상자',480,environmentArtLoaded()?53:76);}else{for(let i=0;i<5;i++)if(!environmentArtLoaded())rect(457+i*3,89+i*7,46-i*6,4,'#8a9380');text(r.relicOffers&&!r.relicClaimed?'유물함':r.type==='exit'?(s.key?'탈출구':'봉쇄된 출구'):r.type==='down'?(s.key&&returnStairsLocked(r)?'봉인된 하강 계단':'↓ '+s.floor+'층'):r.gate&&!r.used?'봉인된 8층 계단':'↑ '+(s.floor+2)+'층',480,environmentArtLoaded()?53:76);}}
 ctx.restore();
 if(typeof r.fountainReady==='boolean'){const point=fountainPoint(r);if(!environmentArtLoaded()){rect(point.x-27,point.y-10,54,27,'#151f21');rect(point.x-23,point.y-7,46,20,'#667c76');rect(point.x-18,point.y-8,36,17,r.fountainReady?'#68b4ac':'#34423e');}text(r.fountainReady?'결전 전 샘물':'메마른 샘',point.x,point.y-(environmentArtLoaded()?62:38),'#b7d5cf');}
 for(let d=0;d<4;d++){const n=neighbor(s,d);if(n>=0&&s.floors[s.floor][n].type==='shrine'&&!s.floors[s.floor][n].used)text('축복·저주 · 입장 시 선택',d===1?860:d===3?100:480,d===0?62:d===2?491:235,'#e4a4db',11);}
 const earlyProps=earlyRoomPropsReady(s);drawRoomDoorGlow(ctx,r,roomLocked(s,r));const geometry=roomGeometry(r);drawObstacles(ctx,r.obstacles,s.floor,earlyProps?drawEarlyPillar:null,plate?(geometry.footprint??geometry.frame):null,roomPlateTexture(plate),r);drawSealEngine(ctx,r);drawGuardHallDetails(ctx,s,r,sound.settings.reducedEffects);drawArchiveDetails(ctx,s,r,sound.settings.reducedEffects);drawPrismHallDetails(ctx,s,r,sound.settings.reducedEffects);drawInfestedHallDetails(ctx,s,r,sound.settings.reducedEffects);drawRoyalHallDetails(ctx,s,r,sound.settings.reducedEffects);drawInfernalHallDetails(ctx,s,r,sound.settings.reducedEffects);drawEnvironmentTorches(ctx,s,r,sound.settings.reducedEffects);drawReadableDoors(ctx,r,{floor:s.floor,locked:roomLocked(s,r),sealed:!!s.key&&returnDoorsLocked(r),plate,doors:[0,1,2,3].map(d=>neighbor(s,d)>=0)});if(earlyProps&&!plate)drawEarlyNorthWall(ctx,r,neighbor(s,0)>=0,roomLocked(s,r));for(let d=0;d<4;d++){const next=neighbor(s,d);if(next<0)continue;const at=doorFramePoint(r,d);const target=s.floors[s.floor][next],forkMark=!s.key&&r.type==="down"?expeditionForkMark(target,s.floor):null;if(forkMark)drawExpeditionForkSign(ctx,forkMark,at.x,at.y,d);if(target.poisonNest&&!s.key&&target.trialState!=='done')drawPoisonNestEntrance(ctx,at.x,at.y,d);if(target.crossbowGallery&&!s.key&&target.trialState!=='done')drawCrossbowGalleryEntrance(ctx,at.x,at.y,d);drawRemnantSealDoor(ctx,s,target,at.x,at.y,d%2,{northDoorHeight:d===0?plate?.northDoorHeight:undefined,reduced:sound.settings.reducedEffects});if(target.type==='shrine'&&!target.used&&!s.key)drawBlessingDoor(ctx,at.x,at.y,d%2,s.elapsed,sound.settings.reducedEffects);}if(s.floor!==8||!plate||s.key)drawInfernalAmbience(ctx,r.obstacles,s.floor,s.elapsed,sound.settings.reducedEffects,r);drawDemonGround(ctx,r,s.elapsed,sound.settings.reducedEffects);if(r.middleSanctuary&&!s.key){const at=objectPoint(r);drawMiddleSanctuary(ctx,at.x,at.y,!r.used,s.elapsed,sound.settings.reducedEffects);}drawObjectDetails(ctx,s,r,sound.settings.reducedEffects,transition);drawPoisonNestRoom(ctx,s,r,sound.settings.reducedEffects);drawCrossbowGallery(ctx,s,r,sound.settings.reducedEffects);if(utilityKeeperAvailable(s)){const at=utilityKeeperPoint(r);drawTrialKeeper(ctx,at.x,at.y,{trialState:"reward"},s.elapsed,sound.settings.reducedEffects);text("액티브",at.x,at.y-66,"#f2cea3",12);}drawFinalEscape(ctx,r,s.elapsed,sound.settings.reducedEffects);drawInteractionEffects(ctx,s,r,sound.settings.reducedEffects,{doorsLocked:roomLocked(s,r)});if(s.key)drawReturnSeal(ctx,r);
 if(r.allyZone){drawSoftField(ctx,r.allyZone.x,r.allyZone.y,r.allyZone.r,'#f2dc9b',.4);}
 drawWardenAwakening(ctx,r,sound.settings.reducedEffects);drawUltimateGround(ctx,r);drawXpDrops(ctx,s,r,sound.settings.reducedEffects);drawEssences(ctx,r,s.elapsed);drawMonsterStatusEffects(ctx,s,r,{reduced:sound.settings.reducedEffects});drawElites(ctx,r,s.elapsed,sound.settings.reducedEffects);drawElements(ctx,r,s.elapsed,sound.settings.reducedEffects);drawHazards(ctx,r,s.elapsed,sound.settings.reducedEffects);drawEnemyGroundTransitions(ctx,s,r,sound.settings.reducedEffects);drawOpenings(ctx,r,{skipKing:true});
 drawUpperLinks(ctx,r,s.elapsed);for(const e of r.enemies){drawHighFloorGround(ctx,e,r,{reduced:sound.settings.reducedEffects});drawEnemyMeleeGround(ctx,e,sound.settings.reducedEffects);drawBruteGround(ctx,e,s.elapsed,sound.settings.reducedEffects);drawUpperGround(ctx,e,s.elapsed,sound.settings.reducedEffects);drawCommanderGround(ctx,e,s.elapsed,sound.settings.reducedEffects);drawInfernalGround(ctx,e,sound.settings.reducedEffects);}
 r.enemies.forEach(e=>{if(e.chargeAngle!==undefined&&e.cd>=chargeProfile(e).duration){const q=chargeProfile(e),end=chargeLaneEnd(e,r.obstacles);drawEnemyBeam(ctx,e,end,{width:22,color:'#e2b16e',progress:1-(e.cd-q.duration)/q.warning,reduced:sound.settings.reducedEffects});}if(e.type==='ricochet'&&e.cd<.65){ctx.strokeStyle='#dd9973';drawSoftField(ctx,e.x,e.y,e.type==='boss'?43:26,'#dd9973',.4);}ctx.save();const contactFilter=combatImpactFilter(s,e,{reduced:sound.settings.reducedEffects,room:r});if(contactFilter)ctx.filter=contactFilter;applyOrdinaryPresentation(ctx,e,{reduced:sound.settings.reducedEffects});applyEnemyMeleePose(ctx,e,{reduced:sound.settings.reducedEffects});if(e.shadowBoss===1)ctx.filter="brightness(0.12) saturate(0)";if(e.variant!=='king'&&e.variant!=='commander'&&e.variant!=='demon'&&!upperTypes.includes(e.type)&&!infernalTypes.includes(e.type)&&e.variant!=='prism'&&e.type!=='brute'&&e.type!=='flower'&&e.type!=='minislime'&&e.variant!=='slime'){ctx.save();ctx.translate(e.x,e.y);ctx.scale(e.scale??1,e.scale??1);ctx.translate(-e.x,-e.y);sprite(e.x,e.y,e.type,e);ctx.restore();}drawUpper(ctx,e,s.elapsed,sound.settings.reducedEffects);drawCommander(ctx,e,s.elapsed,sound.settings.reducedEffects);drawDemon(ctx,e,s.elapsed,sound.settings.reducedEffects,false,r);drawReturnEnemy(ctx,e);if(e.poisonNestSide===undefined)drawInfernal(ctx,e,s.elapsed,sound.settings.reducedEffects);if(e.type==='brute')drawEnemyDetails(ctx,e,s);drawPoisonEnemy(ctx,s.key?{...e,escapeDepth:e.escapeDepth||1}:e,s.elapsed,r,{reduced:sound.settings.reducedEffects,actor:e});if(e.variant==='prism')drawPrism(ctx,s.key?{...e,escapeDepth:1}:e,r.obstacles,r.enemies,s.elapsed,{reduced:sound.settings.reducedEffects,actor:e});ctx.restore();drawRoamingEliteBadge(ctx,e,s.elapsed,sound.settings.reducedEffects);if(e.type==='chaser'){ctx.save();ctx.translate(e.x,e.y);drawChaserSweep(ctx,e,sound.settings.reducedEffects);ctx.restore();}drawPattern(ctx,e,s.elapsed,sound.settings.reducedEffects);drawRanged(ctx,e,r.obstacles,s.elapsed,sound.settings.reducedEffects,s.key);if(e.burn>0)rect(e.x-17,e.y-8,4,10,'#ed9a55');if(e.slow>0)rect(e.x+14,e.y-8,4,10,'#91d0e3');const healthY=e.y-(['ossuarySummoner','choirCantor'].includes(e.type)?59:e.type==='ossuaryMinion'?38:e.type==='pursuer'?79:e.variant==='demon'?demonHealthOffset(e):e.variant==='king'?83:e.type==='boss'?(!e.variant||e.variant==='warden'?wardenHealthOffset():52):e.type==='brute'?bruteHealthOffset():['chaser','archer','charger','scatter','ricochet','laser'].includes(e.type)?gruntHealthOffset():36)-(e.type==='brute'?bruteLift(e):e.attackPhase==='leap'?bossPose(e).lift:0);rect(e.x-15,healthY,30,3,'#131b1b');rect(e.x-15,healthY,30*Math.max(0,e.hp/e.max),3,s.key?'#d7766b':'#a7ad7b');});drawUltimateStructures(ctx,s,sound.settings.reducedEffects,{effects:fx});drawOverhaulEffects(ctx,s,sound.settings.reducedEffects);drawExpandedUtilityStates(ctx,s,{reduced:sound.settings.reducedEffects});if(mode==='play')drawRollTrail(ctx,s,drawRollHero,{reduced:sound.settings.reducedEffects,room:r});const guard=fx.findLast(f=>f.defenseStance&&f.t>0);if(mode==='journey-return'||s.roll||guard||s.player.hp<=0||sound.settings.reducedEffects||s.invulnerable<=0||Math.floor(s.invulnerable*20)%2===0){ctx.save();applyHeroPresentation(ctx,s.player,{reduced:sound.settings.reducedEffects});observeHeroRoll(s,s.elapsed);applyDefenseStancePose(ctx,s.player,guard);if(!drawRollHero(ctx,s))sprite(s.player.x,s.player.y,'player');ctx.restore();drawDefenseStance(ctx,s.player,guard,sound.settings.reducedEffects);}bullets.filter(b=>!b.enemy).forEach(b=>drawProjectile(ctx,b,s.elapsed,s.player,sound.settings.reducedEffects));drawPassives(ctx,s,sound.settings.reducedEffects,{structures:false});drawPlayerSkillStates(ctx,s,sound.settings.reducedEffects);drawCriticalSkillStates(ctx,s,r,sound.settings.reducedEffects);drawSpectralBlade(ctx,s,sound.settings.reducedEffects);if(s.player.actionStun>0){drawSoftField(ctx,s.player.x,s.player.y,25,'#ffe36d',.4);ctx.fillStyle='#fff0a0';ctx.font='13px Galmuri, monospace';ctx.textAlign='center';ctx.fillText('경직 '+s.player.actionStun.toFixed(1)+'초',s.player.x,s.player.y-heroStunOffset());}const compactEffects=touchControls.matches;readableEffects(fx,compactEffects,sound.settings.reducedEffects).forEach(f=>{if(f.turretMuzzle||f.defenseStance)return;if(drawIaidoEffect(ctx,f,{reduced:sound.settings.reducedEffects}))return;if(drawXpPickup(ctx,f,sound.settings.reducedEffects))return;if(!combatEffectVisible(f,sound.settings.reducedEffects))return;if(drawUtilityEffect(ctx,f,{reduced:sound.settings.reducedEffects,player:s.player}))return;if(drawPlayerBlast(ctx,f,sound.settings.reducedEffects))return;if(drawSynergyEffect(ctx,f,sound.settings.reducedEffects))return;if(drawBurst(ctx,f,sound.settings.reducedEffects))return;if(drawBlinkTrail(ctx,f))return;drawPrecisionBurst(ctx,f,sound.settings.reducedEffects);drawCriticalBurst(ctx,f,sound.settings.reducedEffects);if(drawSlashContact(ctx,f,sound.settings.reducedEffects))return;if(drawArrowImpact(ctx,f,sound.settings.reducedEffects))return;if(drawEnemyFeedback(ctx,f,{reduced:sound.settings.reducedEffects}))return;if(drawElementHit(ctx,f,sound.settings.reducedEffects))return;drawImpact(ctx,f);if(f.thunder){drawThunder(ctx,f);return;}if(f.text){drawHitFeedback(ctx,f);return;}ctx.strokeStyle=f.color;ctx.lineWidth=3;ctx.beginPath();if(f.slash){ctx.moveTo(f.x-16,f.y+14);ctx.lineTo(f.x+16,f.y-14);ctx.moveTo(f.x+8,f.y-16);ctx.lineTo(f.x+18,f.y-18);}else if(f.toX!==undefined){ctx.moveTo(f.x,f.y);ctx.lineTo(f.toX,f.toY);}else {drawSoftField(ctx,f.x,f.y,f.instant?f.r:f.r*(1-f.t),f.color,.5);return;}ctx.stroke();});drawCombatImpacts(ctx,s,{reduced:sound.settings.reducedEffects,room:r});drawTrialSeal(ctx,trialScene.current(s),{reduced:sound.settings.reducedEffects});drawHazardContours(ctx,r);drawSealEngineWarning(ctx,r,{reduced:sound.settings.reducedEffects,player:s.player});for(const e of r.enemies){drawHighFloorGround(ctx,e,r,{reduced:sound.settings.reducedEffects,outlineOnly:true});drawMeleeThreatContours(ctx,e);drawPursuerWarning(ctx,e,sound.settings.reducedEffects);drawSupportEffects(ctx,e,r,sound.settings.reducedEffects);drawUpperThreatContours(ctx,e,sound.settings.reducedEffects);}drawSkeletonWarnings(ctx,r,s.elapsed,sound.settings.reducedEffects,s.player);drawBossThreatContours(ctx,r,{reduced:sound.settings.reducedEffects});drawBossStateAccents(ctx,r,s.elapsed,bullets,{reduced:sound.settings.reducedEffects});bullets.filter(b=>b.enemy).forEach(b=>drawProjectile(ctx,b,s.elapsed,s.player,sound.settings.reducedEffects));drawCombatLabels(ctx,combatLabelsWithDamage(fx,damageNumberLabels(s,{compact:compactEffects,reduced:sound.settings.reducedEffects,room:r})),compactEffects);
 for(const e of r.enemies)if(e.shadowBoss===1){text('그림자 '+enemyName(e),e.x,e.y-66,'#dbc8e9',9);}for(const e of r.enemies)if(e.precisionHits>0&&e.precisionTime>0)text('◆'.repeat(e.precisionHits),e.x,e.y-(e.type==='boss'?63:46),'#f3d999',9);if(mode==='play'&&!paused)drawPrecisionAim(ctx,s,r,sound.settings.reducedEffects);drawSpellDetails(ctx,r,s.elapsed);drawRoomStory(ctx,s,r);drawNavigation(r);$('route').hidden=!s.key||s.status!=='playing';if(s.key){ctx.strokeStyle='#b74c4866';ctx.lineWidth=8;ctx.strokeRect(4,4,952,532);}
 $('potion').disabled=paused||s.potionCooldown>0||!s.player.potions||s.player.hp>=s.player.max;$('health').setAttribute('aria-label',`체력 ${s.player.hp}/${s.player.max}하트`);$('floor').textContent=`${s.floor+1}층 · ${floorName(s)}`;$('phase').textContent=s.practice?'BOSS PRACTICE / 보스 테스트':s.status==='won'?'THE ESCAPE / 탈출 완료':s.status==='dead'?'THE END / 도전 종료':s.key?(r.type==='exit'&&r.finalEscape&&!r.finalEscape.ready?'THE ESCAPE / 마지막 봉인':'THE FRENZY / 광폭 '+(s.floors.length-s.floor)+'단계'):'THE ASCENT / 탐험';$('health').textContent=healthDisplay(s.player)+(s.player.armor>0?(s.shield>0?' · ◈ '+Math.ceil(s.shield)+'초':' · ◈ 준비'):'');$('level').textContent=`LV ${s.player.level} · XP ${s.player.xp}/${xpRequired(s.player.level)}`;$('timer').textContent=timeString(s.elapsed);$('runFloor').textContent=`${s.floor+1}층 · ${floorName(s)}`;$('runClock').textContent=timeString(s.elapsed);$('runContext').hidden=false;$('objective').textContent=s.practice?(s.status==='playing'?'선택한 보스를 처치하세요 · ESC로 같은 빌드 재도전':'다시 도전하거나 다른 보스를 선택하세요.'):s.status==='won'?(s.bossLayoutVersion===1?STORY_COPY.returned:'탑의 봉인을 넘어 살아 돌아왔습니다.'):s.status==='dead'?'원정 기록에서 빌드와 피격 원인을 확인하세요.':r.gate&&!r.used&&!s.key?'두 문지기를 처치하고 왕좌의 봉인을 해제하세요.':(openingObjective(r)||(s.key?(returnSealText(r)||lateActObjective(s,r)||(r.type==='exit'&&finalEscapeRequired(s)?(r.finalEscape?(r.finalEscape.ready?'출구 개방 · 남은 적을 피해 탈출구로 가세요.':'봉인 개방까지 '+Math.ceil(finalEscapeDuration(r.finalEscape)-r.finalEscape.elapsed)+'초 버티세요.'):'열쇠로 마지막 봉인을 깨세요.'):'봉인 해제 · 1층 출구로 귀환하세요.')):remnantObjective(s,r)||lateActObjective(s,r)|| (r.relicOffers&&!r.relicClaimed?'유물을 선택하거나 유물함을 지나가세요.':s.floor===s.floors.length-1?'최상층 보스를 처치하고 열쇠를 획득하세요.':s.floor%2?(s.floors[s.floor].some(r=>r.type==='boss'&&r.used)?'열린 계단을 찾아 위층으로 올라가세요.':'보스를 처치하고 위층 계단을 여세요.'):'위층 계단을 탐색하세요.')));if(!touchControls.matches)$('potion').textContent=s.potionCooldown>0?`물약 ${s.potionCooldown.toFixed(1)}초`:`물약 ${s.player.potions}${touchControls.matches?'': ' · Q'}`;$('skill').hidden=mode==='title'||!ultimateUnlocked(s.player);$('skill').disabled=wardenArriving(s)||s.skill>0||s.player.actionStun>0;$('dodge').disabled=wardenArriving(s)||!rollInputAvailable(s)||s.player.actionStun>0;if(!touchControls.matches)$('skill').textContent=s.skill>0?`${s.player.evolutions?.ultimate==='turret'?'석궁':'화살비'} ${s.skill.toFixed(1)}s`:((s.player.evolutions?.ultimate==='turret'?'석궁':'화살비')+(touchControls.matches?'':' · F'));if(!touchControls.matches)$('dodge').textContent=slashRank(s.player)?`${rollAction(s.player).name} · ${rollCharges(s)}/${slashRank(s.player)}${rollCharges(s)?'':` · ${s.dodge.toFixed(1)}s`}`:s.dodge>0?`${rollAction(s.player).name} ${s.dodge.toFixed(1)}s`:(rollAction(s.player).name+' · SPACE');let i=interaction();$('interact').hidden=!i||paused;if(i)$('interact').textContent=i[0]+(touchControls.matches?'':' · E');
 const utilityStatus=utilityGuide(s,{paused});$('utility').hidden=!s.player.utility;$('utility').disabled=paused||!utilityStatus.ready;$('utility').title=utilityStatus.label;$('utility').setAttribute('aria-label',utilityStatus.label);if(!touchControls.matches)$('utility').textContent=utilityStatus.name+' · '+utilityStatus.short+' · G';
 updateMobileActions(s,{paused,utilityStatus});
}

function drawCanvasHUD(){
 const transition=journey.current(s);
 if(!s||mode.startsWith('entrance')||mode==='floor-loading'||mode==='journey-descent'&&transition&&(!transition.ready||transition.elapsed<DESCENT_REVEAL_AT))return;
 const previous=ctx;ctx=roomStage.hudContext;
 try{const r=room();
 if(s.key&&returnSealText(r))text(returnSealText(r),480,42,'#e5bb89',12);
 if(!s.key&&r.enemies.length&&r.type!=='boss')text('출구 봉쇄 · 남은 적 '+r.enemies.filter(e=>e.hp>0).length,480,42,'#e59d91',12);
 drawRemnantProgress(ctx,s,r,sound.settings.reducedEffects);
 const boss=r.enemies.find(e=>e.type==='boss'&&!e.summoned&&e.shadowBoss!==1);
 if(boss?.variant==='prism'){
  const status=prismStatus(boss,r.enemies),left=status.remaining,count=status.count;
  rect(350,43,260,5,'#252532');rect(350,43,260*Math.max(0,1-left/PRISM_SUMMON.interval),5,'#c6a1ef');
  text(count>=3?'소환 대기 · 정예 3/3':'정예 소환 '+left.toFixed(1)+'초 · '+count+'/3',480,61,'#d8b8ee',10);
  text(status.shielded?'보호막 활성 · 받는 피해 ⅓ · 수호자 처치 필요':'보호막 해제 · 정상 피해',480,77,status.shielded?'#e4b6ff':'#bce7b5',11);
 }
 if(boss){
  rect(280,27,400,7,'#182120');rect(280,27,400*bossHealth(r).ratio,7,'#b67864');
  drawBossHealthLoss(ctx,fx,boss);
  if(!drawLateBossPhase(ctx,boss,r)){
   let title='녹슨 탑의 파수꾼';
   if(boss.variant==='demon'){
    title=(r.demon.remnantVersion===1?'봉인의 잔해 · ':'대악마의 신체 · ')+r.demon.phase+'단계';
    text((boss.remnantVersion===1?enemyName(boss):demonPartName(boss.part)),480,48,'#e9bddd',10);
   }else if(boss.variant==='slime')title='독성 군체 · 남은 분열체 '+r.enemies.filter(e=>e.type==='boss').length;
   else if(boss.variant==='prism')title='프리즘의 수호자';
   text(title,480,20,'#d6bfa1',11);
  }
 }
 }finally{ctx=previous;}
}

function dispatch(action){
 if(bossRewardReveal.active()){if(action==='pause'){skipBossClear(s);syncBossRewardReveal();}return;}
 if(mode.startsWith('escape')){if(action==='pause')finishEscape();return;}
 if(mode.startsWith('journey')){if(action==='pause')pause();return;}
 if(wardenArriving(s)&&['dodge','skill','utility','potion','interact'].includes(action))return;
 if(mode==='utility'&&utilityRoulette?.spinning){if(action==='pause')utilityRoulette.skip();return;}if(mode.startsWith('trial-')){if(action==='pause')finishTrialScene(true);return;}if(mode==='floor-loading')return;
 if(mode==='rank-start'||['main','level','evolution'].includes(mode))return;
 if(action==='pause'){if(mode==='bag')closeBuild();else if(['pause','shrine','relic-details'].includes(mode))resume();else pause();return;}
 if(action==='help'){showInfo('help');return;}
 if(action==='bag'){if(mode==='bag')closeBuild();else bag();return;}
 if(paused||!s)return;({potion,skill,utility,dodge,interact})[action]?.();
}
for(const id of ['bag','pause'])button(id,()=>dispatch(id));
for(const id of ['potion','skill','utility','dodge','interact'])bindCombatAction($(id),()=>dispatch(id));
button('help',()=>showInfo('help'));
button('settings',settingsPanel);
function backgroundPause(){if(storyReplay&&mode.startsWith('entrance-story')){storyHeld=true;if($('storyPause'))$('storyPause').textContent='계속 보기';return;}if(mode.startsWith('escape')){finishEscape();return;}if(!s||s.status!=='playing')return;if(!paused||mode.startsWith('entrance')||mode.startsWith('journey')||mode.startsWith('trial-')||mode==='utility')pause('다른 화면으로 전환되어 자동으로 멈췄습니다.');else save();input.reset();}
window.addEventListener('blur',backgroundPause);document.addEventListener('visibilitychange',()=>{if(document.hidden)backgroundPause();});
window.addEventListener('pagehide',()=>{if(mode.startsWith('escape'))finishEscape();journey.cancel();trialScene.cancel();descentFrame=null;entrance.cancel();renderEntrance=null;save();lease.release();});
window.addEventListener('pageshow',e=>{if(e.persisted){stop('pause');title();}});
document.addEventListener('spirebound:orientation',e=>{if(!e.detail.blocked)return;if(storyReplay&&mode.startsWith('entrance-story')){title();return;}if(mode.startsWith('escape')){finishEscape();return;}input.reset();if(!paused||mode.startsWith('entrance')||mode.startsWith('journey')||mode.startsWith('trial-')||mode==='utility')pause('가로로 돌려주세요. 전투와 기록 시간이 멈췄습니다.');});
document.addEventListener('spirebound:menu',e=>{
 if(mode.startsWith('escape')){e.preventDefault();finishEscape();return;}
 if(!s||s.status!=='playing')return;e.preventDefault();if(mode==='play'||mode==='utility'||mode.startsWith('entrance')||mode.startsWith('journey')||mode.startsWith('trial-'))pause();
 if(mode!=='pause'||$('mobileMenuBag'))return;
 const extra=document.createElement('div');extra.className='mobile-menu-tools';extra.innerHTML='<button id="mobileMenuBag">가방</button>'+(document.fullscreenEnabled?'<button id="mobileMenuFullscreen">전체 화면 전환</button>':'')+(!$('route').hidden?'<button id="mobileMenuRoute">귀환 경로 전환</button>':'');
 $('overlay').querySelector('.panel')?.append(extra);button('mobileMenuBag',bag);button('mobileMenuFullscreen',()=>$('fullscreen').click());button('mobileMenuRoute',()=>$('route').click());
});
window.addEventListener('resize',()=>{if(storyReplay&&mode.startsWith('entrance-story')){title();return;}if(mode.startsWith('escape')){finishEscape();return;}if(!paused||mode.startsWith('entrance')||mode.startsWith('journey')||mode.startsWith('trial-')||mode==='utility')pause(mobilePortrait()?'가로로 돌려주세요. 전투와 기록 시간이 멈췄습니다.':'화면 크기가 변경되어 멈췄습니다.');});
setInterval(()=>lease.heartbeat(),3000);
window.addEventListener('error',()=>{if(s&&s.status==='playing'){stop('error');save();panel('<h2>문제가 발생했습니다</h2><p>진행을 멈췄습니다. 진단 기록을 받은 뒤 새로고침해 이어갈 수 있습니다.</p><button id="export">진단 기록 받기</button>');button('export',exportReport);}});
function frame(now){const rewardWasHeld=bossRewardReveal.active();const elapsed=(now-last)/1000,presentation=mode.startsWith('journey')||mode.startsWith('entrance')||mode.startsWith('escape')||mode.startsWith('trial-');last=now;
 if(mode==='utility'&&utilityRoulette?.spinning){if(document.hidden||elapsed>1)pause('추첨 연출이 중단되었습니다. 저장된 결과로 이어집니다.');else utilityRoulette.tick(elapsed);}
 if(mode.startsWith('escape')){if(document.hidden||elapsed>1||mode==='escape-loading'&&now-escapeArmed>=800)finishEscape();else{const before=escapeScene.time(s),done=escapeScene.advance(s,elapsed),after=escapeScene.time(s);if(done)finishEscape();else if(mode==='escape'){try{for(const [at,cue] of ESCAPE_CUES)if(before<at&&after>=at)sound.play(cue);renderEscape?.(after);}catch{finishEscape();}}}}
 if(mode.startsWith('trial-')){if(document.hidden||elapsed>1)pause('시련 연출이 중단되었습니다. 계속 탐험으로 돌아가세요.');else{fx=fx.filter(f=>{if(f.enemyFeedback==='death')f.t-=Math.min(elapsed,.1);return f.t>0;});if(trialScene.advance(s,elapsed))finishTrialScene();}}
 if(mode.startsWith('journey')&&journey.current(s)&&!document.hidden){if(elapsed>1)pause('화면 응답이 지연되어 멈췄습니다.');else{const token=journey.current(s),done=journey.advance(s,elapsed);if(token.kind==='return')fx=fx.filter(f=>{if(f.enemyFeedback==='death')f.t-=Math.max(0,Math.min(elapsed,.1));return f.t>0;});if(done)finishJourney();}}
 if(mode==='entrance-story'&&renderStory&&!document.hidden&&!storyHeld){if(elapsed>1){storyHeld=true;$('storyPause').textContent='계속 보기';}else{opening.time=Math.min(STORY_SECONDS,opening.time+Math.max(0,elapsed));renderStory(opening.time);if(opening.time>=STORY_SECONDS)completeStory();}}
 if(mode==='entrance'&&renderEntrance&&!document.hidden){if(elapsed>1)pause('화면 응답이 지연되어 멈췄습니다.');else{const before=entrance.time(s),done=entrance.advance(s,elapsed),after=entrance.time(s);for(const [at,cue] of ENTRANCE_CUES)if(before<at&&after>=at)sound.play(cue);renderEntrance(after);if(done)finishEntrance();}}
 $('notice').hidden=!!bossDialogue?.lines.length;
 if(toastTime>0&&!document.hidden&&!$('notice').hidden&&!$('overlay').firstElementChild){toastTime-=Math.min(elapsed,.25);if(toastTime<=0)$('notice').textContent='';}
 if(!paused&&!presentation){if(elapsed>1){pause('화면 응답이 지연되어 자동으로 멈췄습니다.');}else{accumulator+=elapsed;while(accumulator>=1/60&&!paused){update(1/60);accumulator=Math.max(0,accumulator-1/60);}}}
 const clearActive=!document.hidden&&elapsed<=1&&(['play','level','main','evolution','utility','relic','journey-return'].includes(mode)||mode==='result'&&!!s?.practice);advanceBossClear(s,s?room():null,elapsed,clearActive);
 syncBossRewardReveal();if(clearActive)for(const cue of takeBossClearCues(s))sound.play(cue);
 if(clearActive&&rewardWasHeld&&bossRewardReveal.active()){
  fx=fx.filter(f=>{if(f.enemyFeedback==='death')f.t-=Math.min(.1,elapsed);return f.t>0;});
  advanceDamageNumbers(s,room(),Math.min(.1,elapsed));
 }
 roomStage.begin();draw();drawCanvasHUD();drawJourney();
 if(s?.status==='playing'&&mode==='play')drawKingResurrection(ctx,room().enemies,{reduced:sound.settings.reducedEffects});
 if(clearActive)drawBossClear(ctx,s,s?room():null,{reduced:sound.settings.reducedEffects,combatActive:!!s&&(room().enemies.some(e=>e.hp>0)||s.projectiles.some(b=>b.enemy))});
 if(s?.status==='playing'&&mode==='play'){
  enemyChatter?.draw(ctx,{compact:touchControls.matches,scripted:!!bossDialogue?.lines.length||bossClearState(s)?.age<BOSS_CLEAR_DURATION});
  bossDialogue?.draw(ctx,{compact:touchControls.matches});
 }
 const activeWorld=!!s&&mode==='play'&&!paused,reduced=sound.settings.reducedEffects;
 const offsets=[activeWorld?wardenShake(room(),reduced):{x:0,y:0},collapseShake(journey.current(s),reduced),activeWorld?combatImpactShake(s,{reduced,room:s?room():null}):{x:0,y:0},clearActive?bossClearShake(s,{reduced}):{x:0,y:0}];
 roomStage.present({wide:!!s&&touchControls.matches&&!mobilePortrait(),room:s?room():null,offset:{x:offsets.reduce((n,p)=>n+p.x,0),y:offsets.reduce((n,p)=>n+p.y,0)}});
 renderTitleScene?.(now);requestAnimationFrame(frame);
}
title();requestAnimationFrame(frame);

function evolutionPanel(){
 const key=pendingEvolution(s.player);if(!key)return;
 stop('evolution');save();
 const options=evolutions[key],cards=options.map((e,i)=>{
  const tip=buildPlaystyleTip(key,e.id);
  return '<button class="skill-'+skillGrade(key)+'" id="evolve'+i+'">'+skillIconMarkup(key+':'+e.id)+'<b>'+e.name+'</b><span>'+e.description+'</span>'+(tip?'<span>'+tip+'</span>':'')+'</button>';
 }).join('');
 panel('<small>EVOLUTION</small><h2>'+(skills.find(k=>k.id===key)?.name||'화살비')+' · 분기 선택</h2><p>이번 도전 동안 한 가지 방식을 선택합니다. 추가 스킬 포인트는 소모하지 않습니다.</p><div class="cards">'+cards+'</div>');
 options.forEach((e,i)=>button('evolve'+i,()=>{if(chooseEvolution(s.player,key,e.id)){save();resume();}}));
}
function utilitySaveError(){
 panel('<small>ACTIVE DRAW</small><h2>추첨 저장을 완료하지 못했습니다</h2><p>'+escapeHtml(saveError||'저장 공간 상태를 확인하세요.')+'</p><p>같은 후보와 결과를 유지합니다. 저장을 다시 시도해 주세요.</p><button id="utilitySaveRetry" class="primary">저장 다시 시도</button><button id="utilitySaveReport">진단 기록 받기</button>');
 button('utilitySaveRetry',utilityPanel);button('utilitySaveReport',exportReport);
}
function utilityPanel({celebrate=false}={}){
 stop('utility');const draft=s.utilityDraft;
 if(!draft){utilitySavePending=false;resume();return;}
 utilitySavePending=draft.status==='claimed';
 if(!save()){utilitySaveError();return;}
 if(draft.status==='claimed'){utilitySavePending=false;resume();return;}
 const reduced=sound.settings.reducedEffects||matchMedia('(prefers-reduced-motion:reduce)').matches;
 panel(utilityRouletteMarkup(s,{reduced}));
 const host=$('overlay').querySelector('.utility-roulette');
 host.parentElement.classList.add('utility-panel');
 host.classList.toggle('is-revealing',celebrate);
 host.querySelector('#utilityDrawStart,#utilityDrawClaim').focus({preventScroll:true});
 utilityRoulette=createUtilityRoulette(host,{draft,reduced,onFinish:()=>{
  if(mode==='utility'&&s.utilityDraft===draft&&host.isConnected){sound.play('utilityDrawWin');utilityPanel({celebrate:true});}
 }});
 for(const card of host.querySelectorAll('button[data-utility-card]'))card.addEventListener('click',()=>{
  const previousWinner=draft.winner;
  if(mode!=='utility'||s.utilityDraft!==draft||draft.status!=='prepared'||!revealUtilityDraft(s,Number(card.dataset.utilityCard)))return;
  if(!save()){draft.winner=previousWinner;draft.status='prepared';utilityRoulette=null;utilitySaveError();return;}
  sound.play('utilityDrawFlip');utilityRoulette.start();
 });
 button('utilityDrawSkip',()=>utilityRoulette?.skip());
 button('utilityDrawClaim',()=>{
  if(mode!=='utility'||s.utilityDraft!==draft||!claimUtilityDraft(s))return;
  utilitySavePending=true;
  if(!save()){utilityRoulette=null;utilitySaveError();return;}
  utilitySavePending=false;sound.play('reward');resume();
 });
}
document.addEventListener('keydown',event=>{
 if(mode!=='utility'||!utilityRoulette?.spinning||!['Escape',' '].includes(event.key))return;
 event.preventDefault();event.stopImmediatePropagation();if(!event.repeat)utilityRoulette.skip();
},true);
function rewardPanel(){
 const offers=prepareTrialLoot(s);
 if(!offers.length)return;
 stop('reward');save();panel(trialRewardMarkup(s.player,previewTrialLoot(s,offers),-1,{poisonNest:!!room().poisonNest,crossbowGallery:!!room().crossbowGallery}));
 let selected=-1;
 const confirm=$('claimTrialReward');
 offers.forEach((_,i)=>button('reward'+i,()=>{
  if(selected>=0)$('reward'+selected).setAttribute('aria-pressed','false');
  selected=i;$('reward'+i).setAttribute('aria-pressed','true');confirm.disabled=false;
 }));
 button('claimTrialReward',()=>{
  if(!claimTrialLoot(s,selected))return;
  notifyRelicLoot();save();resume();
 });
 button('laterReward',resume);
}
function eventPanel(){stop('event');save();panel('<h2>시련의 기록관</h2><p>시련에 도전할 테요? 이겨 돌아오면 보상 하나를 드리겠소.</p><div class="cards">'+eventOptions.map((e,i)=>'<button id="event'+i+'" '+(canChooseEvent(s,e.id)?'':'disabled')+'><b>'+(e.id==='trial'?'시련 시작':e.name)+'</b><span>'+e.description+'</span></button>').join('')+'</div><button id="leaveEvent">그냥 지나간다</button>');eventOptions.forEach((e,i)=>button('event'+i,()=>{if(e.id==='supply'){supplyPanel();return;}if(chooseEvent(s,e.id)){emitInteraction(s,'pact',room(),{x:s.player.x,y:s.player.y,choice:e.id});if(e.id==='trial'){showTrialScene('entry');return;}save();resume();}}));button('leaveEvent',resume);}
function routePanel(){
 if(!s?.key||s.status!=='playing')return;
 stop('route');save();
 const paths=returnRoutes(s),rooms=s.floors[s.floor];
 const options=['short','safe'].map((key,i)=>{
  const path=paths[key],{moves,sealed,engine,high}=returnRouteSummary(rooms,path);
  const title=key==='short'?'최단 경로':'위험 회피 경로';
  const selected=key===(s.routePreference||'short'),direction=returnPathDirection(path);
  const next=direction<0?'':returnArrows[direction]+' '+returnDoorNames[direction];
  const detail=path.length?
   moves+'번 이동 · 봉인 '+sealed+'곳 · 기관 '+engine+'곳 · 위험 방 '+high+'개':
   '방문한 방만으로 연결되지 않음';
  return '<button id="path'+i+'" '+(path.length?'':'disabled')+'><b>'+title+(selected?' · 선택 중':'')+'</b><br>'+detail+(next?'<br>'+next:'')+'</button>';
 });
 panel('<small>RETURN ROUTES</small><h2>귀환 경로</h2><p>방문한 방을 기준으로 아직 풀리지 않은 봉인과 가동 중인 기관을 표시합니다.<br>지도에서 금색 점은 다음 방입니다. 문이 잠겨 있으면 봉인을 먼저 푸세요. 미사용 샘물은 ~ 표시입니다.</p>'+options.join('')+'<button id="leaveRoute">돌아가기</button>');
 ['short','safe'].forEach((key,i)=>button('path'+i,()=>{s.routePreference=key;save();resume();}));
 button('leaveRoute',resume);
}
button('route',routePanel);

function relicPanel(){const r=room();stop('relic');save();panel(relicSelectionMarkup(s,r));$('overlay').firstElementChild.classList.add('relic-panel');let consumed=false;r.relicOffers.forEach((id,i)=>button('relic'+i,()=>{if(consumed)return;if(claimRelic(s,id)){consumed=true;relicBanner.show(s,r,id);sound.play('reward');save();resume();}}));button('skipRelic',()=>{if(consumed)return;if(claimRelic(s,'skip')){consumed=true;save();resume();}});}
function relicDetails(){if(!s||s.status!=='playing'||paused)return;stop('relic-details');save();panel('<small>RELIC COLLECTION</small><h2>보유 유물 '+ownedRelics(s.player).length+'</h2>'+ownedRelicMarkup(s)+(s.key?'<p>1층 탈출 열쇠 · 1층 입구로 돌아가세요.</p>':'')+'<button id="closeRelics">탐험 재개</button>');button('closeRelics',resume);}
function bestiaryPanel(){
 const fromBuild=mode==='bag';if(fromBuild)buildWindow?.remember();const back=fromBuild?()=>{stop('bag');bag();}:mode==='title-records'?titleRecords:mode==='title'?title:mode==='result'?resultPanel:pause;
 stop('bestiary');panel(bestiaryMarkup());const dialog=$('overlay').firstElementChild;dialog.classList.add('bestiary-panel');mountBestiary(dialog,back);
}
function journalPanel(){if(!s||mode==='level')return;const fromBuild=mode==='bag';if(fromBuild)buildWindow?.remember();stop('journal');if(s.status==='playing')save();panel(journalMarkup(s));renderJournalPortraits($('overlay'));button('closeJournal',()=>{if(fromBuild){stop('bag');bag();}else if(s.status==='playing')pause();else resultPanel();});}

function mainPanel(){
 stop('main');const offers=mainChoices(s);save();const choices=offers.map(id=>skills.find(k=>k.id===id));
 panel(draftMarkup(s,choices,true));mountDraft($('overlay').firstElementChild);
 button('rerollMain',()=>{if(rerollMain(s)){save();mainPanel();}});
 offers.forEach(id=>button('main-'+id,()=>{if(mode==='main'&&chooseMain(s,id)){save();resume();}}));
}


function practiceMenu(){stop('practice');panel('<small>BOSS PRACTICE</small><h2>보스 테스트</h2><p>10레벨 · 주력 3레벨 + 보조 7포인트<br>유물 3~5개 · 정수 3~5개 · 물약 3개<br>일반 도전 저장과 기록은 유지됩니다. 테스트는 새로고침 시 종료됩니다.</p><label>보스 <select id="practiceBoss">'+practiceBosses.map(b=>'<option value="'+b.id+'">'+b.name+'</option>').join('')+'</select></label><br><label>메인 기술 <select id="practiceMain">'+mainSkills.map(id=>'<option value="'+id+'">'+skills.find(k=>k.id===id).name+'</option>').join('')+'</select></label><br>'+practicePresetMarkup('random')+'<br><button id="rollPractice">빌드 생성</button><button id="practiceBack">입구로</button>');button('rollPractice',()=>practicePreview($('practiceBoss').value,$('practiceMain').value,undefined,$('practicePreset').value));button('practiceBack',title);}
function practicePreview(boss,main,phase=boss==='demon'?'whole':undefined,preset='random',seed){
 practiceDraft=createPractice(boss,main,seed,phase,preset);
 stop('practice');
 const {player:p,practice:cfg}=practiceDraft;
 panel('<small>TEST BUILD</small><h2>'+practiceBosses.find(b=>b.id===boss).name+'</h2>'+
  practicePresetMarkup(preset)+(boss==='demon'?remnantPracticePhaseMarkup(phase):'')+
  '<p>빌드 유형을 바꾸면 같은 시드의 유물·정수를 유지합니다.</p>'+
  '<div class="guide"><p>'+skills.filter(k=>p[k.id]).map(k=>k.name+' '+p[k.id]).join(' · ')+
  '</p><p>분기 · '+evolutionSummary(p)+'</p><p>유물 · '+ownedRelics(p).map(id=>relicInfo(id).name).join(' · ')+
  '</p><p>정수 · '+Object.entries(p.essenceCounts||{}).map(([id,n])=>essenceInfo(id).name+' ×'+n).join(' · ')+
  '</p><p>체력 '+p.max+' · 기본 공격력 '+p.damage+'</p></div>'+
  '<button id="launchPractice">전투 시작</button><button id="rerollPractice">새 시드로 뽑기</button><button id="choosePractice">보스 다시 선택</button>');
 $('practicePreset').onchange=e=>{
  practicePreview(boss,main,phase,e.target.value,cfg.seed);
  $('practicePreset').focus();
 };
 const selector=$('practicePhase');
 if(selector)selector.onchange=()=>{
  practicePreview(boss,main,selector.value,preset,cfg.seed);
  $('practicePhase').focus();
 };
 button('launchPractice',()=>launchPractice(practiceDraft));
 button('rerollPractice',()=>practicePreview(boss,main,phase,preset));
 button('choosePractice',practiceMenu);
}
function launchPractice(run){s=run;ensureMetrics(s);resetTransient();enterRoom(s);resume();save();toast('보스 테스트 시작 · ESC로 재도전 가능');}
function practicePause(){const cfg=s.practice;panel('<h2>보스 테스트 일시정지</h2><p>일반 도전 저장은 유지됩니다.</p><button id="resumePractice">계속 전투</button><button id="retryPractice">같은 빌드 재도전</button><button id="newPractice">빌드 바꾸기</button><button id="endPractice">입구로</button>');button('resumePractice',resume);button('retryPractice',()=>launchPractice(createPractice(cfg.boss,cfg.main,cfg.seed,cfg.phase,cfg.preset)));button('newPractice',()=>practicePreview(cfg.boss,cfg.main,cfg.phase,cfg.preset,cfg.seed));button('endPractice',title);}
function practiceResult(){stop('result');const cfg=s.practice;panel('<small>BOSS PRACTICE</small><h2>'+ (s.status==='won'?'보스 격파!':'테스트 종료')+'</h2><p>'+timeString(s.elapsed)+' · 받은 피해 '+(s.metrics?.damageTaken||0)+'하트</p>'+(s.status==='dead'?deathSummaryMarkup(s):'')+'<button id="retryPractice">같은 빌드 재도전</button><button id="newPractice">빌드 바꾸기</button><button id="choosePractice">보스 다시 선택</button><button id="endPractice">입구로</button>');button('retryPractice',()=>launchPractice(createPractice(cfg.boss,cfg.main,cfg.seed,cfg.phase,cfg.preset)));button('newPractice',()=>practicePreview(cfg.boss,cfg.main,cfg.phase,cfg.preset,cfg.seed));button('choosePractice',practiceMenu);button('endPractice',title);}

function supplyPanel(){
 const ids=ownedRelics(s.player).filter(id=>id!=='windSeal');
 panel('<small>RELIC EXCHANGE</small><h2>바람의 인장 교환</h2><p>교환할 유물 하나를 선택하세요. 선택한 유물과 그 효과를 잃습니다.<br>바람의 인장: 20처치마다 1하트 회복</p><div class="cards">'+ids.map((id,i)=>'<button id="tradeRelic'+i+'">'+relicIconMarkup(id)+'<b>'+relicInfo(id).name+'</b><span>'+relicInfo(id).description+' → 바람의 인장으로 교환</span>'+relicPreviewMarkup(s.player,'windSeal',id)+'</button>').join('')+'</div><button id="cancelTrade">취소</button>');
 ids.forEach((id,i)=>button('tradeRelic'+i,()=>{if(chooseEvent(s,'supply',id)){emitInteraction(s,'pact',room(),{x:s.player.x,y:s.player.y,choice:'supply'});relicBanner.show(s,room(),'windSeal');save();resume();}}));button('cancelTrade',eventPanel);
}
