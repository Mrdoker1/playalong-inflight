import{i as l}from"./injectStyle-DTyQPmCx.js";import{i as c,a as L,I as R}from"./icons-DCiUCEtO.js";const o=e=>{const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild},h=e=>`font-family:var(--type-${e}-family);font-weight:var(--type-${e}-weight);font-size:var(--type-${e}-size);line-height:var(--type-${e}-line);letter-spacing:var(--type-${e}-tracking);text-transform:var(--type-${e}-case)`,v='<span class="c-key"><svg class="c-key__tri" viewBox="0 0 25 30" fill="none" aria-hidden="true"><path d="M12.5 4 L22 26 L3 26 Z" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg></span>',k='<span class="c-key"><svg class="c-key__tri" viewBox="0 0 25 30" fill="none" aria-hidden="true"><path d="M12.5 26 L3 4 L22 4 Z" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg></span>';l("css-c-game",`
/* A game panel: the dark-80 slab every readout sits on */
.c-panel { box-sizing: border-box; border-radius: var(--tv-radius-l); background: var(--tv-transparent-dark-80);
  border: 1px solid var(--tv-border-white-20); display: flex; align-items: center; }

/* Box Content — the readout inside a Score or Status box */
.c-boxc { display: flex; align-items: center; gap: 16px; height: 38px; }
.c-boxc__n { ${h("game-m")}; color: var(--tv-game-ui-yellow); white-space: nowrap; }
.c-boxc__word { ${h("game-s")}; color: var(--tv-base-light); white-space: nowrap; }
/* The question counter binds no text style in Figma: raw 32 and 40, Roboto
   Condensed like the rest of the game layer. Reproduced rather than snapped to
   Game/S and Game/M, which are 32/38 and 40/38 — close but not the same. */
.c-boxc__q { font-family: var(--type-game-s-family); font-weight: var(--type-game-s-weight);
  font-size: 32px; line-height: 38px; text-transform: uppercase; color: var(--tv-base-light);
  white-space: nowrap; }
.c-boxc__of { font-family: var(--type-game-m-family); font-weight: var(--type-game-m-weight);
  font-size: 40px; line-height: 38px; text-transform: uppercase;
  color: var(--tv-game-ui-yellow); white-space: nowrap; }
/* The track is TV/Transparent/White 10, not Button/Secondary -- read off the
   Score Box's Timer variant and the Card Sharks Question, 2026-12-02. It was
   drawn blue, which on a near-black panel is the loudest thing in the box. */
.c-boxc__bar { height: 16px; border-radius: var(--tv-radius-m); background: var(--tv-transparent-white-10);
  overflow: hidden; display: block; flex: none; }
/* display:block matters: the fill is a span, and height:100% does nothing on an
   inline box — which is why the bar looked empty. */
.c-boxc__fill { display: block; height: 100%; background: var(--gradient-tv-button-primary); }
.c-boxc__fill--out { background: var(--gradient-tv-status-failure); }

/* Score Box */
.c-scorebox { width: 364px; height: 86px; padding: 24px 40px; justify-content: center; }
.c-strikes { display: flex; gap: 24px; }

/* Status Box */
.c-statusbox { width: 1704px; height: 122px; padding: 0 40px; gap: 32px;
  justify-content: space-between; }
.c-statusbox__side { display: flex; align-items: center; gap: 8px; white-space: nowrap; }
.c-statusbox__banner { flex: 1; height: 122px; display: grid; place-items: center;
  ${h("game-l")}; color: var(--tv-base-light); }
.c-statusbox__banner--complete { background: var(--gradient-tv-status-round-complete); }
.c-statusbox__banner--win  { background: var(--gradient-tv-status-you-win); }
.c-statusbox__banner--lose { background: var(--gradient-tv-status-you-lose); }

/* Keys — the remote keys drawn on screen. The skirt that makes them read as
   keycaps is an INNER shadow with no blur, offset 0 -6: a hard 6px band of
   #00000040 along the bottom inside edge. */
.c-key { width: 64px; height: 64px; flex: none; border-radius: var(--tv-radius-s);
  background: var(--tv-base-light); box-shadow: inset 0 -6px 0 var(--black-25);
  display: grid; place-items: center; ${h("heading-l")}; color: var(--tv-base-black); }
/* The triangle is TV/Base/BLACK, not Base/Dark -- read off Keys 3750:15653,
   2026-12-01, where the 25 x 30 vector fills TV/Base/Black. Base/Dark moved to
   Midnight with the redesign, so the arrows came out blue on a white key. */
.c-key__tri { width: 25px; height: 30px; display: block; color: var(--tv-base-black);
  margin-bottom: 4px; }

/* Higher / Lower Button */
.c-hl { width: 338px; height: 100px; box-sizing: border-box; border-radius: var(--tv-radius-m);
  display: flex; align-items: center; gap: 24px; padding: 20px 32px;
  background: var(--tv-base-neutral); border: 1px solid var(--tv-border-white-20);
  ${h("game-m")}; color: var(--tv-base-light); }
/* Focus keeps the Base/Neutral plate and adds the 6 cyan ring -- it does NOT
   take the primary gradient, which is what it was doing here. Selected is the
   one that fills, in TV/Base/Light. Read off 3749:15334, 2026-12-01. */
.c-hl--focus     { box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }
.c-hl--selected  { background: var(--tv-base-light); color: var(--tv-base-black); }
/* Selected is a WHITE button, so a white key disappears into it. In the file
   the Keys instance is bound to TV/Text/Primary on this state and on no other
   -- read off all ten variants of 3749:15334 on 2026-12-02. The skirt stays
   Black 25%, which over Midnight/200 gives the darker lip the frame shows. */
.c-hl--selected .c-key { background: var(--tv-text-primary); }
.c-hl--correct   { background: var(--gradient-tv-status-success); }
.c-hl--incorrect { background: var(--gradient-tv-status-failure); }

/* Card Box */
.c-cardbox { width: 310px; height: 398px; padding: 40px; justify-content: center; }
.c-cardbox__card { width: 230px; height: 318px; border-radius: var(--tv-radius-m); background: var(--tv-base-light);
  border: 1px solid #000; position: relative; }
.c-cardbox__pip { position: absolute; left: 14px; top: 10px; ${h("display-m")};
  color: #000; line-height: 1; }
.c-cardbox__pip--b { left: auto; top: auto; right: 14px; bottom: 10px; transform: rotate(180deg); }

/* Answer Option.
   Read off 2565:2728 on 2026-12-02. Radius 15, not 12. Every variant has
   exactly THREE children -- the rank, the answer and the score -- and there is
   no rule between the rank and the answer: the 2px blue line drawn here was
   invented. The rank sits in a 49-wide box at x 32 and the answer starts at
   105, so the space between them is a gap, not a divider. */
.c-ao { width: 552px; height: 76px; box-sizing: border-box; border-radius: var(--tv-radius-m);
  display: flex; align-items: center; padding: 0 32px;
  border: 2px solid var(--tv-surface-game-panel-border); background: var(--tv-transparent-white-10);
  ${h("game-s")}; color: var(--tv-base-light); }
.c-ao--grey  { background: var(--tv-base-neutral); border-color: var(--web-border-white-20); }
.c-ao--green { background: var(--gradient-tv-status-success); border-color: var(--tv-game-ui-green-1); }
.c-ao--blue  { background: var(--gradient-tv-status-wait);    border-color: var(--tv-game-ui-blue); }
.c-ao--red   { background: var(--gradient-tv-status-failure); border-color: var(--tv-game-ui-red-2); }
/* The rank sits in a 49-wide box at x 32, and Vector 2 inside that box is the
   divider: 2px, the full 76 height, at x 81, stroked TV/Transparent/White 10.
   I drew it in Button/Secondary blue first, then removed it altogether when a
   shallow read showed the frame empty -- it is a child of Number, not a sibling. */
.c-ao__n { width: 49px; flex: none; ${h("game-m")}; }
.c-ao__rule { width: 2px; align-self: stretch; flex: none;
  background: var(--tv-transparent-white-10); }
.c-ao__score { ${h("game-m")}; }
.c-ao__text { flex: 1; padding-left: 24px; }

/* Video Player Buttons — the glyph is a filled white disc with the shape
   knocked out of it, not a bare triangle on the ground. */
.c-vpb { display: flex; align-items: center; gap: 16px; padding: 4px 0; }
.c-vpb__glyph { width: 88px; height: 88px; flex: none; border-radius: 50%;
  background: var(--tv-base-light); display: grid; place-items: center; }
.c-vpb__play { width: 0; height: 0; margin-left: 6px;
  border-left: 30px solid var(--tv-base-dark);
  border-top: 18px solid transparent; border-bottom: 18px solid transparent; }
.c-vpb__pause { display: flex; gap: 9px; }
.c-vpb__pause span { width: 11px; height: 36px; border-radius: 3px;
  background: var(--tv-base-dark); }
`);const F=(e,t,a=!1)=>`<span class="c-boxc__bar" style="width:${e}px"><span class="c-boxc__fill${a?" c-boxc__fill--out":""}" style="width:${t}px"></span></span>`,Q={id:"c-box-content",title:"Box Content",group:"Game",figma:"3608:15061",description:"The readout inside a Score or Status box: a timer with its bar, or the question counter. 38 high.",tokens:{colour:["TV/Base/Light","TV/Button/Primary","TV/Button/Secondary","TV/Game UI/Yellow","TV/Status/Failure"],type:["Game/M"]},notes:["The <strong>Question Text</strong> readout binds no text style in Figma — it is a loose 32 and 40. Everything else in this component is on Game/M."],variants:[{label:"Question Timer",el:()=>o(`<div class="c-boxc"><span class="c-boxc__n">32s</span>${F(205,155)}</div>`)},{label:"Time's Up",el:()=>o(`<div class="c-boxc"><span class="c-boxc__n">3s</span>${F(225,40,!0)}</div>`)},{label:"Question Text",el:()=>o('<div class="c-boxc"><span class="c-boxc__q">Question</span><span class="c-boxc__of">1/3</span></div>')}]},X={id:"c-score-box",title:"Score Box",group:"Game",figma:"2565:2735",description:"364 × 86 on the dark-80 slab, radius 24. Five readouts: the score, the timer with its bar, the time-up states, and three strikes.",tokens:{colour:["TV/Base/Light","TV/Border/White 20","TV/Button/Primary","TV/Button/Secondary","TV/Game UI/Red 1","TV/Game UI/Yellow","TV/Status/Failure","TV/Transparent/Dark 80"],type:["Game/M","Game/S"]},variants:[{label:"Score",el:()=>o(`<div class="c-panel c-scorebox"><div class="c-boxc">
        <span class="c-boxc__word">Score</span><span class="c-boxc__n">72</span></div></div>`)},{label:"Time's Up",el:()=>o(`<div class="c-panel c-scorebox"><div class="c-boxc">
        <span class="c-boxc__word">Time’s up!</span></div></div>`)},{label:"Error Indicator",el:()=>o(`<div class="c-panel c-scorebox"><div class="c-strikes">
        <span class="c-strike"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2 2 L16 16 M16 2 L2 16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></span><span class="c-strike"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2 2 L16 16 M16 2 L2 16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></span>
        <span class="c-strike c-strike--spent"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2 2 L16 16 M16 2 L2 16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></span></div></div>`)},{label:"Timer — 155 of 205",el:()=>o(`<div class="c-panel c-scorebox"><div class="c-boxc"><span class="c-boxc__n">32s</span>
        <span class="c-boxc__bar" style="width:205px"><span class="c-boxc__fill" style="width:155px"></span></span></div></div>`)},{label:"Timer · Time's Up — 40 of 225",el:()=>o(`<div class="c-panel c-scorebox"><div class="c-boxc"><span class="c-boxc__n">3s</span>
        <span class="c-boxc__bar" style="width:225px"><span class="c-boxc__fill c-boxc__fill--out" style="width:40px"></span></span></div></div>`)}],notes:["The bar is a fixed <strong>pixel</strong> width in the file, and it differs between the two timer states — 205 with 155 filled, then 225 with 40. The track lengthens as the number shortens, so the readout keeps its overall width.","The two timers use different fills: <code>TV/Button/Primary</code> while running, <code>TV/Status/Failure</code> when it is nearly out."]},G=[{k:"complete",text:"Round Complete!",left:["Part 1 Score","110/200"],right:["continue to part 2 for more points"]},{k:"win",text:"You Win!",left:["Part 2 Score","110/200"],right:["Total","200/200"]},{k:"lose",text:"You Lose!",left:["Part 2 Score","110/200"],right:["Total","180/200"]}],N=e=>/^\d+\s*\/\s*\d+$/.test(e.trim()),I=e=>e.map(t=>N(t)?`<span class="c-boxc__n">${t}</span>`:`<span class="c-boxc__word">${t}</span>`).join(""),Z={id:"c-status-box",title:"Status Box",group:"Game",figma:"2565:2732",description:"1704 × 122 across the foot of the screen. The part score on the left, the outcome on a 707-wide gradient band in Game/L, and what it is worth on the right.",wide:!0,tokens:{colour:["TV/Base/Light","TV/Border/White 20","TV/Game UI/Yellow","TV/Status/Round Complete","TV/Status/You Lose!","TV/Status/You Win!","TV/Transparent/Dark 80"],type:["Game/L","Game/M","Game/S"]},variants:G.map(e=>({label:e.text,el:()=>o(`<div class="c-panel c-statusbox">
      <span class="c-statusbox__side">${I(e.left)}</span>
      <span class="c-statusbox__banner c-statusbox__banner--${e.k}">${e.text}</span>
      <span class="c-statusbox__side">${I(e.right)}</span></div>`)})),notes:["The sides are not the same shape. <strong>Round Complete</strong> carries a sentence — <em>continue to part 2 for more points</em> — where the other two carry <em>Total</em> and a number.","The three bands are glows that fade to nothing at both ends, and they run <strong>left to right</strong>. Until the token file learned to carry a gradient's direction they were drawn top to bottom here, and the two that resolved to nothing came out black."]},J={id:"c-keys",title:"Keys",group:"Game",figma:"3750:15653",description:"The remote keys drawn on screen: 64 × 64, radius 8, white, with a 6px shadow skirt along the bottom that makes them read as keycaps. Up, Down and Ok.",tokens:{colour:["TV/Base/Black","TV/Base/Dark","TV/Base/Light"],type:["Heading/L"]},notes:["The skirt is an <strong>inner shadow with zero blur</strong> — <code>inset 0 -6px 0 #00000040</code> — not a second rectangle and not a border. It was a flat white square here until 2026-10-13.","The arrows are filled triangles with rounded corners, drawn with a round line join rather than as a CSS border triangle, which cannot round."],variants:[{label:"Up",el:()=>o(`${v}`)},{label:"Down",el:()=>o(`${k}`)},{label:"Ok",el:()=>o('<span class="c-key">Ok</span>')}]},ee={id:"c-higher-lower-button",title:"Higher/Lower Button",group:"Game",figma:"3749:15334",description:"338 × 100 with a Key on the left and the label in Game/M. Focus adds the cyan ring, Selected fills white, and the outcome states swap the fill for a Status gradient.",tokens:{colour:["Cyan/400","TV/Base/Black","TV/Base/Light","TV/Base/Neutral","TV/Focus/Ring Color","TV/Status/Failure","TV/Status/Success","TV/Surface/Game Panel Border"],type:["Game/M"]},variants:[{label:"Higher · Default",el:()=>o(`<div class="c-hl">${v}Higher</div>`)},{label:"Higher · Focus",el:()=>o(`<div class="c-hl c-hl--focus">${v}Higher</div>`)},{label:"Higher · Selected",el:()=>o(`<div class="c-hl c-hl--selected">${v}Higher</div>`)},{label:"Lower · Default",el:()=>o(`<div class="c-hl">${k}Lower</div>`)},{label:"Correct",el:()=>o(`<div class="c-hl c-hl--correct">${v}Correct!</div>`)},{label:"Incorrect",el:()=>o(`<div class="c-hl c-hl--incorrect">${k}Incorrect!</div>`)}]},te={id:"c-card-box",title:"Card Box",group:"Game",figma:"3752:30723",description:"310 × 398 slab holding a 230 × 318 playing card. Card Sharks.",tokens:{colour:["TV/Base/Light","TV/Border/White 20","TV/Transparent/Dark 80"],type:[]},variants:[{label:"Card",el:()=>o(`<div class="c-panel c-cardbox"><div class="c-cardbox__card">
        <span class="c-cardbox__pip">9♦</span><span class="c-cardbox__pip c-cardbox__pip--b">9♦</span>
      </div></div>`)}]},ae={id:"c-answer-option",title:"Answer Option",group:"Game",figma:"2565:2728",description:"552 × 76, radius 15, 2px edge. Rank, answer and score; the type decides the fill and the edge. Five types.",tokens:{colour:["TV/Base/Light","TV/Border/White 20","TV/Button/Primary Solid","TV/Button/Secondary","TV/Game UI/Green 1","TV/Game UI/Red 2","TV/Status/Failure","TV/Status/Success","TV/Status/Wait"],type:["Game/M","Game/S"]},variants:[{label:"Green · scored",el:()=>o('<div class="c-ao c-ao--green"><span class="c-ao__n">1</span><span class="c-ao__rule"></span><span class="c-ao__text">Sleeping</span><span class="c-ao__score">24</span></div>')},{label:"Blue · waiting",el:()=>o('<div class="c-ao c-ao--blue"><span class="c-ao__n">5</span><span class="c-ao__rule"></span><span class="c-ao__text">Sleeping</span><span class="c-ao__score">33</span></div>')},{label:"Red · no score",el:()=>o('<div class="c-ao c-ao--red"><span class="c-ao__n">5</span><span class="c-ao__rule"></span><span class="c-ao__text">Sleeping</span><span class="c-ao__score">0</span></div>')},{label:"Grey",el:()=>o('<div class="c-ao c-ao--grey"><span class="c-ao__n">1</span><span class="c-ao__rule"></span><span class="c-ao__text">Sleeping</span><span class="c-ao__score">24</span></div>')},{label:"White · unrevealed",el:()=>o('<div class="c-ao"><span class="c-ao__text" style="padding-left:0">foams</span><span class="c-ao__score">0</span></div>')}]},oe={id:"c-video-player-buttons",title:"Video Player Buttons",group:"Content",figma:"5623:18110",description:"The question transport: two 240 secondary buttons either side of an 88 white disc carrying a dark play or pause glyph.",tokens:{colour:["TV/Base/Light","TV/Border/White 20","TV/Button/Secondary"],type:["Body/L"]},notes:["The buttons say <strong>Previous Question</strong> and <strong>Next Question</strong> — this moves through questions, not through video. They were labelled Rewind and Forward here, which was a guess from the component's name.","In Figma the glyph is a single vector for Play and a boolean Subtract for Pause; both are a white disc with the shape cut out of it."],variants:[{label:"Play",el:()=>o(`<div class="c-vpb"><span class="c-btn c-btn--secondary">Previous Question</span>
        <span class="c-vpb__glyph"><span class="c-vpb__play"></span></span>
        <span class="c-btn c-btn--secondary">Next Question</span></div>`)},{label:"Pause",el:()=>o(`<div class="c-vpb"><span class="c-btn c-btn--secondary">Previous Question</span>
        <span class="c-vpb__glyph"><span class="c-vpb__pause"><span></span><span></span></span></span>
        <span class="c-btn c-btn--secondary">Next Question</span></div>`)}]};l("css-c-game2",`
/* Re-read from 14010:45824 on 2026-10-14. The component is the LIGHT cell --
   the TV/Background/Stacked gradient style with the label in Base/Dark Rubik,
   not Primary Solid blue with white Roboto Condensed, which is what stood here
   before. The gradient runs DARK at the top to light at the bottom (0deg, not
   180): measured off the Figma render, #B9D2EF at the top edge against #E1ECFB
   at the bottom. The 12px stroke is INSIDE, so border-box is the right box. */
.c-stacked { width: 496px; height: 116px; box-sizing: border-box; border-radius: 48px;
  background: var(--gradient-tv-background-stacked);
  display: grid; place-items: center;
  font-family: var(--type-heading-s-family); font-weight: 600;
  font-size: 28px; line-height: 36px; color: var(--tv-base-dark); text-transform: uppercase; }
.c-stacked--default { border: 12px solid var(--tv-game-ui-red-1); }
.c-stacked--success { border: 12px solid var(--tv-text-gain); }
/* Su's column takes the same ring over the show video, with no fill of its own. */
.c-stacked--novideo { background: none; color: var(--tv-base-light);
  text-shadow: 0 2px 6px rgba(0,0,0,.6); }

/* Stacked - Option, 14283:40589. The answer chip on the play screen. Radius is
   32 in every state and it is NOT a pill: at 68 tall a pill would be 34, at 76
   it would be 38. Strokes are OUTSIDE, so they are box-shadows -- a border
   would eat the box. */
.c-sopt { width: 340px; height: 68px; box-sizing: border-box; border-radius: var(--tv-radius-xl);
  display: grid; place-items: center;
  background: var(--gradient-tv-background-stacked);
  box-shadow: 0 0 0 4px var(--tv-base-light), 0 0 40px rgba(0,0,0,.6);
  font-family: var(--type-heading-s-family); font-weight: 600; font-size: 24px;
  line-height: 36px; text-transform: uppercase; color: var(--tv-base-dark); }
.c-sopt--empty { background: none; box-shadow: none;
  border: 4px dashed var(--tv-border-white-20); }
.c-sopt--focus { width: 360px; height: 76px;
  box-shadow: 0 0 0 8px var(--tv-game-ui-yellow), 0 0 18px rgba(255,246,0,.6); }
/* The arrows sit beside the chip, not on it: 37 x 72 at 24 apiece, which leaves
   24 of air between them. */
.c-sopt-sel { display: flex; align-items: center; gap: 24px; }
.c-sopt-sel__arrows { width: 37px; height: 72px; display: flex; flex-direction: column;
  justify-content: space-between; }
.c-sopt-sel__arrows i { width: 0; height: 0; border-left: 18.5px solid transparent;
  border-right: 18.5px solid transparent; }
.c-sopt-sel__arrows i.up { border-bottom: 24px solid var(--tv-transparent-white-25); }
.c-sopt-sel__arrows i.down { border-top: 24px solid var(--tv-game-ui-yellow); }

.c-note { box-sizing: border-box; border-radius: var(--tv-radius-l); padding: 40px;
  background: var(--tv-transparent-dark-80); border: 1px solid var(--tv-border-white-20);
  display: flex; flex-direction: column; gap: 8px; color: var(--tv-base-light); }
.c-note__line { display: flex; align-items: center; gap: 16px; white-space: nowrap;
  font-family: var(--type-heading-l-family); font-weight: var(--type-heading-l-weight);
  font-size: var(--type-heading-l-size); line-height: var(--type-heading-l-line); }

/* NOT .c-hl -- that name already belongs to the Higher/Lower BUTTON above. */
.c-hlpanel { width: 418px; box-sizing: border-box; border-radius: var(--tv-radius-l); padding: 40px;
  background: var(--tv-transparent-dark-80); border: 1px solid var(--tv-border-white-20);
  display: flex; flex-direction: column; gap: 16px; }
.c-hlpanel__btn { text-transform: uppercase; height: 100px; box-sizing: border-box; border-radius: var(--tv-radius-m);
  background: var(--tv-base-neutral); border: 1px solid var(--tv-border-white-20);
  display: flex; align-items: center; gap: 24px; padding: 20px 32px;
  font-family: var(--type-game-m-family); font-weight: var(--type-game-m-weight);
  font-size: var(--type-game-m-size); color: var(--tv-base-light); }

.c-scorerow { width: 1117px; box-sizing: border-box; height: 104px; display: flex;
  align-items: center; gap: 24px; padding: 20px 10px;
  border-bottom: 1px solid var(--tv-border-white-20); color: var(--tv-base-light); }
.c-scorerow__rank { width: 68px; ${h("heading-s")}; }
.c-scorerow__av { width: 64px; height: 64px; border-radius: 50%; flex: none; object-fit: cover;
  box-shadow: 0 0 0 1px var(--tv-border-white-20); }
.c-scorerow__name { width: 200px; ${h("heading-s")}; }
.c-scorerow__n { width: 120px; ${h("body-l")}; }
.c-scorerow__streak { display: flex; align-items: center; gap: 10px; ${h("body-l")}; }

.c-notif { width: 1728px; box-sizing: border-box; height: 120px; border-radius: var(--tv-radius-l);
  background: var(--tv-transparent-dark-80); border: 1px solid var(--tv-border-white-20);
  display: flex; align-items: center; gap: 32px; padding: 24px 40px;
  color: var(--tv-base-light); }
.c-notif__text { flex: 1; ${h("heading-l")}; }
`);const se={id:"c-stacked-answer",title:"Stacked — Answer",group:"Game",figma:"14010:45824",description:"496 × 116 — an answer block on the Stacked results board, on the light stack gradient with a 12px edge that carries the verdict.",tokens:{colour:["TV/Background/Stacked","TV/Game UI/Red 1","TV/Text/Gain","TV/Base/Dark","TV/Base/Light"],type:[]},wide:!0,variants:[{label:"Default",el:()=>o('<div class="c-stacked c-stacked--default">violin/fiddle</div>')},{label:"Success",el:()=>o('<div class="c-stacked c-stacked--success">violin/fiddle</div>')},{label:"Success · over video",el:()=>o('<div class="c-stacked c-stacked--success c-stacked--novideo">violin/fiddle</div>')}],notes:["<strong>The fill is the <code>TV/Background/Stacked</code> gradient style</strong> — <code>#ACCAEB</code> at the top to <code>#EDF3FE</code> at the bottom — and the label is <strong>Rubik SemiBold 28/36 in <code>Base/Dark</code></strong>. It was built here as Primary Solid blue with white Roboto Condensed; re-read on 2026-10-14, that was wrong. Both strokes bind styles too, so every colour on this component is a token.","<strong>Su's column uses the same component with its fill removed</strong>, so the show video reads through and only the ring is ours. On <code>Stacked - Final</code> six instances carry the gradient (YOUR STACK, 501 wide) and six carry no fill at all (SU'S STACK, 496). The third variant above is that second case.","<strong>The variant is decorative — every instance overrides the stroke by hand.</strong> On <code>Stacked - Final</code> four <code>Type=Sucess</code> instances carry the red stroke and one <code>Type=Defau;t</code> carries green. Nothing reads the variant, so the set does not control what it looks like. <strong>Needs fixing before a client builds from it.</strong>","<strong>Both variant names are misspelled in the file</strong>: <code>Type=Defau;t</code> — with a semicolon — and <code>Type=Sucess</code>. The same <em>Sucess</em> slip was fixed in the paint styles on 2026-10-12 and survives here. <strong>Worth fixing</strong>, and the line above is the reason it is safe to: nothing depends on the names.",'<strong>The "default" is red.</strong> A 12px <code>Game UI/Red 1</code> edge is a wrong answer, not a resting state — so this set has two verdicts and no neutral. Either the name is wrong or a third variant is missing. <strong>Needs a decision.</strong>',"The label binds <strong>no text style</strong>: a loose 28/36. Neither the Rubik scale nor the Game scale has a 28. It renders in capitals through <code>textCase: UPPER</code> on the node.","<strong>Radius 48 is this component's alone.</strong> The library radius scale is 4, 8, 12, 24 and Full; 48 appears on nothing else in the file, and at 116 tall it is not Full either (that would be 58). Left as a number."]},ie={id:"c-stacked-option",title:"Stacked — Option",group:"Game",figma:"14283:40589",description:"340 × 68 — the answer chip on the Stacked play screen, and the empty slot it drops into.",tokens:{colour:["TV/Background/Stacked","TV/Base/Light","TV/Border/White 20","TV/Game UI/Yellow","TV/Base/Dark"],type:[]},wide:!0,variants:[{label:"Default",el:()=>o('<div class="c-sopt">Piano/keyboard</div>')},{label:"Empty",el:()=>o('<div class="c-sopt c-sopt--empty"></div>')},{label:"Focus",el:()=>o('<div class="c-sopt c-sopt--focus">bagpipes</div>')},{label:"Focus while selecting",el:()=>o(`<div class="c-sopt-sel">
        <div class="c-sopt c-sopt--focus">bagpipes</div>
        <span class="c-sopt-sel__arrows"><i class="up"></i><i class="down"></i></span>
      </div>`)}],notes:["<strong>The radius is 32 in every state, and it is not a pill.</strong> At 68 tall a pill would be 34 and at 76 it would be 38, so the chip is a hair squarer than fully round — close enough to read as a pill and different enough to measure. It is the one radius in the file that is neither on the scale nor obviously its own number.","<strong><code>Focus</code> grows the chip</strong>, from 340 × 68 to 360 × 76, and doubles the stroke from 4 to 8. Both strokes are <code>OUTSIDE</code>, so the chip does not shrink its own content when it takes focus — but the 20 × 8 growth does move everything around it.","<strong><code>Empty</code> is a slot, not a disabled chip</strong>: no fill, and the white-20 stroke is <strong>dashed 8/8</strong>. It is the only dashed stroke in the component library.","Two glows, both <code>DROP_SHADOW</code> at offset 0: black at radius 40 on the resting chip, and <strong><code>#FFF600</code> at 60% and radius 18 on focus</strong> — a yellow that is not <code>Game UI/Yellow</code> (<code>#CAA512</code>, which the stroke uses) and binds no token.","<strong><code>Focus while selecting</code> is the focused chip plus the arrows</strong>, 37 × 72 at its right with 24 of gap: up at <code>White 20</code>, down at <code>Game UI/Yellow</code>. They say which way the remote will move the block, and they are the only thing that distinguishes the two focus states.","The label is <strong>Rubik SemiBold 24</strong> in <code>Base/Dark</code>, upper case through <code>textCase</code> on the node — the file stores it as <em>Piano/keyboard</em>. It binds no text style; the Rubik scale has no SemiBold 24."]},ne={id:"c-hl-note",title:"Higher/Lower Note",group:"Game",figma:"3750:15695",description:"872 × 190 — the instruction that teaches the remote, with the two D-pad keys drawn inline. Shown once per game.",tokens:{colour:["TV/Transparent/Dark 80","TV/Border/White 20","TV/Base/Light","TV/Base/Dark"],type:["Heading/L"]},wide:!0,variants:[{label:"Default",el:()=>o(`<div class="c-note" style="width:872px">
        <div class="c-note__line"><span>Use the</span>
          ${v}<span>(Up) and</span>
          ${k}<span>(Down) buttons on</span></div>
        <div class="c-note__line"><span>your TV remote to make your selections.</span></div>
      </div>`)}],notes:["The two D-pad keys are the <strong>Keys</strong> component (3750:15653) — the same keycap, with its 6px inner skirt, as the Higher/Lower button and the Keys page. They used to be the <code>Play</code> icon rotated on a flat white square.","The sentence is <strong>built from five separate text nodes</strong> with the keys between them, so it cannot wrap or be translated as one string. A client has to reassemble it.","This is the voice-first product's remote-only instruction, and <code>Heading/L</code> at 36 is well above the 24 floor — correctly, since it is meant to be read from the sofa."]},re={id:"c-higher-lower",title:"Higher/Lower",group:"Game",figma:"3752:15760",description:"418 × 296 — the two Card Sharks choices stacked in a dark panel. Card Sharks only, on all eleven of its frames.",tokens:{colour:["TV/Transparent/Dark 80","TV/Border/White 20","TV/Base/Neutral","TV/Base/Light","TV/Base/Dark"],type:["Game/M"]},variants:[{label:"Default",el:()=>o(`<div class="c-hlpanel">
        <div class="c-hlpanel__btn">${v}<span>Higher</span></div>
        <div class="c-hlpanel__btn">${k}<span>lower</span></div>
      </div>`)}],notes:["<strong>The two strings disagree about case</strong> — <em>Higher</em> and <em>lower</em> — and it does not show, because both nodes carry <code>textCase: UPPER</code> and render HIGHER and LOWER. A latent defect: anything reading the characters rather than the render gets one of them wrong.","The set has <strong>one variant</strong>, <code>Type=Default</code>, so there is no focused state for the pair although the buttons inside have one. Focus on this panel is undefined.","The keys in both buttons are the <strong>Keys</strong> component, keycap skirt included — the same as in the Higher/Lower Button.","This is the game layer, so it is Roboto Condensed rather than Rubik — the deliberate second family, not drift."]},ce={id:"c-score-row",title:"Score Table Row",group:"Game",figma:"6933:11901",description:"1117 × 104 — one player on a leaderboard: rank, avatar, name, tag, three numbers and a streak.",tokens:{colour:["TV/Border/White 20","TV/Base/Light","TV/Tags/Primary"],type:["Heading/S","Body/L","Label/S"]},wide:!0,variants:[{label:"Rank 1",el:()=>o(`<div class="c-scorerow">
        <span class="c-scorerow__rank">#1</span>
        <img class="c-scorerow__av" src="assets/components/avatar-sample.png" alt="">
        <span class="c-scorerow__name">QuizMaster99</span>
        <span class="c-pill c-pill--new" style="position:static">PRO</span>
        <span class="c-scorerow__n">25,521</span>
        <span class="c-scorerow__n">900</span>
        <span class="c-scorerow__n">28</span>
        <span class="c-scorerow__streak">${c("Fire",32)}31</span>
      </div>`)}],notes:["<strong>None of the four numbers is labelled.</strong> 25,521 / 900 / 28 / 31 sit in unnamed frames with no header anywhere in the component, so what they count is not in the file. The flame suggests the last is a streak. <strong>Needs the column headings.</strong>","Leaderboards are <strong>post-MVP</strong> per the product brief — competitive trivia is phase 2. This component exists ahead of the feature.","The row's only surface is a 1px <code>Border/White 20</code>; drawn here as a bottom rule, which is what a table row needs, though the file strokes the whole frame."]},de={id:"c-notification",title:"Notification Message",group:"Feedback",figma:"2565:2660",description:"1728 × 120 — the prompt that asks whether the viewer wants to play this question. It appears on exactly one frame in the file.",tokens:{colour:["TV/Transparent/Dark 80","TV/Border/White 20","TV/Base/Light","TV/Button/Primary"],type:["Heading/L","Body/L"]},wide:!0,variants:[{label:"Default",el:()=>o(`<div class="c-notif">
        <span class="c-notif__text">Press OK if you want to answer the question</span>
        <span class="c-btn c-btn--primary is-focus" style="width:200px">OK</span>
      </div>`)}],notes:["<strong>Its button is drawn focused and there is no unfocused variant</strong>, so the prompt only exists in the state where the remote is already on it.","The button is 200 × 72 with <code>64px</code> side padding for a two-character label — the padding is from a wider button and was not reset. The same leftover the <code>Button</code> component has.","1728 wide is the content block (1760) less its 32 — so this sits inside the content, not across the screen."]},d=e=>{const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild};l("css-c-brand",`
.c-logo img { display: block; }
.c-logo__tag { margin-top: 26px; font-family: var(--type-heading-m-family);
  font-size: 32px; color: var(--tv-base-light); }

.c-trophies { width: 1664px; height: 473px; box-sizing: border-box; border-radius: var(--tv-radius-l);
  border: 1px solid var(--tv-border-white-20); padding: 32px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 24px; color: var(--tv-base-light); }
.c-trophies__slot { width: 1072px; height: 75px; border-radius: var(--tv-radius-s);
  background: var(--tv-transparent-white-6); }

.c-confetti { width: 600px; height: 300px; position: relative; overflow: hidden;
  border-radius: var(--tv-radius-m); background: var(--tv-base-dark); }
.c-confetti i { position: absolute; display: block; border-radius: 2px;
  animation: c-confetti-fall 2.4s linear infinite; }
@keyframes c-confetti-fall {
  0%   { transform: translateY(-40px) rotate(0deg); opacity: 0; }
  10%  { opacity: 1; }
  100% { transform: translateY(340px) rotate(540deg); opacity: 1; }
}

.c-inputfield { width: 280px; height: 44px; box-sizing: border-box; border-radius: var(--tv-radius-s);
  display: flex; align-items: center; padding: 10px 16px;
  background: var(--web-transparent-white-6);
  font-family: var(--type-body-m-family); font-size: 16px; line-height: 24px; color: #c9cdd2; }
.c-inputfield--error { background: var(--web-transparent-red-6);
  box-shadow: inset 0 0 0 1px rgb(255 0 0 / .5); }
.c-inputfield--disabled { background: rgb(255 255 255 / .16);
  box-shadow: inset 0 0 0 1px #6e7277; color: #6e7277; }

.c-gpanel { box-sizing: border-box; border-radius: var(--tv-radius-l); padding: 40px;
  background: var(--tv-transparent-dark-80); border: 1px solid var(--tv-border-white-20);
  color: var(--tv-base-light); }
.c-gpanel__label { font-family: var(--type-game-s-family); font-weight: var(--type-game-s-weight);
  font-size: var(--type-game-s-size); }
.c-gpanel__slot { border-radius: var(--tv-radius-s); background: var(--tv-transparent-white-6); }
`);const le={id:"c-logo",title:"Logo",group:"Content",figma:"933:7815",description:"572 × 128 — the wordmark, nine vectors all bound to TV/Base/Light. It opens the splash, the menu and every auth screen.",tokens:{colour:["TV/Base/Light"],type:[]},wide:!0,variants:[{label:"Logo",el:()=>d('<div class="c-logo"><img src="assets/flows/logo.svg" alt="PlayAlong" style="width:572px;height:128px"></div>')}],notes:["Every one of the nine vectors binds <code>TV/Base/Light</code>, so the mark recolours from one token. That is unusual in this file and worth keeping.","The <code>Subtract</code> vector in the middle is the <strong>A</strong>, and it is also the standalone mark the collapsed menu uses."]},he={id:"c-logo-text",title:"Logo with Text",group:"Content",figma:"933:7743",description:"572 × 180 — the wordmark over the tagline, on a 26 gap.",tokens:{colour:["TV/Base/Light"],type:[]},wide:!0,variants:[{label:"With tagline",el:()=>d(`<div class="c-logo">
        <img src="assets/flows/logo.svg" alt="PlayAlong" style="width:572px;height:128px">
        <div class="c-logo__tag">Your Interactive Streaming Experience</div></div>`)}],notes:["The tagline is <strong>31.91px</strong> and binds no text style — a scaled leftover rather than a size anyone chose. The nearest real style is <code>Rubik Regular 32 (H4)</code>. <strong>Worth snapping.</strong>","<em>Your Interactive Streaming Experience</em> is the only tagline anywhere in the file. It is not in the product brief, so whether it is approved copy is unknown. <strong>Needs the PO.</strong>"]},pe={id:"c-subtract",title:"Subtract",group:"Content",figma:"933:7845",description:"119 × 123 — the A of the wordmark, used alone as the app mark at the top of the collapsed rail.",tokens:{colour:["TV/Base/Light"],type:[]},variants:[{label:"Mark",el:()=>d('<div class="c-logo"><img src="assets/flows/mark.svg" alt="PlayAlong" style="width:119px;height:123px"></div>')}],notes:["<strong><code>Subtract</code> is a boolean operation, not a name.</strong> It is what Figma calls the shape when you subtract one path from another, and it was never renamed. This is the app mark — the thing on the splash screen and in the collapsed rail — and it is findable only by knowing that. <strong>Worth renaming.</strong>"]},$=["#ffc700","#018d10","#018efd","#f74f9e","#ff5257","#fc76ff"],ge={id:"c-confetti",title:"Confetti",group:"Feedback",figma:"11643:38235",description:"The celebration behind a claimed reward — four steps of about 150 scattered pieces in six colours.",tokens:{colour:[],type:[]},variants:[{label:"▶ Falling",el:()=>{const e=d('<div class="c-confetti"></div>');for(let t=0;t<90;t++){const a=$[t%$.length],s=8+t%3*4,p=document.createElement("i"),r=t*2654435761%4096;p.style.cssText=`left:${r%600}px;top:-20px;width:${s}px;height:${s+4}px;background:${a};animation-delay:${-(r%240)/100}s;animation-duration:${2+r%13/10}s`,e.appendChild(p)}return e}},{label:"The six colours",el:()=>{const e=d('<div style="display:flex;gap:12px"></div>');for(const t of $){const a=document.createElement("span");a.style.cssText=`width:64px;height:64px;border-radius:var(--tv-radius-s);background:${t}`,a.title=t,e.appendChild(a)}return e}}],notes:["<strong>All six colours are hardcoded and none is in the token file</strong> — <code>#FFC700</code>, <code>#018D10</code>, <code>#018EFD</code>, <code>#F74F9E</code>, <code>#FF5257</code>, <code>#FC76FF</code>. The product palette has one green (<code>Game UI/Green 1</code> <code>#00C441</code>) and one blue (<code>Blue/500</code> <code>#0090FF</code>), and neither of these matches. <strong>Six untokenised colours in the most visible moment the product has.</strong>","The file animates it as <strong>four discrete steps</strong>, each a separate variant with about 150 vectors at hand-placed positions. That is a flipbook, not a motion spec: no duration, no easing, no direction.","The fall here is generated, not the file's scatter — 90 pieces on a loop, which is what the four steps are reaching for. <strong>The colours are measured; the positions are not.</strong> This is the one component where the catalog's point is the animation rather than the still."]},ue={id:"c-trophies-thumb",title:"Trophies thumbnail",group:"Identity",figma:"13550:43488",description:"1664 × 473 — the Trophy Cabinet before anything is earned.",tokens:{colour:["TV/Border/White 20","TV/Base/Light"],type:[]},wide:!0,variants:[{label:"Empty",el:()=>d(`<div class="c-trophies">
        ${c("Prize Outline",64)}
        <span class="c-trophies__h">Your trophies will appear here</span>
        <span class="c-trophies__p">Earn trophies by playing games and completing challenges.</span>
      </div>`)}],notes:['<strong>This is where the word <em>challenges</em> comes from.</strong> The second line reads <em>"Earn trophies by playing games and completing challenges."</em> — the only place in the whole product that word appears. Nothing defines a challenge; the nearest real thing is a Mission, which is post-MVP. <strong>Build nothing from that sentence.</strong>',"1664 is the content inner width — the content block less its 96 right margin. So this fills the column exactly."]},be={id:"c-input-field-web",title:"Input Field (Web)",group:"Controls",figma:"9849:13692",description:"280 × 44 — the browser field itself, in five states. The sibling of Input (Web), which adds the message row.",tokens:{colour:["Web/Transparent/White 6","Web/Transparent/Red 6"],type:[]},variants:[{label:"Default",el:()=>d('<div class="c-inputfield">Your email address</div>')},{label:"Error",el:()=>d('<div class="c-inputfield c-inputfield--error">Your email address</div>')},{label:"Disabled",el:()=>d('<div class="c-inputfield c-inputfield--disabled">Your email address</div>')}],notes:["<strong>Three of its colours come from a remote library</strong> this file cannot change: <code>Text/Secondary</code> for the placeholder, and <code>Overlay/Pressed 16%</code> and <code>Text/Disabled</code> for the disabled state. Who owns that library is unknown. <strong>Needs an owner.</strong>","The error outline is a <strong>raw <code>#FF0000</code> at 50%</strong>, bound to nothing — while its fill correctly binds <code>Web/Transparent/Red 6</code>. One of the two was tokenised and the other was not.","<code>Placeholder</code> and <code>Default</code> are the same drawing, as on the rail card. Not shown separately."]},fe={id:"c-answer-box",title:"Answer Box",group:"Game",figma:"2565:2734",description:"768 × 317 — how many answers are found, then the one being given. The 1% Club, Match Game and Family Feud all post questions through it.",tokens:{colour:["TV/Transparent/Dark 80","TV/Border/White 20","TV/Base/Light","TV/Game UI/Yellow"],type:["Game/S","Game/M","Display/L","Display/M"]},wide:!0,variants:[{label:"Default",el:()=>C("Answer...","ph")},{label:"Typed",el:()=>C("ABC")},{label:"Two Lines",el:()=>C("ABCDEFGHIGKLMNOPQRST","two")}],notes:["<strong>The count is two sizes and two colours in one line</strong>: <em>FOUND</em> at 32 in white, <em>2/5</em> at 40 in <code>Game UI/Yellow</code>, sharing a baseline.","<strong>The answer is Rubik, not the game font</strong> — <code>Display/L</code> at 64, dropping to <code>Display/M</code> at 48 when it does not fit on one line, which is what the <code>Two Lines</code> variant is. A size change drawn as a separate variant rather than as text that wraps. It was built here in Roboto Condensed; re-read 2026-10-14, that was wrong, and it makes this the one game panel whose content is in the product typeface.","<code>Display/L</code> is 64<strong>/88</strong> but the node is 45 tall, so the style's leading is not what the frame lays out on. Rebuilt on the measured box, not the style — on the style the glow below sits 43px too low.","<strong><code>Two Lines</code> may render on one here.</strong> The text box is the file's 624 and the string is the file's, but Figma breaks it after <em>…OPQ</em> and a browser decides on its own metrics. The break is <strong>not</strong> forced, because forcing it would hide the real question — whether 20 characters at 48 fit — behind a hard-coded newline.","The placeholder reads <code>Answer...</code> in three full stops rather than an ellipsis, dimmed. The same three-dot habit as the loading sentence.","<strong>The rule under the answer is a picture</strong>: <code>image 171</code>, a 756 × 110 PNG absolutely positioned over the panel — an ellipse of light behind a hairline, widest at the centre. It was rebuilt here as a CSS gradient with a box-shadow, which did not read like the frame; the export is used now. It binds no token and cannot recolour.","<strong>The picture is not centred, and it is not centred differently in each variant</strong>: 756 wide in a 768 box, at x 0 on <code>Typed</code> and <code>Two Lines</code> and x 6 on <code>Default</code>. Drawn at x 0 here. <strong>A file slip</strong> — 6 on each side is what it looks like it wants.","A <code>BACKGROUND_BLUR: 20</code> sits on the frame holding the answer. Nothing is behind it inside the component, so it only does anything over the video — which is where this panel lives."]},z=[["sleep",!0],["tv",!0],["run",!1],["walk",!1],["drink",!1],["drink",!1],["drink",!1],["drink",!1],["drink",!1],["drink",!1]],we={id:"c-attempts-box",title:"Attempts Box",group:"Game",figma:"2565:2667",description:"248 × 819 — every answer a Family Feud player has tried, the matches green and the misses dark red.",tokens:{colour:["TV/Transparent/Dark 80","TV/Border/White 20","TV/Base/Light","TV/Game UI/Green 1","TV/Game UI/Red 2"],type:["Game/S"]},variants:[{label:"Two found, eight missed",el:()=>d(`<div class="c-attempts"><div class="c-attempts__col">
        <span class="c-attempts__head">attemps</span>
        <div class="c-attempts__list">${z.map(([e,t])=>`<span class="c-attempts__row c-attempts__row--${t?"hit":"miss"}">${e}</span>`).join('<span class="c-attempts__rule"></span>')}</div>
      </div></div>`)}],notes:["<strong>The heading is spelled <code>attemps</code></strong> — the <em>t</em> is missing. <strong>A file defect</strong>, and it is the component's title on screen.","<strong>Every string here is lower case in the file and renders in capitals</strong>, because the nodes carry <code>textCase: UPPER</code>. So the game layer does transform case — through the node, not through the text style. Anything generating from the styles alone gets this wrong.","A match is <code>Game UI/Green 1</code>; a miss is <code>Game UI/Red 2</code>, the darker of the two reds. The list is ten rows deep and the file repeats <em>drink</em> six times to fill it."]},C=(e,t)=>d(`<div class="c-abox">
      <span class="c-abox__found">Found <b>2/5</b></span>
      <span class="c-abox__value${t==="two"?" c-abox__value--two":""}${t==="ph"?" c-abox__value--ph":""}">${e}</span>
      <span class="c-abox__rule"></span>
    </div>`);l("css-c-last",`
.c-opts { width: 656px; box-sizing: border-box; border-radius: var(--tv-radius-l); padding: 40px;
  background: var(--tv-transparent-dark-80); border: 1px solid var(--tv-border-white-20);
  display: flex; flex-direction: column; gap: 16px; }
.c-opt { height: 76px; box-sizing: border-box; border-radius: var(--tv-radius-m); padding: 0 32px;
  display: flex; align-items: center; gap: 24px; color: var(--tv-base-light);
  font-family: var(--type-game-m-family); font-weight: var(--type-game-m-weight);
  font-size: var(--type-game-m-size); }
.c-opt--green { background: var(--gradient-tv-status-success); border: 2px solid var(--tv-game-ui-green-1); }
.c-opt--blue  { background: var(--gradient-tv-status-wait); border: 2px solid var(--tv-button-primary-solid); }
.c-opt__n { width: 24px; text-align: center; }
/* The divider is Vector 2 inside the Number frame: a 2px line the full 76
   height at x 81, stroked TV/Transparent/White 10. It was drawn in
   Button/Secondary blue, which is the loudest thing on the row. */
.c-opt__rule { width: 2px; align-self: stretch; background: var(--tv-transparent-white-10); }
.c-opt__text, .c-opt__n, .c-opt__score { text-transform: uppercase; }
.c-opt__text { flex: 1; font-family: var(--type-game-s-family);
  font-weight: var(--type-game-s-weight); font-size: var(--type-game-s-size); }
.c-opt.is-hidden .c-opt__text, .c-opt.is-hidden .c-opt__score { opacity: 0; }

/* Loader Big (Figma 557:3037, on Splash Screen - 2): a 100 ring 14 thick, filled
   with the TV/Loader/Spin ANGULAR gradient -- white held for the first 17.6% of
   the turn, then fading to nothing, with the hard cut at six o'clock. It was a
   bordered circle with one blue side here, which is a generic CSS spinner and
   not the product's. The conic gradient is the fill; the hole is a mask, because
   a border cannot carry a gradient. */
.c-loader { width: 100px; height: 100px; border-radius: 50%; box-sizing: border-box;
  background: conic-gradient(from 180deg,
    var(--tv-base-light) 0deg, var(--tv-base-light) 63.2deg, rgb(255 255 255 / 0) 360deg);
  -webkit-mask: radial-gradient(closest-side, #0000 calc(100% - 14px), #000 calc(100% - 14px));
          mask: radial-gradient(closest-side, #0000 calc(100% - 14px), #000 calc(100% - 14px));
  animation: c-loader-spin 900ms linear infinite; }
@keyframes c-loader-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .c-loader { animation: none; } }
.c-loading { display: flex; flex-direction: column; align-items: center; gap: 32px;
  color: var(--tv-base-light); font-family: var(--type-heading-l-family);
  font-weight: var(--type-heading-l-weight); font-size: var(--type-heading-l-size); }

.c-rwpop { width: 1100px; box-sizing: border-box; padding: 40px;
  display: flex; flex-direction: column; align-items: center; gap: 64px;
  color: var(--tv-base-light); }
.c-rwpop__h { font-family: var(--type-display-l-family);
  font-weight: var(--type-display-l-weight); font-size: var(--type-display-l-size); }
.c-rwpop__art { width: 281px; height: 281px; object-fit: contain; }
.c-rwpop { align-items: stretch; }
.c-rwpop__h { align-self: flex-start; }
.c-rwpop__art, .c-rwpop__name, .c-rwpop .c-btn { align-self: center; }
.c-rwpop__name { display: inline-flex; align-items: center; gap: 8px;
  font-family: var(--type-heading-l-family); font-weight: var(--type-heading-l-weight);
  font-size: 36px; }
.c-trophies__h { font-family: var(--type-heading-l-family);
  font-weight: var(--type-heading-l-weight); font-size: 36px; }
.c-trophies__p { font-family: var(--type-body-l-family); font-size: 24px;
  color: var(--tv-text-primary); }

/* The game layer sets textCase UPPER on its nodes, so a lower-case string in
   Figma renders in capitals. That is why the heading reads ATTEMPS. */
.c-game-upper { text-transform: uppercase; }
.c-attempts { width: 248px; height: 819px; box-sizing: border-box; border-radius: var(--tv-radius-l);
  padding: 40px; background: var(--tv-transparent-dark-80);
  border: 1px solid var(--tv-border-white-20); display: flex; justify-content: center; }
/* A 168-wide column, centred: the heading, then Attempt rows split by 168 lines. */
.c-attempts__col { width: 168px; display: flex; flex-direction: column; align-items: center; gap: 24px; }
.c-attempts__head, .c-attempts__row { font-family: var(--type-game-s-family);
  font-weight: var(--type-game-s-weight); font-size: var(--type-game-s-size);
  line-height: var(--type-game-s-line); text-transform: uppercase; text-align: center;
  /* The file trims text to the cap height, which is what makes a row 71 tall. */
  text-box: trim-both cap alphabetic; }
.c-attempts__head { color: var(--tv-base-light); width: 100%; }
.c-attempts__list { width: 100%; display: flex; flex-direction: column; align-items: center; }
.c-attempts__row { width: 168px; box-sizing: border-box; padding: 24px 0; }
/* Vector 7: a 168 line, Border/White 20 at 40% opacity. */
.c-attempts__rule { width: 168px; height: 1px; flex: none; background: var(--tv-border-white-20); opacity: .4; }
.c-attempts__row--hit  { color: var(--tv-game-ui-green-1); }
.c-attempts__row--miss { color: var(--tv-game-ui-red-2); }

.c-abox { position: relative; width: 768px; height: 317px; box-sizing: border-box;
  border-radius: var(--tv-radius-l); padding: 40px; background: var(--tv-transparent-dark-80);
  border: 1px solid var(--tv-border-white-20);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 33px; color: var(--tv-base-light); }
.c-abox__found { display: flex; align-items: baseline; gap: 8px; text-transform: uppercase;
  font-family: var(--type-game-s-family); font-weight: var(--type-game-s-weight);
  font-size: 32px; height: 38px; }
.c-abox__found b { font-size: 40px; color: var(--tv-game-ui-yellow); font-weight: inherit; }
/* The answer is Rubik, not the game font. It binds Display/L -- 64/88 -- but the
   node is 45 tall, so the style's leading is not what the frame lays out on.
   Set to the measured box height instead, or the glow below lands 43px low. */
.c-abox__value { display: flex; align-items: center; justify-content: center;
  width: 688px; height: 100px; box-sizing: border-box; padding: 0 32px;
  font-family: var(--type-display-l-family); font-weight: var(--type-display-l-weight);
  font-size: 64px; line-height: 45px; text-align: center; }
.c-abox__value--two { font-size: 48px; line-height: 41px; }
.c-abox__value--ph { color: var(--tv-text-muted); }
/* The rule under the answer is a RASTER in the file -- image 171, a 756 x 110
   PNG absolutely positioned over the panel, not a line with a shadow. It was
   drawn here as a CSS gradient and did not read like the frame: the file's glow
   is an ellipse of light behind a hairline, widest at the centre. Exported from
   Figma at 2x and placed at the file's coordinates. */
.c-abox__rule { position: absolute; left: 0; top: 196px; width: 756px; height: 110px;
  background: url('assets/components/answer-glow.png') center/100% 100% no-repeat;
  pointer-events: none; }

.c-gkb { box-sizing: border-box; border-radius: var(--tv-radius-l); padding: 40px;
  background: var(--tv-transparent-dark-80); border: 1px solid var(--tv-border-white-20);
  display: flex; flex-direction: column; align-items: center; gap: 24px; color: var(--tv-base-light); }
/* Auto layout as the file has it: every row is CENTRED in its block, keys 8 apart,
   rows 8 apart, the letter block and the digit block 10 apart, the buttons 24 below. */
.c-gkb__keys { display: flex; gap: 10px; }
.c-gkb__block { display: flex; flex-direction: column; gap: 8px; }
.c-gkb__row { display: flex; gap: 8px; justify-content: center; }
.c-gkb__k { height: 64px; width: 64px; flex: none; box-sizing: border-box; border-radius: var(--tv-radius-s);
  background: var(--tv-base-neutral); display: grid; place-items: center;
  font-family: var(--type-heading-l-family); font-weight: 500; font-size: 36px; line-height: 38px; }
.c-gkb__k--wide { width: 100px; padding-bottom: 4px; }
.c-gkb__k--fill { flex: 1; width: auto; }
.c-gkb__k img { display: block; }
.c-gkb__k--on { background: var(--tv-base-light); color: var(--tv-base-dark); }
.c-gkb__k--focus { box-shadow: inset 0 0 0 4px var(--tv-button-primary-solid); }
.c-gkb__acts { display: flex; gap: 24px; }
.c-gkb__a { height: 72px; flex: 1; box-sizing: border-box; border-radius: var(--tv-radius-m); padding: 20px 32px;
  display: flex; align-items: center; justify-content: center; white-space: nowrap;
  font-family: var(--type-body-l-family); font-size: 24px; line-height: 39px; }
.c-gkb__a--mic { flex: none; width: 96px; }
.c-gkb__a--skip, .c-gkb__a--mic { background: var(--tv-button-secondary); border: 1px solid var(--tv-border-white-20); }
.c-gkb__a--go { background: var(--gradient-tv-button-primary); border: 1px solid var(--tv-button-primary-solid); color: var(--tv-base-dark); }
.c-gkb__a--white { background: var(--tv-base-light); color: var(--tv-base-dark); }

/* Card Sharks Question: 418 wide, the timer panel 86 over the Higher/Lower
   panel on a 16 gap. The with-Card variant sets the 310 Card Box beside it
   with a 25 gap. */
.c-csq { display: flex; flex-direction: column; gap: 16px; width: 418px; }
.c-csq__timer { height: 86px; padding: 24px 40px; box-sizing: border-box; }
.c-csq-wide { display: flex; align-items: flex-start; gap: 25px; width: 753px; }
`);const O=[["Sleeping","24"],["TV/SVU Rerun","24"],["Sex/chase 21 Yr-olds","24"],["Boozing/Rum & Ensure","24"]],me={id:"c-answer-options",title:"List of answer Options",group:"Game",figma:"2565:2663",description:"656 × 819 — Family Feud's survey board: eight rows, the found ones green and the unfound ones blue with their text hidden.",tokens:{colour:["TV/Transparent/Dark 80","TV/Border/White 20","TV/Status/Success","TV/Status/Wait","TV/Game UI/Green 1","TV/Button/Primary Solid","TV/Button/Secondary","TV/Base/Light"],type:["Game/M","Game/S"]},wide:!0,variants:[{label:"Four found, four hidden",el:()=>{const e=O.map(([t,a],s)=>`<div class="c-opt c-opt--green"><span class="c-opt__n">${s+1}</span>
          <span class="c-opt__rule"></span><span class="c-opt__text">${t}</span>
          <span class="c-opt__score">${a}</span></div>`).join("")+[5,6,7,8].map(t=>`<div class="c-opt c-opt--blue is-hidden"><span class="c-opt__n">${t}</span>
          <span class="c-opt__rule"></span><span class="c-opt__text">Sleeping</span>
          <span class="c-opt__score">33</span></div>`).join("");return d(`<div class="c-opts">${e}</div>`)}}],notes:["<strong>A hidden answer is still in the file, at opacity 0.</strong> Rows five to eight carry real text and a real score with their opacity set to zero, not blanked. Anything exporting this — or inspecting the DOM of a client built from it — reads the answers before the player finds them. <strong>Flag to engineering: the hidden rows must not ship their text.</strong>","Seven of the eight rows are named <code>Answerr option</code>, with two r's; the fourth is <code>Answer Option</code>. Eight instances, two spellings, neither matching the component.","Every label is <strong>lower case in the file and renders in capitals</strong> — <code>textCase: UPPER</code> on the node, not in the text style. The same trick the Attempts Box uses.","Green is <code>TV/Status/Success</code> with a <code>Game UI/Green 1</code> edge, blue is <code>TV/Status/Wait</code> with a <code>Primary Solid</code> edge. So found and not-yet-found are the same two gradients the rest of the game layer uses for success and waiting."]},E=`<div class="c-panel c-csq__timer"><div class="c-boxc">
      <span class="c-boxc__n">32s</span>
      <span class="c-boxc__bar" style="width:259px"><span class="c-boxc__fill" style="width:209px"></span></span>
    </div></div>
    <div class="c-hlpanel">
      <div class="c-hlpanel__btn">${v}<span>Higher</span></div>
      <div class="c-hlpanel__btn">${k}<span>lower</span></div>
    </div>`,ve={id:"c-card-sharks-question",title:"Card Sharks Question",group:"Game",figma:"3752:30765",description:"418 × 398 — the Score Box timer over the Higher/Lower panel, on a 16 gap. This is how every Card Sharks question is posed.",tokens:{colour:["TV/Base/Neutral","TV/Game UI/Yellow","TV/Surface/Game Panel","TV/Surface/Game Panel Border","TV/Transparent/White 10"],type:["Game/M"]},variants:[{label:"Default",el:()=>d(`<div class="c-csq">${E}</div>`)},{label:"with Card",el:()=>d(`<div class="c-csq-wide">
        <div class="c-panel c-cardbox"><div class="c-cardbox__card">
          <span class="c-cardbox__pip">9♦</span><span class="c-cardbox__pip c-cardbox__pip--b">9♦</span>
        </div></div>
        <div class="c-csq">${E}</div></div>`)}],notes:["It is <strong>an assembly, not a new drawing</strong>: a <code>Score Box</code> in its Timer variant over the <code>Higher/Lower</code> panel, on a 16 gap. Both are already in this catalog on their own.","The second variant, <code>with Card</code>, puts the <code>Card Box</code> beside it: 310 then 418 with a 25 gap, 753 in all. It is the catalog's own Card Box, not a second drawing of one."]},D="assets/components/gkb/",M={Default:{w:848,blocks:[["QWERTYUIOP","ASDFGHJKLZ","XCVBNM_<"]],acts:"mic",skip:"Skip",go:"go"},"Letters with Digit":{w:1010,blocks:[["QWERTYUIOP","ASDFGHJKLZ","XCVBNM_<"],["123","456","978"]],acts:"mic",skip:"Skip",go:"go"},Voice:{w:780,blocks:[],voice:!0,acts:"mic",skip:"Skip",go:"white"},Numeric:{w:700,blocks:[["12345","67890<"]],fill:!0,acts:"pair",skip:"Skip Question",go:"go"},Multiselect:{w:700,blocks:[["ABCD"]],fill:!0,focus:"B",on:"C",acts:"pair",skip:"Skip",go:"white"},"Coordinate Input":{w:700,blocks:[["ABCD","1234"]],fill:!0,acts:"pair",skip:"Skip Question",go:"go"}},W=e=>{const t=M[e],a=n=>{const u=["c-gkb__k",t.fill&&"c-gkb__k--fill",!t.fill&&(n==="_"||n==="<")&&"c-gkb__k--wide",n===t.on&&"c-gkb__k--on",n===t.focus&&"c-gkb__k--focus"].filter(Boolean).join(" "),V=n==="_"?`<img src="${D}space.svg" alt="Space" width="24" height="24">`:n==="<"?`<img src="${D}delete.svg" alt="Delete" width="32" height="32">`:n;return`<span class="${u}">${V}</span>`},s=n=>t.fill?`style="width:${e==="Numeric"&&n.length<6?5*96.67+4*8:620}px;margin:0 auto"`:"",p=t.blocks.length?`<div class="c-gkb__keys"${t.fill?' style="width:620px"':""}>${t.blocks.map(n=>`<div class="c-gkb__block"${t.fill?' style="width:100%"':""}>${n.map(u=>`<div class="c-gkb__row" ${s(u)}>${[...u].map(a).join("")}</div>`).join("")}</div>`).join("")}</div>`:"",r=t.voice?`<div class="c-kb__mic"><span class="c-kb__halo"><span><span>${c("Mic",44)}</span></span></span>
      <span class="c-kb__lt"><b>Listening...</b><i>Speak now</i></span></div>`:"",g=`<div class="c-gkb__acts" style="width:${t.acts==="mic"?700:620}px">
      <span class="c-gkb__a c-gkb__a--skip">${t.skip}</span>
      ${t.acts==="mic"?`<span class="c-gkb__a c-gkb__a--mic"><img src="${D}mic.svg" alt="Mic" width="32" height="32"></span>`:""}
      <span class="c-gkb__a c-gkb__a--${t.go}">Submit Answer</span></div>`;return d(`<div class="c-gkb" style="width:${t.w}px">${p}${r}${g}</div>`)},xe={id:"c-game-keyboard",title:"Keyboard (game)",group:"Game",figma:"2565:2733",description:"The in-game input panel in six shapes. Six, because The 1% Club asks for an answer six different ways; Match Game and Family Feud use two of them.",tokens:{colour:["TV/Transparent/Dark 80","TV/Border/White 20","TV/Base/Neutral","TV/Base/Light","TV/Button/Secondary","TV/Button/Primary"],type:["Heading/S","Body/L"]},wide:!0,variants:["Letters with Digit","Voice","Default","Numeric","Multiselect","Coordinate Input"].map(e=>({label:e,el:()=>W(e)})),notes:["<strong>It is a different keyboard from <code>Email Keyboard</code> entirely</strong> — a dark panel at <code>Transparent/Dark 80</code> radius 24 with 64 × 64 keys at radius 8, against the <code>Base/Neutral</code> slab with 95 × 90 square keys. Two components called keyboard, sharing nothing.","Its letters are <strong>QWERTY</strong> while the Email Keyboard is <strong>alphabetical</strong>. Same product, two orders.","<strong>Auto layout, rows centred</strong> (re-read 2026-10-19): keys 64 on an 8 gap, the letter and digit blocks 10 apart, the button row 24 below — so the third row (X–M, Space, Delete) sits centred under the first two. The letter layouts now carry <strong>Space and Delete</strong> (100 wide) and a <strong>96 Mic</strong> between Skip and Submit; Numeric has a Delete after 0. Two keys in <code>Letters with Digit</code> are 62 wide in the file (G and 1) — drawn at 64.","<code>Multiselect</code> shows its three key states: B <strong>focused</strong> (4px Primary Solid ring), C <strong>selected</strong> (white), A and D at rest.","Its six kinds nearly match the six <code>Game Type Tags</code> — but the keyboard has <em>Coordinate Input</em> and <em>Multiselect</em> and no up/down or time-limited. Two lists of six that do not match.","<code>Submit Answer</code> is the primary gradient on four layouts and a plain white button on <code>Multiselect</code> and <code>Voice</code>. <strong>Worth reconciling.</strong>"]},ye={id:"c-loading",title:"Loading state",group:"Feedback",figma:"13523:20837",description:"The spinner over “Loading your progress…”, at full screen and as a 1665 × 323 band.",tokens:{colour:["TV/Base/Light","TV/Loader/Spin"],type:["Heading/L"]},wide:!0,variants:[{label:"▶ Band (1665 × 323)",el:()=>d(`<div class="c-loading" style="height:323px;justify-content:center">
        <span class="c-loader"></span><span>Loading your progress...</span></div>`)}],notes:["<strong>The two are the same contents in two frames</strong> — <code>Loading state - 1</code> is 1920 × 1080 and <code>Loading state - 2</code> is 1665 × 323, and the spinner and the sentence are identical in both. One component with a size would do. The full-screen one is not drawn here; it is the band in a 1080-tall box.","The spinner is an instance of <code>Loader Big</code> — <strong>the same one the splash screen uses</strong> — a 100 ring 14 thick filled with the <code>TV/Loader/Spin</code> angular gradient: white held for the first 17.6% of the turn, then fading to nothing, with the hard cut at six o'clock. It was drawn here as a bordered circle with one blue side, which is a generic CSS spinner and not this product's. The conic gradient is a fill and the hole is a mask, because a CSS border cannot carry a gradient.","<strong>The rotation is this rebuild's</strong> — <code>Loader Big</code> has a <code>Frame 3</code> variant and no motion at all, so the file carries no duration, easing or direction. 900ms linear, clockwise, and it stops under <code>prefers-reduced-motion</code>.","The sentence ends in three dots typed as full stops rather than an ellipsis."]},i=e=>{const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild},b=e=>`font-family:var(--type-${e}-family);font-weight:var(--type-${e}-weight);font-size:var(--type-${e}-size);line-height:var(--type-${e}-line);letter-spacing:var(--type-${e}-tracking);text-transform:var(--type-${e}-case)`;l("css-c-button",`
/* Read off the Button set in OTT TV Design - Redesign, 2026-12-01. Three things
   this catalog had wrong, and all three were inventions rather than drift:

   . NO VARIANT HAS A STROKE AT REST. Secondary carried a White/20% hairline
     here and Outline a solid light one; the component has neither. The only
     stroke in the whole set is the focus ring.
   . Outline is a FILL, not an outline: White/10%, with no stroke at all. It
     was drawn here as a transparent box with a light border, which is a
     different control.
   . The focus ring is 6px TV/Focus/Ring Color -- cyan -- not a 1px light
     border. Six is the one focus width the whole product uses.

   Radius is 15, not 12: TV/Radius/M moved with the redesign's quarter. */
.c-btn {
  width: 240px; height: 72px; border-radius: 15px;
  display: flex; align-items: center; justify-content: center; gap: 10px;
  padding: 20px 32px; box-sizing: border-box; border: 0;
  ${b("body-l")}; color: var(--tv-base-light); white-space: nowrap;
}
.c-btn > svg { flex: none; }
/* The label is TV/Base/BLACK, not Base/Dark -- read off Type=Primary,
   State=Default on 2026-12-03. Base/Dark moved to Midnight with the redesign,
   so a Base/Dark label on a white button came out blue. */
.c-btn--primary   { background: var(--tv-base-light); color: var(--tv-base-black); }
.c-btn--secondary { background: var(--tv-button-secondary); }
.c-btn--ghost     { background: none; }
.c-btn--outline   { background: var(--tv-transparent-white-10); }
/* The focus ground is TV/Button/Primary, which the redesign re-cut from blue to
   White -> Midnight/100, so the label flips to TV/Base/Dark -- the pair the
   primary button already uses at rest. The ring is drawn as a box-shadow so it
   does not change the control's box: the component's 6px stroke is outside. */
/* Focus is the RING ONLY, and the button keeps its own ground. Decided by
   design on 2026-12-03 and changed in the file with it.
   Before, all four Focus variants carried the same white fill -- which is also
   Primary's ground at rest -- so a focused Secondary beside a resting Primary
   read as two identical white pills. It showed up twice: the Delete Account
   dialog and the Welcome screen's Sign In / Sign Up pair. */
.c-btn.is-focus   { box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }
.c-btn.is-disabled { opacity: .4; }
`);const f=(e,t,a="Play Now",s="Play")=>i(`<div class="c-btn c-btn--${e}${t?` is-${t}`:""}">
       ${s?c(s):""}${a?`<span>${a}</span>`:""}
     </div>`),ke={id:"c-button",title:"Button",group:"Controls",figma:"276:2415",description:"240 × 72, radius 15. Four types and three states; the icon and the label are each optional. No type has a stroke at rest — the only stroke in the set is the 6px cyan focus ring. Outline is a White/10% fill, not an outline.",tokens:{colour:["TV/Base/Dark","TV/Base/Light","TV/Button/Primary","TV/Button/Secondary","TV/Focus/Ring Color","TV/Transparent/White 10"],type:["Body/L"]},variants:[{label:"Primary · Default",el:()=>f("primary")},{label:"Primary · Focus",el:()=>f("primary","focus")},{label:"Primary · Disabled",el:()=>f("primary","disabled")},{label:"Secondary · Default",el:()=>f("secondary",void 0,"Episodes","List")},{label:"Secondary · Focus",el:()=>f("secondary","focus","Episodes","List")},{label:"Ghost · Default",el:()=>f("ghost",void 0,"Home","Home")},{label:"Ghost · Focus",el:()=>f("ghost","focus","Home","Home")},{label:"Outline · Default",el:()=>f("outline",void 0,"Log Out","Logout")},{label:"Outline · Focus",el:()=>f("outline","focus","Log Out","Logout")}],notes:["<strong>Focus is the ring and nothing else</strong>, since 2026-12-03. It used to fill every type with the same white — the ground <code>Primary</code> already has at rest — so a focused <code>Secondary</code> beside a resting <code>Primary</code> read as two identical white pills, on the Delete Account dialog and on Welcome. Each type now keeps its own ground under the 6px <code>TV/Focus/Ring Color</code> ring. <strong>Changed in the file too</strong>, on all four <code>State=Focus</code> variants of 276:2415.","Six variants in Figma carry padding <code>20px 335px</code> on a 240-wide box, which cannot be right — a leftover from a wider frame. The <code>20px 32px</code> from the Focus and Secondary variants is used here. <strong>Worth fixing in the file.</strong>","The <strong>Disabled</strong> variants read identical to Default in the file — same fills, same border, same text colour. The 40% dim here is this rebuild's guess, not a measurement. <strong>Needs a decision.</strong>","The icons are the real set, exported from the <code>Icon</code> component."]};l("css-c-tag",`
/* Seven types, read off 1021:8565 on 2026-12-01. Every coloured tag prints in
   TV/Base/Black -- New on Tags/Primary green, Played on Cyan/400, Prime Time on
   Game UI/Yellow, Events on Tags/Mission. Only Interactive and Info are light on
   dark. The label was white on green here, which is what the designer caught. */
.c-tag { display: inline-flex; align-items: center; gap: 6px; border-radius: var(--tv-radius-xs);
  padding: 4px 8px; box-sizing: border-box; ${b("label-s")};
  color: var(--tv-base-light); background: var(--tv-base-dark); }
.c-tag > svg { flex: none; }
.c-tag--interactive { backdrop-filter: blur(8px); }
.c-tag--new    { background: var(--tv-tags-primary); color: var(--tv-base-black); }
.c-tag--played { background: var(--cyan-400); color: var(--tv-base-black); }
.c-tag--prime  { background: var(--tv-game-ui-yellow); color: var(--tv-base-black); }
.c-tag--events { background: var(--tv-tags-mission); color: var(--tv-base-black); }
/* Info is the odd size: 48 high, Heading/S in capitals, on Base/Dark. It was
   drawn here as a green outline, which the file has never had. */
.c-tag--info  { padding: 8px 16px; ${b("heading-s")}; text-transform: uppercase; }
`);const _e={id:"c-tag",title:"Tag",group:"Content",figma:"1021:8565",description:"Label laid over an asset. Seven types; most are 24 high with 5px corners and Label/S, and every coloured one prints in TV/Base/Black.",tokens:{colour:["Cyan/400","TV/Base/Black","TV/Base/Dark","TV/Base/Light","TV/Game UI/Yellow","TV/Tags/Mission","TV/Tags/Primary"],type:["Heading/S","Label/S"]},variants:[{label:"Interactive",el:()=>i(`<span class="c-tag c-tag--interactive">${c("Gamepad",16)}Interactive</span>`)},{label:"New",el:()=>i('<span class="c-tag c-tag--new">NEW</span>')},{label:"Played",el:()=>i(`<span class="c-tag c-tag--played">${c("Done",16)}PLAYED</span>`)},{label:"Prime Time",el:()=>i(`<span class="c-tag c-tag--prime">${c("Crown",16)}PRIME TIME</span>`)},{label:"Events",el:()=>i(`<span class="c-tag c-tag--events">${c("Target",16)}Events</span>`)},{label:"Info",el:()=>i(`<span class="c-tag c-tag--info">${c("Crown",32)}Guest</span>`)}],notes:["<code>12563:16830</code> is an <em>instance</em> of this, not a component of its own — it sits in the Game Type Tags Row. Nothing extra to draw.","<strong>Game Type</strong> is the eighth type and is not here: in the file it is an empty wrapper around the separate <code>Game Type Tag</code> component, so it has no appearance of its own.","<code>Interactive</code> uses a Material icon ligature in the file (<code>gamepad</code>, 16px) rather than the icon component; the set's own <code>Gamepad</code> is used here."]};l("css-c-toggle",`
.c-toggle { width: 280px; height: 72px; border-radius: var(--tv-radius-m); box-sizing: border-box;
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding: 19px 16px; background: var(--tv-button-secondary);
  /* NO EDGE. On and Off carry no stroke at all -- design removed it on
     2026-12-02, and all three variants of 701:11494 read back empty strokes.
     Only Focus has one, 6px Focus/Ring Color, and it is an inset shadow rather
     than a border: in Figma a stroke takes no layout space, and the room left
     for the label is exactly what "PlayAlong OFF" needs --
     280 - 16 - 16 - 70 - 16 = 162. A CSS border ate 1px a side, OFF no longer
     fit, and the switch jumped every toggle. */
  ${b("body-l")}; color: var(--tv-base-light);
  white-space: nowrap; cursor: default; }
/* And the label can never push the switch: it takes the room it is given. */
.c-toggle > span:first-child { flex: 1 1 auto; min-width: 0; }
.c-toggle.is-focus { box-shadow: inset 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }
/* 70 x 40, radius 10, a 2px white edge; the knob is 32 x 32 at radius 6 and
   sits at x 4 or x 34, so it travels 30. Measured off all three variants on
   2026-12-02 -- the track was 35 here with a 36-wide knob, which is the shape
   before the redesign. */
.c-toggle__track { width: 70px; height: 40px; border-radius: 10px; flex: none; box-sizing: border-box;
  border: 2px solid var(--tv-base-light); display: flex; align-items: center; padding: 2px; }
.c-toggle__knob { width: 32px; height: 32px; border-radius: 6px; background: var(--tv-base-light);
  transition: transform .18s cubic-bezier(.3,.9,.3,1); transform: translateX(0); }
.c-toggle--on .c-toggle__knob { transform: translateX(30px); }
.c-toggle--live { cursor: pointer; }
/* Off is dimmed, not just moved: the track and knob drop back so the state
   reads at three metres without having to find the knob. In the file it is the
   two PAINTS at 50% -- stroke White @50 and knob White @50 -- and since the
   knob sits inside the track, one opacity on the track composites identically. */
.c-toggle--off .c-toggle__track { opacity: .5; }
.c-toggle__track { transition: opacity .18s ease; }
`);const B=(e,t=!1)=>i(`<div class="c-toggle c-toggle--${e?"on":"off"}${t?" is-focus":""}">
       <span>PlayAlong ${e?"ON":"OFF"}</span>
       <span class="c-toggle__track"><span class="c-toggle__knob"></span></span>
     </div>`),U=()=>{const e=B(!1);e.classList.add("c-toggle--live"),e.setAttribute("role","switch"),e.setAttribute("aria-checked","false"),e.tabIndex=0;const t=()=>{const a=e.classList.toggle("c-toggle--on");e.classList.toggle("c-toggle--off",!a),e.setAttribute("aria-checked",String(a)),e.querySelector("span").textContent=`PlayAlong ${a?"ON":"OFF"}`};return e.addEventListener("click",t),e.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t())}),e},Te={id:"c-toggle",title:"Toggle",group:"Controls",figma:"701:11494",description:"280 × 72, no edge — only Focus has a stroke. Label on the left, a 70 × 40 track on the right whose 32 × 32 knob sits at one end and travels 30.",tokens:{colour:["TV/Base/Light","TV/Border/White 20","TV/Button/Primary Solid","TV/Button/Secondary"],type:["Body/L"]},variants:[{label:"Off",el:()=>B(!1)},{label:"On",el:()=>B(!0)},{label:"Focus",el:()=>B(!0,!0)},{label:"▶ Live — click or press Enter",el:U}],notes:["Focus is a <strong>6px</strong> <code>Primary Solid</code> edge here, which is the focus-ring token — so the border grows 5px inward and the content shifts. In the file it is drawn the same way."]};l("css-c-tabsitem",`
/* FOUR STATES, read off 1209:8405 on 2026-12-07. Design split focus from
   selection: there is a Selected with Focus variant now, so the two are
   separate axes rather than one list of three.

   SELECTION IS THE GROUND, FOCUS IS THE RING. Default and Focus share
   TV/Transparent/White 25 with a TV/Text/Primary label; Selected and Selected
   with Focus share TV/Button/Secondary with a Base/Light one. The ring is
   added on top of whichever ground is underneath.

   TWO THINGS THAT CHANGED HERE. Default bound the PRIMITIVE White/20% because
   the TV set had no semantic token at that value -- it binds
   TV/Transparent/White 25 now, which does exist, so the primitive is gone. And
   Focus used to be the Selected ground plus the ring; it is the Default ground
   plus the ring, and Selected with Focus is the one that carries the plate. */
.c-tab { white-space: nowrap; height: 56px; box-sizing: border-box; display: inline-flex; align-items: center;
  justify-content: center; padding: 12px 24px; border-radius: var(--tv-radius-m);
  border: 0; background: var(--tv-transparent-white-25); ${b("body-l")}; }
.c-tab.is-selected { border-radius: var(--tv-radius-s); background: var(--tv-button-secondary);
  backdrop-filter: blur(12px); }
/* THE UNSELECTED LABEL IS A GRADIENT, not a flat colour: the paint style
   TV/Button/Primary, white to #DFE6FF across the width. It was
   TV/Text/Primary, a flat #C7D2FF, so the label is markedly brighter now.
   It needs an element of its own -- background-clip: text paints the TEXT with
   the element's background, and .c-tab's background is the plate. That is why
   a tab is two spans and why the tab() helper below exists. */
.c-tab__l { background-image: var(--gradient-tv-button-primary);
  -webkit-background-clip: text; background-clip: text; color: transparent; }
/* Selected goes back to a flat fill -- Base/Light on the plate. */
.c-tab.is-selected .c-tab__l { background-image: none; color: var(--tv-base-light); }
/* The ring is 6px and OUTSIDE -- the variant measures 151 x 56 and renders
   163 x 68 -- so it is a box-shadow, not a border. A border would eat the
   padding instead of covering the gap to the next tab. Radius drops to S the
   moment a tab is focused or selected, which is the file's, not a choice. */
.c-tab.is-focus { border-radius: var(--tv-radius-s);
  box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }
/* THE FILE DROPS THE BLUR ON THIS ONE. Selected carries a 12 background blur
   and Selected with Focus carries none, which is reproduced rather than
   tidied -- see the note on the component. */
.c-tab.is-selected.is-focus { backdrop-filter: none; }
`);const x=(e,t="")=>`<span class="c-tab${t?` ${t}`:""}"><span class="c-tab__l">${e}</span></span>`,Se={id:"c-tabs-item",title:"Tabs Item",group:"Navigation",figma:"1209:8405",description:"One tab, 56 high. <strong>Selection is the ground, focus is the ring</strong>: Default and Focus rest on <code>TV/Transparent/White 25</code> at radius 15 and 10; Selected and Selected with Focus take the <code>Button/Secondary</code> plate. The 6px ring sits outside, over whichever ground is underneath.",tokens:{colour:["TV/Base/Light","TV/Button/Secondary","TV/Focus/Ring Color","TV/Text/Primary","TV/Transparent/White 25"],type:[]},variants:[{label:"Default",el:()=>i(x("Season 3"))},{label:"Selected",el:()=>i(x("Season 4","is-selected"))},{label:"Focus",el:()=>i(x("Season 4","is-focus"))},{label:"Selected with Focus",el:()=>i(x("Season 4","is-selected is-focus"))},{label:"▶ Live — hover to focus, click to select",el:()=>{const e=i(`<div style="display:flex;gap:24px">${x("Season 4","is-selected")}${x("Season 3")}${x("Season 2")}</div>`);return e.querySelectorAll(".c-tab").forEach(t=>{t.style.cursor="pointer",t.addEventListener("mouseenter",()=>{e.querySelectorAll(".c-tab").forEach(a=>a.classList.remove("is-focus")),t.classList.add("is-focus")}),t.addEventListener("mouseleave",()=>t.classList.remove("is-focus")),t.addEventListener("click",()=>{e.querySelectorAll(".c-tab").forEach(a=>a.classList.remove("is-selected")),t.classList.add("is-selected")})}),e}}],notes:["The label binds <strong><code>Body/L</code></strong> — Rubik 24/39. It was a loose Rubik 24/32 until 2026-12-07, when design bound it.","<strong>The unselected label is a gradient</strong>, not a flat colour: the paint style <code>TV/Button/Primary</code>, white to <code>#DFE6FF</code> across the width, where it used to be a flat <code>TV/Text/Primary</code>. That is why a tab is two elements here — <code>background-clip: text</code> needs the gradient on the label itself, and the tab's own background is the plate.","<strong>Default is radius 15, the other three are radius 10</strong>, so the corner tightens the moment a tab is focused or selected. Reproduced, not tidied — but it is probably unintended.","<strong><code>Selected</code> carries a 12 background blur and <code>Selected with Focus</code> carries none.</strong> Focusing a selected tab should not drop its blur; reproduced here, and <strong>worth a look in the file</strong>.",`The component's own description in Figma still reads <em>"State: Selected, Default, Focus"</em> — it was not updated when the fourth state was added. <strong>Worth editing in the file</strong>, since that text is what an agent reads first.`]};l("css-c-checkbox",`
.c-check { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; }
.c-check.is-focusring { background: var(--web-transparent-white-25); }
.c-check__box { width: 24px; height: 24px; border-radius: var(--tv-radius-xs); box-sizing: border-box;
  border: 2px solid var(--tv-base-light); display: grid; place-items: center; }
/* Selected is CYAN with a BLACK tick -- read off 10432:15304 in the redesign
   file, 2026-12-01: the 27 vector fills Cyan/400 and the tick is TV/Base/Black.
   It filled with TV/Button/Primary Solid here, which the redesign re-cut to
   White, and kept a white tick: a white box with a white tick inside it.
   The 44 focus circle keeps Web/Transparent/White 25 -- checked, and that IS
   what the component uses, odd as a web token on a TV control looks. */
.c-check.is-selected .c-check__box { background: var(--tv-focus-ring-color);
  border-color: var(--tv-focus-ring-color); }
.c-check__tick { width: 14px; height: 8px; border-left: 2.5px solid var(--tv-base-light);
  border-bottom: 2.5px solid var(--tv-base-light); transform: rotate(-45deg) translate(1px, -2px); }
.c-check.is-selected .c-check__tick { border-left-color: var(--tv-base-black);
  border-bottom-color: var(--tv-base-black); }
`);const T=(e,t)=>i(`<span class="c-check${t?" is-focusring":""}${e?" is-selected":""}">
       <span class="c-check__box">${e?'<span class="c-check__tick"></span>':""}</span>
     </span>`),H=()=>{const e=T(!1,!1);e.style.cursor="pointer",e.tabIndex=0,e.setAttribute("role","checkbox");const t=()=>{const a=e.classList.toggle("is-selected");e.setAttribute("aria-checked",String(a)),e.querySelector(".c-check__box").innerHTML=a?'<span class="c-check__tick"></span>':""};return e.addEventListener("click",t),e.addEventListener("focus",()=>e.classList.add("is-focusring")),e.addEventListener("blur",()=>e.classList.remove("is-focusring")),e.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t())}),e},Be={id:"c-checkbox",title:"Checkbox",group:"Controls",figma:"10432:15304",description:"24 × 24 box in a 32 frame. Focus is a 44 circle behind it — exactly the ten-foot focus-target floor. Selected is CYAN with a black tick, not a filled white box.",tokens:{colour:["TV/Base/Light","TV/Button/Primary Solid","Web/Transparent/White 25"],type:[]},variants:[{label:"Default",el:()=>T(!1,!1)},{label:"Selected",el:()=>T(!0,!1)},{label:"Focus",el:()=>T(!1,!0)},{label:"Focus Selected",el:()=>T(!0,!0)},{label:"▶ Live — click or tab to it",el:H}],notes:["The focus halo binds <code>Web/Transparent/White 25</code> — a <strong>web</strong> token on a TV control. Either the control is web, or the binding is wrong.","Its border is <code>2.4px</code> in the file, a scaling leftover; drawn at 2 here."]};l("css-c-dots",`
.c-dots { display: inline-flex; align-items: center; gap: 22px; height: 24px; }
.c-dots__d { border-radius: 50%; background: var(--tv-base-light); }
.c-dots__d--on  { width: 24px; height: 24px; }
.c-dots__d--off { width: 14px; height: 14px; opacity: .4; }
`);const Ve={id:"c-dots",title:"Dots",group:"Navigation",figma:"596:2669",description:"Rail pagination, 96 × 24. The current page is a 24 dot, the rest are 14, spaced 22 apart.",tokens:{colour:["TV/Base/Light"],type:[]},variants:[{label:"Three pages, first active",el:()=>i(`<span class="c-dots"><span class="c-dots__d c-dots__d--on"></span>
        <span class="c-dots__d c-dots__d--off"></span>
        <span class="c-dots__d c-dots__d--off"></span></span>`)}],notes:["All three dots are <code>TV/Base/Light</code> in the file with no opacity recorded on the inactive ones; the 40% here is a rebuild choice so the active dot reads. <strong>Needs confirming.</strong>"]};l("css-c-iconset",`
.c-iconset { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: 14px; width: 100%; }
.c-iconset__cell { position: relative; display: flex; flex-direction: column; align-items: center;
  gap: 8px; padding: 14px 6px; border-radius: var(--tv-radius-s); border: 1px solid var(--tv-border-white-20);
  color: var(--tv-base-light); cursor: pointer; background: none;
  font: inherit; transition: border-color .12s ease, background .12s ease; }
.c-iconset__cell:hover { border-color: var(--tv-button-primary-solid);
  background: var(--tv-button-secondary); }
.c-iconset__cell:focus-visible { outline: var(--tv-focus-ring-width) solid var(--tv-focus-ring-color);
  outline-offset: 2px; }
.c-iconset__cell.is-copied { border-color: var(--tv-game-ui-green-1); }
.c-iconset__hint { position: absolute; inset: auto 0 3px; font-size: 8px; opacity: 0;
  color: var(--tv-text-primary); transition: opacity .12s ease; }
.c-iconset__cell:hover .c-iconset__hint { opacity: .7; }
.c-iconset__cell.is-copied .c-iconset__hint { opacity: 1; color: var(--tv-game-ui-green-1); }
.c-iconset__name { font-family: var(--mono, monospace); font-size: 10px;
  color: var(--tv-text-primary); text-align: center; word-break: break-word; }
`);const Le={id:"c-icons",title:"Icons",group:"Content",figma:"629:1861",description:`The product icon set — ${L.length} of the 55 in Figma, exported as SVG and drawn in currentColor, so an icon takes the colour of whatever it sits in.`,tokens:{colour:["TV/Base/Light"],type:[]},wide:!0,variants:[{label:`${L.length} icons at 32 — click to download the .svg, shift-click to copy the markup`,el:()=>{const e=i('<div class="c-iconset"></div>');for(const t of L){const a=i(`<button type="button" class="c-iconset__cell" title="Download ${t}.svg — hold shift to copy the markup instead">
             ${c(t)}<span class="c-iconset__name">${t}</span>
             <span class="c-iconset__hint">download · shift to copy</span>
           </button>`);a.addEventListener("click",async s=>{const p=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">${R[t]}</svg>`,r=a.querySelector(".c-iconset__hint");let g;if(s.shiftKey)try{await navigator.clipboard.writeText(p),g="copied"}catch{g="copy failed"}else{const n=URL.createObjectURL(new Blob([p],{type:"image/svg+xml"})),u=document.createElement("a");u.href=n,u.download=`${t.replace(/[^a-z0-9]+/gi,"-").toLowerCase()}.svg`,u.click(),URL.revokeObjectURL(n),g="downloaded"}a.classList.add("is-copied"),r.textContent=g,setTimeout(()=>{a.classList.remove("is-copied"),r.textContent="download · shift to copy"},1400)}),e.appendChild(a)}return e}}],notes:["Three of the 55 are not here. <code>Avatar with Frame</code> and <code>Stacked-Avatar-StackStage2</code> are bare rectangles in the file — placeholders rather than icons — and <code>Processing</code> is a conic gradient, which belongs in CSS rather than in a path. Left out rather than faked.","Each is drawn in <code>currentColor</code>, so it takes the colour of whatever it sits in, and carries a <code>viewBox</code> rather than a fixed size.","Click downloads a real <code>.svg</code>; <strong>shift-click copies the markup</strong>. A browser cannot put a file on the clipboard — <code>ClipboardItem</code> only accepts sanitised types and <code>image/svg+xml</code> is not one — and pasting the markup as text is what makes Figma rebuild it as vectors anyway."]};l("css-c-input",`
.c-input { width: 710px; display: flex; flex-direction: column; gap: 10px; }
.c-input__box {
  height: 72px; box-sizing: border-box; border-radius: var(--tv-radius-m);
  display: flex; align-items: center; gap: 10px; padding: 20px 32px;
  background: var(--tv-transparent-dark-25);
  /* Figma strokes OUTSIDE, so the box keeps its 72 whatever the ring weighs. */
  box-shadow: 0 0 0 2px var(--tv-border-white-20);
  ${b("body-l")}; color: var(--tv-base-light);
}
.c-input__ico { opacity: .5; flex: none; display: flex; }
.c-input__ph  { opacity: .5; }
.c-input.is-focus  .c-input__box { box-shadow: 0 0 0 6px var(--tv-focus-ring-color); }
.c-input.is-typing .c-input__box { box-shadow: 0 0 0 2px var(--tv-text-primary); }
.c-input.is-alert  .c-input__box { background: var(--tv-transparent-red-50); box-shadow: none; }
.c-input.is-alert.is-focus .c-input__box { box-shadow: 0 0 0 6px var(--tv-focus-ring-color); }
.c-input.is-disabled .c-input__box { opacity: .5; }
.c-input__caret { display: inline-block; width: 2px; height: 31px; margin-left: 2px;
  background: var(--tv-base-light); animation: c-input-caret 1s step-end infinite; }
@keyframes c-input-caret { 50% { opacity: 0; } }
.c-input__msg { display: flex; align-items: center; gap: 12px; min-height: 32px;
  ${b("body-m")}; color: var(--tv-base-light); }
.c-input__msg > svg { color: var(--tv-game-ui-red-1); flex: none; }
`);const m=(e,t,a,s="Email")=>{const p=e==="alert"||e==="alert-focus",r=e==="focus"||e==="alert-focus"||e==="typing-focus",g=e==="typing"||e==="typing-focus",n=e==="typed"||g,u=["c-input",r&&"is-focus",g&&!r&&"is-typing",p&&"is-alert",e==="disabled"&&"is-disabled"].filter(Boolean).join(" ");return i(`<div class="${u}">
      <div class="c-input__box">
        ${s?`<span class="c-input__ico">${c(s)}</span>`:""}
        <span class="${n?"":"c-input__ph"}">${t}</span>${g?'<i class="c-input__caret"></i>':""}
      </div>
      ${a!==void 0?`<div class="c-input__msg">${c("Alert",32)}<span>${a}</span></div>`:""}
    </div>`)},$e={id:"c-input",title:"Input",group:"Controls",figma:"7233:9283",description:"710 × 72 — the TV text field, on every sign-in, sign-up and reset screen. Eight states, and three different rings between them.",tokens:{colour:["TV/Transparent/Dark 25","TV/Transparent/Red 50","TV/Border/White 20","TV/Text/Primary","TV/Button/Primary Solid","TV/Base/Light","TV/Game UI/Red 1"],type:["Body/L","Body/M"]},wide:!0,variants:[{label:"Default",el:()=>m("default","Email Address")},{label:"Focus",el:()=>m("focus","Email Address")},{label:"Typing",el:()=>m("typing","abc")},{label:"Typing Focus",el:()=>m("typing-focus","abc")},{label:"Typed",el:()=>m("typed","abc")},{label:"Disabled",el:()=>m("disabled","Email Address")},{label:"Alert",el:()=>m("alert","Email Address","Message text")},{label:"Alert with Focus",el:()=>m("alert-focus","Email Address","Message text")}],notes:["<strong>Three rings, not two.</strong> Idle is <code>Border/White 20</code> at 2, <strong>Typing is <code>Text/Primary</code> at 2</strong> — not blue — and focus is the focus-ring token at 6. So a field being typed into is not drawn as a focused one, which is why the set carries <code>Typing</code> and <code>Typing Focus</code> separately.","A <strong>placeholder is drawn at 50%</strong> and a typed value at full strength. Same node, same token, different opacity — so the two do read differently, and the caret is a 2 × 31 white rule.","<code>Disabled</code> dims the whole field to 50%, including its ring. It is the only state that does.","Every variant carries the <code>Input messages</code> row, so the component is <strong>114 high whether or not there is a message</strong> — the box is 72 and the row is 32 with a 10 gap. The auth screens hide the row, which is why a field there measures 72.","The leading icon is an instance at 50% opacity. <strong>The auth screens turn it off</strong>, so no shipped screen shows it; the component has it.","Both rings are drawn <code>OUTSIDE</code> in Figma, so the box stays 72 high whether the ring weighs 2 or 4. Rebuilt as a <code>box-shadow</code> for the same reason — a CSS border would eat the padding.","The alert fill <code>TV/Transparent/Red 50</code> replaces the ring rather than joining it: an alert that is not focused has <strong>no border at all</strong>.","The message copy is the literal string <code>Message text</code> in every variant — the file never writes a real one here. Only Sign Up — 12 carries real sentences."]};l("css-c-chkmsg",`
.c-chkmsg { display: inline-flex; align-items: center; gap: 12px; box-sizing: border-box;
  ${b("label-m")}; color: var(--tv-base-light); text-transform: none; white-space: nowrap; }
.c-chkmsg.is-focus { padding: 4px; border-radius: var(--tv-radius-s);
  box-shadow: 0 0 0 6px var(--tv-focus-ring-color); }
.c-chkmsg .c-check { width: 32px; height: 32px; }
`);const S=(e,t,a="Show Password")=>i(`<span class="c-chkmsg${t?" is-focus":""}">
       <span class="c-check${e?" is-selected":""}"><span class="c-check__box">${e?'<span class="c-check__tick"></span>':""}</span></span>
       <span>${a}</span>
     </span>`),Ce={id:"c-checkbox-message",title:"Checkbox Message",group:"Controls",figma:"10432:15331",description:"A checkbox and its label, 32 high with a 12 gap. Both uses in the file are Show Password, on the sign-in and the Roku sign-up.",tokens:{colour:["TV/Base/Light","TV/Button/Primary Solid"],type:["Label/M"]},variants:[{label:"Default",el:()=>S(!1,!1)},{label:"Focus",el:()=>S(!1,!0)},{label:"Selected",el:()=>S(!0,!1)},{label:"Focus Selected",el:()=>S(!0,!0)}],notes:["<strong>Focus is on the pair, not on the box.</strong> The whole row takes 4 of padding and the focus ring at radius 8, and the plain <code>Checkbox</code> component's own 44 focus halo is not used here. Two controls, two different focus treatments for the same box. <strong>Worth reconciling.</strong>","The unfocused variants are <strong>278 wide and the focused ones 206</strong>, for the same 154-wide label. The number is whatever the frame was last left at rather than a measurement — the control hugs its content.","The label binds <code>Label/M</code>, which is <code>Rubik Medium 18 CAPS</code> in the file — but it is drawn as <em>Show Password</em>, in sentence case. Either the style or the binding is wrong. <strong>Needs a decision.</strong> Drawn here without the caps transform, as the file renders it."]};l("css-c-kb",`
/* The keys have NO fill in the file -- the keyboard's own Base/Neutral shows
   through them -- and each carries a 2px Base/Dark stroke drawn OUTSIDE. Two
   neighbours sit 2 apart, so their two strokes land on exactly the SAME 2px and
   read as one dark line. A CSS border is inside the box, so border + gap drew
   two thin edges with a lighter strip between them; an outside box-shadow
   reproduces the overlap, and the gap becomes one dark field.
   The component does NOT clip (clipsContent: false), which is what lets the
   focus ring hang off the top-left corner -- so no overflow hidden here. */
/* THE SHADOW IS THE COMPONENT'S OWN, on all six variants: the effect style
   named Keyboard -- a drop shadow, no offset, 40 blur, black at 60%. It lifts
   the panel off whatever it is laid over, which on this keyboard is a sign-up
   screen rather than a flat page.
   It is not a token. The export in the hub skips effects on purpose, so the
   value is written out here with the style named beside it.
   The style's NAME is misleading: 129 nodes in the file carry it and most are
   not keyboards -- Reward Track Tag ellipses, artwork rectangles. Worth
   renaming in Figma to what it is. */
.c-kb { width: 582px; box-sizing: border-box; border-radius: var(--tv-radius-m);
  background: var(--tv-base-neutral); display: flex; flex-wrap: wrap; gap: 2px;
  align-content: flex-start; box-shadow: 0 0 40px rgb(0 0 0 / .6); }
.c-kb__k { height: 90px; box-sizing: border-box; flex: none;
  box-shadow: 0 0 0 2px var(--tv-base-dark); display: grid; place-items: center;
  font-family: var(--type-heading-m-family); font-weight: var(--type-heading-m-weight);
  font-size: var(--type-heading-m-size); color: var(--tv-base-light); }
.c-kb__k--6 { width: 95px; }
.c-kb__k--5 { width: 114px; }
.c-kb__k--w { width: 192px; }
.c-kb__k--done { background: var(--tv-base-light); color: var(--tv-base-dark); }
/* The focus ring is 6px OUTSIDE and bound to TV/Focus/Ring Color, so it covers
   the neighbours' gap rather than shrinking its own key. A border would do
   neither. */
/* The four OUTER corners are radius 12, the keyboard's own: first key top-left,
   end of the first row top-right, Clear bottom-left, the last key bottom-right
   (Done, white). The focus ring is an outside box-shadow, so it follows its
   key's corner -- 12 inside, 18 at its outer edge, as the file's 6px ring is. */
.c-kb > .c-kb__k:first-child { border-top-left-radius: 12px; }
.c-kb--6 > .c-kb__k:nth-child(6), .c-kb--5 > .c-kb__k:nth-child(5) { border-top-right-radius: 12px; }
.c-kb > .c-kb__k:nth-last-child(3) { border-bottom-left-radius: 12px; }
.c-kb > .c-kb__k:last-child { border-bottom-right-radius: 12px; }
.c-kb__k.is-focus { position: relative; z-index: 1;
  box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }
.c-kb__listen { width: 582px; height: 640px; display: grid; place-items: center; }
.c-kb__mic { display: flex; flex-direction: column; align-items: center; gap: 12px;
  padding: 4px 0; width: 163px; }
/* One colour at three strengths, which is what the file does: the same
   Primary Solid blue at 30%, 50% and 100%. They are SIBLINGS, not nested --
   nested opacity multiplies, and 30% x 50% x 100% is one flat disc. */
.c-kb__halo { position: relative; width: 124px; height: 124px; display: grid;
  place-items: center; }
.c-kb__halo::before, .c-kb__halo::after { content: ''; position: absolute;
  border-radius: var(--tv-radius-full); background: var(--tv-button-primary-solid);
  animation: c-kb-pulse 1.8s ease-in-out infinite; }
/* ::before is the 124 ring, ::after the 106 one. The INNER one leads and the
   outer follows a fifth of a cycle later, so the motion travels outward from
   the core. They used to be half a cycle apart, which is not a wave -- it is
   two circles in opposition, one growing while the other shrinks. */
.c-kb__halo::before { --halo-o: .3; width: 124px; height: 124px; opacity: .3;
  animation-delay: .2s; }
.c-kb__halo::after  { --halo-o: .5; width: 106px; height: 106px; opacity: .5;
  animation-delay: 0s; }
/* The core and the glyph do NOT move. Scaling the whole group reads as a button
   being pressed; only the two haloes breathe, which is what an open microphone
   looks like. Figma has no animation here -- the frame is one still -- so the
   timing is a decision, not a measurement. Rest is scale 1 at the file's own
   opacity, so the still is one frame of this. */
@keyframes c-kb-pulse {
  0%, 100% { transform: scale(1);    opacity: var(--halo-o); }
  50%      { transform: scale(1.12); opacity: calc(var(--halo-o) * .45); }
}
@media (prefers-reduced-motion: reduce) {
  .c-kb__halo::before, .c-kb__halo::after { animation: none; transform: none; }
}
/* The glyph follows the component: black on the white core. */
/* z-index is the whole reason the glyph looked pale. ::after is the LAST child
   of the halo, so with everything at z-index auto it painted OVER the core --
   a 50% blue veil across a white glyph, which is exactly the colour it came out
   as. The core has to sit above both rings. */
/* The core is TV/Button/Primary Solid and the GLYPH IS BLACK -- read off the
   Mic component 9437:15313, 2026-12-01, where the vector fills TV/Base/Black.
   The glyph was TV/Base/Light here, which worked while Primary Solid was blue;
   the redesign re-cut it to White and left a white mic on a white disc. */
.c-kb__halo > span { position: relative; z-index: 1;
  width: 88px; height: 88px; border-radius: var(--tv-radius-full);
  box-sizing: border-box; display: grid; place-items: center;
  color: var(--tv-base-black);
  background: var(--tv-button-primary-solid); border: 2px solid var(--tv-button-primary-solid); }
.c-kb__halo > span > span { display: contents; }
.c-kb__lt { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.c-kb__lt b { ${b("heading-m")}; font-weight: inherit; }
.c-kb__lt i { ${b("body-m")}; font-style: normal; color: var(--tv-text-primary); }
`);const A=["abcdef","ghijkl","mnopqr","stuvwx","yz@.-_","!#$%&*"],K=["12345","67890","?()/\\","|:;+=",`,"'<>`,"[]{}^"],j=["abcdef","ghijkl","mnopqr","stuvwx","yz0123","456789"],y=(e="letters",t="a")=>{const a=(w,_,P="")=>`<div class="c-kb__k c-kb__k--${_}${P}${w===t?" is-focus":""}">${w}</div>`,s=(w,_="")=>a(w,"w",_),p=`<div class="c-kb__k c-kb__k--w">${c("Delete",44)}</div>`,r=`<div class="c-kb__k c-kb__k--w">${c("Mic",44)}</div>`;if(e==="listening")return i(`<div class="c-kb">
      <div class="c-kb__listen"><div class="c-kb__mic">
        <span class="c-kb__halo"><span><span>${c("Mic",56)}</span></span></span>
        <span class="c-kb__lt"><b>Listening...</b><i>Speak now</i></span>
      </div></div>
      ${s("Clear")}${r}${s("Done"," c-kb__k--done")}</div>`);const g=e==="caps"?A.map(w=>w.toUpperCase()):e==="search"?j:e==="digit"||e==="mic"?K:A,n=e==="digit"||e==="mic"?"5":"6",u=g.map(w=>[...w].map(_=>a(_,n)).join("")).join(""),V=e==="search"?`${s("Clear")}${p}${r}`:e==="digit"?`${s("~")}${s("abc")}${r}${s("Clear")}${s(".com")}${s("Done"," c-kb__k--done")}`:e==="mic"?`${s("~")}${s("abc")}${r}${s("Clear")}${r}${s("Done"," c-kb__k--done")}`:`${p}${s(e==="caps"?"abc":"?123")}${r}${s("Clear")}${s(".com")}${s("Done"," c-kb__k--done")}`;return i(`<div class="c-kb c-kb--${n}">${u}${V}</div>`)},De={id:"c-keyboard",title:"Email Keyboard",group:"Controls",figma:"7605:8146",description:"582 wide on TV/Base/Neutral, six states — the on-screen keyboard for entering an email address on a TV.",tokens:{colour:["TV/Base/Neutral","TV/Base/Dark","TV/Base/Light","TV/Text/Primary","TV/Button/Primary Solid"],type:["Heading/M","Body/M"]},wide:!0,variants:[{label:"Letters",el:()=>y("letters","a")},{label:"Caps",el:()=>y("caps","A")},{label:"Digit",el:()=>y("digit","1")},{label:"With Mic",el:()=>y("mic","1")},{label:"Search",el:()=>y("search","a")},{label:"Listening",el:()=>y("listening")}],notes:["<strong>The column count changes with the state</strong>, which nothing in the file names: Letters, Caps and Search are six columns of 95, Digit and With Mic five of 114. Same 582 frame either way.","<code>Search</code> is <strong>642 high rather than 734</strong> — it drops the <code>?123</code> row, and its tail is <code>Clear</code> plus two icons with no <code>.com</code> and no <code>Done</code>. A keyboard with no way to finish. <strong>Worth checking.</strong>","The <code>Done</code> key is the only filled one: <code>TV/Base/Light</code> with dark text.","The icon keys are blank 44 × 44 frames in the file — no icon, no name. <code>Delete</code> and <code>Mic</code> are this rebuild's reading of their positions, not a measurement. <strong>Needs the real icons in the file.</strong>","<strong>The keys have no fill.</strong> The keyboard's own <code>Base/Neutral</code> shows through them, and each key carries a 2px <code>Base/Dark</code> stroke drawn <code>OUTSIDE</code>. Neighbours sit 2 apart, so their two strokes land on <em>exactly the same 2px</em> and read as <strong>one dark line</strong> — not two edges with a lighter strip between, which is what a CSS border plus a gap produces and what this was. Rebuilt as an outside <code>box-shadow</code>, which overlaps the same way.","<strong>The outer corners are radius 12</strong> — top-left key, end of the first row, <code>Clear</code>, and the last key (<code>Done</code>, so the white key is rounded at its outer corner) — and the focus ring rounds with its key. <strong>Two file defects</strong>: in <code>Letters</code> and <code>Caps</code> the <code>a</code> key itself is square, only the ring over it is rounded; in <code>Digit</code> and <code>With Mic</code> the <code>4</code>, mid-row, carries a top-right 12 as if it were the corner. Drawn here by position, not copied.","The focus ring is <strong>6px <code>TV/Focus/Ring Color</code>, also <code>OUTSIDE</code></strong>, and it is a separate overlay frame sitting on the first key rather than a state of that key. <strong>The component does not clip</strong> (<code>clipsContent: false</code>), so on the corner key the ring hangs off the keyboard — reproduced here rather than tidied, because tidying it would mean the ring covers its own key instead of its neighbours.","<code>Listening</code> replaces the whole grid with the <code>Mic</code> component and keeps only the last row. Its haloes are the focus blue at 30% and 50% node opacity — one token, three strengths.","<strong>The panel carries a drop shadow</strong> — the effect style <code>Keyboard</code>, no offset, 40 blur, black at 60% — on all six variants. Effects are not exported as tokens, so the value is written out in this file with the style named beside it. <strong>The style's name is misleading</strong>: 129 nodes in the file use it and most are not keyboards. <strong>Worth renaming in Figma.</strong>"]},Fe={id:"c-mic",title:"Mic",group:"Feedback",figma:"9437:15313",description:"163 × 208 — the open microphone. It serves both halves of voice input: answering a Family Feud question, and dictating an email address at sign-up.",tokens:{colour:["TV/Base/Light","TV/Text/Primary","TV/Button/Primary Solid"],type:["Heading/M","Body/M"]},variants:[{label:"Default",el:()=>i(`<div class="c-kb__mic">
        <span class="c-kb__halo"><span><span>${c("Mic",56)}</span></span></span>
        <span class="c-kb__lt"><b>Listening...</b><i>Speak now</i></span></div>`)}],notes:["<strong>Fully tokenised, and I said otherwise before.</strong> The halo, the ring and the core are <em>one</em> colour — <code>#0090FF</code> bound to <code>TV/Button/Primary Solid</code> — at node opacities 30%, 50% and 100%. An earlier note here claimed three hardcoded blues; that was a misreading, corrected 2026-10-13.","The centre is a <strong>56</strong> icon in an 88 circle at radius 9999 — a radius far larger than the shape, which is how the file writes a pill. It was drawn at 44 here, and in <code>Base/Light</code>: the glyph binds <code>TV/Base/Light</code> and is white, where this was letting it inherit <code>Text/Primary</code> and rendering grey-blue.","<strong>The pulse is ours, not the file's.</strong> Figma holds one still, so nothing here is measured from it: the two haloes scale between 1 and 1.12 over 1.8s and fade as they grow, <strong>the inner leading and the outer a fifth of a cycle behind</strong>, so the motion travels outward from the core. Never below 1, so the still the file holds is one frame of it, and <strong>the core and the glyph do not move</strong> — scaling the whole group reads as a button being pressed rather than a microphone that is open. It stops under <code>prefers-reduced-motion</code>.","Two things were wrong here first and are worth the warning. The rings were <strong>half a cycle apart</strong>, which is not a wave — it is one growing while the other shrinks. And the glyph rendered pale blue although it was set to <code>Base/Light</code>: <code>::after</code> is the halo's last child, so at <code>z-index: auto</code> it painted <em>over</em> the core, laying 50% blue across a white glyph. <strong>The core needs an explicit <code>z-index</code></strong> — a sibling pseudo-element is not behind its sibling just because it looks like a background."]};l("css-c-inputweb",`
.c-inputweb { width: 280px; display: flex; flex-direction: column; gap: 12px; }
.c-inputweb__box { height: 44px; box-sizing: border-box; border-radius: var(--tv-radius-s);
  display: flex; align-items: center; padding: 10px 16px;
  background: var(--web-transparent-white-6);
  font-family: var(--type-body-m-family); font-size: 16px; line-height: 24px;
  color: #c9cdd2; }
.c-inputweb__msg { display: flex; gap: 12px; font-family: var(--type-body-m-family);
  font-size: 14px; line-height: 16px; color: var(--tv-base-light); }
.c-inputweb__msg > svg { color: var(--tv-game-ui-red-1); flex: none; }
`);const Ie={id:"c-input-web",title:"Input (Web)",group:"Controls",figma:"9849:13731",description:"280 × 44 — the browser field with its message row. The web auth screens are a separate set of frames from the TV ones, and this is their control.",tokens:{colour:["Web/Transparent/White 6","TV/Game UI/Red 1","TV/Base/Light"],type:[]},variants:[{label:"Default",el:()=>i('<div class="c-inputweb"><div class="c-inputweb__box">Your email address</div></div>')},{label:"With a message",el:()=>i(`<div class="c-inputweb">
        <div class="c-inputweb__box">Your email address</div>
        <div class="c-inputweb__msg">${c("Alert",24)}<span>Invalid code. Please re-enter the 6-character code shown on your TV</span></div>
      </div>`)}],notes:["<strong>Not a size of the TV field — a different control.</strong> 44 against 72, radius 8 against 12, padding 10/16 against 20/32, 16px text against Body/L, and a different fill token. Nothing is shared but the idea.","<strong>Neither text binds a style.</strong> The placeholder is a loose 16/24 in <code>Text/Secondary</code>, a <em>remote library</em> colour; the message is a loose 14 in <code>Secondary (White)</code>, also remote. So two of this component's three colours are not in this file and cannot be changed from it. <strong>Needs an owner for that library.</strong>","The message is the only real error sentence anywhere in the input set: <em>Invalid code. Please re-enter the 6-character code shown on your TV</em>. Every TV variant says <code>Message text</code>."]};export{fe as A,Q as B,$ as C,Ve as D,ue as E,f as F,xe as G,re as H,Le as I,m as J,k as K,ye as L,Fe as M,de as N,y as O,x as P,X as S,Se as T,oe as V,ae as a,me as b,we as c,ke as d,te as e,ve as f,Be as g,Ce as h,ge as i,ee as j,ne as k,$e as l,be as m,Ie as n,v as o,De as p,J as q,le as r,he as s,ce as t,se as u,ie as v,Z as w,pe as x,_e as y,Te as z};
