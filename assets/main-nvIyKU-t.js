import{i as z}from"./icons-DCiUCEtO.js";import{o as pi,K as hi,P as Te,d as cr,l as pr,n as hr,m as gr,p as ur,z as mr,g as fr,h as br,T as vr,D as wr,E as yr,I as xr,y as kr,V as _r,r as $r,s as Tr,x as Sr,M as Cr,N as Ar,i as Fr,L as Er,B as Lr,S as Ir,w as Rr,q as Mr,j as zr,H as Br,k as Pr,e as Dr,a as Or,b as Vr,A as Hr,c as Nr,G as Wr,f as Gr,v as qr,u as Ur,t as jr,O as us,F as gi,J as ui,C as ms}from"./controls-aYMMlG-a.js";import{i as F}from"./injectStyle-DTyQPmCx.js";import{c as ye}from"./FlowMap-JU0xgg0L.js";const wt=[{id:"linear",label:"Linear",bezier:[0,0,1,1],description:"Constant speed, no acceleration."},{id:"ease",label:"Ease (browser default)",bezier:[.25,.1,.25,1],description:"Generic browser default."},{id:"ease-out",label:"Ease Out",bezier:[0,0,.2,1],description:"Fast start, soft landing — good for entrances."},{id:"ease-in",label:"Ease In",bezier:[.4,0,1,1],description:"Slow start, fast end — good for exits."},{id:"ease-in-out",label:"Ease In Out",bezier:[.4,0,.2,1],description:"Symmetric — good for ambient loops."},{id:"back-out",label:"Back Out (overshoot)",bezier:[.34,1.56,.64,1],description:"Overshoots past the end then settles — bouncy reveals."},{id:"material",label:"Material Standard",bezier:[.4,0,.2,1],description:'Material Design "standard" curve.'},{id:"glide",label:"Glide (Stack It)",bezier:[.3,.9,.3,1],description:"Quick launch, long soft settle — Stack It chip and block moves."}];function G(e){return`cubic-bezier(${e[0]}, ${e[1]}, ${e[2]}, ${e[3]})`}const oo=450,ma=350,Yr=`
.preview-ff-board { display: flex; flex-direction: column; gap: 12px; width: 540px; perspective: 1000px; }
.preview-ff-row {
  display: flex; align-items: center; gap: 20px;
  height: 72px; padding: 0 28px; border-radius: 10px;
  transform-origin: center center;
  color: #fff; font-family: 'Rubik', 'Helvetica Neue', Arial, sans-serif; font-weight: 500; font-size: 26px;
  background: linear-gradient(180deg, #1d4ed8 0%, #0a1f5a 100%);
  border: 2px solid rgba(56, 138, 255, 0.5);
}
.preview-ff-row.is-revealed {
  background: var(--gradient-tv-status-success);
  border-color: rgba(0, 255, 85, 0.55);
}
.preview-ff-row__num { width: 28px; text-align: center; font-size: 32px; }
.preview-ff-row__divider { width: 1px; align-self: stretch; background: rgba(255,255,255,0.15); }
.preview-ff-row__name { flex: 1; white-space: nowrap; letter-spacing: 0.5px; opacity: 0; }
.preview-ff-row__pts { font-size: 32px; white-space: nowrap; opacity: 0; }

@keyframes ff-row-flip {
  0%   { transform: rotateX(90deg) scale(0.85); }
  60%  { transform: rotateX(-15deg) scale(1.04); }
  85%  { transform: rotateX(6deg) scale(0.99); }
  100% { transform: rotateX(0) scale(1); }
}
@keyframes ff-text-fade-up {
  0%   { opacity: 0; transform: translateY(8px); }
  100% { opacity: 1; transform: translateY(0); }
}
`;let me=null,Le=null,Ie=null;function fa(e,t){e.innerHTML=`
    <div class="frame-ff-row" style="
      transform: rotateX(${t.rotateX}deg) scale(${t.scale});
      ${t.state==="hidden"?"background:linear-gradient(180deg,#1d4ed8 0%,#0a1f5a 100%); border:1.5px solid rgba(56,138,255,0.5);":"background:var(--gradient-tv-status-success); border:1.5px solid rgba(0,255,85,0.55);"}
    ">
      <span style="font-size:18px;font-weight:600;">1</span>
      <span style="width:1px;align-self:stretch;background:rgba(255,255,255,0.2);"></span>
      <span style="flex:1;font-size:13px;font-weight:600;letter-spacing:0.3px;opacity:${t.textOpacity};">FAST FOOD</span>
      <span style="font-size:18px;font-weight:600;opacity:${t.textOpacity};">28</span>
    </div>
  `}const ba=`
.frame-ff-row {
  display:flex;align-items:center;gap:10px;
  width:100%;height:40px;padding:0 12px;
  border-radius:6px;color:#fff;
  font-family:'Rubik', 'Helvetica Neue', Arial, sans-serif;
  transform-origin:center center;
}
`,Kr={id:"ff-answer-board",title:"Answer Board",game:"Family Feud",description:'When the player guesses correctly, the matching row flips open on the X-axis, swapping its blue "hidden" skin for the green "revealed" skin. Back-ease curve overshoots past the end then settles. The answer text fades up from beneath after the row lands.',defaults:{duration:700,easingId:"back-out"},frames:[{label:"Hidden",sublabel:"idle · blue · slot number only",render:e=>{F("css-ff-frame-row",ba),fa(e,{state:"hidden",rotateX:0,scale:1,textOpacity:0})}},{label:"Start",sublabel:"0% · rotateX 90° · scale .85",render:e=>{e.innerHTML='<div class="frame-ghost">edge · row on its side</div>'}},{label:"Overshoot",sublabel:"60% · rotateX −15° · scale 1.04",render:e=>{F("css-ff-frame-row",ba),fa(e,{state:"revealed",rotateX:-15,scale:1.04,textOpacity:0})}},{label:"Counter",sublabel:"85% · rotateX 6° · scale .99",render:e=>{F("css-ff-frame-row",ba),fa(e,{state:"revealed",rotateX:6,scale:.99,textOpacity:.6})}},{label:"Settled",sublabel:"100% · rotateX 0 · scale 1",render:e=>{F("css-ff-frame-row",ba),fa(e,{state:"revealed",rotateX:0,scale:1,textOpacity:1})}}],render(e){return F("css-ff-answer-board",Yr),e.innerHTML=`
      <div class="preview-ff-board">
        <div class="preview-ff-row">
          <span class="preview-ff-row__num">1</span>
          <span class="preview-ff-row__divider"></span>
          <span class="preview-ff-row__name">FAST FOOD</span>
          <span class="preview-ff-row__pts">28</span>
        </div>
      </div>
    `,me=e.querySelector(".preview-ff-row"),Le=e.querySelector(".preview-ff-row__name"),Ie=e.querySelector(".preview-ff-row__pts"),()=>{e.innerHTML="",me=null,Le=null,Ie=null}},play({duration:e,easing:t}){if(!me||!Le||!Ie)return;me.classList.remove("is-revealed"),me.style.animation="none",Le.style.animation="none",Ie.style.animation="none",Le.style.opacity="0",Ie.style.opacity="0",me.offsetWidth,me.classList.add("is-revealed"),me.style.animation=`ff-row-flip ${e}ms ${G(t.bezier)}`;const a=Math.round(ma/700*e),o=`ff-text-fade-up ${oo}ms ease-out ${a}ms both`;Le.style.animation=o,Ie.style.animation=o,setTimeout(()=>{!me||!Le||!Ie||(me.style.animation="none",Le.style.animation="none",Ie.style.animation="none",Le.style.opacity="0",Ie.style.opacity="0",me.classList.remove("is-revealed"))},e+1200)},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2);return{web:`/* Drop into FamilyFeudBoard.css */
@keyframes ff-row-flip {
  0%   { transform: rotateX(90deg) scale(0.85); }
  60%  { transform: rotateX(-15deg) scale(1.04); }
  85%  { transform: rotateX(6deg) scale(0.99); }
  100% { transform: rotateX(0) scale(1); }
}

.ff-board { perspective: 1000px; }

.ff-board__row--revealed {
  animation: ff-row-flip ${e}ms ${G(t.bezier)};
  transform-origin: center center;
}

@keyframes ff-text-fade-up {
  0%   { opacity: 0; transform: translateY(8px); }
  100% { opacity: 1; transform: translateY(0); }
}

.ff-board__row--revealed .ff-board__name,
.ff-board__row--revealed .ff-board__points {
  animation: ff-text-fade-up ${oo}ms ease-out ${ma}ms both;
}`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.core.*
import androidx.compose.runtime.*
import androidx.compose.ui.graphics.graphicsLayer

val easing = CubicBezierEasing(${a.toFixed(2)}f, ${o.toFixed(2)}f, ${r.toFixed(2)}f, ${s.toFixed(2)}f)

@Composable
fun AnswerRow(revealed: Boolean, modifier: Modifier = Modifier) {
    // Multi-step keyframe matching CSS @keyframes ff-row-flip.
    val rotationX by animateFloatAsState(
        targetValue = if (revealed) 0f else 90f,
        animationSpec = keyframes {
            durationMillis = ${e}
            90f at 0
            -15f at (${e} * 0.60).toInt()
            6f at (${e} * 0.85).toInt()
            0f at ${e}
        }
    )
    val scale by animateFloatAsState(
        targetValue = if (revealed) 1f else 0.85f,
        animationSpec = keyframes {
            durationMillis = ${e}
            0.85f at 0
            1.04f at (${e} * 0.60).toInt()
            0.99f at (${e} * 0.85).toInt()
            1.00f at ${e}
        }
    )
    Row(
        modifier = modifier.graphicsLayer {
            this.rotationX = rotationX
            scaleX = scale; scaleY = scale
            cameraDistance = 12 * density
        }
    ) { /* slot number / name / points */ }
}

// Text fade-up — separate animation, delayed ${ma} ms.
val textAlpha by animateFloatAsState(
    targetValue = if (revealed) 1f else 0f,
    animationSpec = tween(${oo}, delayMillis = ${ma})
)`,ios:`// SwiftUI — tvOS
import SwiftUI

struct AnswerRow: View {
    var revealed: Bool
    var body: some View {
        HStack { /* slot number / divider / name / points */ }
            .rotation3DEffect(
                .degrees(revealed ? 0 : 90),
                axis: (x: 1, y: 0, z: 0),
                perspective: 0.8
            )
            .scaleEffect(revealed ? 1.0 : 0.85)
            // Single back-ease — for the precise 4-step keyframe used on web,
            // chain three .withAnimation blocks (0→60%, 60%→85%, 85%→100%)
            // or use the new iOS 17 Animation.timeline API.
            .animation(
                .timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i}),
                value: revealed
            )

        // Text fade-up — chained, delayed by 0.35 s.
        Text(answer.name)
            .opacity(revealed ? 1 : 0)
            .offset(y: revealed ? 0 : 8)
            .animation(.easeOut(duration: 0.45).delay(0.35), value: revealed)
    }
}`,roku:`<!-- Roku SceneGraph — components/AnswerRow.xml -->
<component name="AnswerRow" extends="Group">
  <interface>
    <field id="revealed" type="boolean" onChange="onRevealedChange" />
  </interface>

  <children>
    <Rectangle id="bg" />
    <!-- slot number / name / points labels -->

    <Animation id="flip" duration="${i}" easeFunction="outBack" repeat="false">
      <Vector2DFieldInterpolator
        fieldToInterp="bg.scale"
        keyValue="[ [0.85,0.85], [1.04,1.04], [0.99,0.99], [1,1] ]"
        key="[ 0, 0.60, 0.85, 1.0 ]" />
      <FloatFieldInterpolator
        fieldToInterp="bg.rotation"
        keyValue="[ 1.5708, -0.2618, 0.1047, 0 ]"
        key="[ 0, 0.60, 0.85, 1.0 ]" />
    </Animation>

    <Animation id="textFade" duration="0.45" delay="0.35" easeFunction="outQuad">
      <FloatFieldInterpolator fieldToInterp="nameLabel.opacity" keyValue="[ 0, 1 ]" key="[ 0, 1 ]" />
      <Vector2DFieldInterpolator fieldToInterp="nameLabel.translation" keyValue="[ [0,8], [0,0] ]" key="[ 0, 1 ]" />
    </Animation>
  </children>

  <script type="text/brightscript">
    sub onRevealedChange()
      if m.top.revealed then
        m.top.findNode("flip").control = "start"
        m.top.findNode("textFade").control = "start"
      end if
    end sub
  <\/script>
</component>
<!-- Note: Roku's outBack easeFunction approximates cubic-bezier(${a},${o},${r},${s}). -->`}},pmTicket(){return`Title: Family Feud — Answer Board row reveal animation

Trigger: player submits a guess that matches an unrevealed survey answer.

Visual behavior:
  · The matching row flips open on its horizontal axis (3D rotateX, perspective 1000 px), swapping the blue "hidden" skin (slot number only) for the green "revealed" skin (answer text + points).
  · The flip uses a back-ease overshoot — it rotates past the end position then settles.
  · Answer text and point value fade up from beneath, starting 350 ms after the flip begins.

Timings:
  · Row flip — 700 ms, easing cubic-bezier(0.34, 1.56, 0.64, 1).
  · Text fade-up — 450 ms, ease-out, delay 350 ms.

Acceptance criteria:
  · Only the matching row animates; other hidden rows stay still.
  · Once revealed, the row is permanent for the rest of the round (no idle loop).
  · On platforms without true 3D rotation, fall back to a scaleY 0 → 1 reveal — the overshoot must remain visible.`}},so=.42,Xr=`
.preview-ff-attempts { width: ${Math.round(248*so)}px; height: ${Math.round(819*so)}px; overflow: hidden; }
.preview-ff-attempts > .c-attempts { transform: scale(${so}); transform-origin: top left; }
/* An empty slot keeps the row's height so the column does not jump. */
.c-attempts__row.is-empty { color: transparent; }
@keyframes ff-attempt-slide-in {
  0%   { transform: translateY(-18px); opacity: 0; }
  100% { transform: translateY(0);     opacity: 1; }
}
`;let va=null,yt=0;const fs=[{text:"pizza",kind:"incorrect"},{text:"burger",kind:"correct"},{text:"tacos",kind:"incorrect"}];function bs(e,t,a,o,r){e.innerHTML=`<div class="c-attempts" style="width:auto;height:auto;padding:16px 24px">
       <span class="c-attempts__row c-attempts__row--${o}"
             style="transform:translateY(${t}px);opacity:${a};padding:0">${r}</span>
     </div>`}const Qr={id:"ff-attempts",title:"Attempts",game:"Family Feud",description:"A guess slides into the real <code>Attempts Box</code> (2565:2667) from above — the component, not a drawing of it. A match reads in <code>TV/Game UI/Green 1</code>, a miss in <code>TV/Game UI/Red 2</code> — the box does not strike a miss through, the single <code>Attempt</code> component does — and the rows are split by the component’s own 168 rule. The greens and reds this preview used before were in no token.",defaults:{duration:400,easingId:"ease-out"},frames:[{label:"Start",sublabel:"0% · translateY −18 · opacity 0",render:e=>{e.innerHTML='<div class="frame-ghost">hidden</div>'}},{label:"Mid",sublabel:"50% · translateY −9 · opacity .5",render:e=>bs(e,-9,.5,"miss","pizza")},{label:"Settled",sublabel:"100% · translateY 0 · opacity 1",render:e=>bs(e,0,1,"miss","pizza")}],render(e){F("css-ff-attempts",Xr);const t='<span class="c-attempts__row is-empty">_</span>';return e.innerHTML=`
      <div class="preview-ff-attempts">
        <div class="c-attempts"><div class="c-attempts__col">
          <span class="c-attempts__head">attemps</span>
          <div class="c-attempts__list">
            ${t}<span class="c-attempts__rule"></span>
            ${t}<span class="c-attempts__rule"></span>
            ${t}
          </div>
        </div></div>
      </div>
    `,va=e.querySelector(".preview-ff-attempts"),yt=0,()=>{e.innerHTML="",va=null}},play({duration:e,easing:t}){if(!va)return;const a=fs[yt%fs.length],o=va.querySelectorAll(".c-attempts__row"),r=o[yt%o.length];yt++,r.textContent=a.text,r.classList.remove("is-empty","c-attempts__row--hit","c-attempts__row--miss"),r.classList.add(`c-attempts__row--${a.kind==="correct"?"hit":"miss"}`),r.style.animation="none",r.offsetWidth,r.style.animation=`ff-attempt-slide-in ${e}ms ${G(t.bezier)}`,yt%o.length===0&&setTimeout(()=>{o.forEach((s,i)=>{i!==(yt-1)%o.length&&(s.textContent="_",s.className="c-attempts__row is-empty")})},e+800)},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2);return{web:`/* FamilyFeudOverlay.css */
@keyframes ff-attempt-slide-in {
  0%   { transform: translateY(-18px); opacity: 0; }
  100% { transform: translateY(0);     opacity: 1; }
}

.ff-attempts__row--correct,
.ff-attempts__row--incorrect {
  animation: ff-attempt-slide-in ${e}ms ${G(t.bezier)};
}`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.*
import androidx.compose.animation.core.*

val easing = CubicBezierEasing(${a.toFixed(2)}f, ${o.toFixed(2)}f, ${r.toFixed(2)}f, ${s.toFixed(2)}f)

@Composable
fun AttemptRow(attempt: Attempt) {
    AnimatedVisibility(
        visible = true,
        enter = slideInVertically(
            initialOffsetY = { -18 },
            animationSpec = tween(${e}, easing = easing)
        ) + fadeIn(animationSpec = tween(${e}, easing = easing))
    ) {
        Text(
            text = attempt.text,
            color = if (attempt.correct) Color(0xFF00D122) else Color(0xFFCC3333),
            textDecoration = if (!attempt.correct) TextDecoration.LineThrough else null
        )
    }
}`,ios:`// SwiftUI — tvOS
import SwiftUI

struct AttemptRow: View {
    let attempt: Attempt
    @State private var appeared = false
    var body: some View {
        Text(attempt.text)
            .foregroundColor(attempt.correct ? .green : .red)
            .strikethrough(!attempt.correct, color: .red)
            .offset(y: appeared ? 0 : -18)
            .opacity(appeared ? 1 : 0)
            .onAppear {
                withAnimation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i})) {
                    appeared = true
                }
            }
    }
}`,roku:`<!-- Roku SceneGraph — components/AttemptRow.xml -->
<component name="AttemptRow" extends="Group">
  <interface>
    <field id="visible" type="boolean" alwaysNotify="true" onChange="onVisibleChange" />
  </interface>

  <children>
    <Label id="label" />
    <Animation id="slideIn" duration="${i}" easeFunction="outQuad" repeat="false">
      <Vector2DFieldInterpolator
        fieldToInterp="label.translation"
        keyValue="[ [0,-18], [0,0] ]"
        key="[ 0, 1 ]" />
      <FloatFieldInterpolator
        fieldToInterp="label.opacity"
        keyValue="[ 0, 1 ]"
        key="[ 0, 1 ]" />
    </Animation>
  </children>

  <script type="text/brightscript">
    sub onVisibleChange()
      if m.top.visible then m.top.findNode("slideIn").control = "start"
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Family Feud — Attempts column row entry animation

Trigger: player submits a guess (correct or incorrect).

Visual behavior:
  · A new row is added to the Attempts column showing the player's input.
  · The row slides down 18 px into place and fades in simultaneously.
  · Correct attempts render in green, incorrect attempts in red with a strike-through.

Timings:
  · 400 ms, ease-out (cubic-bezier(0, 0, 0.2, 1)).

Acceptance criteria:
  · Each new attempt instance plays this animation once on mount.
  · Existing attempts stay still — only the new row animates.
  · After 3 strikes the panel locks; no further entries play.`}},X=e=>{const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild},Re=e=>`font-family:var(--type-${e}-family);font-weight:var(--type-${e}-weight);font-size:var(--type-${e}-size);line-height:var(--type-${e}-line);letter-spacing:var(--type-${e}-tracking);text-transform:var(--type-${e}-case)`;F("css-c-identity",`
/* Menu Item */
/* Read off Menu Item in OTT TV Design - Redesign, 2026-12-01: 180 x 66, fully
   rounded at rest with NO fill and NO stroke, and focus squares it to radius 15
   with the primary gradient and the 6px cyan ring. The 12 here was the old
   radius scale, and the 1px light border was never in the component. */
/* 180 x 66. Default and Selected are the SAME shape -- fully rounded, no fill,
   no stroke -- and differ only in opacity: 50% resting, 100% selected. Focus is
   the one that changes shape: radius 15 (Radius/M, NOT XL), the primary
   gradient, a 6 cyan ring outside, and a BLACK label. Read off 772:6953,
   2026-12-01. */
.c-mi { width: 180px; height: 66px; box-sizing: border-box; display: flex; align-items: center;
  gap: 8px; padding: 12px 32px; border-radius: var(--tv-radius-full); border: 0;
  opacity: .5; ${Re("body-l")}; color: var(--tv-base-light); }
.c-mi > svg { flex: none; }
.c-mi.is-selected, .c-mi.is-focus { opacity: 1; }
.c-mi.is-focus { border-radius: var(--tv-radius-m); background: var(--gradient-tv-button-primary);
  color: var(--tv-base-black);
  box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }


/* Game Type Tag */
.c-gtt { height: 42px; box-sizing: border-box; display: inline-flex; align-items: center; gap: 8px;
  padding: 8px 16px; border-radius: var(--tv-radius-s); background: var(--tv-button-secondary);
  backdrop-filter: blur(12px);
  /* No outline: Game Type Tag has no stroke in the redesign (5022:9521), and
     dropping outlines was a deliberate pass across the file (design). */
  border: 0; ${Re("label-m")}; color: var(--tv-base-light);
  white-space: nowrap; }
.c-gtt--prime { background: var(--tv-game-ui-yellow); color: var(--tv-base-black); }
/* Mission is the eighth variant, added by the redesign: Tags/Mission with a
   black label, the Target icon, and the copy "Events" -- the name the product
   now uses for what the file still calls a Mission. */
.c-gtt--mission { background: var(--tv-tags-mission); color: var(--tv-base-black); }
.c-gtt > svg { flex: none; }

/* Avatar Picture (8717:11254, 2026-10-19) — 144 round, NO edge any more (it
   was 140 + a 4px edge outside). Guest is the 20% white disc with the black
   silhouette on its foot; Loged carries the picture. With Frame lays the reward
   frame over either at 218, centred (-37 each side, 1.51x the avatar), and the
   48 edit button sits ABOVE the frame at 92 / 92. 144 divides by 3; 218 does not. */
.c-av { width: 144px; height: 144px; border-radius: 50%; position: relative; flex: none; }
.c-av__mask { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; }
.c-av--guest .c-av__mask { background: var(--tv-border-white-20); }
.c-av__sil { position: absolute; left: 13.47px; top: 27.87px; width: 117.05px; height: 117.05px; display: block; }
.c-av__photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.c-av.is-framed { margin: 37px; }   /* room for the frame's overhang in a preview slot */
.c-av__frame { position: absolute; left: -37px; top: -37px; width: 218px; height: 218px; display: block;
  object-fit: cover; pointer-events: none; }
/* The edit control is a Button instance in its PRIMARY DEFAULT state: a plain
   white 48 square with a black glyph and no stroke. Read back off all four
   variants of 8717:11254 on 2026-12-02 -- the fill is bound to TV/Base/Light.
   It was drawn here as Base/Neutral with a White 20 edge, which is the
   secondary button, not this one. */
.c-av__edit { position: absolute; left: 92px; top: 92px; width: 48px; height: 48px;
  border-radius: var(--tv-radius-m); box-sizing: border-box; display: grid; place-items: center;
  background: var(--tv-base-light); color: var(--tv-base-black); }

/* User Avatar — the picture, then the name over two metadata rows */
.c-ua { width: 518px; display: flex; align-items: center; gap: 32px; }
.c-ua__name { ${Re("heading-l")}; color: var(--tv-base-light); margin: 0 0 16px; }
.c-ua__row { display: flex; align-items: center; gap: 8px; height: 32px;
  ${Re("body-l")}; color: var(--tv-text-primary); white-space: nowrap; }
.c-ua__row + .c-ua__row { margin-top: 16px; }
.c-ua__row > svg { flex: none; }

/* AVATAR Label pill.
   The 4px edge is OUTSIDE in Figma, so it adds to the box rather than eating
   into it: content-box, not border-box. With border-box the pill came out 8px
   narrower and 8px shorter and the text looked cramped. */
/* AVATAR Label, 13502:18861: a white pill with a 4px TV/Base/Neutral edge and
   black text. The edge was #1E1E1E here -- a raw near-black from the old file --
   and the fill was the silver placeholder gradient. Both are solid now. */
.c-alabel { box-sizing: content-box; display: inline-flex; align-items: center;
  justify-content: center; padding: 4px 10px; border-radius: var(--tv-radius-full);
  border: 4px solid var(--tv-base-neutral); background: var(--tv-base-light);
  ${Re("label-m")}; color: #000; }

/* Unlocked counter */
.c-unlocked { display: flex; align-items: center; gap: 16px; height: 70px; }
.c-unlocked__badge { width: 44px; height: 44px; flex: none; display: block;
  object-fit: contain; }
.c-unlocked__n { ${Re("display-m")}; color: var(--tv-base-light); }
.c-unlocked__cap { ${Re("label-m")}; color: var(--tv-text-primary); }

/* Selection Radio Button */
.c-radio { width: 64px; height: 64px; display: grid; place-items: center; }
.c-radio__ring { width: 55px; height: 55px; border-radius: 50%; box-sizing: border-box;
  border: 4px solid var(--tv-border-white-20); }
/* Selected is a CYAN disc with a BLACK tick -- read off 13305:21383 in the
   redesign file, 2026-12-01. The node data reads as a 52 ellipse in TV/Base/Black
   under a 53 vector in Cyan/400, which is the tick cut out of a cyan disc: what
   renders is cyan with the black showing through the cut. Unselected is a stroked
   ring with no fill. */
.c-radio__on { width: 64px; height: 64px; border-radius: 50%;
  background: var(--tv-focus-ring-color); display: grid; place-items: center; }
.c-radio__tick { width: 22px; height: 12px; border-left: 5px solid var(--tv-base-black);
  border-bottom: 5px solid var(--tv-base-black); transform: rotate(-45deg) translate(2px, -3px); }

/* Input messages */
.c-msg { display: inline-flex; align-items: center; gap: 12px; height: 32px;
  ${Re("body-m")}; color: var(--tv-base-light); }
.c-msg > svg { flex: none; }
.c-msg--alert > svg { color: var(--tv-game-ui-red-1); }
.c-msg--warn  > svg { color: var(--tv-game-ui-yellow); }
.c-msg--info  > svg { color: var(--tv-base-light); }

/* Strike Box — a rounded square whose 4px edge sits OUTSIDE the 36, with a
   round-capped X inside it. */
.c-strike { width: 36px; height: 36px; border-radius: 10px; box-sizing: content-box;
  border: 4px solid var(--tv-game-ui-red-1); display: grid; place-items: center; }
.c-strike--spent { opacity: .35; }
.c-strike svg { display: block; color: var(--tv-game-ui-red-1); }

/* Attempt */
.c-attempt { width: 168px; height: 71px; box-sizing: border-box; display: flex; align-items: center;
  padding: 24px 0; ${Re("game-s")}; }
.c-attempt--right { color: var(--tv-text-success); }
.c-attempt--wrong { color: var(--tv-game-ui-red-2); text-decoration: line-through; }

/* Reward Type Icon -- read off 13312:22296 in OTT TV Design - Redesign,
   2026-12-01. The redesign dropped the silver: the ring is a SOLID 8px
   TV/Base/Light on a 130 circle, the glyph is solid TV/Base/Light at 64, and
   the pill is TV/Base/Light with a 4px TV/Base/Neutral edge and BLACK text.
   This drew all three in TV/Placeholder/* gradients, which is the old file. */
/* Every position is the file's, measured in the 144 box: the 130 ring is NOT
   centred in it (7, 15) -- it sits low so the AVATAR label can overlap its
   bottom edge at 115. Read off 13312:22296, 2026-12-01.
   The --rti custom property scales the whole drawing; New Reward nests it at 96. */
.c-rti { position: relative; display: block; flex: none; width: calc(144px * var(--rti, 1)); height: calc(144px * var(--rti, 1)); }
.c-rti > * { position: absolute; transform-origin: top left; }
.c-rti__ring { left: calc(7px * var(--rti, 1)); top: calc(15px * var(--rti, 1));
  width: calc(130px * var(--rti, 1)); height: calc(130px * var(--rti, 1));
  border-radius: 50%; box-sizing: border-box;
  border: calc(8px * var(--rti, 1)) solid var(--tv-base-light); }
.c-rti__q { left: 0; top: calc(51px * var(--rti, 1)); width: calc(144px * var(--rti, 1));
  text-align: center; font-family: var(--type-display-l-family);
  font-size: calc(var(--type-display-l-size) * var(--rti, 1));
  font-weight: var(--type-display-l-weight); line-height: calc(45px * var(--rti, 1));
  color: var(--tv-base-light); }
.c-rti__pill { left: calc(28px * var(--rti, 1)); top: calc(115px * var(--rti, 1));
  transform: scale(var(--rti, 1)); }

/* Player Thumbnail */
/* Player Thumbnail 2878:15039 has NO stroke -- the 6px light edge was an
   invention, and the redesign removed outlines almost everywhere (design). */
.c-pthumb { width: 360px; height: 203px; border-radius: var(--tv-radius-s); box-sizing: border-box;
  border: 0;
  background: linear-gradient(135deg, #243457, #0b1020); }
`);const sa=e=>`<span class="c-alabel">${e}</span>`,Jr={id:"c-menu-item",title:"Menu Item",group:"Navigation",figma:"772:6953",description:"178 × 64 with a 40 icon. Rests fully rounded at radius 80; focus squares it to 12 and takes the primary gradient.",tokens:{colour:["TV/Base/Light","TV/Button/Primary","TV/Button/Primary Solid"],type:["Body/L"]},variants:[{label:"Default",el:()=>X(`<div class="c-mi">${z("Home",40)}<span>Home</span></div>`)},{label:"Selected",el:()=>X(`<div class="c-mi is-selected">${z("Home",40)}<span>Home</span></div>`)},{label:"Focus",el:()=>X(`<div class="c-mi is-focus">${z("Home",40)}<span>Home</span></div>`)}]},Zr=[{v:"Multiple",ico:"Check",tx:"Multiple Choice (A-D)",w:271},{v:"Numeric",ico:"Pad",tx:"numeric input",w:203},{v:"Free Text",ico:"Text",tx:"Free Text Entry",w:220},{v:"UpDown",ico:"Up/Down",tx:"up/down select",w:222},{v:"Voice",ico:"Mic",tx:"voice input",w:175},{v:"Time",ico:"Timer",tx:"time-limited",w:185},{v:"Prime Time",ico:"Crown",tx:"PRIME TIME",w:167,mod:"prime"},{v:"Mission",ico:"Target",tx:"Events",w:136,mod:"mission"}],en={id:"c-game-type-tag",title:"Game Type Tag",group:"Content",figma:"5022:9521",description:"How a show says what kind of answering it wants. 42 high, radius 10, a 24 icon and Label/M, on a blurred plate. Six sit on the secondary surface; Prime Time and Mission invert.",tokens:{colour:["TV/Base/Black","TV/Base/Light","TV/Button/Secondary","TV/Game UI/Yellow","TV/Tags/Mission"],type:["Label/M"]},variants:Zr.map(e=>({label:`${e.v} — ${e.w}`,el:()=>X(`<span class="c-gtt${e.mod?` c-gtt--${e.mod}`:""}">${z(e.ico,24)}${e.tx}</span>`)})),notes:["<code>1020:8114</code> is the same component: the base <code>Game Type Tag</code> that <code>5022:9521</code> varies. One drawing, two nodes.","<strong>Prime Time and Mission are not like the other six.</strong> They fill with <code>TV/Game UI/Yellow</code> and <code>TV/Tags/Mission</code> and print in <code>TV/Base/Black</code> — the two that invert. Prime Time is the only one whose label is set in capitals.","<strong>Mission is the redesign's eighth variant</strong> and its copy is <em>Events</em>, which is what the product calls it (BA, 2026-11-06). The variant is still named <code>Mission</code> in the file.","The copy is inconsistent in the file and is reproduced as found: <em>Multiple Choice (A-D)</em> and <em>Free Text Entry</em> are capitalised, <em>numeric input</em>, <em>voice input</em>, <em>time-limited</em> and <em>up/down select</em> are not.","Every variant's text layer is still named <code>Multiple Choice (A-D)</code> in Figma, whatever it says — they were duplicated and retyped."]},io="/playalong-inflight/assets/components/avatar-pic/",Pt=(e,t=!1,a=!1)=>X(`<div class="c-av c-av--${e}${a?" is-framed":""}">
     <span class="c-av__mask">${e==="guest"?`<img class="c-av__sil" src="${io}silhouette.svg" alt="" />`:`<img class="c-av__photo" src="${io}loged.png" alt="" />`}</span>
     ${a?`<img class="c-av__frame" src="${io}frame-stack.png" alt="" />`:""}
     ${t?`<span class="c-av__edit">${z("Edit",32)}</span>`:""}
   </div>`),tn={id:"c-avatar-picture",title:"Avatar Picture",group:"Identity",figma:"8717:11254",description:"144 round, no edge. Guest is the 20% white disc with the black silhouette on its foot; Loged carries the picture; With Frame lays the reward frame over either at 218, with the 48 edit button above it.",tokens:{colour:["TV/Base/Black","TV/Base/Light","TV/Base/Neutral","TV/Border/White 20","TV/Base/Dark"],type:[]},wide:!0,variants:[{label:"Guest",el:()=>Pt("guest",!0)},{label:"Loged",el:()=>Pt("photo",!0)},{label:"With Frame",el:()=>Pt("guest",!0,!0)},{label:"With Frame and Avatar",el:()=>Pt("photo",!0,!0)}],notes:["<strong>144, and the 4px edge is gone</strong> (it was 140 with the edge outside, 148 on screen). 144 is the Roku size for My Profile / My Progression and divides by 3 (96 on 720p).","The frame is <strong>218</strong>, centred on the 144 (−37 each side): 1.51× the avatar. 218 does not divide by 3 — <strong>216</strong> (1.5×, −36) would, and scales to 144 on 720p. The Roku rule (hole ≈ 56%) would make it 255; at 1.5× the hole is ~67%, so the frame files and the Roku rule need to agree on one ratio.","The <strong>edit button sits above the frame</strong>, at 92 / 92, so the ring passes under it. It is a <code>Button</code> instance in <strong>Primary / Default</strong> — a white 48 square with a black glyph and no edge, the fill bound to <code>TV/Base/Light</code> on every variant. It was drawn here as the secondary button, blue with a White 20 edge.","The Loged picture is now the app-mark avatar on the dark ground, not a photo — the default avatar of a signed-in player who has not picked one.","The guest silhouette is the file's own vector, flush to the foot of the circle and clipped by it."]},an={id:"c-user-avatar",title:"User Avatar",group:"Identity",figma:"8408:16678",description:"447 × 144: an Avatar Picture, then the name in Heading/L over two metadata rows — the joining date, and the email address — each a 32 icon and Body/L, 8 apart.",tokens:{colour:["TV/Base/Light","TV/Base/Neutral","TV/Border/White 20","TV/Text/Primary"],type:["Body/L","Heading/L"]},variants:[{label:"Guest",el:()=>X(`<div class="c-ua">${Pt("guest",!0).outerHTML}
        <div><p class="c-ua__name">New User</p>
          <div class="c-ua__row">${z("Info",32)}Joined Sep 28, 2026</div>
          <div class="c-ua__row">${z("Email",32)}example@gmail.com</div></div></div>`)},{label:"With a picture",el:()=>X(`<div class="c-ua">${Pt("photo",!0).outerHTML}
        <div><p class="c-ua__name">Viachaslau</p>
          <div class="c-ua__row">${z("Info",32)}Joined Sep 28, 2026</div>
          <div class="c-ua__row">${z("Email",32)}example@gmail.com</div></div></div>`)}],notes:["The avatar is an <strong>instance of Avatar Picture</strong>, and the edit button inside it an instance of <code>Button [Secondary]</code> — this composes two other components rather than redrawing them.",'The two rows were built here as "Guest" and "0 trophies". That was invented: the file says the joining date with the Info icon, and the email address with the Email icon.',"<strong>The date reads <code>Joined Sep 28, 2026</code> since 2026-12-02</strong>, and that is a shortening with a reason. At Rubik Regular 24 the old wording needed <strong>389</strong> for September where the block gives <strong>306</strong> — measured for all twelve months, and <em>every one</em> overflowed, May included. <code>Joined Sep 28, 2026</code> is <strong>231</strong>, so nothing has to move, and the text node no longer truncates. <strong>The spec has not caught up:</strong> PTV-630 FR-8 still says <code>Member since &lt;date&gt;</code> with the month spelled out, and the BA is folding the change into the redesign spec. Until she does, this card follows Figma and FR-8 is the requirement."]},on={id:"c-avatar-label",title:"AVATAR Label",group:"Identity",figma:"13502:18861",description:"89 × 28 for the word AVATAR, fully rounded, in Label/M on a white-to-grey vertical ramp. The 4px dark edge sits OUTSIDE the box, so the pill measures 97 × 36 on screen.",tokens:{colour:["TV/Placeholder/Light"],type:["Label/M"]},variants:[{label:"AVATAR — 89 × 28",el:()=>X(sa("AVATAR"))},{label:"FRAME",el:()=>X(sa("FRAME"))},{label:"BADGE",el:()=>X(sa("BADGE"))},{label:"TITLE",el:()=>X(sa("TITLE"))}],notes:["The edge is <code>#1E1E1E</code> — a raw value, not a token. Nothing in the palette carries it.","The ramp is vertical: white at the top, <code>#999999</code> at the foot. In Figma that is a gradient transform rather than an angle, which is why it reads as horizontal if you only look at the stops."]},sn={id:"c-unlocked-counter",title:"Unlocked counter",group:"Identity",figma:"13550:42728",description:"170 × 70. The gold star at 44, then the count in Display/M over UNLOCKED in Label/M, 16 apart.",tokens:{colour:["TV/Base/Light","TV/Text/Primary"],type:["Display/M","Label/M"]},notes:["The badge is the file's own star image, downloaded rather than approximated — it was a grey rounded square here until 2026-10-13."],variants:[{label:"7 of 24",el:()=>X(`<div class="c-unlocked"><img class="c-unlocked__badge" src="/playalong-inflight/assets/components/star.png" alt="" />
        <div><div class="c-unlocked__n">7/24</div><div class="c-unlocked__cap">Unlocked</div></div></div>`)}]},rn={id:"c-selection-radio",title:"Selection Radio Button",group:"Controls",figma:"13305:21383",description:"64 frame. Unselected is a 55 ring with a 4px 20%-white edge. Selected is a black disc with a CYAN tick — it filled with TV/Button/Primary Solid before, which the redesign re-cut to white, leaving a white tick on a white disc.",tokens:{colour:["TV/Base/Light","TV/Border/White 20","TV/Button/Primary Solid"],type:[]},variants:[{label:"False",el:()=>X('<span class="c-radio"><span class="c-radio__ring"></span></span>')},{label:"True",el:()=>X('<span class="c-radio"><span class="c-radio__on"><span class="c-radio__tick"></span></span></span>')},{label:"▶ Live — pick one",el:()=>{const e=X('<div style="display:flex;gap:16px"></div>'),t=a=>{const o=X(a?'<span class="c-radio"><span class="c-radio__on"><span class="c-radio__tick"></span></span></span>':'<span class="c-radio"><span class="c-radio__ring"></span></span>');return o.style.cursor="pointer",o.addEventListener("click",()=>{e.querySelectorAll(".c-radio").forEach(r=>{r.innerHTML='<span class="c-radio__ring"></span>'}),o.innerHTML='<span class="c-radio__on"><span class="c-radio__tick"></span></span>'}),o};return e.append(t(!0),t(!1),t(!1)),e}}]},nn={id:"c-input-messages",title:"Input messages",group:"Feedback",figma:"7909:8736",description:"The line under a field: a 32 icon and Body/M, 12 apart. The three types differ only by the icon.",tokens:{colour:["TV/Base/Light","TV/Game UI/Red 1","TV/Game UI/Yellow"],type:["Body/M"]},variants:[{label:"Alert",el:()=>X(`<span class="c-msg c-msg--alert">${z("Alert")}Message text</span>`)},{label:"Warn",el:()=>X(`<span class="c-msg c-msg--warn">${z("Alert")}Message text</span>`)},{label:"Info",el:()=>X(`<span class="c-msg c-msg--info">${z("Info")}Message text</span>`)}]},ln={id:"c-strike-box",title:"Strike Box",group:"Game",figma:"4689:5985",description:"A 36 × 36 rounded square outlined in Game UI/Red 1 with a round-capped X inside. Family Feud — one per wrong answer.",tokens:{colour:["TV/Game UI/Red 1"],type:[]},variants:[{label:"Strike",el:()=>X('<span class="c-strike"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2 2 L16 16 M16 2 L2 16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></span>')}],notes:["The 4px edge is <code>strokeAlign: OUTSIDE</code>, so the marker measures 44 on screen rather than 36.","The X has <strong>round caps</strong> and is 17.7 across, centred — not a pair of square bars."]},dn={id:"c-attempt",title:"Attempt",group:"Game",figma:"4709:5407",description:"One guess, 168 × 71, in Game/S. Right reads in Text/Success, wrong in Game UI/Red 2.",tokens:{colour:["TV/Game UI/Red 2","TV/Text/Success"],type:["Game/S"]},variants:[{label:"Right",el:()=>X('<div class="c-attempt c-attempt--right">sleep</div>')},{label:"Wrong",el:()=>X('<div class="c-attempt c-attempt--wrong">run</div>')}]},cn={id:"c-reward-type-icon",title:"Reward Type Icon",group:"Identity",figma:"13312:22296",description:"144 frame: a 130 ring with an 8px white edge, a solid white glyph at 64, and the category pill across its foot — a white pill with a 4px TV/Base/Neutral edge and black text. The redesign dropped the silver: ring, glyph and pill were all TV/Placeholder gradients before.",tokens:{colour:["TV/Base/Light","TV/Base/Neutral"],type:["Label/M","Display/M"]},variants:["FRAME","AVATAR","BADGE","TITLE"].map(e=>({label:e[0]+e.slice(1).toLowerCase(),el:()=>X(`<div class="c-rti"><div class="c-rti__ring"></div><span class="c-rti__q">?</span>
      <span class="c-rti__pill">${sa(e)}</span></div>`)}))},pn={id:"c-player-thumbnail",title:"Player Thumbnail",group:"Content",figma:"2878:15039",description:"360 × 203, radius 8, with a 6px light edge. The scrub preview on the player.",tokens:{colour:["TV/Base/Light","TV/Transparent/Dark 40"],type:[]},variants:[{label:"Thumbnail",el:()=>X('<div class="c-pthumb"></div>')}]},hn='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2 2 L16 16 M16 2 L2 16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',Pa=e=>`<span class="c-strike${e?" c-strike--spent":""}">${hn}</span>`,gn=`
.preview-ff-strikes { transform: scale(.72); transform-origin: center; }
@keyframes ff-strike-pop {
  0%   { transform: scale(0) rotate(-30deg); opacity: 0; }
  60%  { transform: scale(1.3) rotate(8deg);  opacity: 1; }
  100% { transform: scale(1) rotate(0);       opacity: 1; }
}
`;let tt=[],Wt=0;function ro(e,t,a,o){e.innerHTML=`<div style="transform:scale(${t}) rotate(${a}deg);opacity:${o};
       display:inline-flex">${Pa(!1)}</div>`}const un={id:"ff-strikes",title:"Strikes",game:"Family Feud",description:'On a wrong answer, the next strike X icon pops in with a rotation and scale overshoot. Back-ease curve gives the X a satisfying "punch" landing.',defaults:{duration:550,easingId:"back-out"},frames:[{label:"Start",sublabel:"idle · faint X · opacity .2",render:e=>ro(e,.9,0,.2)},{label:"Overshoot",sublabel:"60% · scale 1.3 · rotate +8°",render:e=>ro(e,1.3,8,1)},{label:"Settled",sublabel:"100% · scale 1 · rotate 0",render:e=>ro(e,1,0,1)}],render(e){return F("css-ff-strikes",gn),e.innerHTML=`
      <div class="preview-ff-strikes">
        <div class="c-panel c-scorebox">
          <div class="c-strikes">${Pa(!0)}${Pa(!0)}${Pa(!0)}</div>
        </div>
      </div>
    `,tt=Array.from(e.querySelectorAll(".c-strike")),Wt=0,()=>{e.innerHTML="",tt=[]}},play({duration:e,easing:t}){if(tt.length===0)return;Wt>=tt.length&&(tt.forEach(o=>o.classList.add("c-strike--spent")),Wt=0,tt[0].offsetWidth);const a=tt[Wt];a.classList.remove("c-strike--spent"),a.style.animation="none",a.offsetWidth,a.style.animation=`ff-strike-pop ${e}ms ${G(t.bezier)}`,Wt++},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2);return{web:`/* FamilyFeudOverlay.css -- the marker is the Strike Box component
   (Figma 4689:5985): 36 x 36, radius 10, a 4px TV/Game UI/Red 1 edge drawn
   OUTSIDE so it measures 44 on screen, and a round-capped X 17.7 across.
   Do not draw it as a typed character. */
.strike {
  width: 36px; height: 36px; border-radius: 10px; box-sizing: content-box;
  border: 4px solid var(--tv-game-ui-red-1);
  display: grid; place-items: center;
}
.strike svg { display: block; color: var(--tv-game-ui-red-1); }
.strike--spent { opacity: .35; }      /* not earned yet */

@keyframes ff-strike-pop {
  0%   { transform: scale(0) rotate(-30deg); opacity: 0; }
  60%  { transform: scale(1.3) rotate(8deg);  opacity: 1; }
  100% { transform: scale(1) rotate(0);       opacity: 1; }
}
/* The strike is earned by LOSING --spent, and the pop runs on that change. */
.strike:not(.strike--spent) { animation: ff-strike-pop ${e}ms ${G(t.bezier)}; }`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.core.*
import androidx.compose.ui.graphics.graphicsLayer

@Composable
fun StrikeIcon(used: Boolean) {
    val scale by animateFloatAsState(
        targetValue = if (used) 1f else 0f,
        animationSpec = keyframes {
            durationMillis = ${e}
            0f  at 0
            1.3f at (${e} * 0.60).toInt()
            1f  at ${e}
        }
    )
    val rotation by animateFloatAsState(
        targetValue = if (used) 0f else -30f,
        animationSpec = keyframes {
            durationMillis = ${e}
            -30f at 0
            8f   at (${e} * 0.60).toInt()
            0f   at ${e}
        }
    )
    val alpha by animateFloatAsState(
        targetValue = if (used) 1f else 0f,
        animationSpec = tween(${Math.round(e*.6)})
    )
    Icon(
        painter = painterResource(R.drawable.ic_strike),
        contentDescription = null,
        modifier = Modifier.graphicsLayer {
            scaleX = scale; scaleY = scale
            rotationZ = rotation
            this.alpha = alpha
        }
    )
}`,ios:`// SwiftUI — tvOS
import SwiftUI

struct StrikeIcon: View {
    var used: Bool
    var body: some View {
        Image(systemName: "xmark")
            .scaleEffect(used ? 1.0 : 0.0)
            .rotationEffect(.degrees(used ? 0 : -30))
            .opacity(used ? 1.0 : 0.0)
            // Single back-ease approximates the 3-step keyframe; for an
            // exact match, chain two .withAnimation blocks (0→60% overshoot
            // and 60%→100% settle).
            .animation(
                .timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i}),
                value: used
            )
    }
}`,roku:`<!-- Roku SceneGraph — components/StrikeIcon.xml -->
<component name="StrikeIcon" extends="Group">
  <interface>
    <field id="used" type="boolean" alwaysNotify="true" onChange="onUsedChange" />
  </interface>

  <children>
    <Poster id="icon" />
    <Animation id="pop" duration="${i}" easeFunction="outBack" repeat="false">
      <Vector2DFieldInterpolator
        fieldToInterp="icon.scale"
        keyValue="[ [0,0], [1.3,1.3], [1,1] ]"
        key="[ 0, 0.60, 1.0 ]" />
      <FloatFieldInterpolator
        fieldToInterp="icon.rotation"
        keyValue="[ -0.5236, 0.1396, 0 ]"
        key="[ 0, 0.60, 1.0 ]" />
      <FloatFieldInterpolator
        fieldToInterp="icon.opacity"
        keyValue="[ 0, 1, 1 ]"
        key="[ 0, 0.60, 1.0 ]" />
    </Animation>
  </children>

  <script type="text/brightscript">
    sub onUsedChange()
      if m.top.used then m.top.findNode("pop").control = "start"
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Family Feud — Strike X icon pop-in animation

Trigger: player's submitted guess does not match any unrevealed answer (incorrect attempt).

Visual behavior:
  · The next available strike slot's X icon pops in from nothing.
  · Scale ramps 0 → 1.3 (overshoot) → 1, with rotation −30° → +8° → 0° playing in parallel.
  · The icon stays visible for the rest of the round once popped.

Timings:
  · 550 ms, easing cubic-bezier(0.34, 1.56, 0.64, 1).

Acceptance criteria:
  · Only the newly-added strike icon animates; previously-used strikes stay still.
  · After 3 strikes the round ends — no further pop animations until next round.
  · On platforms without simultaneous transform interpolation, prioritize the scale overshoot over the rotation.`}},mn=`
.preview-ff-feedback-wrap { width: 800px; }
.preview-ff-banner {
  position: relative;
  height: 110px;
  border-radius: 12px;
  background: rgba(0,0,0,0.85);
  border: 1.5px solid rgba(255,255,255,0.12);
  display: flex; align-items: center; justify-content: center;
  overflow: hidden;
  font-family: 'Rubik', 'Helvetica Neue', Arial, sans-serif;
}
.preview-ff-banner__corner {
  position: absolute; top: 50%; transform: translateY(-50%);
  display: flex; gap: 8px; align-items: center;
  color: #fff; font-weight: 600; text-transform: uppercase;
}
.preview-ff-banner__corner--left { left: 28px; }
.preview-ff-banner__corner--right { right: 28px; }
.preview-ff-banner__label { font-size: 18px; }
.preview-ff-banner__value { font-size: 26px; font-weight: 800; color: #ffd426; }
.preview-ff-banner__center {
  height: 110px;
  flex: 0 0 380px;
  display: flex; align-items: center; justify-content: center;
  font-size: 32px; font-weight: 500; color: #fff;
  background: linear-gradient(90deg, rgba(0,47,255,0) 0%, #002fff 50%, rgba(0,47,255,0) 100%);
  animation: ff-banner-pulse 2.6s ease-in-out infinite;
}
@keyframes ff-banner-in {
  from { opacity: 0; transform: translateY(-40px) scale(0.94); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes ff-banner-pulse {
  0%, 100% { filter: brightness(1); }
  50%      { filter: brightness(1.3); }
}
.preview-ff-banner__sweep { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.preview-ff-banner__sweep::after {
  content: ''; position: absolute; top: 0; bottom: 0; width: 45%;
  background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(170,210,255,0.55) 50%, rgba(255,255,255,0) 100%);
  animation: ff-banner-sweep 1100ms cubic-bezier(0.4, 0, 0.2, 1) 300ms both;
}
@keyframes ff-banner-sweep {
  from { left: -45%; }
  to   { left: 100%; }
}
`;let at=null;function no(e,t,a,o,r){e.innerHTML=`
    <div style="
      position:relative;
      width:100%;height:42px;border-radius:6px;
      background:rgba(0,0,0,0.85);border:1px solid rgba(255,255,255,0.15);
      display:flex;align-items:center;justify-content:center;
      overflow:hidden;
      color:#fff;font-family:'Rubik', 'Helvetica Neue', Arial, sans-serif;font-size:13px;font-weight:600;
      transform:translateY(${t}px) scale(${a});
      opacity:${o};
    ">
      <span style="display:inline-flex;align-items:center;justify-content:center;height:100%;padding:0 24px;background:linear-gradient(90deg,rgba(0,47,255,0) 0%,#002fff 50%,rgba(0,47,255,0) 100%);">Round Complete!</span>
      ${r!==null?`<div style="position:absolute;top:0;bottom:0;width:45%;left:${r}%;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(170,210,255,0.55) 50%,rgba(255,255,255,0) 100%);"></div>`:""}
    </div>
  `}const fn={id:"ff-feedback",title:"Feedback",game:"Family Feud",usedIn:["Family Feud","Stack It"],description:'When the round wraps up, a Round-Complete banner drops in from above with a back-ease overshoot. A soft light band sweeps left-to-right across the banner once, signalling "phase complete, moving on". A slow brightness pulse keeps the band alive afterwards.',defaults:{duration:620,easingId:"ease-out"},frames:[{label:"Start",sublabel:"drop · translateY −40 · scale .94",render:e=>{e.innerHTML='<div class="frame-ghost">hidden</div>'}},{label:"Settled",sublabel:"drop done · translateY 0 · scale 1",render:e=>no(e,0,1,1,null)},{label:"Sweep",sublabel:"light band mid-traversal",render:e=>no(e,0,1,1,30)},{label:"Idle",sublabel:"brightness pulse loop",render:e=>no(e,0,1,1,null)}],render(e){return F("css-ff-feedback",mn),e.innerHTML=`
      <div class="preview-ff-feedback-wrap">
        <div class="preview-ff-banner">
          <div class="preview-ff-banner__corner preview-ff-banner__corner--left">
            <span class="preview-ff-banner__label">Strikes</span>
            <span class="preview-ff-banner__value">2/3</span>
          </div>
          <div class="preview-ff-banner__center">Round Complete!</div>
          <div class="preview-ff-banner__corner preview-ff-banner__corner--right">
            <span class="preview-ff-banner__label">Score</span>
            <span class="preview-ff-banner__value">86</span>
          </div>
          <div class="preview-ff-banner__sweep"></div>
        </div>
      </div>
    `,at=e.querySelector(".preview-ff-banner"),()=>{e.innerHTML="",at=null}},play({duration:e,easing:t}){if(!at)return;at.style.animation="none",at.offsetWidth,at.style.animation=`ff-banner-in ${e}ms ${G(t.bezier)} backwards`;const a=at.querySelector(".preview-ff-banner__sweep");if(a){const o=a.cloneNode(!0);a.replaceWith(o)}},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2);return{web:`/* FamilyFeudOverlay.css */
@keyframes ff-banner-in {
  from { opacity: 0; transform: translateY(-40px) scale(0.94); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

.ff-banner {
  animation: ff-banner-in ${e}ms ${G(t.bezier)} backwards;
}

@keyframes ff-banner-sweep {
  from { left: -45%; }
  to   { left: 100%; }
}

.ff-banner__sweep::after {
  animation: ff-banner-sweep 1100ms cubic-bezier(0.4, 0, 0.2, 1) 300ms both;
}

@keyframes ff-banner-pulse {
  0%, 100% { filter: brightness(1); }
  50%      { filter: brightness(1.3); }
}

.ff-banner__center {
  animation: ff-banner-pulse 2.6s ease-in-out infinite;
}`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.*
import androidx.compose.animation.core.*

@Composable
fun RoundCompleteBanner(visible: Boolean) {
    val easing = CubicBezierEasing(${a.toFixed(2)}f, ${o.toFixed(2)}f, ${r.toFixed(2)}f, ${s.toFixed(2)}f)
    AnimatedVisibility(
        visible = visible,
        enter = slideInVertically(
            initialOffsetY = { -40 },
            animationSpec = tween(${e}, easing = easing)
        ) + scaleIn(initialScale = 0.94f, animationSpec = tween(${e}, easing = easing))
          + fadeIn(animationSpec = tween(${e}, easing = easing))
    ) {
        Banner(/* ... */)
    }

    // Sweep: animate a translucent gradient strip from left −45% → right 100%.
    val sweep by animateFloatAsState(
        targetValue = if (visible) 1f else 0f,
        animationSpec = tween(1100, delayMillis = 300, easing = CubicBezierEasing(0.4f, 0f, 0.2f, 1f))
    )

    // Pulse: brightness loop, 2.6 s ease-in-out, infinite.
    val pulse by rememberInfiniteTransition(label = "pulse").animateFloat(
        initialValue = 1f, targetValue = 1.3f,
        animationSpec = infiniteRepeatable(
            animation = tween(1300, easing = EaseInOut),
            repeatMode = RepeatMode.Reverse
        ), label = "brightness"
    )
}`,ios:`// SwiftUI — tvOS
import SwiftUI

struct RoundCompleteBanner: View {
    var visible: Bool
    @State private var sweepOffset: CGFloat = -0.45
    @State private var pulse: Double = 1.0
    var body: some View {
        Banner()
            .offset(y: visible ? 0 : -40)
            .scaleEffect(visible ? 1.0 : 0.94)
            .opacity(visible ? 1.0 : 0.0)
            .animation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i}), value: visible)
            .overlay(SweepStrip(offset: sweepOffset))
            .brightness(pulse - 1.0)
            .onChange(of: visible) { v in
                if v {
                    withAnimation(.easeInOut(duration: 1.1).delay(0.3)) { sweepOffset = 1.0 }
                    withAnimation(.easeInOut(duration: 1.3).repeatForever(autoreverses: true)) { pulse = 1.3 }
                }
            }
    }
}`,roku:`<!-- Roku SceneGraph — components/RoundCompleteBanner.xml -->
<component name="RoundCompleteBanner" extends="Group">
  <interface>
    <field id="visible" type="boolean" alwaysNotify="true" onChange="onVisibleChange" />
  </interface>

  <children>
    <Rectangle id="banner" />
    <Animation id="dropIn" duration="${i}" easeFunction="outBack" repeat="false">
      <Vector2DFieldInterpolator
        fieldToInterp="banner.translation"
        keyValue="[ [0,-40], [0,0] ]"
        key="[ 0, 1 ]" />
      <Vector2DFieldInterpolator
        fieldToInterp="banner.scale"
        keyValue="[ [0.94,0.94], [1,1] ]"
        key="[ 0, 1 ]" />
      <FloatFieldInterpolator
        fieldToInterp="banner.opacity"
        keyValue="[ 0, 1 ]"
        key="[ 0, 1 ]" />
    </Animation>

    <Animation id="sweep" duration="1.1" delay="0.3" easeFunction="inOutQuad" repeat="false">
      <Vector2DFieldInterpolator
        fieldToInterp="sweepStrip.translation"
        keyValue="[ [-0.45, 0], [1.0, 0] ]"
        key="[ 0, 1 ]" />
    </Animation>

    <Animation id="pulse" duration="1.3" easeFunction="inOutQuad" repeat="true">
      <FloatFieldInterpolator
        fieldToInterp="banner.opacity"
        keyValue="[ 1.0, 0.8, 1.0 ]"
        key="[ 0, 0.5, 1.0 ]" />
    </Animation>
  </children>

  <script type="text/brightscript">
    sub onVisibleChange()
      if m.top.visible then
        m.top.findNode("dropIn").control = "start"
        m.top.findNode("sweep").control  = "start"
        m.top.findNode("pulse").control  = "start"
      end if
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Family Feud — Round-complete banner feedback animation

Trigger: round ends — either the player fills the board with correct guesses OR uses all 3 strikes.

Visual behavior:
  · The question/header is replaced with a Round-Complete banner showing final score + strikes.
  · The banner drops in from above with a back-ease overshoot.
  · ~300 ms after the banner lands, a soft white light band sweeps left-to-right across it once.
  · After the sweep finishes, the banner enters a slow brightness pulse loop until the player taps Continue.

Timings:
  · Drop-in — 620 ms, easing cubic-bezier(0.34, 1.56, 0.64, 1).
  · Sweep — 1100 ms, easing cubic-bezier(0.4, 0, 0.2, 1), delay 300 ms.
  · Pulse — 2.6 s ease-in-out, infinite (brightness 1 → 1.3 → 1).

Acceptance criteria:
  · Banner replaces the question without layout jump.
  · Sweep plays exactly once; pulse continues indefinitely.
  · Keyboard / interactive elements behind the banner dim and become non-interactive.`}},bn=`
.preview-score .c-boxc__n { display: inline-block; transform-origin: center; }
@keyframes game-timer-box-score-bump {
  0%   { transform: scale(1);    color: var(--tv-game-ui-yellow); }
  35%  { transform: scale(1.45); color: var(--tv-text-gain); }
  100% { transform: scale(1);    color: var(--tv-game-ui-yellow); }
}
`;let ot=null,wa=86;const lo=.5;function co(e,t,a,o){e.innerHTML=`
    <div style="width:${Math.round(364*lo)}px;height:${Math.round(86*lo)}px;overflow:hidden">
      <div class="c-panel c-scorebox" style="transform:scale(${lo});transform-origin:top left">
        <div class="c-boxc"><span class="c-boxc__word">Score</span>
          <span class="c-boxc__n" style="display:inline-block;color:${a};
                transform:scale(${t});transform-origin:center">${o}</span></div>
      </div>
    </div>`}const vn={id:"common-score",title:"Score",game:"Common",usedIn:["Family Feud","Card Sharks","Match Game","The 1% Club"],description:"The real <code>Score Box</code> (4689:5894), not a drawing of it: the word in <code>TV/Base/Light</code> beside the number in <code>TV/Game UI/Yellow</code>. When points are earned the number scales up and flashes <code>TV/Text/Gain</code> — the token named for points won — then settles back to the yellow. The green it flashed before, #6DD97A, was in no token.",defaults:{duration:600,easingId:"back-out"},frames:[{label:"Start",sublabel:"0% · scale 1 · TV/Game UI/Yellow",render:e=>co(e,1,"var(--tv-game-ui-yellow)","86")},{label:"Peak",sublabel:"35% · scale 1.45 · TV/Text/Gain",render:e=>co(e,1.45,"var(--tv-text-gain)","102")},{label:"Settled",sublabel:"100% · scale 1 · TV/Game UI/Yellow",render:e=>co(e,1,"var(--tv-game-ui-yellow)","102")}],render(e){return F("css-common-score",bn),wa=86,e.innerHTML=`
      <div class="preview-score">
        <div class="c-panel c-scorebox"><div class="c-boxc">
          <span class="c-boxc__word">Score</span>
          <span class="c-boxc__n">${wa}</span>
        </div></div>
      </div>
    `,ot=e.querySelector(".c-boxc__n"),()=>{e.innerHTML="",ot=null}},play({duration:e,easing:t}){ot&&(wa+=Math.floor(Math.random()*25)+5,ot.textContent=String(wa),ot.style.animation="none",ot.offsetWidth,ot.style.animation=`game-timer-box-score-bump ${e}ms ${G(t.bezier)}`)},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2);return{web:`/* GameTimerBox.css — shared between Family Feud, Card Sharks, Fast Money */
@keyframes game-timer-box-score-bump {
  0%   { transform: scale(1);    color: var(--tv-game-ui-yellow); }
  35%  { transform: scale(1.45); color: var(--tv-text-gain); }
  100% { transform: scale(1);    color: var(--tv-game-ui-yellow); }
}

.game-timer-box__value--score-bump {
  display: inline-block;
  transform-origin: center;
  animation: game-timer-box-score-bump ${e}ms ${G(t.bezier)};
}

/* Trigger by toggling the modifier class on every score change.
   In React, key={score} on the value span forces remount → re-animation. */`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.*

@Composable
fun ScoreValue(score: Int) {
    val anim = remember { Animatable(1f) }
    val color = remember { Animatable(Color(0xFFCAA512)) }

    LaunchedEffect(score) {
        launch {
            anim.animateTo(
                targetValue = 1f,
                animationSpec = keyframes {
                    durationMillis = ${e}
                    1f    at 0
                    1.45f at (${e} * 0.35).toInt()
                    1f    at ${e}
                }
            )
        }
        launch {
            color.animateTo(Color(0xFF6DD97A), tween(${Math.round(e*.35)}))
            color.animateTo(Color(0xFFCAA512), tween(${Math.round(e*.65)}))
        }
    }

    Text(
        text = score.toString(),
        color = color.value,
        modifier = Modifier.graphicsLayer { scaleX = anim.value; scaleY = anim.value }
    )
}`,ios:`// SwiftUI — tvOS
import SwiftUI

struct ScoreValue: View {
    let score: Int
    @State private var scale: CGFloat = 1.0
    @State private var color: Color = Color(red: 0.79, green: 0.65, blue: 0.07)

    var body: some View {
        Text("\\(score)")
            .scaleEffect(scale)
            .foregroundColor(color)
            .onChange(of: score) { _ in
                withAnimation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i})) {
                    scale = 1.0  // ramps via spring-like back-ease
                }
                // Pulse via keyframe: scale 1 → 1.45 → 1
                let half = ${i} / 2.85
                withAnimation(.easeOut(duration: half)) {
                    scale = 1.45; color = Color(red: 0.43, green: 0.85, blue: 0.48)
                }
                DispatchQueue.main.asyncAfter(deadline: .now() + half) {
                    withAnimation(.easeIn(duration: ${i} - half)) {
                        scale = 1.0
                        color = Color(red: 0.79, green: 0.65, blue: 0.07)
                    }
                }
            }
    }
}`,roku:`<!-- Roku SceneGraph — components/ScoreValue.xml -->
<component name="ScoreValue" extends="Group">
  <interface>
    <field id="score" type="integer" alwaysNotify="true" onChange="onScoreChange" />
  </interface>

  <children>
    <Label id="label" font="font:LargeBoldSystemFont" color="0xCAA512FF" />
    <Animation id="bump" duration="${i}" easeFunction="outBack" repeat="false">
      <Vector2DFieldInterpolator
        fieldToInterp="label.scale"
        keyValue="[ [1,1], [1.45,1.45], [1,1] ]"
        key="[ 0, 0.35, 1.0 ]" />
      <ColorFieldInterpolator
        fieldToInterp="label.color"
        keyValue="[ 0xCAA512FF, 0x6DD97AFF, 0xCAA512FF ]"
        key="[ 0, 0.35, 1.0 ]" />
    </Animation>
  </children>

  <script type="text/brightscript">
    sub onScoreChange()
      m.top.findNode("label").text = m.top.score.toStr()
      m.top.findNode("bump").control = "start"
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Common — Score increase feedback animation

Trigger: the player's total score increases (correct answer, round completion bonus).

Visual behavior:
  · The Score numeric value briefly scales up to 1.45 and flashes from gold (TV/Game UI/Yellow) to green (#6DD97A).
  · It then settles back to scale 1.0 and gold colour.
  · The display text updates to the new score at the start of the animation.

Timings:
  · 600 ms total, easing cubic-bezier(0.34, 1.56, 0.64, 1).
  · Peak (scale + green) at 35 % of the duration; resolves over the remaining 65 %.

Acceptance criteria:
  · Animation re-fires on every distinct score change (skip if score is unchanged).
  · Used identically in Family Feud, Card Sharks, and Fast Money game-timer boxes.`}},wn=`
.preview-cs-timer__bar-fill { animation: cs-timer-deplete linear forwards; }
@keyframes cs-timer-deplete {
  from { width: 205px; }
  to   { width: 0px; }
}
.preview-cs-timer .c-boxc__bar.is-hidden { display: none; }
/* Time's Up replaces the readout, so the number stretches across the box. */
.preview-cs-timer .c-boxc__n.is-time-up { flex: 1; text-align: center; white-space: nowrap; }
`;let xe=null,xt=null,ke=null,He;const po=.5;function ya(e,t){const a=t.timeUp?'<div class="c-boxc"><span class="c-boxc__n is-time-up">Time’s Up!</span></div>':`<div class="c-boxc"><span class="c-boxc__n">${t.label}</span>
         <span class="c-boxc__bar" style="width:205px">
           <span class="c-boxc__fill${t.critical?" c-boxc__fill--out":""}"
                 style="width:${Math.round(205*t.fill/100)}px"></span>
         </span></div>`;e.innerHTML=`
    <div style="width:${Math.round(364*po)}px;height:${Math.round(86*po)}px;overflow:hidden">
      <div class="c-panel c-scorebox" style="transform:scale(${po});transform-origin:top left">${a}</div>
    </div>`}const yn={id:"cs-timer",title:"Timer",game:"Card Sharks",usedIn:["Card Sharks","Match Game"],description:"The Score Box’s Timer variant counting down — the real component, not a drawing of it. The 205 × 16 track is <code>TV/Transparent/White 10</code> and the fill <code>TV/Button/Primary</code>; inside the last 25% the fill takes <code>TV/Status/Failure</code>, which is the component’s own out-of-time state rather than a red invented here. At zero the bar goes and the readout becomes Time’s Up! across the box.",defaults:{duration:6e3,easingId:"linear"},slowFactor:2,frames:[{label:"Start",sublabel:"0% · 6s · full",render:e=>ya(e,{label:"6s",fill:100,critical:!1})},{label:"Mid",sublabel:"50% · 3s · half",render:e=>ya(e,{label:"3s",fill:50,critical:!1})},{label:"Critical",sublabel:"85% · 1s · Status/Failure, 15%",render:e=>ya(e,{label:"1s",fill:15,critical:!0})},{label:"Time’s Up",sublabel:"100% · bar removed · label centred",render:e=>ya(e,{label:"",fill:0,critical:!1,timeUp:!0})}],render(e){return F("css-cs-timer",wn),e.innerHTML=`
      <div class="preview-cs-timer">
        <div class="c-panel c-scorebox">
          <div class="c-boxc">
            <span class="c-boxc__n">6s</span>
            <span class="c-boxc__bar" style="width:205px">
              <span class="c-boxc__fill preview-cs-timer__bar-fill"></span>
            </span>
          </div>
        </div>
      </div>
    `,xe=e.querySelector(".preview-cs-timer__bar-fill"),xt=e.querySelector(".c-boxc__bar"),ke=e.querySelector(".c-boxc__n"),()=>{e.innerHTML="",xe=null,xt=null,ke=null,He!==void 0&&clearInterval(He)}},play({duration:e}){if(!xe||!ke||!xt)return;He!==void 0&&clearInterval(He),xe.classList.remove("c-boxc__fill--out"),xt.classList.remove("is-hidden"),ke.classList.remove("is-time-up"),xe.style.animation="none",xe.offsetWidth,xe.style.animationDuration=`${e}ms`,xe.style.animation=`cs-timer-deplete ${e}ms linear forwards`;const t=Math.ceil(e/1e3);ke.textContent=`${t}s`;const a=performance.now();He=window.setInterval(()=>{const o=Math.max(0,e-(performance.now()-a));if(o<=0){ke&&(ke.textContent="Time’s Up!",ke.classList.add("is-time-up")),xt&&xt.classList.add("is-hidden"),He!==void 0&&(clearInterval(He),He=void 0);return}ke&&(ke.textContent=`${Math.ceil(o/1e3)}s`),xe&&o<e*.25&&xe.classList.add("c-boxc__fill--out")},100)},snippets({duration:e}){const t=(e/1e3).toFixed(2);return{web:`/* GameTimerBox.css */
@keyframes game-timer-box-deplete {
  from { width: 100%; }
  to   { width: 0%; }
}

.game-timer-box__bar-fill {
  height: 100%;
  background: var(--gradient-tv-button-primary);
  animation: game-timer-box-deplete ${e}ms linear forwards;
}

.game-timer-box__bar-fill--critical {
  background: var(--gradient-tv-status-failure);
}

/* When the timer hits zero, the bar is removed from the DOM and the
   numeric value is replaced with the "Time's Up!" label — which then
   spans the full row width. */
.game-timer-box__value--time-up {
  flex: 1 1 0;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* React: use a resetKey prop (e.g. questionNumber) to force the fill node
   to remount when the timer needs to restart. */`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.core.*
import androidx.compose.animation.animateColorAsState

@Composable
fun TimerBar(durationMs: Int = ${e}, onElapsed: () -> Unit) {
    var progress by remember { mutableStateOf(1f) }
    val color by animateColorAsState(
        if (progress < 0.25f) Color(0xFFEF4444) else Color(0xFF0090FF),
        label = "timerColor"
    )

    LaunchedEffect(Unit) {
        val anim = Animatable(1f)
        anim.animateTo(
            targetValue = 0f,
            animationSpec = tween(durationMs, easing = LinearEasing)
        )
        progress = anim.value
        onElapsed()
    }

    Box(
        Modifier.fillMaxWidth(progress).height(14.dp).background(color, RoundedCornerShape(10.dp))
    )
}`,ios:`// SwiftUI — tvOS
import SwiftUI

struct TimerBar: View {
    let duration: Double = ${t}
    @State private var width: CGFloat = 1.0

    var critical: Bool { width < 0.25 }
    var body: some View {
        GeometryReader { geo in
            ZStack(alignment: .leading) {
                Rectangle().fill(.white.opacity(0.1))
                Rectangle()
                    .fill(critical ? .red : .blue)
                    .frame(width: geo.size.width * width)
            }
        }
        .frame(height: 14)
        .clipShape(RoundedRectangle(cornerRadius: 10))
        .onAppear {
            withAnimation(.linear(duration: duration)) { width = 0 }
        }
    }
}`,roku:`<!-- Roku SceneGraph — components/TimerBar.xml -->
<component name="TimerBar" extends="Group">
  <interface>
    <field id="durationSeconds" type="float" value="${t}" />
    <field id="running" type="boolean" alwaysNotify="true" onChange="onRunningChange" />
  </interface>

  <children>
    <Rectangle id="track" color="0xFFFFFF1A" />
    <Rectangle id="fill"  color="0x0090FFFF" />
    <Animation id="deplete" easeFunction="linear" repeat="false">
      <FloatFieldInterpolator
        fieldToInterp="fill.scale"
        keyValue="[ [1,1], [0,1] ]"
        key="[ 0, 1 ]" />
    </Animation>
  </children>

  <script type="text/brightscript">
    sub onRunningChange()
      anim = m.top.findNode("deplete")
      anim.duration = m.top.durationSeconds
      if m.top.running then
        anim.control = "start"
      else
        anim.control = "stop"
      end if
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Card Sharks — Question timer countdown animation

Trigger: a new question is presented to the player.

Visual behavior:
  · A horizontal progress bar fills the timer card; it depletes from full width to 0 over the question's time window (default 6 s).
  · The remaining-seconds label updates every tick.
  · When the remaining time drops below 25 % of the total, the bar's blue gradient swaps to a red gradient (signals urgency).
  · When the timer reaches 0, the bar is removed and the numeric value is replaced with the centered "Time's Up!" label spanning the full row width.

Timings:
  · Bar deplete — 6000 ms by default (configurable per round), LINEAR easing.
  · Critical threshold — < 25 % of total remaining (instantly applies red palette).
  · Time's Up swap — instant transition when remaining hits 0.

Acceptance criteria:
  · The animation restarts cleanly on each new question (state fully resets).
  · If the player answers before time runs out, the animation pauses immediately and "Time's Up!" is never shown.
  · No bounce/easing at end — it's a literal countdown.`}},xn=`
.preview-hl { display: inline-block; }
/* Once the round resolves, the choice that was not the outcome dims. The
   component has no state for that -- it is this animation's, so it lives here
   rather than being pushed into the component. */
.preview-hl.is-resolved .c-hl:not(.c-hl--correct):not(.c-hl--incorrect) { opacity: .35; }
`;let Gt=null,qt=null,Ut=null,ho=0;const vs=[{higher:"focus",lower:"idle",resolved:!1},{higher:"selected",lower:"idle",resolved:!1},{higher:"correct",lower:"idle",resolved:!0},{higher:"idle",lower:"focus",resolved:!1},{higher:"idle",lower:"selected",resolved:!1},{higher:"idle",lower:"wrong",resolved:!0}],mi={idle:"",focus:"c-hl--focus",selected:"c-hl--selected",correct:"c-hl--correct",wrong:"c-hl--incorrect"};function ws(e,t,a){if(!e)return;e.className=`c-hl ${mi[a]}`.trim();const o=e.querySelector("[data-role=label]");o&&(a==="correct"?o.textContent="Correct!":a==="wrong"?o.textContent="Incorrect!":o.textContent=t==="up"?"Higher":"Lower")}const go=.44;function ys(e,t,a,o){return`<div class="c-hl ${mi[a]}" style="opacity:${o?.35:1}">${e==="up"?pi:hi}<span>${t}</span></div>`}function jt(e,t,a){e.innerHTML=`
    <div style="width:${Math.round(418*go)}px;height:${Math.round(296*go)}px;overflow:hidden">
      <div class="c-hlpanel" style="transform:scale(${go});transform-origin:top left">
        ${ys("up",t.label,t.state,t.dim)}
        ${ys("down",a.label,a.state,a.dim)}
      </div>
    </div>`}const kn={id:"cs-controller",title:"Controller with Feedback",game:"Card Sharks",usedIn:["Card Sharks","Match Game"],description:'Higher / Lower picker buttons — the real <code>Higher/Lower</code> panel with two <code>Higher/Lower Button</code> instances, not a drawing of them. Focus lands on a choice first — the cyan ring, the button still blue — and only then is it taken, which is the component’s <strong>Selected</strong>: a white fill with black text and the key on <code>TV/Text/Primary</code>, because a white key would vanish into it. The blue ramp this preview used to show was an invention. On reveal the correct option takes <code>TV/Status/Success</code> and says "Correct!", the wrong pick takes <code>TV/Status/Failure</code> and says "Incorrect!", and the option that was not the outcome dims to 35%.',defaults:{duration:200,easingId:"ease"},frames:[{label:"Idle",sublabel:"no pick yet · both neutral",render:e=>jt(e,{state:"idle",label:"Higher",dim:!1},{state:"idle",label:"Lower",dim:!1})},{label:"Focus",sublabel:"focus on Higher · the ring, still blue",render:e=>jt(e,{state:"focus",label:"Higher",dim:!1},{state:"idle",label:"Lower",dim:!1})},{label:"Selected",sublabel:"OK · white fill, key on Text/Primary",render:e=>jt(e,{state:"selected",label:"Higher",dim:!1},{state:"idle",label:"Lower",dim:!1})},{label:"Correct",sublabel:"reveal · pick was right",render:e=>jt(e,{state:"correct",label:"Correct!",dim:!1},{state:"idle",label:"Lower",dim:!0})},{label:"Wrong",sublabel:"reveal · pick was wrong",render:e=>jt(e,{state:"idle",label:"Higher",dim:!0},{state:"wrong",label:"Incorrect!",dim:!1})}],render(e){return F("css-cs-controller",xn),ho=0,e.innerHTML=`
      <div class="preview-hl">
        <div class="c-hlpanel">
          <div class="c-hl">${pi}<span data-role="label">Higher</span></div>
          <div class="c-hl">${hi}<span data-role="label">Lower</span></div>
        </div>
      </div>
    `,Gt=e.querySelector(".preview-hl"),[qt,Ut]=Array.from(e.querySelectorAll(".c-hl")),()=>{e.innerHTML="",Gt=qt=Ut=null}},play({duration:e}){if(!Gt)return;const t=vs[ho%vs.length];ho++,Gt.style.setProperty("--hl-duration",`${e}ms`),Gt.classList.toggle("is-resolved",t.resolved);const a=`background ${e}ms ease, color ${e}ms ease, opacity ${e}ms ease`;qt&&(qt.style.transition=a),Ut&&(Ut.style.transition=a),ws(qt,"up",t.higher),ws(Ut,"down",t.lower)},snippets({duration:e}){const t=(e/1e3).toFixed(2);return{web:`/* HigherLowerButtons.css -- every colour here is a token.
   The button is Higher/Lower Button (3749:15334), 338 x 100; the panel is
   Higher/Lower (3752:15760), 418 wide with 40 padding, which is where the
   338 comes from. Do not type the gradients out: Success and Failure are
   tokens to the stop, and a blue ramp here would be Web/Button/Primary,
   a WEB token on a television. */
.hl-btn {
  width: 338px; height: 100px; box-sizing: border-box;
  border-radius: var(--tv-radius-m);
  display: flex; align-items: center; gap: 24px; padding: 20px 32px;
  background: var(--tv-base-neutral);
  border: 1px solid var(--tv-border-white-20);
  color: var(--tv-base-light);
  transition:
    background ${e}ms ease,
    color ${e}ms ease,
    opacity ${e}ms ease;
}

/* Player picked this option, waiting for reveal -- the component's Selected:
   a WHITE fill with black text, not a blue ramp. */
.hl-btn--state-locked { background: var(--tv-base-light); color: var(--tv-base-black); }

/* Reveal: this option was right (or the player's right pick) */
.hl-btn--state-correct { background: var(--gradient-tv-status-success); }

/* Reveal: this was the player's wrong pick */
.hl-btn--state-wrong { background: var(--gradient-tv-status-failure); }

/* When the round has resolved, the option that was not the outcome dims */
.hl-buttons--has-result .hl-btn--state-idle { opacity: 0.35; }

/* Note: the label text itself swaps to "Correct!" / "Incorrect!" in JSX
   when the state resolves — no animation, just a string replacement. */`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.runtime.*

enum class PickState { Idle, Locked, Correct, Wrong }

@Composable
fun HigherLowerButton(side: Side, state: PickState, resolved: Boolean) {
    val background by animateColorAsState(
        targetValue = when (state) {
            PickState.Idle    -> Color(0xFF202228)
            PickState.Locked  -> Color(0xFF0090FF)
            PickState.Correct -> Color(0xFF008E11)
            PickState.Wrong   -> Color(0xFF8E0000)
        },
        animationSpec = tween(${e}, easing = LinearEasing),
        label = "bg"
    )
    val alpha by animateFloatAsState(
        targetValue = if (resolved && state == PickState.Idle) 0.35f else 1f,
        animationSpec = tween(${e}, easing = LinearEasing),
        label = "alpha"
    )

    val label = when (state) {
        PickState.Correct -> "Correct!"
        PickState.Wrong   -> "Incorrect!"
        else              -> if (side == Side.Up) "Higher" else "Lower"
    }

    Row(
        modifier = Modifier.fillMaxWidth().height(100.dp)
            .background(background, RoundedCornerShape(12.dp))
            .alpha(alpha),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center
    ) {
        KeyCap(direction = side)
        Spacer(Modifier.width(20.dp))
        Text(label, fontSize = 32.sp, fontWeight = FontWeight.ExtraBold)
    }
}`,ios:`// SwiftUI — tvOS
import SwiftUI

enum PickState { case idle, locked, correct, wrong }

struct HigherLowerButton: View {
    let side: Side
    let state: PickState
    let resolved: Bool

    var background: Color {
        switch state {
        case .idle:    return Color(red: 0.13, green: 0.13, blue: 0.16)
        case .locked:  return Color(red: 0.00, green: 0.56, blue: 1.00)
        case .correct: return Color(red: 0.00, green: 0.56, blue: 0.07)
        case .wrong:   return Color(red: 0.56, green: 0.00, blue: 0.00)
        }
    }

    var label: String {
        switch state {
        case .correct: return "Correct!"
        case .wrong:   return "Incorrect!"
        default:       return side == .up ? "Higher" : "Lower"
        }
    }

    var body: some View {
        HStack(spacing: 20) {
            KeyCap(direction: side)
            Text(label)
                .font(.system(size: 32, weight: .heavy))
        }
        .frame(maxWidth: .infinity, minHeight: 100)
        .background(background)
        .cornerRadius(12)
        .opacity(resolved && state == .idle ? 0.35 : 1.0)
        .animation(.easeInOut(duration: ${t}), value: state)
        .animation(.easeInOut(duration: ${t}), value: resolved)
    }
}`,roku:`<!-- Roku SceneGraph — components/HigherLowerButton.xml -->
<component name="HigherLowerButton" extends="Group">
  <interface>
    <field id="side"     type="string"  value="up" />               <!-- "up" or "down" -->
    <field id="state"    type="string"  alwaysNotify="true" onChange="onStateChange" /> <!-- idle | locked | correct | wrong -->
    <field id="resolved" type="boolean" alwaysNotify="true" onChange="onStateChange" />
  </interface>

  <children>
    <Rectangle id="bg" color="0x202228FF" />
    <Group id="keyCap" />
    <Label id="label" font="font:ExtraLargeBoldSystemFont" />

    <!-- Color/opacity animations crossfade between states. -->
    <Animation id="toBg" duration="${t}" easeFunction="inOutQuad" repeat="false">
      <ColorFieldInterpolator id="bgInterp" fieldToInterp="bg.color" />
    </Animation>
    <Animation id="toAlpha" duration="${t}" easeFunction="inOutQuad" repeat="false">
      <FloatFieldInterpolator id="alphaInterp" fieldToInterp="bg.opacity" />
    </Animation>
  </children>

  <script type="text/brightscript">
    sub onStateChange()
      colors = { idle: "0x202228FF", locked: "0x0090FFFF", correct: "0x008E11FF", wrong: "0x8E0000FF" }
      target = colors[m.top.state]
      if target = invalid then return

      bgInterp = m.top.findNode("bgInterp")
      bgInterp.keyValue = [ m.top.findNode("bg").color, target ]
      bgInterp.key = [ 0, 1 ]
      m.top.findNode("toBg").control = "start"

      alphaInterp = m.top.findNode("alphaInterp")
      newAlpha = 1.0
      if m.top.resolved and m.top.state = "idle" then newAlpha = 0.35
      alphaInterp.keyValue = [ m.top.findNode("bg").opacity, newAlpha ]
      alphaInterp.key = [ 0, 1 ]
      m.top.findNode("toAlpha").control = "start"

      label = m.top.findNode("label")
      if m.top.state = "correct" then
        label.text = "Correct!"
      else if m.top.state = "wrong" then
        label.text = "Incorrect!"
      else if m.top.side = "up" then
        label.text = "Higher"
      else
        label.text = "Lower"
      end if
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Card Sharks / Match Game — Higher/Lower picker with feedback states

Component: HigherLowerButtons — a black-glass card containing two stacked option buttons. Each button has a white key-cap icon (↑ / ↓) + a large uppercase label ("Higher" / "Lower" by default; Match Game match-up rounds override the labels per question).

States (per button):
  · idle    — TV/Base/Neutral with a TV/Border/White 20 edge, full opacity.
  · locked  — player picked this option; the component's Selected: a WHITE fill, black text. NOT a blue gradient.
  · correct — reveal — this option was right (or the player's right pick); TV/Status/Success; label swaps to "Correct!".
  · wrong   — reveal — this was the player's wrong pick; TV/Status/Failure; label swaps to "Incorrect!".

Behavior:
  · Transitions between states crossfade background + border colour over 200 ms (ease).
  · Once any button resolves to correct/wrong/locked, the OTHER button (still idle) fades to opacity 0.35 — keeps the resolved pick dominant.
  · Idle button never animates on its own — no pulse, no glow, no breathing.

Acceptance criteria:
  · Label text changes are instant; only the colour + opacity crossfade.
  · A button cannot be focused/highlighted independently — D-pad navigation just moves the focus visual outside the button.
  · The same component is reused in Match Game match-up rounds with different labels — visuals and timings must match exactly.`}},_n=`
.preview-hl-note {
  display: flex; flex-direction: column; gap: 8px;
  padding: 32px 36px;
  background: rgba(0, 0, 0, 0.8);
  border: 1.5px solid rgba(255, 255, 255, 0.18);
  border-radius: 14px;
  box-sizing: border-box;
  font-family: 'Rubik', 'Helvetica Neue', Arial, sans-serif;
  font-size: 28px;
  font-weight: 500;
  line-height: 1.4;
  color: #fff;
  max-width: 740px;
  opacity: 0;
}
.preview-hl-note.is-shown {
  animation: cs-stage-in 420ms cubic-bezier(0.18, 0.89, 0.32, 1.15) forwards;
}
.preview-hl-note__line {
  display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
}
.preview-hl-note__key {
  flex-shrink: 0;
  width: 52px; height: 52px;
  background: #fff;
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  box-shadow: inset 0 -5px 0 0 rgba(0,0,0,0.25);
}
.preview-hl-note__key--down { transform: rotate(180deg); }
.preview-hl-note__arrow {
  width: 0; height: 0;
  border-left: 12px solid transparent;
  border-right: 12px solid transparent;
  border-bottom: 16px solid #1a1d24;
}

@keyframes cs-stage-in {
  0%   { opacity: 0; transform: translate(-30px, -16px) scale(0.96); }
  100% { opacity: 1; transform: translate(0, 0) scale(1); }
}
`;let Ne=null;function xs(e,t,a,o,r){e.innerHTML=`
    <div style="
      background:rgba(0,0,0,0.85);border:1px solid rgba(255,255,255,0.15);
      border-radius:6px;padding:8px 10px;
      font-family:'Rubik', 'Helvetica Neue', Arial, sans-serif;color:#fff;font-size:11px;line-height:1.4;
      transform:translate(${t}px, ${a}px) scale(${o});
      opacity:${r};
      max-width:140px;
    ">Use ▲ / ▼ to make your selections.</div>
  `}const $n={id:"cs-info-note",title:"Info Note",game:"Card Sharks",description:"Persistent D-pad helper that lives in the bottom-left of the player screen. Black-glass card with two-line text and inline white key-cap glyphs for ↑ / ↓ that mirror the Higher/Lower buttons. Slides up-and-right into place on mount and then stays static.",defaults:{duration:420,easingId:"back-out"},frames:[{label:"Start",sublabel:"0% · translate −30,−16 · scale .96",render:e=>{e.innerHTML='<div class="frame-ghost">hidden · off-position</div>'}},{label:"Mid",sublabel:"50% · translate −15,−8 · scale .98",render:e=>xs(e,-15,-8,.98,.5)},{label:"Settled",sublabel:"100% · translate 0,0 · scale 1",render:e=>xs(e,0,0,1,1)}],render(e){return F("css-cs-info-note",_n),e.innerHTML=`
      <div class="preview-hl-note">
        <div class="preview-hl-note__line">
          <span>Use the</span>
          <span class="preview-hl-note__key"><span class="preview-hl-note__arrow"></span></span>
          <span>(Up) and</span>
          <span class="preview-hl-note__key preview-hl-note__key--down"><span class="preview-hl-note__arrow"></span></span>
          <span>(Down) buttons on</span>
        </div>
        <div class="preview-hl-note__line">
          <span>your TV remote to make your selections.</span>
        </div>
      </div>
    `,Ne=e.querySelector(".preview-hl-note"),()=>{e.innerHTML="",Ne=null}},play({duration:e,easing:t}){Ne&&(Ne.classList.remove("is-shown"),Ne.style.animation="none",Ne.style.opacity="0",Ne.offsetWidth,Ne.style.animation=`cs-stage-in ${e}ms ${G(t.bezier)} forwards`)},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2);return{web:`/* HigherLowerNote.css + CardSharksOverlay.css */
.hl-note {
  display: flex; flex-direction: column; gap: 8px;
  padding: 40px;
  background: rgba(0, 0, 0, 0.8);
  border: var(--ui-border);
  border-radius: var(--ui-radius);
  font-family: var(--font-body);
  font-size: 36px;
  font-weight: 500;
  line-height: 38px;
  color: #ffffff;
}

.hl-note__line {
  display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
}

/* Inline key cap — same look as the main Higher/Lower buttons. */
.hl-note__key {
  width: 64px; height: 64px;
  background: #ffffff;
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  box-shadow: inset 0 -6px 0 0 rgba(0, 0, 0, 0.25);
}
.hl-note__key--down { transform: rotate(180deg); }

/* Slide-in entry (mount only, no exit animation). */
@keyframes cs-stage-in {
  0%   { opacity: 0; transform: translate(-30px, -16px) scale(0.96); }
  100% { opacity: 1; transform: translate(0, 0) scale(1); }
}

.hl-note {
  animation: cs-stage-in ${e}ms ${G(t.bezier)} backwards;
}`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.*
import androidx.compose.animation.core.*

@Composable
fun HigherLowerNote(visible: Boolean) {
    val easing = CubicBezierEasing(${a.toFixed(2)}f, ${o.toFixed(2)}f, ${r.toFixed(2)}f, ${s.toFixed(2)}f)
    AnimatedVisibility(
        visible = visible,
        enter = (
            slideIn(initialOffset = { IntOffset(-30, -16) }, animationSpec = tween(${e}, easing = easing))
            + scaleIn(initialScale = 0.96f, animationSpec = tween(${e}, easing = easing))
            + fadeIn(animationSpec = tween(${e}, easing = easing))
        )
    ) {
        Column(
            modifier = Modifier
                .background(Color(0xCC000000), RoundedCornerShape(16.dp))
                .padding(40.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            FlowRow(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                Text("Use the")
                KeyCap(direction = Direction.Up)
                Text("(Up) and")
                KeyCap(direction = Direction.Down)
                Text("(Down) buttons on")
            }
            Text("your TV remote to make your selections.")
        }
    }
}`,ios:`// SwiftUI — tvOS
import SwiftUI

struct HigherLowerNote: View {
    var visible: Bool
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 16) {
                Text("Use the")
                KeyCap(direction: .up)
                Text("(Up) and")
                KeyCap(direction: .down)
                Text("(Down) buttons on")
            }
            Text("your TV remote to make your selections.")
        }
        .font(.system(size: 36, weight: .medium))
        .foregroundColor(.white)
        .padding(40)
        .background(Color.black.opacity(0.8))
        .cornerRadius(16)
        .offset(x: visible ? 0 : -30, y: visible ? 0 : -16)
        .scaleEffect(visible ? 1.0 : 0.96)
        .opacity(visible ? 1.0 : 0.0)
        .animation(
            .timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i}),
            value: visible
        )
    }
}`,roku:`<!-- Roku SceneGraph — components/HigherLowerNote.xml -->
<component name="HigherLowerNote" extends="Group">
  <interface>
    <field id="visible" type="boolean" alwaysNotify="true" onChange="onVisibleChange" />
  </interface>

  <children>
    <Group id="note">
      <Rectangle id="bg" color="0x000000CC" />
      <!-- text labels + key caps composed inside -->
    </Group>
    <Animation id="slideIn" duration="${i}" easeFunction="outBack" repeat="false">
      <Vector2DFieldInterpolator
        fieldToInterp="note.translation"
        keyValue="[ [-30,-16], [0,0] ]"
        key="[ 0, 1 ]" />
      <Vector2DFieldInterpolator
        fieldToInterp="note.scale"
        keyValue="[ [0.96,0.96], [1,1] ]"
        key="[ 0, 1 ]" />
      <FloatFieldInterpolator
        fieldToInterp="note.opacity"
        keyValue="[ 0, 1 ]"
        key="[ 0, 1 ]" />
    </Animation>
  </children>

  <script type="text/brightscript">
    sub onVisibleChange()
      if m.top.visible then m.top.findNode("slideIn").control = "start"
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Card Sharks — D-pad helper note (HigherLowerNote) entry animation

Component: a small instructional card pinned to the bottom-left of the player screen telling the player which remote buttons map to Higher / Lower.

Content:
  "Use the [▲ key] (Up) and [▼ key] (Down) buttons on your TV remote to make your selections."

  The two inline glyphs are the SAME 64×64 white key caps used by the Higher/Lower buttons — the visual link between note and live UI is intentional.

Visual behavior on mount:
  · Slides into position from −30 px left and −16 px above its resting spot.
  · Scales from 0.96 → 1.0 simultaneously, and fades in.
  · The motion uses a back-ease overshoot so the note "lands".
  · After landing, the note is static — no looping motion, no exit animation.

Timings:
  · 420 ms, easing cubic-bezier(0.18, 0.89, 0.32, 1.15).

Acceptance criteria:
  · Animation only plays on mount; toggling content inside the note must not re-trigger it.
  · The note persists across both the answering and result phases of Card Sharks.
  · When dismissed, just remove from the tree — do not play an exit animation.`}},Tn=`
.preview-cs-card-stage {
  width: 334px; height: 398px;
  background: rgba(0,0,0,0.8);
  border: 1.5px solid rgba(255,255,255,0.12);
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  perspective: 1200px;
  overflow: visible;
}
.preview-cs-card {
  width: 220px; height: 320px;
  border-radius: 14px;
  background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%);
  border: 4px solid #fff;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  font-family: Georgia, serif;
  box-shadow: 0 24px 60px rgba(0,0,0,0.55);
  transform-origin: center center;
}
.preview-cs-card.is-flying {
  animation: cs-card-fly-in cubic-bezier(0.18, 0.89, 0.32, 1.18) both;
}
.preview-cs-card__rank { font-size: 96px; font-weight: 700; color: #b91c1c; line-height: 1; }
.preview-cs-card__suit { font-size: 72px; color: #b91c1c; line-height: 1; margin-top: 4px; }

@keyframes cs-card-fly-in {
  0%   { transform: translate(-380px, -160px) rotate(-26deg) scale(0.42); opacity: 0; }
  55%  {                                                                  opacity: 1; }
  78%  { transform: translate(0, 8px)         rotate(3deg)   scale(1.04); }
  100% { transform: translate(0, 0)           rotate(0deg)   scale(1);    opacity: 1; }
}
`,xa=["♥ 7","♦ Q","♠ 3","♣ A","♥ J"];let _e=null,ka=0;function uo(e,t,a,o,r,s){e.innerHTML=`
    <div style="
      width:50px;height:72px;border-radius:6px;border:2px solid #fff;
      background:linear-gradient(135deg,#f5f5f5 0%,#e0e0e0 100%);
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      font-family:Georgia,serif;color:#b91c1c;font-weight:700;
      transform:translate(${t}px, ${a}px) rotate(${o}deg) scale(${r});
      opacity:${s};
      box-shadow:0 8px 18px rgba(0,0,0,0.45);
    ">
      <div style="font-size:24px;line-height:1;">Q</div>
      <div style="font-size:18px;line-height:1;margin-top:2px;">♦</div>
    </div>
  `}const Sn={id:"cs-card",title:"Card component",game:"Card Sharks",description:"When a new question shows up, the next playing card flies in from off-screen top-left, rotating into place with a slight overshoot. The card lands flat and stays put until the next question.",defaults:{duration:620,easingId:"back-out"},frames:[{label:"Start",sublabel:"0% · translate −60,−30 · rot −26° · scale .42",render:e=>{e.innerHTML='<div class="frame-ghost">hidden · off-screen</div>'}},{label:"Mid",sublabel:"55% · in motion · opacity reaches 1",render:e=>uo(e,-25,-10,-12,.7,1)},{label:"Overshoot",sublabel:"78% · translate 0,+8 · rot +3° · scale 1.04",render:e=>uo(e,0,8,3,1.04,1)},{label:"Settled",sublabel:"100% · translate 0,0 · rot 0 · scale 1",render:e=>uo(e,0,0,0,1,1)}],render(e){return F("css-cs-card",Tn),ka=0,e.innerHTML=`
      <div class="preview-cs-card-stage">
        <div class="preview-cs-card">
          <div class="preview-cs-card__rank">${xa[0][2]}</div>
          <div class="preview-cs-card__suit">${xa[0][0]}</div>
        </div>
      </div>
    `,_e=e.querySelector(".preview-cs-card"),()=>{e.innerHTML="",_e=null}},play({duration:e}){if(!_e)return;ka=(ka+1)%xa.length;const t=xa[ka],a=_e.querySelector(".preview-cs-card__rank"),o=_e.querySelector(".preview-cs-card__suit");a&&(a.textContent=t[2]),o&&(o.textContent=t[0]),_e.classList.remove("is-flying"),_e.style.animation="none",_e.offsetWidth,_e.classList.add("is-flying"),_e.style.animation=`cs-card-fly-in ${e}ms cubic-bezier(0.18, 0.89, 0.32, 1.18) both`},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2);return{web:`/* CardSharksOverlay.css */
@keyframes cs-card-fly-in {
  0%   { transform: translate(-380px, -160px) rotate(-26deg) scale(0.42); opacity: 0; }
  55%  {                                                                   opacity: 1; }
  78%  { transform: translate(0, 8px)          rotate(3deg)   scale(1.04); }
  100% { transform: translate(0, 0)            rotate(0deg)   scale(1);    opacity: 1; }
}

.cs-stage__card-box {
  /* key={questionNumber} on the parent forces remount → fly-in replays
     on each new question. */
  animation: cs-card-fly-in ${e}ms cubic-bezier(0.18, 0.89, 0.32, 1.18) both;
}`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.core.*
import androidx.compose.ui.graphics.graphicsLayer

@Composable
fun CardFlyIn(questionNumber: Int) {
    val tx = remember { Animatable(-380f) }
    val ty = remember { Animatable(-160f) }
    val rot = remember { Animatable(-26f) }
    val scale = remember { Animatable(0.42f) }
    val alpha = remember { Animatable(0f) }

    LaunchedEffect(questionNumber) {
        // Reset
        tx.snapTo(-380f); ty.snapTo(-160f)
        rot.snapTo(-26f); scale.snapTo(0.42f); alpha.snapTo(0f)

        // Multi-stage flight matching the CSS 4-step keyframe.
        launch { alpha.animateTo(1f, tween((${e} * 0.55).toInt(), easing = LinearOutSlowInEasing)) }
        launch {
            tx.animateTo(0f,    tween((${e} * 0.78).toInt(), easing = LinearOutSlowInEasing))
            // overshoot to y=8, rot=3, scale=1.04, then settle
            launch { ty.animateTo(8f,  tween((${e} * 0.78).toInt())) }
            launch { rot.animateTo(3f, tween((${e} * 0.78).toInt())) }
            launch { scale.animateTo(1.04f, tween((${e} * 0.78).toInt())) }
        }
        delay((${e} * 0.78).toLong())
        launch { ty.animateTo(0f,  tween((${e} * 0.22).toInt())) }
        launch { rot.animateTo(0f, tween((${e} * 0.22).toInt())) }
        launch { scale.animateTo(1f, tween((${e} * 0.22).toInt())) }
    }

    Box(
        Modifier.graphicsLayer {
            translationX = tx.value; translationY = ty.value
            rotationZ = rot.value
            scaleX = scale.value; scaleY = scale.value
            this.alpha = alpha.value
        }
    ) { /* card face */ }
}`,ios:`// SwiftUI — tvOS
import SwiftUI

struct CardFlyIn: View {
    let questionNumber: Int
    @State private var stage = 0  // 0 = start, 1 = overshoot, 2 = settled

    var body: some View {
        Card()
            .offset(x: offsetX, y: offsetY)
            .rotationEffect(.degrees(rotation))
            .scaleEffect(scale)
            .opacity(opacity)
            .onChange(of: questionNumber) { _ in restart() }
            .onAppear { restart() }
    }

    var offsetX: CGFloat { switch stage { case 0: -380; default: 0 } }
    var offsetY: CGFloat { switch stage { case 0: -160; case 1: 8;   default: 0 } }
    var rotation: Double { switch stage { case 0: -26;  case 1: 3;   default: 0 } }
    var scale: CGFloat { switch stage { case 0: 0.42;   case 1: 1.04; default: 1 } }
    var opacity: Double { stage == 0 ? 0 : 1 }

    func restart() {
        stage = 0
        withAnimation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i} * 0.78)) {
            stage = 1
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + ${i} * 0.78) {
            withAnimation(.easeOut(duration: ${i} * 0.22)) { stage = 2 }
        }
    }
}`,roku:`<!-- Roku SceneGraph — components/CardFlyIn.xml -->
<component name="CardFlyIn" extends="Group">
  <interface>
    <field id="questionNumber" type="integer" alwaysNotify="true" onChange="onQuestionChange" />
  </interface>

  <children>
    <Group id="card">
      <!-- card face -->
    </Group>
    <Animation id="fly" duration="${i}" easeFunction="outBack" repeat="false">
      <Vector2DFieldInterpolator
        fieldToInterp="card.translation"
        keyValue="[ [-380,-160], [0,8], [0,0] ]"
        key="[ 0, 0.78, 1.0 ]" />
      <FloatFieldInterpolator
        fieldToInterp="card.rotation"
        keyValue="[ -0.4538, 0.0524, 0 ]"
        key="[ 0, 0.78, 1.0 ]" />
      <Vector2DFieldInterpolator
        fieldToInterp="card.scale"
        keyValue="[ [0.42,0.42], [1.04,1.04], [1,1] ]"
        key="[ 0, 0.78, 1.0 ]" />
      <FloatFieldInterpolator
        fieldToInterp="card.opacity"
        keyValue="[ 0, 1, 1 ]"
        key="[ 0, 0.55, 1.0 ]" />
    </Animation>
  </children>

  <script type="text/brightscript">
    sub onQuestionChange()
      m.top.findNode("fly").control = "start"
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Card Sharks — Card component fly-in animation

Trigger: a new question is shown to the player (questionNumber prop changes).

Visual behavior:
  · The playing card enters from off-screen top-left (translate −380, −160).
  · It rotates −26° → +3° → 0° and scales 0.42 → 1.04 → 1.0 while moving into place.
  · It fades in from opacity 0 → 1 during the first 55 % of the animation.
  · At 78 % it overshoots its resting position (rotation +3°, scale 1.04, y +8) and then settles to the final pose.

Timings:
  · 620 ms total, easing cubic-bezier(0.18, 0.89, 0.32, 1.18).
  · Fade-in completes at 55 %; pose settles at 100 %.

Acceptance criteria:
  · Re-fires cleanly when questionNumber changes — no stale frames from the previous card.
  · The card box itself never animates separately; this is purely the card-face element flying into it.
  · No idle motion after the animation completes.`}};function Cn(e){const[t,a,o,r]=e.bezier;return`val easing = CubicBezierEasing(${t.toFixed(2)}f, ${a.toFixed(2)}f, ${o.toFixed(2)}f, ${r.toFixed(2)}f)`}function es(e){switch(e.id){case"linear":return{name:"linear",note:""};case"ease":return{name:"inOutQuad",note:"Closest match to CSS ease."};case"ease-out":return{name:"outQuad",note:"Closest match to CSS ease-out."};case"ease-in":return{name:"inQuad",note:"Closest match to CSS ease-in."};case"ease-in-out":return{name:"inOutQuad",note:""};case"back-out":return{name:"outBack",note:"Built-in overshoot curve."};case"material":return{name:"inOutQuad",note:"Material standard ≈ inOutQuad."};case"glide":return{name:"outCubic",note:"Glide (0.3, 0.9, 0.3, 1) ≈ outCubic."};default:return{name:"inOutQuad",note:"Custom cubic-bezier — use FloatFieldInterpolator with hand-tuned key points if precision matters."}}}const B={ink:"#0c1240",gold:"#CAA512",goldHi:"#ffc928",lav:"#7b7fd6",win:"#8CFF4F",miss:"#FF0000",chipBg:"linear-gradient(0deg,#EDF3FE 0%,#ACCAEB 100%)",font:"'Rubik', 'Helvetica Neue', Arial, sans-serif"},ga=`
.preview-si-board {
  position: relative;
  background: radial-gradient(120% 140% at 50% 0%, #1b2a7a 0%, #0a1033 60%, #060b24 100%);
  border: 1.5px solid rgba(255,255,255,0.12);
  border-radius: 12px;
  overflow: hidden;
  font-family: ${B.font};
}
/* Stacked - option, 14283:40589: radius 32 on a 1920 board, which is 1.67% of
   the width -- not a pill, which is what 999px made it. The preview boards are
   drawn at a fixed pixel width, so this is that fraction of it. */
.preview-si-chip {
  position: absolute;
  box-sizing: border-box;
  display: flex; align-items: center; justify-content: center;
  border-radius: 20px;
  background: ${B.chipBg};
  /* Strokes are OUTSIDE in Stacked - option: white 4 at rest, yellow 8 on focus
     (here at the preview's scale, 2 and 4). Outer shadows, not borders, which
     would draw them inside the chip. */
  box-shadow: 0 0 0 2px #fff, 0 3px 6px rgba(0,0,0,0.4);
  color: ${B.ink};
  font-weight: 600; font-size: 13px; letter-spacing: .02em; text-transform: uppercase;
  white-space: nowrap;
}
.preview-si-chip.is-focus {
  box-shadow: 0 0 0 4px ${B.gold}, 0 0 10px 4px rgba(255,246,0,0.6), 0 3px 6px rgba(0,0,0,0.4);
  z-index: 4;
}
.preview-si-ghost {
  position: absolute;
  box-sizing: border-box;
  border-radius: 20px;
  border: 2px dashed rgba(163,168,204,0.6);
}
`;function Ze(e,t){const a=t.focus?`0 0 0 3px ${B.gold},0 0 8px 3px rgba(255,246,0,0.55),`:"0 0 0 1.5px #fff,";e.innerHTML=`
    <div style="
      width:130px;height:30px;box-sizing:border-box;
      display:flex;align-items:center;justify-content:center;
      border-radius:20px;background:${B.chipBg};
      box-shadow:${a}0 2px 4px rgba(0,0,0,0.4);
      color:${B.ink};font-family:${B.font};font-weight:600;
      font-size:${t.fontSize??10}px;letter-spacing:.02em;text-transform:uppercase;
      transform:scale(${t.scale??1});
      ${t.extra??""}
    ">${t.text}</div>
  `}const An=`
.preview-si-place { width: 520px; height: 260px; }
.preview-si-place__slot {
  position: absolute; left: 300px; width: 196px; height: 44px;
  border-radius: 21px;
  background: rgba(10,16,60,0.55);
  border: 1.5px solid rgba(123,127,214,0.45);
  box-sizing: border-box;
}
.preview-si-place .preview-si-ghost { left: 24px; top: 104px; width: 160px; height: 40px; opacity: 0; transition: opacity 200ms; }
.preview-si-place .preview-si-chip.is-in-slot { font-size: 14px; }
`,fi=[20,78,136,194],ks={left:24,top:104,width:160,height:40},Fn={left:300,top:fi[0],width:196,height:44};let ae=null,Yt=null,Ro=[];function _s(){Ro.forEach(clearTimeout),Ro=[]}function mo(e,t){Object.assign(e.style,{left:`${t.left}px`,top:`${t.top}px`,width:`${t.width}px`,height:`${t.height}px`})}const En={id:"si-chip-place",title:"Answer → Slot",game:"Stack It",description:"Pressing OK on an answer chip glides it from the answer tray into the first free slot of the stack. The chip morphs to the slot size on the way, keeps the gold ring while the player chooses a slot, and a dashed ghost marks the spot it left. When five answers are placed, the sixth fills the last slot automatically after 450 ms.",defaults:{duration:450,easingId:"glide"},frames:[{label:"Picked",sublabel:"0% · in tray · gold ring",render:e=>Ze(e,{text:"Guitar",focus:!0})},{label:"Gliding",sublabel:"~40% · ~85% of the way (glide)",render:e=>Ze(e,{text:"Guitar",focus:!0,extra:"width:150px;transform:translateX(10px)"})},{label:"In slot",sublabel:"100% · slot size · font 13 → 14px",render:e=>Ze(e,{text:"Guitar",focus:!0,fontSize:11,extra:"width:160px"})},{label:"Locked",sublabel:"OK · ring → white · 200 ms",render:e=>Ze(e,{text:"Guitar",fontSize:11,extra:"width:160px"})}],render(e){return F("css-si-base",ga),F("css-si-chip-place",An),e.innerHTML=`
      <div class="preview-si-board preview-si-place">
        ${fi.map(t=>`<div class="preview-si-place__slot" style="top:${t}px"></div>`).join("")}
        <div class="preview-si-ghost"></div>
        <div class="preview-si-chip is-focus">Guitar</div>
      </div>
    `,ae=e.querySelector(".preview-si-chip"),Yt=e.querySelector(".preview-si-ghost"),ae&&mo(ae,ks),()=>{_s(),e.innerHTML="",ae=null,Yt=null}},play({duration:e,easing:t}){if(!ae||!Yt)return;_s();const a=G(t.bezier);ae.style.transition="none",ae.classList.add("is-focus"),ae.classList.remove("is-in-slot"),Yt.style.opacity="0",mo(ae,ks),ae.offsetWidth,ae.style.transition=`left ${e}ms ${a}, top ${e}ms ${a}, width ${e}ms ease, height ${e}ms ease, font-size 200ms, border-color 200ms, box-shadow 200ms`,mo(ae,Fn),ae.classList.add("is-in-slot"),Yt.style.opacity="1",Ro.push(window.setTimeout(()=>ae==null?void 0:ae.classList.remove("is-focus"),e+500))},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2),d=G(t.bezier),n=es(t);return{web:`/* StackItOverlay.css
   Chips are absolutely positioned; JS writes left/top/width/height in % of
   the 16:9 stage (tray cell or slot rect). The transition does the glide. */
.si-chip {
  position: absolute;
  border-radius: 1.667cqw;
  background: linear-gradient(0deg, #EDF3FE 0%, #ACCAEB 100%);
  /* Both strokes are OUTSIDE in Stacked - option: white 4 at rest, yellow 8 on
     focus. Outer shadows -- a border would draw them inside the chip. */
  box-shadow: 0 0 0 .21cqw #fff, 0 .25cqw .5cqw #0006;
  font-size: 1.2cqw;
  transition:
    left   ${e}ms ${d},
    top    ${e}ms ${d},
    width  ${e}ms ease,
    height ${e}ms ease,
    transform .2s, box-shadow .2s, font-size .2s;
}
.si-chip--in-slot { font-size: 1.3cqw; }
.si-chip--moving  { box-shadow: 0 0 0 .42cqw ${B.gold}, 0 0 .94cqw .42cqw #fff60099, 0 .25cqw .5cqw #0006; z-index: 4; }

/* Dashed outline left behind in the tray */
.si-ghost { border: .21cqw dashed #a3a8cc99; border-radius: 1.667cqw; transition: opacity .2s; }

@media (prefers-reduced-motion: reduce) { .si-chip { transition: none; } }`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.core.*
import androidx.compose.ui.unit.*

@Composable
fun StackChip(text: String, target: DpRect, moving: Boolean) {
    val glide = CubicBezierEasing(${a}f, ${o}f, ${r}f, ${s}f)
    val pos by animateDpOffsetAsState(
        targetValue = DpOffset(target.left, target.top),
        animationSpec = tween(${e}, easing = glide), label = "chipPos"
    )
    val size by animateDpSizeAsState(
        targetValue = DpSize(target.width, target.height),
        animationSpec = tween(${e}, easing = FastOutSlowInEasing), label = "chipSize"
    )
    val ring by animateColorAsState(
        if (moving) Color(0xFFD9A80B) else Color.White, tween(200), label = "ring"
    )
    Box(
        Modifier
            .offset { IntOffset(pos.x.roundToPx(), pos.y.roundToPx()) }
            .size(size)
            .border(if (moving) 3.dp else 2.dp, ring, CircleShape)
            .background(chipGradient, CircleShape),
        contentAlignment = Alignment.Center
    ) { Text(text.uppercase(), color = Color(0xFF0C1240), fontWeight = FontWeight.SemiBold) }
}`,ios:`// SwiftUI — tvOS
import SwiftUI

struct StackChip: View {
    let text: String
    let frame: CGRect      // tray cell or slot rect, in stage coordinates
    let moving: Bool

    var body: some View {
        Text(text.uppercased())
            .font(.custom("Rubik-SemiBold", size: 20))
            .foregroundColor(Color(red: 0.05, green: 0.07, blue: 0.25))
            .frame(width: frame.width, height: frame.height)
            .background(Capsule().fill(chipGradient))
            .overlay(Capsule().stroke(moving ? Color(red: 0.85, green: 0.66, blue: 0.04) : .white,
                                      lineWidth: moving ? 4 : 3))
            .position(x: frame.midX, y: frame.midY)
            .animation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i}), value: frame)
            .animation(.easeInOut(duration: 0.2), value: moving)
    }
}`,roku:`<!-- Roku SceneGraph — components/StackChip.xml -->
<component name="StackChip" extends="Group">
  <interface>
    <field id="target" type="vector2d" onChange="onTargetChange" />
  </interface>

  <children>
    <Poster id="bg" uri="pkg:/images/chip_9patch.png" />
    <Label  id="label" horizAlign="center" vertAlign="center" />
    <Animation id="glide" duration="${i}" easeFunction="${n.name}" repeat="false">
      <Vector2DFieldInterpolator id="move" fieldToInterp="m.top.translation" key="[ 0, 1 ]" />
    </Animation>
  </children>

  <script type="text/brightscript">
    ' ${n.note||"Easing matches the catalog preset."}
    ' Width/height morph: resize bg + label in the same frame or swap to the slot-sized 9-patch at 50%.
    sub onTargetChange()
      move = m.top.findNode("move")
      move.keyValue = [ m.top.translation, m.top.target ]
      m.top.findNode("glide").control = "start"
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Stack It — Answer chip glides into the stack

Trigger: player highlights an answer in the tray and presses OK (or the 6th answer auto-fills after the 5th is locked).

Visual behavior:
  · The chip glides from its tray cell to the first free slot from the top, resizing to the slot width/height on the way.
  · While the player picks a slot (▲ ▼), the chip keeps a gold ring (#D9A80B + soft glow); each ▲ ▼ glides it to the next free slot with the same motion.
  · A dashed outline stays in the tray where the chip used to be.
  · OK locks the chip: the gold ring fades back to white (200 ms). Back sends the chip to the tray with the same glide.
  · After the 5th chip is locked, the last remaining chip auto-glides into the last free slot after a 450 ms pause.

Timings:
  · Position: 450 ms, cubic-bezier(0.3, 0.9, 0.3, 1) ("glide").
  · Size: 450 ms, ease. Ring / glow / font-size: 200 ms.

Acceptance criteria:
  · Position and size animate together — no jump at the start or end.
  · Rapid ▲ ▼ presses retarget the glide from the chip's current spot (no snapping).
  · Reduced-motion setting: chips jump instantly.`}},Ln=`
.preview-si-focus { width: 520px; height: 296px; }
.preview-si-focus .preview-si-chip { left: 150px; width: 220px; height: 42px; }
.preview-si-focus .preview-si-chip.is-big { transform: scale(1.09); font-size: 17px; z-index: 5; }
.preview-si-arrows {
  position: absolute; left: 384px; width: 20px; height: 38px;
  display: flex; flex-direction: column; justify-content: space-between; align-items: center;
}
.preview-si-arrows[hidden] { display: none; }
.preview-si-arrows i { width: 0; height: 0; border-left: 10px solid transparent; border-right: 10px solid transparent; }
.preview-si-arrows i.up { border-bottom: 11px solid ${B.goldHi}; }
.preview-si-arrows i.dn { border-top: 11px solid ${B.goldHi}; }
.preview-si-arrows i.up.off { border-bottom-color: ${B.lav}; }
.preview-si-arrows i.dn.off { border-top-color: ${B.lav}; }
.preview-si-hint {
  position: absolute; left: 50%; top: 236px; height: 44px; transform: translateX(-50%);
  display: flex; align-items: center; gap: 8px; padding: 0 16px;
  border-radius: 10px; background: rgba(7,7,26,0.9);
  color: #fff; font-weight: 500; font-size: 15px; white-space: nowrap;
}
.preview-si-key {
  display: inline-flex; align-items: center; justify-content: center;
  width: 26px; height: 26px; border-radius: 4px; background: #fff; color: #000;
  box-shadow: inset 0 -3px 0 #c9c9d4; font-weight: 600; font-size: 12px;
}
`,Kt=[18,70,122,174],$s=["Guitar","Piano/Keyboard","Violin/Fiddle","Trumpet"],fo=450,In=300,Rn="cubic-bezier(0.3, 0.9, 0.3, 1)";let he=[],ne=null,Na=null,Mo=[];function Ts(){Mo.forEach(clearTimeout),Mo=[]}function _a(e,t){Na&&(Na.innerHTML=`<span>${e}</span><span class="preview-si-key">▲</span><span class="preview-si-key">▼</span><span>${t}</span><span class="preview-si-key">Ok</span>`)}const Mn={id:"si-focus",title:"Focus & Pick Up",game:"Stack It",description:'Remote focus on a chip. In the tray, focus is a gold ring with a soft glow. Once the stack is full, the focused block also grows to 109 % so it reads as "selectable". Pressing OK picks the block up: it shrinks back to 100 %, keeps the ring, and ▲ ▼ arrows appear next to it and travel with it. OK again drops the block: the arrows disappear and it grows back to the focused size.',defaults:{duration:200,easingId:"ease"},frames:[{label:"Idle",sublabel:"white 2px border",render:e=>Ze(e,{text:"Harp"})},{label:"Focus",sublabel:"tray · gold ring + glow",render:e=>Ze(e,{text:"Harp",focus:!0})},{label:"Focus (stack)",sublabel:"scale 1.09 · font 13 → 17px",render:e=>Ze(e,{text:"Harp",focus:!0,scale:1.09,fontSize:12})},{label:"Picked up",sublabel:"scale 1 · ring stays · ▲▼ shown",render:e=>Ze(e,{text:"Harp ▴▾",focus:!0})}],render(e){return F("css-si-base",ga),F("css-si-focus",Ln),e.innerHTML=`
      <div class="preview-si-board preview-si-focus">
        ${$s.map((t,a)=>`<div class="preview-si-chip" style="top:${Kt[a]}px">${t}</div>`).join("")}
        <div class="preview-si-arrows" hidden><i class="up"></i><i class="dn"></i></div>
        <div class="preview-si-hint"></div>
      </div>
    `,he=Array.from(e.querySelectorAll(".preview-si-chip")),ne=e.querySelector(".preview-si-arrows"),Na=e.querySelector(".preview-si-hint"),he[0].classList.add("is-focus","is-big"),_a("Choose a block","OK pick it up"),()=>{Ts(),e.innerHTML="",he=[],ne=null,Na=null}},play({duration:e,easing:t}){if(!he.length||!ne)return;Ts();const a=G(t.bezier),o=$s.map((l,c)=>c);let r=1;const s=()=>{o.forEach((l,c)=>{he[l].style.top=`${Kt[c]}px`}),ne&&(ne.style.top=`${Kt[r]+2}px`,ne.children[0].classList.toggle("off",r<=0),ne.children[1].classList.toggle("off",r>=Kt.length-1))};he.forEach(l=>{l.style.transition="none",l.classList.remove("is-focus","is-big")}),ne.style.transition="none",he[0].classList.add("is-focus","is-big"),ne.hidden=!0,s(),_a("Choose a block","OK pick it up"),he[0].offsetWidth,he.forEach(l=>{l.style.transition=[...["transform","border-color","box-shadow","font-size"].map(c=>`${c} ${e}ms ${a}`),`top ${fo}ms ${Rn}`].join(", ")}),ne.style.transition=`top ${In}ms ease`;let i=150;const d=(l,c)=>{i+=l,Mo.push(window.setTimeout(c,i))};d(0,()=>{he[0].classList.remove("is-focus","is-big"),he[1].classList.add("is-focus","is-big")}),d(e+700,()=>{he[o[r]].classList.remove("is-big"),s(),ne&&(ne.hidden=!1),_a("Move","OK drop")});const n=()=>{r>=Kt.length-1||([o[r],o[r+1]]=[o[r+1],o[r]],r+=1,s())};d(900,n),d(fo+350,n),d(fo+600,()=>{ne&&(ne.hidden=!0),he[o[r]].classList.add("is-big"),_a("Choose a block","OK pick it up")})},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2),d=G(t.bezier);return{web:`/* StackItOverlay.css */
.si-chip {
  /* Strokes are OUTSIDE in Stacked - option: white 4, yellow 8 on focus. */
  box-shadow: 0 0 0 .21cqw #fff, 0 .25cqw .5cqw #0006;
  transition: transform ${e}ms ${d}, box-shadow ${e}ms ${d}, font-size ${e}ms ${d};
}

/* Remote focus (tray) and picked-up block (stack) share the gold ring */
.si-chip--focus,
.si-chip--moving {
  box-shadow: 0 0 0 .42cqw ${B.gold}, 0 0 .94cqw .42cqw #fff60099, 0 .25cqw .5cqw #0006;
  z-index: 4;
}

/* Focus while the stack is full ("Choose a block") */
.si-chip--big { transform: scale(1.09); font-size: 1.55cqw; z-index: 5; }

/* ▲ ▼ next to the picked-up block; lavender when that direction is blocked */
.si-arrows      { transition: top .3s; }
.si-arrows .up  { border-bottom: 1.1cqw solid ${B.goldHi}; }
.si-arrows .dn  { border-top:    1.1cqw solid ${B.goldHi}; }
.si-arrows .up.off { border-bottom-color: ${B.lav}; }
.si-arrows .dn.off { border-top-color:    ${B.lav}; }`,android:`// Jetpack Compose — Android TV
@Composable
fun StackBlock(text: String, focused: Boolean, stackFull: Boolean, pickedUp: Boolean) {
    val easing = CubicBezierEasing(${a}f, ${o}f, ${r}f, ${s}f)
    val spec = tween<Float>(${e}, easing = easing)
    val ringOn = focused || pickedUp
    val scale by animateFloatAsState(if (focused && stackFull && !pickedUp) 1.09f else 1f, spec, label = "scale")
    val ring by animateColorAsState(if (ringOn) Color(0xFFD9A80B) else Color.White, tween(${e}), label = "ring")
    val glow by animateFloatAsState(if (ringOn) 1f else 0f, spec, label = "glow")

    Box(
        Modifier
            .graphicsLayer { scaleX = scale; scaleY = scale }
            .shadow((12 * glow).dp, CircleShape, ambientColor = Color(0x66FFC800), spotColor = Color(0x66FFC800))
            .border(if (ringOn) 3.dp else 2.dp, ring, CircleShape)
            .background(chipGradient, CircleShape)
    ) { /* label */ }
}`,ios:`// SwiftUI — tvOS
struct StackBlock: View {
    let text: String
    let focused: Bool, stackFull: Bool, pickedUp: Bool
    private let gold = Color(red: 0.85, green: 0.66, blue: 0.04)

    var body: some View {
        let ringOn = focused || pickedUp
        Text(text.uppercased())
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(Capsule().fill(chipGradient))
            .overlay(Capsule().stroke(ringOn ? gold : .white, lineWidth: ringOn ? 4 : 3))
            .shadow(color: ringOn ? Color(red: 1, green: 0.78, blue: 0).opacity(0.4) : .clear, radius: 12)
            .scaleEffect(focused && stackFull && !pickedUp ? 1.09 : 1)
            .animation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i}), value: focused)
            .animation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i}), value: pickedUp)
    }
}`,roku:`<!-- Roku SceneGraph — components/StackBlock.xml -->
<component name="StackBlock" extends="Group">
  <interface>
    <field id="state" type="string" onChange="onStateChange" /> <!-- idle | focus | big | picked -->
  </interface>
  <children>
    <Poster id="ring" uri="pkg:/images/chip_ring_gold.png" opacity="0" />
    <Poster id="bg"   uri="pkg:/images/chip_9patch.png" />
    <Animation id="anim" duration="${i}" easeFunction="inOutQuad">
      <Vector2DFieldInterpolator id="sc" fieldToInterp="m.top.scale" key="[0, 1]" />
      <FloatFieldInterpolator   id="rg" fieldToInterp="ring.opacity" key="[0, 1]" />
    </Animation>
  </children>
  <script type="text/brightscript">
    sub onStateChange()
      s = m.top.state
      big = (s = "big")
      ringOn = (s <> "idle")
      ' Set m.top.scaleRotateCenter to the block centre once in init().
      target = [1.0, 1.0]
      if big then target = [1.09, 1.09]
      ringTo = 0.0
      if ringOn then ringTo = 1.0
      m.top.findNode("sc").keyValue = [ m.top.scale, target ]
      m.top.findNode("rg").keyValue = [ m.top.findNode("ring").opacity, ringTo ]
      m.top.findNode("anim").control = "start"
      m.top.findNode("arrows").visible = (s = "picked")
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Stack It — Focus ring and "pick up a block" state

Trigger: remote navigation (◀ ▶ ▲ ▼) over answer chips / stack blocks, and OK on a block once the stack is full.

Visual behavior:
  · Tray (picking answers): the focused chip gets a gold ring (#D9A80B, thicker border) plus a soft gold glow. No scale.
  · Full stack ("Choose a block ▲▼ / OK pick it up"): the focused block also scales to 1.09 and the font grows (1.2 → 1.55 cqw).
  · OK picks the block up: scale returns to 1.0, the gold ring stays, ▲ ▼ arrows appear to the right of the block. The hint switches to "Move ▲▼ / OK drop".
  · An arrow turns lavender (#7B7FD6) when the block can't move further in that direction.

Timings:
  · Ring, glow, scale, font-size: 200 ms, ease.
  · Arrows follow the block: 300 ms (top).

Acceptance criteria:
  · Only one element carries the gold ring at a time.
  · Scale grows from the block centre; neighbours don't shift.
  · Back while a block is picked up restores the stack order from before the pick-up.`}},zn=`
.preview-si-reorder { width: 520px; height: 236px; }
.preview-si-reorder .preview-si-chip { left: 150px; width: 220px; height: 42px; }
.preview-si-reorder .preview-si-arrows {
  position: absolute; left: 384px; width: 20px; height: 38px;
  display: flex; flex-direction: column; justify-content: space-between; align-items: center;
}
.preview-si-reorder .preview-si-arrows i { width: 0; height: 0; border-left: 10px solid transparent; border-right: 10px solid transparent; }
.preview-si-reorder .preview-si-arrows i.up { border-bottom: 11px solid ${B.goldHi}; }
.preview-si-reorder .preview-si-arrows i.dn { border-top: 11px solid ${B.goldHi}; }
.preview-si-reorder .preview-si-arrows i.up.off { border-bottom-color: ${B.lav}; }
.preview-si-reorder .preview-si-arrows i.dn.off { border-top-color: ${B.lav}; }
`,Da=[20,72,124,176],bo=["Harp","Guitar","Trumpet","Bagpipes"],Ss=300/450;let ut=[],Ce=null,et=[],Fe=0,zo=[];function Cs(){zo.forEach(clearTimeout),zo=[]}function Bo(){et.forEach((e,t)=>{ut[e].style.top=`${Da[t]}px`}),ut.forEach((e,t)=>e.classList.toggle("is-focus",t===et[Fe])),Ce&&(Ce.style.top=`${Da[Fe]+2}px`,Ce.children[0].classList.toggle("off",Fe<=0),Ce.children[1].classList.toggle("off",Fe>=Da.length-1))}function Bn(e){const t=Fe+e;t<0||t>=Da.length||([et[Fe],et[t]]=[et[t],et[Fe]],Fe=t,Bo())}function vo(e,t,a){const o=(r,s,i)=>`
    <div style="
      position:absolute;left:10px;top:${s}px;width:120px;height:24px;box-sizing:border-box;
      display:flex;align-items:center;justify-content:center;border-radius:11px;
      background:${B.chipBg};
      box-shadow:${i?`0 0 0 2.5px ${B.gold},0 0 6px 2.5px rgba(255,246,0,0.55),`:"0 0 0 1.5px #fff,"}0 2px 4px rgba(0,0,0,0.4);
      color:${B.ink};font-family:${B.font};font-weight:600;font-size:9px;text-transform:uppercase;
      z-index:${i?2:1};
    ">${r}</div>`;e.innerHTML=`
    <div style="position:relative;width:160px;height:58px;">
      ${o("Guitar",t[1],!1)}
      ${o("Harp",t[0],!0)}
      <div style="position:absolute;left:138px;top:${a}px;width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:7px solid ${B.goldHi};"></div>
      <div style="position:absolute;left:138px;top:${a+15}px;width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:7px solid ${B.goldHi};"></div>
    </div>`}const Pn={id:"si-reorder",title:"Block Swap",game:"Stack It",description:"While the timer runs, the player can pick up a block and move it with ▲ ▼. Each press swaps the block with its neighbour: both blocks glide past each other at the same time, and the ▲ ▼ arrows follow a bit faster. An arrow turns lavender at the top or bottom of the stack.",defaults:{duration:450,easingId:"glide"},frames:[{label:"Picked up",sublabel:"slot 1 · gold ring · ▲▼",render:e=>vo(e,[4,32],6)},{label:"Crossing",sublabel:"~40% · blocks pass each other",render:e=>vo(e,[26,10],26)},{label:"Swapped",sublabel:"100% · slot 2 · arrows land at 67%",render:e=>vo(e,[32,4],34)}],render(e){return F("css-si-base",ga),F("css-si-reorder",zn),e.innerHTML=`
      <div class="preview-si-board preview-si-reorder">
        ${bo.map(t=>`<div class="preview-si-chip">${t}</div>`).join("")}
        <div class="preview-si-arrows"><i class="up"></i><i class="dn"></i></div>
      </div>
    `,ut=Array.from(e.querySelectorAll(".preview-si-chip")),Ce=e.querySelector(".preview-si-arrows"),et=bo.map((t,a)=>a),Fe=0,Bo(),()=>{Cs(),e.innerHTML="",ut=[],Ce=null}},play({duration:e,easing:t}){if(!ut.length||!Ce)return;Cs();const a=G(t.bezier);ut.forEach(r=>{r.style.transition="none"}),Ce.style.transition="none",et=bo.map((r,s)=>s),Fe=0,Bo(),Ce.offsetWidth,ut.forEach(r=>{r.style.transition=`top ${e}ms ${a}, border-color 200ms, box-shadow 200ms`}),Ce.style.transition=`top ${Math.round(e*Ss)}ms ease`;const o=e+350;[1,1,-1].forEach((r,s)=>{zo.push(window.setTimeout(()=>Bn(r),150+s*o))})},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2),d=Math.round(e*Ss),n=G(t.bezier),l=es(t);return{web:`/* StackItOverlay.css
   Swap = exchange the two blocks' slot indices and re-write their "top".
   Both blocks transition at once, so they glide past each other. */
.si-chip {
  position: absolute;
  transition: top ${e}ms ${n}, left ${e}ms ${n},
              border-color .2s, box-shadow .2s;
}
.si-chip--moving { z-index: 4; } /* picked-up block passes over its neighbour */

.si-arrows { position: absolute; transition: top ${d}ms ease; }

// StackIt.ts
function moveBlock(dir: -1 | 1) {
  const to = sel + dir;
  if (to < 0 || to > 5) return;
  [slots[sel], slots[to]] = [slots[to], slots[sel]];
  sel = to;
  render(); // writes top = SLOT.tops[slotIndex] for every chip
}`,android:`// Jetpack Compose — Android TV
@Composable
fun StackColumn(order: List<String>, picked: Int, slotTops: List<Dp>) {
    val glide = CubicBezierEasing(${a}f, ${o}f, ${r}f, ${s}f)
    Box {
        order.forEachIndexed { slot, answer ->
            key(answer) {   // stable key → each block animates to its new slot
                val y by animateDpAsState(slotTops[slot], tween(${e}, easing = glide), label = "y")
                StackBlock(
                    answer, focused = false, stackFull = true, pickedUp = slot == picked,
                    modifier = Modifier.offset(y = y).zIndex(if (slot == picked) 1f else 0f)
                )
            }
        }
        val arrowY by animateDpAsState(slotTops[picked], tween(${d}), label = "arrows")
        MoveArrows(Modifier.offset(y = arrowY), upEnabled = picked > 0, downEnabled = picked < 5)
    }
}`,ios:`// SwiftUI — tvOS
struct StackColumn: View {
    @Binding var order: [String]
    @Binding var picked: Int
    let slotTops: [CGFloat]

    var body: some View {
        ZStack(alignment: .topLeading) {
            ForEach(Array(order.enumerated()), id: \\.element) { slot, answer in
                StackBlock(text: answer, focused: false, stackFull: true, pickedUp: slot == picked)
                    .offset(y: slotTops[slot])
                    .zIndex(slot == picked ? 1 : 0)
            }
            MoveArrows(upEnabled: picked > 0, downEnabled: picked < 5)
                .offset(y: slotTops[picked])
                .animation(.easeInOut(duration: ${(d/1e3).toFixed(2)}), value: picked)
        }
        .animation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i}), value: order)
    }
}`,roku:`' Roku SceneGraph — StackColumn.brs
' One Animation with two interpolators: picked block and its neighbour swap Y.
sub moveBlock(dir as integer)
  toSlot = m.sel + dir
  if toSlot < 0 or toSlot > 5 then return
  a = m.blocks[m.sel] : b = m.blocks[toSlot]
  m.blocks[m.sel] = b : m.blocks[toSlot] = a

  anim = createObject("roSGNode", "Animation")
  anim.duration = ${i}
  anim.easeFunction = "${l.name}"   ' ${l.note||"matches catalog preset"}
  anim.appendChild(slideTo(a, m.slotY[toSlot]))
  anim.appendChild(slideTo(b, m.slotY[m.sel]))
  m.top.appendChild(anim)
  anim.control = "start"

  m.sel = toSlot
  m.arrowAnim.duration = ${(d/1e3).toFixed(2)}
  m.arrowMove.keyValue = [ m.arrows.translation, [m.arrows.translation[0], m.slotY[toSlot]] ]
  m.arrowAnim.control = "start"
end sub

function slideTo(node as object, y as float) as object
  interp = createObject("roSGNode", "Vector2DFieldInterpolator")
  interp.fieldToInterp = node.id + ".translation"
  interp.key = [0, 1]
  interp.keyValue = [ node.translation, [node.translation[0], y] ]
  return interp
end function`}},pmTicket(){return`Title: Stack It — Swap animation when moving a picked-up block

Trigger: a block is picked up (OK on a full stack) and the player presses ▲ or ▼.

Visual behavior:
  · The picked-up block (gold ring) and its neighbour exchange slots; both glide at the same time and pass each other.
  · The picked-up block renders above the neighbour while they cross.
  · The ▲ ▼ arrows to the right follow the picked-up block to its new slot.
  · At the top slot ▲ turns lavender (#7B7FD6); at the bottom slot ▼ turns lavender. Pressing a lavender direction does nothing.
  · OK drops the block (ring returns to focus state); Back restores the order from before the pick-up, with the same glide.

Timings:
  · Blocks: 450 ms, cubic-bezier(0.3, 0.9, 0.3, 1) ("glide").
  · Arrows: 300 ms, ease.

Acceptance criteria:
  · Holding ▼ retargets smoothly — no block snaps to a slot mid-move.
  · Only the two swapped blocks move; the rest of the stack stays still.
  · When the timer hits 0:00 during a move, the current order is what gets scored.`}},Je={mine:16,key:210,su:404},bi=Je.key-Je.mine,Dn=`
.preview-si-results { width: 600px; height: 330px; }
.preview-si-results__screen { position: absolute; inset: 0; opacity: 0; }
.preview-si-results__show { position: absolute; left: 0; top: 0; width: 396px; height: 290px; opacity: .55; }
.preview-si-results__head {
  position: absolute; top: 12px; width: 180px; text-align: center;
  font-weight: 700; font-size: 14px; color: #c3e1ff; text-shadow: 0 2px 4px #070d3a;
}
.preview-si-results__cell {
  position: absolute; width: 180px; height: 32px; box-sizing: border-box;
  display: flex; align-items: center; justify-content: center;
  /* Stacked - Answer is radius 48 on a 116-tall cell -- 0.41 of its height, not
     a pill. These preview cells are 32 tall, so 13. */
  border-radius: 13px;
  font-weight: 600; font-size: 11px; letter-spacing: .02em; text-transform: uppercase; color: #fff;
  text-shadow: 0 1px 2px rgba(0,0,0,0.45);
}
.preview-si-results__cell.su,
.preview-si-results__cell.key {
  border: 2px solid rgba(255,255,255,0.55);
  background: rgba(30,44,140,0.75);
}
/* The show's own blocks lighten row by row. Six steps, so the column reads as
   a ladder -- flat tiles were the other half of "doesn't look like it". */
.preview-si-results__cell[data-row="0"] { background: #16205e; }
.preview-si-results__cell[data-row="1"] { background: #1d348f; }
.preview-si-results__cell[data-row="2"] { background: #2a56c8; }
.preview-si-results__cell[data-row="3"] { background: #3a74e0; }
.preview-si-results__cell[data-row="4"] { background: #5b96ec; }
.preview-si-results__cell[data-row="5"] { background: #7fb4f3; }
.preview-si-results__cell.mine[data-row] { background: var(--gradient-tv-background-stacked); }
/* The contestant's rings belong to the SHOW's video (PTV-490 FR-28). They are
   drawn here, dim and on the show's stand-in, only so our own timing can be
   read against them -- we neither draw nor animate them in the product. */
.preview-si-results__cell.su.match { border-color: ${B.win}; box-shadow: 0 0 10px #8CFF4F66; }
.preview-si-results__cell.su.miss  { border-color: ${B.miss}; box-shadow: 0 0 10px #FF000066; }
/* Our blocks are TV/Background/Stacked -- a light gradient with DARK text --
   not a flat blue. Figma fills every Stacked - Answer with it. */
.preview-si-results__cell.mine {
  background: var(--gradient-tv-background-stacked);
  color: ${B.ink}; text-shadow: none; border: 4px solid #fff; }
/* Hidden = sitting behind the CORRECT STACK, which is where it comes out from. */
.preview-si-results__cell.mine.hide  { opacity: 0; transform: translateX(${bi}px); }
.preview-si-results__cell.mine.match { border-color: ${B.win}; box-shadow: 0 0 10px #8CFF4F66; }
.preview-si-results__cell.mine.miss  { border-color: ${B.miss}; box-shadow: 0 0 10px #FF000066; }
.preview-si-results__count {
  position: absolute; left: 50%; top: 298px; transform: translateX(-50%);
  font-weight: 700; font-size: 15px; letter-spacing: .02em; text-transform: uppercase; color: #fff;
  white-space: nowrap; opacity: 0;
}
.preview-si-results__count b { color: #f2c230; }
`,Ht=["Bagpipes","Harp","Trumpet","Violin/Fiddle","Piano/Keyboard","Guitar"],ts=["Harp","Bagpipes","Trumpet","Violin/Fiddle","Guitar","Piano/Keyboard"],pa=["Bagpipes","Piano/Keyboard","Harp","Guitar","Trumpet","Violin/Fiddle"],vi=pa.filter((e,t)=>e===Ht[t]).length,wi=ts.map((e,t)=>e===Ht[t]),yi=6,On=e=>44+e*41,xi=e=>yi-1-e,O={screenFade:500,slide:500,ringStart:1200,stagger:1e3,step:350,countFade:400},Vn=O.ringStart+(yi-1)*O.stagger,We=Vn+800;let Ge=null,st=[],kt=[],qe=null,Wa=[];function As(){Wa.forEach(clearTimeout),Wa=[]}function Xt(e,t){const a=(s,i,d,n="",l="#fff")=>`
    <div style="height:10px;border-radius:4px;background:${s};border:${i};box-sizing:border-box;
      font:600 5px ${B.font};color:${l};display:flex;align-items:center;justify-content:center;text-transform:uppercase;overflow:hidden;${n}">${d}</div>`,o=Math.round(t.slide*55),r=[0,1,2,3,4,5].map(s=>{const i=xi(s)<t.rings,d=i?`1.2px solid ${pa[s]===Ht[s]?B.win:B.miss}`:"1.2px solid #fff",n=i?`1.2px solid ${wi[s]?B.win:B.miss}`:"1.2px solid transparent";return`<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:3px;">
      ${a(B.chipBg,d,pa[s],`opacity:${(1-t.slide).toFixed(2)};transform:translateX(${o}px);`,B.ink)}
      ${a("rgba(30,44,140,0.75)","1.2px solid transparent",Ht[s],"opacity:.45;")}
      ${a("rgba(30,44,140,0.75)",n,ts[s],"opacity:.45;")}
    </div>`}).join("");e.innerHTML=`
    <div style="width:170px;display:flex;flex-direction:column;gap:2px;opacity:${t.screen};">
      ${r}
      <div style="font:700 7px ${B.font};color:#fff;text-align:center;text-transform:uppercase;opacity:${t.count?1:0};margin-top:2px;">
        <b style="color:#f2c230">${vi} of 6</b> in the right spot</div>
    </div>`}const Hn={id:"si-results-reveal",title:"Results Reveal",game:"Stack It",description:'At 0:00 the results screen fades in. YOUR STACK is the LEFT column and it is not on screen before the show puts up the CORRECT STACK: it then comes out of that column and travels left to its place, the whole column in one motion (PTV-1290 FR-38). The rings climb after it — one row at a time from the BOTTOM row to the top, green where the answer is right for its row and red where it is not (FR-39), in step with the show ringing the contestant’s rows. A row not yet reached has no ring. The "N of 6 in the right spot" line fades in last. The CORRECT STACK and the contestant’s column, and the rings on both, are the show’s video (PTV-490 FR-28); they are drawn dim here only so our timing can be read against theirs.',defaults:{duration:350,easingId:"ease"},slowFactor:3,frames:[{label:"Overlay in",sublabel:"0–500 ms · opacity 0 → 1",render:e=>Xt(e,{screen:.5,slide:1,rings:0,count:!1})},{label:"Out, left",sublabel:`0–500 ms · x +${bi} → 0`,render:e=>Xt(e,{screen:1,slide:.5,rings:0,count:!1})},{label:"Bottom row",sublabel:"1200 ms · row 6 rings first",render:e=>Xt(e,{screen:1,slide:0,rings:1,count:!1})},{label:"Climbing",sublabel:"+1000 ms per row, 6 → 1",render:e=>Xt(e,{screen:1,slide:0,rings:4,count:!1})},{label:"Count",sublabel:`${We} ms · score line fades in`,render:e=>Xt(e,{screen:1,slide:0,rings:6,count:!0})}],render(e){F("css-si-base",ga),F("css-si-results",Dn);const t=(a,o,r)=>r.map((s,i)=>`<div class="preview-si-results__cell ${a}" data-row="${i}" style="left:${o}px;top:${On(i)}px">${s}</div>`).join("");return e.innerHTML=`
      <div class="preview-si-board preview-si-results">
        <div class="preview-si-results__screen">
          <div class="preview-si-results__show">
            <div class="preview-si-results__head" style="left:${Je.su}px">SU’S STACK</div>
            <div class="preview-si-results__head" style="left:${Je.key}px">CORRECT STACK</div>
            ${t("su",Je.su,ts)}
            ${t("key",Je.key,Ht)}
          </div>
          <div class="preview-si-results__head" style="left:${Je.mine}px">YOUR STACK</div>
          ${t("mine hide",Je.mine,pa)}
          <div class="preview-si-results__count"><b>${vi} of 6</b> in the right spot</div>
        </div>
      </div>
    `,Ge=e.querySelector(".preview-si-results__screen"),st=Array.from(e.querySelectorAll(".preview-si-results__cell.mine")),kt=Array.from(e.querySelectorAll(".preview-si-results__cell.su")),qe=e.querySelector(".preview-si-results__count"),()=>{As(),e.innerHTML="",Ge=null,st=[],kt=[],qe=null}},play({duration:e,easing:t}){if(!Ge||!qe)return;As();const a=G(t.bezier),o=e/O.step,r=s=>Math.round(s*o);[Ge,qe,...st,...kt].forEach(s=>{s.style.transition="none"}),Ge.style.opacity="0",qe.style.opacity="0",st.forEach(s=>{s.classList.remove("match","miss"),s.classList.add("hide")}),kt.forEach(s=>s.classList.remove("match","miss")),Ge.offsetWidth,Ge.style.transition=`opacity ${r(O.screenFade)}ms ${a}`,qe.style.transition=`opacity ${r(O.countFade)}ms ${a}`,st.forEach(s=>{s.style.transition=`opacity ${r(O.slide)}ms ${a}, transform ${r(O.slide)}ms ${a}, border-color ${e}ms ${a}, box-shadow ${e}ms ${a}`}),kt.forEach(s=>{s.style.transition=`border-color ${e}ms ${a}, box-shadow ${e}ms ${a}`}),Ge.style.opacity="1",st.forEach(s=>s.classList.remove("hide")),st.forEach((s,i)=>{const d=r(O.ringStart+xi(i)*O.stagger);Wa.push(window.setTimeout(()=>{s.classList.add(pa[i]===Ht[i]?"match":"miss");const n=kt[i];n&&n.classList.add(wi[i]?"match":"miss")},d))}),Wa.push(window.setTimeout(()=>{qe&&(qe.style.opacity="1")},r(We)))},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=G(t.bezier),d=e/O.step,n=c=>Math.round(c*d),l=c=>(n(c)/1e3).toFixed(2);return{web:`/* StackItResults.css — only YOUR STACK is ours. The CORRECT STACK, the
   contestant's column and the rings on both are the show's video (PTV-490 FR-28). */
.si-screen        { opacity: 0; transition: opacity ${n(O.screenFade)}ms ${i}; pointer-events: none; }
.si-screen--show  { opacity: 1; pointer-events: auto; }

.si-mine          { background: ${B.chipBg}; color: ${B.ink}; text-shadow: none;
                    border: .63cqw solid #fff; border-radius: 2.5cqw;
                    transition: opacity ${n(O.slide)}ms ${i}, transform ${n(O.slide)}ms ${i},
                                border-color ${e}ms ${i}, box-shadow ${e}ms ${i}; }
/* behind the CORRECT STACK — the column comes out from there (FR-38) */
.si-mine--hide    { opacity: 0; transform: translateX(var(--si-col-gap)); }
.si-mine--match   { border-color: ${B.win};  box-shadow: 0 0 1cqw #8CFF4F66; }
.si-mine--miss    { border-color: ${B.miss}; box-shadow: 0 0 1cqw #FF000066; }

.si-count         { opacity: 0; transition: opacity ${n(O.countFade)}ms ${i}; }
.si-count--on     { opacity: 1; }

// StackItResults.ts — the column comes out as one, then the rings climb
screen.classList.add('si-screen--show');
mine.forEach(el => el.classList.remove('si-mine--hide'));   // one motion, all six rows
for (let r = 0; r < 6; r++) {
  const fromBottom = 5 - r;                                  // row 6 first, row 1 last
  later(() => {
    if (yours[r]) mine[r].classList.add(yours[r] === key[r] ? 'si-mine--match' : 'si-mine--miss');
  }, ${n(O.ringStart)} + fromBottom * ${n(O.stagger)});
}
later(() => count.classList.add('si-count--on'), ${n(We)});`,android:`// Jetpack Compose — Android TV
@Composable
fun YourStackReveal(key: List<String>, yours: List<String?>, colGap: Dp, onDone: () -> Unit) {
    val ez = CubicBezierEasing(${a}f, ${o}f, ${r}f, ${s}f)
    var elapsed by remember { mutableIntStateOf(-1) }
    LaunchedEffect(Unit) {
        val start = withFrameMillis { it }
        while (true) {
            elapsed = (withFrameMillis { it } - start).toInt()
            if (elapsed > ${n(We)} + 2000) { onDone(); break }
        }
    }
    val screenAlpha by animateFloatAsState(if (elapsed >= 0) 1f else 0f, tween(${n(O.screenFade)}, easing = ez), label = "screen")
    // the column leaves the CORRECT STACK as one — a single offset, not one per row
    val out = elapsed >= 0
    val alpha by animateFloatAsState(if (out) 1f else 0f, tween(${n(O.slide)}, easing = ez), label = "col")
    val dx by animateDpAsState(if (out) 0.dp else colGap, tween(${n(O.slide)}, easing = ez), label = "dx")
    Column(Modifier.alpha(screenAlpha * alpha).offset(x = dx)) {
        repeat(6) { r ->
            val fromBottom = 5 - r                              // the bottom row first
            val lit = elapsed >= ${n(O.ringStart)} + fromBottom * ${n(O.stagger)}
            val ring by animateColorAsState(
                when { !lit || yours[r] == null -> Color.White; yours[r] == key[r] -> Color(0xFF8CFF4F); else -> Color(0xFFFF0000) },
                tween(${e}, easing = ez), label = "r$r")
            YourBlock(yours[r] ?: "—", ring)
        }
        val countAlpha by animateFloatAsState(
            if (elapsed >= ${n(We)}) 1f else 0f, tween(${n(O.countFade)}), label = "count")
        CountLine(Modifier.alpha(countAlpha))
    }
}`,ios:`// SwiftUI — tvOS
struct YourStackReveal: View {
    let key: [String], yours: [String?], colGap: CGFloat
    @State private var shown = false
    @State private var out = false
    @State private var lit = 0            // rows lit, counted from the BOTTOM
    @State private var countOn = false
    private let curve = Animation.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${l(O.step)})

    var body: some View {
        VStack {
            ForEach(0..<6, id: \\.self) { r in
                let fromBottom = 5 - r
                YourBlock(text: yours[r] ?? "—",
                          ring: fromBottom < lit ? (yours[r] == key[r] ? .green : .red) : .white)
            }
            CountLine().opacity(countOn ? 1 : 0)
        }
        .opacity(shown && out ? 1 : 0)
        .offset(x: out ? 0 : colGap)      // out of the CORRECT STACK, as one column
        .task {
            withAnimation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${l(O.screenFade)})) { shown = true }
            withAnimation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${l(O.slide)})) { out = true }
            for i in 0..<6 {
                after(${l(O.ringStart)} + Double(i) * ${l(O.stagger)}) { withAnimation(curve) { lit = i + 1 } }
            }
            after(${l(We)}) { withAnimation(.easeInOut(duration: ${l(O.countFade)})) { countOn = true } }
        }
    }
    private func after(_ s: Double, _ f: @escaping () -> Void) {
        DispatchQueue.main.asyncAfter(deadline: .now() + s, execute: f)
    }
}`,roku:`' Roku SceneGraph — StackItResults.brs
' Only YOUR STACK is drawn by us; the CORRECT STACK and the contestant's column
' are in the show video, rings and all (PTV-490 FR-28).
sub revealResults()
  m.top.findNode("screenFade").control = "start"      ' opacity 0 -> 1, ${l(O.screenFade)} s
  ' the whole column comes out of the CORRECT STACK, to the left: one animation
  slide = m.top.findNode("yourStackSlide")            ' translation x m.colGap -> 0, ${l(O.slide)} s
  slide.control = "start"
  for r = 0 to 5
    fromBottom = 5 - r                                ' row 6 rings first, row 1 last
    mine = m.mineRows[r]
    if m.yours[r] <> invalid then mine.findNode("ring").blendColor = ringColor(m.yours[r] = m.key[r])
    anim = ringAnim(mine, ${l(O.step)})
    anim.delay = ${l(O.ringStart)} + fromBottom * ${l(O.stagger)}
    anim.control = "start"
  end for
  countAnim = fadeAnim(m.top.findNode("count"), ${l(O.countFade)})
  countAnim.delay = ${l(We)}
  countAnim.control = "start"
end sub

function ringColor(ok as boolean) as string
  if ok then return "0x8CFF4FFF"
  return "0xFF0000FF"
end function`}},pmTicket(){const t=a=>Math.round(a*1);return`Title: Stacked — "Your stack" reveal on the results screen (PTV-1290 / PTV-1291)

Trigger: the television show puts up the CORRECT STACK on the results screen.

Scope:
  · The CORRECT STACK, the contestant's column and the rings on both are part of the show video — we neither draw nor animate them (PTV-490 FR-28).
  · We animate only the YOUR STACK column and the count line.

Visual behavior:
  · The results overlay fades in over the game screen.
  · YOUR STACK is NOT on screen before the CORRECT STACK is (FR-38). It then comes out of the CORRECT STACK and travels left to its own column — the whole column in one motion, not row by row.
  · The rings then climb from the BOTTOM row (row 6) to the top (row 1), one row at a time (FR-39): green where the answer is right for its row, red where it is not. A row not yet reached has no ring. An empty slot shows "—" with no ring and still takes its turn (FR-42).
  · After the last row, "N of 6 in the right spot" fades in at the bottom (N in yellow #F2C230).
  · YOUR STACK leaves when the contestant's answers leave (FR-41); the bar of PTV-490 FR-30 follows.

Timings (measured on the episode, all three rounds — the show's comparison screen at 189-197 s, 391-400 s and 615-622 s):
  · Overlay fade: ${t(O.screenFade)} ms. Column out of the CORRECT STACK: ${t(O.slide)} ms.
  · First ring (bottom row): ${t(O.ringStart)} ms after the start. One row every ${t(O.stagger)} ms, climbing.
  · Count line: ${t(We)} ms, ${t(O.countFade)} ms fade.

Acceptance criteria:
  · Row 6 rings first and row 1 last, never the other way round (AC-17).
  · Our rows stay in step with the show ringing the contestant's rows — both start from the same cue.
  · Scoring is final before the reveal starts — the animation is presentational only.
  · Reduced-motion setting: the column appears in place with every ring already on.

Known gap: the show's own step is ~0.95 s per row in round 1, ~1.0 s in round 2 and ~1.0-1.3 s in round 3 of the measured episode. A fixed ${t(O.stagger)} ms step therefore drifts by a few tenths of a second inside a round. That is PTV-1290's open question on pace.`}},as="linear-gradient(90deg,#030308 0%,#030308 26%,#121a78 40%,#2a33dc 50%,#121a78 60%,#030308 74%,#030308 100%)",os="linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(170,210,255,0.55) 50%,rgba(255,255,255,0) 100%)",it=500,se=200,ht=300,Qe=1100,_t=2600,Nn=`
.preview-si-round { width: 600px; height: 280px; }
.preview-si-round__under {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  color: rgba(255,255,255,0.35); font-size: 13px; letter-spacing: .06em; text-transform: uppercase;
}
.preview-si-round__screen {
  position: absolute; inset: 0; opacity: 0;
  background: radial-gradient(90% 120% at 50% 50%, #26329a 0%, #0b1150 55%, #050824 100%);
}
.preview-si-round__bar {
  position: absolute; left: 4.76%; width: 90%; top: 40%; height: 56px;
  border-radius: 8px; box-sizing: border-box; padding: 0 22px; overflow: hidden;
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;
  font-family: 'Roboto Condensed', 'Arial Narrow', sans-serif; color: #fff;
  background: ${as};
  opacity: 0;
}
.preview-si-round__side { font-weight: 600; font-size: 14px; letter-spacing: .03em; text-transform: uppercase; }
.preview-si-round__side b { color: #f2c230; font-size: 19px; margin-left: 5px; }
.preview-si-round__side.r { text-align: right; }
.preview-si-round__mid { font-weight: 500; font-size: 24px; }
.preview-si-round__sweep { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.preview-si-round__sweep::after {
  content: ''; position: absolute; top: 0; bottom: 0; left: -45%; width: 45%;
  background: ${os};
}
.preview-si-round__sweep.is-on::after {
  animation: si-round-sweep ${Qe}ms cubic-bezier(0.4, 0, 0.2, 1) var(--sweep-delay, ${ht}ms) both;
}
@keyframes si-round-in {
  from { opacity: 0; transform: translateY(-40px) scale(0.94); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes si-round-sweep {
  from { left: -45%; }
  to   { left: 100%; }
}
@keyframes si-round-pulse {
  0%, 100% { filter: brightness(1); }
  50%      { filter: brightness(1.3); }
}
`;let rt=null,$t=null,Tt=null;function Qt(e,t){const{mid:a="Round Complete!",round:o="1/3",score:r=4}=t;e.innerHTML=`
    <div style="
      position:relative;overflow:hidden;
      width:170px;height:30px;border-radius:4px;box-sizing:border-box;padding:0 6px;
      display:grid;grid-template-columns:1fr auto 1fr;align-items:center;
      font-family:'Roboto Condensed','Arial Narrow',sans-serif;color:#fff;
      background:${as};
      transform:translateY(${t.y}px) scale(${t.scale});opacity:${t.opacity};
    ">
      <span style="font-size:7px;font-weight:600;text-transform:uppercase;">Round <b style="color:#f2c230">${o}</b></span>
      <span style="font-size:10px;font-weight:500;">${a}</span>
      <span style="font-size:7px;font-weight:600;text-transform:uppercase;text-align:right;">Score <b style="color:#f2c230">${r}</b></span>
      ${t.sweep!==null?`<div style="position:absolute;top:0;bottom:0;width:45%;left:${t.sweep}%;background:${os};"></div>`:""}
    </div>`}const Wn={id:"si-round-complete",title:"Round Complete",game:"Stack It",description:'Three seconds after the results count appears, the Round Complete background fades over the results and the score bar drops in from above with a soft overshoot — the same banner motion as Family Feud. A light band sweeps across the bar once, then the bar keeps a slow brightness pulse. After the final round the centre reads "Game Complete!". The next round starts automatically after 6 s; OK skips ahead.',defaults:{duration:620,easingId:"ease-out"},frames:[{label:"Start",sublabel:"bg fade 500 ms · bar hidden",render:e=>Qt(e,{y:-14,scale:.94,opacity:.15,sweep:null})},{label:"Drop-in",sublabel:"+200 ms · translateY −40 → 0 · .94 → 1",render:e=>Qt(e,{y:-6,scale:.97,opacity:.6,sweep:null})},{label:"Sweep",sublabel:"+300 ms · light band 1100 ms",render:e=>Qt(e,{y:0,scale:1,opacity:1,sweep:30})},{label:"Idle",sublabel:"brightness pulse 2.6 s loop",render:e=>Qt(e,{y:0,scale:1,opacity:1,sweep:null})},{label:"Final",sublabel:"round 3 · no auto-advance",render:e=>Qt(e,{y:0,scale:1,opacity:1,sweep:null,mid:"Game Complete!",round:"3/3",score:39})}],render(e){return F("css-si-base",ga),F("css-si-round",Nn),e.innerHTML=`
      <div class="preview-si-board preview-si-round">
        <div class="preview-si-round__under">results screen (mocked)</div>
        <div class="preview-si-round__screen">
          <div class="preview-si-round__bar">
            <div class="preview-si-round__side">Round<b>1/3</b></div>
            <div class="preview-si-round__mid">Round Complete!</div>
            <div class="preview-si-round__side r">Score<b>4</b></div>
            <div class="preview-si-round__sweep"></div>
          </div>
        </div>
      </div>
    `,rt=e.querySelector(".preview-si-round__screen"),$t=e.querySelector(".preview-si-round__bar"),Tt=e.querySelector(".preview-si-round__sweep"),()=>{e.innerHTML="",rt=null,$t=null,Tt=null}},play({duration:e,easing:t}){if(!rt||!$t||!Tt)return;const a=G(t.bezier);rt.style.transition="none",rt.style.opacity="0",$t.style.animation="none",Tt.classList.remove("is-on"),$t.offsetWidth,rt.style.transition=`opacity ${it}ms ease`,rt.style.opacity="1",$t.style.animation=`si-round-in ${e}ms ${a} ${se}ms both, si-round-pulse ${_t}ms ease-in-out ${se+e+Qe}ms infinite`,Tt.style.setProperty("--sweep-delay",`${se+ht}ms`),Tt.classList.add("is-on")},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2),d=G(t.bezier),n=se+e+Qe;return{web:`/* StackItOverlay.css — Round Complete screen (banner motion shared with Family Feud) */
.si-screen {
  position: absolute; inset: 0; z-index: 10;
  opacity: 0; pointer-events: none;
  transition: opacity ${it}ms;
}
.si-screen--show { opacity: 1; pointer-events: auto; }

.si-round-bar {
  position: absolute; left: 4.76%; width: 90%; top: 44%; height: 11.2%;
  border-radius: .9cqw; padding: 0 2.4cqw; overflow: hidden;
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;
  font-family: "Roboto Condensed", "Arial Narrow", sans-serif; color: #fff;
  background: ${as};
}
.si-screen--show .si-round-bar {
  animation:
    si-round-in    ${e}ms ${d} ${se}ms both,
    si-round-pulse ${_t}ms ease-in-out ${n}ms infinite;
}
@keyframes si-round-in {
  from { opacity: 0; transform: translateY(-40px) scale(0.94); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes si-round-pulse {
  0%, 100% { filter: brightness(1); }
  50%      { filter: brightness(1.3); }
}

/* One-shot light band across the bar */
.si-round-bar::after {
  content: ''; position: absolute; top: 0; bottom: 0; left: -45%; width: 45%;
  background: ${os};
}
.si-screen--show .si-round-bar::after {
  animation: si-round-sweep ${Qe}ms cubic-bezier(0.4, 0, 0.2, 1) ${se+ht}ms both;
}
@keyframes si-round-sweep { from { left: -45%; } to { left: 100%; } }

@media (prefers-reduced-motion: reduce) {
  .si-screen--show .si-round-bar, .si-screen--show .si-round-bar::after { animation: none; }
}

// StackIt.ts
roundScreen.classList.add('si-screen--show');
if (!isLastRound) later(nextRound, 6000);`,android:`// Jetpack Compose — Android TV
@Composable
fun RoundCompleteScreen(visible: Boolean, round: Int, total: Int, score: Int, onNextRound: () -> Unit) {
    val easing = CubicBezierEasing(${a}f, ${o}f, ${r}f, ${s}f)
    AnimatedVisibility(visible, enter = fadeIn(tween(${it})), exit = fadeOut(tween(${it}))) {
        Box(Modifier.fillMaxSize().paint(painterResource(R.drawable.si_round_bg), contentScale = ContentScale.FillBounds)) {
            val shown = remember { MutableTransitionState(false) }.apply { targetState = true }
            AnimatedVisibility(
                visibleState = shown,
                enter = slideInVertically(tween(${e}, ${se}, easing)) { -40 } +
                        scaleIn(tween(${e}, ${se}, easing), initialScale = 0.94f) +
                        fadeIn(tween(${e}, ${se}, easing))
            ) {
                // Sweep: gradient strip x −45% → 100%, ${Qe} ms, delay ${se+ht} ms.
                // Pulse: brightness 1 → 1.3 → 1, ${_t} ms loop, starts at ${n} ms.
                RoundBar(
                    left = "ROUND $round/$total",
                    mid = if (round == total) "Game Complete!" else "Round Complete!",
                    right = "SCORE $score"
                )
            }
        }
    }
    if (visible && round < total) LaunchedEffect(round) { delay(6000); onNextRound() }
}`,ios:`// SwiftUI — tvOS
struct RoundCompleteScreen: View {
    let round: Int, total: Int, score: Int
    @State private var barIn = false
    @State private var sweep: CGFloat = -0.45
    @State private var pulse = 1.0

    var body: some View {
        ZStack {
            Image("si_round_bg").resizable()
            RoundBar(left: "ROUND \\(round)/\\(total)",
                     mid: round == total ? "Game Complete!" : "Round Complete!",
                     right: "SCORE \\(score)")
                .overlay(SweepStrip(offset: sweep).clipped())
                .brightness(pulse - 1)
                .offset(y: barIn ? 0 : -40)
                .scaleEffect(barIn ? 1 : 0.94)
                .opacity(barIn ? 1 : 0)
        }
        .transition(.opacity.animation(.easeInOut(duration: ${(it/1e3).toFixed(2)})))
        .onAppear {
            withAnimation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i}).delay(${(se/1e3).toFixed(2)})) { barIn = true }
            withAnimation(.timingCurve(0.4, 0, 0.2, 1, duration: ${(Qe/1e3).toFixed(2)}).delay(${((se+ht)/1e3).toFixed(2)})) { sweep = 1 }
            withAnimation(.easeInOut(duration: ${(_t/2e3).toFixed(2)}).repeatForever(autoreverses: true).delay(${(n/1e3).toFixed(2)})) { pulse = 1.3 }
        }
    }
}`,roku:`<!-- Roku SceneGraph — components/RoundComplete.xml -->
<component name="RoundComplete" extends="Group">
  <interface>
    <field id="show" type="boolean" onChange="onShow" />
  </interface>
  <children>
    <Poster id="bg" uri="pkg:/images/si_round_bg.jpg" width="1920" height="1080" />
    <Group id="bar" translation="[91, 475]" opacity="0">
      <Poster uri="pkg:/images/si_round_bar.png" />
      <Poster id="sweepStrip" uri="pkg:/images/sweep_band.png" translation="[-780, 0]" />
    </Group>
    <Animation id="fade" duration="${(it/1e3).toFixed(2)}" easeFunction="inOutQuad">
      <FloatFieldInterpolator fieldToInterp="bg.opacity" key="[0, 1]" keyValue="[0, 1]" />
    </Animation>
    <Animation id="dropIn" duration="${i}" delay="${(se/1e3).toFixed(2)}" easeFunction="outBack">
      <Vector2DFieldInterpolator fieldToInterp="bar.translation" key="[0, 1]" keyValue="[[91, 435], [91, 475]]" />
      <Vector2DFieldInterpolator fieldToInterp="bar.scale" key="[0, 1]" keyValue="[[0.94, 0.94], [1, 1]]" />
      <FloatFieldInterpolator   fieldToInterp="bar.opacity" key="[0, 1]" keyValue="[0, 1]" />
    </Animation>
    <Animation id="sweep" duration="${(Qe/1e3).toFixed(2)}" delay="${((se+ht)/1e3).toFixed(2)}" easeFunction="inOutQuad">
      <Vector2DFieldInterpolator fieldToInterp="sweepStrip.translation" key="[0, 1]" keyValue="[[-780, 0], [1730, 0]]" />
    </Animation>
    <Animation id="pulse" duration="${(_t/1e3).toFixed(1)}" delay="${(n/1e3).toFixed(2)}" easeFunction="inOutQuad" repeat="true">
      <FloatFieldInterpolator fieldToInterp="bar.opacity" key="[0, 0.5, 1]" keyValue="[1.0, 0.85, 1.0]" />
    </Animation>
    <Timer id="advance" duration="6" repeat="false" />
  </children>
  <script type="text/brightscript">
    sub onShow()
      if not m.top.show then return
      for each id in ["fade", "dropIn", "sweep", "pulse"]
        m.top.findNode(id).control = "start"
      end for
      if not m.global.isLastRound then m.top.findNode("advance").control = "start"
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Stack It — Round Complete / Game Complete screen

Trigger: 3 s after the results count line appears, or OK on the results screen.

Visual behavior:
  · The Round Complete background cross-fades over the results screen.
  · The score bar drops in from above (translateY −40 → 0, scale 0.94 → 1, opacity 0 → 1) — same banner motion as Family Feud "Round Complete".
  · Shortly after it lands, a soft light band sweeps left-to-right across the bar once.
  · Then the bar keeps a slow brightness pulse until the screen is left.
  · Bar content: "ROUND 1/3" left, "Round Complete!" centre, "SCORE N" right (numbers in yellow #F2C230). After round 3 the centre reads "Game Complete!" and there is no auto-advance; OK restarts the game.
  · Rounds 1–2: the next round starts automatically after 6 s; OK skips immediately.

Timings:
  · Background fade: ${it} ms.
  · Bar drop-in: 620 ms, ease-out, starts ${se} ms after the fade begins.
  · Sweep: ${Qe} ms, cubic-bezier(0.4, 0, 0.2, 1), ${ht} ms after the drop-in starts.
  · Pulse: ${_t/1e3} s ease-in-out loop (brightness 1 → 1.3 → 1), after the sweep.
  · Auto-advance: 6000 ms after the screen appears.

Acceptance criteria:
  · Score shown is the running total including the round just finished.
  · Sweep plays exactly once per screen; pulse loops.
  · Pressing OK during the entrance advances right away — no double transitions.
  · Reduced-motion setting: plain fade, no drop / sweep / pulse.`}},wo=560,yo="0.2, 0.8, 0.2, 1",Fs=500,Gn=1300,Es=240/440,Ls=160/440,Is=280/440,ki="#00C441",qn="#FF0000",Un=`
.preview-ch-stage { width: 100%; display: grid; place-items: center; gap: 18px; padding: 8px 0; }
.preview-ch-abox { --v: ${ki}; position: relative; width: 620px; height: 256px; box-sizing: border-box;
  border-radius: 32px; padding: 32px; background: rgba(0,0,0,.8);
  border: 1px solid rgba(255,255,255,.2);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px;
  color: #fff; font-family: 'Rubik', sans-serif; }
.preview-ch-abox.is-wrong { --v: ${qn}; }
.preview-ch-abox__found { font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 26px;
  text-transform: uppercase; display: flex; gap: 8px; align-items: baseline; }
.preview-ch-abox__found b { color: #FFC93D; font-size: 32px; }
.preview-ch-abox__value { display: grid; place-items: center; height: 80px; width: 100%;
  font-weight: 600; font-size: 52px; line-height: 1; text-align: center; }
.preview-ch-abox__value > * { grid-area: 1 / 1; }
.preview-ch-ph { color: rgba(255,255,255,.45); }
.preview-ch-abox__rule { position: absolute; left: 60px; right: 60px; bottom: 54px; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(120,190,255,.7), transparent); }
.preview-ch-toggle { display: flex; gap: 8px; }
.preview-ch-toggle button { font: 600 13px 'Rubik', sans-serif; padding: 6px 12px; border-radius: 8px;
  border: 1px solid rgba(255,255,255,.2); background: transparent; color: #cfd6ff; cursor: pointer; }
.preview-ch-toggle button[aria-pressed=true] { background: rgba(255,255,255,.12); color: #fff; }

@keyframes ch-verdict {
  0%   { transform: scale(.994); border-color: transparent;
         box-shadow: inset 0 0 0 4px var(--v), inset 0 0 0 999px color-mix(in srgb, var(--v) 34%, transparent), 0 0 0 0 transparent; }
  30%  { transform: scale(1.012); border-color: transparent;
         box-shadow: inset 0 0 0 4px var(--v), inset 0 0 0 999px color-mix(in srgb, var(--v) 16%, transparent), 0 0 56px 12px color-mix(in srgb, var(--v) 38%, transparent); }
  100% { transform: scale(1); border-color: transparent;
         box-shadow: inset 0 0 0 4px var(--v), inset 0 0 0 999px transparent, 0 0 32px 2px color-mix(in srgb, var(--v) 20%, transparent); }
}
@keyframes ch-verdict-value { from { opacity: 0; transform: translateY(8px); } }
@keyframes ch-verdict-clear {
  0%   { border-color: transparent;
         box-shadow: inset 0 0 0 4px var(--v), 0 0 32px 2px color-mix(in srgb, var(--v) 20%, transparent); }
  100% { border-color: rgba(255,255,255,.2); box-shadow: inset 0 0 0 0 transparent, 0 0 0 0 transparent; }
}
@keyframes ch-clear-old { to { opacity: 0; transform: translateY(-12px); } }
@keyframes ch-clear-new { from { opacity: 0; transform: translateY(8px); } }
`;let mt=null,$a=!1,Ga=[];const Rs=()=>{Ga.forEach(e=>window.clearTimeout(e)),Ga=[]},Ue="THE JUNGLE BOOK",jn="TARZAN",Yn='<span class="preview-ch-ph">Type your answer</span>';function Ms(e,t){mt&&(mt.querySelector(".preview-ch-abox__found b").textContent=e,mt.querySelector(".preview-ch-abox__value").innerHTML=t)}function Jt(e,t){const a=ki,o=[`inset 0 0 0 ${t.ring}px ${a}`];t.flood&&o.push(`inset 0 0 0 999px color-mix(in srgb, ${a} ${t.flood}%, transparent)`),t.glow&&o.push(`0 0 ${t.glow[0]}px ${t.glow[1]}px color-mix(in srgb, ${a} ${t.glow[2]}%, transparent)`),e.innerHTML=`<div style="width:100%;display:grid;place-items:center;padding:14px 0">
    <div style="width:180px;height:74px;border-radius:12px;box-sizing:border-box;background:rgba(0,0,0,.8);
      border:1px solid rgba(255,255,255,${t.border??0});box-shadow:${o.join(",")};transform:scale(${t.scale??1});
      display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#fff;
      font-family:'Rubik',sans-serif">
      <span style="font:700 9px 'Roboto Condensed',sans-serif;text-transform:uppercase">Correct <b style="color:#FFC93D">${t.found}</b></span>
      <span style="display:grid;place-items:center;font-weight:600;font-size:14px;height:18px">${t.value}</span>
    </div></div>`}const _i={id:"ch-answer-verdict",title:"Answer Box Verdict",game:"The Chase",description:"The Cash Builder's Answer Box carries the verdict: a 4px green (correct) or red (incorrect) ring arrives with a flood and a glow, holds while the round waits, and — when the next question comes up — drains back into the panel's own 1px border while the last answer lifts away and the placeholder rises into its place. The controls drive that clear; the arrival plays first at its fixed 560ms.",detail:`
    <p><strong>Why the clear exists.</strong> The layer is rebuilt when the question changes, so the verdict class simply disappeared: the green ring went out in one frame, the answer was replaced in the same frame, and the change read as a glitch rather than as the next question.</p>
    <p><strong>Arrive (fixed, ${wo}ms, cubic-bezier(${yo})).</strong> 0%: ring 4px, flood 34%, no glow, scale .994. 30%: flood 16%, glow 56px / spread 12 at 38%, scale 1.012. 100%: ring 4px stays, flood 0, glow 32px / spread 2 at 20%, scale 1. The answer rises 8px and fades in over 420ms. On a wrong answer the text changes to the correct one, which is why it animates at all.</p>
    <p><strong>Clear (the controls, default 440ms, Material Standard).</strong> Ring 4px → 0 and the panel's 1px Border/White 20 fades back in under it, so there is never a moment with no edge. Glow 32/2 at 20% → 0. Old answer: opacity 1 → 0, translateY 0 → −12px, first 55% of the clear, ease-in. Placeholder: opacity 0 → 1, translateY 8 → 0, from 36% for 64%, ease-out. The two overlap, so the panel is never empty.</p>
    <p><strong>What does not move.</strong> The CORRECT n/9 counter: it was updated when the verdict arrived and the clear has nothing to report. No scale on the clear: a panel that shrinks reads as dismissed, and this one stays.</p>
    <p><strong>Cut short.</strong> A key pressed during the clear ends it at once and shows what is being typed; it is not replayed per keystroke. A Pass has no verdict colour, so it has nothing to clear.</p>
    <p><strong>Colours.</strong> Correct <code>TV/Game UI/Green 1</code>; incorrect <code>TV/Game UI/Red 1</code> (#FF0000 — the component's own Incorrect stroke; Red 2 reads brown at 4px). The ring is an inset shadow, not the border, so the content does not move 3px when it appears.</p>`,defaults:{duration:440,easingId:"material"},frames:[{label:"Typed",sublabel:"1px border · answer typed",render:e=>Jt(e,{ring:0,border:.2,value:Ue,found:"1/9"})},{label:"Verdict in",sublabel:"arrive 30% · ring 4 · flood 16% · glow 56/12 · scale 1.012",render:e=>Jt(e,{ring:4,flood:16,glow:[20,4,38],value:Ue,found:"2/9",scale:1.012})},{label:"Held",sublabel:"ring 4 · glow 32/2 at 20% · counter updated",render:e=>Jt(e,{ring:4,glow:[12,1,20],value:Ue,found:"2/9"})},{label:"Clearing",sublabel:"clear 50% · ring 2 · border back · answer −7px, fading",render:e=>Jt(e,{ring:2,border:.1,glow:[6,1,10],found:"2/9",value:`<span style="grid-area:1/1;opacity:.1;transform:translateY(-3px)">${Ue}</span><span style="grid-area:1/1;opacity:.25;color:rgba(255,255,255,.45);transform:translateY(2px)">Type your answer</span>`})},{label:"Next question",sublabel:"clear 100% · 1px border · placeholder",render:e=>Jt(e,{ring:0,border:.2,found:"2/9",value:'<span style="color:rgba(255,255,255,.45)">Type your answer</span>'})}],render(e){F("css-ch-answer-verdict",Un),e.innerHTML=`
      <div class="preview-ch-stage">
        <div class="preview-ch-abox">
          <span class="preview-ch-abox__found">Correct <b>1/9</b></span>
          <span class="preview-ch-abox__value">${Ue}</span>
          <span class="preview-ch-abox__rule"></span>
        </div>
        <div class="preview-ch-toggle">
          <button type="button" data-v="right" aria-pressed="true">Correct</button>
          <button type="button" data-v="wrong" aria-pressed="false">Incorrect</button>
        </div>
      </div>`,mt=e.querySelector(".preview-ch-abox");const t=Array.from(e.querySelectorAll("[data-v]"));return t.forEach(a=>a.addEventListener("click",()=>{$a=a.dataset.v==="wrong",t.forEach(o=>o.setAttribute("aria-pressed",String(o===a))),xo&&_i.play(xo)})),()=>{Rs(),e.innerHTML="",mt=null}},play(e){xo=e;const{duration:t,easing:a}=e;if(!mt)return;Rs();const o=mt,r=()=>o.querySelector(".preview-ch-abox__value");o.style.animation="none",o.classList.toggle("is-wrong",$a),Ms("1/9",$a?jn:Ue),o.offsetWidth,Ga.push(window.setTimeout(()=>{Ms($a?"1/9":"2/9",`<span style="animation:ch-verdict-value 420ms cubic-bezier(${yo}) both">${Ue}</span>`),o.style.animation=`ch-verdict ${wo}ms cubic-bezier(${yo}) both`},Fs)),Ga.push(window.setTimeout(()=>{o.style.animation="none",o.offsetWidth,o.style.animation=`ch-verdict-clear ${t}ms ${G(a.bezier)} both`,r().innerHTML=`<span style="animation:ch-clear-old ${Math.round(t*Es)}ms cubic-bezier(.4,0,1,1) both">${Ue}</span><span style="animation:ch-clear-new ${Math.round(t*Is)}ms cubic-bezier(.2,.8,.2,1) ${Math.round(t*Ls)}ms both">${Yn}</span>`},Fs+wo+Gn))},snippets({duration:e,easing:t}){const a=G(t.bezier),o=Math.round(e*Es),r=Math.round(e*Ls),s=Math.round(e*Is),i=es(t),d=n=>(n/1e3).toFixed(3);return{web:`/* AnswerBox.css -- the verdict clears when the next question comes up.
   .is-clearing + .was-right / .was-wrong go on the panel for ${e}ms,
   and the value holds the old answer and the placeholder in one grid cell. */
.answer-box.was-right { --v: var(--tv-game-ui-green-1); }
.answer-box.was-wrong { --v: var(--tv-game-ui-red-1); }
.answer-box.is-clearing { animation: verdict-clear ${e}ms ${a} both; }
@keyframes verdict-clear {
  from { border-color: transparent;
         box-shadow: inset 0 0 0 4px var(--v), 0 0 32px 2px color-mix(in srgb, var(--v) 20%, transparent); }
  to   { border-color: var(--tv-border-white-20);
         box-shadow: inset 0 0 0 0 transparent, 0 0 0 0 transparent; }
}
.answer-box__swap { display: grid; place-items: center; }
.answer-box__swap > * { grid-area: 1 / 1; }
.answer-box__old { animation: clear-old ${o}ms cubic-bezier(.4, 0, 1, 1) both; }
.answer-box__new { animation: clear-new ${s}ms cubic-bezier(.2, .8, .2, 1) ${r}ms both; }
@keyframes clear-old { to { opacity: 0; transform: translateY(-12px); } }
@keyframes clear-new { from { opacity: 0; transform: translateY(8px); } }`,android:`// AnswerBox.kt -- verdict clear on question change (Jetpack Compose)
${Cn(t)}
val clear = remember { Animatable(0f) }        // 0 = verdict shown, 1 = cleared
LaunchedEffect(questionId) {
    clear.snapTo(0f)
    clear.animateTo(1f, tween(${e}, easing = easing))
}
val t = clear.value
val ring = lerp(4.dp, 0.dp, t)
val borderAlpha = t                             // the 1dp Border/White 20 comes back under the ring
val glowAlpha = 0.20f * (1f - t)
// old answer: first ${o}ms; placeholder: from ${r}ms for ${s}ms
val oldT = (t * ${e}f / ${o}f).coerceIn(0f, 1f)
val newT = ((t * ${e}f - ${r}f) / ${s}f).coerceIn(0f, 1f)
Box(
    Modifier
        .border(1.dp, BorderWhite20.copy(alpha = 0.20f * borderAlpha), RoundedCornerShape(RadiusL))
        .border(ring, verdictColor, RoundedCornerShape(RadiusL))
        .shadow(32.dp, RoundedCornerShape(RadiusL), ambientColor = verdictColor.copy(alpha = glowAlpha))
) {
    Text(previousAnswer, Modifier.graphicsLayer { alpha = 1f - oldT; translationY = -12.dp.toPx() * oldT })
    Text("Type your answer", Modifier.graphicsLayer { alpha = newT; translationY = 8.dp.toPx() * (1f - newT) })
}`,ios:`// AnswerBox.swift -- verdict clear on question change (SwiftUI)
@State private var cleared = false
@State private var showNew = false

RoundedRectangle(cornerRadius: radiusL)
    .strokeBorder(verdictColor, lineWidth: cleared ? 0 : 4)
    .overlay(RoundedRectangle(cornerRadius: radiusL).strokeBorder(Color.white.opacity(cleared ? 0.2 : 0), lineWidth: 1))
    .shadow(color: verdictColor.opacity(cleared ? 0 : 0.2), radius: 16)
ZStack {
    Text(previousAnswer).opacity(cleared ? 0 : 1).offset(y: cleared ? -12 : 0)
        .animation(.timingCurve(0.4, 0, 1, 1, duration: ${d(o)}), value: cleared)
    Text("Type your answer").opacity(showNew ? 1 : 0).offset(y: showNew ? 0 : 8)
        .animation(.timingCurve(0.2, 0.8, 0.2, 1, duration: ${d(s)}).delay(${d(r)}), value: showNew)
}
.onChange(of: questionId) { _ in
    cleared = false; showNew = false
    withAnimation(.timingCurve(${t.bezier.join(", ")}, duration: ${d(e)})) { cleared = true }
    showNew = true
}`,roku:`' AnswerBox.xml -- verdict clear on question change (SceneGraph)
' ${i.note||"Easing: "+i.name+"."}
<ParallelAnimation id="verdictClear">
  <Animation duration="${d(e)}" easeFunction="${i.name}">
    <FloatFieldInterpolator key="[0, 1]" keyValue="[1, 0]" fieldToInterp="verdictRing.opacity" />
    <FloatFieldInterpolator key="[0, 1]" keyValue="[1, 0]" fieldToInterp="verdictGlow.opacity" />
    <FloatFieldInterpolator key="[0, 1]" keyValue="[0, 1]" fieldToInterp="panelBorder.opacity" />
  </Animation>
  <Animation duration="${d(o)}" easeFunction="inQuad">
    <FloatFieldInterpolator key="[0, 1]" keyValue="[1, 0]" fieldToInterp="oldAnswer.opacity" />
    <Vector2DFieldInterpolator key="[0, 1]" keyValue="[[0, 0], [0, -12]]" fieldToInterp="oldAnswer.translation" />
  </Animation>
  <Animation duration="${d(s)}" delay="${d(r)}" easeFunction="outCubic">
    <FloatFieldInterpolator key="[0, 1]" keyValue="[0, 1]" fieldToInterp="placeholder.opacity" />
    <Vector2DFieldInterpolator key="[0, 1]" keyValue="[[0, 8], [0, 0]]" fieldToInterp="placeholder.translation" />
  </Animation>
</ParallelAnimation>

' On the question change:
sub onQuestionChanged()
  m.top.findNode("oldAnswer").text = m.lastAnswer
  m.top.findNode("verdictClear").control = "start"
end sub
' verdictRing is a 9-patch 4px ring tinted Green 1 / Red 1; panelBorder the 1px Border/White 20.`}},pmTicket:()=>`Title: The Chase — Answer Box verdict clears with an animation on the next question

Trigger: The next Cash Builder question opens while the Answer Box shows a Correct (green) or Incorrect (red) verdict.

Visual behavior:
- The 4px verdict ring thins to 0 and the panel's own 1px Border/White 20 fades back in under it; the outer glow (32px, 20%) fades out.
- The previous answer fades out moving up 12px; "Type your answer" fades in from 8px below. They overlap — the panel is never empty.
- The CORRECT n/9 counter does not change during the clear.
- A Pass (no verdict colour) has nothing to clear and shows the placeholder directly.
- A key pressed during the clear ends it immediately and shows the typed text.

Timings:
- Clear: 440ms, cubic-bezier(0.4, 0, 0.2, 1).
- Old answer: 0–240ms, cubic-bezier(0.4, 0, 1, 1).
- Placeholder: 160–440ms, cubic-bezier(0.2, 0.8, 0.2, 1).
- (Verdict arrival, already built: 560ms, cubic-bezier(0.2, 0.8, 0.2, 1).)

Acceptance criteria:
- At no frame between questions does the panel show no border, or neither text.
- The verdict colour is never visible after 440ms from the question change.
- Panel size and position do not change during the clear (no layout shift, no scale).
- Correct uses TV/Game UI/Green 1, Incorrect TV/Game UI/Red 1.`};let xo=null;const Kn=`
.preview-cs-flash-stage {
  position: relative;
  width: 100%; height: 220px;
  background: linear-gradient(135deg, #1a1f2e 0%, #06080d 100%);
  border-radius: 12px;
  overflow: hidden;
}
.preview-cs-flash-stage__label {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Rubik', 'Helvetica Neue', Arial, sans-serif;
  color: rgba(255,255,255,0.5);
  font-size: 14px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.preview-cs-flash {
  position: absolute; inset: 0;
  background: rgba(220, 30, 30, 0.4);
  opacity: 0;
  pointer-events: none;
}
@keyframes cs-flash {
  0%   { opacity: 1; }
  100% { opacity: 0; }
}
`;let St=null;const Xn={id:"wl-wrong-flash",title:"Wrong Flash",game:"Win/Lose",usedIn:["Card Sharks","Match Game"],description:"Full-screen red flash that briefly washes over the player view when the user picks the wrong answer. Single one-shot opacity ramp from 1 → 0, no movement.",defaults:{duration:600,easingId:"ease-out"},render(e){return F("css-wl-wrong-flash",Kn),e.innerHTML=`
      <div class="preview-cs-flash-stage">
        <div class="preview-cs-flash-stage__label">player view (mocked)</div>
        <div class="preview-cs-flash"></div>
      </div>
    `,St=e.querySelector(".preview-cs-flash"),()=>{e.innerHTML="",St=null}},play({duration:e,easing:t}){St&&(St.style.animation="none",St.offsetWidth,St.style.animation=`cs-flash ${e}ms ${G(t.bezier)} forwards`)},frames:[{label:"Idle",sublabel:"no overlay",render:e=>{e.innerHTML=`
          <div style="
            width:100%;height:64px;
            background:linear-gradient(135deg,#1a1f2e 0%,#06080d 100%);
            border-radius:6px;display:flex;align-items:center;justify-content:center;
            color:rgba(255,255,255,0.4);font-family:ui-monospace,Menlo,monospace;font-size:10px;
          ">no flash</div>
        `}},{label:"Peak",sublabel:"0% · opacity 1 · #DC1E1E66",render:e=>{e.innerHTML=`
          <div style="
            width:100%;height:64px;
            background:rgba(220,30,30,0.4);
            border-radius:6px;
          "></div>
        `}},{label:"Mid",sublabel:"50% · opacity .5",render:e=>{e.innerHTML=`
          <div style="
            width:100%;height:64px;
            background:rgba(220,30,30,0.2);
            border-radius:6px;
          "></div>
        `}},{label:"Settled",sublabel:"100% · opacity 0",render:e=>{e.innerHTML='<div class="frame-ghost">overlay invisible</div>'}}],snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=(e/1e3).toFixed(2);return{web:`/* CardSharksOverlay.css */
@keyframes cs-flash {
  0%   { opacity: 1; }
  100% { opacity: 0; }
}

.cs-overlay__flash {
  position: absolute;
  inset: 0;
  background: rgba(220, 30, 30, 0.4);
  animation: cs-flash ${e}ms ${G(t.bezier)} forwards;
  z-index: 51;
  pointer-events: none;
}

/* Mount with a key={questionNumber} so React remounts the node every
   time a new wrong answer happens — animation replays on each mount. */`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay

@Composable
fun WrongFlash(trigger: Int) {
    var alpha by remember { mutableStateOf(0f) }
    LaunchedEffect(trigger) {
        if (trigger == 0) return@LaunchedEffect
        alpha = 1f
        val anim = Animatable(1f)
        anim.animateTo(0f, tween(${e}, easing = CubicBezierEasing(${a.toFixed(2)}f, ${o.toFixed(2)}f, ${r.toFixed(2)}f, ${s.toFixed(2)}f)))
        alpha = anim.value
    }
    Box(
        Modifier
            .fillMaxSize()
            .background(Color(0xFFDC1E1E).copy(alpha = 0.4f * alpha))
    )
}`,ios:`// SwiftUI — tvOS
import SwiftUI

struct WrongFlash: View {
    let trigger: Int
    @State private var alpha: Double = 0
    var body: some View {
        Color.red.opacity(0.4 * alpha)
            .ignoresSafeArea()
            .allowsHitTesting(false)
            .onChange(of: trigger) { _ in
                alpha = 1
                withAnimation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${i})) {
                    alpha = 0
                }
            }
    }
}`,roku:`<!-- Roku SceneGraph — components/WrongFlash.xml -->
<component name="WrongFlash" extends="Group">
  <interface>
    <field id="trigger" type="integer" alwaysNotify="true" onChange="onTriggerChange" />
  </interface>

  <children>
    <Rectangle id="flash" color="0xDC1E1E66" width="1920" height="1080" opacity="0" />
    <Animation id="flashAnim" duration="${i}" easeFunction="outQuad" repeat="false">
      <FloatFieldInterpolator
        fieldToInterp="flash.opacity"
        keyValue="[ 1, 0 ]"
        key="[ 0, 1 ]" />
    </Animation>
  </children>

  <script type="text/brightscript">
    sub onTriggerChange()
      m.top.findNode("flashAnim").control = "start"
    end sub
  <\/script>
</component>`}},pmTicket(){return`Title: Wrong-answer red flash overlay

Trigger: the player submits an incorrect answer in any game (Card Sharks, Family Feud, Match Game).

Visual behavior:
  · A full-screen red layer (RGBA 220,30,30,0.4) fades in instantly and out over 600 ms.
  · The layer sits ABOVE the game UI but is non-interactive (pointer-events: none).
  · Plays exactly once per wrong answer.

Timings:
  · 600 ms total, ease-out (cubic-bezier(0, 0, 0.2, 1)).
  · No delay, no loop.

Acceptance criteria:
  · Animation replays on every distinct wrong answer (remount node by key).
  · The flash must not block touches / D-pad presses.
  · Tonally subdued — strong enough to register peripherally, not aggressive.`}},Qn=40,zs=["#facc15","#22c55e","#3b82f6","#ec4899","#f97316","#a855f7","#06b6d4","#fb7185"],qa=260,$i=5e-4,Bs=1800,Ti="cubic-bezier(0.33, 0.67, 0.67, 1)",Si="cubic-bezier(0.33, 0, 0.67, 0.33)",Ci="cubic-bezier(0.2, 0.6, 0.4, 1)",Jn=`
.preview-confetti-stage {
  position: relative;
  width: 100%; height: ${qa}px;
  background: linear-gradient(135deg, #1a1f2e 0%, #06080d 100%);
  border-radius: 12px;
  overflow: hidden;
}
.preview-confetti-stage__label {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Rubik', 'Helvetica Neue', Arial, sans-serif;
  color: rgba(255,255,255,0.5);
  font-size: 14px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.preview-confetti {
  position: absolute; inset: 0;
  pointer-events: none;
  overflow: hidden;
}

/* Three nested layers so each axis gets its own curve:
   outer = horizontal drift, middle = rise + gravity fall, inner = tumble. */
.preview-confetti__p {
  position: absolute;
  animation: pc-drift calc(var(--tu) + var(--td)) ${Ci} var(--delay) both;
}
.preview-confetti__y {
  display: block;
  animation:
    pc-rise var(--tu) ${Ti}   var(--delay) both,
    pc-fall var(--td) ${Si} calc(var(--delay) + var(--tu)) forwards;
}
.preview-confetti__s {
  display: block;
  border-radius: 2px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  animation:
    pc-pop 120ms linear var(--delay) both,
    pc-spin var(--spin) linear var(--delay) infinite;
}
@keyframes pc-drift { from { transform: translateX(0); }          to { transform: translateX(var(--dx)); } }
@keyframes pc-rise  { from { transform: translateY(0); }          to { transform: translateY(var(--peak)); } }
@keyframes pc-fall  { from { transform: translateY(var(--peak)); } to { transform: translateY(var(--drop)); } }
@keyframes pc-pop   { from { opacity: 0; } to { opacity: 1; } }
@keyframes pc-spin  {
  from { transform: rotate(var(--r0)) rotateX(0deg); }
  to   { transform: rotate(calc(var(--r0) + 360deg * var(--dir))) rotateX(360deg); }
}
`;function Zn(e){const t=$i/(e*e),a=[];for(let o=0;o<Qn;o++){const r=4+Math.random()*92,s=2+Math.random()*12,i=s/100*qa,d=110+Math.random()*120,n=-Math.min(d,qa-i-12),l=i+24,c=Math.sqrt(2*-n/t),p=Math.sqrt(2*(-n+l)/t),m=(r-50)*1.4+(Math.random()-.5)*90,y=5+Math.random()*4,h=o%3===0?"streamer":o%2===0?"rect":"square";a.push({left:r,bottom:s,delay:Math.random()*300*e,dx:m,peak:n,drop:l,tu:c,td:p,spin:(500+Math.random()*700)*e,dir:Math.random()<.5?1:-1,r0:Math.round(Math.random()*360),w:y,h:h==="rect"?y*1.6:h==="streamer"?y*2.4:y,color:zs[o%zs.length]})}return a}let Ta=null;function el(e,t){e.innerHTML=Zn(t).map(a=>`
    <span class="preview-confetti__p" style="
      left:${a.left}%; bottom:${a.bottom}%;
      --dx:${a.dx.toFixed(1)}px; --peak:${a.peak.toFixed(1)}px; --drop:${a.drop.toFixed(1)}px;
      --tu:${Math.round(a.tu)}ms; --td:${Math.round(a.td)}ms; --delay:${Math.round(a.delay)}ms;
      --spin:${Math.round(a.spin)}ms; --dir:${a.dir}; --r0:${a.r0}deg;
    "><span class="preview-confetti__y"><span class="preview-confetti__s" style="
      width:${a.w.toFixed(1)}px; height:${a.h.toFixed(1)}px; background:${a.color};
    "></span></span></span>`).join("")}function Sa(e,t){e.innerHTML=`
    <div style="position:relative;width:100%;height:64px;background:linear-gradient(135deg,#1a1f2e 0%,#06080d 100%);border-radius:6px;overflow:hidden;">
      ${t.map(a=>`<span style="position:absolute;left:${a.l}%;bottom:${a.b}%;width:6px;height:10px;background:${a.c};border-radius:1px;transform:rotate(${a.r}deg);"></span>`).join("")}
    </div>
  `}const tl={id:"wl-confetti-burst",title:"Confetti Burst",game:"Win/Lose",usedIn:["Card Sharks","Match Game"],description:"Celebratory confetti fired from the bottom of the screen on a correct answer. Each piece is tossed up, slows to a stop at its apex, then falls back down under gravity and leaves through the bottom edge while tumbling. Higher tosses hang in the air longer — rise and fall times follow t = √(2h / g).",defaults:{duration:1800,easingId:"ease-out"},slowFactor:2,render(e){return F("css-wl-confetti",Jn),e.innerHTML=`
      <div class="preview-confetti-stage">
        <div class="preview-confetti-stage__label">player view (mocked)</div>
        <div class="preview-confetti"></div>
      </div>
    `,Ta=e.querySelector(".preview-confetti"),()=>{e.innerHTML="",Ta=null}},play({duration:e}){Ta&&el(Ta,e/Bs)},frames:[{label:"Spawn",sublabel:"0 ms · bottom edge · opacity 0 → 1",render:e=>Sa(e,[{l:18,b:6,c:"#facc15",r:10},{l:34,b:10,c:"#22c55e",r:-20},{l:50,b:4,c:"#3b82f6",r:40},{l:66,b:8,c:"#ec4899",r:-60},{l:82,b:5,c:"#f97316",r:15}])},{label:"Rise",sublabel:"ease-out-quad · slowing down",render:e=>Sa(e,[{l:14,b:48,c:"#facc15",r:90},{l:31,b:58,c:"#22c55e",r:-30},{l:50,b:40,c:"#3b82f6",r:180},{l:69,b:62,c:"#ec4899",r:-120},{l:86,b:44,c:"#f97316",r:60},{l:40,b:30,c:"#a855f7",r:-90}])},{label:"Apex",sublabel:"~45% · vertical speed 0",render:e=>Sa(e,[{l:10,b:78,c:"#facc15",r:200},{l:28,b:86,c:"#22c55e",r:-150},{l:48,b:70,c:"#3b82f6",r:300},{l:72,b:88,c:"#ec4899",r:-260},{l:90,b:74,c:"#f97316",r:160},{l:38,b:64,c:"#a855f7",r:-210}])},{label:"Fall",sublabel:"ease-in-quad · gravity · exits bottom",render:e=>Sa(e,[{l:6,b:34,c:"#facc15",r:320},{l:24,b:18,c:"#22c55e",r:-280},{l:46,b:4,c:"#3b82f6",r:420},{l:76,b:26,c:"#ec4899",r:-380},{l:94,b:10,c:"#f97316",r:300},{l:36,b:42,c:"#a855f7",r:-330}])}],snippets({duration:e}){const t=e/Bs,a=$i*1080/qa/(t*t),o=Math.round(a*1e6);return{web:`/* ConfettiBurst.css
   Three nested spans so each axis has its own curve:
     .cf       — horizontal drift (ease-out, air drag)
     .cf__y    — rise (ease-out-quad) then gravity fall (ease-in-quad)
     .cf__spin — the visible piece, tumbling
   Per-particle values come from JS as CSS custom properties. */
.confetti-burst { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 60; }

.cf {
  position: absolute;
  animation: cf-drift calc(var(--tu) + var(--td)) ${Ci} var(--delay) both;
}
.cf__y {
  display: block;
  animation:
    cf-rise var(--tu) ${Ti}   var(--delay) both,
    cf-fall var(--td) ${Si} calc(var(--delay) + var(--tu)) forwards;
}
.cf__spin {
  display: block; border-radius: 2px;
  animation: cf-pop 120ms linear var(--delay) both,
             cf-spin var(--spin) linear var(--delay) infinite;
}
@keyframes cf-drift { from { transform: translateX(0); }          to { transform: translateX(var(--dx)); } }
@keyframes cf-rise  { from { transform: translateY(0); }          to { transform: translateY(var(--peak)); } }
@keyframes cf-fall  { from { transform: translateY(var(--peak)); } to { transform: translateY(var(--drop)); } }
@keyframes cf-pop   { from { opacity: 0; } to { opacity: 1; } }
@keyframes cf-spin  {
  from { transform: rotate(var(--r0)) rotateX(0deg); }
  to   { transform: rotate(calc(var(--r0) + 360deg * var(--dir))) rotateX(360deg); }
}

// ConfettiBurst.ts — seed one particle (1080p stage)
const G = ${a.toFixed(5)};                      // px/ms² (~${o} px/s²)
const rise  = 450 + Math.random() * 450;           // apex height, px
const drop  = spawnY + 80;                          // fall past the bottom edge
const tu    = Math.sqrt(2 * rise / G);              // time to apex
const td    = Math.sqrt(2 * (rise + drop) / G);     // apex → off-screen
el.style.cssText += \`--peak:\${-rise}px; --drop:\${drop}px; --tu:\${tu}ms; --td:\${td}ms;
  --dx:\${(leftPct - 50) * 5 + (Math.random() - .5) * 300}px; --delay:\${Math.random() * ${Math.round(300*t)}}ms;
  --spin:\${${Math.round(500*t)} + Math.random() * ${Math.round(700*t)}}ms; --dir:\${Math.random() < .5 ? 1 : -1}; --r0:\${Math.random() * 360}deg\`;

/* Remount the burst with a key (e.g. questionNumber) to replay it. */`,android:`// Jetpack Compose — Android TV
// Real ballistics per frame: y(t) = v0·t − g·t²/2, x drifts with air drag.
@Composable
fun ConfettiBurst(trigger: Int) {
    val palette = listOf(
        Color(0xFFFACC15), Color(0xFF22C55E), Color(0xFF3B82F6), Color(0xFFEC4899),
        Color(0xFFF97316), Color(0xFFA855F7), Color(0xFF06B6D4), Color(0xFFFB7185),
    )
    val g = ${o}f                                    // px/s²
    val particles = remember(trigger) {
        List(90) {
            val rise = 450f + Random.nextFloat() * 450f    // apex height, px
            Confetto(
                color = palette[it % palette.size],
                x0 = Random.nextFloat(),                    // 0..1 of width
                v0 = sqrt(2f * g * rise),                   // launch speed for that apex
                vx = (Random.nextFloat() - 0.5f) * 600f,
                delay = Random.nextFloat() * ${(.3*t).toFixed(2)}f,
                spin = (Random.nextFloat() - 0.5f) * 1440f,
            )
        }
    }
    var t by remember(trigger) { mutableFloatStateOf(0f) }
    LaunchedEffect(trigger) {
        val start = withFrameNanos { it }
        while (true) withFrameNanos { t = (it - start) / 1e9f }
    }
    Canvas(Modifier.fillMaxSize()) {
        particles.forEach { p ->
            val s = (t - p.delay).coerceAtLeast(0f)
            val y = size.height - (p.v0 * s - g * s * s / 2f)       // up, then down
            if (y > size.height + 40f) return@forEach               // fallen off-screen
            val x = p.x0 * size.width + p.vx * (1f - exp(-1.5f * s)) / 1.5f  // drag
            rotate(p.spin * s, Offset(x, y)) {
                drawRect(p.color, Offset(x - 6f, y - 9f), Size(12f, 18f))
            }
        }
    }
}

data class Confetto(val color: Color, val x0: Float, val v0: Float, val vx: Float, val delay: Float, val spin: Float)`,ios:`// SwiftUI — tvOS
// Same ballistic model: y(t) = v0·t − g·t²/2, x with drag.
struct ConfettiBurst: View {
    let trigger: Int
    private let g: Double = ${o}                       // pt/s²
    @State private var start = Date()
    @State private var pieces: [Confetto] = []

    var body: some View {
        TimelineView(.animation) { timeline in
            Canvas { ctx, size in
                let t = timeline.date.timeIntervalSince(start)
                for p in pieces {
                    let s = max(0, t - p.delay)
                    let y = size.height - (p.v0 * s - g * s * s / 2)
                    guard y < size.height + 40 else { continue }
                    let x = p.x0 * size.width + p.vx * (1 - exp(-1.5 * s)) / 1.5
                    var c = ctx
                    c.translateBy(x: x, y: y)
                    c.rotate(by: .degrees(p.spin * s))
                    c.fill(Path(CGRect(x: -6, y: -9, width: 12, height: 18)), with: .color(p.color))
                }
            }
        }
        .allowsHitTesting(false)
        .onChange(of: trigger) { _ in
            start = Date()
            pieces = (0..<90).map { _ in
                let rise = Double.random(in: 450...900)
                return Confetto(x0: .random(in: 0...1), v0: (2 * g * rise).squareRoot(),
                                vx: .random(in: -300...300), delay: .random(in: 0...${(.3*t).toFixed(2)}),
                                spin: .random(in: -720...720), color: palette.randomElement()!)
            }
        }
    }
}`,roku:`' Roku SceneGraph — ConfettiBurst.brs
' Bake each piece's parabola into a Vector2DFieldInterpolator (9 samples is plenty
' at TV distance) and run it with a LINEAR ease — the curve is in the key points.
sub fire()
  g = ${o}                                   ' px/s²
  for each p in m.pool                           ' ~60 Poster nodes
    rise = 450 + Rnd(0) * 450
    v0 = Sqr(2 * g * rise)
    drop = 1080 - p.translation[1] + 80
    tu = v0 / g
    td = Sqr(2 * (rise + drop) / g)
    total = tu + td
    vx = (Rnd(0) - 0.5) * 600
    keys = [] : vals = []
    for i = 0 to 8
      s = total * i / 8
      keys.push(i / 8)
      vals.push([p.translation[0] + vx * s, p.translation[1] - (v0 * s - g * s * s / 2)])
    end for
    p.anim.duration = total
    p.anim.delay = Rnd(0) * ${(.3*t).toFixed(2)}
    p.move.key = keys : p.move.keyValue = vals
    p.spin.keyValue = [0, (Rnd(0) - 0.5) * 12.6]   ' radians
    p.anim.control = "start"
  end for
end sub`}},pmTicket(){return`Title: Correct-answer confetti burst (toss up, fall with gravity)

Trigger: the player picks the correct answer in any game.

Visual behavior:
  · ~90 confetti pieces launch from random columns along the bottom edge of the screen.
  · Each piece is tossed upward, slows down, stops at its apex (different height per piece), then falls back down, accelerating, and leaves through the bottom edge.
  · Pieces drift outward from the centre while airborne and tumble (spin + flip) the whole time.
  · No fade-out in the air — pieces disappear by falling off-screen.
  · 8 colours, 3 shapes (square, rect 1:1.6, streamer 1:2.4), sizes 7–15 px.

Motion model:
  · Vertical: constant gravity. Rise = ease-out-quad, fall = ease-in-quad (exact parabola).
  · Rise / fall times from height: t = √(2h / g); higher tosses hang longer.
  · Horizontal: ease-out drift (air drag).
  · Per piece: launch delay 0–300 ms, apex 40–85 % of screen height.

Timings:
  · Average flight ≈ 1.8 s (≈ 0.8 s up, ≈ 1 s down); whole burst done in ~2.5 s.

Acceptance criteria:
  · No piece "fades out" mid-air — every piece visibly falls out of frame.
  · Re-spawns on every correct answer (remount the layer by key).
  · No layout reflow; the layer does not block input.`}},Mt=.45,al=`
.preview-app-skel-stage { position: relative; width: 100%; height: 240px; overflow: hidden; border-radius: 12px;
  background: var(--tv-base-dark); padding: 32px; box-sizing: border-box; font-family: 'Rubik', sans-serif; }
.preview-app-skel-stage h4 { margin: 0 0 20px; font-size: 18px; font-weight: 400; color: #fff; }
.preview-app-skel { display: flex; gap: 14px; }
.preview-app-skel__card { width: 200px; flex: none; display: flex; flex-direction: column; gap: 8px; }
.preview-app-skel__img { height: 112px; border-radius: 6px; background: rgb(255 255 255 / .1); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .2); }
.preview-app-skel__bar { height: 12px; border-radius: 2px; background: rgb(255 255 255 / .1); }
@keyframes app-skel-pulse { 0%, 100% { opacity: 1; } 50% { opacity: ${Mt}; } }
@media (prefers-reduced-motion: reduce) { .preview-app-skel { animation: none !important; } }
`,Ca=()=>`<div class="preview-app-skel__card"><div class="preview-app-skel__img"></div>
  <div class="preview-app-skel__bar" style="width:150px"></div><div class="preview-app-skel__bar" style="width:50px"></div></div>`;let Ct=null;const ko=e=>t=>{t.innerHTML=`<div style="height:64px;background:var(--tv-base-dark);border-radius:6px;display:flex;gap:6px;padding:10px;box-sizing:border-box;opacity:1">
    ${[0,1,2].map(()=>`<div style="flex:1;display:flex;flex-direction:column;gap:4px;opacity:${e}">
      <div style="flex:1;border-radius:3px;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)"></div>
      <div style="height:5px;width:75%;border-radius:1px;background:rgba(255,255,255,.1)"></div></div>`).join("")}</div>`},ol={id:"app-skeleton-pulse",title:"Skeleton Pulse",game:"App",usedIn:["Home","Details"],description:"Loading state of a rail: the skeleton cards (225-tall box, a 300 and a 100 bar, all White 10%) breathe together, opacity 1 → .45 → 1, until the data arrives. One animation on the whole group, opacity only -- the cheapest motion a TV can run.",defaults:{duration:1400,easingId:"ease-in-out"},render(e){return F("css-app-skeleton-pulse",al),e.innerHTML=`<div class="preview-app-skel-stage"><h4>Trending Interactive Shows</h4>
      <div class="preview-app-skel">${Ca()}${Ca()}${Ca()}${Ca()}</div></div>`,Ct=e.querySelector(".preview-app-skel"),()=>{e.innerHTML="",Ct=null}},play({duration:e,easing:t}){Ct&&(Ct.style.animation="none",Ct.offsetWidth,Ct.style.animation=`app-skel-pulse ${e}ms ${G(t.bezier)} infinite`)},frames:[{label:"Start",sublabel:"0% · opacity 1",render:ko(1)},{label:"Dim",sublabel:"50% · opacity .45",render:ko(Mt)},{label:"Back",sublabel:"100% · opacity 1 · loops",render:ko(1)}],snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=Math.round(e/2),d=(e/1e3).toFixed(2);return{web:`/* Skeleton.css -- one animation on the group, opacity only */
@keyframes skeleton-pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: ${Mt}; }
}

.rail--loading .rail__cards {          /* the group holding every skeleton card */
  animation: skeleton-pulse ${e}ms ${G(t.bezier)} infinite;
}
.skeleton-card__img { height: 225px; border-radius: 12px;
  background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.2); }
.skeleton-card__bar { height: 24px; border-radius: 4px; background: rgba(255,255,255,.1); }

/* Data arrived: drop .rail--loading (the pulse stops) and fade the real cards in, 200 ms. */
@media (prefers-reduced-motion: reduce) { .rail--loading .rail__cards { animation: none; } }`,android:`// Jetpack Compose — Android TV
import androidx.compose.animation.core.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer

@Composable
fun SkeletonRail(loading: Boolean, content: @Composable () -> Unit) {
    val pulse = rememberInfiniteTransition(label = "skeleton")
    val alpha by pulse.animateFloat(
        initialValue = 1f, targetValue = ${Mt}f,
        animationSpec = infiniteRepeatable(
            tween(${i}, easing = CubicBezierEasing(${a.toFixed(2)}f, ${o.toFixed(2)}f, ${r.toFixed(2)}f, ${s.toFixed(2)}f)),
            RepeatMode.Reverse),
        label = "alpha")
    if (loading) {
        // graphicsLayer: one layer for the whole group, no recomposition per frame
        SkeletonCards(Modifier.graphicsLayer { this.alpha = alpha })
    } else content()
}`,ios:`// SwiftUI — tvOS
import SwiftUI

struct SkeletonRail: View {
    @State private var dim = false
    var body: some View {
        HStack(spacing: 24) { ForEach(0..<5, id: \\.self) { _ in SkeletonCard() } }
            .opacity(dim ? ${Mt} : 1)          // one modifier on the group
            .onAppear {
                withAnimation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${(i/1e3).toFixed(2)})
                    .repeatForever(autoreverses: true)) { dim = true }
            }
    }
}`,roku:`<!-- Roku SceneGraph — components/SkeletonRail.xml -->
<component name="SkeletonRail" extends="Group">
  <children>
    <Group id="cards"><!-- the skeleton Rectangles go here --></Group>
    <Animation id="pulse" duration="${d}" repeat="true" easeFunction="inOutQuad">
      <FloatFieldInterpolator fieldToInterp="cards.opacity"
        key="[ 0, 0.5, 1 ]" keyValue="[ 1, ${Mt}, 1 ]" />
    </Animation>
  </children>
  <script type="text/brightscript">
    sub init()
      m.top.findNode("pulse").control = "start"
    end sub
    ' data arrived: m.top.findNode("pulse").control = "stop" and swap in the real cards
  <\/script>
</component>`}},pmTicket(){return`Title: Skeleton loading pulse for rails (Home, Details)

Trigger: a rail (Trending Interactive Shows on Home, the season's episodes on Details) is waiting for its data.

Visual behavior:
  · Each card is a 400 x 225 box (White 10%, 1 px White 20% border, radius 12) with two bars under it, 300 x 24 and 100 x 24 (White 10%, radius 4), 16 below the box, 4 apart.
  · All skeleton cards of the rail breathe together: opacity 1 → 0.45 → 1, looping.
  · When the data arrives the pulse stops and the real cards fade in.

Timings:
  · One cycle 1400 ms, ease-in-out, infinite.
  · Real cards fade in over 200 ms.

Acceptance criteria:
  · ONE animation on the group that holds the skeleton cards -- not one per card or per bar.
  · Opacity only: no gradient sweep, no blur, no size or position change.
  · Stops (not just hidden) once the content is shown.
  · With reduced motion on, the skeleton is static.`}},ce=e=>{const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild},sl=e=>`font-family:var(--type-${e}-family);font-weight:var(--type-${e}-weight);font-size:var(--type-${e}-size);line-height:var(--type-${e}-line);letter-spacing:var(--type-${e}-tracking);text-transform:var(--type-${e}-case)`;F("css-c-menu",`
.c-menu { height: 1080px; box-sizing: border-box; padding: 96px 0; position: relative;
  display: flex; flex-direction: column; color: var(--tv-base-light); }
.c-menu--collapsed { width: var(--menu-rail); }
.c-menu--expanded  { width: 340px; }
.c-menu__logo { align-self: flex-start; margin-left: 56px; display: flex; }
.c-menu--expanded .c-menu__logo { margin-left: 58px; }
.c-menu__group { padding: 0 32px; display: flex; flex-direction: column; gap: 24px;
  margin-top: 100px; }
.c-menu__foot { padding: 0 32px; margin-top: auto; }
/* Icons are 42 (14010:45625, 2026-10-19; they were 40), so an item is 12 + 42
   + 12 = 66 tall and items sit 90 apart (gap 24). Width stays 96 collapsed: the
   icon is centred in it, so it stays on the rail's centre. 42 divides by 3 --
   720p Roku draws everything at 2/3. */
.c-menu__item { height: 66px; box-sizing: border-box; border-radius: var(--tv-radius-full); opacity: .5;
  display: flex; align-items: center; gap: 8px;
  font-family: var(--type-body-l-family); font-size: 24px; white-space: nowrap; }
.c-menu--collapsed .c-menu__item { width: 96px; padding: 12px 0; justify-content: center; }
.c-menu--expanded .c-menu__item { width: 276px; padding: 12px 32px; }
.c-menu__item > svg { flex: none; }
/* Selected is WHITE, not a blue pill (design, 2026-10-13). The item carries no
   fill at all: being current means being at full strength while everything
   else sits at 50%. The blue is now only the focus ring, which is the thing
   the D-pad moves. */
.c-menu__item.is-selected { opacity: 1; }

.c-overlay { width: var(--menu-ramp-w); height: 1080px; position: relative; overflow: hidden; }
/* The real Home screen the menu sits on, exported from the redesign file in
   TWO pieces -- Background / Show Artwork at 1920, and the content frame at
   1760 from x=160 -- precisely so the frame's OWN collapsed rail is left out
   and this component's rail is the only one drawn. Without real content the
   ramp is invisible on a dark card, and dimming is its whole job. */
.c-overlay__behind { position: absolute; inset: 0; background:
  url('assets/components/home-content.jpg') 160px 0 / 1760px 1080px no-repeat,
  url('assets/components/home-bg.jpg') left top / 1920px 1080px no-repeat,
  var(--tv-base-dark); }
.c-overlay__ramp { position: absolute; inset: 0; background: var(--menu-ramp); }
.c-overlay .c-menu { position: absolute; left: 0; top: 0; }
.c-overlay__label { position: absolute; left: var(--menu-label-x); font-family: var(--type-body-l-family);
  font-size: 24px; color: var(--tv-base-light); opacity: .5; }
.c-overlay__label.is-on { opacity: 1; }
.c-overlay__ring { position: absolute; left: var(--menu-ring-x); top: 246px;
  width: var(--menu-ring-w); height: var(--menu-ring-h);
  border-radius: var(--menu-ring-radius);
  box-shadow: inset 0 0 0 var(--menu-ring-weight) var(--menu-ring-color); }
/* Collapsed until it has focus. The ramp and the labels fade in; the rail does
   not move, which is the whole point of PTV-858. */
.c-overlay--live { outline: none; cursor: pointer; }
.c-overlay--live .c-overlay__ramp { opacity: 0; transition: opacity 220ms ease; }
.c-overlay--live.is-open .c-overlay__ramp { opacity: 1; }
/* A label slides the last few pixels in rather than appearing, so the eye can
   see WHERE it came from -- out of the rail, not from a widening of it. */
.c-overlay--live .c-overlay__label { height: var(--menu-ring-h); display: flex; align-items: center;
  line-height: 1;
  opacity: 0; transform: translateX(-12px);
  transition: opacity 180ms ease, transform 180ms ease; }
.c-overlay--live.is-open .c-overlay__label { opacity: .5; transform: none; }
.c-overlay--live.is-open .c-overlay__label.is-on { opacity: 1; }
.c-overlay--live .c-overlay__ring { opacity: 0;
  transition: opacity 180ms ease, top 160ms cubic-bezier(.2,.7,.3,1); }
.c-overlay--live.is-open .c-overlay__ring { opacity: 1; }
.c-overlay--live:focus-visible { box-shadow: inset 0 0 0 2px var(--accent); }
/* The signed-in foot is Icon / Avatar with Frame (13367:18049), now native at
   the menu's 42: avatar 42, frame 63, glow 105, centred 0.5 left and 0.5 low as
   in the file. All three divide by 3 (720p: 28 / 42 / 70). */
.c-menu__avatar { position: relative; width: 42px; height: 42px; flex: none; }
.c-menu__avatar-pic { position: absolute; inset: 0; border-radius: var(--tv-radius-full); overflow: hidden; }
.c-menu__avatar-pic img { position: absolute; left: -12.64%; top: -12.44%; width: 125.37%; height: 125.37%; max-width: none; }
.c-menu__avatar-glow { position: absolute; left: -32px; top: -31px; width: 105px; height: 105px; object-fit: cover; pointer-events: none; }
.c-menu__avatar-frame { position: absolute; left: -11px; top: -10px; width: 63px; height: 63px; overflow: hidden; pointer-events: none; }
.c-menu__avatar-frame img { position: absolute; max-width: none; }
`);const ss=[{ico:"Home",label:"Home"},{ico:"Search",label:"Search"},{ico:"Leaderboard",label:"Progression"},{ico:"Trophy",label:"Trophies"}],Ai={ico:"Account",label:"Sign In"},ua=(e,t=0,a)=>{const o=(r,s)=>`<div class="c-menu__item${s===t?" is-selected":""}">${Number.isNaN(s)&&a?a:z(r.ico,42)}</div>`;return ce(`<div class="c-menu c-menu--collapsed">
      <div class="c-menu__logo">${il}</div>
      <div class="c-menu__group">${ss.map(o).join("")}</div>
      <div class="c-menu__foot">${o(Ai,NaN)}</div>
    </div>`)},Fi=(e=0)=>ua(!1,e),il='<img src="assets/flows/mark.svg" alt="PlayAlong" style="width:48px;height:50px;display:block">',rl={id:"c-menu",title:"Menu",group:"Navigation",figma:"11561:15402",description:"The rail at 160, the labels that appear beside it, and the ramp that dims the content. Three Figma nodes, one behaviour, on 45 frames.",tokens:{colour:["TV/Base/Dark","TV/Base/Light","TV/Button/Primary","TV/Button/Primary Solid","TV/Focus/Ring Color"],type:["Body/L"]},wide:!0,variants:[{label:"▶ Live — click the rail, then ↑ ↓, OK to select, Esc",el:gl},{label:"Collapsed Menu — 772:7012 · no ramp, this node has none",el:()=>nl(ua(!1,0))},{label:"Overlay — 11561:15402 · the ramp lives here",el:cl},{label:"Overlay · signed in, avatar + frame — 14696:18474 · focus on My profile",el:hl}],notes:["<strong><code>Expanded Menu</code> is 340 wide, not 792.</strong> The 792 belongs to <code>Overlay</code>, which is the <em>collapsed</em> rail with the six labels as loose text beside it over the dimming ramp — so anything reserving 792 for the menu has read the wrong node.","<strong>Only <code>Overlay</code> carries the ramp</strong>, which is why the collapsed variant above is drawn without one. They are shown on the home screen anyway, because a menu drawn on nothing tells you nothing.",'<strong>Both are used, and an earlier note here said otherwise.</strong> It claimed the expanded component "is not what the screen uses". Counted from the file: <code>Expanded Menu</code> is on <strong>14</strong> frames and <code>Overlay</code> on <strong>2</strong>. Two nodes describing one open menu, with the frames split between them. <strong>Worth reconciling in Figma.</strong>',"The rail is the <strong>same 160 wide open or shut</strong> — that is the whole of PTV-858, and why the content never shifts. The live variant is the only way to see it: watch the Home screen behind the ramp stay put.","The ramp is a horizontal gradient, not a flat panel: opaque <code>#040810</code>, <code>rgb(2,5,9)</code> at 80% at 43% of its width, fully transparent at the end. Measured on a device during PTV-858 — content keeps 39.9% of its luminance at x = 450 and 100% from x = 792.","The focus ring is a single 250 × 64 rectangle at x = 47, <strong>one size for every item</strong>, taken from the longest label (<code>Progression</code>, 134 wide). It does not hug its own text — a ring that resized per item would flicker as focus moved, and on a D-pad the moving ring is the only feedback there is.","In the drawn <code>Overlay</code> frame the <strong>ring is on Home but the full-strength label is Trophies</strong> — the labels carry their own opacity and two of them disagree about where focus is. <strong>A file defect</strong>, kept in the drawn variant and corrected in the live one, which has a single focus.","<strong>Selected is white, not a blue pill</strong> (design, 2026-10-13). White is the <strong>selected item only</strong> — the page you are on — <strong>icon and label together</strong>, open or shut; everything else sits at 50%. Focus is the blue ring and nothing else: the item under it stays at 50% until OK selects it. <strong>Figma has caught up</strong> (checked 2026-12-03): all three states of <code>Menu Item</code> (<code>772:6953</code>) carry no fill at all, and <code>State=Focus</code> is the 6px <code>TV/Focus/Ring Color</code> ring and nothing else. It used to fill with the <code>Button/Primary</code> gradient on 60 frames.","<strong>Every menu icon is 42</strong> (14010:45625, 2026-10-19; they were 40), so items are 66 tall and 90 apart, and the foot item ends 96 from the bottom (918). The focus ring stayed 250 × 64, so it is now 2px shorter than the item it marks. In the collapsed rail the foot item is <strong>106 wide where the other five are 96</strong>.","<strong>Signed in, the foot item is the player's avatar</strong> (14696:18474), labelled <em>My profile</em> — lower-case here, <em>My Profile</em> elsewhere. Trophies is the selected page and the ring sits on the foot, its label at 50%. The glyph is <code>Icon / Avatar with Frame</code> (13367:18049), native at the menu's <strong>42</strong>: avatar <strong>42</strong>, frame <strong>63</strong>, glow <strong>105</strong>, centred (0.5 left, 0.5 low) — the glow is a layer of its own, not part of the frame image. All three divide by 3, so a 720p Roku (×2/3) draws them at 28 / 42 / 70. The frame is 1.5× the avatar: its hole is ~67% of its side, where the Roku rule for reward frames says ~56%.","<strong>The redesign’s rail has FIVE items where this one has four</strong>, and the difference is not decided. <code>Collapsed Menu</code> in the redesign file (<code>772:7125</code>) carries five visible <code>Menu Item</code> instances — at y 0, 90, 180, 270 and 360, plus a hidden sixth — over the same pinned foot. This component is read from PTV-858: Home, Search, Progression, Trophies and Sign In. The frames show a <strong>shield between Search and Progression that no spec names</strong>, so it is not added here from a drawing. <strong>Open for the designer and the BA.</strong> This card is the one place the rail is drawn — the Backplate preview scales this component rather than redrawing it — so when the fifth item is settled it is added here and appears everywhere at once.","The screen behind every variant is the real Home screen, captured from the TV Game PoC with its own rail hidden — it is context, not part of the component. On a dark card the ramp would otherwise show nothing at all."]};function nl(e){const t=ce('<div class="c-overlay"><div class="c-overlay__behind"></div></div>');return t.appendChild(e),t}const ll=[["Home",279.5],["Search",369.5],["Legal",459.5],["Progression",549.5],["Trophies",639.5],["Sign In",951.5]],is=e=>e===5?918:246+e*90,dl=e=>e===5?920:is(e);function cl(){const e=ce(`<div class="c-overlay"><div class="c-overlay__behind"></div>
      <div class="c-overlay__ramp"></div></div>`);e.appendChild(ua(!1,NaN));for(const[a,o]of ll){const r=ce(`<span class="c-overlay__label${a==="Trophies"?" is-on":""}" style="height:66px;display:flex;align-items:center;line-height:1">${a}</span>`);r.style.top=`${o-33}px`,e.appendChild(r)}const t=ce('<span class="c-overlay__ring"></span>');return t.style.top="246px",e.appendChild(t),e}const pl=`<span class="c-menu__avatar"><img class="c-menu__avatar-glow" src="assets/trophies/glow-gold.png" alt="">
  <span class="c-menu__avatar-pic"><img src="assets/trophies/stack-stage.png" alt=""></span>
  <span class="c-menu__avatar-frame"><img src="assets/avatars/gold-frame.png" alt="" style="left:-60.44%;top:-16.75%;width:223.98%;height:155.9%"></span></span>`;function hl(){const e=ce(`<div class="c-overlay"><div class="c-overlay__behind"></div>
      <div class="c-overlay__ramp"></div></div>`);e.appendChild(ua(!1,ss.findIndex(a=>a.label==="Trophies"),pl)),["Home","Search","Legal","Progression","Trophies","My profile"].forEach((a,o)=>{const r=ce(`<span class="c-overlay__label${a==="Trophies"?" is-on":""}" style="height:66px;display:flex;align-items:center;line-height:1">${a}</span>`);r.style.top=`${is(o)}px`,e.appendChild(r)});const t=ce('<span class="c-overlay__ring"></span>');return t.style.top="920px",e.appendChild(t),e}function gl(){const e=[...ss,Ai],t=ce(`<div class="c-overlay c-overlay--live" tabindex="0" role="navigation"
      aria-label="Menu"><div class="c-overlay__behind"></div>
      <div class="c-overlay__ramp"></div></div>`),a=ua(!1,0);t.appendChild(a);const o=[...a.querySelectorAll(".c-menu__item")],r=dl,s=e.map((m,y)=>{const h=ce(`<span class="c-overlay__label" style="height:66px">${m.label}</span>`);return h.style.top=`${is(y)}px`,t.appendChild(h),h}),i=ce('<span class="c-overlay__ring"></span>');t.appendChild(i);let d=!1,n=0,l=0;const c=()=>{t.classList.toggle("is-open",d),o.forEach((m,y)=>m.classList.toggle("is-selected",y===l)),s.forEach((m,y)=>m.classList.toggle("is-on",d&&y===l)),i.style.top=`${r(n)}px`},p=m=>{if(m.key==="Enter"&&d)l=n;else if(m.key==="ArrowRight"||m.key==="Enter")d=!0;else if(m.key==="Escape"||m.key==="ArrowLeft")d=!1;else if(m.key==="ArrowDown")d=!0,n=(n+1)%e.length;else if(m.key==="ArrowUp")d=!0,n=(n-1+e.length)%e.length;else return;m.preventDefault(),c()};return t.addEventListener("keydown",p),t.addEventListener("focus",()=>{d=!0,c()}),t.addEventListener("blur",()=>{d=!1,c()}),t.addEventListener("click",()=>t.focus()),c(),t}F("css-c-tabs",`
.c-tabs { display: inline-flex; gap: 24px; }
.c-tabs .c-tab { width: 151px; }
`);const ul={id:"c-tabs",title:"Tabs",group:"Navigation",figma:"867:1808",description:"676 × 56 — four Tabs Items on a 24 gap. It switches seasons on Details and QR against Email on the auth screens.",tokens:{colour:["TV/Button/Secondary","TV/Transparent/White 25","TV/Base/Light","TV/Text/Primary"],type:[]},variants:[{label:"Season 4 selected",el:()=>ce(`<div class="c-tabs">${Te("Season 4","is-selected")}${Te("Season 3")}${Te("Season 2")}${Te("Season 1")}</div>`)},{label:"▶ Live — click a season",el:()=>{const e=ce(`<div class="c-tabs">${Te("Season 4","is-selected")}${Te("Season 3")}${Te("Season 2")}${Te("Season 1")}</div>`);return e.querySelectorAll(".c-tab").forEach(t=>{t.style.cursor="pointer",t.addEventListener("click",()=>{e.querySelectorAll(".c-tab").forEach(a=>a.classList.remove("is-selected")),t.classList.add("is-selected")})}),e}}],notes:["<strong>Every item is 151 wide</strong> although the labels differ — the same longest-label rule as the menu ring. The <code>Tabs Item</code> component on its own hugs its text; the strip overrides it.","The strip has no focus variant. Focus belongs to <code>Tabs Item</code>, which has one, so a focused strip has to come from the item."]};F("css-c-tagrow",`
.c-tagrow { display: flex; gap: 24px; flex-wrap: wrap; }
.c-gtag { height: 42px; box-sizing: border-box; border-radius: var(--tv-radius-s);
  background: var(--tv-button-secondary);
  /* No outline -- the tag has no stroke in the redesign file. */
  border: 0;
  display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px;
  ${sl("label-m")}; text-transform: none; color: var(--tv-base-light); white-space: nowrap; }
.c-gtag > svg { flex: none; }
`);const ml=[["Check","Multiple Choice (A-D)"],["Pad","numeric input"],["Text","Free Text Entry"],["Up/Down","up/down select"],["Mic","voice input"],["Timer","time-limited"]],fl={id:"c-game-type-tags-row",title:"Game Type Tags Row",group:"Content",figma:"473:2980",description:"1408 × 42 — the six input-kind tags a game can carry, shown on rail cards and on Details.",tokens:{colour:["TV/Button/Secondary","TV/Border/White 20","TV/Base/Light"],type:["Label/M"]},wide:!0,variants:[{label:"All six",el:()=>ce(`<div class="c-tagrow">${ml.map(([e,t])=>`<span class="c-gtag">${z(e,24)}${t}</span>`).join("")}</div>`)}],notes:["<strong>The six labels disagree about case</strong>: <em>Multiple Choice (A-D)</em> and <em>Free Text Entry</em> are title case, <em>numeric input</em>, <em>up/down select</em>, <em>voice input</em> and <em>time-limited</em> are lower. All six bind <code>Label/M</code>, which is <code>Rubik Medium 18 CAPS</code> — so the style says caps and not one of them is in caps. <strong>Needs a decision.</strong> Drawn as the file renders them.","The first tag is an instance of <code>Content Tag Type</code>; the other five are <code>Game Type Tag - Variants</code>. <strong>Two different components in one row</strong>, drawing the same thing.","These name what the game asks the player to do — multiple choice, a number, free text, up/down, voice, a clock. They are not the content tags on a rail card."]},A={w:1920,h:1080,plateW:1759,plateX:161,shortTop:472,tallTop:180,heroTop:96,heroShort:466,heroTall:223,plateH:900,railShort:675,railTall:383,inset:160,menuW:160,railHead:36,railGap:32,railPitch:429,cardW:400,cardStill:225,cardTextTop:241,cardTitle:28,cardMeta:24,cardGap:24,cardRadius:15,cardH:297,mask:24},Ps=A.shortTop-A.tallTop,rs=600,ns=rs/A.w,E=e=>Math.round(e*ns),Ei="assets/components/backplate/up.svg",_o=Math.max(2,E(6)),bl=`
.preview-app-bp { position: relative; width: ${rs}px; height: ${E(A.h)}px; overflow: hidden;
  border-radius: 12px; font-family: 'Rubik', sans-serif;
  background: #0A1663 url('assets/redesign/background-midnight-stars.jpg') center / cover no-repeat; }

/* THREE layers, and the order is the whole trick -- taken from the TV Game PoC
   (GameSelectionScreen.css): the hero paints ABOVE the plate, the plate above
   the page, and the rail column above the plate again, so cards sit on the
   blue while the hero's title sweeps over it. */
.preview-app-bp__hero { position: absolute; left: ${E(A.inset)}px; right: ${E(96)}px; top: ${E(A.heroTop)}px;
  z-index: 3; overflow: hidden; }
.preview-app-bp__title { font: 600 ${E(96)}px/0.95 'Rubik'; color: #fff; letter-spacing: -0.04em; margin: 0; }
.preview-app-bp__sub { font: 400 ${E(32)}px/1.3 'Rubik'; color: #C7D2FF; margin: ${E(16)}px 0 0; }

/* The plate is ONE surface anchored to the bottom; only its top edge moves.
   The image is the file's own bowed curve, stretched to the box. */
.preview-app-bp__plate { position: absolute; left: ${E(A.plateX)}px;
  width: ${E(A.plateW)}px; height: ${E(A.plateH)}px; z-index: 1; }
.preview-app-bp__plate img { display: block; width: 100%; height: 100%; }

/* The rails scroll in a clipped column that starts under the plate's top edge.
   The column's own top sits a mask-height ABOVE the first heading and is padded
   back down by the same amount, so the dissolve eats empty space on arrival and
   a rail leaving the top dissolves into the curve instead of being chopped.
   Masking from the heading's own first pixel, which is what this did, simply
   greyed out the word -- at this scale a 24px fade is two thirds of a heading. */
.preview-app-bp__rails { position: absolute; left: ${E(A.inset)-_o}px; right: 0; bottom: 0; z-index: 2;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 ${E(A.mask)}px);
          mask-image: linear-gradient(to bottom, transparent 0, #000 ${E(A.mask)}px); }
.preview-app-bp__scroll { display: flex; flex-direction: column; gap: ${E(A.railPitch-A.railHead-A.railGap-A.cardH)}px;
  padding-top: ${E(A.mask)}px; padding-left: ${_o}px; }
.preview-app-bp__rail { display: flex; flex-direction: column; gap: ${E(A.railGap)}px; }
.preview-app-bp__railname { font: 500 ${E(28)}px/${E(A.railHead)}px 'Rubik'; color: #fff; }
.preview-app-bp__row { display: flex; gap: ${E(A.cardGap)}px; }
.preview-app-bp__card { width: ${E(A.cardW)}px; flex: none; }
.preview-app-bp__still { height: ${E(A.cardStill)}px; border-radius: ${E(A.cardRadius)}px;
  background: rgba(255,255,255,.1); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); }
.preview-app-bp__card.is-focus .preview-app-bp__still { box-shadow: 0 0 0 ${_o}px #4EE1FF; }
.preview-app-bp__ct { margin-top: ${E(A.cardTextTop-A.cardStill)}px;
  font: 500 ${E(24)}px/${E(A.cardTitle)}px 'Rubik'; color: #fff; white-space: nowrap; }
.preview-app-bp__cm { font: 400 ${E(20)}px/${E(A.cardMeta)}px 'Rubik'; color: #B9C4F2; white-space: nowrap; }

/* The Collapsed Menu is the REAL component, scaled -- logo mark, the four
   icons and the pinned foot. It has no panel behind it either: the plate and
   the page run under it. The grey circles on a dark block drawn here before
   were a stand-in for a component this catalog already has. */
.preview-app-bp__menu { position: absolute; left: 0; top: 0; z-index: 4;
  width: ${E(A.menuW)}px; height: ${E(A.h)}px; overflow: hidden; }
.preview-app-bp__menu > .c-menu { transform: scale(${ns}); transform-origin: top left; }
.preview-app-bp__tag { position: absolute; right: ${E(96)}px; top: ${E(40)}px; z-index: 4;
  font: 500 ${E(24)}px/1 'Rubik'; color: #8D9BE0; letter-spacing: .04em; text-transform: uppercase; }
@media (prefers-reduced-motion: reduce) {
  .preview-app-bp__plate, .preview-app-bp__hero, .preview-app-bp__rails,
  .preview-app-bp__scroll { transition: none !important; }
}
`;let nt=null,At=null,Ft=null,Et=null,Aa=[],Fa=null,Ds=[],je=0;const Oa=["Trending Interactive Shows","Watch More","Family Feud"],Po=[0,1,2,3,4],vl="Family Feud",wl="S2 E4 • Human Weed Whacker • 45m";let $o="";function yl(){return $o||($o=Fi(0).outerHTML),$o}function Os(){Ds.forEach(clearTimeout),Ds=[]}const la=e=>({plateTop:E(e?A.tallTop:A.shortTop),heroH:E(e?A.heroTall:A.heroShort),railTop:E((e?A.railTall:A.railShort)-A.mask)}),Li=E(A.railPitch);function Ea(e,t,a=!1){return o=>{const s=170/E(A.h),i=rs*s,d=la(!1),n=la(!0),l=la(e),c=a?(d.plateTop+n.plateTop)/2:l.plateTop,p=a?(d.heroH+n.heroH)/2:l.heroH,m=a?(d.railTop+n.railTop)/2:l.railTop,y=-Math.max(0,t-1)*Li*(a?.5:1),h=b=>`${b*s}px`,$=(b,f)=>`
      <div style="display:flex;flex-direction:column;gap:${h(E(A.railGap))}">
        <span style="font:500 ${h(E(28))}/${h(E(A.railHead))} Rubik;color:#fff">${b}</span>
        <div style="display:flex;gap:${h(E(A.cardGap))}">${Po.map(u=>`
          <div style="width:${h(E(A.cardW))};height:${h(E(A.cardStill))};border-radius:${h(E(A.cardRadius))};flex:none;
            background:rgba(255,255,255,.1);${u===0&&f===Math.max(0,t-1)?"box-shadow:0 0 0 2px #4EE1FF":"box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)"}"></div>`).join("")}
        </div></div>`;o.innerHTML=`
      <div style="position:relative;width:${i}px;height:170px;border-radius:6px;overflow:hidden;
                  background:#0A1663 url('assets/redesign/background-midnight-stars.jpg') center / cover no-repeat">
        <div style="position:absolute;left:${h(E(A.plateX))};top:${h(c)};width:${h(E(A.plateW))};
                    height:${h(E(A.plateH))};z-index:1">
          <img src="${Ei}" alt="" style="display:block;width:100%;height:100%"></div>
        <div style="position:absolute;left:${h(E(A.inset))};top:${h(E(A.heroTop))};height:${h(p)};
                    z-index:3;overflow:hidden;font:600 ${h(E(96))}/0.95 Rubik;color:#fff;letter-spacing:-.04em">
          The 1% Club</div>
        <div style="position:absolute;left:0;top:0;width:${h(E(A.menuW))};height:${h(E(A.h))};
                    z-index:4;overflow:hidden">
          <div style="transform:scale(${ns*s});transform-origin:top left">${yl()}</div></div>
        <div style="position:absolute;left:${E(A.inset)*s-2}px;right:0;top:${h(m)};bottom:0;z-index:2;
                    overflow:hidden;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 ${h(E(A.mask))});
                    mask-image:linear-gradient(to bottom,transparent 0,#000 ${h(E(A.mask))})">
          <div style="display:flex;flex-direction:column;padding-top:${h(E(A.mask))};padding-left:2px;
                      gap:${h(E(A.railPitch-A.railHead-A.railGap-A.cardStill))};
                      transform:translateY(${h(y)})">
            ${Oa.map($).join("")}</div></div>
      </div>`}}const xl={id:"app-backplate",title:"Backplate",game:"App",usedIn:["Home","Keep Playing"],description:"The home screen’s surface, and the one piece of behaviour the redesign adds. The blue curve with the gold edge is the boundary between the hero above and the rails below, and <strong>what moves it is where focus is</strong> — not scrolling, and not a page transition. It is <strong>one</strong> surface, 1759 × 900, and only its top edge moves: 472 when the hero has focus, 180 when a rail does. Open <em>How it is built</em> below before building it.",detail:"<p><strong>One surface, not two.</strong> Figma draws Backplate - Default (1759 × 608) and Backplate - Up (1759 × 900) because a static frame cannot animate. They are the same plate lowered and raised — settled by design on 2026-12-02 — so build ONE at 900 and move its top edge. The bottom runs off the screen, which is the only reason the short state measures 608: 1080 − 472.</p><p><strong>It is an exported asset, not a shape.</strong> The edge is a vector 2255 wide bowing across the 1759 box — a filled curve under a 14px stroke carrying a nine-stop gold gradient. A border radius cannot make that bow, and the gold runs ALONG the stroke, not down the box.</p><p><strong>Draw the page behind it.</strong> The fill starts at #0A1663 with <strong>zero opacity</strong>, so the background shows through the left third. With nothing behind it, that third reads as a hole — which is exactly what this preview did until the real background went in.</p><p><strong>Everything is laid out from 160.</strong> The content frame starts there, the collapsed menu is the 160 beside it, and the plate sits at 161 inside the frame.</p><p><strong>The two states.</strong><br>Focus on the hero — plate top <strong>472</strong>, hero <strong>466</strong>, first rail <strong>675</strong>.<br>Focus on a rail — plate top <strong>180</strong>, hero <strong>223</strong>, first rail <strong>383</strong>.</p><p><strong>One curve and one duration, but not one distance.</strong> The plate travels 292, the rail travels 292 with it, the hero travels 243.</p><p><strong>Why the rail is at 675 and not the frames’ 642.</strong> 642 is measured under the shallower Default plate, whose bow bottoms out 166 below its top edge where the Up plate’s bottoms out 218. One surface moves the curve down, so the rail goes down with it.</p><p><strong>Past the first rail the column scrolls, not the screen.</strong> Rail pitch 429: every rail lands in the same place under the curve, and the ones above travel up and under the plate’s edge. The column’s top 24px dissolve so a rail leaving the top is not chopped.</p><p><strong>Stacking, which no frame can show.</strong> Page background → plate → rail cards → hero → menu. The curve sweeps through the hero area while the cards sit on the blue.</p><p><strong>The background swaps too.</strong> Show Artwork behind the hero, Midnight Stars once a rail has focus — and Midnight Stars in both while the page is still a skeleton (17115:21614), there being no artwork to show yet.</p>",defaults:{duration:250,easingId:"ease-out"},slowFactor:4,frames:[{label:"Hero focused",sublabel:`plate 1759 × 608 · top y ${A.shortTop}`,render:Ea(!1,0)},{label:"Mid",sublabel:`plate ${Ps} · rail ${Ps} · hero 243`,render:Ea(!0,1,!0)},{label:"Rail 1 focused",sublabel:`plate 1759 × 900 · top y ${A.tallTop}`,render:Ea(!0,1)},{label:"Rail 3 focused",sublabel:"the rails above have gone under the plate",render:Ea(!0,3)}],render(e){F("css-app-backplate",bl);const t=la(!1),a=(o,r)=>`
      <div class="preview-app-bp__rail">
        <span class="preview-app-bp__railname">${o}</span>
        <div class="preview-app-bp__row">${Po.map(s=>`
          <div class="preview-app-bp__card${r===0&&s===0?" is-focus":""}" data-rail="${r}">
            <div class="preview-app-bp__still"></div>
            <div class="preview-app-bp__ct">${vl}</div>
            <div class="preview-app-bp__cm">${wl}</div>
          </div>`).join("")}</div>
      </div>`;return e.innerHTML=`
      <div class="preview-app-bp">
        <div class="preview-app-bp__plate" style="top:${t.plateTop}px">
          <img src="${Ei}" alt=""></div>
        <div class="preview-app-bp__hero" style="height:${t.heroH}px">
          <p class="preview-app-bp__title">The 1% Club</p>
          <p class="preview-app-bp__sub">S4.E1 · Human Weed Whacker</p>
        </div>
        <div class="preview-app-bp__menu">${Fi(0).outerHTML}</div>
        <div class="preview-app-bp__tag">focus on the hero rail</div>
        <div class="preview-app-bp__rails" style="top:${t.railTop}px">
          <div class="preview-app-bp__scroll">${Oa.map(a).join("")}</div>
        </div>
      </div>`,nt=e.querySelector(".preview-app-bp__plate"),At=e.querySelector(".preview-app-bp__hero"),Fa=e.querySelector(".preview-app-bp__tag"),Ft=e.querySelector(".preview-app-bp__rails"),Et=e.querySelector(".preview-app-bp__scroll"),Aa=Array.from(e.querySelectorAll(".preview-app-bp__card")),je=0,()=>{Os(),e.innerHTML="",nt=At=Fa=Ft=Et=null,Aa=[]}},play({duration:e,easing:t}){if(!nt||!At||!Ft||!Et)return;Os();const a=G(t.bezier);je=(je+1)%(Oa.length+1);const o=je===0,r=la(!o);for(const i of[nt,At,Ft,Et])i.style.transition="none";nt.offsetWidth,nt.style.transition=`top ${e}ms ${a}`,At.style.transition=`height ${e}ms ${a}`,Ft.style.transition=`top ${e}ms ${a}`,Et.style.transition=`transform ${e}ms ${a}`,nt.style.top=`${r.plateTop}px`,At.style.height=`${r.heroH}px`,Ft.style.top=`${r.railTop}px`;const s=Math.max(0,je-1);Et.style.transform=`translateY(${-s*Li}px)`,Aa.forEach(i=>{const d=Number(i.dataset.rail),n=i===Aa[d*Po.length];i.classList.toggle("is-focus",n&&d===Math.max(0,je-1)&&!o||n&&d===0&&o)}),Fa&&(Fa.textContent=o?"focus on the hero rail":`focus on rail ${je} — ${Oa[je-1]}`)},snippets({duration:e,easing:t}){const[a,o,r,s]=t.bezier,i=G(t.bezier),d=(e/1e3).toFixed(2);return{web:`/* Backplate.css -- ONE surface, and it is an ASSET, not a shape.
   The edge is a vector 2255 wide bowing across a 1759 box: a filled curve
   under a 14px stroke carrying a nine-stop gold gradient. It cannot be built
   with border-radius, and it does not stretch -- export it once at
   1759 x 900 (Figma: Backplate - Up, 17014:35048) and move its top edge.
   Figma also has Backplate - Default; it is the SAME surface lowered, and
   drawing both is the bug this page exists to prevent.

   The fill starts at #0A1663 with ZERO opacity on the left, so whatever is
   behind the plate shows through. Draw the page background or the left third
   reads as a hole. */
.home {
  position: relative; width: 1920px; height: 1080px;
  background: url('background-midnight-stars.jpg') center / cover no-repeat #0A1663;
}
.home__menu { position: absolute; left: 0; top: 0; width: 160px; height: 1080px; z-index: 4; }

.backplate {
  position: absolute; left: 161px; top: 472px;   /* top is the ONLY moving number */
  width: 1759px; height: 900px;                  /* fixed; the bottom runs off 1080 */
  background: url('backplate.svg') 0 0 / 100% 100% no-repeat;
  transition: top ${e}ms ${i};
  z-index: 1;                                    /* above the page ... */
}
.hero {
  position: absolute; left: 160px; right: 96px; top: 96px; height: 466px;
  overflow: hidden; z-index: 3;                  /* ... and below the hero */
  transition: height ${e}ms ${i};
}
.rails {
  position: absolute; left: 160px; right: 0; top: 675px; bottom: 0;
  overflow: hidden; z-index: 2;                  /* cards paint ON the plate */
  transition: top ${e}ms ${i};
  /* a rail leaving the top dissolves into the curve instead of being chopped */
  mask-image: linear-gradient(to bottom, transparent 0, #000 24px);
}
.rails__scroll { padding-top: 24px; transition: transform ${e}ms ${i}; }

/* Focus on any rail below the hero. The three numbers are NOT one number. */
.home--rail .backplate { top: 180px; }   /* 292 */
.home--rail .rails     { top: 383px; }   /* 292 -- the rail follows the plate */
.home--rail .hero      { height: 223px; }/* 243 -- the hero does not */

// Backplate.ts -- the trigger is FOCUS, not scroll, and not a page transition
const RAIL_PITCH = 429;                 // 383 -> 812 in the frame
onFocusedRailChanged(i => {
  home.classList.toggle('home--rail', i > 0);          // 0 is the hero rail
  // past the first rail the COLUMN scrolls, so every rail lands in the same
  // place under the curve and the ones above travel up and under its edge
  scroll.style.transform = 'translateY(' + -Math.max(0, i - 1) * RAIL_PITCH + 'px)';
});`,android:`// Jetpack Compose -- Android TV
// One surface, one asset. Export Backplate - Up at 1759 x 900 and put it in
// res/drawable as a VectorDrawable; do NOT rebuild it from a Brush and a
// RoundedCornerShape -- the edge is a bowed path, not a corner radius.
@Composable
fun Home(focusedRail: Int) {
    val tall = focusedRail > 0                       // 0 is the hero rail
    val ez = CubicBezierEasing(${a}f, ${o}f, ${r}f, ${s}f)
    val spec = tween<Dp>(${e}, easing = ez)

    val plateTop by animateDpAsState(if (tall) 180.dp else 472.dp, spec, label = "plateTop")
    val railTop  by animateDpAsState(if (tall) 383.dp else 675.dp, spec, label = "railTop")
    val heroH    by animateDpAsState(if (tall) 223.dp else 466.dp, spec, label = "heroH")

    Box(Modifier.fillMaxSize()) {
        // the plate's fill is transparent on the left: the page has to be drawn
        Image(painterResource(R.drawable.bg_midnight_stars), null,
              Modifier.fillMaxSize(), contentScale = ContentScale.Crop)
        Image(                                        // the plate itself
            painterResource(R.drawable.backplate),    // 1759 x 900, never stretched
            contentDescription = null,
            modifier = Modifier.offset(x = 161.dp, y = plateTop).size(1759.dp, 900.dp).zIndex(1f)
        )
        Rails(Modifier.offset(x = 160.dp, y = railTop).zIndex(2f))   // cards on the plate
        Hero(Modifier.offset(x = 160.dp, y = 96.dp).height(heroH).zIndex(3f))
        CollapsedMenu(Modifier.width(160.dp).zIndex(4f))
    }
}`,ios:`// SwiftUI -- Apple TV
struct Home: View {
    let focusedRail: Int
    private var tall: Bool { focusedRail > 0 }        // 0 is the hero rail
    private var plateTop: CGFloat { tall ? 180 : 472 }
    private var railTop:  CGFloat { tall ? 383 : 675 }   // follows the plate, 292
    private var heroH:    CGFloat { tall ? 223 : 466 }   // does not, 243

    var body: some View {
        ZStack(alignment: .topLeading) {
            Image("background-midnight-stars").resizable().scaledToFill()
            Image("backplate")                        // the exported curve, 1759 x 900
                .resizable().frame(width: 1759, height: 900)
                .offset(x: 161, y: plateTop).zIndex(1)
            Rails().offset(x: 160, y: railTop).zIndex(2)
            Hero().frame(height: heroH).offset(x: 160, y: 96).zIndex(3)
            CollapsedMenu().frame(width: 160).zIndex(4)
        }
        .frame(width: 1920, height: 1080)
        .animation(.timingCurve(${a}, ${o}, ${r}, ${s}, duration: ${d}), value: plateTop)
    }
}`,roku:`' Roku SceneGraph -- Backplate.brs
' The plate is a Poster, not a drawn rectangle: export Backplate - Up as a PNG
' at 1759 x 900 (plus 2x for 1080p) and move it. Its SIZE never changes, so
' there is nothing to 9-patch and nothing to regenerate per state.
'
' Draw the page background first. The plate's fill is transparent on its left,
' and on a black Scene that reads as a hole rather than as a surface.
sub onFocusedRailChanged(index as integer)
  tall = index > 0                       ' 0 is the hero rail
  plateTop = 472 : railTop = 675 : heroH = 466
  if tall then plateTop = 180 : railTop = 383 : heroH = 223

  m.plateAnim.keyValue = [ m.plate.translation, [ 161, plateTop ] ]
  m.railAnim.keyValue  = [ m.rails.translation, [ 160, railTop  ] ]
  m.heroAnim.keyValue  = [ [ m.hero.height ],   [ heroH ] ]

  ' one duration and one curve on all three -- that is the requirement
  for each a in [ m.plateAnim, m.railAnim, m.heroAnim ]
    a.duration = ${d}
    a.easeFunction = "outQuad"
    a.control = "start"
  end for
end sub

' Past the first rail the column scrolls instead, 429 per rail, so each rail
' lands in the same place under the curve.
sub scrollTo(index as integer)
  step = index - 1 : if step < 0 then step = 0
  m.scrollAnim.keyValue = [ m.scroll.translation, [ 0, -step * 429 ] ]
  m.scrollAnim.control = "start"
end sub`}},pmTicket(){return`Title: Home — the backplate follows focus (redesign)

Trigger: the focused rail changes. NOT scrolling, and not a page transition.

What it is:
  · ONE surface, 1759 × 900, sitting at x 161 — the content frame starts at 160 and the collapsed menu is the 160 beside it.
  · It is an exported asset, not a shape: the edge is a vector 2255 wide bowing across the 1759 box, a filled curve under a 14 px stroke carrying a nine-stop gold gradient. It cannot be built from a border radius, and it is never stretched or scaled.
  · Figma draws Backplate - Default (608) and Backplate - Up (900) because a static frame cannot animate. They are the same surface lowered and raised — settled by design on 2026-12-02. Build one.
  · Its fill starts at #0A1663 with zero opacity, so the page background has to be drawn behind it or the left third reads as a hole.

Geometry, and the three numbers are not one number:
  · Plate top edge: 472 → 180 (292). The height never changes; the bottom runs off the screen, which is why the short state measures 608 — 1080 − 472.
  · First rail: 675 → 383 (292). It follows the plate, because there is one plate and the curve moves with it.
  · Hero height: 466 → 223 (243). It does NOT travel the plate's distance.
  · Rail pitch 429. Past the first rail the column scrolls instead of the screen, so every rail lands in the same place under the curve and the ones above pass under its edge. The column's top 24 px dissolve so a rail leaving does not get chopped.

Stacking, which no frame can show:
  · Page background < plate < rail cards < hero < menu. The curve sweeps through the hero area and the cards sit on the blue.

Timings:
  · 250 ms, ease out, the same curve and duration on the plate, the rail column and the hero.
  · NO FRAME STATES A DURATION. 250 ms is the TV Game PoC's existing value for the same motion at the old distance (240 px), and it stands until design says otherwise.

Acceptance criteria:
  · The plate moves when focus moves between the hero rail and a rail below, and at no other time.
  · Plate and rail move together: a frame in which the rails have moved and the plate has not is a defect.
  · The plate is never scaled, stretched or cross-faded, and there is never a second plate on screen.
  · The first rail's heading clears the curve in both states.
  · Reduced motion: both states are reachable, with no transition.

Known gaps, both open in the hub:
  · Neither gradient is tokenised — the blue has one primitive of four stops, the gold edge none of nine (D2).
  · Only the home page and Keep Playing draw BOTH states. Missions draws the short one on all four frames and TV Shows only the tall one, so on those the plate is a fixed surface as the file stands. Whether they should take the same focus rule is a new requirement and needs a frame for the second state.`}},Do=[Kr,Qr,un,fn,vn,yn,kn,$n,Sn,En,Mn,Pn,Hn,Wn,_i,Xn,tl,ol,xl],Oo=[{id:"demo-the-chase",title:"The Chase — play-along layer",section:"Demos",src:"chase/",description:"A new game: our interactive layer over a real episode — Series 12 Episode 114, cut to the nine minutes that hold one full loop. The tail of a Cash Builder, the Chaser walking on, then the head-to-head.",detail:"<p><strong>One screen, three rounds, and every piece of it an instance of a component we already have.</strong> The Cash Builder, the Group Run and the Group Run End frames draw the SAME arrangement, which is the thing to understand: they differ only in what is filled in. Positions below are measured in the frames, not arranged here.</p><p><strong>0,0 — Score Box</strong> (<code>Score Box / Type=Timer</code>), flush into the corner, 418 wide.<br /><strong>96,97 — the question</strong>, Roboto Condensed Medium 48/48 across 1728.<br /><strong>98,188 — your run of answers</strong>, 826 × 712, holding <code>Answer Option</code> rows 758 × 76 on a 94 pitch.<br /><strong>947,188 — Answer Box</strong> (<code>Answer Box / Type=Default</code>) and <strong>947,529 — Keyboard</strong>.<br /><strong>715,848 — CORRECT! / WRONG!</strong>, Roboto Medium 36/64, over the keyboard as the frames have it.<br /><strong>96,61 — Status Box</strong>, the full 1728, at the round end and through the head-to-head.<br /><strong>327,913 — the Group Run bar</strong>, 1266 × 88 split into one segment per question.</p><p>In the head-to-head the broadcast draws the three options itself — no <code>VSC1_*</code> frame carries an option list. Our layer adds a marker over the show’s own bar (444 × 88 at y 929, x 307 / 738 / 1169), the player’s answer on a plate at 745,713, a social-proof card at 60,282, and the Status Box.</p>",controls:[{keys:"← →",does:"move the marker along the show’s own option bar"},{keys:"Enter",does:"lock in — Your Answer, the verdict and the tally appear"},{keys:"Next question",does:"jump to the next head-to-head"}],notes:["<strong>Two layers were invented and are gone.</strong> The first build put the question top left and three <code>Answer Option</code> rows bottom left — an arrangement nobody drew. The second copied <code>VSC1_C06</code>’s hand-drawn 346-wide <em>CORRECT ANSWERS</em> plate into the corner, which added a piece of interface the product has no component for. The system has exactly two places for a score and the Group Run frames use both as instances: <code>Score Box</code> flush at 0,0, and <code>Status Box</code> across the full width. The two numbers belong in the Status Box — readout, outcome band, readout — which is the shape that component already is.","<strong>The verdict card went with it.</strong> <code>VSC1_C05</code> draws a 202 × 201 CORRECT!/WRONG! card at 60,67; the Status Box band now says the same thing, and the two collided. One outcome, one place for it. The social-proof card at 60,282 stays — it is the one thing on that side the band cannot say.","<strong>Where the frames hand-draw a rectangle a component covers, the component wins.</strong> The Cash Builder frames put money and a clock at y 937 as bare rectangles; the Group Run frames of the same screen place a real <code>Score Box</code> instance at 0,0 instead. Taking the instance also settles the question text: Rubik 56/68 at y 73 ran under the Score Box, so it is now the Group Run’s own Roboto Condensed Medium 48/48 at y 97, and the three rounds agree.","<strong>The episode was transcribed</strong> (transcribe.so, 9 min, $0.15), which settled what guessing could not. The Cash Builder is a TYPED, open-answer round: the host reads all nine questions aloud and gives each answer. Of the head-to-head data guessed before, four of six <code>contestant</code> flags were wrong, one option list was wrong outright, and the timings were out by up to twenty seconds. Three Cash Builder questions appear verbatim in the Figma frames, so the transcript and the designer’s own frames agree.","<strong>The Cash Builder pauses the picture</strong> while the player types. Nine questions in sixty-five seconds is nobody’s typing speed, and pausing is the product’s own mechanic — the brief’s north star subtracts it as <code>pause_duration</code>.","<strong>Still not the episode’s</strong>, and flagged in <code>questions.ts</code>: “N of your friends” (invented in the frames too), the ninth Cash Builder answer (the round times out before the host gives it), and <code>accept</code>, a string match standing in for the product’s AI answer validation.","<strong>Open for design:</strong> the frames’ money plate reads <code>$</code> and the episode says pounds — £ here. Five fills in the frames are outside the system (<code>#121212</code>, <code>#272727</code>, <code>#424242</code>, <code>#80E368</code>, <code>#A3A3A3</code>); the nearest tokens are used. And the marker is green in both <code>VSC1_C05</code> (correct) and <code>W05</code> (wrong, on the player’s own answer) — taken as marking the correct option.","<code>?q=1</code>…<code>?q=6</code> with <code>?a=B</code> opens a settled head-to-head; <code>?cb=5&amp;typed=Jack&amp;submit=1</code> a settled Cash Builder; <code>?t=200</code> opens at a second.","<strong>Not built yet:</strong> the Group Run, Playback and the Final Chase. The screen is the one above and the frames are read — they need a second cut, from the 36th minute."],flow:{nodes:[{id:"cb",label:"Cash Builder",sub:"no layer drawn",col:0,row:0},{id:"chaser",label:"Chaser walks on",sub:"tally only",col:1,row:0},{id:"q",label:"Question",sub:"the SHOW draws A/B/C",col:2,row:0},{id:"pick",label:"Marker moves",sub:"← → · focus ring",col:3,row:0},{id:"lock",label:"Locked in",sub:"Your Answer: B",col:4,row:0},{id:"right",label:"CORRECT!",sub:"marker turns green",col:5,row:0},{id:"wrong",label:"WRONG",sub:"green stays on the right one",col:5,row:1,state:!0},{id:"cbq",label:"Typed round in the frames",sub:"Answer Box + Keyboard",col:0,row:1,state:!0}],edges:[{from:"cb",to:"chaser",label:"0:00"},{from:"chaser",to:"q"},{from:"q",to:"pick"},{from:"pick",to:"lock",label:"Enter"},{from:"lock",to:"right"},{from:"lock",to:"wrong",dashed:!0},{from:"right",to:"q",label:"next"},{from:"cb",to:"cbq",dashed:!0}]}},{id:"demo-stack-it",title:"Stack It — full overlay",section:"Demos",src:"demos/stack-it.html",description:"The whole game loop, playable: answer selection, the timed stacking phase, results and Round Complete. Self-contained build, no backend.",flow:{nodes:[{id:"pick",label:"Choose an answer",sub:"◀ ▶ ▲ ▼",col:0,row:0},{id:"place",label:"Place in a slot",sub:"▲ ▼ free slots",col:1,row:0},{id:"full",label:"Stack full",sub:"choose a block",col:2,row:0},{id:"move",label:"Block picked up",sub:"▲ ▼ move",col:3,row:0},{id:"results",label:"Results",sub:"Your stack revealed",col:2,row:1},{id:"round",label:"Round Complete",sub:"rounds 1–2",col:3,row:1},{id:"game",label:"Game Complete",sub:"after round 3",col:4,row:1},{id:"results-partial",label:"Results",sub:"3 of 6 placed",col:2,row:2,state:!0},{id:"results-empty",label:"Results",sub:"nothing placed",col:2,row:3,state:!0}],edges:[{from:"pick",to:"place",label:"OK"},{from:"place",to:"pick",label:"OK lock · Back"},{from:"place",to:"full",label:"6th auto"},{from:"full",to:"move",label:"OK"},{from:"move",to:"full",label:"OK drop · Back"},{from:"full",to:"results",label:"0:00"},{from:"place",to:"results-partial",label:"0:00",dashed:!0},{from:"pick",to:"results-empty",label:"0:00",dashed:!0},{from:"results",to:"round",label:"3 s · OK"},{from:"round",to:"pick",label:"6 s · OK — next round"},{from:"round",to:"game",label:"round 3"},{from:"game",to:"pick",label:"OK — new game"}]},controls:[{keys:"← → ↑ ↓",does:"Choose an answer"},{keys:"OK / Enter",does:"Move it to the first free slot from the top"},{keys:"↑ ↓ then OK",does:"Move it between free slots, then lock it"},{keys:"Back / Esc",does:"Return it to the list"},{keys:"↑ ↓ + OK",does:"Until the timer runs out: choose a block, OK picks it up, ↑ ↓ moves it, OK drops it"},{keys:"OK",does:"On results / Round Complete: skip ahead"}],actions:[{label:"End timer",run:e=>{var t;return(t=e.stackIt)==null?void 0:t.endTimer()}}],notes:["After the fifth answer the sixth fills the last slot on its own.","If the timer runs out first, Your stack shows the slots left empty with the game's own empty-place mark — the dashed outline a block leaves behind — and no fill; the placed ones are judged as usual. Nothing placed reads <strong>No blocks placed in time</strong>. Both are on the diagram (dashed boxes).","Scoring is 1 point per correct slot in round 1, 2 in round 2, 5 in the final — 10 / 20 / 50 for all six. The running score is on Round Complete.","The contestant's stack is placeholder data.","It already loads <strong>Rubik and Roboto Condensed</strong> — our two families, split the way we split them.","Its colours are its own and do not match the palette yet: <code>#030308</code> where ours is <code>#040810</code>, <code>#FF2A2A</code> where ours is <code>#FF0000</code>. That gap is the point of having it here."]},{id:"demo-classic-concentration",title:"Classic Concentration — PlayAlong overlay",section:"Demos",src:"demos/classic-concentration.html",description:"A new game: the main memory board over a hidden rebus with the answer keyboard and voice input, the 15-tile bonus board against a 50-second clock, and the lightning round with a buzzer. Built from the game UI already in Figma.",flow:{nodes:[{id:"g1-video",label:"Video plays",sub:"contestants pick",col:0,row:0},{id:"g1-pick",label:"Your pick",sub:"25 tiles · two of them",col:1,row:0},{id:"g1-match",label:"Match",sub:"solve? · 5 s",col:2,row:0},{id:"g1-solve",label:"Answer",sub:"keyboard · mic",col:3,row:0},{id:"g1-correct",label:"You Win!",sub:"game 1",col:4,row:0},{id:"g1-nomatch",label:"No match",sub:"back to video",col:1,row:1,state:!0},{id:"g1-wild",label:"WILD",sub:"pairs itself",col:2,row:1,state:!0},{id:"g1-voice",label:"Listening",sub:"voice input",col:3,row:1,state:!0},{id:"g1-wrong",label:"Not quite",sub:"no penalty",col:4,row:1,state:!0},{id:"g1-lost",label:"You Lose!",sub:"contestant first",col:4,row:2,state:!0},{id:"b-ready",label:"Bonus board",sub:"waits for the clock",col:0,row:3},{id:"b-play",label:"Bonus",sub:"15 tiles · 50 s",col:1,row:3},{id:"b-won",label:"You Win!",sub:"all 7 pairs",col:2,row:3},{id:"b-lost",label:"Time’s up",sub:"pairs left",col:2,row:4,state:!0},{id:"g2-lightning",label:"Lightning",sub:"tiles reveal · BUZZ",col:0,row:5},{id:"g2-buzz",label:"Buzzed in",sub:"video paused",col:1,row:5},{id:"g2-correct",label:"You Win!",sub:"game 2",col:2,row:5},{id:"results",label:"Episode results",sub:"4/4 = Spotlight",col:3,row:5},{id:"g2-wrong",label:"Not quite",sub:"buzz again",col:1,row:6,state:!0},{id:"g2-lost",label:"You Lose!",sub:"Rod first",col:2,row:6,state:!0}],edges:[{from:"g1-video",to:"g1-pick",label:"pause"},{from:"g1-pick",to:"g1-match",label:"pair"},{from:"g1-match",to:"g1-solve",label:"Solve"},{from:"g1-solve",to:"g1-correct",label:"right"},{from:"g1-pick",to:"g1-nomatch",label:"no pair",dashed:!0},{from:"g1-pick",to:"g1-wild",label:"WILD",dashed:!0},{from:"g1-solve",to:"g1-voice",label:"Mic",dashed:!0},{from:"g1-solve",to:"g1-wrong",label:"wrong",dashed:!0},{from:"g1-video",to:"g1-lost",label:"solved",dashed:!0},{from:"g1-correct",to:"b-ready",label:"Continue"},{from:"b-ready",to:"b-play",label:"clock"},{from:"b-play",to:"b-won",label:"7 pairs"},{from:"b-play",to:"b-lost",label:"0 s",dashed:!0},{from:"b-won",to:"g2-lightning",label:"Continue"},{from:"g2-lightning",to:"g2-buzz",label:"OK · BUZZ"},{from:"g2-buzz",to:"g2-correct",label:"right"},{from:"g2-buzz",to:"g2-wrong",label:"wrong",dashed:!0},{from:"g2-lightning",to:"g2-lost",label:"Rod solves",dashed:!0},{from:"g2-correct",to:"results",label:"Continue"}]},controls:[{keys:"← → ↑ ↓",does:"Choose a tile / a key / a button"},{keys:"OK / Enter",does:"Turn the tile over, press the key or button, BUZZ in the lightning round"},{keys:"Back / Esc",does:"Put back the first tile of a pair; on the answer screen, Skip"},{keys:"A–Z, Space, Backspace",does:"On the answer screen, a computer keyboard types too"},{keys:"M",does:"Sound on / off (the video and the 5 s beep); remembered across reloads"}],actions:[{label:"Skip to bonus",run:e=>{var t;return(t=e.concentration)==null?void 0:t.skipToBonus()}},{label:"Skip to lightning",run:e=>{var t;return(t=e.concentration)==null?void 0:t.skipToLightning()}},{label:"Sound on / off",run:e=>{var t;return(t=e.concentration)==null?void 0:t.toggleMute()}},{label:"Background · this screen",run:e=>{var t;return(t=e.concentration)==null?void 0:t.downloadBackground()}},{label:"Backgrounds · all screens",run:e=>{var t;return(t=e.concentration)==null?void 0:t.downloadBackgrounds()}}],notes:["<strong>Two modes.</strong> With the episode on the machine (<code>public/demos/local/cc/</code>: <code>episode.mp4</code>, its data and rebus stills — client material, gitignored and stripped from the build) the demo plays the real episode and everything runs off the video clock: the board opens and the video pauses at each televised pick's timecode, the contestants' matches come off your board once the show has played them, the bonus clock follows the host's, the buzzer is live only in the speed-solve window. Without it — this public site — the show is a drawn stand-in and the contestants play a script.","<strong>Only the decision.</strong> The board shows no list of the contestants' picks: the show itself is the record, and you are meant to remember it.","<strong>Main game.</strong> The board opens at each decision point. One pair per turn, even after a match. A match gives exactly 5 s to choose Solve the Puzzle or Keep Watching, with a beep at 1 s. A miss closes the board and the video carries on.","<strong>Answering</strong> hides the board and the rebus (and dims the show behind) — no studying the puzzle once you commit — and has no time limit. The check is Family Feud's (tv-game-poc <code>semanticMatcher</code>): exact or contained, else Levenshtein similarity ≥ 0.7. A wrong answer has no penalty; the next try comes after the next match. The mic uses the browser's speech recogniser where there is one and says so where there isn't.","<strong>WILD</strong> keeps the show's rule: first, it pairs the next tile with its partner; second, it turns over the first tile's partner. <strong>TAKE!</strong> is an ordinary pair — PlayAlong keeps no prizes.","<strong>Bonus.</strong> The board comes up with the show's, the clock starts when the host starts it (50 s and 55 s in the episode), and the board stays until the show's own leaves. Seven car pairs and one car with no partner.","<strong>Lightning.</strong> The BUZZ button is live while the contestants can buzz (in the episode, the speed solve at the end of game 2; in the stand-in, while the show turns pairs over). Buzzing pauses the video and opens the same answer screen; a wrong answer goes back. In the episode game 2 also has ordinary turns before it — the same screens as game 1.","<strong>Results</strong> count the four outcomes the spec tracks; the extra Spotlight needs 4/4. The stand-in has one bonus round, so Bonus 2 needs the episode.","Built from the game UI in the file: the game panel, keyboard, Skip / Mic / Submit row and You Win / You Lose bar of <em>Family Feud - Keyboard Focus</em> (4709:17569) and <em>Round Won / Lost</em>; the tiles use the Answer Option gradient; the bonus clock is Match Game's seconds bar. The buzzer and the tile board are new, in the same style. In the stand-in, both rebuses and all prizes are example content."]},{id:"demo-tv-game-poc",title:"TV Game PoC — Family Feud, Card Sharks, Match Game",section:"Demos",src:"demos/tv-game-poc/index.html",description:"The original proof of concept: full episodes with video, the answer board, strikes and Fast Money. Most of the motion in this catalog was measured from here.",flow:{nodes:[{id:"splash",label:"Splash",sub:"2 s · loader",col:0,row:0},{id:"home",label:"Home",sub:"hero + rails",col:0,row:1},{id:"menu",label:"Menu",sub:"rail · ramp · ring",col:0,row:2},{id:"pages",label:"Search · Profile · Legal",sub:"menu pages",col:0,row:3},{id:"ff",label:"Family Feud",sub:"episode",col:1,row:0},{id:"ff-round",label:"Panel round",sub:"×4 · board + keyboard",col:2,row:0},{id:"ff-complete",label:"Round complete",sub:"Continue · Skip",col:3,row:0},{id:"ff-fm",label:"Fast Money",sub:"2 parts · 40 s a question",col:4,row:0},{id:"ff-end",label:"Match results",col:5,row:0},{id:"fm",label:"Fast Money",sub:"episode",col:1,row:1},{id:"fm-p1",label:"Part 1",sub:"5 questions",col:2,row:1},{id:"fm-p2",label:"Part 2",sub:"target 200",col:3,row:1},{id:"fm-end",label:"Match results",sub:"win · lose",col:4,row:1},{id:"cs",label:"Card Sharks",sub:"episode",col:1,row:2},{id:"cs-answer",label:"Higher or lower?",sub:"▲ Higher · ▼ Lower",col:2,row:2},{id:"cs-locked",label:"Locked",sub:"once only",col:3,row:2,state:!0},{id:"cs-result",label:"Result",sub:"3 s",col:4,row:2},{id:"cs-end",label:"End",sub:"Replay · Back",col:5,row:2},{id:"mg",label:"Match Game",sub:"episode",col:1,row:3},{id:"mg-panel",label:"Panel answer",sub:"keyboard · timer",col:2,row:3},{id:"mg-reveal",label:"Panel reveal",sub:"OK to continue",col:3,row:3},{id:"mg-matchup",label:"Match-up",sub:"▲ ▼ pick one",col:4,row:3},{id:"mg-end",label:"End",sub:"Replay · Back",col:5,row:3},{id:"mg2",label:"Match Game",sub:"Executive Edition",col:1,row:4},{id:"mg2-matchup",label:"Match-up",sub:"15 · 5 s to lock",col:2,row:4},{id:"mg2-end",label:"End",sub:"Replay · Back",col:3,row:4},{id:"pc",label:"The 1% Club",sub:"episode",col:1,row:5},{id:"pc-press",label:"Press OK",sub:"question open",col:2,row:5},{id:"pc-answer",label:"Answer",sub:"keyboard · choices",col:3,row:5},{id:"pc-locked",label:"Locked",sub:"or Time's up",col:4,row:5},{id:"pc-result",label:"Result",sub:"correct · incorrect",col:5,row:5}],edges:[{from:"splash",to:"home",label:"2 s"},{from:"home",to:"menu",label:"◀"},{from:"menu",to:"pages",label:"OK"},{from:"home",to:"ff",label:"OK"},{from:"home",to:"fm"},{from:"home",to:"cs"},{from:"home",to:"mg"},{from:"home",to:"mg2"},{from:"home",to:"pc"},{from:"ff",to:"ff-round",label:"1:19"},{from:"ff-round",to:"ff-complete",label:"all · ✕✕✕"},{from:"ff-complete",to:"ff-fm",label:"after 4"},{from:"ff-fm",to:"ff-end",label:"win · lose"},{from:"fm",to:"fm-p1",label:"0:35"},{from:"fm-p1",to:"fm-p2",label:"Continue"},{from:"fm-p2",to:"fm-end",label:"total"},{from:"cs",to:"cs-answer",label:"3:08"},{from:"cs-answer",to:"cs-locked",label:"▲ / ▼",dashed:!0},{from:"cs-locked",to:"cs-result",label:"time up"},{from:"cs-result",to:"cs-end",label:"×23"},{from:"mg",to:"mg-panel",label:"2:48"},{from:"mg-panel",to:"mg-reveal",label:"Submit"},{from:"mg-reveal",to:"mg-matchup",label:"OK"},{from:"mg-matchup",to:"mg-end",label:"×10"},{from:"mg2",to:"mg2-matchup",label:"0:25"},{from:"mg2-matchup",to:"mg2-end",label:"×15"},{from:"pc",to:"pc-press",label:"4:07"},{from:"pc-press",to:"pc-answer",label:"OK"},{from:"pc-answer",to:"pc-locked",label:"Submit"},{from:"pc-locked",to:"pc-result",label:"reveal"}]},controls:[{keys:"↑ ↓ ← →",does:"Navigate"},{keys:"Enter",does:"Select"},{keys:"Backspace",does:"Back"}],settings:[{key:"audio.videoVolume",label:"Video volume",min:0,max:1,step:.1,fallback:1,format:e=>`${Math.round(e*100)}%`},{key:"audio.sfxVolume",label:"Sound effects",min:0,max:1,step:.1,fallback:.5,format:e=>`${Math.round(e*100)}%`},{key:"playback.roundLeadInSeconds",label:"Round lead-in",min:0,max:15,step:1,fallback:10,format:e=>`${e}s`}],notes:["Built from <code>tv-game-poc</code> into this repository — <code>npm run demo:tv-game-poc</code>. Its own source is untouched.","It was built for a domain root, so it is rebuilt here with a base path; without that every asset 404s under a sub-path.","Video came through <strong>Vercel rewrites</strong> proxying CloudFront, which GitLab Pages cannot do. The six stream prefixes now point straight at CloudFront, which already answers cross-origin.","Three of those six are renamed on CloudFront — <code>/fastmoney/</code> is <code>/fast-money/</code>, <code>/matchgame/</code> is <code>/match-game/</code>, <code>/matchgameep2/</code> is <code>/match-game-andy/</code>. A prefix rule would have 404d.",`Its menu was the <strong>superseded mechanic</strong> — its own CSS said so: <em>"Width animation pushes content right (in flow)."</em> PTV-858 replaced that, so the PoC's SideMenu is <strong>replaced at build time by the catalog's Menu</strong>: same markup, Figma geometry, icons and motion, driven by the PoC's own keys. The rail stays 160 open or shut, the content never shifts, white is the selected page only and focus is the ring. <code>src/shared/menu-ptv858.css</code> holds the numbers both read.`,"It carries 49 MB of images, audio and episode content.","Opens on a 2 s splash with a loader, then the catalogue. The TV-simulation panel is dropped; its settings are the sliders here — they apply live. Sign In is web, not TV, and is shown separately — see <strong>Web — Sign In</strong>."]},{id:"demo-web-sign-in",title:"Web — Sign In",section:"Demos",src:"demos/tv-game-poc/index.html?view=web",description:"The web side of PlayAlong: Sign In and Reset Password. Separate from the TV app — this is where profiles are managed and a TV gets linked.",flow:{nodes:[{id:"signin",label:"Sign In",sub:"email + password",col:0,row:0},{id:"reset",label:"Reset Password",sub:"email",col:1,row:0}],edges:[{from:"signin",to:"reset",label:"Forgot Password?"},{from:"reset",to:"signin",label:"Back"}]},notes:["Same build as the TV Game PoC, opened with <code>?view=web</code>, which renders only the web screens.","There is no backend: Sign In accepts any non-empty pair and stays on the page. Forgot Password opens Reset Password; Back returns."]}],kl="PlayAlong design tokens, exported from the Figma file OTT-TV Design Redesign (8xp07iLM4Idw7I3EwYVLZO) on 2026-12-01. PlayAlong's own format -- DTCG-shaped ($type/$value and {dot.path} aliases) but deliberately NOT DTCG-conformant; the format is specified in ui/design-tokens.md. Owner: Viachaslau Kulbitski (design).",_l={color:{Black:{"20%":{$type:"color",$value:"#00000033"},"25%":{$type:"color",$value:"#00000040"},"40%":{$type:"color",$value:"#00000066"},"50%":{$type:"color",$value:"#00000080"},"70%":{$type:"color",$value:"#000000B2"},"80%":{$type:"color",$value:"#000000CC"},"90%":{$type:"color",$value:"#000000E5"},Base:{$type:"color",$value:"#000000"}},Blue:{200:{$type:"color",$value:"#A7D9F6"},500:{$type:"color",$value:"#0090FF"},900:{$type:"color",$value:"#000CB8"}},Cyan:{400:{$type:"color",$value:"#4EE1FF"}},Gold:{400:{$type:"color",$value:"#FFC93D"}},Green:{300:{$type:"color",$value:"#8CFF4F"},500:{$type:"color",$value:"#00C441"},700:{$type:"color",$value:"#008E11"}},Grey:{200:{$type:"color",$value:"#D1D5DB"},400:{$type:"color",$value:"#94A3B8"},500:{$type:"color",$value:"#6E7277"},600:{$type:"color",$value:"#5C5E65"},800:{$type:"color",$value:"#202228"},900:{$type:"color",$value:"#040810"}},Lavender:{300:{$type:"color",$value:"#C9A7FF"}},Midnight:{100:{$type:"color",$value:"#DFE6FF"},200:{$type:"color",$value:"#C7D2FF"},400:{$type:"color",$value:"#8D9BE0"},500:{$type:"color",$value:"#3550D0"},600:{$type:"color",$value:"#1D34B0"},700:{$type:"color",$value:"#182C9E"},800:{$type:"color",$value:"#13248A"},850:{$type:"color",$value:"#1D2038"},900:{$type:"color",$value:"#0A1663"},950:{$type:"color",$value:"#151629"}},Mint:{500:{$type:"color",$value:"#3DDC84"}},Orange:{500:{$type:"color",$value:"#FF5C40"}},Plum:{900:{$type:"color",$value:"#57053C"}},Red:{500:{$type:"color",$value:"#FF0000"},700:{$type:"color",$value:"#8E0000"},"500 6%":{$type:"color",$value:"#FF00000F"},"600 50%":{$type:"color",$value:"#AA262680"}},Sand:{500:{$type:"color",$value:"#D9A671"}},White:{"10%":{$type:"color",$value:"#FFFFFF1A"},"14%":{$type:"color",$value:"#FFFFFF24"},"16%":{$type:"color",$value:"#FFFFFF29"},"20%":{$type:"color",$value:"#FFFFFF33"},"25%":{$type:"color",$value:"#FFFFFF40"},"50%":{$type:"color",$value:"#FFFFFF80"},"6%":{$type:"color",$value:"#FFFFFF0F"},Base:{$type:"color",$value:"#FFFFFF"}},Yellow:{500:{$type:"color",$value:"#CAA512"}}},font:{family:{Game:{$type:"fontFamily",$value:"Roboto Condensed"},Product:{$type:"fontFamily",$value:"Rubik"}},lineHeight:{16:{$type:"dimension",$value:"16px"},20:{$type:"dimension",$value:"20px"},24:{$type:"dimension",$value:"24px"},28:{$type:"dimension",$value:"28px"},36:{$type:"dimension",$value:"36px"},38:{$type:"dimension",$value:"38px"},39:{$type:"dimension",$value:"39px"},48:{$type:"dimension",$value:"48px"},88:{$type:"dimension",$value:"88px"}},size:{14:{$type:"dimension",$value:"14px",$extensions:{roku:{$value:"15px",why:"14 is not divisible by 3; an HD device scales the layout by 2/3. See ui/design-tokens.md, Platform limits."}}},18:{$type:"dimension",$value:"18px"},20:{$type:"dimension",$value:"20px",$extensions:{roku:{$value:"21px",why:"20 is not divisible by 3; an HD device scales the layout by 2/3. See ui/design-tokens.md, Platform limits."}}},24:{$type:"dimension",$value:"24px"},32:{$type:"dimension",$value:"32px",$extensions:{roku:{$value:"33px",why:"32 is not divisible by 3; an HD device scales the layout by 2/3. See ui/design-tokens.md, Platform limits."}}},36:{$type:"dimension",$value:"36px"},40:{$type:"dimension",$value:"40px",$extensions:{roku:{$value:"42px",why:"40 is not divisible by 3; an HD device scales the layout by 2/3. See ui/design-tokens.md, Platform limits."}}},48:{$type:"dimension",$value:"48px"},64:{$type:"dimension",$value:"64px",$extensions:{roku:{$value:"66px",why:"64 is not divisible by 3; an HD device scales the layout by 2/3. See ui/design-tokens.md, Platform limits."}}},96:{$type:"dimension",$value:"96px"}},weight:{ExtraBold:{$type:"fontWeight",$value:"ExtraBold"},Medium:{$type:"fontWeight",$value:"Medium"},Regular:{$type:"fontWeight",$value:"Regular"},SemiBold:{$type:"fontWeight",$value:"SemiBold"}}}},$l={TV:{Base:{Black:{$type:"color",$value:"{primitives.color.Black.Base}"},Dark:{$type:"color",$value:"{primitives.color.Midnight.900}"},Light:{$type:"color",$value:"{primitives.color.White.Base}"},Neutral:{$type:"color",$value:"{primitives.color.Midnight.800}"}},Border:{"White 20":{$type:"color",$value:"{primitives.color.White.20%}"}},Button:{"Primary Solid":{$type:"color",$value:"{primitives.color.White.Base}"},Secondary:{$type:"color",$value:"{primitives.color.Midnight.600}"}},Focus:{"Ring Color":{$type:"color",$value:"{primitives.color.Cyan.400}"},"Ring Width":{$type:"dimension",$value:"6px"}},"Game UI":{Blue:{$type:"color",$value:"{primitives.color.Blue.500}"},"Blue 2":{$type:"color",$value:"{primitives.color.Blue.200}"},"Green 1":{$type:"color",$value:"{primitives.color.Green.500}"},"Red 1":{$type:"color",$value:"{primitives.color.Red.500}"},"Red 2":{$type:"color",$value:"{primitives.color.Red.700}"},Sand:{$type:"color",$value:"{primitives.color.Sand.500}"},Yellow:{$type:"color",$value:"{primitives.color.Gold.400}"}},Input:{"Background Default":{$type:"color",$value:"{primitives.color.Midnight.950}"},"Background Focused":{$type:"color",$value:"{primitives.color.Midnight.850}"}},Progress:{Track:{$type:"color",$value:"{primitives.color.White.14%}"}},Radius:{Full:{$type:"dimension",$value:"9999px"},L:{$type:"dimension",$value:"30px"},M:{$type:"dimension",$value:"15px"},S:{$type:"dimension",$value:"10px"},XL:{$type:"dimension",$value:"40px"},XS:{$type:"dimension",$value:"5px"}},Surface:{"Game Panel":{$type:"color",$value:"{primitives.color.Black.80%}"},"Game Panel Border":{$type:"color",$value:"{primitives.color.White.20%}"},"Game Panel Padding":{$type:"dimension",$value:"40px"},"Game Panel Radius":{$type:"dimension",$value:"{semantic.TV.Radius.L}"}},Tags:{Mission:{$type:"color",$value:"{primitives.color.Lavender.300}"},Primary:{$type:"color",$value:"{primitives.color.Mint.500}"},Secondary:{$type:"color",$value:"{primitives.color.Plum.900}"}},Text:{Gain:{$type:"color",$value:"{primitives.color.Green.300}"},Muted:{$type:"color",$value:"{primitives.color.Midnight.400}"},Primary:{$type:"color",$value:"{primitives.color.Midnight.200}"},Success:{$type:"color",$value:"{primitives.color.Mint.500}"}},Transparent:{"Dark 20":{$type:"color",$value:"{primitives.color.Black.20%}"},"Dark 25":{$type:"color",$value:"{primitives.color.Black.25%}"},"Dark 40":{$type:"color",$value:"{primitives.color.Black.40%}"},"Dark 50":{$type:"color",$value:"{primitives.color.Black.50%}"},"Dark 70":{$type:"color",$value:"{primitives.color.Black.70%}"},"Dark 80":{$type:"color",$value:"{primitives.color.Black.80%}"},"Dark 90":{$type:"color",$value:"{primitives.color.Black.90%}"},"Red 50":{$type:"color",$value:"{primitives.color.Red.600 50%}"},"White 10":{$type:"color",$value:"{primitives.color.White.10%}"},"White 25":{$type:"color",$value:"{primitives.color.White.25%}"},"White 50":{$type:"color",$value:"{primitives.color.White.50%}"},"White 6":{$type:"color",$value:"{primitives.color.White.6%}"}}},Web:{Base:{Black:{$type:"color",$value:"{primitives.color.Black.Base}"},Dark:{$type:"color",$value:"{primitives.color.Grey.900}"},Light:{$type:"color",$value:"{primitives.color.White.Base}"}},Border:{"White 20":{$type:"color",$value:"{primitives.color.White.20%}"}},Button:{"Primary Solid":{$type:"color",$value:"{primitives.color.Blue.500}"}},Status:{Red:{$type:"color",$value:"{primitives.color.Red.500}"}},Text:{Disabled:{$type:"color",$value:"{primitives.color.Grey.500}"},Primary:{$type:"color",$value:"{primitives.color.White.Base}"}},Transparent:{"Red 6":{$type:"color",$value:"{primitives.color.Red.500 6%}"},"White 10":{$type:"color",$value:"{primitives.color.White.10%}"},"White 16":{$type:"color",$value:"{primitives.color.White.16%}"},"White 25":{$type:"color",$value:"{primitives.color.White.25%}"},"White 6":{$type:"color",$value:"{primitives.color.White.6%}"}}}},Tl={TV:{Background:{Stacked:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"#EDF3FE"},{position:1,color:"#ACCAEB"}],angle:0}}},Button:{Primary:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"{primitives.color.White.Base}"},{position:1,color:"{primitives.color.Midnight.100}"}],angle:90}}},Dimming:{Menu:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"{primitives.color.Midnight.900}"},{position:.433,color:"#050B32CC"},{position:1,color:"#0A166300"}],angle:90}}},"Game UI":{Gold:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"#F2D383"},{position:.053,color:"#49391E"},{position:.174,color:"#BB7424"},{position:.36,color:"#F4CB82"},{position:.63,color:"#FCF9A6"},{position:.75,color:"#BC9E53"},{position:.889,color:"#806F1A"},{position:1,color:"#E6CD77"}],angle:50}}},Loader:{Spin:{$type:"gradient",$value:{type:"angular",stops:[{position:0,color:"{primitives.color.White.Base}"},{position:.176,color:"{primitives.color.White.Base}"},{position:1,color:"#FFFFFF00"}]}},"Spin Dark":{$type:"gradient",$value:{type:"angular",stops:[{position:0,color:"{primitives.color.Black.Base}"},{position:.176,color:"{primitives.color.Black.Base}"},{position:1,color:"#00000000"}]}}},Placeholder:{Grey:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"#FBFBFB"},{position:1,color:"#666666"}],angle:180}},Light:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"{primitives.color.White.Base}"},{position:1,color:"#999999"}],angle:180}}},Scrim:{Card:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"#0A166300"},{position:.808,color:"{primitives.color.Midnight.900}"},{position:1,color:"{primitives.color.Midnight.900}"}],angle:180}},Overlay:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"{primitives.color.Midnight.900}"},{position:.178,color:"{primitives.color.Midnight.900}"},{position:.447,color:"#0A166300"},{position:1,color:"#0A166300"}],angle:90}}},Status:{Failure:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"{primitives.color.Red.700}"},{position:1,color:"#380000"}],angle:180}},Purple:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"#422DFF"},{position:1,color:"#ACACAC"}],angle:180}},"Round Complete":{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"#002FFF00"},{position:.505,color:"#002FFF"},{position:1,color:"#002FFF00"}],angle:90}},Success:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"{primitives.color.Green.700}"},{position:1,color:"#053800"}],angle:180}},Wait:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"#0056C6"},{position:1,color:"#001462"}],angle:180}},"You Lose!":{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"#8E000000"},{position:.505,color:"{primitives.color.Red.700}"},{position:1,color:"#8E000000"}],angle:90}},"You Win!":{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"#008E0E00"},{position:.505,color:"#008E0E"},{position:1,color:"#008E0E00"}],angle:90}}}},Web:{Button:{Primary:{$type:"gradient",$value:{type:"linear",stops:[{position:0,color:"{primitives.color.Blue.500}"},{position:1,color:"#0022AB"}],angle:90}}}}},Sl={Body:{L:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Regular}",fontSize:"{primitives.font.size.24}",lineHeight:"{primitives.font.lineHeight.39}",letterSpacing:{unit:"percent",value:0},textCase:"ORIGINAL"}},"L Tight":{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Regular}",fontSize:"{primitives.font.size.24}",lineHeight:"{primitives.font.lineHeight.24}",letterSpacing:{unit:"percent",value:0},textCase:"ORIGINAL"}},M:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Regular}",fontSize:"{primitives.font.size.20}",lineHeight:"{primitives.font.lineHeight.24}",letterSpacing:{unit:"percent",value:0},textCase:"ORIGINAL"}}},Diagram:{Mono:{$type:"typography",$value:{fontFamily:"JetBrains Mono",fontWeight:"{primitives.font.weight.Regular}",fontSize:"{primitives.font.size.32}",lineHeight:"{primitives.font.lineHeight.36}",letterSpacing:{unit:"percent",value:0},textCase:"ORIGINAL"}}},Display:{L:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Medium}",fontSize:"{primitives.font.size.64}",lineHeight:"{primitives.font.lineHeight.88}",letterSpacing:{unit:"percent",value:-4},textCase:"ORIGINAL"}},"L Bold":{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"Bold",fontSize:"{primitives.font.size.64}",lineHeight:"56px",letterSpacing:{unit:"percent",value:0},textCase:"ORIGINAL"}},M:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Medium}",fontSize:"{primitives.font.size.48}",lineHeight:"{primitives.font.lineHeight.48}",letterSpacing:{unit:"percent",value:2},textCase:"ORIGINAL"}},XL:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.SemiBold}",fontSize:"{primitives.font.size.96}",lineHeight:"{primitives.font.lineHeight.88}",letterSpacing:{unit:"percent",value:-4},textCase:"ORIGINAL"}}},Game:{L:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Game}",fontWeight:"{primitives.font.weight.Medium}",fontSize:"{primitives.font.size.48}",lineHeight:"{primitives.font.lineHeight.48}",letterSpacing:{unit:"percent",value:0},textCase:"ORIGINAL"}},M:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Game}",fontWeight:"{primitives.font.weight.ExtraBold}",fontSize:"{primitives.font.size.40}",lineHeight:"{primitives.font.lineHeight.38}",letterSpacing:{unit:"percent",value:0},textCase:"UPPER"}},S:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Game}",fontWeight:"{primitives.font.weight.SemiBold}",fontSize:"{primitives.font.size.32}",lineHeight:"{primitives.font.lineHeight.38}",letterSpacing:{unit:"percent",value:0},textCase:"UPPER"}}},Heading:{L:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Medium}",fontSize:"{primitives.font.size.36}",lineHeight:"{primitives.font.lineHeight.38}",letterSpacing:{unit:"percent",value:0},textCase:"ORIGINAL"}},"L CAPS":{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Medium}",fontSize:"{primitives.font.size.36}",lineHeight:"{primitives.font.lineHeight.38}",letterSpacing:{unit:"percent",value:0},textCase:"UPPER"}},M:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Regular}",fontSize:"{primitives.font.size.32}",lineHeight:"{primitives.font.lineHeight.36}",letterSpacing:{unit:"percent",value:0},textCase:"ORIGINAL"}},"M CAPS":{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Medium}",fontSize:"{primitives.font.size.32}",lineHeight:"{primitives.font.lineHeight.36}",letterSpacing:{unit:"percent",value:0},textCase:"UPPER"}},S:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Medium}",fontSize:"{primitives.font.size.24}",lineHeight:"{primitives.font.lineHeight.28}",letterSpacing:{unit:"percent",value:0},textCase:"ORIGINAL"}},"S CAPS":{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Medium}",fontSize:"{primitives.font.size.24}",lineHeight:"{primitives.font.lineHeight.28}",letterSpacing:{unit:"percent",value:0},textCase:"UPPER"}}},Label:{M:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Medium}",fontSize:"{primitives.font.size.18}",lineHeight:"{primitives.font.lineHeight.20}",letterSpacing:{unit:"pixels",value:0},textCase:"UPPER"}},S:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"{primitives.font.weight.Regular}",fontSize:"{primitives.font.size.14}",lineHeight:"{primitives.font.lineHeight.16}",letterSpacing:{unit:"pixels",value:.3},textCase:"UPPER"}}},Web:{Label:{Primary:{$type:"typography",$value:{fontFamily:"{primitives.font.family.Product}",fontWeight:"Bold",fontSize:"{primitives.font.size.14}",lineHeight:"17px",letterSpacing:{unit:"percent",value:0},textCase:"UPPER"},$description:"Line height is AUTO in Figma, so the style carries no number. This value is measured from rendered text, not read off the style and not guessed."}}}},Dt={$description:kl,primitives:_l,semantic:$l,gradient:Tl,typography:Sl};function*ha(e,t=[]){if(!(!e||typeof e!="object")){if("$value"in e){yield[t,e];return}for(const[a,o]of Object.entries(e))a.startsWith("$")||(yield*ha(o,[...t,a]))}}function ft(e,t=0){if(typeof e!="string"||!e.startsWith("{")||t>10)return String(e);let a=Dt;for(const o of e.slice(1,-1).split("."))a=a==null?void 0:a[o];return ft(a==null?void 0:a.$value,t+1)}const ee=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;");function ls(e,t,a){const o=document.createElement("section");return o.className="card",o.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">${e}</h1>
      <p class="card__desc">Rendered from <code>external/playalong-hub/design-tokens.json</code> — the same file the CSS variables are generated from.</p>
    </div></header>
    <p class="foundation__note">${t}</p>
    ${a}`,o}function Cl(){const e=(a,o,r)=>{const s=[...ha(o)].filter(([,i])=>i.$type==="color").map(([i,d])=>{const n=ft(d.$value),l=r&&typeof d.$value=="string"&&d.$value.startsWith("{")?`<div class="swatch__alias">→ ${ee(d.$value.slice(1,-1).split(".").slice(-2).join("/"))}</div>`:"";return`<div class="swatch" data-token="${ee(i.join("/"))}">
          <div class="swatch__chip" style="background:${n}"></div>
          <div class="swatch__meta">
            <div class="swatch__name">${ee(i.join("/"))}</div>
            <div class="swatch__value">${ee(n)}</div>${l}
          </div></div>`}).join("");return s?`<h2 class="foundation__group-title">${a}</h2><div class="swatches">${s}</div>`:""},t=[...ha(Dt.gradient)].map(([a,o])=>{const r=o.$value,s=l=>`${+(l*100).toFixed(1)}%`,i=r.stops.map(l=>`${l.color} ${s(l.position)}`).join(", "),d=r.type==="angular"?`conic-gradient(from 0deg, ${i})`:`linear-gradient(${r.angle??180}deg, ${i})`,n=r.stops.map(l=>`<li class="swatch__stop">
        <span class="swatch__stop-dot" style="--c:${l.color}"></span>
        <span class="swatch__stop-hex">${ee(l.color)}</span>
        <span class="swatch__stop-pos">${s(l.position)}</span></li>`).join("");return`<div class="swatch" data-token="${ee(a.join("/"))}">
      <div class="swatch__chip" style="background:${d}"></div>
      <div class="swatch__meta"><div class="swatch__name">${ee(a.join("/"))}</div>
      <div class="swatch__value">${r.stops.length} stops · ${r.type}${r.type==="angular"?"":` · ${r.angle??180}°`}</div>
      <ol class="swatch__stops">${n}</ol></div></div>`}).join("");return ls("Colour","Semantic names are what to use. A primitive is the raw value behind one — if you are reaching for <code>Grey/200</code> rather than <code>TV/Text/Primary</code>, the semantic layer is missing a name.",e("Semantic",Dt.semantic,!0)+(t?`<h2 class="foundation__group-title">Gradients</h2><div class="swatches">${t}</div>`:"")+e("Primitives",Dt.primitives,!1))}function Al(){const e=[...ha(Dt.typography)].map(([t,a])=>{const o=a.$value,r=ft(o.fontFamily),s=ft(o.fontSize),i=ft(o.lineHeight),d=String(ft(o.fontWeight)),l={thin:100,extralight:200,light:300,regular:400,normal:400,medium:500,semibold:600,bold:700,extrabold:800,black:900}[d.toLowerCase().replace(/[^a-z]/g,"")]??400,c=o.letterSpacing,p=c.unit==="percent"?`${c.value/100}em`:`${c.value}px`,m=`font-family:'${r}';font-weight:${l};font-size:${s};line-height:${i};letter-spacing:${p};text-transform:${o.textCase==="UPPER"?"uppercase":"none"}`;return`<div class="specimen" data-token="${ee(t.join("/"))}">
      <div class="specimen__meta">
        <div class="specimen__name">${ee(t.join("/"))}</div>
        ${ee(r)} ${ee(d)}<br>${ee(s)} / ${ee(i)} · ${ee(p)}
        ${a.$description?'<br><span style="color:var(--text-muted)">measured</span>':""}
      </div>
      <div class="specimen__sample" style="${m}">Play along. Out loud.</div>
    </div>`}).join("");return ls("Typography","Two families, and the split is the game layer: Rubik is the product, the game screens are Roboto Condensed. Sizes below 24 are supporting text on small elements — nothing load-bearing may live in them.",`<div class="specimens">${e}</div>`)}const To=(e,t,a)=>{if(e.innerHTML="",e.appendChild(t),a){const o=t.querySelector(`[data-token="${CSS.escape(a)}"]`);o&&(o.classList.add("is-hit"),o.scrollIntoView({block:"center",behavior:"smooth"}))}return()=>{}};function Fl(){const e=[...ha(Dt.semantic)].filter(([,s])=>s.$type!=="color").map(([s,i])=>({name:s.join("/"),value:String(ft(i.$value)),desc:i.$description})),t=(s,i)=>{const d=parseFloat(i);return/Radius\/Full/i.test(s)?`<span class="geom__box" style="border-radius:${i};width:140px"></span>`:/Radius/i.test(s)?`<span class="geom__box" style="border-radius:${i}"></span>`:/Width/i.test(s)?`<span class="geom__box" style="box-shadow:0 0 0 ${i} var(--tv-focus-ring-color);margin:${d}px"></span>`:/Padding/i.test(s)?`<span class="geom__box geom__box--pad" style="padding:${i}"><i></i></span>`:'<span class="geom__box"></span>'},a=e.map(s=>`
    <div class="geom" data-token="${ee(s.name)}">
      <div class="geom__meta">
        <div class="geom__name">${ee(s.name)}</div>
        <div class="geom__value">${ee(s.value)}</div>
        ${s.desc?`<div class="geom__desc">${ee(String(s.desc))}</div>`:""}
      </div>
      <div class="geom__demo">${t(s.name,s.value)}</div>
    </div>`).join("");return ls("Geometry","Radius, focus and the one named surface. These are the tokens that are not a colour and not a type style — and the ones a client is most likely to hardcode, because a number looks like a detail.",`<div class="geoms">${a}</div>
    <h2 class="foundation__group-title">The radius scale</h2>
    <p class="foundation__note">Four numbers and Full, and they are not a guess:
      counted across the component library on 2026-10-14, <strong>8 carries 145
      nodes, 12 carries 139, 4 carries 74 and 24 carries 39</strong>, with Full
      already bound on 53. Everything else is one component's own number —
      the Toggle knob at 5, the Reward Track bar at 20, the Strike Box at 10,
      the Stacked answer at 48 — or an avatar circle that should be Full.
      <strong><code>Focus/Ring Radius</code> and <code>Game Panel Radius</code>
      are names on this scale now</strong>, not second copies of 12 and 24.</p>
    <h2 class="foundation__group-title">The game panel, assembled</h2>
    <p class="foundation__note">Four tokens, one surface — and the reason to name
      it: 28 nodes in Figma share exactly this and nothing could check that they
      did. <strong>The padding token is horizontal only</strong>; the vertical
      inset is 40, 24 and 0 on different panels, so it is not a token.</p>
    <div class="geom__panel">
      <div class="geom__panel-box">
        <span class="geom__panel-inner">Answer Box · Attempts Box · the survey board ·
          Higher/Lower · its Note · Card Sharks Question · the in-game Keyboard ·
          Score Box · Status Box · Notification Message</span>
      </div>
    </div>`)}const Vo=[{id:"foundation-colour",title:"Colour",kind:"component",section:"Foundations",badge:{text:"Tokens",tone:"ready"},open:(e,t)=>To(e,Cl(),t)},{id:"foundation-type",title:"Typography",kind:"component",section:"Foundations",badge:{text:"Tokens",tone:"ready"},open:(e,t)=>To(e,Al(),t)},{id:"foundation-geometry",title:"Geometry",kind:"component",section:"Foundations",badge:{text:"Tokens",tone:"ready"},open:(e,t)=>To(e,Fl(),t)}],El={"c-icons":{count:140,frames:["Homepage","Player","Match Game","Family Feud","Account","Leaderboard","Login","Sign Up"],note:"The most-used component in the file by a wide margin."},"c-button":{count:114,frames:["Homepage","Error - Too many attempts","Details","Account","Login","Sign Up","Leaderboard"]},"c-logo":{count:72,frames:["Menu Expanded First Item Focus","Legal","Splash Screen","Account","Login","Sign Up"]},"c-menu-item":{count:60,frames:["Overlay","Homepage","Keep Playing Rail","Loading Page Content","Legal","Account"]},"c-menu":{count:45,frames:["Overlay","Homepage - Played Rail Card","Homepage - Prime Time Card","Keep Playing Rail","Loading Page Content","Magic Remote Menu Item Focus","Legal","Account"],note:"The collapsed rail is on 45 frames; the expanded menu on 14; the Overlay node on 2."},"c-subtract":{count:46,frames:["Overlay","Homepage","Keep Playing Rail","Loading Page Content","Magic Remote Menu Item Focus"],note:"It travels with the collapsed rail — the mark at the top of it."},"c-rail-h":{count:22,frames:["Homepage - Played Rail Card","Homepage - Prime Time Card","Homepage - Prime Time on hero rail","Keep Playing Rail","Firts rail Item Focus","Mid rail Item Focus","Magic Remote Rail Item Focus"]},"c-section-trending":{count:17,frames:["Homepage - Played Rail Card","Homepage - Prime Time Card","Keep Playing Rail","Menu Expanded First Item Focus","Magic Remote Rail Item Focus"]},"c-game-type-tags-row":{count:22,frames:["Homepage - Played Rail Card","Homepage - Prime Time Card","Keep Playing Rail","Mid rail Item Focus","Details"]},"c-game-type-tag":{count:24,frames:["Homepage","Keep Playing Rail","Details","Magic Remote Rail Item Focus"]},"c-tag":{count:33,frames:["Homepage","Keep Playing Rail","Details","Leaderboard","Magic Remote Rail Item Focus"]},"c-dots":{count:14,frames:["Homepage","Keep Playing Rail","Menu Expanded First Item Focus"]},"c-search-item":{count:2,frames:["Frame 2608967","With Prime Time Card"],note:"Search is two frames, and neither is named for it."},"c-search-item-image":{count:2,frames:["Frame 2608967","With Prime Time Card"]},"c-tabs":{count:21,frames:["Details","Login- 6","Login- 12","Session expired","Sign Up - 14","IDEA"]},"c-tabs-item":{count:22,frames:["Details","Login- 6","Session expired","Sign Up - 14"]},"c-video-player-buttons":{count:7,frames:["Player - Default","Player - Rewind","Player - Pause","Player - Thumbnail","Player - Loading","Player - Toggle Focus"]},"c-toggle":{count:7,frames:["Player - Default","Player - Rewind","Player - Pause","Player - Thumbnail","Player - Loading","Player - Toggle Focus"],note:"Every use is in the player. It is the play-along switch, not a settings control."},"c-player-thumbnail":{count:2,frames:["Player - Rewind","Player - Thumbnail"]},"c-box-content":{count:58,frames:["The 1% Club","Match Game","Family Feud","Card Sharks"],note:"The game layer's workhorse — every show uses it."},"c-score-box":{count:37,frames:["Match Game","The 1% Club - Notification","Family Feud","Card Sharks"]},"c-game-keyboard":{count:23,frames:["The 1% Club - Enter Answer","The 1% Club - Typing","The 1% Club - Digit Input","The 1% Club - Letters with Digits","The 1% Club - Coordinate Input","The 1% Club - Multiselect","Match Game","Family Feud - Enter Answer"],note:"Its six kinds exist because The 1% Club asks six different ways."},"c-answer-box":{count:21,frames:["The 1% Club - Enter Answer","The 1% Club - Typing","The 1% Club - Submited","Match Game","Family Feud"]},"c-answer-option":{count:23,frames:["Match Game - 26","Match Game - Celebrity Panel","Family Feud - Enter Answer","Family Feud - Voice","Family Feud - Processing Answer"]},"c-status-box":{count:14,frames:["The 1% Club - Round Complete!","The 1% Club - You Right","The 1% Club - Incorrect!","Part 1 - Round Complete","Fast Money - You Win","Fast Money - You Lose","Family Feud - Round Complete"]},"c-answer-options":{count:17,frames:["Family Feud - Enter Answer","Family Feud - Voice","Family Feud - Processing Answer","Part 1 - Fast Money","Part 2 - Fast Money","Fast Money - You Win"],note:"Family Feud only. It is the survey board."},"c-attempts-box":{count:11,frames:["Family Feud - Enter Answer","Family Feud - Voice","Family Feud - Round Complete","Family Feud - Round Lost","Family Feud - Round Won"],note:"Family Feud only."},"c-attempt":{count:9,frames:["Family Feud - Enter Answer","Family Feud - Voice","Family Feud - Round Complete","Family Feud - Round Lost"]},"c-strike-box":{count:5,frames:["Family Feud - Enter Answer","Family Feud - Voice","Family Feud - Processing Answer","Family Feud - Keyboard Focus"],note:"Family Feud only — three strikes is that show's rule."},"c-higher-lower":{count:11,frames:["Card Sharks - 1"],note:"Card Sharks only, on all eleven of its frames."},"c-card-sharks-question":{count:11,frames:["Card Sharks - 1"],note:"Card Sharks only."},"c-card-box":{count:5,frames:["Card Sharks - 4","Card Sharks - 5","Card Sharks - 9","Card Sharks - 10","Card Sharks - 11"]},"c-hl-note":{count:3,frames:["Match Game - 3","Card Sharks - 1","Card Sharks - 4"],note:"Shown once per game, to teach the remote."},"c-higher-lower-button":{count:16,frames:["Match Game - 3","Match Game - 10","Card Sharks - 1","Card Sharks - 2"]},"c-keys":{count:18,frames:["Match Game - 3","Match Game - 10","Card Sharks - 1","Card Sharks - 7"]},"c-notification":{count:1,frames:["The 1% Club - Notification - 1"],note:"One frame in the whole file."},"c-stacked-answer":{count:2,frames:["Stacked - Final - 1","Stacked - Final - 2"]},"c-mic":{count:2,frames:["Family Feud - Voice - 1","Sign Up - 15 - React Native"],note:"Both halves of voice input: answering a question, and dictating an email address."},"c-avatar-tile":{count:9,frames:["Progression screen","Account - 13","Account - 14","Account - 18","Account - 19","Account - 20","Account - 21","Account - 22 - Avatar with Frame","Account - 23"],note:"The avatar picker lives in Account; the Progression screen shows the one that was picked."},"c-avatar-picture":{count:16,frames:["Account - 8","Account - 9","Account - 15","Leaderboard - 23","Leaderboard - 29"]},"c-user-avatar":{count:16,frames:["Account - 8","Account - 9","Account - 15","Leaderboard - 23","Leaderboard - 29"]},"c-reward":{count:7,frames:["Leaderboard - 40","Leaderboard - 41","Leaderboard - 42","Leaderboard - 43","Leaderboard - 44 - Avatars - Sign In","Leaderboard - 45 - Frames with Radio Button","Pending - Roku - 1"],note:"Every one of those frames is the Trophy Cabinet. They are named Leaderboard, which is a different, post-MVP feature."},"c-trophies-thumb":{count:3,frames:["Leaderboard - 43","Leaderboard - 44 - Avatars - Sign In","Leaderboard - 45 - Frames with Radio Button"]},"c-unlocked-counter":{count:8,frames:["Leaderboard - 40","Leaderboard - 41","Leaderboard - 42","Leaderboard - 43","Leaderboard - 44","Leaderboard - 45","Pending - Roku - 1"]},"c-selection-radio":{count:3,frames:["Leaderboard - 42","Leaderboard - 44 - Avatars - First Selected","Leaderboard - 45 - Frames with Radio Button"]},"c-reward-type-icon":{count:4,frames:["Progression screen","Progression screen / Last Reward - In Progress","Pending - Roku - 1","Leaderboard - 44 - Avatars - Sign In"]},"c-avatar-label":{count:4,frames:["Progression screen","Progression screen / Last Reward - In Progress","Pending - Roku - 1","Leaderboard - 44 - Avatars - Sign In"]},"c-reward-track":{count:4,frames:["Progression screen","Progression screen / Last Reward - In Progress","IDEA"]},"c-reward-info-panel":{count:1,frames:["Reward Info Panel (14697:57101)"]},"c-loading":{count:1,frames:["My Progression - Unauthorised - 6"],note:"One frame, and it is the guest's progression screen."},"c-input":{count:24,frames:["Login- 6","Login- 12","Login- 7","Login- 8 - React Native","Login- 1 - Roku","Session expired - 1","Sign Up - 11 (with links)","Sign Up - 12","Sign Up - Roku - 1","Sign Up - Processing"],note:"TV only. The browser screens use Input (Web), which is a different control."},"c-keyboard":{count:9,frames:["Sign Up - 15 - React Native","Login- 8 - React Native","Reset Pass - 3","Account - 9","Frame 2608966","Frame 2608967"]},"c-checkbox-message":{count:2,frames:["Login- 12","Sign Up - Roku - 1 (without links)"],note:"Both uses are Show Password, and one of them is the Roku sign-up."},"c-checkbox":{count:2,frames:["Login- 12","Sign Up - Roku - 1 (without links)"],note:"Only ever inside Checkbox Message — it is never used on its own."},"c-input-messages":{count:6,frames:["Login- 7","Sign Up - 12","Login- 8 - React Native","Account - 15","Account - 16","Roku - Too many attempts"]},"c-input-web":{count:19,frames:["Login - 1","Login - 2","Sign In - Error - 1","Sign Up - 1","Sign Up - 17","Sign Up - 19","Sign Up - 20","Sign Up - Error - 1","Forgot password - Error - 1","Loading - 1"],note:"The browser flow, which is a separate set of frames from the TV one."},"c-input-field-web":{count:19,frames:["Login - 1","Login - 2","Sign Up - 1","Sign Up - 17","Forgot password - Error - 1"]},"c-reward-unlocked":{count:0,frames:[],note:"Not placed on any frame. The celebration the whole Spotlight loop builds to exists only as a component."},"c-confetti":{count:0,frames:[],note:"Not placed on any frame — the other half of a moment that has no screen."},"c-rail-v":{count:0,frames:[],note:"Not placed on any frame. Every rail in the file is horizontal."},"c-section-watch-more":{count:0,frames:[],note:"Not placed on any frame — it holds the vertical cards, which are also unused."},"c-logo-text":{count:0,frames:[],note:"Not placed on any frame. The plain Logo is on 72."},"c-score-row":{count:0,frames:[],note:"Not placed on any frame. Leaderboards are post-MVP, and this is ahead of them."}},Ll={"2565:2733":{node:"2878:15366",section:"Game UI"},"2565:2734":{node:"3192:14090",section:"Game UI"},"2565:2735":{node:"3192:14123",section:"Game UI"},"2565:2732":{node:"3192:14045",section:"Game UI"},"2565:2667":{node:"3192:14158",section:"Game UI"},"2565:2728":{node:"3192:14192",section:"Game UI"},"3750:15695":{node:"4411:15796",section:"Game UI"},"3608:15061":{node:"3192:14090",section:"Game UI",inside:"Answer Box"},"4689:5985":{node:"3192:14124",section:"Game UI",inside:"Score Box"},"4709:5407":{node:"3192:14158",section:"Game UI",inside:"Attempts Box"},"3750:15653":{node:"4411:15796",section:"Game UI",inside:"Higher/Lower Note"},"276:2415":{node:"1020:7865",section:"Inputs"},"701:11494":{node:"1209:8378",section:"Inputs"},"1209:8405":{node:"1209:8435",section:"Inputs"},"629:1861":{node:"1020:8001",section:"Icons & Tags"},"1021:8565":{node:"1021:8751",section:"Icons & Tags"},"772:6953":{node:"772:7076",section:"Menu",inside:"Collapsed Menu"},"933:7845":{node:"772:7076",section:"Menu",inside:"Collapsed Menu"},"933:7815":{node:"772:7041",section:"Menu",inside:"Expanded Menu"},"7605:8146":{node:"7605:25389",section:"React Native Keyboard"},"629:5141":{node:"1021:9121",section:"Asset Card"},"629:4401":{node:"1021:9207",section:"Asset Card"},"7233:9283":{node:"13976:19040",section:"Forms"},"7909:8736":{node:"13976:19203",section:"Forms"},"10432:15331":{node:"13976:19225",section:"Forms"},"10432:15304":{node:"13976:19248",section:"Forms"},"13305:21383":{node:"13976:19265",section:"Forms"},"867:1808":{node:"13976:19275",section:"Forms"},"596:2669":{node:"13976:19286",section:"Forms"},"10331:31709":{node:"13977:19040",section:"Identity"},"8717:11254":{node:"13977:19101",section:"Identity"},"8408:16678":{node:"13977:19123",section:"Identity"},"13312:22296":{node:"13977:19148",section:"Identity"},"13502:18861":{node:"13977:19161",section:"Identity"},"13301:20807":{node:"13977:19166",section:"Rewards"},"12458:37894":{node:"13977:19328",section:"Rewards"},"11643:15569":{node:"13977:19357",section:"Rewards"},"13550:43488":{node:"13977:19376",section:"Rewards"},"13550:42728":{node:"13977:19386",section:"Rewards"},"9849:13692":{node:"13977:19394",section:"Web"},"9849:13731":{node:"13977:19422",section:"Web"},"8837:11368":{node:"13978:19345",section:"Browse & Player"},"13914:21052":{node:"13978:19435",section:"Browse & Player"},"5022:9521":{node:"13978:19445",section:"Browse & Player"},"473:2980":{node:"13978:19496",section:"Browse & Player"},"5623:18110":{node:"13978:19543",section:"Browse & Player"},"2878:15039":{node:"13978:19574",section:"Browse & Player"},"629:4537":{node:"13978:19581",section:"Browse & Player"},"629:5321":{node:"13978:19632",section:"Browse & Player"},"933:7743":{node:"13978:19764",section:"Browse & Player"},"3752:15760":{node:"13978:19788",section:"Game UI — additions"},"3749:15334":{node:"13978:19807",section:"Game UI — additions"},"3752:30765":{node:"13978:19888",section:"Game UI — additions"},"3752:30723":{node:"13978:19955",section:"Game UI — additions"},"2565:2663":{node:"13978:19974",section:"Game UI — additions"},"6933:11901":{node:"13978:20018",section:"Game UI — additions"},"9437:15313":{node:"13978:20044",section:"Game UI — additions"},"2565:2660":{node:"13978:20056",section:"Game UI — additions"},"11643:38235":{node:"13978:20065",section:"Confetti — artwork, not tokenised"},"11643:39611":{node:"13978:20671",section:"Under review — components that may not be components"},"13523:20837":{node:"13978:20693",section:"Under review — components that may not be components"}},Il="Gd6wyiODkYk46DjaeyqU9o",Ho=e=>`https://www.figma.com/design/${Il}/OTT-TV-Design?node-id=${e.replace(":","-")}`;function Rl(e){const t=Ll[e.figma];return`${t?`<a class="btn" target="_blank" rel="noopener" href="${Ho(t.node)}"
         title="${t.section}${t.inside?` — inside ${t.inside}`:""}">Library${t.inside?" ↗":""}</a>`:""}<a class="btn" target="_blank" rel="noopener" href="${Ho(e.figma)}">Component</a>`}function Ml(e){const t=El[e.id];if(!t)return"";const a=t.count===0?"<strong>Used on no frame at all.</strong>":`Used on <strong>${t.count}</strong> frame${t.count===1?"":"s"}`,o=t.frames.length?`: ${t.frames.map(r=>`<code>${r}</code>`).join(", ")}${t.count>t.frames.length?" …":""}`:"";return`<div class="comp__block comp__block--usage">
      <h2>Where it is used</h2>
      <p class="comp__usage">${a}${o}${t.note?` — ${t.note}`:""}</p>
    </div>`}function zl(e){var n;const t=document.createElement("section");t.className="card";const a=(l,c)=>l.length?l.map(p=>`<a class="token-chip token-chip--${c}" href="#${c==="colour"?"foundation-colour":"foundation-type"}~${p}">${p}</a>`).join(""):'<span class="token-chip token-chip--none">none</span>';t.innerHTML=`
    <header class="card__head">
      <div>
        <h1 class="card__title">${e.title}</h1>
        <p class="card__desc">${e.description}</p>
      </div>
      <span class="card__links">${Rl(e)}</span>
    </header>

    <!-- The design itself, exported from the Figma component. It is the
         reference; everything below it is a rebuild, and any difference
         between the two is a defect in the rebuild, not in the design. -->
    <figure class="card__shot" data-role="shot" hidden>
      <img alt="">
      <figcaption>The component in Figma — the reference this page is checked against.</figcaption>
    </figure>

    ${e.variants.length?`<div data-role="rebuild"${e.renderOnly?" data-render-only":""}>
      <h2 class="card__rebuilt">Rebuilt here</h2>
      <div class="variants variants--${e.ground??"dark"}${e.wide?" variants--wide":""}" data-role="variants"></div>
    </div>`:`<p class="card__pending" data-role="pending">
      This component is shown as the design and is not rebuilt here. Its render
      has not loaded — it may not be exported yet.
      ${e.figma?`<a href="${Ho(e.figma)}" target="_blank" rel="noopener">Open ${e.figma} in Figma</a>.`:""}
    </p>`}

    <div class="comp__meta">
      <div class="comp__block">
        <h2>Colour tokens</h2>
        <div class="token-chips">${a(e.tokens.colour,"colour")}</div>
      </div>
      <div class="comp__block">
        <h2>Type tokens</h2>
        <div class="token-chips">${a(e.tokens.type,"type")}</div>
      </div>
    </div>

    ${Ml(e)}

    ${(n=e.notes)!=null&&n.length?`<div class="comp__block comp__block--notes">
      <h2>Known differences</h2>
      <ul class="demo__notes">${e.notes.map(l=>`<li>${l}</li>`).join("")}</ul>
    </div>`:""}
  `;const o=t.querySelector("[data-role=shot]"),r=t.querySelector("[data-role=rebuild]");if(o&&e.figma){const l=o.querySelector("img"),c=t.querySelector("[data-role=pending]");l.addEventListener("load",()=>{o.hidden=!1,c&&(c.hidden=!0),r!=null&&r.hasAttribute("data-render-only")&&(r.hidden=!0)}),l.src=`assets/figma/${e.figma.replace(":","-")}.png`}const s=t.querySelector("[data-role=variants]");if(!s)return t;for(const l of e.variants){const c=document.createElement("div");c.className="variant";const p=document.createElement("div");p.className="variant__slot";const m=document.createElement("div");m.className="variant__scaler",m.appendChild(l.el()),p.appendChild(m);const y=document.createElement("div");y.className="variant__label",y.textContent=l.label,c.append(p,y),s.appendChild(c)}const i=()=>requestAnimationFrame(()=>Bl(s));i(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(i);for(const l of t.querySelectorAll("img"))l.complete||l.addEventListener("load",i,{once:!0});const d=()=>i();return window.addEventListener("resize",d),t.__destroy=()=>window.removeEventListener("resize",d),t}function Bl(e){var s;const t=[...e.querySelectorAll(".variant__scaler")];if(!t.length)return;for(const i of t)i.style.transform="",i.style.width="",i.style.height="";const a=t.map(i=>i.firstElementChild),o=Math.max(...a.map(i=>i.offsetWidth||0)),r=e.clientWidth-56;o>0&&e.style.setProperty("--variant-basis",`${Math.min(o,r)}px`);for(let i=0;i<t.length;i++){const d=a[i],n=t[i].parentElement,l=d.offsetWidth,c=d.offsetHeight,p=getComputedStyle(n),m=parseFloat(p.paddingLeft)+parseFloat(p.paddingRight),y=parseFloat(p.paddingTop)+parseFloat(p.paddingBottom),h=n.clientWidth-m;if(!l||!c)continue;const $=h>0&&l>h?h/l:1;if($<1){t[i].style.transform=`scale(${$})`,t[i].style.width=`${l}px`,t[i].style.height=`${c}px`,n.style.height=`${Math.ceil(c*$+y)}px`,n.style.alignItems="flex-start",n.style.overflow="hidden";const b=n.nextElementSibling;b&&((s=b.dataset).base??(s.base=b.textContent??""),b.textContent=`${b.dataset.base}  ·  ${l}×${c} at ${Math.round($*100)}%`)}else{n.style.height="",n.style.overflow="",n.style.alignItems="";const b=n.nextElementSibling;b!=null&&b.dataset.base&&(b.textContent=b.dataset.base)}}}const le=e=>{const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild},Ye=e=>`font-family:var(--type-${e}-family);font-weight:var(--type-${e}-weight);font-size:var(--type-${e}-size);line-height:var(--type-${e}-line);letter-spacing:var(--type-${e}-tracking);text-transform:var(--type-${e}-case)`;F("css-c-reward",`

.c-reward { width: 532px; height: 338px; box-sizing: border-box; border-radius: var(--tv-radius-l);
  position: relative; overflow: hidden; }
/* The edge is drawn ABOVE the art, as an overlay: in the file it is an inside
   stroke, so it neither moves the content nor gets covered by the glow. */
.c-reward::after { content: ''; position: absolute; inset: 0; border-radius: inherit;
  pointer-events: none; box-shadow: inset 0 0 0 1px var(--tv-border-white-20); }
.c-reward.is-focus::after, .c-reward.is-selected::after {
  box-shadow: 0 0 0 6px var(--tv-focus-ring-color); }
/* Every position below is measured from the tile's outer edge, as in the file. */
.c-reward__glow { position: absolute; left: 99px; top: -25px; width: 337.781px; height: 337.781px;
  object-fit: cover; display: block; }
.c-reward__glow--title { object-fit: contain; }
.c-reward__crop { position: absolute; width: 200px; height: 200px; overflow: hidden; }
.c-reward__crop img { position: absolute; max-width: none; display: block; }
.c-reward__crop--frame { left: 168px; top: 44px; }
.c-reward__crop--frame img { width: 223.98%; height: 155.9%; left: -60.44%; top: -16.75%; }
.c-reward__crop--avatar { left: 166px; top: 46px; }
.c-reward__crop--avatar.is-at-slot { left: 168px; top: 44px; }
.c-reward__crop--avatar img { width: 125.37%; height: 125.37%; left: -12.64%; top: -12.44%; }
.c-reward__pending { position: absolute; left: 168px; top: 44px; width: 200px; height: 200px;
  opacity: .3; overflow: hidden; }
.c-reward__pending > img { position: absolute; display: block; }
.c-reward__pending-label { position: absolute; left: 50%; top: 157.98px; transform: translateX(-50%);
  box-sizing: content-box; border: 8.324px solid #1e1e1e; border-radius: 69px; padding: 5.549px 13.874px;
  background: linear-gradient(180deg, #fff, #999); font-family: var(--type-label-m-family);
  font-weight: 500; font-size: 24.97px; line-height: 27.747px; text-transform: uppercase; color: #000;
  white-space: nowrap; }
.c-reward__name { position: absolute; left: 22px; right: 22px; top: 270px; text-align: center;
  ${Ye("heading-m")}; color: var(--tv-base-light); white-space: nowrap; overflow: hidden;
  text-overflow: ellipsis; }
.c-reward__logo { position: absolute; left: 12px; top: 12px; width: 100px; height: 100px;
  object-fit: contain; display: block; }
.c-reward__check { position: absolute; right: 30px; top: 30px; width: 64px; height: 64px; display: block; }
.c-reward__gate { position: absolute; right: 24px; top: 24px; height: 42px; box-sizing: border-box;
  display: inline-flex; align-items: center; gap: 8px; padding: 9px 17px; border-radius: var(--tv-radius-s);
  background: var(--tv-button-secondary); border: 1px solid var(--tv-border-white-20);
  backdrop-filter: blur(6px); ${Ye("label-m")}; text-transform: uppercase; color: var(--tv-base-light);
  white-space: nowrap; }
.c-reward__gate img { width: 24px; height: 24px; display: block; }

/* Avatar Tile (10331:31709). Rings are INSIDE the box here, as in the file:
   200 / 300 including the border. Image M rests on 1px Button/Secondary; Focus
   and Selected-and-focus are 8px Primary Solid; plain Selected has NO ring —
   only the badge. Default L is the 20%-white disc with a 9px 20%-white edge and
   the file's own silhouette, flush to its foot. */
.c-avtile { position: relative; display: block; border-radius: 50%; box-sizing: border-box;
  overflow: hidden; }
.c-avtile > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  display: block; }
.c-avtile--m { width: 200px; height: 200px; border: 1px solid var(--tv-button-secondary); }
.c-avtile--l { width: 300px; height: 300px; }
.c-avtile--default { background: var(--tv-border-white-20); }
.c-avtile--default.c-avtile--l { border: 9px solid var(--tv-border-white-20); }
/* Avatar Tile focus is the 6px cyan ring, like every other focused control.
   It was an 8px border in TV/Button/Primary Solid, which the redesign re-cut
   to White -- so the tile was ringed in white, and a white ring on a light
   avatar is no ring at all. Read off Avatar Tile in the redesign file,
   2026-12-01. Drawn as a box-shadow so the tile keeps its size. */
.c-avtile.is-focus { border: 0;
  box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }
.c-avtile.is-selected { border: 0; }
.c-avtile-wrap { position: relative; display: inline-block; }
/* The badge is the file's 54 icon: a blue disc whose white fill sits UNDER it
   and only shows through the tick — no white edge around it. */
.c-avtile-wrap__tick { position: absolute; right: 0; top: 0; width: 54px; height: 54px; display: block; }

.c-track { position: relative; width: 477px; height: 152px; }
/* Rail and fill: 8 tall at y 78, so the line's centre is y 82 -- the centre every
   stop dot sits on. The rail's ends depend on the type (see TRACKS). */
.c-track__rail, .c-track__fill { position: absolute; top: 78px; height: 8px; }
.c-track__rail { background: var(--tv-progress-track); }
.c-track__rail.is-round { border-radius: 20px; }
.c-track__fill { left: 0; background: var(--tv-game-ui-yellow); }
/* The file has a 94 x 12 shape under the start of the fill (Rectangle 1938) and
   it is NOT drawn here: measured against the component's own render, the yellow
   line is one weight end to end. Reproducing the 12 made the first 94 visibly
   fatter than the rest, which the design does not do. */
/* A stop IS the Reward Track Tag component (14434:42828) -- the same drawing,
   not a second copy of it. It is positioned by its 43-wide column's left edge;
   the tag is 9.81 + 40 + pointer 12 + gap 9, so the 24 dot spans y 70-94 and
   sits on the line's centre at 82. */
.c-track__stop { position: absolute; top: 12px; }
/* Medal: a 152 disc in TV/Base/Dark with the reward art at 129 inside, top 0.
   A REACHED medal takes a 4px TV/Game UI/Yellow ring, outside -- not a glow.
   The glow here was invented; the file has no effect on this ellipse at all. */
.c-track__medal { position: absolute; top: 0; width: 152px; height: 152px;
  border-radius: 50%; background: var(--tv-base-dark); }
.c-track__medal.is-reached { box-shadow: 0 0 0 4px var(--tv-game-ui-yellow); }
.c-track__badge { position: absolute; left: 11px; top: 10.5px; width: 129px; height: 129px; overflow: hidden;
  border-radius: 50%; }
.c-track__badge img { position: absolute; left: -13.38%; top: -12.85%; width: 373.72%; height: 245.67%; max-width: none; }
/* A guest's medal carries no art: an empty disc with the Reward Type Icon laid
   over it at 144, four out and four up. */
.c-track__rti { position: absolute; top: -4px; }

/* Reward Info Panel (14697:57140 -- the set; 14697:57101 was the old file's id
   and resolves to nothing in the redesign file) */
/* 14697:57101: fill TV/Button/Secondary, radius 30, and NO STROKE. The 4px
   White/20% edge was never in the component. */
.c-rinfo { display: inline-flex; flex-direction: column; align-items: flex-start; box-sizing: border-box; padding: 32px;
  border-radius: var(--tv-radius-l); background: var(--tv-button-secondary); backdrop-filter: blur(6px);
  border: 0; overflow: hidden; }
.c-rinfo--default { gap: 24px; }
.c-rinfo__title { ${Ye("heading-l")}; color: var(--tv-base-light); white-space: nowrap; }
.c-rinfo__title em { font-style: normal; color: var(--tv-game-ui-yellow); }
.c-rinfo__row { display: flex; align-items: center; gap: 24px; }
.c-rinfo__col { width: 292px; display: flex; flex-direction: column; gap: 16px; }
.c-rinfo__count { display: flex; align-items: flex-end; gap: 10px; white-space: nowrap; }
.c-rinfo__count b { ${Ye("display-l")}; color: var(--tv-game-ui-yellow); text-box: trim-both cap alphabetic; }
.c-rinfo__count span { ${Ye("heading-l")}; color: var(--tv-base-light); }
.c-rinfo__hint { ${Ye("body-m")}; color: var(--tv-base-light); }
.c-rinfo__next { position: relative; width: 233px; height: 210px; flex: none; }
.c-rinfo__next .c-track__medal { left: 41px; }
.c-rinfo__first { position: absolute; left: 0; top: 121px; box-sizing: border-box; padding: 20px 32px 16px;
  border-radius: var(--tv-radius-l); background: var(--tv-base-neutral); backdrop-filter: blur(6px);
  border: 4px solid var(--tv-border-white-20); display: flex; flex-direction: column; align-items: center; gap: 8px;
  white-space: nowrap; }
.c-rinfo__first span { ${Ye("body-l")}; color: var(--tv-base-light); text-box: trim-both cap alphabetic; }
.c-rinfo__first b { ${Ye("heading-s")}; color: var(--tv-game-ui-yellow); }
`);const Me="assets/components/reward/",$e=(e,t)=>{const a=e==="title"?"First Step":e==="avatar"&&t!=="selected"?"Stack Stage 1":"Gold Wings",o=e==="frame"?`<img class="c-reward__glow" src="${Me}glow.png" alt="">
        <span class="c-reward__crop c-reward__crop--frame"><img src="${Me}frame.png" alt=""></span>`:e==="title"?`<img class="c-reward__glow c-reward__glow--title" src="${Me}title.png" alt="">`:e==="avatar"?`<span class="c-reward__crop c-reward__crop--avatar${t==="selected"?" is-at-slot":""}">
          <img src="${Me}avatar.png" alt=""></span>`:`<span class="c-reward__pending">
          <img src="${Me}pending-disc.svg" alt="" style="left:9.71px;top:18.74px;width:180.358px;height:180.358px">
          <img src="${Me}pending-q.svg" alt="" style="left:78.65px;top:66.83px;width:42.472px;height:66.278px">
          <span class="c-reward__pending-label">Avatar</span></span>`;return le(`<div class="c-reward${t==="focus"?" is-focus":""}${t==="selected"?" is-selected":""}">
      ${o}
      <span class="c-reward__name">${a}</span>
      <img class="c-reward__logo" src="${Me}${e==="pending"?"logo-pending.png":"logo-ff.png"}" alt="">
      ${t==="selected"?`<img class="c-reward__check" src="${Me}radio-on.svg" alt="" width="64" height="64">`:""}
      ${e==="pending"?`<span class="c-reward__gate"><img src="${Me}sign-in.svg" alt="">Sign in</span>`:""}
    </div>`)},Pl={id:"c-reward",title:"Reward",group:"Identity",figma:"13301:20807",description:"532 × 338 — one earned reward in the Trophy Cabinet: the art, its name, and the show it came from.",tokens:{colour:["TV/Border/White 20","TV/Button/Primary Solid","TV/Base/Light","TV/Button/Secondary"],type:["Heading/M","Label/M"]},wide:!0,variants:[{label:"Frame · Focus",el:()=>$e("frame","focus")},{label:"Frame · Selected",el:()=>$e("frame","selected")},{label:"Frame · Default",el:()=>$e("frame","default")},{label:"Avatar · Default",el:()=>$e("avatar","default")},{label:"Avatar · Selected",el:()=>$e("avatar","selected")},{label:"Avatar · Focus",el:()=>$e("avatar","focus")},{label:"Pending · Focus",el:()=>$e("pending","focus")},{label:"Pending · Default",el:()=>$e("pending","default")},{label:"Title · Selected",el:()=>$e("title","selected")},{label:"Title · Default",el:()=>$e("title","default")}],notes:["<strong>The <code>Type</code> axis mixes two different things.</strong> <code>Frame</code>, <code>Avatar</code> and <code>Title</code> are reward <em>categories</em>; <code>Pending</code> is a <em>state</em> a reward of any category can be in. So a pending frame and a pending title cannot both be expressed. <strong>Pending belongs on the State axis.</strong>","<strong>There is no <code>Badge</code> type</strong>, although the hub glossary names four categories — title, badge, avatar, frame. One of the four has no variant here.","<code>Pending</code> dims the art to 30% and adds a tag top right. That matches the product rule: a gated reward a guest has <em>earned</em> is shown and marked, not hidden, because it is the stated incentive to register. It is not a preview of a reward nobody has reached — that one is simply absent.","Each tile carries the <strong>show it was earned on</strong> in a 124 corner badge, which is the Trophy Cabinet rule that a reward keeps its origin visible.","Each type draws its own art: <code>Frame</code> the gold wings over a glow, <code>Avatar</code> the avatar itself, <code>Title</code> the <em>Perfect Player</em> plate, and <code>Pending</code> a dimmed <strong>?</strong> disc with the AVATAR label plus a <strong>Sign in</strong> tag — the register-to-use gate, stated on the tile itself.",'<strong>Selected is the 64 radio, top right — no different ring from Focus.</strong> Both are the 6px <code>TV/Focus/Ring Color</code> edge, drawn outside; the radio alone says "selected". It read <em>Primary Solid</em> here, which was the same blue in the old file and is now white.',"<strong>A file defect:</strong> <code>Avatar · Selected</code> is named <em>Gold Wings</em> — the frame's name — where its siblings say <em>Stack Stage 1</em>. Kept as drawn.","All art here is exported from the file (glow, wings, avatar, Perfect Player plate, show logos, ? disc) — nothing redrawn."]},Dl={id:"c-avatar-tile",title:"Avatar Tile",group:"Identity",figma:"10331:31709",description:"The circular tile an avatar is picked from in Account, and shown in on Progression. 200 at size M, 300 at L.",tokens:{colour:["TV/Border/White 20","TV/Button/Secondary","TV/Button/Primary Solid","TV/Base/Light","TV/Base/Dark"],type:[]},variants:[{label:"Image · M · Default",el:()=>le('<span class="c-avtile c-avtile--m"><img src="assets/components/avatar-sample.png" alt=""></span>')},{label:"Image · M · Focus",el:()=>le('<span class="c-avtile c-avtile--m is-focus"><img src="assets/components/avatar-sample.png" alt=""></span>')},{label:"Image · M · Selected",el:()=>le(`<span class="c-avtile-wrap">
        <span class="c-avtile c-avtile--m is-selected"><img src="assets/components/avatar-sample.png" alt=""></span>
        <img class="c-avtile-wrap__tick" src="assets/components/check-image.svg" alt="" width="54" height="54"></span>`)},{label:"Default · L",el:()=>le('<span class="c-avtile c-avtile--l c-avtile--default"><img src="assets/components/silhouette-l.svg" alt="" width="300" height="300"></span>')}],notes:["<strong>Selected is the badge alone</strong> — a 54 check on the top-right, with no ring; the 6px <code>TV/Focus/Ring Color</code> ring belongs to focus. <em>Selected and focus</em> carries both. The badge is a black disc under a <code>Cyan/400</code> vector with the tick cut out of it, so what shows through the tick is black.","<strong>The two sizes carry different rings</strong>: M rests on a 1px <code>Button/Secondary</code> edge, L on a 9px <code>Border/White 20</code> one. Not one ring scaled — two decisions.","Focus was an <strong>8px</strong> ring here, against 6 on cards and 4 on inputs. <strong>Unified to 6 on 2026-10-13</strong> (design) and bound to <code>TV/Focus/Ring Color</code>, so the whole product now focuses at one width.","Size L exists only in <code>Default</code> — there is no focused or selected 300 tile, so the large one cannot be picked. It is the display size.","This is the <strong>picked</strong> avatar — a choice, not a reward. The earned kind is post-MVP and is a set of its own; see the hub glossary, which splits the word deliberately."]},Ol=(e,t,a)=>`<span class="c-track__stop c-rtag" style="left:${e}px">
     <span class="c-rtag__pill"><span class="c-rtag__v">${t}</span><span class="c-rtag__tip"></span></span>
     <span class="c-rtag__dot${a?" c-rtag__dot--next":""}"></span>
   </span>`,Ii=(e,t)=>`<span class="c-track__medal${t?" is-reached":""}" style="left:${e}px">
     <span class="c-track__badge"><img src="assets/trophies/badges.png" alt=""></span></span>`,Vl=e=>`<span class="c-track__medal" style="left:${e}px"></span>
   <span class="c-track__rti c-rti" style="left:${e+4}px">
     <span class="c-rti__ring"></span><span class="c-rti__q">?</span>
     <span class="c-rti__pill c-alabel">FRAME</span></span>`,Hl={first:{w:477,h:152,rail:[0,477,!1],cap:!1,fill:0,stops:[[-11,"0",!1],[261,"7",!1],[345,"14",!1],[437,"100",!1]],medals:[[63,!1]]},middle:{w:475,h:152,rail:[58,405,!0],cap:!0,fill:64,stops:[[36,"7",!0],[321,"14",!1],[434,"100",!1]],medals:[[123,!1]]},last:{w:475,h:152,rail:[58,417,!0],cap:!0,fill:258,stops:[[236,"98",!0]],medals:[[325,!0]]},two:{w:477,h:152,rail:[58,419,!0],cap:!0,fill:163,stops:[[142,"98",!0]],medals:[[325,!0],[239,!0]]},default:{w:292,h:104,rail:[58,207,!0],cap:!0,fill:64,stops:[[36,"7",!0],[140,"14",!1],[243,"100",!1]],medals:[]},guest:{w:475,h:152,rail:[58,405,!0],cap:!0,fill:64,stops:[[36,"7",!0],[321,"14",!1],[434,"100",!1]],medals:[],guest:[123]},guestTwo:{w:477,h:152,rail:[58,419,!0],cap:!1,fill:163,stops:[[142,"98",!0]],medals:[],guest:[325,231]}},Ve=(e,t)=>{const a=Hl[e];return`<div class="c-track" style="width:${a.w}px;height:${a.h}px">
      <span class="c-track__rail${a.rail[2]?" is-round":""}" style="left:${a.rail[0]}px;width:${a.rail[1]}px"></span>
      ${a.fill?`<span class="c-track__fill" style="width:${a.fill}px"></span>`:""}
      ${a.stops.map(([o,r,s])=>Ol(o,r,s)).join("")}
      ${a.medals.map(([o,r])=>Ii(o,r)).join("")}
      ${(a.guest??[]).map(Vl).join("")}
    </div>`},Nl={id:"c-reward-track",title:"Reward Track",group:"Identity",figma:"12458:37894",description:"A segment of one Game Format's reward track on the Episode Summary — seven types. The yellow fill is how far the player has come; the medal is the reward at the end of it.",tokens:{colour:["Midnight/900","TV/Base/Dark","TV/Base/Light","TV/Base/Neutral","TV/Game UI/Yellow","TV/Progress/Track"],type:["Heading/S"]},wide:!0,ground:"neutral",variants:[{label:"Reward Track First — 0 mark, first medal",el:()=>le(Ve("first"))},{label:"Middle",el:()=>le(Ve("middle"))},{label:"Last — medal reached",el:()=>le(Ve("last"))},{label:"Two rewards",el:()=>le(Ve("two"))},{label:"Default — 292 × 104, no medal",el:()=>le(Ve("default"))},{label:"Guest — one reward",el:()=>le(Ve("guest"))},{label:"Guest — two rewards",el:()=>le(Ve("guestTwo"))}],notes:["<strong>A stop is the <code>Reward Track Tag</code> component</strong> (<code>14434:42828</code>), not a second drawing of one: the same value plate, pointer and dot. The plate fades in from transparent to Midnight/900 and the 37 × 12 pointer under it is <code>TV/Base/Dark</code>.","<strong>A reached medal takes a 4px <code>TV/Game UI/Yellow</code> ring, not a glow.</strong> The yellow halo drawn here before was invented — the file puts no effect on that ellipse at all.","<strong>The line is one weight end to end.</strong> The file has a 94 × 12 shape under the start of the fill (<code>Rectangle 1938</code>), but it does not read in the component's own render — drawing it made the first 94 visibly fatter than the rest, which the design does not do. It is left out, and measured rather than assumed.","<strong>One dot is different.</strong> The milestone being worked towards is Base/Neutral inside a 6px yellow ring; every other dot is plain white with the file's 40-blur 60% black shadow. The dots and the pointer used to be exported SVGs of the old file, so no token could re-theme them; they are drawn now.","<strong>The medal is not centred on the line</strong>: its top is 0, so its centre is y 76, six above the line's 82. Kept as drawn — the dots, which carry the progress, are on centre.","<strong>A guest's medal is empty.</strong> The disc carries no art; a <code>Reward Type Icon</code> sits over it at 144, four out and four up, showing the locked <code>?</code> and the category. That is the glossary's <em>pending</em>: earned, and waiting on registration.","<strong>Middle</strong> has its stop reached but its medal not; <strong>Last</strong> and <strong>Two rewards</strong> have the medal reached. <strong>Two rewards</strong> stacks a second reached medal 86 to the left of the first, drawn after it so it sits on top.","The values (0, 7, 14, 98, 100) are the file's examples — thresholds are configured per track, and the track belongs to a Game Format rather than to a show."]},Wl={id:"c-reward-info-panel",title:"Reward Info Panel",group:"Identity",figma:"14697:57140",description:`The panel that carries a show's reward track: "Next Reward in N spotlights" over a Middle track, or — before anything is earned — the spotlight count, the Default track and the first medal.`,tokens:{colour:["TV/Button/Secondary","TV/Border/White 20","TV/Base/Neutral","TV/Game UI/Yellow","TV/Base/Light"],type:["Heading/L","Display/L","Body/M","Body/L","Heading/S"]},wide:!0,variants:[{label:"Default",el:()=>le(`<div class="c-rinfo c-rinfo--default">
        <span class="c-rinfo__title">Next Reward in <em>4 spotlights</em></span>${Ve("middle")}</div>`)},{label:"Empty — nothing earned yet",el:()=>le(`<div class="c-rinfo"><div class="c-rinfo__row">
        <div class="c-rinfo__col">
          <div class="c-rinfo__count"><b>0</b><span>Spotlights</span></div>
          <span class="c-rinfo__hint">Play episode to earn Spotlights</span>
          ${Ve("default")}</div>
        <div class="c-rinfo__next">${Ii(41,!1)}
          <div class="c-rinfo__first"><span>First Reward at</span><b>7 Spotlights</b></div></div>
      </div></div>`)}],notes:["4px <code>Border/White 20</code> edge on <code>Button/Secondary</code> with a 6 blur, radius 24, padding 32 — the same panel language as the Progression cards.",'<strong>Default</strong> pairs the title with a <strong>Middle</strong> track; <strong>Empty</strong> uses the 292-wide <strong>Default</strong> track, which has no medal of its own — the medal stands beside it with a "First Reward at 7 Spotlights" card over its foot.','<strong>Spotlights</strong> is the unit of progress here: "Next Reward in 4 <em>spotlights</em>" (lower-case) on Default, "0 <em>Spotlights</em>" and "7 <em>Spotlights</em>" (capitalised) on Empty. <strong>Worth one spelling.</strong>',"Empty still shows the first stop as <strong>reached</strong> (yellow ring at 7) while the count says 0 — the Default track type is drawn reached. Kept as drawn."]},H=e=>{const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild},de=e=>`font-family:var(--type-${e}-family);font-weight:var(--type-${e}-weight);font-size:var(--type-${e}-size);line-height:var(--type-${e}-line);letter-spacing:var(--type-${e}-tracking);text-transform:var(--type-${e}-case)`,No="assets/components/",Gl="assets/trophies/badges.png",ql={tv:{w:360.04,h:222.19,l:-247.85,t:-8.1},check:{w:373.72,h:256.67,l:-136.74,t:-19.39},q:{w:373.72,h:245.67,l:-13.38,t:-12.85}},Wo=(e,t)=>{const a=ql[e];return`<span class="${t}"><img src="${Gl}" alt=""
    style="width:${a.w}%;height:${a.h}%;left:${a.l}%;top:${a.t}%"></span>`};F("css-c-newreward",`
/* 78 disc on TV/Base/Dark with a 4 TV/Game UI/Yellow ring and a 66 picture.
   Locked lays a 51 disc -- Base/Dark, a 4 white ring -- over the middle with
   the lock glyph in it. Empty Avatar swaps the whole thing for the Reward Type
   Icon, which is why that variant is the "?" disc and not a picture at all. */
.c-nrw { position: relative; display: block; flex: none; width: 78px; height: 78px; border-radius: 50%; box-sizing: border-box;
  background: var(--tv-base-dark); border: 4px solid var(--tv-game-ui-yellow); }
/* The art is 66 at 6,5 from the OUTER edge, so 2,1 inside the 4px border, and
   it fills the disc -- it is the reward's own badge, cropped round. */
.c-nrw__art { position: absolute; left: 2px; top: 1px; width: 66px; height: 66px;
  border-radius: 50%; overflow: hidden; }
.c-nrw__art img { position: absolute; max-width: none; display: block; }
/* The lock is NOT centred: a 51 disc at 46,46 from the outer edge, so it sits
   on the bottom-right and hangs outside the 78. Read off 17028:20304. */
.c-nrw__lock { position: absolute; left: 42px; top: 42px;
  width: 51px; height: 51px; border-radius: 50%; box-sizing: border-box;
  background: var(--tv-base-dark); border: 4px solid var(--tv-base-light);
  display: grid; place-items: center; color: var(--tv-base-light); }
/* The skeleton is the only state with no ring: TV/Transparent/White 25 behind
   a blur. */
.c-nrw--skeleton { background: var(--tv-transparent-white-25); border: 0; backdrop-filter: blur(8px); }
`);const Ul={id:"c-new-reward",title:"New Reward",group:"Identity",figma:"17028:20304",description:"The reward at the end of a track. 78 round, Base/Dark under a 4px Game UI/Yellow ring, with the art at 66.",tokens:{colour:["TV/Base/Dark","TV/Base/Light","TV/Game UI/Yellow","TV/Transparent/White 25"],type:[]},variants:[{label:"Default",el:()=>H(`<span class="c-nrw">${Wo("q","c-nrw__art")}</span>`)},{label:"Locked",el:()=>H(`<span class="c-nrw">${Wo("q","c-nrw__art")}<span class="c-nrw__lock">${z("Lock Filled",24)}</span></span>`)},{label:"Locked · empty avatar",el:()=>H(`<span style="position:relative;display:block;width:78px;height:78px">
      <span class="c-rti" style="--rti:.6667;position:absolute;left:-9px;top:-14px">
        <span class="c-rti__ring"></span><span class="c-rti__q">?</span>
        <span class="c-rti__pill c-alabel">AVATAR</span></span></span>`)},{label:"Skeleton",el:()=>H('<span class="c-nrw c-nrw--skeleton"></span>')}],notes:["<strong>The third variant is not a New Reward at all</strong> — <code>Empty Avatar=Yes</code> nests a <code>Reward Type Icon</code> at 96 instead of drawing a disc, so it reuses that component's classes here rather than copying its drawing.","The <code>Skeleton</code> state is not a variant of this set: it is how <code>Reward Track / Details</code> draws the node while the panel loads. It is shown here because nothing else in the catalog carries it.","<strong>The lock is not centred.</strong> It is a 51 disc at 46,46 of the 78 box, so it sits on the bottom-right corner and hangs outside the ring — it marks the reward rather than covering it."]};F("css-c-rtag",`
/* 43 x 82: a value pill with a pointer, then a 24 dot on the rail's centre.
   The pill is a vertical gradient from transparent to Midnight/900 at 81% --
   NOT a flat plate -- and its pointer is a separate 37 x 12 shape in
   TV/Base/Dark, drawn here as a CSS triangle. */
.c-rtag { flex: none; width: 43px; display: flex; flex-direction: column; align-items: center; gap: 9px; }
.c-rtag__pill { display: flex; flex-direction: column; align-items: center; }
/* 43 wide for one or two digits; a three-digit value grows the plate to 55 and
   stays centred on the 43 column, which is what the file does with its -6 x. */
.c-rtag__v { min-width: 43px; height: 40px; box-sizing: border-box; display: flex; align-items: center;
  justify-content: center; padding: 6px; border-radius: var(--tv-radius-s);
  background: linear-gradient(180deg, rgb(10 22 99 / 0) 0%, var(--midnight-900) 81%, var(--midnight-900) 100%);
  ${de("heading-s")}; color: var(--tv-base-light); }
.c-rtag__tip { width: 0; height: 0; margin-top: -3px;
  border-left: 18.5px solid transparent; border-right: 18.5px solid transparent;
  border-top: 12px solid var(--tv-base-dark); }
/* The dot's 6 ring is centred on its edge in Figma, so it reads 3 in and 3 out
   of a 24 circle -- two box-shadows, not a border, which would have eaten the
   core. The 40/60% black shadow is the file's own. */
.c-rtag__dot { width: 24px; height: 24px; border-radius: 50%; background: var(--tv-base-light);
  box-shadow: 0 0 40px rgb(0 0 0 / .6); }
.c-rtag__dot--next { background: var(--tv-base-neutral);
  box-shadow: inset 0 0 0 3px var(--tv-game-ui-yellow), 0 0 0 3px var(--tv-game-ui-yellow),
    0 0 40px rgb(0 0 0 / .6); }
.c-rtag--skeleton .c-rtag__dot { background: var(--tv-transparent-white-25); box-shadow: none;
  backdrop-filter: blur(8px); }
`);const jl={id:"c-reward-track-tag",title:"Reward Track Tag",group:"Identity",figma:"14434:42828",description:"One milestone on a reward track: the Spotlight value on a pointed pill, and the dot it marks on the rail.",tokens:{colour:["Midnight/900","TV/Base/Dark","TV/Base/Light","TV/Base/Neutral","TV/Game UI/Yellow","TV/Transparent/White 25"],type:["Heading/S"]},variants:[{label:"Default — the next one",el:()=>H(`<span class="c-rtag"><span class="c-rtag__pill">
      <span class="c-rtag__v">98</span><span class="c-rtag__tip"></span></span>
      <span class="c-rtag__dot c-rtag__dot--next"></span></span>`)},{label:"Future Reward",el:()=>H(`<span class="c-rtag"><span class="c-rtag__pill">
      <span class="c-rtag__v">98</span><span class="c-rtag__tip"></span></span>
      <span class="c-rtag__dot"></span></span>`)},{label:"Skeleton",el:()=>H('<span class="c-rtag c-rtag--skeleton"><span class="c-rtag__dot"></span></span>')}],notes:["<strong>The two variants differ in the dot alone.</strong> <code>Default</code> is the milestone the player is working towards — Base/Neutral inside a 6px yellow ring; <code>Future Reward</code> is a plain white dot. The pill is identical in both.","The Skeleton state drops the pill entirely and leaves a blurred 25% white dot. It belongs to <code>Reward Track / Details</code>, not to this set."]};F("css-c-pbar",`
/* 400 x 12 on TV/Transparent/Dark 40, seven slots at a pitch of 57.5 with a
   ~54 segment in each. Read off the rail card 14809:21767 on 2026-12-02. */
.c-pbar { position: relative; display: block; flex: none; width: 400px; height: 12px;
  overflow: hidden; background: var(--tv-transparent-dark-40); }
.c-pbar > * { position: absolute; top: 0; height: 12px; }
/* A played episode: Game UI/Yellow under two 50% sheens that run TOP TO BOTTOM
   -- the file's gradientTransform is [0,1,...], a vertical axis. Running them
   left to right, as this did, turned every segment into a gradient band. */
.c-pbar__seg { background: var(--tv-game-ui-yellow); }
.c-pbar__seg::before, .c-pbar__seg::after { content: ''; position: absolute; left: 0; right: 0;
  opacity: .5; }
.c-pbar__seg::before { top: 0; height: 4px; background: linear-gradient(180deg, #D9D9D9, rgb(255 255 255 / 0)); }
/* The shade is the same rectangle turned 180 deg in the file (rotation -180, anchored at the
   bottom right), so its black end sits at the BOTTOM edge and fades upwards. */
.c-pbar__seg::after  { bottom: 0; height: 9px; background: linear-gradient(0deg, #000, rgb(255 255 255 / 0)); }
/* A missed episode: a TV/Base/Dark block over the faint track, hatched with
   seven 3px TV/Button/Secondary strokes. In the file each stroke is a 10 x 18
   vector starting 3 above the bar, so the bar clips it top and bottom -- which
   is why the hatch runs edge to edge rather than sitting inside. */
.c-pbar__miss { background: var(--tv-base-dark); overflow: hidden; }
.c-pbar__miss i { position: absolute; top: -3px; width: 3px; height: 18px;
  background: var(--tv-button-secondary); transform: skewX(-28deg); }
.c-pbar__gap { background: var(--tv-progress-track); }

/* Where it actually lives: flush with the bottom of a rail card's still,
   inside its rounded corners. 400 x 225 art, the card's own 15 radius. */
.c-pbar-demo { display: block; width: 400px; }
.c-pbar-demo__art { position: relative; display: block; width: 400px; height: 225px;
  border-radius: var(--tv-radius-m); overflow: hidden; background: var(--tv-base-neutral);
  box-shadow: 0 0 0 6px var(--tv-focus-ring-color); }
.c-pbar-demo__art > img { width: 100%; height: 100%; object-fit: cover; display: block; }
.c-pbar-demo__art > .c-tag { position: absolute; right: 13px; bottom: 25px; }
.c-pbar-demo__art > .c-pbar { position: absolute; left: 0; bottom: 0; }
.c-pbar-demo__meta { display: flex; flex-direction: column; gap: 4px; padding-top: 16px; }
.c-pbar-demo__meta b { font-family: var(--type-heading-s-family); font-weight: var(--type-heading-s-weight);
  font-size: 24px; line-height: 28px; color: var(--tv-base-light); }
.c-pbar-demo__meta i { font-style: normal; font-family: var(--type-body-m-family);
  font-size: 20px; line-height: 24px; color: var(--tv-text-primary); }
`);const Ri=(e,t)=>{const a=t/7;return{x:Math.round(e*a),w:Math.round(a)-3+(e===6?3:0)}},Yl=(e,t)=>{const{x:a,w:o}=Ri(e,t);return`<span class="c-pbar__seg" style="left:${a}px;width:${o}px"></span>`},Kl=(e,t)=>{const{x:a,w:o}=Ri(e,t),r=Array.from({length:7},(s,i)=>`<i style="left:${Math.round(i*8+2)}px"></i>`).join("");return`<span class="c-pbar__gap" style="left:${a}px;width:${o}px"></span>
          <span class="c-pbar__miss" style="left:${a}px;width:${o+1}px">${r}</span>`},zt=(e,t=[],a=400)=>`<span class="c-pbar" style="width:${a}px">${e.map(o=>Yl(o,a)).join("")}${t.map(o=>Kl(o,a)).join("")}</span>`,Xl={id:"c-progress-bar",title:"Progress Bar",group:"Content",figma:"14494:21239",description:"How far through a season the viewer is, on the rail card. 400 x 12, one yellow segment per episode.",tokens:{colour:["TV/Base/Dark","TV/Button/Secondary","TV/Game UI/Yellow","TV/Progress/Track","TV/Transparent/Dark 40"],type:[]},variants:[{label:"Default",el:()=>H(zt([0]))},{label:"Few episodes",el:()=>H(zt([0,1,2]))},{label:"Done",el:()=>H(zt([0,1,2,3,4,5,6]))},{label:"With missed episodes",el:()=>H(zt([0,2,4,5,6],[1,3]))},{label:"▶ On a rail card",el:()=>H(`<span class="c-pbar-demo">
      <span class="c-pbar-demo__art"><img src="assets/components/show-thumb.jpg" alt="">
        <span class="c-tag c-tag--played">${z("Done",16)}PLAYED</span>
        ${zt([0,2,4,5,6],[1,3])}</span>
      <span class="c-pbar-demo__meta"><b>Family Feud</b><i>S2 E4 • Human Weed Whacker • 45m</i></span>
    </span>`)}],notes:["<strong>This replaced the blue bar.</strong> The old design drew the watched position in the old Primary Solid blue; the redesign makes it Game UI/Yellow and raises it 8 → 12 px, which is why a card rebuilt from the old file reads wrong even when the geometry is right.","The hatch is seven 3px <code>TV/Button/Secondary</code> strokes, each a 10 × 18 vector starting 3 above the bar so the bar clips it — which is why it runs edge to edge rather than sitting inside. It was a repeating gradient here, at the wrong angle and pitch.","<strong>The two sheens on a played segment run top to bottom, not left to right.</strong> The file's <code>gradientTransform</code> is <code>[0,1,…]</code>, a vertical axis: a 4px light edge at the top and a 9px shade rising from the bottom edge (the shade rectangle is turned 180° in the file), both at 50%. Drawn horizontally, as this did, every segment read as a gradient band."]};F("css-c-rlabel",`
/* 124 box. Logo carries the Game Format's 100 logo; Event carries the EVENTS
   pill instead -- the one case where a reward shows no origin logo, because it
   came from an Event and sits on no reward track (glossary, Event badge). */
.c-rlabel { flex: none; width: 124px; height: 124px; display: grid; place-items: center; }
.c-rlabel img { width: 100px; height: 100px; object-fit: contain; display: block; }
.c-rlabel__ev { display: inline-flex; align-items: center; gap: 6px; height: 32px; box-sizing: border-box;
  padding: 4px 12px 4px 8px; border-radius: var(--tv-radius-full);
  background: var(--tv-tags-mission); ${de("label-m")}; color: var(--tv-base-dark); }
.c-rlabel__ev > svg { flex: none; }
`);const Ql={renderOnly:!0,id:"c-reward-label",title:"Reward Label",group:"Identity",figma:"15433:21094",description:"What a reward is shown with in the Trophy Cabinet: its Game Format logo, or the EVENTS pill in place of one.",tokens:{colour:["TV/Base/Dark","TV/Tags/Mission"],type:["Label/M"]},variants:[{label:"Logo",el:()=>H(`<span class="c-rlabel"><img src="${No}reward/logo-ff.png" alt=""></span>`)},{label:"Event",el:()=>H(`<span class="c-rlabel"><span class="c-rlabel__ev">${z("Target",24)}EVENTS</span></span>`)}],notes:["The glossary is explicit that the Event badge carries <strong>the EVENTS label in place of the origin</strong> every other reward shows, and this is the component that does it."]};F("css-c-chev",`
/* A 120 round still with two drop shadows at offset 0: a coloured halo and a
   black one under it. Done turns the halo Tags/Mission and adds a 40 tick. */
.c-chev { position: relative; display: block; flex: none; width: 120px; height: 120px; }
.c-chev__pic { width: 120px; height: 120px; border-radius: 50%; overflow: hidden; display: block;
  background: var(--grey-800);
  filter: drop-shadow(0 0 0 rgb(255 255 255 / .5)) drop-shadow(0 0 20px rgb(0 0 0 / .6)); }
.c-chev__pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
.c-chev.is-done .c-chev__pic { box-shadow: 0 0 0 6px var(--tv-tags-mission); }
.c-chev:not(.is-done) .c-chev__pic { box-shadow: 0 0 0 6px var(--tv-transparent-white-50); }
.c-chev__tick { position: absolute; right: -6px; bottom: 0; width: 40px; height: 40px; border-radius: 50%;
  background: var(--tv-tags-mission); display: grid; place-items: center; color: var(--tv-base-black); }
`);const Jl={renderOnly:!0,id:"c-check-event",title:"Check Event",group:"Identity",figma:"17177:23015",description:"One episode on an Event tracker: a 120 round still, ringed white while it is outstanding and Tags/Mission once it is played.",tokens:{colour:["Grey/800","TV/Base/Black","TV/Tags/Mission","TV/Transparent/White 50"],type:[]},variants:[{label:"Default",el:()=>H(`<span class="c-chev"><span class="c-chev__pic"><img src="${No}show-thumb.jpg" alt=""></span></span>`)},{label:"Done",el:()=>H(`<span class="c-chev is-done"><span class="c-chev__pic"><img src="${No}show-thumb.jpg" alt=""></span>
      <span class="c-chev__tick">${z("Done",24)}</span></span>`)}],notes:["<strong>The ring is a drop shadow in the file, not a stroke</strong> — offset 0, radius 0, so it reads as a ring. It is drawn here as a <code>box-shadow</code> spread, which is the same thing and survives a border-radius; the soft black shadow under it stays a filter.","The tick disc is <code>Italic Text</code> in the file. That is a layer name left over from something else, not a type decision."]};F("css-c-award",`
/* A 81 x 90 shield at radius 8 with a 4 stroke. Two palettes, and the
   difference is which surface it sits on: the component set is Base/Black
   under Grey/600; every instance in the Awards row overrides that to Base/Dark
   under Midnight/400, which is the pairing the redesigned screens use. */
.c-award { position: relative; flex: none; width: 81px; height: 90px; display: grid; place-items: center;
  background: var(--midnight-400);
  clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
/* The 4 edge cannot be a border: a clip-path cuts the border away with the box,
   so the chip loses its outline. It is the parent's own fill showing through a
   second, inset copy of the same clip. */
.c-award::before { content: ''; position: absolute; inset: 4px; background: var(--tv-base-dark);
  clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
.c-award > * { position: relative; }
.c-award__art { position: relative; width: 75px; height: 75px; overflow: hidden; display: block; }
.c-award__art img { position: absolute; max-width: none; display: block; }
.c-award--empty { color: var(--midnight-400); }
.c-award--dark { background: var(--grey-600); }
.c-award--dark::before { background: var(--tv-base-black); }
.c-award--dark.c-award--empty { color: var(--grey-600); }
/* The row overlaps by 40: a -40 gap in the file's auto-layout. */
.c-awards { display: flex; }
.c-awards > .c-award + .c-award { margin-left: -40px; }
`);const Ae=(e="",t=!0,a="q")=>`<span class="c-award ${e}">${t?Wo(a,"c-award__art"):z("Trophy",38)}</span>`,Zl={renderOnly:!0,id:"c-award",title:"Award",group:"Identity",figma:"17228:53688",description:"The hexagonal reward chip, 81 x 90. Default carries the art at 75; Empty carries a glyph.",tokens:{colour:["Grey/600","Midnight/400","TV/Base/Black","TV/Base/Dark"],type:[]},variants:[{label:"Default",el:()=>H(Ae())},{label:"Empty",el:()=>H(Ae("c-award--empty",!1))},{label:"Default · on Base/Black",el:()=>H(Ae("c-award--dark"))},{label:"Empty · on Base/Black",el:()=>H(Ae("c-award--dark c-award--empty",!1))}],notes:["<strong>The shape is a vector, not a rounded rectangle.</strong> The file draws it as one path; it is a clip-path here, so the 4px edge follows the hexagon rather than a box.","The component set's own colours are Base/Black under Grey/600, and <em>every</em> instance in <code>Awards</code> overrides them to Base/Dark under Midnight/400. Both pairs are shown because the set and its only consumer disagree, and that is worth seeing rather than picking one."]},ed={renderOnly:!0,id:"c-awards",title:"Awards",group:"Identity",figma:"17228:53685",description:"Five Award chips overlapped by 40 — what a Game Format's haul looks like in one line.",tokens:{colour:["Midnight/400","TV/Base/Dark"],type:[]},variants:[{label:"Three earned, two empty",el:()=>H(`<span class="c-awards">${Ae("",!0,"tv")}${Ae("",!0,"check")}${Ae("",!0,"q")}${Ae("c-award--empty",!1)}${Ae("c-award--empty",!1)}</span>`)},{label:"All empty",el:()=>H(`<span class="c-awards">${Array(5).fill(Ae("c-award--empty",!1)).join("")}</span>`)}],notes:["The overlap is a <strong>negative</strong> 40 gap in the file's auto-layout: five 81-wide chips come to 245, not 405, and each chip covers half of the one before it. The last is on top, as it is in the file."]};F("css-c-htp",`
/* 460 x 264 at radius 20 on TV/Base/Neutral behind a 40 background blur. This
   is the card the redesign moved "How to Play" onto: in the old file the list
   sat straight on the photograph. */
.c-htp { width: 460px; box-sizing: border-box; display: flex; flex-direction: column; gap: 24px;
  padding: 32px 44px; border-radius: var(--tv-radius-l); background: var(--tv-base-neutral);
  backdrop-filter: blur(40px); }
.c-htp__h { ${de("heading-m")}; color: var(--tv-base-light); }
.c-htp__list { display: flex; flex-direction: column; gap: 20px; }
.c-htp__item { display: flex; align-items: center; gap: 16px; ${de("body-l")}; color: var(--tv-text-primary); }
.c-htp__item > svg { flex: none; color: var(--tv-button-primary-solid); }
`);F("css-c-klet",`
/* 64 square at radius 10 on TV/Button/Secondary. Focus is the 6 cyan ring and
   nothing else -- the plate does not change colour, which is what sets it
   apart from Keys. */
.c-klet { width: 64px; height: 64px; box-sizing: border-box; display: grid; place-items: center;
  border-radius: var(--tv-radius-s); background: var(--tv-button-secondary);
  ${de("heading-s")}; color: var(--tv-base-light); }
.c-klet.is-focus { box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }
`);const td={id:"c-keyboard-letter",title:"Keyboard Letter",group:"Controls",figma:"15397:44610",description:"One key of the on-screen keyboard, 64 square. Focus adds the ring and changes nothing else.",tokens:{colour:["TV/Base/Light","TV/Button/Secondary","TV/Focus/Ring Color"],type:["Heading/S"]},variants:[{label:"Default",el:()=>H('<span class="c-klet">Q</span>')},{label:"Focus",el:()=>H('<span class="c-klet is-focus">Q</span>')}],notes:["Not the same component as <code>Keys</code> (<code>3750:15653</code>), which is the remote's D-pad glyph and carries an inner shadow and a black arrow."]};F("css-c-mep",`
/* A 74 round chip carrying the episode number. Completed is Tags/Mission,
   uncompleted is Base/Neutral; the label is white in both. */
.c-mep { width: 74px; height: 74px; border-radius: 50%; display: grid; place-items: center;
  background: var(--tv-base-neutral); ${de("heading-m-caps")}; color: var(--web-text-primary); }
.c-mep.is-done { background: var(--tv-tags-mission); }
`);const ad={renderOnly:!0,id:"c-mission-episode",title:"Mission Episode",group:"Identity",figma:"15357:46210",description:"One episode of an Event, as a 74 round chip: Tags/Mission when it has been played, Base/Neutral when it has not.",tokens:{colour:["TV/Base/Neutral","TV/Tags/Mission","Web/Text/Primary"],type:["Heading/M CAPS"]},variants:[{label:"Completed",el:()=>H('<span class="c-mep is-done">E1</span>')},{label:"Uncompleted",el:()=>H('<span class="c-mep">E2</span>')}],notes:["The component is still called <code>Mission</code> in the file; the product calls the thing an <strong>Event</strong> (BA, 2026-11-06). The name is left as the file has it so the deep link matches.","Its label binds <code>Web/Text/Primary</code> — a web token on a TV component. Worth a look in the file; it resolves to the same white, so nothing renders wrong today."]};F("css-c-switch",`
/* 70 x 40 at radius 10, a 32 knob at radius 6. Off is a 50% white edge and a
   50% white knob pushed left; on is a solid white edge and knob pushed right;
   focus swaps the 2 edge for a 4 cyan one. Disabled is the off state at 35%. */
.c-switch { width: 70px; height: 40px; box-sizing: border-box; display: flex; align-items: center;
  padding: 4px; border-radius: var(--tv-radius-s); justify-content: flex-start;
  box-shadow: inset 0 0 0 2px var(--tv-transparent-white-50); }
.c-switch i { display: block; width: 32px; height: 32px; border-radius: 6px;
  background: var(--tv-transparent-white-50); }
.c-switch.is-on { justify-content: flex-end; box-shadow: inset 0 0 0 2px var(--tv-base-light); }
.c-switch.is-on i { background: var(--tv-base-light); }
.c-switch.is-focus { box-shadow: 0 0 0 4px var(--tv-focus-ring-color); }
.c-switch.is-disabled { opacity: .35; }
`);const od={id:"c-switch",title:"Switch",group:"Controls",figma:"17351:41791",description:"The 70 x 40 switch on its own, as Settings Item uses it. Five states.",tokens:{colour:["Cyan/400","TV/Base/Light","TV/Focus/Ring Color","TV/Transparent/White 50"],type:[]},variants:[{label:"Off",el:()=>H('<span class="c-switch"><i></i></span>')},{label:"Off · focus",el:()=>H('<span class="c-switch is-focus"><i></i></span>')},{label:"On",el:()=>H('<span class="c-switch is-on"><i></i></span>')},{label:"On · focus",el:()=>H('<span class="c-switch is-on is-focus"><i></i></span>')},{label:"Disabled",el:()=>H('<span class="c-switch is-disabled"><i></i></span>')}],notes:["<strong>Not the same component as <code>Toggle</code></strong> (<code>701:11494</code>), which is the whole 280 x 72 settings row with its label. This is the switch the redesign split out, and <code>Settings Item</code> is what replaced the row.","The two focus variants bind different tokens for the same colour — <code>Cyan/400</code> on the unchecked one, <code>TV/Focus/Ring Color</code> on the checked one. Same value, two names; worth tidying in the file."]};F("css-c-sitem",`
/* A full-width row between two White/20 hairlines, 44 above and below the
   content. The description is the same white at 50%, not a dim token. */
.c-sitem { width: 1584px; box-sizing: border-box; display: flex; flex-direction: column; gap: 44px;
  border-top: 1px solid var(--tv-border-white-20); border-bottom: 1px solid var(--tv-border-white-20);
  padding: 44px 0; }
.c-sitem__row { display: flex; align-items: center; gap: 20px; }
.c-sitem__text { flex: 1; display: flex; flex-direction: column; gap: 20px; }
.c-sitem__t { ${de("heading-m")}; color: var(--tv-base-light); }
.c-sitem__d { ${de("body-l")}; color: var(--tv-base-light); opacity: .5; }
`);const sd={renderOnly:!0,id:"c-settings-item",title:"Settings Item",group:"Controls",figma:"17616:25390",description:"One row of the Settings screen: a heading, a description at 50%, and the switch. Unavailable adds an explanation under it.",tokens:{colour:["TV/Base/Light","TV/Border/White 20","TV/Transparent/White 50"],type:["Body/L","Heading/M"]},wide:!0,variants:[{label:"Default",el:()=>H(`<div class="c-sitem"><div class="c-sitem__row">
      <span class="c-sitem__text"><span class="c-sitem__t">Personalized ads</span>
      <span class="c-sitem__d">Allow us to show ads based on your interests and activity.</span></span>
      <span class="c-switch is-on"><i></i></span></div></div>`)},{label:"Unavailable",el:()=>H(`<div class="c-sitem"><div class="c-sitem__row">
      <span class="c-sitem__text"><span class="c-sitem__t">Personalized ads</span>
      <span class="c-sitem__d">Allow us to show ads based on your interests and activity.</span>
      <span class="c-msg c-msg--info">${z("Info",24)}Not available on this device.</span></span>
      <span class="c-switch"><i></i></span></div></div>`)}],notes:["The hairlines are two zero-height vectors in the file, one above and one below, so consecutive rows double them up. Drawn as borders here, which is the same reading for a single row.","The Unavailable copy is this rebuild's, not the file's: the file nests an <code>Input messages</code> instance and leaves its text at the default. What it should say is a question for the BA."]};F("css-c-ncard",`
/* 827 x 180 at radius 40, padding 40. Light is Base/Light with black heading
   and an 80% dark body; Dark is Base/Neutral with a white heading and
   Text/Primary body. Both headings carry a 56 icon on the right of the line. */
.c-ncard { width: 827px; box-sizing: border-box; display: flex; flex-direction: column; gap: 8px;
  padding: 40px; border-radius: var(--tv-radius-xl); background: var(--tv-base-light); }
.c-ncard__h { display: flex; align-items: center; gap: 4px; ${de("heading-l")}; color: var(--tv-base-black); }
.c-ncard__h span { flex: 1; }
.c-ncard__h > svg { flex: none; color: var(--tv-transparent-dark-80); }
.c-ncard__b { ${de("heading-m")}; color: var(--tv-transparent-dark-80); }
.c-ncard--dark { background: var(--tv-base-neutral); }
.c-ncard--dark .c-ncard__h { color: var(--tv-base-light); }
.c-ncard--dark .c-ncard__h > svg { color: var(--tv-base-light); }
.c-ncard--dark .c-ncard__b { color: var(--tv-text-primary); }
`);const id={renderOnly:!0,id:"c-notification-card",title:"Notification",group:"Feedback",figma:"17351:23241",description:"The full-width message card, 827 x 180 at radius 40. Light carries good news, Dark carries a problem.",tokens:{colour:["TV/Base/Black","TV/Base/Light","TV/Base/Neutral","TV/Text/Primary","TV/Transparent/Dark 80"],type:["Heading/L","Heading/M"]},wide:!0,variants:[{label:"Light",el:()=>H(`<div class="c-ncard">
      <span class="c-ncard__h"><span>Welcome back, Alex!</span>${z("Account",56)}</span>
      <span class="c-ncard__b">Signed in as alex@mail.com</span></div>`)},{label:"Dark",el:()=>H(`<div class="c-ncard c-ncard--dark">
      <span class="c-ncard__h"><span>Too many attempts.</span>${z("Alert",56)}</span>
      <span class="c-ncard__b">Please wait a few minutes and try again.</span></div>`)}],notes:["<strong>Not the same component as <code>Notification Message</code></strong> (<code>2565:2660</code>), which is the small in-game banner. This one is the account-level card the redesign added.","The body is <code>Heading/M</code> in both, not a body style — unusual, and taken from the file rather than corrected."]},ds=(e,t,a,o)=>({id:e,title:t,group:"Identity",figma:a,description:o,renderOnly:!0,tokens:{colour:["TV/Base/Dark","TV/Base/Light","TV/Base/Neutral","TV/Button/Secondary","TV/Text/Primary"],type:["Body/L","Heading/L"]},variants:[]}),rd=ds("c-guest-invite","You’re playing as a guest","17633:32271","1664 × 136 on My Progression: the warning that a guest's progress lives on the device, and the pair of buttons out of it."),nd=ds("c-unlock-trophies","Unlock Pending Trophies","17633:31996","1664 × 181 in the Trophy Cabinet: what a guest sees above rewards they have earned but cannot use yet."),ld=ds("c-unlock-avatars","Unlock more avatars","17613:34819","768 × 479 over the avatar picker: the locked row, and the invitation to sign in for the rest of the set.");F("css-c-actc",`
/* 533 x 211 at radius 40. The six accent fills are flat hexes in the file and
   are NOT tokens -- they are per-statistic artwork, so they stay literal here.
   The art bleeds 272 square out of the bottom right corner. */
/* 533 x 211 at radius 40. The six accent fills are flat hexes in the file and
   are NOT tokens -- they are per-statistic artwork, so they stay literal here.
   The art is the file's own 1254 PNG per card, placed at the x/y and size the
   file gives it and allowed to bleed out of the corner. */
.c-actc { position: relative; display: block; flex: none; width: 533px; height: 211px;
  box-sizing: border-box; overflow: hidden;
  border-radius: var(--tv-radius-xl); color: var(--tv-base-light); }
.c-actc__art { position: absolute; display: block; max-width: none; pointer-events: none; }
.c-actc__in { position: relative; display: flex; flex-direction: column; gap: 32px; padding: 32px; }
.c-actc__h { display: flex; align-items: center; gap: 16px; ${de("body-l")}; line-height: 32px;
  white-space: nowrap; }
.c-actc__h > svg { flex: none; }
.c-actc__v { ${de("display-m")}; line-height: 34px; }
.c-actc__s { ${de("body-l")}; line-height: 17px; }
.c-actc-row { display: flex; gap: 32px; }
/* max-content, or the fit-to-width pass measures this box as the slot's width
   rather than the row's: a column flex container is block-level and fills its
   parent, so the three 533 cards inside overflowed instead of being scaled. */
.c-actc-group { display: flex; flex-direction: column; gap: 24px; width: max-content; }
.c-actc-group > b { ${de("label-m")}; color: var(--tv-text-primary); font-weight: inherit; }
`);const dd={answered:{bg:"#0E60E4",ico:"Prize Outline",t:"Questions Answered",v:"951",s:"+34 this week",art:[313,9,272]},correct:{bg:"#0196C3",ico:"Check",t:"Questions Correct",v:"214",s:"+28 this week",art:[344,21,256]},playtime:{bg:"#1BA310",ico:"Clock",t:"Current Playtime",v:"24h 35m",s:"+2h 10m this week",art:[338,28,256]},episodes:{bg:"#9C0028",ico:"Fire",t:"Episodes Played",v:"951",s:"+12 this week",art:[329,11,256]},percentage:{bg:"#6D07D6",ico:"Target",t:"Correct Percentage",v:"98%",s:"+3% vs last week",art:[323,16,292]},primetime:{bg:"#BC8900",ico:"Motion Play",t:"Prime Time Episodes Played",v:"15",s:"+3 this week",art:[330,19,269]}},ze=(e,t=!1)=>{const a=dd[e],[o,r,s]=a.art;return`<div class="c-actc" style="background:${a.bg}">
    <img class="c-actc__art" src="assets/progression/cards/${e}.png" alt=""
      style="left:${o}px;top:${r}px;width:${s}px;height:${s}px">
    <span class="c-actc__in"><span class="c-actc__h">${z(a.ico,32)}${a.t}</span>
    <span class="c-actc__v">${t?e==="playtime"?"0h 0m":e==="percentage"?"0%":"0":a.v}</span>
    <span class="c-actc__s">${t?"+0 this week":a.s}</span></span></div>`},cd={id:"c-activity-cards",title:"My Progression Activity Cards",group:"Identity",figma:"17633:32807",description:"The six statistics on My Progression, in two rows of three: Your activity and Performance.",tokens:{colour:["TV/Base/Light","TV/Text/Primary"],type:["Body/L","Display/M","Label/M"]},variants:[{label:"Your activity",el:()=>H(`<div class="c-actc-group"><b>Your activity</b><div class="c-actc-row">
      ${ze("answered")}${ze("correct")}${ze("playtime")}</div></div>`)},{label:"Performance",el:()=>H(`<div class="c-actc-group"><b>Performance</b><div class="c-actc-row">
      ${ze("episodes")}${ze("percentage")}${ze("primetime")}</div></div>`)},{label:"Your activity · empty",el:()=>H(`<div class="c-actc-group"><b>Your activity</b><div class="c-actc-row">
      ${ze("answered",!0)}${ze("correct",!0)}${ze("playtime",!0)}</div></div>`)}],notes:["<strong>The six fills are not tokens</strong> and never were — they are flat hexes on the frames, one per statistic. They stay literal here on purpose: tokenising them would invent six names the file does not have.","The artwork is the file's own PNG per card, at the box the file gives it — 272, 256, 292 or 269 square depending on the card — bleeding out of the right-hand corner. It used to be an icon standing in for it.",'<strong>There is no "Total Streak" card.</strong> This rebuild invented one, and put <em>Episodes Played</em> on the fill that belongs to it: the third Performance card is <strong>Prime Time Episodes Played</strong>. Corrected against the set on 2026-12-02.',"The labels are the glossary's: <strong>Questions Answered</strong> counts accepted attempts, <strong>Questions Correct</strong> the ones that were right, and <strong>Episodes Played</strong> counts distinct episodes — not finished play-throughs."]},Ua=e=>{const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild},La=e=>`font-family:var(--type-${e}-family);font-weight:var(--type-${e}-weight);font-size:var(--type-${e}-size);line-height:var(--type-${e}-line);letter-spacing:var(--type-${e}-tracking);text-transform:var(--type-${e}-case)`,ja="assets/components/show-thumb.jpg",Go="Family Feud",qo="S2 E4 • Human Weed Whacker • 45m";F("css-c-rail",`
.c-card { display: flex; flex-direction: column; gap: 16px; }
.c-card__art { position: relative; border-radius: var(--tv-radius-m); overflow: hidden;
  background: var(--tv-base-neutral); box-shadow: 0 0 0 1px var(--tv-border-white-20); }
.c-card__art img { width: 100%; height: 100%; object-fit: cover; display: block; }
.c-card.is-focus .c-card__art { box-shadow: 0 0 0 6px var(--tv-focus-ring-color); }
.c-card.is-prime .c-card__art { box-shadow: 0 0 0 1px var(--tv-game-ui-yellow); }
.c-card.is-skeleton .c-card__art { background: var(--tv-button-secondary); }
/* The bar is flush with the bottom of the still, inside its rounded corners --
   the art already clips, so nothing more is needed. */
.c-card__bar { position: absolute; left: 0; right: 0; bottom: 0; display: block; }
.c-card__title { ${La("heading-s")}; font-size: 24px; line-height: 28px; color: var(--tv-base-light); }
.c-card__sub { font-family: var(--type-body-m-family); font-size: 20px; line-height: 24px;
  color: var(--tv-text-primary); }
.c-card__meta { display: flex; flex-direction: column; gap: 4px; }
/* The counter that replaced the progress bar on Seen (Figma 629:4401, read
   2026-10-14). It is a Tag at a LARGER padding than the others -- 16/8 against
   NEW's 8/4, so 40 tall against 24 -- and it carries no icon.
   It sits in the SAME corner as NEW and PLAYED, bottom right, because the three
   are one slot that changes with the card's state: NEW -> 3/5 -> PLAYED.
   Re-read from 629:4401 on 2026-10-14: the tag is at x 321 y 172, 66 x 40, so
   13 from the right and 13 from the bottom; Seen carries no NEW pill, and the
   ProgressBar slot underneath is still there but hidden. */
.c-pill--count { right: 13px; bottom: 13px; left: auto; top: auto;
  height: 40px; padding: 8px 16px; border-radius: var(--tv-radius-xs);
  background: var(--tv-base-dark); color: var(--tv-base-light);
  font-family: var(--type-body-m-family); font-weight: var(--type-body-m-weight);
  font-size: var(--type-body-m-size); line-height: var(--type-body-m-line);
  letter-spacing: normal; text-transform: none; }
.c-card__ghost { height: 24px; border-radius: var(--tv-radius-xs); background: var(--tv-button-secondary); }
/* The placeholder tile is not a missing image: it is the brand mark on the
   neutral ground, which is what the file draws while the still loads. */
.c-card__ph { position: absolute; inset: 0; display: grid; place-items: center;
  background: var(--tv-base-neutral); }

.c-pill { position: absolute; display: inline-flex; align-items: center; gap: 6px;
  height: 24px; box-sizing: border-box; padding: 4px 8px; border-radius: var(--tv-radius-xs);
  ${La("label-s")}; white-space: nowrap; }
.c-pill--new   { background: var(--tv-tags-primary); color: var(--tv-base-black);
  right: 13px; bottom: 13px; }
.c-pill--prime { background: var(--tv-game-ui-yellow); color: var(--tv-base-black);
  left: 13px; top: 13px; }
.c-pill--played { background: var(--tv-base-dark); color: var(--tv-base-light);
  right: 13px; bottom: 13px; }
.c-pill--inter { background: var(--tv-base-dark); color: var(--tv-base-light);
  left: 13px; top: 13px; }
.c-pill > svg { flex: none; }

.c-sli { width: 812px; box-sizing: border-box; display: flex; gap: 20px; padding: 20px;
  border-radius: var(--tv-radius-m); }
.c-sli.is-focus { background: var(--tv-button-secondary);
  box-shadow: 0 0 0 6px var(--tv-focus-ring-color); }
.c-sli__art { width: 169px; height: 92px; position: relative; flex: none;
  border-radius: var(--tv-radius-xs); overflow: hidden; }
.c-sli__art img { width: 100%; height: 100%; object-fit: cover; display: block; }
.c-sli__art .c-pill--prime { left: 8px; top: 8px; }
.c-sli__art .c-pill--new { left: 8px; top: 60px; right: auto; bottom: auto; }
.c-sli__body { display: flex; flex-direction: column; gap: 12px; padding-top: 13px; }
.c-sli__title { ${La("heading-l")}; color: var(--tv-base-light); }
.c-sli__sub { ${La("body-l")}; color: var(--tv-text-primary); }

.c-section { display: flex; flex-direction: column; gap: 24px; }
.c-section__head { font-family: var(--type-heading-l-family);
  font-weight: var(--type-heading-l-weight); font-size: 32px; color: var(--tv-base-light); }
.c-section__rail { display: flex; gap: 24px; }
`);const Ya='<span class="c-pill c-pill--new">NEW</span>',cs=`<span class="c-pill c-pill--prime">${z("Crown",16)}PRIME TIME</span>`,Vs=`<span class="c-pill c-pill--played">${z("Done",16)}PLAYED</span>`,Ia={seen:{filled:[0,1,2],missed:[]},"seen-focus":{filled:[0,1,2],missed:[]},done:{filled:[0,1,2,3,4,5,6],missed:[]},missed:{filled:[0,2,4,5,6],missed:[1,3]},"missed-focus":{filled:[0,2,4,5,6],missed:[1,3]}},ge=(e,t,a,o="")=>{const r=a==="focus"||a==="prime-focus"||a==="seen-focus"||a==="missed-focus",s=a==="prime"||a==="prime-focus",i=["c-card",r&&"is-focus",s&&!r&&"is-prime",a==="skeleton"&&"is-skeleton"].filter(Boolean).join(" ");return Ua(`<div class="${i}" style="width:${e}px">
      <div class="c-card__art" style="height:${t}px">
        ${a==="skeleton"?"":a==="placeholder"?'<span class="c-card__ph"><img src="assets/flows/mark.svg" alt="" width="48" height="50"></span>':`<img src="${ja}" alt="">`}
        ${a==="skeleton"?"":s?cs:""}
        ${a==="skeleton"?"":o}
        ${a==="skeleton"?"":Ia[a]?a.startsWith("missed")?Vs:"":a==="played"?Vs:Ya}
        ${Ia[a]?`<span class="c-card__bar">${zt(Ia[a].filled,Ia[a].missed,e)}</span>`:""}
      </div>
      <div class="c-card__meta">${a==="skeleton"?`<span class="c-card__ghost" style="width:${e}px"></span><span class="c-card__ghost" style="width:100px"></span>`:`<span class="c-card__title">${Go}</span><span class="c-card__sub">${qo}</span>`}</div>
    </div>`)},pd={id:"c-rail-h",title:"Horizontal Rail Card",group:"Content",figma:"629:4401",description:"400 × 297 — the card every rail on the homepage is built from. Seventeen variants in the file; the four that carry the Progress Bar are Seen, Done and Missed episodes.",tokens:{colour:["TV/Base/Neutral","TV/Border/White 20","TV/Button/Primary Solid","TV/Button/Secondary","TV/Game UI/Yellow","TV/Tags/Primary","TV/Base/Light","TV/Base/Dark","TV/Text/Primary"],type:["Label/S"]},wide:!0,variants:[{label:"Default",el:()=>ge(400,225,"default")},{label:"Focus",el:()=>ge(400,225,"focus")},{label:"Prime Time",el:()=>ge(400,225,"prime")},{label:"Prime Time · Focus",el:()=>ge(400,225,"prime-focus")},{label:"Seen",el:()=>ge(400,225,"seen")},{label:"Seen · Focus",el:()=>ge(400,225,"seen-focus")},{label:"Done",el:()=>ge(400,225,"done")},{label:"Missed episodes",el:()=>ge(400,225,"missed")},{label:"Missed episodes · Focus",el:()=>ge(400,225,"missed-focus")},{label:"Played",el:()=>ge(400,225,"played")},{label:"Placeholder",el:()=>ge(400,225,"placeholder")},{label:"Skeleton",el:()=>ge(400,225,"skeleton")}],notes:["<strong>A rail is 1756 wide inside a 1760 content block</strong>, so the fourth card is cut by the screen edge — which is how a rail says there is more to the right. Recorded here because <code>Section — Trending</code>, which used to carry it, is no longer listed.","A rail's heading is <strong>32px and binds no text style</strong> — between <code>Heading/L</code> (36) and <code>Heading/S</code> (24), matching neither. Worth settling in the file: either the heading moves to a style, or a style is added for it.","<strong><code>Placeholder</code> has the same structure as <code>Default</code></strong> — same frames, same NEW tag, same copy — and differs only in which picture fills the still: the brand mark on the neutral ground instead of the show. It is what a card looks like before its art arrives, and it is <strong>not</strong> the <code>Skeleton</code>, which has no card at all, only grey bars.","<strong>Prime Time is marked twice over</strong>: a yellow crown pill at 13/13 <em>and</em> the card's border changing from <code>Border/White 20</code> to <code>Game UI/Yellow</code>. Focus then replaces that border with the 6px blue ring, so <strong>a focused Prime Time card loses its yellow edge</strong> and only the pill is left.","<strong><code>Seen</code> is a counter now, not a bar</strong> (Figma, 2026-10-14). It used to be an 8px progress bar across the bottom of the still; it is a <code>Base/Dark</code> tag reading <code>3/5</code>. Both focus states carry it.","<strong>NEW, <code>3/5</code> and PLAYED are one slot, bottom right</strong> — 13 from the right, 13 from the bottom — and they replace one another as the card is played: <code>NEW → 3/5 → PLAYED</code>. A card never shows two of them, and <code>Seen</code> carries no NEW pill. <em>Figma 629:4401 agrees, re-read 2026-10-14; an earlier note here said it sat bottom left, which it does not.</em>","The <code>ProgressBar</code> slot is <strong>still in the Figma component and still hidden</strong>. It is the bar the counter replaced, left in place rather than deleted — nothing draws it, here or there.","That counter tag is <strong>40 high where every other pill is 24</strong> — padding 16/8 against NEW's 8/4 — and it carries <strong>no icon</strong>, although the proposal's mock showed one.","<code>Played</code> is unchanged: it swaps the NEW pill for a dark PLAYED one with a tick.","The title and the episode line <strong>bind no text style</strong> — loose 24 and 20. Only the pills bind one (<code>Label/S</code>).","Focus is a <strong>6px</strong> ring where the idle border is 1px, both drawn OUTSIDE, so the card does not move when it takes focus."]},hd={id:"c-search-item",title:"Search List Item",group:"Content",figma:"8837:11368",description:"812 × 132 — one result in the search list: a still beside a Heading/L title and a Body/L episode line.",tokens:{colour:["TV/Button/Secondary","TV/Button/Primary Solid","TV/Game UI/Yellow","TV/Tags/Primary","TV/Base/Light","TV/Base/Dark","TV/Text/Primary"],type:["Heading/L","Body/L","Label/S"]},wide:!0,variants:[{label:"New · Default",el:()=>Ua(`<div class="c-sli">
        <div class="c-sli__art"><img src="${ja}" alt="">${Ya}</div>
        <div class="c-sli__body"><span class="c-sli__title">${Go}</span>
          <span class="c-sli__sub">${qo}</span></div></div>`)},{label:"New & Prime Time · Focus",el:()=>Ua(`<div class="c-sli is-focus">
        <div class="c-sli__art"><img src="${ja}" alt="">${cs}${Ya}</div>
        <div class="c-sli__body"><span class="c-sli__title">${Go}</span>
          <span class="c-sli__sub">${qo}</span></div></div>`)}],notes:["<strong>Unlike the rail cards, this one does bind its text styles</strong> — <code>Heading/L</code> for the title, <code>Body/L</code> for the episode line. Same two pieces of copy, two different typographic treatments across the file.","The row has <strong>no resting surface</strong>: it is transparent until focused, when it takes <code>Button/Secondary</code> and the 6px ring. So an unfocused list is a column of floating text.","Both pills stack on the <strong>left</strong> of the still here, where on a rail card NEW sits bottom-right. The pill placement is per surface, not per tag."]},gd={id:"c-search-item-image",title:"Search List Item Image",group:"Content",figma:"13914:21052",description:"169 × 92 — the still with its two pill slots, pulled out as a component of its own.",tokens:{colour:["TV/Game UI/Yellow","TV/Tags/Primary"],type:["Label/S"]},variants:[{label:"Both pills",el:()=>Ua(`<div class="c-sli__art"><img src="${ja}" alt="">${cs}${Ya}</div>`)}],notes:["It exists because the pills needed a frame to be positioned in. There is <strong>no equivalent component for the rail cards' stills</strong>, which position their pills directly — so one surface factored this out and the other did not."]},ud=e=>{const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild};F("css-c-roundtrack",`
/* ---------------------------------------------------------- Round Node (72)

   NOTHING IN THE FILE BINDS A VARIABLE -- every fill, stroke, radius and gap is
   a raw hex or a raw number. Each one is a token that already exists, so the
   rebuild binds the token and the component's notes say what the file has:

     #0A1663  TV/Base/Dark        the disc
     #FFC93D  TV/Game UI/Yellow   completed ring and tick badge
     #8D9BE0  TV/Text/Muted       missed ring and the not-reached numeral
     #C7D2FF  TV/Text/Primary     the hatch
     #FFFFFF 14%  TV/Progress Track   not-reached ring, and the connector

   The last one is worth naming: 14% white is not a round number anybody picks
   by eye, it is exactly TV/Progress Track, and this IS a progress track. The
   value is right and the binding is missing. */
.c-rn { --rn: 72px; --rn-border: 4px;
  position: relative; flex: none; box-sizing: border-box;
  width: var(--rn); height: var(--rn); border-radius: var(--tv-radius-full);
  background: var(--tv-base-dark);
  border: var(--rn-border) solid var(--tv-progress-track);
  display: grid; place-items: center;
  font-family: var(--type-heading-m-caps-family); font-weight: var(--type-heading-m-caps-weight);
  font-size: var(--type-heading-m-caps-size); line-height: 1;
  color: var(--tv-text-muted); }

.c-rn--done { border-color: var(--tv-game-ui-yellow); color: var(--tv-base-light); }

/* THE MISSED HATCH IS FOURTEEN RECTANGLES IN THE FILE -- 3 x 110, rotated 45,
   13 apart, clipped by a 64 circle. Here it is one repeating gradient: same
   3px stripe, same 9.19 perpendicular pitch (13 x cos 45), same direction.
   CSS 135deg gives bands that run lower-left to upper-right, which is what the
   file's +45 rotation draws. See the note on the component about why fourteen
   nodes per round is worth changing before Roku builds it. */
.c-rn--missed { background: color-mix(in srgb, var(--tv-text-muted) 35%, transparent);
  border-color: color-mix(in srgb, var(--tv-text-muted) 70%, transparent);
  color: var(--tv-base-light); overflow: hidden; }
.c-rn--missed::before { content: ''; position: absolute; inset: 0;
  border-radius: inherit;
  background: repeating-linear-gradient(135deg,
    color-mix(in srgb, var(--tv-text-primary) 50%, transparent) 0 3px,
    transparent 3px 9.19px); }
.c-rn > span { position: relative; }

/* The current mark is a ring 3 clear of the node, 3 thick -- the file draws an
   84 ellipse inside a 72 component, so it hangs 6 over the bounds on every
   side. Two shadows: the first spreads the gap, the second draws the ring. */
.c-rn.is-current { box-shadow: 0 0 0 3px transparent, 0 0 0 6px var(--tv-base-light); }

/* ------------------------------------------------------------- Round track */
.c-rt { display: flex; align-items: center; }
.c-rt__link { flex: none; width: 36px; height: 4px; background: var(--tv-progress-track); }
/* The edge summaries of the window option: 18 dots, 6 apart, carrying the same
   state as a node and no number. */
.c-rt__dots { display: flex; align-items: center; gap: 6px; flex: none; }
.c-rt__dot { width: 18px; height: 18px; border-radius: var(--tv-radius-full); flex: none;
  background: var(--tv-progress-track); }
.c-rt__dot--done { background: var(--tv-game-ui-yellow); }
.c-rt__dot--missed { background: color-mix(in srgb, var(--tv-text-muted) 70%, transparent); }

/* ------------------------------------------------------------ Playback HUD

   One plate for the track and the score, which is the PO's decision of
   2026-12-06. It is the product's own button plate: TV/Button/Secondary at
   TV/Radius/M, so the block does not introduce a new surface. */
.c-phud { display: inline-flex; align-items: center; gap: 32px;
  box-sizing: border-box; padding: 20px 32px;
  border-radius: var(--tv-radius-m); background: var(--tv-button-secondary); }
.c-phud__div { flex: none; width: 2px; height: 56px; background: var(--white-20); }
.c-phud__score { display: flex; align-items: baseline; gap: 12px; }
.c-phud__label { font-family: var(--type-heading-s-caps-family);
  font-weight: var(--type-heading-s-caps-weight); font-size: var(--type-heading-s-caps-size);
  line-height: var(--type-heading-s-caps-line); text-transform: var(--type-heading-s-caps-case);
  color: var(--tv-text-primary); white-space: nowrap; }
.c-phud__value { font-family: var(--type-heading-l-family); font-weight: var(--type-heading-l-weight);
  font-size: var(--type-heading-l-size); line-height: var(--type-heading-l-line);
  color: var(--tv-base-light); }

/* --------------------------------------------------------------- Score Badge
   The same plate, smaller: Fast Money's running total, top left, while the
   track and the score sit top right. */
.c-sbadge { display: inline-flex; align-items: baseline; gap: 12px;
  box-sizing: border-box; padding: 16px 24px;
  border-radius: var(--tv-radius-m); background: var(--tv-button-secondary); }

/* The demo ground: these only ever appear over the picture, so a flat page
   lies about the contrast. A dark still stands in for it. */
.c-rt-stage { display: flex; justify-content: flex-end; padding: 24px;
  border-radius: var(--tv-radius-m);
  background: linear-gradient(135deg, #2a1430 0%, #120a1c 55%, #1a0f10 100%); }
.c-rt-stage--left { justify-content: flex-start; }
`);const gt=(e,t,a=!1)=>`<span class="c-rn c-rn--${t}${a?" is-current":""}">
     <span>${e}</span>${t==="done"?`<svg class="c-rn__tick" width="26" height="26" viewBox="0 0 26 26" fill="none"
            style="position:absolute;right:-2px;bottom:-2px">
            <circle cx="13" cy="13" r="13" fill="var(--tv-game-ui-yellow)"/>
            <path d="M8.5 13.2 11.4 16 17.5 10" stroke="var(--tv-base-dark)" stroke-width="2.33"
              stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`:""}
   </span>`,lt=(e,t)=>{var o,r;const a=[];return(o=t==null?void 0:t.before)!=null&&o.length&&a.push(`<span class="c-rt__dots">${t.before.map(s=>`<i class="c-rt__dot c-rt__dot--${s}"></i>`).join("")}</span>`),e.forEach(s=>a.push(gt(s.n,s.state,s.current))),(r=t==null?void 0:t.after)!=null&&r.length&&a.push(`<span class="c-rt__dots">${t.after.map(s=>`<i class="c-rt__dot c-rt__dot--${s}"></i>`).join("")}</span>`),`<div class="c-rt">${a.join('<i class="c-rt__link"></i>')}</div>`},dt=(e,t,a)=>`<div class="c-phud">${e}
    <span class="c-phud__div"></span>
    <span class="c-phud__score">
      <span class="c-phud__label">${t}</span>
      <span class="c-phud__value">${a}</span>
    </span></div>`,Hs=(e,t)=>`<div class="c-sbadge"><span class="c-phud__label">${e}</span>
     <span class="c-phud__value">${t}</span></div>`,re=(e,t=!1)=>ud(`<div class="c-rt-stage${t?" c-rt-stage--left":""}">${e}</div>`),md=[{n:1,state:"next",current:!0},{n:2,state:"next"},{n:3,state:"next"},{n:4,state:"next"},{n:5,state:"next"}],fd=[{n:1,state:"done"},{n:2,state:"missed"},{n:3,state:"next",current:!0},{n:4,state:"next"},{n:5,state:"next"}],Ra=[{n:1,state:"done"},{n:2,state:"done"},{n:3,state:"missed"},{n:4,state:"done"},{n:5,state:"next",current:!0}],bd={id:"c-round-node",title:"Round Node",group:"Game",figma:"18493:29504",description:"72 circle, one round of the playback track. <strong>Three states and a Current mark</strong>, not four states: completed, missed and not reached come from the Keep Playing rule (PTV-899 FR-11), and current is a ring laid over whichever of the three the round is in. <strong>Draft for PTV-1396, agent-generated, not in the Library.</strong>",tokens:{colour:["TV/Base/Dark","TV/Base/Light","TV/Game UI/Yellow","TV/Text/Muted","TV/Text/Primary","TV/Progress Track"],type:[]},variants:[{label:"Completed",el:()=>re(gt(1,"done"))},{label:"Missed",el:()=>re(gt(2,"missed"))},{label:"Not reached",el:()=>re(gt(3,"next"))},{label:"Completed + current",el:()=>re(gt(1,"done",!0))},{label:"Missed + current",el:()=>re(gt(2,"missed",!0))},{label:"Not reached + current",el:()=>re(gt(3,"next",!0))}],notes:["<strong>Nothing in the draft bound a variable; all of it does now.</strong> 154 fills, 64 strokes and 4 radii were raw hexes and raw numbers, and every one was a token that already existed: <code>#0A1663</code> is <code>TV/Base/Dark</code>, <code>#FFC93D</code> is <code>TV/Game UI/Yellow</code>, <code>#8D9BE0</code> is <code>TV/Text/Muted</code>, <code>#C7D2FF</code> is <code>TV/Text/Primary</code>, <code>#1D34B0</code> is <code>TV/Button/Secondary</code>. Bound in the file on 2026-12-07, nothing left over.","The one worth naming: the not-reached ring and the connector are white at <strong>14%</strong>, which is not a number anybody picks by eye. It is exactly <code>TV/Progress/Track</code>, and this <em>is</em> a progress track. The value was right and only the binding was missing.",'<strong>The component description describes a different component.</strong> It says <em>"Completed TV/Tags/Mission (Lavender/300); Skipped TV/Text/Primary, dashed, NEW state; Current White with a Lavender/300 ring; Not played TV/Text/Muted"</em>. What is drawn is gold <code>#FFC93D</code> for completed, a lavender hatch for missed, a white ring for current. It also names a <strong>Skipped</strong> state that the PO ruled out on 2026-12-06. An agent reads the description first, so this one will produce the wrong component.',"<strong>The missed hatch is fourteen rotated rectangles</strong> — 3 × 110 each, clipped by a circle — per node, per round. Ten rounds is 140 nodes of hatch alone. On Roku that is worth one image fill or one vector instead. Rebuilt here as a single repeating gradient at the file's own 3px stripe and 9.19 pitch.","<strong>The current ring hangs outside the component.</strong> The halo is an 84 ellipse inside a 72 component, so it overflows by 6 on every side and eats into the gap to its neighbours. Reproduced, because the track is drawn to it — but a component whose art leaves its own bounds will fight every auto-layout it is put in.","The numeral was a loose <strong>Rubik SemiBold 30</strong> — a size that is not on the scale (… 24, 32, 36 …) and a weight the scale does not carry at that size. It binds <code>Heading/M CAPS</code> now, Rubik Medium 32: the nearest real style, one step lighter and two pixels larger. <strong>The alternative is <code>Game/S</code></strong>, Roboto Condensed SemiBold 32, which is what the product uses for numbers inside a game — but it changes the typeface, so it is a call for design rather than a repair.","<strong>Two rings on one circle when a completed round is current</strong>: the gold 4px ring and the white 3px halo, 3 apart. At 72 that reads as noise rather than as a state. Worth deciding whether current replaces the ring instead of adding to it."]},vd={id:"c-playback-hud",title:"Playback HUD",group:"Game",figma:"18493:29562",description:"The round track and the score on <strong>one plate</strong>, top right, shown while no round is on screen (PO, 2026-12-06). The plate is the product's own button surface — <code>TV/Button/Secondary</code> at <code>TV/Radius/M</code> — so the block adds no new material. <strong>Draft for PTV-1396.</strong>",tokens:{colour:["TV/Button/Secondary","TV/Base/Light","TV/Text/Primary","TV/Progress Track","White/20%"],type:["Body/L"]},wide:!0,variants:[{label:"A1 Start of playback",el:()=>re(dt(lt(md),"Score","0"))},{label:"A2 After Keep Playing",el:()=>re(dt(lt(fd),"Score","0"))},{label:"A7 Points",el:()=>re(dt(lt(Ra),"Score","72"))},{label:"A7 Fraction",el:()=>re(dt(lt(Ra),"Score","1/3"))},{label:"A7 Family Feud main rounds",el:()=>re(dt(lt(Ra),"Main Rounds","357"))},{label:"A7 Millionaire",el:()=>re(dt(lt(Ra),"Score","1"))},{label:"A6 Ten rounds: a window of five",el:()=>re(dt(lt([{n:4,state:"done"},{n:5,state:"done"},{n:6,state:"done"},{n:7,state:"next",current:!0},{n:8,state:"next"}],{before:["done","done","missed"],after:["next","next"]}),"Score","0"))}],notes:[`<strong>Ten rounds: the window of five was chosen, and the other option was deleted from the file on 2026-12-07.</strong> The two were "all ten, nodes shrunk to 48" and "a window of five with the rest as dots". The deleted one dropped the numeral to <strong>21</strong>, under the size this product treats as readable at three metres, and it changed the block from <strong>869 × 96</strong> to the five-round block's 112 — so the panel moved between a five-round episode and a ten-round one. The window holds the node at 72, the numeral at 32 and the height at 112.`,"It is <strong>not</strong> the narrower of the two: the window is <strong>929</strong> wide against 869, because two dot groups plus their connectors cost more than five shrunken nodes save. At the top right of a 1920 frame that is 60px, and it buys a track that can be read. Recorded because the option was picked <em>against</em> its own stated reason for existing.",'What the window loses is <strong>which</strong> rounds are off-screen. The dots carry state — gold, lavender, grey — but no number, so "how far back was the one I missed" cannot be answered from them. Accepted: the state is the thing a viewer wants, the ordinal is not.',"<strong>Still open, and it should have come first: how many rounds a real episode has.</strong> Nothing in the draft or in the specs says. If ten is rare then both options were a lot of design for an edge case, and the five-round block is the whole story.","<strong>The chosen panel is a hand-built frame, not an instance of this component.</strong> For the window to be real it has to become a variant or a property of Playback HUD. Left as it is, because that is a build decision rather than a repair.","The score slot is four different things across A7 — points, a fraction, <code>Main Rounds</code>, a Millionaire point count — and the plate's width moves with each (749, 769, 772, 876). On a right-aligned block that means the left edge walks as the score changes. Worth a minimum width."]},wd={id:"c-score-badge",title:"Score Badge",group:"Game",figma:"18493:29577",description:"The same plate without the track: Fast Money's running total top left while the track holds the top right (A3), and the score alone while a round is on screen and the track is hidden (A5). <strong>Draft for PTV-1396.</strong>",tokens:{colour:["TV/Button/Secondary","TV/Base/Light","TV/Text/Primary"],type:["Body/L"]},variants:[{label:"A3 Fast Money",el:()=>re(Hs("Fast Money","125/200"),!0)},{label:"A5 Round on screen: score only",el:()=>re(Hs("Score","72"))}],notes:["Both texts bind a style now. The label was a loose Rubik Regular 24 and binds <code>Heading/S CAPS</code>, Rubik Medium 24/28 — the line height is exactly what the node already measured, so nothing moved, and the weight went up one step.","<strong>The value lost weight, and that is a question rather than a repair.</strong> It was Rubik <strong>Bold</strong> 36, and no style in the file is Rubik Bold 36 — Bold appears only at 64 (<code>Display/L Bold</code>) and at 14 (<code>Web/Label/Primary</code>). It binds <code>Heading/L</code>, Rubik Medium 36. If the score should read heavier than its label, the honest fix is a new <code>Heading/L Bold</code> in the file rather than a loose weight on one component — <strong>design's call, not done here</strong>, because adding a text style changes the token export too.","A5 is the rule that the track is <strong>never</strong> on screen at the same time as a round, so this is what playback looks like for most of an episode. It is the same plate, which is the right call."]},yd=[cr,pr,hr,gr,ur,td,mr,od,sd,fr,br,rn,Jr,rl,vr,ul,wr,tn,Dl,an,on,cn,sn,Pl,Nl,jl,Ul,Ql,Wl,yr,Zl,ed,Jl,ad,rd,nd,ld,cd,xr,kr,en,fl,pn,_r,Xl,pd,hd,gd,$r,Tr,Sr,nn,Cr,Ar,id,Fr,Er,Lr,Ir,Rr,Mr,zr,Br,Pr,Dr,Or,Vr,Hr,Nr,Wr,Gr,qr,Ur,dn,ln,jr,bd,vd,wd],Uo=yd.map(e=>({id:e.id,title:e.title,kind:"component",section:"Components",badge:{text:e.group,tone:"ready"},open:t=>{t.innerHTML="";const a=zl(e);return t.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}})),Ns="Gd6wyiODkYk46DjaeyqU9o",xd="8xp07iLM4Idw7I3EwYVLZO",kd=(e,t=Ns)=>`https://www.figma.com/design/${t}/${t===Ns?"OTT-TV-Design":"OTT-TV-Design-Redesign"}?node-id=${e.replace(":","-")}`;F("css-flow-figma",`
.flow__hint { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.card__links a[hidden] { display: none; }   /* .btn sets display, which beats [hidden] */
`);function pe(e,t,a,o="",r){var n;e.textContent=`${t}${a?` — ${a}`:""}${o?`  ·  ${o}`:""}`;const s=(n=e.closest(".card"))==null?void 0:n.querySelector(".card__head");if(!s)return;let i=s.querySelector(".card__links");i||(i=document.createElement("span"),i.className="card__links",i.innerHTML='<a class="btn" target="_blank" rel="noopener">Open in Figma</a>',s.appendChild(i));const d=i.querySelector("a");d.hidden=!a,a&&(d.href=kd(a,r))}const Lt=e=>`font-family:var(--type-${e}-family);font-weight:var(--type-${e}-weight);font-size:var(--type-${e}-size);line-height:var(--type-${e}-line);letter-spacing:var(--type-${e}-tracking);text-transform:var(--type-${e}-case)`;F("css-flow-auth",`
.flow { display: flex; flex-direction: column; gap: 14px; }
.flow__frame { position: relative; overflow: hidden; border: 1px solid var(--border);
  border-radius: 12px; background: var(--tv-base-dark); }
.flow__stage {
  width: 1920px; height: 1080px; transform-origin: left top; position: absolute;
  /* The redesign's own ground, exported from Background / Midnight Stars
     (17006:38586) in OTT TV Design - Redesign on 2026-12-01. The old
     assets/flows/auth-bg.jpg was an export of the near-black file. */
  background: var(--tv-base-dark) url('assets/redesign/background-midnight-stars.jpg') center / cover no-repeat;
  color: var(--tv-base-light);
}
.flow__el { position: absolute; }
.flow__logo { width: 200px; height: 45px; }
.flow__logo img { width: 100%; height: 100%; display: block; }

/* Figma positions a text node by the top of its GLYPH box; CSS positions it by
   the top of its LINE box, and the two differ by half the leading. Without the
   correction every heading sits lower than the file has it -- which is what put
   the tick on "Let's Play!" above its own words instead of beside them. The
   offset is (line-height - glyph height) / 2 and is constant per style, so it
   holds for a wrapped block as well as a single line. */
.flow__d-xl { ${Lt("display-xl")}; margin: -10.5px 0 0; }   /* 96/88, glyphs 67 */
.flow__d-l  { ${Lt("display-l")};  margin: -21.5px 0 0; }   /* 64/88, glyphs 45 */
.flow__h-l  { ${Lt("heading-l")};  margin: -1px 0 0; white-space: pre-line; }
.flow__h-m  { ${Lt("heading-m")};  margin: -1px 0 0; color: var(--tv-base-light); }
.flow__b-l  { ${Lt("body-l")};     margin: -11px 0 0; color: var(--tv-base-light); }

.flow__tabs { display: flex; gap: 24px; }
.flow__tabs .c-tab { width: 343px; }
.flow__btn .c-btn { width: 100%; }
.flow__chk { display: flex; align-items: center; gap: 12px; height: 40px; ${Lt("body-l")}; }

.flow__qr { width: 320px; height: 320px; border-radius: 12px; overflow: hidden;
  background: var(--tv-base-light); }
.flow__qr img { width: 100%; height: 100%; display: block; }

/* Age check: a label and date fields built on the Input box; typed on the digit keyboard.
   Drawn in OTT TV Design - Redesign as "Sign Up - Age check: date of birth". */
.flow__lab  { font-family: 'Rubik'; font-weight: 500; font-size: 24px; line-height: 28px; margin: 0; }
.flow__note { font-family: 'Rubik'; font-size: 20px; line-height: 24px; margin: 0; opacity: .5; }
.flow__date .c-input { width: 100%; }

.flow__map { margin-top: 6px; }
.flow__hint { font-family: var(--mono); font-size: 11px; color: var(--text-muted); margin: 0; }
.flow__notes { margin: 0; padding-left: 18px; display: grid; gap: 6px;
  font-size: 13px; line-height: 1.5; color: var(--text-dim); }
.flow__notes code { font-family: var(--mono); font-size: .92em; }
`);const _d="Access your profiles, groups, and leaderboard progress. Pick up where you left off.",ia="Sign up on this device or use the link playalong.net/{code}",ra="Terms & Privacy Policy are available at playalong.net/{code}",So="Provide your account email address and we’ll send you an email with a link to reset your password.",Zt=(e,t,a)=>[{t:"logo",x:140,y:e},{t:"text",x:140,y:e+89,w:710,cls:"flow__d-xl",s:"Sign In"},{t:"text",x:140,y:e+200,w:710,cls:"flow__h-m",s:_d},{t:"tabs",x:140,y:e+316,sel:t,go:a}],$d="Used only to check your age. Not stored.",Td="Sorry, we can’t create an account for you.",Sd="PlayAlong accounts are for people 13 or older.",Ws=e=>[{t:"logo",x:140,y:122},{t:"text",x:140,y:210,w:710,cls:"flow__d-xl",s:"Sign Up"},{t:"text",x:140,y:321,w:710,cls:"flow__h-m",s:ia},{t:"input",x:140,y:457,state:"typed",s:"alexunder@gmail.com"},{t:"input",x:140,y:553,state:"typed",s:"************"},{t:"text",x:140,y:649,w:710,cls:"flow__lab",s:"Date of birth"},{t:"date",x:140,y:693,w:200,s:e?"04":"MM",ph:!e,typing:!e,go:"signup-dob-typed"},{t:"date",x:364,y:693,w:200,s:e?"12":"DD",ph:!e,go:"signup-dob-typed"},{t:"date",x:588,y:693,w:262,s:e?"1990":"YYYY",ph:!e,go:"signup-dob-typed"},{t:"text",x:140,y:781,w:710,cls:"flow__note",s:$d},{t:"btn",x:140,y:829,w:710,look:"primary",dis:!e,s:"Continue",go:"done"},{t:"text",x:140,y:941,w:710,cls:"flow__b-l",s:ra},...e?[]:[{t:"kb",x:1198,y:173,go:"signup-dob-typed",digit:!0}]],Ot=[{id:"entry",title:"Entry",frame:"Login -1",node:"7144:6579",focus:3,els:[{t:"logo",x:140,y:170},{t:"text",x:140,y:259,w:710,cls:"flow__d-xl",s:"Play the shows you love."},{t:"text",x:140,y:458,w:710,cls:"flow__h-m",s:"Sign in or play as a guest."},{t:"btn",x:140,y:558,w:710,look:"primary",s:"Sign In",go:"signin"},{t:"btn",x:140,y:650,w:710,look:"secondary",s:"Sign Up",go:"signup"},{t:"btn",x:140,y:742,w:710,look:"outline",s:"Continue as Guest",go:"done"},{t:"text",x:140,y:854,w:710,cls:"flow__b-l",s:"Create an account to save progress. Visit playalong.net/activate on your device."}]},{id:"signin",title:"Sign In",frame:"Login- 6",node:"7252:8011",focus:4,back:"entry",els:[...Zt(142,1,["qr","signin"]),{t:"input",x:140,y:578,state:"focus",s:"Email Address",go:"signin-keyboard"},{t:"input",x:140,y:674,state:"default",s:"Password",go:"signin-keyboard"},{t:"btn",x:140,y:770,w:710,look:"primary",dis:!0,s:"Continue"},{t:"btn",x:140,y:866,w:710,look:"ghost",s:"Forgot Password?",go:"reset"}]},{id:"signin-keyboard",title:"Sign In · keyboard",frame:"Login- 8 — React Native",node:"7252:8259",focus:8,back:"signin",els:[...Zt(142,1,["qr","signin"]),{t:"input",x:140,y:578,state:"typing",s:"abc"},{t:"input",x:140,y:674,state:"default",s:"Password"},{t:"btn",x:140,y:770,w:710,look:"primary",dis:!0,s:"Continue"},{t:"btn",x:140,y:866,w:710,look:"ghost",s:"Forgot Password?",go:"reset"},{t:"kb",x:1198,y:173,go:"signin-typed"}]},{id:"signin-typed",title:"Sign In · filled",frame:"Login- Processing - 1",node:"7585:7594",focus:6,back:"signin",els:[...Zt(142,1,["qr","signin"]),{t:"input",x:140,y:578,state:"typed",s:"alexunder@gmail.com"},{t:"input",x:140,y:674,state:"typed",s:"************"},{t:"btn",x:140,y:770,w:710,look:"primary",s:"Continue",go:"done"},{t:"btn",x:140,y:866,w:710,look:"ghost",s:"Forgot Password?",go:"reset"}]},{id:"signin-error",title:"Sign In · alert",frame:"Login- 7",node:"7252:8139",focus:4,back:"signin",els:[...Zt(100,1,["qr","signin"]),{t:"input",x:140,y:536,state:"alert-focus",s:"Email Address",msg:"Message text"},{t:"input",x:140,y:674,state:"alert",s:"Password",msg:"Message text"},{t:"btn",x:140,y:812,w:710,look:"primary",dis:!0,s:"Continue"},{t:"btn",x:140,y:908,w:710,look:"ghost",s:"Forgot Password?",go:"reset"}]},{id:"signin-show",title:"Sign In · show password",frame:"Login- 12",node:"10432:14776",focus:6,back:"signin",els:[...Zt(110,1,["qr","signin"]),{t:"input",x:140,y:546,state:"default",s:"Email Address"},{t:"input",x:140,y:642,state:"typed",s:"******"},{t:"chk",x:140,y:738,s:"Show Password"},{t:"btn",x:140,y:802,w:710,look:"primary",dis:!0,s:"Continue"},{t:"btn",x:140,y:898,w:710,look:"ghost",s:"Forgot Password?",go:"reset"}]},{id:"qr",title:"Sign In · QR",frame:"Sign Up - 14",node:"7252:9291",focus:3,back:"signin",els:[{t:"logo",x:140,y:144},{t:"text",x:140,y:233,w:710,cls:"flow__d-xl",s:"Sign In"},{t:"text",x:140,y:344,w:710,cls:"flow__h-m",s:"Scan the QR code (with your mobile device) or use web-address below to manually authenticate with your TV device"},{t:"tabs",x:140,y:496,sel:0,go:["qr","signin"]},{t:"qr",x:140,y:616},{t:"text",x:652,y:669,w:532,cls:"flow__h-l",s:`Visit
playalong.net/authenticate
and enter the code below`},{t:"text",x:540,y:767,w:32,cls:"flow__b-l",s:"OR"},{t:"text",x:652,y:815,w:511,cls:"flow__d-xl",s:"698102"}]},{id:"reset",title:"Reset",frame:"Reset Pass - 1",node:"7252:8596",focus:3,back:"signin",els:[{t:"logo",x:140,y:226},{t:"text",x:140,y:315,w:899,cls:"flow__d-xl",s:"Reset your password"},{t:"text",x:140,y:514,w:710,cls:"flow__h-m",s:So},{t:"input",x:140,y:686,state:"focus",s:"Email Address",go:"reset-keyboard"},{t:"btn",x:140,y:782,w:710,look:"primary",dis:!0,s:"Reset password"}]},{id:"reset-keyboard",title:"Reset · keyboard",frame:"Reset Pass - 3",node:"9038:11487",focus:4,back:"reset",els:[{t:"logo",x:140,y:226},{t:"text",x:140,y:315,w:899,cls:"flow__d-xl",s:"Reset your password"},{t:"text",x:140,y:514,w:710,cls:"flow__h-m",s:So},{t:"input",x:140,y:686,state:"typing",s:"abc"},{t:"btn",x:140,y:782,w:710,look:"primary",s:"Reset password",go:"reset-typed"},{t:"kb",x:1198,y:173,go:"reset-typed"}]},{id:"reset-typed",title:"Reset · filled",frame:"Reset Pass - 4",node:"9613:12767",focus:4,back:"reset",els:[{t:"logo",x:140,y:226},{t:"text",x:140,y:315,w:899,cls:"flow__d-xl",s:"Reset your password"},{t:"text",x:140,y:514,w:710,cls:"flow__h-m",s:So},{t:"input",x:140,y:686,state:"typed",s:"abc"},{t:"btn",x:140,y:782,w:710,look:"primary",s:"",go:"reset-sent"}]},{id:"reset-sent",title:"Link sent",frame:"Reset Pass - 2",node:"7252:8781",focus:4,back:"signin",els:[{t:"logo",x:140,y:292},{t:"icon",x:140,y:400,size:64,name:"Check Filled"},{t:"text",x:228,y:410,w:546,cls:"flow__d-l",s:"Link has been sent!"},{t:"text",x:140,y:508,w:710,cls:"flow__h-m",s:"An email containing a link to reset your password will be sent to the address on record. If you do not receive one shortly, please try again."},{t:"btn",x:140,y:716,w:710,look:"primary",s:"Back to Sign In",go:"signin"}]},{id:"signup",title:"Sign Up",frame:"Sign Up - 11 (with links)",node:"7252:8930",focus:3,back:"entry",els:[{t:"logo",x:140,y:212},{t:"text",x:140,y:300,w:710,cls:"flow__d-xl",s:"Sign Up"},{t:"text",x:140,y:411,w:710,cls:"flow__h-m",s:ia},{t:"input",x:140,y:547,state:"focus",s:"Email Address",go:"signup-keyboard"},{t:"input",x:140,y:643,state:"default",s:"Password",go:"signup-keyboard"},{t:"btn",x:140,y:739,w:710,look:"primary",dis:!0,s:"Continue"},{t:"text",x:140,y:851,w:710,cls:"flow__b-l",s:ra}]},{id:"signup-keyboard",title:"Sign Up · keyboard",frame:"Sign Up - 15 — React Native",node:"7524:22828",focus:6,back:"signup",els:[{t:"logo",x:140,y:212},{t:"text",x:140,y:300,w:710,cls:"flow__d-xl",s:"Sign Up"},{t:"text",x:140,y:411,w:710,cls:"flow__h-m",s:ia},{t:"input",x:140,y:547,state:"typing",s:"abc"},{t:"input",x:140,y:643,state:"default",s:"Password"},{t:"btn",x:140,y:739,w:710,look:"primary",dis:!0,s:"Continue"},{t:"text",x:140,y:851,w:710,cls:"flow__b-l",s:ra},{t:"kb",x:1198,y:173,go:"signup-typed"}]},{id:"signup-error",title:"Sign Up · alert",frame:"Sign Up - 12",node:"7252:9045",focus:3,back:"signup",els:[{t:"logo",x:140,y:162},{t:"text",x:140,y:250,w:710,cls:"flow__d-xl",s:"Sign Up"},{t:"text",x:140,y:361,w:710,cls:"flow__h-m",s:ia},{t:"input",x:140,y:497,state:"alert-focus",s:"Email Address",msg:"This e-mail address is already in use"},{t:"input",x:140,y:635,state:"alert",s:"Password",msg:"Password must be at least 8 characters long and contain at least 1 lower case letter, 1 upper case letter and 1 digit"},{t:"btn",x:140,y:789,w:710,look:"primary",dis:!0,s:"Continue"},{t:"text",x:140,y:901,w:710,cls:"flow__b-l",s:ra}]},{id:"signup-typed",title:"Sign Up · filled",frame:"Sign Up - Processing - 1",node:"7585:7679",focus:5,back:"signup",els:[{t:"logo",x:140,y:212},{t:"text",x:140,y:300,w:710,cls:"flow__d-xl",s:"Sign Up"},{t:"text",x:140,y:411,w:710,cls:"flow__h-m",s:ia},{t:"input",x:140,y:547,state:"typed",s:"alexunder@gmail.com"},{t:"input",x:140,y:643,state:"typed",s:"************"},{t:"btn",x:140,y:739,w:710,look:"primary",s:"Continue",go:"done"},{t:"text",x:140,y:851,w:710,cls:"flow__b-l",s:ra}]},{id:"done",title:"Let’s Play!",frame:"Sign Up - 13",node:"7252:9177",focus:4,back:"entry",els:[{t:"logo",x:140,y:328},{t:"icon",x:140,y:436,size:64,name:"Check Filled"},{t:"text",x:228,y:446,w:287,cls:"flow__d-l",s:"Let's Play!"},{t:"text",x:140,y:544,w:710,cls:"flow__h-m",s:"You're all set!  Track your progress, earn badges, join challenges.  Let's go!"},{t:"btn",x:140,y:680,w:710,look:"primary",s:"PlayAlong!",go:"entry"}]}],Cd=[{id:"signup-dob",title:"Age · date of birth",frame:"Sign Up - Age - Date - 1",node:"17484:23470",redesign:!0,focus:12,back:"signup",els:Ws(!1)},{id:"signup-dob-typed",title:"Age · date filled",frame:"Sign Up - Age - Date - 2",node:"17484:23868",redesign:!0,focus:10,back:"signup-dob",els:Ws(!0)},{id:"age-sorry",title:"Under 13 · Sorry",frame:"Sign Up - Age - Under 13",node:"17484:24184",redesign:!0,focus:3,back:"entry-no-signup",els:[{t:"logo",x:140,y:311},{t:"text",x:140,y:420,w:710,cls:"flow__d-l",s:Td},{t:"text",x:140,y:597,w:710,cls:"flow__h-m",s:Sd},{t:"btn",x:140,y:697,w:710,look:"primary",s:"Continue as Guest",go:"done"}]},{id:"entry-no-signup",title:"Entry · no Sign Up",frame:"Login -1 - after Under 13 (no Sign Up)",node:"17484:24256",redesign:!0,focus:3,els:Ot[0].els.filter(e=>!(e.t==="btn"&&e.s==="Sign Up"))}];Ot.push(...Cd);const Ad=["<strong>Age check (2026-11-20).</strong> The “I confirm that I am 18 or older” checkbox is replaced by the <strong>date of birth</strong>, typed on the digit keyboard; no threshold on screen, the age is computed on Continue and the date is not kept. <strong>Under 13</strong>: “Sorry, we can’t create an account for you. PlayAlong accounts are for people 13 or older.” — and Sign Up is not offered again on that device (Entry without Sign Up), so a different date cannot be tried. The same on the web. Frames in <em>OTT TV Design - Redesign</em>.","Every string, every x and every y is read out of the file on 2026-10-13. Nothing here is written to fill a gap — where the file is empty, so is this.","The alert copy on <strong>Login- 7</strong> is the literal placeholder <code>Message text</code>, twice. The file never writes the real sign-in errors; only <strong>Sign Up - 12</strong> carries sentences. <strong>Needs the copy.</strong>","The button on <strong>Reset Pass - 4</strong> has <strong>no label at all</strong> — its text node is gone, while the same button reads <code>Reset password</code> on frames 1 and 3. Drawn empty here. <strong>A file defect.</strong>","The Sign In column sits at a different height on every frame that uses it: y = 142 on Login- 6 and on the processing frame, 110 on Login- 12, 100 on Login- 7. The tabs, inputs and buttons all move with it. <strong>Probably unintended.</strong>","Only <strong>Sign Up - 14</strong> draws the QR tab, and it is a Sign Up frame titled <em>Sign In</em>. The Email tab is selected on every other frame, so this rebuild wires the two tabs together — which the file does not.","The background is the <code>Splash Screen</code> component exported flat, because it is a collage of more than twenty posters under four gradients. A picture here; a component in a client.","The keyboard’s two icon keys are blank 44 × 44 frames in the file. <code>Delete</code> and <code>Mic</code> are read from their positions, not measured.","There is a second, narrower auth flow for web and mobile — <code>Digit Code</code>, <code>Mobile Login</code>, <code>Sign Up 16–20</code>. A separate set of frames, not in here."],Fd={"signin-error":[1,0,!0],qr:[2,0],"signin-show":[0,1,!0],signin:[1,1],"signin-keyboard":[2,1],"signin-typed":[3,1],entry:[0,2],done:[4,2],reset:[2,3],"reset-keyboard":[3,3],"reset-typed":[4,3],"reset-sent":[5,3],signup:[1,4],"signup-keyboard":[2,4],"signup-typed":[3,4],"signup-error":[1,5,!0],"signup-dob":[2,6],"signup-dob-typed":[3,6],"age-sorry":[4,6],"entry-no-signup":[0,6,!0]},Ed={nodes:Ot.map(e=>{const t=Fd[e.id];if(!t)throw new Error(`auth map: no place for ${e.id}`);return{id:e.id,label:e.title,sub:e.frame,col:t[0],row:t[1],state:t[2]}}),edges:[{from:"entry",to:"signin",label:"Sign In"},{from:"entry",to:"signup",label:"Sign Up"},{from:"entry",to:"done",label:"Guest",labelAt:.62},{from:"signin",to:"signin-error",dashed:!0},{from:"signin",to:"signin-show",dashed:!0},{from:"signin",to:"qr",label:"QR"},{from:"signin",to:"signin-keyboard",label:"OK"},{from:"signin-keyboard",to:"signin-typed",label:"type"},{from:"signin-typed",to:"done",label:"Continue"},{from:"signin",to:"reset",label:"Forgot?",labelAt:.22},{from:"reset",to:"reset-keyboard",label:"OK"},{from:"reset-keyboard",to:"reset-typed",label:"type"},{from:"reset-typed",to:"reset-sent",label:"Reset"},{from:"reset-sent",to:"signin",label:"Back to Sign In"},{from:"signup",to:"signup-keyboard",label:"OK"},{from:"signup-keyboard",to:"signup-typed",label:"type"},{from:"signup-typed",to:"done",label:"Continue"},{from:"signup",to:"signup-error",dashed:!0},{from:"signup",to:"signup-dob",label:"Age",dashed:!0},{from:"signup-dob",to:"signup-dob-typed",label:"type"},{from:"signup-dob-typed",to:"age-sorry",label:"under 13"},{from:"age-sorry",to:"entry-no-signup",label:"later",dashed:!0}]},ea=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;"),Gs=e=>e.els.map((t,a)=>t.t==="btn"&&!t.dis||t.t==="input"||t.t==="tabs"||t.t==="kb"||t.t==="date"&&t.go?a:-1).filter(t=>t>=0),Ld=e=>e==="alert"||e==="alert-focus"?"alert-focus":e==="typing"?"typing":"focus",Id=e=>e==="alert"||e==="alert-focus"?"alert":e==="focus"?"default":e;function Rd(e,t){const a=document.createElement("div");switch(a.className="flow__el",a.style.left=`${e.x}px`,a.style.top=`${e.y}px`,e.t){case"logo":a.classList.add("flow__logo"),a.innerHTML='<img src="assets/flows/logo.svg" alt="PlayAlong">';break;case"text":a.style.width=`${e.w}px`,a.innerHTML=`<p class="${e.cls}">${ea(e.s)}</p>`;break;case"icon":a.innerHTML=z(e.name,e.size);break;case"input":a.appendChild(ui(t?Ld(e.state):Id(e.state),ea(e.s),e.msg,null));break;case"btn":a.classList.add("flow__btn"),a.style.width=`${e.w}px`,a.appendChild(gi(e.look,e.dis?"disabled":t?"focus":void 0,ea(e.s),null));break;case"tabs":a.classList.add("flow__tabs"),a.innerHTML=["QR Code","Email"].map((o,r)=>{const s=r===e.sel;return Te(o,`${s?"is-selected":""}${t&&s?" is-focus":""}`.trim())}).join("");break;case"chk":a.classList.add("flow__chk"),a.innerHTML=`<span class="c-check is-focusring"><span class="c-check__box"></span></span><span>${ea(e.s)}</span>`;break;case"kb":a.appendChild(e.digit?us("digit","1"):us("letters","a"));break;case"date":a.classList.add("flow__date"),a.style.width=`${e.w}px`,a.innerHTML=`<div class="c-input${t||e.typing?" is-focus":""}"><div class="c-input__box">
        ${e.typing?'<i class="c-input__caret"></i>':""}<span class="${e.ph?"c-input__ph":""}">${ea(e.s)}</span></div></div>`;break;case"qr":a.classList.add("flow__qr"),a.innerHTML='<img src="assets/flows/qr.png" alt="QR code">';break}return a}function Md(e){const t=document.createElement("section");t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">Auth — sign in, sign up, reset</h1>
      <p class="card__desc">Fourteen frames rebuilt from the file and wired together:
        <kbd>↑</kbd> <kbd>↓</kbd> move focus, <kbd>Enter</kbd> activates, <kbd>Esc</kbd> goes back.
        Focus starts where Figma draws it; every other state is as drawn.
        The <strong>age check</strong> under Sign Up (Age on the diagram) is drawn in the Redesign file.</p>
    </div></header>
    <div class="flow">
      <div class="flow__frame" data-role="frame"><div class="flow__stage" data-role="stage"></div></div>
      <p class="flow__hint" data-role="where"></p>
      <div class="flow__map"><h2 class="demo__flow-title">Screens</h2><div data-role="map"></div></div>
      <ul class="flow__notes">${Ad.map(b=>`<li>${b}</li>`).join("")}</ul>
    </div>`;const a=t.querySelector("[data-role=frame]"),o=t.querySelector("[data-role=stage]"),r=t.querySelector("[data-role=map]"),s=t.querySelector("[data-role=where]"),i=b=>Ot.find(f=>f.id===b)??Ot[0];let d=e&&Ot.some(b=>b.id===e)?e:"entry",n=i(d).focus??-1;const l=ye(Ed,{current:d,onPick:b=>p(b)});r.appendChild(l);function c(){const b=i(d);o.innerHTML="",b.els.forEach((f,u)=>o.appendChild(Rd(f,u===n))),l.setCurrent(d),pe(s,b.frame,b.node,"",b.redesign?xd:void 0)}function p(b){d=b;const f=i(b),u=Gs(f);n=f.focus!==void 0&&u.includes(f.focus)?f.focus:u[0]??-1,c()}function m(b){const f=Gs(i(d));if(!f.length)return;const u=f.indexOf(n);n=f[(Math.max(0,u)+b+f.length)%f.length],c()}function y(){const b=i(d).els[n];b&&(b.t==="btn"&&b.go&&!b.dis||b.t==="input"&&b.go||b.t==="kb"||b.t==="date"&&b.go?p(b.go):b.t==="tabs"&&p(b.go[b.sel===0?1:0]))}const h=b=>{if(t.isConnected){if(b.key==="ArrowDown"||b.key==="ArrowRight")b.preventDefault(),m(1);else if(b.key==="ArrowUp"||b.key==="ArrowLeft")b.preventDefault(),m(-1);else if(b.key==="Enter")b.preventDefault(),y();else if(b.key==="Escape"||b.key==="Backspace"){const f=i(d).back;f&&(b.preventDefault(),p(f))}}};window.addEventListener("keydown",h);const $=()=>{const b=a.clientWidth||t.clientWidth;if(!b)return;const f=b/1920;o.style.transform=`scale(${f})`,a.style.height=`${Math.round(1080*f)}px`};return requestAnimationFrame($),window.addEventListener("resize",$),c(),t.__destroy=()=>{window.removeEventListener("keydown",h),window.removeEventListener("resize",$)},t}const Mi=[{id:"flow-auth",title:"Auth — sign in, sign up, reset",kind:"demo",section:"Demos",badge:{text:"Demo",tone:"demo"},open:(e,t)=>{e.innerHTML="";const a=Md(t);return e.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}}],oe="assets/episode-summary/";F("css-flow-episode-summary",`
.es-stage { background: var(--tv-base-dark) url('${oe}bg.png') center / cover no-repeat; }
.es-stage::before { content: ''; position: absolute; inset: 0; background: rgb(0 0 0 / .5); }
.es-wrap { position: absolute; inset: 0; padding: 54px 96px; box-sizing: border-box;
  display: flex; align-items: center; justify-content: center; }

/* Pop Up: Base/Neutral, 1px White 20, radius 32, padding 40, 32 between rows. */
.es-pop { position: relative; display: flex; flex-direction: column; align-items: center; gap: 32px;
  padding: 40px; border-radius: 32px; background: var(--tv-base-neutral);
  box-shadow: inset 0 0 0 1px var(--tv-border-white-20); color: var(--tv-base-light);
  font-family: var(--type-display-l-family); }
.es-pop.is-in { animation: es-pop-in 420ms cubic-bezier(.2,.8,.2,1) both; }
@keyframes es-pop-in { from { opacity: 0; transform: translateY(24px) scale(.96); } }

/* Text nodes are trimmed to the cap height in the file, which is what makes the
   title 45 tall rather than 88. */
.es-title { align-self: stretch; font-size: 64px; font-weight: 500; letter-spacing: -2.56px;
  line-height: 88px; text-box: trim-both cap alphabetic; }
.es-row { display: flex; gap: 32px; padding-top: 24px; align-items: stretch; }
.es-h { font-size: 36px; font-weight: 500; line-height: 38px; text-align: center; white-space: pre-line; }
.es-y { color: var(--tv-game-ui-yellow); }

/* ---- left column */
.es-left { width: 330px; display: flex; flex-direction: column; align-items: center; justify-content: center;
  position: relative; }
.es-trophy { width: 257.3px; height: 257.3px; display: block; filter: drop-shadow(0 0 20px rgb(0 0 0 / .6)); }
.es-trophy.is-dim { opacity: .5; }
.es-left__check { position: absolute; left: 179px; top: 192px; width: 70px; height: 70px; }

.es-wings { position: relative; flex: none; }
.es-wings__glow { position: absolute; display: block; pointer-events: none; }
.es-crop { position: absolute; overflow: hidden; }
.es-crop > img { position: absolute; max-width: none; display: block; }
.es-name { display: flex; align-items: center; gap: 8px; }
.es-name img { width: 44px; height: 44px; display: block; }

.es-medals { position: relative; flex: none; }
.es-medals > img, .es-medals > .es-crop { position: absolute; }
.es-ring { display: block; }
/* The reward disc: Base/Dark under a 4px Game UI/Yellow ring, centred on the
   edge like the file's stroke. It was ring-188.svg / ring-133.svg, exports that
   baked #202228 and #CAA512 -- the colours the redesign moved -- into the
   image, so no token could reach them. */
.es-disc { position: absolute; border-radius: 50%; background: var(--tv-base-dark);
  box-shadow: inset 0 0 0 2px var(--tv-game-ui-yellow), 0 0 0 2px var(--tv-game-ui-yellow); }

.es-chips { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
.es-chip { background: var(--tv-base-dark); border-radius: 4px; padding: 8px 16px;
  font-family: var(--type-body-m-family); font-size: 20px; line-height: 24px; font-weight: 400; }

/* The "?" frame a guest has earned but cannot use yet: the file's own Reward
   Type Icon at 30%. */
.es-pending { position: absolute; width: 200px; height: 200px; overflow: hidden; opacity: .3; }
.es-pending > img { position: absolute; left: 9.71px; top: 18.74px; width: 180.36px; height: 180.36px; }
.es-pending__q { position: absolute; left: 74.22px; top: 68.67px; font-size: 88.79px; font-weight: 500;
  letter-spacing: -3.55px; line-height: 122px; text-box: trim-both cap alphabetic;
  background: var(--gradient-tv-placeholder-light); -webkit-background-clip: text; background-clip: text; color: transparent; }
.es-pending__label { position: absolute; left: 50%; top: 158.16px; transform: translateX(-50%);
  padding: 5.55px 13.87px; border: 5.55px solid #1e1e1e; border-radius: 999px;
  background: var(--gradient-tv-placeholder-light); color: var(--tv-base-black); font-size: 24.97px; font-weight: 500;
  line-height: 27.75px; text-transform: uppercase; white-space: nowrap; }

/* "Sign in to get pending rewards!" -- a Tag with a pointer, on the scrim. */
.es-signin { width: 358px; display: flex; flex-direction: column; }
.es-signin > img { width: 100%; height: 20px; display: block; transform: rotate(180deg); }
.es-signin > div { display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 12px 6px; border-radius: 8px;
  background: var(--gradient-tv-scrim-card); }
.es-signin span { width: 208px; text-align: center; font-size: 24px; font-weight: 500; line-height: 28px; }
.es-signin img.es-info { width: 32px; height: 32px; }

/* ---- round summary */
.es-sum { width: 198px; display: flex; flex-direction: column; justify-content: center; gap: 24px; }
.es-sum > div { height: 103px; box-sizing: border-box; padding: 10px; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 16px; }
.es-sum b { font-size: 64px; font-weight: 500; letter-spacing: -2.56px; line-height: 88px;
  text-box: trim-both cap alphabetic; }
.es-sum i { font-style: normal; font-size: 18px; font-weight: 500; line-height: 20px;
  text-transform: uppercase; color: var(--tv-text-primary); }

/* ---- track panel */
.es-panel { width: 541px; box-sizing: border-box; padding: 32px; border-radius: 24px;
  /* 4px TV/Border/White 20, inside -- the same on all eleven summary frames. */
  box-shadow: inset 0 0 0 4px var(--tv-border-white-20);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 44px; overflow: hidden; }
.es-panel.is-done { gap: 24px; }
.es-panel__done { width: 70px; height: 70px; display: block; }
.es-panel__p { font-family: var(--type-body-l-family); font-size: 24px; line-height: 39px; font-weight: 400;
  color: var(--tv-text-primary); text-box: trim-both cap alphabetic; }

.es-track { width: 477px; height: 152px; position: relative; flex: none; }
.es-track__rail { position: absolute; top: 78px; height: 8px; border-radius: 20px; background: var(--tv-progress-track); }
.es-track__fill { position: absolute; top: 78px; left: 0; height: 8px; background: var(--tv-game-ui-yellow); }
/* A stop and a medal are the library's own Reward Track Tag and medal, not a
   second drawing: this flow used to render them from four exported SVGs --
   dot.svg, dot-reached.svg, tag-pointer-a.svg, ring-*.svg -- each of which
   baked the OLD palette (#202228, #CAA512, #5C5E65) into the image, so the
   redesign could not reach them. Only the position is this flow's. */
.es-stop { position: absolute; top: 12px; }
.es-medal { position: absolute; top: 0; width: 152px; height: 152px; border-radius: 50%;
  background: var(--tv-base-dark); }
.es-medal.is-gold { box-shadow: 0 0 0 4px var(--tv-game-ui-yellow); }
.es-medal > .es-crop { position: absolute; left: 11px; top: 10.5px; width: 129px; height: 129px;
  border-radius: 50%; overflow: hidden; }

/* ---- buttons, and the celebration */
.es-btns { display: flex; gap: 32px; }
.es-cel { min-width: 1133px; height: 381px; box-sizing: border-box; padding-top: 24px;
  display: flex; align-items: center; justify-content: center; }
.es-cel__col { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.es-cel__col.is-two { gap: 24px; }
/* Confetti falls BEHIND the content, over the popup's own fill: the file
   scatters it around the reward, never across the heading or the buttons. */
.es-confetti { position: absolute; inset: 0; overflow: hidden; pointer-events: none; border-radius: 32px; z-index: 0; }
.es-pop > :not(.es-confetti) { position: relative; z-index: 1; }
.es-confetti i { position: absolute; top: -30px; display: block; border-radius: 2px;
  animation: es-fall linear infinite; }
@keyframes es-fall { 0% { transform: translateY(0) rotate(0); opacity: 0; } 8% { opacity: 1; }
  100% { transform: translateY(720px) rotate(560deg); opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .es-pop.is-in, .es-confetti i { animation: none; } }
`);const zd={tv:{w:360.04,h:222.19,l:-247.85,t:-8.1},check:{w:373.72,h:256.67,l:-136.74,t:-19.39},q:{w:373.72,h:245.67,l:-13.38,t:-12.85}},zi=(e,t,a)=>`<span class="es-crop" style="${a}"><img src="${e}" alt=""
     style="width:${t.w}%;height:${t.h}%;left:${t.l}%;top:${t.t}%"></span>`,Ka=(e,t)=>zi(`${oe}badges.png`,zd[e],t),Bi=(e,t)=>`
  <div class="es-wings" style="width:${e}px;height:${e}px">
    <img class="es-wings__glow" src="${oe}glow.png" alt=""
      style="width:${t}px;height:${t}px;left:${(e-t)/2}px;top:${(e-t)/2}px">
    ${zi(`${oe}wings.png`,{w:223.98,h:155.9,l:-60.44,t:-16.75},`left:0;top:0;width:${e}px;height:${e}px;filter:drop-shadow(0 0 20px rgb(0 0 0 / .6))`)}
  </div>`,jo=e=>`<div class="es-name"><img src="${oe}star.png" alt=""><span class="es-h">${e}</span><img src="${oe}star.png" alt=""></div>`,Yo=(e,t=330)=>`<div class="es-chips" style="width:${t}px">${e.map(a=>`<span class="es-chip">${a}</span>`).join("")}</div>`,qs=()=>`<div class="es-signin"><img src="${oe}signin-pointer.svg" alt="">
  <div><img class="es-info" src="${oe}info.svg" alt=""><span>Sign in to get pending rewards!</span></div></div>`,Pi=()=>`
  <div class="es-medals" style="width:240px;height:188px">
    <img src="${oe}glow.png" alt="" style="left:-98.47px;top:-123.46px;width:435px;height:434px">
    <span class="es-disc" style="left:-4px;top:-4px;width:196.08px;height:196.08px"></span>
    ${Ka("tv","left:13.61px;top:12.99px;width:159.62px;height:159.62px")}
    <span class="es-disc" style="left:102.42px;top:50.44px;width:141.64px;height:141.64px"></span>
    ${Ka("check","left:116.09px;top:63.67px;width:113.42px;height:113.42px")}
  </div>`,Bd=()=>`
  <div class="es-medals" style="width:276px;height:202px">
    <div class="es-pending" style="left:0;top:0"><img src="${oe}pending-disc.svg" alt="">
      <span class="es-pending__q">?</span><span class="es-pending__label">Frame</span></div>
    <span class="es-disc" style="left:138px;top:64.5px;width:141.64px;height:141.64px"></span>
    ${Ka("check","left:151.68px;top:77.73px;width:113.42px;height:113.42px")}
  </div>`,Pd=()=>`<div class="es-medals" style="width:200px;height:200px">
    <div class="es-pending" style="left:0;top:0"><img src="${oe}pending-disc.svg" alt="">
      <span class="es-pending__q">?</span><span class="es-pending__label">Frame</span></div></div>`,fe={firstSeen:()=>`<div class="es-left" style="gap:16px">
      <img class="es-trophy is-dim" src="${oe}trophy-silver.png" alt="">
      <span class="es-h">Your awards will be displayed here</span></div>`,keepPlaying:()=>`<div class="es-left" style="gap:8px">
      <img class="es-trophy is-dim" src="${oe}trophy-silver.png" alt="">
      <span class="es-h">Keep Playing!</span></div>`,goldWings:()=>`<div class="es-left" style="gap:12px">${Bi(254,428.98)}${jo("Gold Wings")}</div>`,two:()=>`<div class="es-left" style="gap:32px">
      <div style="display:flex;flex-direction:column;align-items:center;gap:16px">${Pi()}
        <span class="es-h">+2 new rewards!</span></div>
      ${Yo(["Gold Wings","Silver Ring"])}</div>`,allDone:()=>`<div class="es-left" style="gap:8px">
      <img class="es-trophy" src="${oe}trophy-gold.png" alt="">
      <span class="es-h">All Rewards
Unlocked!</span>
      <img class="es-left__check" src="${oe}check-trophy.svg" alt=""></div>`,guestPending:()=>`<div class="es-left" style="gap:24px">${Pd()}${jo("Gold Wings")}${qs()}</div>`,guestTwo:()=>`<div class="es-left" style="gap:16px">
      <div style="display:flex;flex-direction:column;align-items:center;gap:16px">${Bd()}
        <div style="display:flex;flex-direction:column;align-items:center;gap:10px">
          <span class="es-h">+2 new rewards!</span>${Yo(["Gold Wings","Silver Ring"])}</div></div>
      ${qs()}</div>`},Be={first:{rail:[0,0],fill:0,medals:[{x:63,badge:"tv",first:!0}],stops:[{x:-11,v:"0"},{x:261,v:"7"},{x:345,v:"14"},{x:437,v:"100"}]},mid:{rail:[58,12],fill:64,medals:[{x:123,badge:"tv"}],stops:[{x:36.5,v:"7",reached:!0},{x:321,v:"14"},{x:434,v:"100"}]},lastQ:{rail:[58,0],fill:258,medals:[{x:325,gold:!0,badge:"q"}],stops:[{x:236,v:"98",reached:!0}]},lastTv:{rail:[58,0],fill:258,medals:[{x:325,gold:!0,badge:"tv"}],stops:[{x:236,v:"98",reached:!0}]},last2:{rail:[58,0],fill:163,stops:[{x:141.5,v:"98",reached:!0}],medals:[{x:325,gold:!0,badge:"check"},{x:239,gold:!0,badge:"tv"}]}},Dd=e=>`<div class="es-track">
    <span class="es-track__rail" style="left:${e.rail[0]}px;right:${e.rail[1]}px${e.rail[0]===0?";border-radius:0":""}"></span>
    ${e.fill?`<span class="es-track__fill" style="width:${e.fill}px"></span>`:""}
    ${e.stops.map(t=>`<div class="es-stop c-rtag" style="left:${t.x}px">
        <span class="c-rtag__pill"><span class="c-rtag__v">${t.v}</span><span class="c-rtag__tip"></span></span>
        <span class="c-rtag__dot${t.reached?" c-rtag__dot--next":""}"></span></div>`).join("")}
    ${e.medals.map(t=>`<div class="es-medal${t.gold?" is-gold":""}" style="left:${t.x}px">
        ${Ka(t.badge,"")}</div>`).join("")}
  </div>`,Pe=(e,t,a)=>`<div class="es-panel">
    <span class="es-h" style="white-space:nowrap">${e} Reward in <span class="es-y">${t}</span></span>${Dd(a)}</div>`,Us=()=>`<div class="es-panel is-done">
    <img class="es-panel__done" src="${oe}check-panel.svg" alt=""><span class="es-panel__p">No more reward to unlock</span></div>`,Od=`<div class="es-sum">
    <div><b>12</b><i>Correct</i></div><div><b>12</b><i>Total</i></div><div><b>36</b><i>Answered</i></div></div>`,ct={s:"Close",type:"primary",leaves:"Close leaves the summary and goes back to the show."},It={s:"Trophy Cabinet",type:"secondary",leaves:"Trophy Cabinet opens the player’s rewards — not part of this demo."},Co=e=>({s:"Claim the Reward",type:"primary",go:e}),Xa=[{id:"first-seen",title:"First seen",sub:"track starts at 0",frame:"Episode Summary - First seen - 1",node:"11630:15484",left:fe.firstSeen,right:()=>Pe("Next","4 spotlights",Be.first),btns:[It,ct]},{id:"no-rewards",title:"Keep Playing!",sub:"nothing this episode",frame:"Episode Summary - No Rewards - 1",node:"11433:36011",left:fe.keepPlaying,right:()=>Pe("Next","4 spotlights",Be.mid),btns:[It,ct]},{id:"got-first",title:"Gold Wings",sub:"a reward earned",frame:"Episode Summary - Got first reward - 1",node:"11412:34448",left:fe.goldWings,right:()=>Pe("Next","4 spotlights",Be.mid),btns:[Co("celebrate")]},{id:"two-rewards",title:"+2 new rewards",sub:"two in one episode",frame:"Episode Summary - 2 Rewards unloked - 1",node:"14434:31999",left:fe.two,right:()=>Pe("Next","4 spotlights",Be.lastQ),btns:[Co("celebrate-2")]},{id:"last-2",title:"Gold Wings",sub:"last 2 left",frame:"Episode Summary - Last 2 Rewards left - 1",node:"14409:18315",left:fe.goldWings,right:()=>Pe("Next","4 spotlights",Be.last2),btns:[Co("celebrate")]},{id:"all-unlocked",title:"All unlocked",sub:"track complete",frame:"Episode Summary - All Rewards unlocked - 1",node:"11433:37313",left:fe.allDone,right:Us,btns:[It,ct]},{id:"guest-pending",title:"Pending reward",sub:"guest",guest:!0,node:"11464:15542",frame:"Episode Summary - Sign In to get Reward(for guest user) - 1",left:fe.guestPending,right:()=>Pe("Next","4 spotlights",Be.mid),btns:[ct]},{id:"guest-two",title:"+2 pending",sub:"guest",guest:!0,node:"14434:32060",frame:"Episode Summary - 2 Rewards unloked(for guest user) - 1",left:fe.guestTwo,right:()=>Pe("Next","4 spotlights",Be.lastQ),btns:[{s:"Claim the Reward",type:"primary",go:"#flow-auth~signin"}]},{id:"guest-last-2",title:"Final reward",sub:"guest · 2 left",guest:!0,node:"14400:18246",frame:"Episode Summary - Sign In to get Reward(for guest user) - Last 2 Rewards left - 1",left:fe.guestPending,right:()=>Pe("Final","2 spotlights",Be.last2),btns:[ct]},{id:"guest-last-1",title:"Final reward",sub:"guest · 1 left",guest:!0,node:"12556:16490",frame:"Episode Summary - Sign In to get Reward(for guest user) - Last Reward left - 1",left:fe.guestPending,right:()=>Pe("Final","2 spotlights",Be.lastTv),btns:[ct]},{id:"guest-all",title:"All unlocked",sub:"guest",guest:!0,node:"13123:16968",frame:"Episode Summary - All Rewards unlocked (guest user) - 1",left:fe.allDone,right:Us,btns:[It,ct]},{id:"celebrate",title:"Reward Unlocked!",sub:"after Claim",node:"12458:37336",back:"got-first",frame:"Episode Summary - Reward unloked celebration screen - 1",celebrate:()=>`<div class="es-cel__col">${Bi(264,463)}${jo("Gold Wings")}</div>`,btns:[It,{s:"Awesome!",type:"primary",leaves:"Awesome! closes the celebration and the summary."}]},{id:"celebrate-2",title:"+2 Unlocked!",sub:"after Claim",node:"14409:18381",back:"two-rewards",frame:"Episode Summary - 2 Rewards unloked celebration screen - 1",celebrate:()=>`<div class="es-cel__col is-two">${Pi()}
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px">
        <span class="es-h">+2 new rewards!</span>${Yo(["Gold Wings","Silver Ring"],277)}</div></div>`,btns:[It,{s:"Awesome!",type:"primary",leaves:"Awesome! closes the celebration and the summary."}]}],js={"first-seen":[1,0],"no-rewards":[1,1],"guest-pending":[0,2],"got-first":[1,2],celebrate:[2,2],"guest-two":[0,3],"two-rewards":[1,3],"celebrate-2":[2,3],"guest-last-2":[0,4],"last-2":[1,4],"guest-last-1":[0,5],"guest-all":[0,6],"all-unlocked":[1,6]},Vd={nodes:Xa.map(e=>({id:e.id,label:e.title,sub:e.sub,col:js[e.id][0],row:js[e.id][1]})),edges:[{from:"guest-pending",to:"got-first",label:"sign in",dashed:!0},{from:"guest-two",to:"two-rewards",label:"sign in",dashed:!0},{from:"guest-last-2",to:"last-2",label:"sign in",dashed:!0},{from:"guest-all",to:"all-unlocked",label:"sign in",dashed:!0},{from:"got-first",to:"celebrate",label:"Claim"},{from:"two-rewards",to:"celebrate-2",label:"Claim"},{from:"last-2",to:"celebrate",label:"Claim"}]},Hd=["Every string, size and position is the file's own, read on 2026-10-19 from the thirteen <code>Episode Summary</code> frames. The artwork — trophies, Gold Wings, the badge sheet, the track rings and pointers — is exported from the file, not redrawn.","<strong>The round summary never changes.</strong> All thirteen frames say 12 correct, 12 total, 36 answered — so the file does not show what a bad episode or a short one looks like.",'<strong>A guest has no "Claim" except on the +2 frame</strong>, and there it sits under "Sign in to get pending rewards!". Pressing it here opens the Auth demo on Sign In; the other guest frames only offer Close.',`<strong>The track headings disagree with the track.</strong> "Next Reward in 4 spotlights" is printed over a track at 7 and over one at 98; only the guest's last frames say "Final Reward in 2 spotlights". The number is placeholder copy, not a computed distance. <strong>Worth checking.</strong>`,'There is <strong>no signed-in "last reward left"</strong> frame — only the guest one (one TV medal left at 98). The diagram leaves that cell empty rather than inventing it.',"The track panel is a <strong>4px <code>TV/Border/White 20</code></strong> stroke on all eleven summary frames (checked 2026-10-19). Only <strong>2 Rewards unloked (for guest user)</strong> still carries a 40px black shadow on it — a leftover; drawn without it here.","Animation is the catalog's, not the file's: the popup rises in over 420 ms and the celebration rains the Confetti component's six colours. The file draws the confetti as static scatter."],ta=e=>Xa.find(t=>t.id===e)??Xa[0],Ys=e=>{const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild};function Nd(){let e="";for(let t=0;t<70;t++){const a=t*2654435761%4096,o=10+t%3*5;e+=`<i style="left:${a%1213}px;width:${o}px;height:${o+6}px;background:${ms[t%ms.length]};animation-duration:${2.6+a%15/10}s;animation-delay:${-(a%260)/100}s"></i>`}return`<div class="es-confetti">${e}</div>`}function Wd(e){const t=document.createElement("section");t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">Episode Summary</h1>
      <p class="card__desc">The popup at the end of an episode, in all thirteen states the file draws — signed in and guest,
        from a first episode to a finished reward track, and the celebration a claim opens.
        <kbd>←</kbd> <kbd>→</kbd> move between buttons, <kbd>Enter</kbd> presses, <kbd>Esc</kbd> goes back.</p>
    </div></header>
    <div class="flow">
      <div class="flow__frame" data-role="frame"><div class="flow__stage es-stage" data-role="stage"></div></div>
      <p class="flow__hint" data-role="where"></p>
      <div class="flow__map"><h2 class="demo__flow-title">Screens</h2><div data-role="map"></div></div>
      <ul class="flow__notes">${Hd.map(h=>`<li>${h}</li>`).join("")}</ul>
    </div>`;const a=t.querySelector("[data-role=frame]"),o=t.querySelector("[data-role=stage]"),r=t.querySelector("[data-role=where]");let s=e&&Xa.some(h=>h.id===e)?e:"got-first",i=0,d="";const n=ye(Vd,{current:s,onPick:h=>c(h)});t.querySelector("[data-role=map]").appendChild(n);function l(h){const $=ta(s),b=$.celebrate?`<span class="es-title">Reward Unlocked!</span><div class="es-cel">${$.celebrate()}</div>`:`<span class="es-title">Episode Summary</span>
         <div class="es-row">${$.left()}${Od}${$.right()}</div>`,f=Ys(`<div class="es-pop${h?" is-in":""}">${$.celebrate?Nd():""}${b}
        <div class="es-btns"></div></div>`),u=f.querySelector(".es-btns");$.btns.forEach((I,N)=>{const T=gi(I.type,N===i?"focus":void 0,I.s,null);T.addEventListener("click",()=>{i=N,p()}),u.appendChild(T)}),o.innerHTML="";const _=Ys('<div class="es-wrap"></div>');_.appendChild(f),o.appendChild(_),n.setCurrent(s),pe(r,$.frame,$.node,d)}function c(h){s=h,i=ta(h).btns.length-1,d="",l(!0)}function p(){var $;const h=ta(s).btns[i];if(h){if(($=h.go)!=null&&$.startsWith("#")){location.hash=h.go.slice(1);return}if(h.go){c(h.go);return}d=h.leaves??"",l(!1)}}const m=h=>{if(!t.isConnected)return;const $=ta(s).btns.length;if(h.key==="ArrowRight")h.preventDefault(),i=Math.min($-1,i+1),d="",l(!1);else if(h.key==="ArrowLeft")h.preventDefault(),i=Math.max(0,i-1),d="",l(!1);else if(h.key==="Enter")h.preventDefault(),p();else if(h.key==="Escape"||h.key==="Backspace"){const b=ta(s).back;b&&(h.preventDefault(),c(b))}};window.addEventListener("keydown",m);const y=()=>{const h=a.clientWidth||t.clientWidth;if(!h)return;const $=h/1920;o.style.transform=`scale(${$})`,a.style.height=`${Math.round(1080*$)}px`};return requestAnimationFrame(y),window.addEventListener("resize",y),c(s),t.__destroy=()=>{window.removeEventListener("keydown",m),window.removeEventListener("resize",y)},t}const Gd={id:"flow-episode-summary",title:"Episode Summary — rewards",kind:"demo",section:"Demos",badge:{text:"Demo",tone:"demo"},open:(e,t)=>{e.innerHTML="";const a=Wd(t);return e.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}},Z="assets/progression/";F("css-flow-progression",`
.pg-stage { background: var(--tv-base-dark); overflow: hidden; color: var(--tv-base-light);
  font-family: var(--type-body-l-family); font-weight: 400; }
.pg-bg { position: absolute; left: 338.85px; top: 0; width: 1581.15px; height: 889.4px;
  object-fit: cover; opacity: .2; filter: blur(12.5px); }
.pg-ramp { position: absolute; inset: 0; background:
  linear-gradient(270deg, rgb(10 22 99 / 0) 39.04%, var(--tv-base-dark) 80.46%, var(--tv-base-dark) 88.54%),
  var(--gradient-tv-scrim-card); }
.pg-in { animation: pg-in 360ms cubic-bezier(.2,.8,.2,1) both; }
@keyframes pg-in { from { opacity: 0; transform: translateY(16px); } }

/* ---- rail: 160 wide, items 64 tall on an 88 pitch from y 246 */
.pg-rail { position: absolute; left: 0; top: 0; width: 160px; height: 1080px; z-index: 3; }
.pg-rail__mark { position: absolute; left: 56px; top: 96px; width: 48px; height: 50px; }
.pg-rail__ico { position: absolute; left: 59px; width: 42px; height: 42px; opacity: .5;
  transition: opacity 180ms ease; }
.pg-rail__ico.is-sel { opacity: 1; }
.pg-rail__ramp { position: absolute; left: 0; top: 0; width: var(--menu-ramp-w); height: 1080px;
  background: var(--menu-ramp); opacity: 0; transition: opacity 220ms ease; pointer-events: none; }
.pg-rail__label { position: absolute; left: var(--menu-label-x); height: 66px; display: flex; align-items: center;
  font-size: 24px; line-height: 1; white-space: nowrap; opacity: 0; transform: translateX(-12px);
  transition: opacity 180ms ease, transform 180ms ease; }
.pg-rail__ring { position: absolute; left: var(--menu-ring-x); width: var(--menu-ring-w); height: var(--menu-ring-h);
  border-radius: var(--menu-ring-radius); box-shadow: inset 0 0 0 var(--menu-ring-weight) var(--menu-ring-color);
  box-sizing: border-box; opacity: 0; transition: opacity 180ms ease, top 160ms cubic-bezier(.2,.7,.3,1); }
.pg-rail.is-open .pg-rail__ramp { opacity: 1; }
.pg-rail.is-open .pg-rail__label { opacity: .5; transform: none; }
.pg-rail.is-open .pg-rail__label.is-sel { opacity: 1; }
.pg-rail.is-open .pg-rail__ring { opacity: 1; }
.pg-home { position: absolute; inset: 0;
  background: var(--tv-base-dark) url('assets/components/home-screen.jpg') left top / 1920px 1080px no-repeat; }

/* ---- page */
.pg-page { position: absolute; left: 160px; top: 0; right: 0; bottom: 0; box-sizing: border-box;
  padding: 96px 96px 96px 0; display: flex; flex-direction: column; z-index: 2; }
.pg-page > .pg-body { display: flex; flex-direction: column; }
.pg-h1 { font-family: var(--type-display-l-family); font-size: 64px; font-weight: 500; letter-spacing: -2.56px;
  line-height: 88px; text-box: trim-both cap alphabetic; white-space: nowrap; }
.pg-sub { font-size: 24px; line-height: 39px; color: var(--tv-text-primary); text-box: trim-both cap alphabetic;
  white-space: nowrap; }
.pg-row { display: flex; align-items: center; }
/* The subtitle line under a page title is 32 tall with or without its 32 info
   glyph -- trimmed text alone is ~17, so a page with the glyph and one without
   put everything below at different heights. Every title + subtitle header uses it. */
.pg-subline { display: flex; align-items: center; gap: 12px; height: 32px; }
.pg-hl { font-size: 36px; font-weight: 500; line-height: 38px; }
.pg-label { font-size: 18px; font-weight: 500; line-height: 20px; text-transform: uppercase; color: var(--tv-text-primary); }
.pg-ico32 { width: 32px; height: 32px; flex: none; display: block; }

/* avatar picture + name */
/* Avatar Picture (8717:11254): 144, no edge; a reward frame goes over it at 218, centred,
   and the edit button above the frame. */
.pg-av { position: relative; width: 144px; height: 144px; flex: none; border-radius: 50%; }
.pg-av__mask { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; background: var(--tv-border-white-20); }
.pg-av__mask > img.pg-sil { position: absolute; left: 13.47px; top: 27.87px; width: 117.05px; height: 117.05px; display: block; }
.pg-av__frame { position: absolute; left: -37px; top: -37px; width: 218px; height: 218px; overflow: hidden; pointer-events: none; }
.pg-av__frame img { position: absolute; max-width: none; }
.pg-av__edit { position: absolute; z-index: 1; left: 92px; top: 92px; padding: 8px; border-radius: 12px; display: flex;
  box-sizing: border-box; }
.pg-av__edit.is-primary { background: var(--gradient-tv-button-primary); box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }
.pg-av__edit.is-neutral { background: var(--tv-base-neutral); box-shadow: inset 0 0 0 1px var(--tv-border-white-20); }
.pg-name { display: flex; flex-direction: column; gap: 16px; min-width: 0; flex: 1; }
.pg-name > .pg-hl { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* trophy cabinet panel */
.pg-cab { width: 1098px; flex: none; box-sizing: border-box; padding: 32px; border-radius: 24px;
  box-shadow: inset 0 0 0 1px var(--tv-border-white-20); display: flex; align-items: center; gap: 32px; }
.pg-cab__t { display: flex; flex-direction: column; gap: 16px; }
.pg-cab__g { flex: 1; display: flex; align-items: center; gap: 24px; }
.pg-trophies { position: relative; width: 217px; height: 85.57px; flex: none; }
.pg-trophies img { position: absolute; top: 0; height: 85.57px; }

/* activity cards */
.pg-cards { display: flex; gap: 32px; height: 211px; width: 1664px; }
.pg-card { flex: 1; position: relative; overflow: hidden; box-sizing: border-box; padding: 32px; border-radius: 32px;
  box-shadow: inset 0 0 0 1px var(--tv-border-white-20); display: flex; flex-direction: column; gap: 32px; }
.pg-card > * { position: relative; z-index: 1; }
.pg-card > img.pg-art { position: absolute; z-index: 0; object-fit: cover; }
.pg-card__h { display: flex; align-items: center; gap: 16px; font-size: 24px; line-height: 39px; text-box: trim-both cap alphabetic; }
.pg-card__v { font-family: var(--type-display-m-family); font-size: 48px; font-weight: 500; letter-spacing: .96px;
  line-height: 48px; text-box: trim-both cap alphabetic; white-space: nowrap; }
.pg-card__s { font-size: 24px; line-height: 39px; text-box: trim-both cap alphabetic; white-space: nowrap; }

/* guest */
.pg-stats { display: flex; gap: 24px; align-items: stretch; }
.pg-stat { width: 240px; height: 103px; box-sizing: border-box; padding: 10px; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 32px; white-space: nowrap; }
.pg-stat > b { font-family: var(--type-display-m-family); font-size: 48px; font-weight: 500; letter-spacing: .96px;
  line-height: 48px; text-box: trim-both cap alphabetic; }
.pg-divider { width: 1px; background: var(--tv-border-white-20); }
.pg-guest { width: 1664px; height: 136px; box-sizing: border-box; padding: 32px; border-radius: 24px;
  box-shadow: inset 0 0 0 1px var(--tv-border-white-20); display: flex; gap: 32px; align-items: flex-start; }
.pg-btn { width: 240px; height: 72px; box-sizing: border-box; border-radius: 12px; display: flex; align-items: center;
  justify-content: center; gap: 10px; font-size: 24px; line-height: 39px; white-space: nowrap;
  background: var(--tv-button-secondary); box-shadow: inset 0 0 0 1px var(--tv-border-white-20); }
.pg-btn.is-focus { background: var(--gradient-tv-button-primary); box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); color: var(--tv-base-black); }
.pg-perks { display: flex; gap: 32px; width: 1664px; }
.pg-perk { flex: 1; height: 224px; position: relative; overflow: hidden; box-sizing: border-box; padding: 32px;
  border-radius: 32px; box-shadow: inset 0 0 0 1px var(--tv-border-white-20);
  display: flex; flex-direction: column; justify-content: center; gap: 16px; }
.pg-perk:first-child { flex: none; width: 392px; }
.pg-perk > * { position: relative; z-index: 1; }
.pg-perk > img.pg-art { position: absolute; z-index: 0; object-fit: cover; }
.pg-perk__ico { position: relative; width: 44px; height: 44px; }
.pg-perk__ico img { position: absolute; display: block; }
.pg-perk p { margin: 0; font-size: 20px; line-height: 24px; }

/* loading / error */
.pg-center { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.pg-spin { width: 100px; height: 100px; display: block; animation: pg-spin 1s linear infinite; }
@keyframes pg-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .pg-in, .pg-spin { animation: none; } }
`);const K=[{id:"home",label:"Home",ico:"r-home"},{id:"search",label:"Search",ico:"r-search"},{id:"progression",label:"Progression",ico:"r-progress"},{id:"trophies",label:"Trophies",ico:"r-trophy"},{id:"signin",label:"Sign In",ico:"r-account"}],be=e=>K.findIndex(t=>t.id===e),Va=e=>e===K.length-1?918:246+e*90,qd=e=>e===K.length-1?920:Va(e),Ee=(e,t,a=e,o="Sign In",r)=>`<div class="pg-rail${t?" is-open":""}">
    <div class="pg-rail__ramp"></div>
    <img class="pg-rail__mark" src="${Z}mark.svg" alt="PlayAlong">
    ${K.map((s,i)=>s.ico==="r-account"?`<span class="pg-rail__ico${i===e?" is-sel":""}" style="top:${Va(i)+12}px">${r??z("Account",42)}</span>`:`<img class="pg-rail__ico${i===e?" is-sel":""}" src="${Z}${s.ico}.svg" alt="" style="top:${Va(i)+12}px">`).join("")}
    ${K.map((s,i)=>`<span class="pg-rail__label${i===e?" is-sel":""}" style="top:${Va(i)}px">${i===K.length-1?o:s.label}</span>`).join("")}
    <span class="pg-rail__ring" style="top:${qd(a)}px"></span>
  </div>`,to=(e,t=44)=>`<div style="display:flex;flex-direction:column;gap:44px;margin-bottom:${t}px">
    <span class="pg-h1">My Progression</span>${e}</div>`,ao=e=>`<span class="pg-subline"><span class="pg-sub">${e}</span></span>`,Ud=e=>`<span class="pg-subline"><img class="pg-ico32" src="${Z}i-info.svg" alt=""><span class="pg-sub">${e}</span></span>`,Ko=(e,t="")=>`<div class="pg-av"><span class="pg-av__mask"><img class="pg-sil" src="assets/components/avatar-pic/silhouette.svg" alt=""></span>
    ${t?`<span class="pg-av__frame">${t}</span>`:""}
    <span class="pg-av__edit is-${e}"><img class="pg-ico32" src="${Z}i-edit.svg" alt=""></span></div>`,Di=(e,t)=>`<div class="pg-row" style="gap:32px;flex:1;min-width:0">
    ${Ko(t)}<div class="pg-name"><span class="pg-hl">Guest User very long name</span>
    ${e?`<span class="pg-row" style="gap:8px"><img class="pg-ico32" src="${Z}i-info.svg" alt="">
      <span class="pg-sub">Joined Sep 28, 2026</span></span>`:""}</div></div>`,jd=e=>`<div class="pg-cab">
    <div class="pg-row" style="gap:64px;flex:1">
      <div class="pg-cab__t"><span class="pg-hl">Trophy Cabinet</span><span class="pg-sub">Badges, achievements, and milestones</span></div>
      <div class="pg-cab__g">
        <div class="pg-trophies">${e?`<img src="${Z}trophies-2.svg" alt="" style="left:-1px;width:220px;top:-0.8px;height:87px">`:[144,108,73,36,0].map(t=>`<img src="${Z}trophy-grey.svg" alt="" style="left:${t-2}px;width:77px">`).join("")}</div>
        <span class="pg-label">${e?"2 / 24 unlocked":"0/ 24 unlocked"}</span></div></div>
    <img class="pg-ico32" src="${Z}i-chevron.svg" alt=""></div>`,Yd=e=>`<div class="pg-card" style="background:${e.bg}">
    <img class="pg-art" src="${Z}${e.art}.png" alt="" style="left:${e.x}px;top:${e.y}px;width:${e.size}px;height:${e.size}px">
    <div class="pg-card__h"><img class="pg-ico32" src="${Z}${e.ico}.svg" alt="">${e.t}</div>
    <span class="pg-card__v">${e.v}</span><span class="pg-card__s">${e.s}</span></div>`,Kd=e=>{const t=(s,i)=>e?i:s,a=[{bg:"#0e60e4",ico:"i-trophy",t:"Questions Answered",v:t("951","0"),s:t("+34 this week","+0 this week"),art:"c-answered",x:311.7,y:8.36,size:271.52},{bg:"#0196c3",ico:"i-check",t:"Questions Correct",v:t("214","0"),s:t("+28 this week","+0 this week"),art:"c-correct",x:343.19,y:20.43,size:256.15},{bg:"#1ba310",ico:"i-clock",t:"Current Playtime",v:t("24h 35m","0h 0m"),s:t("+2h 10m this week","+0 this week"),art:"c-playtime",x:337.06,y:27.3,size:256.47}],o=[{bg:"#bc8900",ico:"i-play",t:"Episodes Played",v:t("951","0"),s:t("+12 this week","+0 this week"),art:"c-episodes",x:328.69,y:18.1,size:268.74},{bg:"#6d07d6",ico:"i-target",t:"Correct Percentage",v:"98%",s:t("+3% vs last week","+0 this week"),art:"c-percent",x:321.68,y:14.78,size:292.44},{bg:"#9c0028",ico:"i-fire",t:"Total Streak",v:"5 Day streak",s:t("Longest: 31 day(s)","Longest: 0 day(s)"),art:"c-streak",x:328,y:9.52,size:255.68}],r=(s,i)=>`<div style="display:flex;flex-direction:column;gap:24px">
      <span class="pg-label">${s}</span><div class="pg-cards">${i.map(Yd).join("")}</div></div>`;return r("Your activity",a)+r("Performance",o)},Xd=e=>`${to(e?Ud("Start playing to track progress"):ao("View your stats and streak"))}
  <div class="pg-body" style="gap:32px">
    <div class="pg-row" style="gap:44px;padding:24px 0;width:1664px">${Di(!0,"primary")}${jd(!e)}</div>
    ${Kd(e)}</div>`,Qd=[{bg:"#0146fc",t:"Save anywhere",p:"Your progress is backed up and available on any device.",art:"p-save",blend:"screen",box:[-92.67,-59.89,538.64,391.79],ico:`<img src="${Z}g-cloud.svg" alt="" style="inset:0;width:44px;height:44px">`},{bg:"#1ba310",t:"Avatars &amp; Ranks",p:"Climb the ranks and earn exclusive avatars.",art:"p-avatars",blend:"screen",box:[-37.75,-1,499.49,327.15],ico:`<img src="${Z}g-globe.svg" alt="" style="inset:0;width:44px;height:44px">`},{bg:"#6d07d6",t:"Rewards &amp; badges",p:"Unlock achievements, badges, and account-based rewards.",art:"p-rewards",blend:"color-dodge",box:[-58.13,-90.12,483.13,332.24],ico:`<img src="${Z}g-trophy.svg" alt="" style="inset:0;width:44px;height:44px">`},{bg:"#9c0028",t:"Play with friends",p:"Join groups, invite friends, and compete together.",art:"p-friends",blend:"screen",box:[-16.96,-27,493.84,292],ico:`<img src="${Z}g-friends-a.svg" alt="" style="inset:0;width:44px;height:44px">
          <img src="${Z}g-friends-b.svg" alt="" style="left:0;top:3.67px;width:44px;height:34.83px">`}],Jd=e=>`${to(ao("View your stats and steak"),64)}
  <div class="pg-body" style="gap:64px">
    <div class="pg-row" style="justify-content:space-between;width:1664px">${Di(!1,"neutral")}
      <div class="pg-stats">${[["Episodes Played","242"],["Questions Answered","753"],["Questions Correct","567"],["Correct Percentage","88%"]].map(([t,a])=>`<div class="pg-stat"><span class="pg-sub">${t}</span><b>${a}</b></div>`).join('<span class="pg-divider"></span>')}</div></div>
    <div class="pg-guest">
      <div class="pg-row" style="gap:24px;flex:1"><img src="${Z}i-cloud-off.svg" alt="" style="width:64px;height:64px">
        <div style="display:flex;flex-direction:column;gap:16px"><span class="pg-hl">You’re playing as a guest</span>
          <span class="pg-sub">Progress is stored locally on this device and can be lost.</span></div></div>
      <div class="pg-row" style="gap:16px">
        <div class="pg-btn${e===0?" is-focus":""}">${z("Account",32)}Sign In</div>
        <div class="pg-btn${e===1?" is-focus":""}">${z("Invite",32)}Sign Up</div></div></div>
    <div style="display:flex;flex-direction:column;gap:24px;width:1664px">
      <span class="pg-label">What you get with an account</span>
      <div class="pg-perks">${Qd.map(t=>`<div class="pg-perk" style="background:${t.bg}">
          <img class="pg-art" src="${Z}${t.art}.jpg" alt="" style="left:${t.box[0]}px;top:${t.box[1]}px;width:${t.box[2]}px;height:${t.box[3]}px;mix-blend-mode:${t.blend}">
          <span class="pg-perk__ico">${t.ico}</span><span class="pg-hl" style="white-space:nowrap">${t.t}</span><p>${t.p}</p></div>`).join("")}</div></div>
  </div>`,Zd=()=>`${to(ao("View your stats and steak"),64)}
  <div class="pg-center" style="gap:32px"><img class="pg-spin" src="${Z}loader.png" alt="">
    <span class="pg-hl">Loading your progress...</span></div>`,ec=()=>`${to(ao("View your stats and steak"))}
  <div class="pg-center" style="gap:64px">
    <div style="display:flex;flex-direction:column;align-items:center;gap:32px;text-align:center">
      <span class="pg-h1">Couldn’t load progress</span><span class="pg-sub">Please check your connection and try again.</span></div>
    <div class="pg-btn is-focus"><img class="pg-ico32" src="${Z}i-retry.svg" alt="">Try Again</div></div>`,Ks=[{id:"home",title:"Home · menu open",sub:"↓ to Progression",frame:"Menu Expanded First Item Focus - 1",node:"8192:9703"},{id:"loading",title:"Loading",sub:"spinner",frame:"My Progression - Loading your progress... - 1",node:"13639:19390"},{id:"stats",title:"My Progression",sub:"signed in",frame:"My Progression - Authorised - 1",node:"10408:14338"},{id:"empty",title:"No data yet",sub:"new account",frame:"My Progression - Authorised(no date yet) - 1",node:"14530:41813"},{id:"guest",title:"Playing as a guest",sub:"Sign In · Sign Up",frame:"My Progression - Unauthorised - 1",node:"10349:14532"},{id:"error",title:"Couldn’t load",sub:"Try Again",frame:"Leaderboard - Couldn’t load progress - 1",node:"13639:19405"}],tc={nodes:[{id:"home",label:"Home · menu open",sub:"↓ to Progression",col:0,row:1},{id:"loading",label:"Loading",sub:"spinner",col:1,row:1},{id:"stats",label:"My Progression",sub:"signed in",col:2,row:0},{id:"empty",label:"No data yet",sub:"new account",col:2,row:1},{id:"guest",label:"Playing as a guest",sub:"Sign In · Sign Up",col:2,row:2},{id:"error",label:"Couldn’t load",sub:"Try Again",col:2,row:3}],edges:[{from:"home",to:"loading",label:"OK"},{from:"loading",to:"stats",label:"signed in"},{from:"loading",to:"empty",label:"no data"},{from:"loading",to:"guest",label:"guest"},{from:"loading",to:"error",label:"offline"},{from:"error",to:"loading",label:"Try Again"}]},ac=["Six frames, read on 2026-10-19; every string, colour and position is the file's own, and the artwork — the 3D card art, the perk patterns, the rail and card icons, the trophy hexes — is exported from it, not redrawn.","The menu gained <strong>Progression</strong> and <strong>Trophies</strong> between Legal and Sign In; on the Progression pages the collapsed rail shows Progression as the selected (white) item.",'<strong>"View your stats and steak"</strong> — <em>steak</em> for <em>streak</em> — on the guest, loading and error frames. Only the signed-in frame spells it right. <strong>A file defect.</strong>','The error frame is named <strong>"Leaderboard - Couldn’t load progress"</strong>, while the page it belongs to is called Progression everywhere else.','The <strong>no-data frame still shows 98% and "5 Day streak"</strong> while every other number is 0 — placeholder values left behind. Kept as drawn.',"The guest page shows four headline stats where the signed-in page shows six cards, and a guest's avatar edit button is neutral where a signed-in one is blue.","Sign In and Sign Up on the guest page open the Auth demo on the matching screen. In the demo the loading screen decides which page follows; pick a page in the diagram to choose.","Animation is the catalog's: the menu's ramp, labels and ring as in the Menu component, the loader turning once a second, each page rising in over 360 ms."];function oc(e){const t=document.createElement("section");t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">Progression</h1>
      <p class="card__desc">The menu's new Progression entry and the page behind it — loading, signed in, a brand-new account,
        a guest, and the error. <kbd>↑</kbd> <kbd>↓</kbd> move in the menu, <kbd>←</kbd> <kbd>→</kbd> between buttons,
        <kbd>Enter</kbd> presses, <kbd>Esc</kbd> goes back to the menu.</p>
    </div></header>
    <div class="flow">
      <div class="flow__frame" data-role="frame"><div class="flow__stage pg-stage" data-role="stage"></div></div>
      <p class="flow__hint" data-role="where"></p>
      <div class="flow__map"><h2 class="demo__flow-title">Screens</h2><div data-role="map"></div></div>
      <ul class="flow__notes">${ac.map(u=>`<li>${u}</li>`).join("")}</ul>
    </div>`;const a=t.querySelector("[data-role=frame]"),o=t.querySelector("[data-role=stage]"),r=t.querySelector("[data-role=where]");let s=Ks.some(u=>u.id===e)?e:"home",i="stats",d=be("progression"),n=0,l="",c;const p=ye(tc,{current:s,onPick:u=>$(u)});t.querySelector("[data-role=map]").appendChild(p);const m='<img class="pg-bg" src="assets/redesign/background-midnight-stars.jpg" alt=""><div class="pg-ramp"></div>';function y(u=!0){const _=Ks.find(N=>N.id===s);let I;if(s==="home")I=`<div class="pg-home"></div>${Ee(0,!0,d)}`;else{const N=s==="loading"?Zd():s==="error"?ec():s==="guest"?Jd(n):Xd(s==="empty");I=`${m}${Ee(be("progression"),!1)}<div class="pg-page${u?" pg-in":""}">${N}</div>`}o.innerHTML=I,p.setCurrent(s),pe(r,_.frame,_.node,l)}function h(u,_=!0){window.clearTimeout(c),s=u,l="",n=0,u==="home"&&(d=be("progression")),y(_),u==="loading"&&(c=window.setTimeout(()=>h(i),1400))}function $(u){u==="stats"||u==="empty"||u==="guest"||u==="error"?(i=u,h("loading")):h(u)}const b=u=>{if(!t.isConnected)return;const _=u.key;if(s==="home"){if(_==="ArrowDown")d=Math.min(K.length-1,d+1);else if(_==="ArrowUp")d=Math.max(0,d-1);else if(_==="Enter"){if(K[d].id==="progression"){u.preventDefault(),h("loading");return}l=`${K[d].label} is not part of this demo`}else return;u.preventDefault(),y(!1);return}if(_==="Escape"||_==="Backspace"){u.preventDefault(),h("home");return}if(s==="guest"&&(_==="ArrowLeft"||_==="ArrowRight")){u.preventDefault(),n=_==="ArrowRight"?1:0,y(!1);return}_==="Enter"&&(u.preventDefault(),s==="error"?h("loading"):s==="guest"&&(location.hash=n===0?"flow-auth~signin":"flow-auth~signup"))};window.addEventListener("keydown",b);const f=()=>{const u=a.clientWidth||t.clientWidth;if(!u)return;const _=u/1920;o.style.transform=`scale(${_})`,a.style.height=`${Math.round(1080*_)}px`};return requestAnimationFrame(f),window.addEventListener("resize",f),["stats","empty","guest","error"].includes(s)?(i=s,h(s,!1)):h(s),t.__destroy=()=>{window.clearTimeout(c),window.removeEventListener("keydown",b),window.removeEventListener("resize",f)},t}const sc={id:"flow-progression",title:"Progression — My Progression",kind:"demo",section:"Demos",badge:{text:"Demo",tone:"demo"},open:(e,t)=>{e.innerHTML="";const a=oc(t);return e.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}},na="assets/avatars/",Oi=[{id:"default",label:"Default"},{id:"soccer",label:"Soccer",src:"soccer",crop:[-11.01,-7.6,122.01]},{id:"wolf",label:"Wolf",src:"wolf"},{id:"basketball",label:"Basketball",src:"basketball"},{id:"deer",label:"Deer",src:"deer"},{id:"crown",label:"Crown",src:"crown",crop:[-4.9,-4.9,109.8]},{id:"giraffe",label:"Giraffe",src:"giraffe",crop:[-19.33,0,138.66]},{id:"target",label:"Target",src:"target"},{id:"bolt",label:"Bolt",src:"bolt"},{id:"eagle",label:"Eagle",src:"eagle",crop:[-4.38,-2.5,106.88]}],ic={id:"trophy",label:"Trophy Avatar",src:"trophy-avatar",crop:[-13.62,-13.62,127.57]},rc={id:"trophy-stack",label:"Stack Stage 2",src:"../trophies/stack-stage",crop:[-12.64,-12.44,125.37]},nc=["default","soccer","basketball","bolt"],lc=["wolf","deer","crown","giraffe","target","eagle"],Xo=e=>e==="trophy"?ic:e==="trophy-stack"?rc:Oi.find(t=>t.id===e),Qo={gold:{src:"assets/avatars/gold-frame.png",crop:[-60.44,-16.75,223.98,155.9],glow:"gold"},silver:{src:"assets/trophies/frame-silver.png",crop:[-4.29,-3.41,109.25,110.09],glow:"silver"},green:{src:"assets/trophies/frame-green.png",crop:[-3.82,-3.32,107.62,109.71],glow:"green"},purple:{src:"assets/trophies/frame-purple.png",crop:[0,0,100,100],glow:"purple"},stack:{src:"assets/components/avatar-pic/frame-stack.png",crop:[0,0,100,100],glow:""}},V={id:"default",framed:!1,frame:"gold"},ps=(e=V.frame)=>{const[t,a,o,r]=Qo[e].crop;return`<img src="${Qo[e].src}" alt="" style="left:${t}%;top:${a}%;width:${o}%;height:${r}%">`},Vi=()=>{if(V.id==="default")return;const e=Qo[V.frame].glow;return`<span class="tc-mini">${V.framed&&e?`<img class="tc-mini__glow" src="assets/trophies/glow-${e}.png" alt="">`:""}<span class="tc-mini__pic">${Qa(V.id)}</span>${V.framed?`<span class="tc-mini__gold">${ps()}</span>`:""}</span>`},Qa=e=>{const t=Xo(e);if(!t.src)return"";const[a,o,r]=t.crop??[0,0,100];return`<img src="${na}${t.src}.${t.id.startsWith("trophy")?"png":"jpg"}" alt="" style="position:absolute;left:${a}%;top:${o}%;width:${r}%;height:${r}%;max-width:none;object-fit:cover">`};F("css-flow-avatar",`
/* Icon / Avatar with Frame (13367:18049) at the rail's 42: avatar 42, frame 63, glow 105. */
.tc-mini { position: relative; display: block; width: 42px; height: 42px; }
.tc-mini__pic { position: absolute; inset: 0; border-radius: 9999px; overflow: hidden; }
.pg-rail__ico .tc-mini { overflow: visible; }
.tc-mini__glow { position: absolute; left: -32px; top: -31px; width: 105px; height: 105px; object-fit: cover; pointer-events: none; }
.tc-mini__gold { position: absolute; left: -11px; top: -10px; width: 63px; height: 63px; overflow: hidden; }
.tc-mini__gold img { position: absolute; max-width: none; }
.av-page { position: absolute; inset: 0; box-sizing: border-box; padding: 96px 96px 96px 96px; z-index: 2;
  display: flex; flex-direction: column; gap: 64px; }
.av-head { display: flex; flex-direction: column; gap: 44px; }
.av-body { display: flex; gap: 64px; align-items: flex-start; width: 1728px; }
.av-left { width: 300px; flex: none; display: flex; flex-direction: column; align-items: center; gap: 32px; }
.av-label { font-size: 18px; font-weight: 500; line-height: 20px; text-transform: uppercase; opacity: .5; white-space: nowrap; }
.av-btns { display: flex; flex-direction: column; gap: 24px; }
.av-btn { width: 240px; height: 72px; box-sizing: border-box; border-radius: 12px; display: flex; align-items: center;
  justify-content: center; gap: 10px; font-size: 24px; line-height: 39px; white-space: nowrap;
  transition: background 160ms ease, box-shadow 160ms ease, color 160ms ease; }
.av-btn--primary { background: var(--tv-base-light); color: var(--tv-base-dark); }
.av-btn--primary.is-off { opacity: .5; }
.av-btn--secondary { background: var(--tv-button-secondary); box-shadow: inset 0 0 0 1px var(--tv-border-white-20);
  backdrop-filter: blur(6px); }
.av-btn.is-focus { background: var(--gradient-tv-button-primary); box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color);
  color: var(--tv-base-black); opacity: 1; }

/* tiles: L 300 is the preview, M 200 the grid */
.av-tile { position: relative; flex: none; border-radius: 9999px; box-sizing: border-box; }
.av-tile__in { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; }
.av-tile--l { width: 300px; height: 300px; }
.av-tile--m { width: 200px; height: 200px; }
/* No resting edge on any tile (owner, 2026-10-19): the file's 9 / 8 White 20 ring on the
   default tile and the 1px ring on the pictures are dropped; only focus draws a ring. */
.av-tile.is-default .av-tile__in { background: var(--tv-border-white-20); }
.av-tile.is-default .av-tile__in > img.av-sil { position: absolute; inset: 0; width: 100%; height: 100%; }
.av-tile.is-focus::after { content: ''; position: absolute; inset: 0; border-radius: inherit;
  box-shadow: inset 0 0 0 6px var(--tv-focus-ring-color); }
.av-check { position: absolute; left: 73%; top: 0; width: 27%; height: 27%; z-index: 1; }
.av-grid { flex: 1; display: flex; flex-wrap: wrap; align-content: center; align-items: center; justify-content: center; gap: 64px; }
.av-grid--guest { flex: none; width: 532px; }
.av-scroll { width: 13px; height: 300px; flex: none; background: var(--tv-base-light); opacity: .5; }

/* the trophy preview: name and where it came from instead of "Used as Default" */
.av-trophy { display: flex; flex-direction: column; align-items: center; gap: 20px; text-align: center; white-space: nowrap; }
.av-trophy b { font-weight: 400; font-size: 32px; line-height: 36px; width: 309px; overflow: hidden; text-overflow: ellipsis; }
.av-trophy span { font-size: 24px; line-height: 39px; opacity: .5; text-box: trim-both cap alphabetic; }
/* the gold frame is a sprite; the file shows its window at 371.5, offset -46/-38 */
.av-framed { position: relative; width: 300px; height: 334px; flex: none; }
.av-framed__pic { position: absolute; left: 39.76px; top: 42.65px; width: 211.53px; height: 211.53px;
  border-radius: 9999px; overflow: hidden; }
.av-framed__gold { position: absolute; left: -46px; top: -38px; width: 371.5px; height: 371.5px; overflow: hidden; pointer-events: none; }
.av-framed__gold img { position: absolute; max-width: none; }

/* guest: the locked set */
.av-lock { width: 768px; flex: none; box-sizing: border-box; padding: 32px; border-radius: 24px;
  box-shadow: inset 0 0 0 4px var(--tv-border-white-20); display: flex; flex-direction: column; gap: 44px; }
.av-lock__t { display: flex; flex-direction: column; align-items: center; gap: 24px; text-align: center; }
.av-lock__t b { font-size: 36px; font-weight: 500; line-height: 38px; }
.av-lock__t span { font-size: 24px; line-height: 39px; color: var(--tv-text-primary); text-box: trim-both cap alphabetic; }
.av-minis { display: flex; gap: 20px; padding: 8px 0; }
.av-mini { position: relative; width: 100px; height: 100px; border-radius: 200px; overflow: hidden; display: grid; place-items: center;
  box-shadow: inset 0 0 0 1px var(--tv-button-secondary); }
.av-mini > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.av-mini > svg { position: relative; }
.av-lock__btns { display: flex; gap: 16px; }
.av-lock__btns .av-btn { flex: 1; width: auto; }
.av-in { animation: pg-in 360ms cubic-bezier(.2,.8,.2,1) both; }
`);const Xs=[{id:"profile",frame:"Choose Profile Avatar - Focus Button - 1",node:"14665:54228"},{id:"signed",frame:"Choose Profile Avatar - Default Avatar selected - 1",node:"10331:32259"},{id:"picked",frame:"Choose Profile Avatar - Custom Avatar selected - 1",node:"8528:17485"},{id:"save",frame:"Choose Profile Avatar - Save avatar focus - 1",node:"10331:32367"},{id:"framed",frame:"Choose Profile Avatar - Custom Avatar with Frame selected - 1",node:"13319:47781"},{id:"trophy",frame:"Choose Profile Avatar - Avatar from Trophy cabinet - 1",node:"13502:22297"},{id:"guest",frame:"Choose Profile Avatar - Default Avatar selected(guest) - 1",node:"8717:11329"},{id:"guest-picked",frame:"Choose Profile Avatar - Custom Avatar selected(guest) - 1",node:"10331:32532"},{id:"guest-save",frame:"Choose Profile Avatar - Save avatar focus (guest) - 1",node:"10331:32639"},{id:"error",frame:"Choose Profile Avatar - Save avatar Error - 1",node:"14665:54034"}],dc={nodes:[{id:"profile",label:"My Profile",sub:"edit focused",col:0,row:1},{id:"signed",label:"Choose avatar",sub:"signed in · 10",col:1,row:1},{id:"trophy",label:"Trophy avatar",sub:"from the cabinet",col:1,row:0,state:!0},{id:"picked",label:"Avatar picked",sub:"OK on a tile",col:2,row:1},{id:"framed",label:"With frame",sub:"gold frame",col:2,row:0,state:!0},{id:"save",label:"Save Avatar",sub:"focused",col:3,row:1},{id:"error",label:"Couldn’t save",sub:"Try Again",col:4,row:1},{id:"guest",label:"Choose avatar",sub:"guest · 4 + locked",col:1,row:3},{id:"guest-picked",label:"Avatar picked",sub:"guest",col:2,row:3},{id:"guest-save",label:"Save Avatar",sub:"guest",col:3,row:3}],edges:[{from:"profile",to:"signed",label:"OK"},{from:"signed",to:"picked",label:"OK"},{from:"picked",to:"save",label:"←"},{from:"save",to:"error",label:"fails"},{from:"error",to:"save",label:"Try Again",dashed:!0},{from:"guest",to:"guest-picked",label:"OK"},{from:"guest-picked",to:"guest-save",label:"←"}]},cc=["Ten frames, read on 2026-10-19. The ten avatars, the six locked minis, the trophy avatar and the gold frame are exported from the file; each keeps the file's own crop inside its circle.","Opened from the <strong>edit button on the avatar</strong> in My Profile (the first frame is that button focused). Save returns there with the new avatar; Cancel returns without it. A guest reaches the same page from the edit button on Progression, so the guest version returns to Progression.","<strong>Signed in</strong>: ten avatars in a 5-column grid and a 13 × 300 scrollbar that implies more below. <strong>Guest</strong>: four avatars and a panel of six locked ones with Sign In / Sign Up, which open the Auth demo.","<strong>No resting ring on the tiles</strong> (owner's call): the file draws a 9 / 8 White 20 ring on the default tile and a 1px one on the pictures; only the focus ring is kept. OK on a tile <strong>checks</strong> it and the 300 preview follows; focus and check are separate (the check is a blue tick at the tile's top right, focus a 6 px ring). The component description says the tile focuses at 8 px; every frame draws 6.",'The label under the preview says <strong>"Used as Default" for every avatar</strong>, not only the default one — the soccer frames carry it too. Kept as drawn.','A <strong>trophy avatar</strong> (set in the Trophy Cabinet) shows its name and "Selected in Trophy Cabinet" instead, with no tile checked and Save at 50% until one is. The <strong>gold frame</strong> preview wraps whatever avatar is checked; pick it in the diagram.',"The save error is reached from the diagram (<em>Couldn’t save</em>); Try Again then saves, Cancel closes the pop-up. Its Try Again sits <strong>left</strong> of Cancel, focused — the Sign Out and Delete pop-ups put the action on the left too, but focus Cancel.","The Sign In / Sign Up glyphs in the locked panel export as the wrong icon (a list); the library's Account and Invite are used, as the frames show."];function pc(e){const t=document.createElement("section");t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">Choose Profile Avatar</h1>
      <p class="card__desc">The edit button on the profile avatar opens this picker — ten avatars signed in, four and a
        locked set as a guest. <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> move, <kbd>Enter</kbd> checks an avatar
        or presses a button, <kbd>Esc</kbd> cancels.</p>
    </div></header>
    <div class="flow">
      <div class="flow__frame" data-role="frame"><div class="flow__stage pg-stage" data-role="stage"></div></div>
      <p class="flow__hint" data-role="where"></p>
      <div class="flow__map"><h2 class="demo__flow-title">Screens</h2><div data-role="map"></div></div>
      <ul class="flow__notes">${cc.map(S=>`<li>${S}</li>`).join("")}</ul>
    </div>`;const a=t.querySelector("[data-role=frame]"),o=t.querySelector("[data-role=stage]"),r=t.querySelector("[data-role=where]");let s=!1,i=V.id.startsWith("trophy")?null:V.id,d=V.framed,n=V.frame,l={z:"grid",i:1},c=null,p=!0;const m=ye(dc,{current:"signed",onPick:S=>N(S)});t.querySelector("[data-role=map]").appendChild(m);const y=()=>s?nc:Oi.map(S=>S.id),h=()=>s?2:5,$=()=>{if(c!==null)return"error";if(!s&&i===null)return"trophy";if(!s&&d)return"framed";const S=l.z==="left"&&l.i===0?"save":i!=="default"?"picked":"";return s?S?`guest-${S}`:"guest":S||"signed"};function b(S,P,j=!1,Q=!1){const v=Xo(S),g=`av-tile av-tile--${P} ${v.src?"is-img":"is-default"}${j?" is-sel":""}${Q?" is-focus":""}`,x=v.src?Qa(S):`<img class="av-sil" src="${na}sil-${P}.svg" alt="">`;return`<div class="${g}"><div class="av-tile__in">${x}</div>${j?`<img class="av-check" src="${na}check.svg" alt="">`:""}</div>`}function f(){if(i===null){const P=V.id.startsWith("trophy")?V.id:"trophy";return`${b(P,"l")}<div class="av-trophy"><b>${Xo(P).label}</b><span>Selected in Trophy Cabinet</span></div>`}return`${d?`<div class="av-framed"><div class="av-framed__pic">${Qa(i)||`<img src="${na}sil-l.svg" alt="" style="width:100%;height:100%">`}</div>
          <div class="av-framed__gold">${ps(n)}</div></div>`:b(i,"l")}<span class="av-label">Used as Default</span>`}function u(){const S=(Q,v)=>l.z===Q&&l.i===v,P=(Q,v,g)=>`<div class="av-btn av-btn--${Q}${v?" is-focus":""}">${g}</div>`,j=s?`<div class="av-lock">
        <div class="av-lock__t">${z("Lock Filled",44)}<b>Sign in to unlock more avatars.</b>
          <span>Personalize your experience and access additional features.</span></div>
        <div class="av-minis">${lc.map(Q=>`<span class="av-mini"><img src="${na}lock-${Q}.jpg" alt="">${z("Lock Filled",32)}</span>`).join("")}</div>
        <div class="av-lock__btns">${P("secondary",S("lock",0),`${z("Account",32)}Sign In`)}${P("secondary",S("lock",1),`${z("Invite",32)}Sign Up`)}</div>
      </div>`:'<div class="av-scroll"></div>';return`<div class="av-page${p?" av-in":""}">
      <div class="av-head"><span class="pg-h1">Choose Profile Avatar</span><span class="pg-subline"><span class="pg-sub">Select an avatar and customize your profile.</span></span></div>
      <div class="av-body">
        <div class="av-left">${f()}<div class="av-btns">
          ${P(`primary${i===null?" is-off":""}`,S("left",0),"Save Avatar")}
          ${P("secondary",S("left",1),"Cancel")}</div></div>
        <div class="av-grid${s?" av-grid--guest":""}">${y().map((Q,v)=>b(Q,"m",Q===i,S("grid",v))).join("")}</div>
        ${j}
      </div></div>`}function _(){return c===null?"":`<div class="pf-dim"></div><div class="pf-pop">
      <div class="pf-pop__t"><div><span class="pg-h1" style="flex:1">Couldn’t save avatar</span>
        <img src="assets/profile/dlg-warning.svg" alt=""></div>
        <p>Please check your connection and try again.</p></div>
      <div class="pf-row">
        <div class="pf-btn pf-btn--secondary${c===0?" is-focus":""}">${z("Retry",32)}Try Again</div>
        <div class="pf-btn pf-btn--secondary${c===1?" is-focus":""}">Cancel</div></div></div>`}function I(){o.innerHTML=`<img class="pg-bg" src="assets/redesign/background-midnight-stars.jpg" alt=""><div class="pg-ramp"></div>${u()}${_()}`,p=!1;const S=$(),P=Xs.find(j=>j.id===S);m.setCurrent(S),pe(r,P.frame,P.node)}function N(S){if(S==="profile"){location.hash="flow-profile~edit";return}s=S.startsWith("guest"),c=null,p=!0,i="default",d=!1,l={z:"grid",i:1},(S==="picked"||S==="guest-picked")&&(i="soccer"),(S==="save"||S==="guest-save")&&(i="soccer",l={z:"left",i:0}),S==="framed"&&(i="soccer",d=!0,n="gold"),S==="trophy"&&(i=null,l={z:"grid",i:0}),S==="error"&&(i="soccer",l={z:"left",i:0},c=0),I()}function T(S){S&&i!==null&&(V.id=i,V.framed=d,V.frame=n),location.hash=s?"flow-progression~guest":"flow-profile~idle"}function D(){i!==null&&T(!0)}function q(S,P){const j=y().length;if(l.z==="grid"){const Q=Math.floor(l.i/h()),v=l.i%h();if(P<0&&v===0){l={z:"left",i:0};return}if(P>0&&(v===h()-1||l.i===j-1)){s&&(l={z:"lock",i:0});return}const g=l.i+P+S*h();g>=0&&g<j&&(P===0||Math.floor(g/h())===Q)&&(l={z:"grid",i:g})}else l.z==="left"?S?l={z:"left",i:S>0?1:0}:P>0&&(l={z:"grid",i:0}):P<0&&l.i===0?l={z:"grid",i:h()-1}:P&&(l={z:"lock",i:P>0?1:0})}const k={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]},C=S=>{if(!t.isConnected)return;const P=S.key,j=k[P];if(c!==null){if(j&&j[1])c=j[1]>0?1:0;else if(P==="Enter")if(c===0){if(c=null,D(),!t.isConnected)return}else c=null;else if(P==="Escape"||P==="Backspace")c=null;else return;S.preventDefault(),I();return}if(j)q(j[0],j[1]);else if(P==="Enter")if(S.preventDefault(),l.z==="grid")i=y()[l.i];else if(l.z==="left"){if(l.i===1){T(!1);return}if(D(),!t.isConnected)return}else{location.hash=l.i===0?"flow-auth~signin":"flow-auth~signup";return}else if(P==="Escape"||P==="Backspace"){S.preventDefault(),T(!1);return}else return;S.preventDefault(),I()};window.addEventListener("keydown",C);const W=()=>{const S=a.clientWidth||t.clientWidth;if(!S)return;const P=S/1920;o.style.transform=`scale(${P})`,a.style.height=`${Math.round(1080*P)}px`};return requestAnimationFrame(W),window.addEventListener("resize",W),Xs.some(S=>S.id===e)?N(e):I(),t.__destroy=()=>{window.removeEventListener("keydown",C),window.removeEventListener("resize",W)},t}const hc={id:"flow-avatar",title:"Choose Profile Avatar",kind:"demo",section:"Demos",badge:{text:"Demo",tone:"demo"},open:(e,t)=>{e.innerHTML="";const a=pc(t);return e.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}},da="assets/profile/";F("css-flow-profile",`
.pf-page { position: absolute; left: 160px; top: 0; right: 0; bottom: 0; box-sizing: border-box;
  padding: 96px 96px 96px 0; display: flex; flex-direction: column; gap: 64px; z-index: 2; }
.pf-head { display: flex; flex-direction: column; gap: 44px; }
.pf-user { display: flex; align-items: center; gap: 32px; }
.pf-id { display: flex; flex-direction: column; gap: 16px; white-space: nowrap; }
.pf-pic { position: absolute; inset: 0; border-radius: 9999px; overflow: hidden; }
.pf-mail { display: flex; align-items: center; gap: 8px; }
.pf-mail img, .pf-btn img { width: 32px; height: 32px; display: block; flex: none; }
.pf-nick { display: flex; flex-direction: column; gap: 32px; }
.pf-field { display: flex; gap: 32px; align-items: flex-start; width: 700px; }
/* The library Input is 710; here it is 428, the frame's own width. */
.pf-field .c-input { width: 428px; flex: none; }
.pf-field .c-input__msg { font-size: 20px; line-height: 24px; }
.pf-rule { height: 0; width: 1664px; border-top: 1px solid var(--tv-border-white-20); }
.pf-row { display: flex; gap: 32px; }
.pf-btn { width: 240px; height: 72px; box-sizing: border-box; border-radius: 12px; display: flex;
  align-items: center; justify-content: center; gap: 10px; font-size: 24px; line-height: 39px; white-space: nowrap;
  transition: background 160ms ease, box-shadow 160ms ease, opacity 160ms ease; }
.pf-btn--secondary { background: var(--tv-button-secondary); box-shadow: inset 0 0 0 1px var(--tv-border-white-20);
  backdrop-filter: blur(6px); }
.pf-btn--outline { box-shadow: inset 0 0 0 1px var(--tv-base-light); }
.pf-btn.is-off { opacity: .5; }
.pf-btn.is-focus { background: var(--gradient-tv-button-primary); box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); color: var(--tv-base-black); opacity: 1; }
.pf-spin { width: 32px; height: 32px; display: block; animation: pf-spin .9s linear infinite; }
@keyframes pf-spin { to { transform: rotate(360deg); } }

.pf-sugs { display: flex; flex-direction: column; gap: 24px; }
.pf-sugs > span { font-size: 18px; font-weight: 500; line-height: 20px; text-transform: uppercase; opacity: .5; }
.pf-tags { display: flex; gap: 16px; }
.pf-tag { padding: 8px 16px; border-radius: 4px; background: var(--tv-base-dark); font-size: 20px; line-height: 24px;
  box-shadow: inset 0 0 0 2px var(--tv-base-light); white-space: nowrap; }
.pf-tag.is-focus { box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }

.pf-kb { position: absolute; left: 1242px; top: 173px; z-index: 4; filter: drop-shadow(0 0 20px rgb(0 0 0 / .6));
  animation: pf-kb-in 220ms cubic-bezier(.2,.8,.2,1) both; }
@keyframes pf-kb-in { from { opacity: 0; transform: translateX(24px); } }
.pf-kb .c-kb__k img { width: 44px; height: 44px; display: block; }

.pf-dim { position: absolute; inset: 0; z-index: 5; background: rgb(10 22 99 / .7); animation: pf-fade 200ms ease both; }
.pf-pop { position: absolute; left: 448px; top: 367px; width: 1024px; box-sizing: border-box; padding: 40px; z-index: 6;
  border-radius: 32px; background: var(--tv-base-neutral); box-shadow: inset 0 0 0 1px var(--tv-border-white-20);
  display: flex; flex-direction: column; align-items: flex-end; gap: 64px;
  animation: pf-pop 260ms cubic-bezier(.2,.8,.2,1) both; }
.pf-pop__t { width: 100%; display: flex; flex-direction: column; gap: 15px; }
.pf-pop__t > div { display: flex; align-items: center; gap: 4px; }
.pf-pop__t img { width: 80px; height: 80px; display: block; }
.pf-pop__t p { margin: 0; font-size: 32px; line-height: 36px; color: var(--tv-text-primary); }
@keyframes pf-fade { from { opacity: 0; } }
@keyframes pf-pop { from { opacity: 0; transform: translateY(16px) scale(.98); } }
@media (prefers-reduced-motion: reduce) { .pf-kb, .pf-dim, .pf-pop, .pf-spin { animation: none; } }
`);const Hi=["abcdef","ghijkl","mnopqr","stuvwx","yz@.-_","!#$%&*"],Ni=[["⇧","?123","⌫"],["Clear",".com","Done"]],Ao=[...Hi.map(e=>[...e]),...Ni];function gc(e,t,a){const o=(d,n)=>d===e&&n===t?" is-focus":"",r=Hi.map((d,n)=>[...d].map((l,c)=>`<div class="c-kb__k c-kb__k--6${o(n,c)}">${a?l.toUpperCase():l}</div>`).join("")).join(""),s=d=>d==="⇧"?`<img src="${da}kb-shift.svg" alt="Shift">`:d==="⌫"?`<img src="${da}kb-delete.svg" alt="Delete">`:d,i=Ni.map((d,n)=>d.map((l,c)=>`<div class="c-kb__k c-kb__k--w${l==="Done"?" c-kb__k--done":""}${o(6+n,c)}">${s(l)}</div>`).join("")).join("");return`<div class="pf-kb"><div class="c-kb c-kb--6">${r}${i}</div></div>`}const Qs=[{id:"home",frame:"Menu Expanded First Item Focus - 1",node:"14665:52161"},{id:"idle",frame:"My Profile - 1",node:"8192:17273"},{id:"framed",frame:"My Profile - With Frame and Avatar - 2",node:"14697:70684"},{id:"framed-guest",frame:"My Profile - With Frame (default avatar)",node:"14665:53936"},{id:"edit",frame:"Choose Profile Avatar - Focus Button - 1",node:"14665:54228"},{id:"focus",frame:"My Profile - Edit Name - 1",node:"8528:17298"},{id:"keyboard",frame:"My Profile - Save new Name - 1",node:"8506:10418"},{id:"invalid",frame:"My Profile - Save Name Error - 1",node:"9487:29091"},{id:"saving",frame:"My Profile - Save new Name(loading) - 1",node:"9541:12412"},{id:"taken",frame:"My Profile - Save Name Error(suggestions) - 1",node:"9487:29423"},{id:"signout",frame:"My Profile - Sign Out Popup - 1",node:"8526:10438"},{id:"delete",frame:"My Profile - Delete Account Popup - 1",node:"8526:10555"}],uc={nodes:[{id:"home",label:"Home · menu open",sub:"↓ to My Profile",col:0,row:1},{id:"idle",label:"My Profile",sub:"nickname, account",col:1,row:1},{id:"focus",label:"Nickname",sub:"field focused",col:2,row:1,state:!0},{id:"keyboard",label:"Keyboard",sub:"typing",col:3,row:1},{id:"invalid",label:"Invalid characters",sub:"letters, digits, _",col:4,row:0,state:!0},{id:"saving",label:"Saving",sub:"spinner in Save",col:4,row:1,state:!0},{id:"taken",label:"Already taken",sub:"5 suggestions",col:5,row:1,state:!0},{id:"edit",label:"Avatar edit",sub:"OK → Choose avatar",col:2,row:2,state:!0},{id:"framed",label:"With frame",sub:"avatar + frame",col:1,row:0,state:!0},{id:"framed-guest",label:"With frame",sub:"default avatar",col:0,row:0,state:!0},{id:"signout",label:"Sign Out?",sub:"pop-up",col:2,row:3},{id:"delete",label:"Delete Account?",sub:"pop-up",col:3,row:3}],edges:[{from:"home",to:"idle",label:"OK"},{from:"idle",to:"focus",label:"↓"},{from:"focus",to:"keyboard",label:"OK"},{from:"keyboard",to:"invalid",label:"Done"},{from:"keyboard",to:"saving",label:"Save"},{from:"saving",to:"taken",label:"taken"},{from:"taken",to:"saving",label:"pick",dashed:!0},{from:"idle",to:"edit",label:"↑",dashed:!0},{from:"idle",to:"signout",label:"Sign Out"},{from:"idle",to:"delete",label:"Delete"}]},mc=["Nine frames, read on 2026-10-19. Strings, sizes and colours are the file's; the pop-up and keyboard glyphs and the spinner are exported from it. The Sign Out and Delete Account glyphs come out of the export swapped with other icons (a list, a logout arrow), so the library's Logout and Delete are used — they match the frames.","Signing in swaps the menu's foot item: <strong>Sign In</strong> becomes <strong>My Profile</strong>, same account glyph. Confirming Sign Out or Delete in the demo returns to Home with Sign In back at the foot.","The nickname takes <strong>letters, digits and underscores</strong> — anything else gives the invalid-characters message. <strong>Alex</strong> is the taken name the file uses; save it (any case) to get the five suggestions. Any other valid name saves and becomes the profile name.","<strong>Two frames use the old Expanded Menu</strong> — 340 wide with the wordmark, content pushed to x 340: <em>Save Name Error(suggestions)</em> and <em>Delete Account Popup</em>. That is the mechanic PTV-858 replaced (the rail stays 160 and the menu opens over the content), so they are drawn with the collapsed rail like the other seven.","The invalid-characters field is the <strong>focus ring with the normal Dark 25 fill</strong> and a red alert icon — not the Input's Alert state, whose fill is Red 50. The taken-name field keeps the idle White 20 ring.","The field is <strong>428 wide</strong>, not the library Input's 710; Save rests as an outline at 50% in every frame, even with a name typed, and fills with the focus gradient, and while saving it holds a 32px spinner instead of its label.","The keyboard's third-to-last row here is <strong>Shift, ?123, Delete</strong>; the library Email Keyboard has Delete, ?123, Mic. In the demo Shift toggles capitals; ?123 is not drawn in these frames and does nothing.",'The profile name reads <strong>"Guest User very long name"</strong> on a signed-in page, and the two pop-up frames show <strong>"New User"</strong> behind the dim. The error copy is <em>"Invalid characters, Use only…"</em> and <em>"Nickname already taken, Please choose…"</em> — comma, then a capital.',"The <strong>edit button on the avatar</strong> (↑ from the nickname field) opens the Choose Profile Avatar demo; the avatar saved there is the one shown here.","<strong>With a frame</strong> (14697:70684, 14665:53936) the avatar is the 144 Avatar Picture with the reward frame at 218 over it and the edit button above the frame; the layout does not move — the row is 144 tall either way. With an avatar picked, the menu's foot shows it in its frame (Icon / Avatar with Frame, 42); with the default avatar the foot stays the Account icon, as both frames draw it.","Motion is the catalog's, not the file's: the keyboard slides in 24 px over 220 ms, the dim fades in 200 ms, the pop-up rises 16 px over 260 ms."],Js=/^[A-Za-z0-9_]+$/,fc=["alex"],Fo=e=>[`${e}123`,`${e}Game`,`${e}Play`,`${e}Play123`,`${e}Win`];function bc(e){const t=document.createElement("section");t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">My Profile</h1>
      <p class="card__desc">Signed in, the menu's foot item becomes My Profile: change the nickname, sign out or delete
        the account. <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> move, <kbd>Enter</kbd> presses, typing works
        while the keyboard is open, <kbd>Esc</kbd> goes back.</p>
    </div></header>
    <div class="flow">
      <div class="flow__frame" data-role="frame"><div class="flow__stage pg-stage" data-role="stage"></div></div>
      <p class="flow__hint" data-role="where"></p>
      <div class="flow__map"><h2 class="demo__flow-title">Screens</h2><div data-role="map"></div></div>
      <ul class="flow__notes">${mc.map(w=>`<li>${w}</li>`).join("")}</ul>
    </div>`;const a=t.querySelector("[data-role=frame]"),o=t.querySelector("[data-role=stage]"),r=t.querySelector("[data-role=where]");let s="home",i=K.length-1,d=!0,n="Guest User very long name",l="",c=null,p=null,m=null,y=!1,h=null,$="",b,f=!0;const u=ye(uc,{current:"home",onPick:w=>C(w)});t.querySelector("[data-role=map]").appendChild(u);const _=()=>s==="home"?"home":h?h.kind:m?"keyboard":y?"saving":c??(p==="input"?"focus":p==="avatar"?"edit":V.framed&&V.frame==="stack"?V.id==="default"?"framed-guest":"framed":"idle");function I(){var M;const L=ui(m?"typing":p==="input"?"focus":l?"typed":"default",l?Zs(l):"New User",c==="invalid"?"Invalid characters, Use only letters, numbers, and underscores.":c==="taken"?"Nickname already taken, Please choose another nickname.":void 0,null);return l&&((M=L.querySelector(".c-input__ph"))==null||M.classList.remove("c-input__ph")),L.outerHTML}function N(){const w=p==="avatar"?"primary":"neutral",L=V.framed?ps():"";return V.id==="default"?Ko(w,L):Ko(w,L).replace(/<img class="pg-sil"[^>]*>/,`<span class="pf-pic">${Qa(V.id)}</span>`)}function T(){const w=(Y,ue,vt)=>`<div class="pf-btn pf-btn--${ue}${p===Y?" is-focus":""}">${vt}</div>`,L=y?`<div class="pf-btn is-focus"><img class="pf-spin" src="${da}spinner.png" alt="Saving"></div>`:w("save","outline is-off","Save"),M=c==="taken"?`<div class="pf-sugs"><span>You might also like</span><div class="pf-tags">${Fo(l).map((Y,ue)=>`<span class="pf-tag${p===`sug${ue}`?" is-focus":""}">${Y}</span>`).join("")}</div></div>`:"";return`<div class="pf-page${f?" pg-in":""}">
      <div class="pf-head"><span class="pg-h1">My Profile</span><span class="pg-subline"><span class="pg-sub">Manage your profile and account settings</span></span></div>
      <div class="pf-user">${N()}<div class="pf-id"><span class="pg-hl">${Zs(n)}</span>
        <span class="pf-mail"><img src="${da}i-at.svg" alt=""><span class="pg-sub">example@gmail.com</span></span></div></div>
      <div class="pf-nick"><div class="pf-field">${I()}${L}</div>${M}</div>
      <div class="pf-rule"></div>
      <div class="pf-row">
        ${w("signout","secondary",`${z("Logout",32)}Sign Out`)}
        ${w("delete","outline",`${z("Delete",32)}Delete Account`)}
      </div></div>`}function D(){if(!h)return"";const w=h.kind==="delete";return`<div class="pf-dim"></div><div class="pf-pop">
      <div class="pf-pop__t"><div><span class="pg-h1" style="flex:1">${w?"Delete Account?":"Sign Out?"}</span>
        <img src="${da}${w?"dlg-warning":"dlg-signout"}.svg" alt=""></div>
        <p>${w?"Your account data will be permanently deleted.":"You’ll need to sign in again to access your progress."}</p></div>
      <div class="pf-row">
        <div class="pf-btn pf-btn--secondary${h.f===0?" is-focus":""}">${w?"Delete Account":"Sign Out"}</div>
        <div class="pf-btn pf-btn--secondary${h.f===1?" is-focus":""}">Cancel</div></div></div>`}function q(){const w=d?"My Profile":"Sign In";o.innerHTML=s==="home"?`<div class="pg-home"></div>${Ee(0,!0,i,w)}`:`<img class="pg-bg" src="assets/redesign/background-midnight-stars.jpg" alt=""><div class="pg-ramp"></div>${Ee(K.length-1,!1,void 0,w,d?Vi():void 0)}
         ${T()}${m?gc(m.r,m.c,m.caps):""}${D()}`,f=!1;const L=_(),M=Qs.find(Y=>Y.id===L);u.setCurrent(L),pe(r,M.frame,M.node,$)}function k(){window.clearTimeout(b),l="",c=null,p=null,m=null,y=!1,h=null,$=""}function C(w){if(k(),d=!0,w==="home"){s="home",i=K.length-1,q();return}if(s==="home"&&(f=!0),s="page",w==="focus"&&(p="input"),w==="edit"&&(p="avatar"),(w==="framed"||w==="framed-guest")&&(V.id=w==="framed"?"trophy-stack":"default",V.framed=!0,V.frame="stack"),w==="keyboard"&&(l="abc",m={r:0,c:0,caps:!1}),w==="invalid"&&(l="Alex””$#@",c="invalid",p="input"),w==="taken"&&(l="Alex",c="taken",p="sug0"),(w==="signout"||w==="delete")&&(n="New User",h={kind:w,f:1}),w==="saving"){S();return}q()}function W(){if(m=null,!l){c=null,p="input";return}c=Js.test(l)?null:"invalid",p=c?"input":"save"}function S(){if(l||(l="Alex"),!Js.test(l)){c="invalid",p="input",q();return}c=null,y=!0,p=null,q(),b=window.setTimeout(()=>{y=!1,fc.includes(l.toLowerCase())?(c="taken",p="sug0"):(n=l,l="",p="input",$="saved — the profile name changed"),q()},1200)}function P(w){if(m){if(w==="⇧")m.caps=!m.caps;else if(w==="⌫")l=l.slice(0,-1);else if(w==="Clear")l="";else if(w===".com")l+=".com";else if(w==="Done"){W();return}else w==="?123"?$="?123 is not drawn in these frames":l+=m.caps?w.toUpperCase():w;c=null}}const j=()=>[["avatar"],["input","save"],...c==="taken"?[Fo(l).map((w,L)=>`sug${L}`)]:[],["signout","delete"]];function Q(w,L){const M=j();if(!p){p=w<0?"avatar":"input";return}let Y=M.findIndex(vt=>vt.includes(p)),ue=M[Y].indexOf(p);L&&(ue=Math.max(0,Math.min(M[Y].length-1,ue+L))),w&&(Y=Math.max(0,Math.min(M.length-1,Y+w)),ue=Math.min(ue,M[Y].length-1)),p=M[Y][ue]}function v(w,L){if(!m)return;const M=Y=>Y>=6;if(L&&(m.c=Math.max(0,Math.min(Ao[m.r].length-1,m.c+L))),w){const Y=Math.max(0,Math.min(Ao.length-1,m.r+w));M(Y)&&!M(m.r)?m.c=Math.floor(m.c/2):!M(Y)&&M(m.r)&&(m.c=m.c*2),m.r=Y}}function g(){if(p==="avatar"){location.hash="flow-avatar";return}if(p==="input"){m={r:0,c:0,caps:!1};return}if(p==="save"){S();return}if(p==="signout"||p==="delete"){h={kind:p,f:1};return}p!=null&&p.startsWith("sug")&&(l=Fo(l)[Number(p.slice(3))],c=null,p="save")}const x={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]},R=w=>{if(!t.isConnected)return;const L=w.key,M=x[L];if($="",s==="home"){if(M&&M[0])i=Math.max(0,Math.min(K.length-1,i+M[0]));else if(L==="Enter"){if(w.preventDefault(),i===K.length-1&&d){s="page",f=!0,k(),q();return}$=i===K.length-1?"Sign In is the Auth demo":`${K[i].label} is not part of this demo`}else return;w.preventDefault(),q();return}if(!y){if(h){if(M&&M[1])h.f=M[1]>0?1:0;else if(L==="Escape"||L==="Backspace"||L==="Enter"&&h.f===1)p=h.kind,h=null;else if(L==="Enter"){const Y=h.kind==="delete"?"account deleted":"signed out";k(),d=!1,s="home",i=0,$=`${Y} — the menu's foot is Sign In again`}else return;w.preventDefault(),q();return}if(m){if(M)v(M[0],M[1]);else if(L==="Enter")P(Ao[m.r][m.c]);else if(L==="Escape")W();else if(L==="Backspace")l=l.slice(0,-1),c=null;else if(L.length===1&&!w.metaKey&&!w.ctrlKey)l+=L,c=null;else return;w.preventDefault(),q();return}if(M)Q(M[0],M[1]);else if(L==="Enter"){if(w.preventDefault(),g(),y)return}else if(L==="Escape"||L==="Backspace")k(),s="home",i=K.length-1;else return;w.preventDefault(),q()}};window.addEventListener("keydown",R);const U=()=>{const w=a.clientWidth||t.clientWidth;if(!w)return;const L=w/1920;o.style.transform=`scale(${L})`,a.style.height=`${Math.round(1080*L)}px`};return requestAnimationFrame(U),window.addEventListener("resize",U),C(Qs.some(w=>w.id===e)?e:"home"),t.__destroy=()=>{window.clearTimeout(b),window.removeEventListener("keydown",R),window.removeEventListener("resize",U)},t}const Zs=e=>e.replace(/[&<>"]/g,t=>`&#${t.charCodeAt(0)};`),vc={id:"flow-profile",title:"My Profile — account",kind:"demo",section:"Demos",badge:{text:"Demo",tone:"demo"},open:(e,t)=>{e.innerHTML="";const a=bc(t);return e.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}},we="assets/trophies/",Ma="assets/components/reward/",Ke=[{id:"avatars",label:"Avatars",sub:"Choose one of your avatar rewards",info:!0,pending:"Avatar"},{id:"frames",label:"Frames",sub:"Equip a reward frame for your avatar",info:!0,pending:"Frame"},{id:"badges",label:"Badges",sub:"Badges you earn through your progress",info:!1,pending:"Badge"},{id:"titles",label:"Titles",sub:"Select any unlocked titles to make it your profile avatar",info:!0,pending:"Title"}],ie="Epic Mega Super Silver Long Name",Ha=(e,t,a=[0,0,100,100])=>`<img class="c-reward__glow" src="${we}glow-${e}.png" alt="">${Ja(t,a)}`,Ja=(e,[t,a,o,r],s=168,i=44)=>`<span class="c-reward__crop" style="left:${s}px;top:${i}px"><img src="${e}" alt="" style="left:${t}%;top:${a}%;width:${o}%;height:${r}%"></span>`,De=(e,t)=>`<img class="c-reward__glow" src="${we}glow-${e}.png" alt="">${Ja(`${we}badges.png`,t)}`,Oe=e=>`<img class="c-reward__glow c-reward__glow--title" src="${we}t-${e}.png" alt="">`,Rt=()=>({name:"Gold Wings",logo:"1pc",frame:"purple",art:Ha("purple",`${we}frame-purple.png`)}),Xe={avatars:[{name:"Gold Wings",logo:"stacked",avatar:"trophy",art:Ja("assets/avatars/trophy-avatar.png",[-13.62,-13.62,127.57,127.57])},{name:"Stack Stage 2",logo:"stacked",avatar:"trophy-stack",art:Ja(`${we}stack-stage.png`,[-12.64,-12.44,125.37,125.37],166,46)}],frames:[{name:"Gold Wings",logo:"ff",frame:"gold",art:Ha("gold","assets/avatars/gold-frame.png",[-60.44,-16.75,223.98,155.9])},{name:ie,logo:"ff",frame:"silver",art:Ha("silver",`${we}frame-silver.png`,[-4.29,-3.41,109.25,110.09])},{name:ie,logo:"mg",frame:"green",art:Ha("green",`${we}frame-green.png`,[-3.82,-3.32,107.62,109.71])},Rt(),Rt(),Rt(),Rt(),Rt(),Rt()],badges:[{name:"First Step",logo:"ff",art:De("gold",[-13.38,-12.85,373.72,245.67])},{name:ie,logo:"ff",art:De("b-blue",[-136.74,-19.39,373.72,256.67])},{name:ie,logo:"mg",art:De("b-gold",[-247.85,-8.1,360.04,222.19])},{name:ie,logo:"1pc",art:De("b-gold",[-10.54,-121.41,351.98,242.64])},{name:ie,logo:"1pc",art:De("b-purple",[-136.82,-139.32,373.72,265.35])},{name:ie,logo:"1pc",art:De("b-gold",[-231.35,-100,338.09,208.64])},{name:ie,logo:"ff",art:De("b-gold",[-10.54,-106.08,351.98,217.21])},{name:ie,logo:"ff",art:De("b-purple",[-136.82,-115.28,373.72,230.63])},{name:ie,logo:"ff",art:De("b-gold",[-231.35,-100,338.09,208.64])}],titles:[{name:"First Step",logo:"1pc",art:Oe("perfect")},{name:ie,logo:"1pc",art:Oe("hot")},{name:ie,logo:"1pc",art:Oe("master")},{name:"First Step",logo:"1pc",art:Oe("rookie")},{name:"First Step",logo:"1pc",art:Oe("million")},{name:"First Step",logo:"1pc",art:Oe("perfect")},{name:ie,logo:"1pc",art:Oe("rookie")},{name:ie,logo:"1pc",art:Oe("million")},{name:ie,logo:"1pc",art:Oe("perfect")}]},ei={avatars:2,frames:6,badges:9,titles:9};F("css-flow-trophies",`
.tc-page { position: absolute; left: 160px; top: 0; right: 0; bottom: 0; box-sizing: border-box;
  padding: 96px 96px 0 0; display: flex; flex-direction: column; gap: 64px; z-index: 2; overflow: hidden; }
/* The tabs are PINNED, not spread by space-between: the title block beside them
   is as wide as its subtitle, which is different on every tab, so a flex row
   moved the tabs on every switch. x 744.5 and 151 a tab are the Titles frame's. */
.tc-head { position: relative; display: flex; justify-content: space-between; align-items: flex-start; width: 1664px; flex: none; }
.tc-head__t { display: flex; flex-direction: column; gap: 44px; }
.tc-tabs { position: absolute; left: 744.5px; top: 0; display: flex; gap: 24px; }
.tc-tabs .c-tab { width: 151px; }
.tc-banner { width: 1664px; flex: none; box-sizing: border-box; padding: 32px; border-radius: 24px; overflow: hidden;
  background: linear-gradient(90deg, rgb(72 0 255 / .6), rgb(0 82 153 / 0));
  box-shadow: inset 0 0 0 1px var(--tv-border-white-20); display: flex; align-items: center; justify-content: space-between; }
.tc-banner__l { display: flex; align-items: center; gap: 24px; width: 1072px; }
.tc-banner__art { width: 117px; height: 117px; position: relative; overflow: hidden; flex: none; }
.tc-banner__art img { position: absolute; left: -4.77%; top: .2%; width: 110.26%; height: 110.26%; }
.tc-banner__t { display: flex; flex-direction: column; gap: 16px; }
.tc-banner__btns { display: flex; gap: 16px; }
.tc-btn { width: 240px; height: 72px; box-sizing: border-box; border-radius: 12px; display: flex; align-items: center;
  justify-content: center; gap: 10px; font-size: 24px; line-height: 39px; white-space: nowrap;
  background: var(--tv-button-secondary); box-shadow: inset 0 0 0 1px var(--tv-border-white-20); }
.tc-btn.is-focus { background: var(--gradient-tv-button-primary); box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); color: var(--tv-base-black); }
.tc-grid { display: grid; grid-template-columns: repeat(3, 532px); gap: 32px; width: 1664px;
  transition: transform 260ms cubic-bezier(.2,.8,.2,1); }
.tc-empty { width: 1664px; flex: none; box-sizing: border-box; padding: 32px 32px 44px; border-radius: 24px;
  box-shadow: inset 0 0 0 1px var(--tv-border-white-20); display: flex; flex-direction: column; align-items: center;
  justify-content: center; gap: 24px; text-align: center; }
.tc-empty b { font-size: 36px; font-weight: 500; line-height: 38px; display: block; margin-bottom: 20px; }
`);const Eo={home:["Menu Expanded First Item Focus - 4","14692:18126"],"menu-profile":["Overlay — signed in, avatar with frame","14696:18474"],avatars:["Trophy Cabinet - Avatars - First Selected - 1","13293:18917"],frames:["Trophy Cabinet - Frames- First Selected - 1","13312:21621"],badges:["Trophy Cabinet - Badges - You cannot select it - 1","11574:17546"],titles:["Trophy Cabinet - Titles - First Selected - 1","11574:18026"],"frames-empty":["Trophy Cabinet - Frames - No earnings - 1","13597:40767"],"guest-avatars":["Trophy Cabinet - Avatars - Sign In - 2 Trophies Earned - 1","13312:21993"],"guest-frames":["Trophy Cabinet - Frames - Sign In - 6 Trophies Earned - 1","11824:15833"],"guest-badges":["Trophy Cabinet - Badges(you can see it) - Sign In - 6 Trophies Earned - 1","11574:17819"],"guest-avatars-empty":["Trophy Cabinet - Avatars - Sign In - No Trophies Earned - 1","13301:21261"],"guest-frames-empty":["Trophy Cabinet - Frames - Sign In - No Trophies Earned - 1","11666:15530"]},wc={nodes:[{id:"home",label:"Home · menu open",sub:"↓ to Trophies",col:0,row:2},{id:"menu-profile",label:"Menu · My profile",sub:"avatar + frame",col:0,row:0,state:!0},{id:"avatars",label:"Avatars",sub:"signed in · 2",col:1,row:0},{id:"frames",label:"Frames",sub:"signed in · 9",col:2,row:0},{id:"badges",label:"Badges",sub:"signed in · not equipped",col:3,row:0},{id:"titles",label:"Titles",sub:"signed in · 9",col:4,row:0},{id:"frames-empty",label:"Nothing earned",sub:"signed in",col:2,row:1,state:!0},{id:"guest-avatars",label:"Avatars",sub:"guest · 2 pending",col:1,row:3},{id:"guest-frames",label:"Frames",sub:"guest · 6 pending",col:2,row:3},{id:"guest-badges",label:"Badges",sub:"guest · art shown",col:3,row:3},{id:"guest-avatars-empty",label:"Nothing earned",sub:"guest · Avatars",col:1,row:4,state:!0},{id:"guest-frames-empty",label:"Nothing earned",sub:"guest · Frames",col:2,row:4,state:!0}],edges:[{from:"home",to:"avatars",label:"signed in"},{from:"avatars",to:"menu-profile",label:"←",dashed:!0},{from:"home",to:"guest-avatars",label:"guest"},{from:"avatars",to:"frames",label:"→"},{from:"frames",to:"badges",label:"→"},{from:"badges",to:"titles",label:"→"},{from:"guest-avatars",to:"guest-frames",label:"→"},{from:"guest-frames",to:"guest-badges",label:"→"}]},yc=["Eleven frames, read on 2026-10-19. The tiles are the library <strong>Reward</strong> component; the glows, frames, badge sheet, title plates, show logos and the banner trophy are exported from these frames with the file's own crops.","The menu gained <strong>Trophies</strong>; OK on it opens the cabinet on Avatars. In the cabinet ↑ reaches the tabs, ← → there switch tabs, OK on a tile equips it (the radio moves), Esc goes back to the menu.",`<strong>What you equip is real across the demos.</strong> An avatar here becomes the profile avatar in My Profile and the rail's foot glyph, and the picker opens on it as "Selected in Trophy Cabinet"; the frame you equip goes round it in the menu, My Profile and the picker. Every frame carries over the same way; the titles are equipped only within the cabinet — nothing else in the file shows them.`,'<strong>Badges cannot be equipped</strong> — the frame is named "You cannot select it", and it alone has no info glyph by its subtitle. OK on a badge does nothing.','A <strong>guest</strong> sees the "Unlock Pending Trophies" banner, the counter says PENDING, and avatars and frames show as Pending tiles (the ? disc, its type label and a Sign in tag). Sign In / Sign Up open the Auth demo. Guest <strong>badges</strong> show their full art — the frame is called "you can see it" — and no guest Titles frame exists, so titles follow the badges.','<strong>The counter differs per tab</strong>: 2/24 on Avatars, 9/24 on the others signed in, 6/24 pending on guest Frames. The guest Badges frame says "6 Trophies Earned" in its name and 9/24 on screen.','The Titles subtitle reads <strong>"…to make it your profile avatar"</strong> — a title is not an avatar. The Reward component description notes every one of its frames is named Leaderboard; these eleven are named Trophy Cabinet.',"<strong>The open menu, signed in</strong> (← from the left edge of the page): the foot item is the equipped avatar at 40 inside its reward frame, labelled <em>My profile</em> — lower-case in that frame, <em>My Profile</em> everywhere else. OK on it opens My Profile. The file exports the item's glyph as the Home icon, so the avatar and frame are drawn from the cabinet's own art.",`The avatar tile is named <strong>"Gold Wings"</strong>, the gold frame's name; the guest's pending avatars are "Gold Wings" twice. Kept as drawn.`,"<strong>The tabs move between frames</strong> — the file spreads the header with space-between, so the tab row shifts with the subtitle's length (Avatars, Frames, Badges and Titles each sit at a different x). Here they are pinned at the Titles frame's x 744.5, every tab 151 wide as the Tabs component says, so switching moves nothing.","Rows past the second scroll into view as focus reaches them (260 ms); the file only shows the third row cut by the frame edge."];function xc(e){const t=document.createElement("section");t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">Trophy Cabinet</h1>
      <p class="card__desc">The menu's new Trophies page: avatars, frames, badges and titles earned on the shows, equipped
        from here. <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> move (← → on the tabs switches them), <kbd>Enter</kbd>
        equips or presses, <kbd>Esc</kbd> goes back to the menu.</p>
    </div></header>
    <div class="flow">
      <div class="flow__frame" data-role="frame"><div class="flow__stage pg-stage" data-role="stage"></div></div>
      <p class="flow__hint" data-role="where"></p>
      <div class="flow__map"><h2 class="demo__flow-title">Screens</h2><div data-role="map"></div></div>
      <ul class="flow__notes">${yc.map(g=>`<li>${g}</li>`).join("")}</ul>
    </div>`;const a=t.querySelector("[data-role=frame]"),o=t.querySelector("[data-role=stage]"),r=t.querySelector("[data-role=where]");let s="home",i=!1,d=be("trophies"),n="signed",l=!0,c="avatars",p={z:"grid",i:0},m="",y=!0;const h={avatars:0,frames:0,badges:-1,titles:0},$=()=>{h.avatars=V.id==="trophy-stack"?1:V.id==="trophy"?0:-1;const g=Xe.frames[h.frames];V.framed?(!g||g.frame!==V.frame)&&(h.frames=Xe.frames.findIndex(x=>x.frame===V.frame)):h.frames=-1},b=ye(wc,{current:"home",onPick:g=>W(g)});t.querySelector("[data-role=map]").appendChild(b);const f=()=>l?n==="guest"?ei[c]:Xe[c].length:0,u=()=>l?n==="guest"?Xe[c].slice(0,ei[c]):Xe[c]:[],_=()=>n==="guest"&&(c==="avatars"||c==="frames"),I=()=>{if(s==="home")return"home";if(i)return"menu-profile";const g=(n==="guest"?"guest-":"")+c+(l?"":"-empty");return g in Eo?g:null};function N(g,x){const R=!i&&p.z==="grid"&&p.i===x;if(_()){const w=Ke.find(L=>L.id===c).pending;return`<div class="c-reward${R?" is-focus":""}">
        <span class="c-reward__pending">
          <img src="${Ma}pending-disc.svg" alt="" style="left:9.71px;top:18.74px;width:180.358px;height:180.358px">
          <img src="${Ma}pending-q.svg" alt="" style="left:78.65px;top:66.83px;width:42.472px;height:66.278px">
          <span class="c-reward__pending-label">${w}</span></span>
        <span class="c-reward__name">Gold Wings</span>
        <img class="c-reward__logo" src="${we}logo-stacked.png" alt="">
        <span class="c-reward__gate"><img src="${Ma}sign-in.svg" alt="">Sign in</span></div>`}const U=n==="signed"&&h[c]===x;return`<div class="c-reward${R?" is-focus":""}">${g.art}
      <span class="c-reward__name">${g.name}</span>
      <img class="c-reward__logo" src="${we}logo-${g.logo}.png" alt="">
      ${U?`<img class="c-reward__check" src="${Ma}radio-on.svg" alt="" width="64" height="64">`:""}</div>`}const T=()=>p.z==="grid"?Math.max(0,Math.floor(p.i/3)-1)*370:0;function D(){const g=Ke.find(L=>L.id===c),x=(L,M)=>!i&&p.z===L&&p.i===M,R=`<div class="c-unlocked"><img class="c-unlocked__badge" src="assets/components/star.png" alt="">
      <div style="display:flex;flex-direction:column;align-items:center;gap:16px;width:110px">
        <div class="c-unlocked__n">${f()}/24</div><div class="c-unlocked__cap">${n==="guest"&&l?"Pending":"Unlocked"}</div></div></div>`,U=n==="guest"?`<div class="tc-banner">
        <div class="tc-banner__l"><span class="tc-banner__art"><img src="${we}banner-trophy.png" alt=""></span>
          <div class="tc-banner__t"><span class="pg-hl">Unlock Pending Trophies</span>
            <span class="pg-sub">Sign in to unlock exclusive trophies and track your progress!</span></div></div>
        <div class="tc-banner__btns">
          <div class="tc-btn${x("banner",0)?" is-focus":""}">${z("Account",32)}Sign In</div>
          <div class="tc-btn${x("banner",1)?" is-focus":""}">${z("Invite",32)}Sign Up</div></div></div>`:"",w=u().length?`<div class="tc-grid" style="transform:translateY(-${T()}px)">${u().map(N).join("")}</div>`:`<div class="tc-empty" style="height:${n==="guest"?473:703}px">${z("Prize Outline",64)}
          <div><b>Your trophies will appear here</b><span class="pg-sub">Earn trophies by playing games and completing challenges.</span></div></div>`;return`<div class="tc-page${y?" pg-in":""}">
      <div class="tc-head">
        <div class="tc-head__t"><span class="pg-h1">Trophy Cabinet</span>
          <span class="pg-subline">${g.info?`<img class="pg-ico32" src="${Z}i-info.svg" alt="">`:""}<span class="pg-sub">${g.sub}</span></span></div>
        <div class="tc-tabs">${Ke.map((L,M)=>Te(L.label,`${L.id===c?"is-selected":""}${x("tabs",M)?" is-focus":""}`.trim())).join("")}</div>
        ${R}</div>
      ${U}${w}</div>`}const q=()=>n==="signed"?Vi():void 0;function k(){const g=n==="signed"?"My Profile":"Sign In";o.innerHTML=s==="home"?`<div class="pg-home"></div>${Ee(0,!0,d,g,q())}`:`<img class="pg-bg" src="assets/redesign/background-midnight-stars.jpg" alt=""><div class="pg-ramp"></div>${D()}${Ee(be("trophies"),i,d,i&&n==="signed"?"My profile":g,q())}`,y=!1;const x=I();x&&b.setCurrent(x);const R=x?Eo[x]:null;R?pe(r,R[0],R[1],m):pe(r,"Not drawn in the file — composed from the other tabs",null,m)}const C=()=>u().length?{z:"grid",i:0}:n==="guest"?{z:"banner",i:0}:{z:"tabs",i:Ke.findIndex(g=>g.id===c)};function W(g){if(m="",y=!0,i=!1,g==="home"){s="home",d=be("trophies"),k();return}if(g==="menu-profile"){V.id="trophy-stack",V.framed=!0,V.frame="gold",W("avatars"),i=!0,d=K.length-1,y=!1,k();return}s="page",n=g.startsWith("guest")?"guest":"signed",l=!g.endsWith("-empty"),c=g.replace("guest-","").replace("-empty",""),n==="signed"&&l&&(c==="avatars"&&!V.id.startsWith("trophy")&&(V.id="trophy"),c==="frames"&&!V.framed&&(V.framed=!0,V.frame="gold"),$()),p=n==="guest"&&l&&c!=="badges"?{z:"banner",i:0}:C(),k()}function S(g){if(n==="guest"){_()&&(location.hash="flow-auth~signin");return}if(c==="badges"){m="badges cannot be equipped";return}const x=h[c]===g;h[c]=x?-1:g,c==="avatars"&&(V.id=x?"default":Xe.avatars[g].avatar??"default"),c==="frames"&&(V.framed=!x,x||(V.frame=Xe.frames[g].frame)),m=x?"unequipped":`equipped — ${Xe[c][g].name}`}function P(g,x){const R=u().length,U=n==="guest"?["tabs","banner"]:["tabs"];if(p.z==="tabs")if(x){const w=Math.max(0,Math.min(Ke.length-1,p.i+x));w!==p.i&&(p={z:"tabs",i:w},c=Ke[w].id,y=!1)}else g>0&&(p=U.includes("banner")?{z:"banner",i:0}:R?{z:"grid",i:0}:p);else if(p.z==="banner")x?p={z:"banner",i:x>0?1:0}:g<0?p={z:"tabs",i:Ke.findIndex(w=>w.id===c)}:R&&(p={z:"grid",i:0});else{const w=p.i%3;x&&w+x>=0&&w+x<3&&p.i+x<R&&(p={z:"grid",i:p.i+x}),g>0&&p.i+3<R&&(p={z:"grid",i:p.i+3}),g<0&&(p=p.i>=3?{z:"grid",i:p.i-3}:n==="guest"?{z:"banner",i:0}:{z:"tabs",i:Ke.findIndex(L=>L.id===c)})}}const j={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]},Q=g=>{if(!t.isConnected)return;const x=g.key,R=j[x];if(m="",s==="home"){if(R&&R[0])d=Math.max(0,Math.min(K.length-1,d+R[0]));else if(x==="Enter"){if(g.preventDefault(),d===be("trophies")){s="page",y=!0,c="avatars",n==="signed"&&$(),p=C(),k();return}m=`${d===K.length-1?n==="signed"?"My Profile":"Sign In":K[d].label} is another demo`}else return;g.preventDefault(),k();return}if(i){if(R&&R[0])d=Math.max(0,Math.min(K.length-1,d+R[0]));else if(x==="ArrowRight"||x==="Escape"||x==="Backspace"||x==="Enter"&&d===be("trophies"))i=!1;else if(x==="Enter"){if(g.preventDefault(),d===K.length-1){location.hash=n==="signed"?"flow-profile~idle":"flow-auth~signin";return}if(d===be("progression")){location.hash="flow-progression";return}m=`${K[d].label} is not part of this demo`}else return;g.preventDefault(),k();return}if(x==="ArrowLeft"&&(p.z==="grid"&&p.i%3===0||p.z==="tabs"&&p.i===0||p.z==="banner"&&p.i===0)){g.preventDefault(),i=!0,d=be("trophies"),k();return}if(R)P(R[0],R[1]);else if(x==="Enter"){if(g.preventDefault(),p.z==="banner"){location.hash=p.i===0?"flow-auth~signin":"flow-auth~signup";return}if(p.z==="grid"&&(S(p.i),!t.isConnected))return}else if(x==="Escape"||x==="Backspace")s="home",d=be("trophies");else return;g.preventDefault(),k()};window.addEventListener("keydown",Q);const v=()=>{const g=a.clientWidth||t.clientWidth;if(!g)return;const x=g/1920;o.style.transform=`scale(${x})`,a.style.height=`${Math.round(1080*x)}px`};return requestAnimationFrame(v),window.addEventListener("resize",v),W(e&&e in Eo?e:"home"),t.__destroy=()=>{window.removeEventListener("keydown",Q),window.removeEventListener("resize",v)},t}const kc={id:"flow-trophies",title:"Trophy Cabinet",kind:"demo",section:"Demos",badge:{text:"Demo",tone:"demo"},open:(e,t)=>{e.innerHTML="";const a=xc(t);return e.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}},Wi="assets/search/";F("css-flow-search",`
.sr-page { position: absolute; left: 164px; top: 96px; width: 1660px; height: 888px; z-index: 2;
  display: flex; gap: 64px; }
.sr-left { width: 582px; flex: none; display: flex; flex-direction: column; gap: 32px; }
/* Search Field: 582 x 72, a 4 White 20 edge, radius 12, the 40 Search glyph. */
.sr-field { height: 72px; box-sizing: border-box; border-radius: 12px; padding: 8px 24px 8px 16px;
  box-shadow: inset 0 0 0 4px var(--tv-border-white-20); display: flex; align-items: center; gap: 12px; }
.sr-field > svg { flex: none; }
.sr-field span { font-size: 32px; line-height: 36px; color: var(--tv-base-light); white-space: nowrap; overflow: hidden; }
.sr-field span.is-ph { color: rgb(255 255 255 / .7); opacity: .6; }
.sr-caret { display: inline-block; width: 2px; height: 30px; margin-left: 2px; vertical-align: -4px;
  background: var(--tv-base-light); animation: sr-caret 1s step-end infinite; }
@keyframes sr-caret { 50% { opacity: 0; } }
.sr-kb .c-kb__k img { width: 44px; height: 44px; display: block; }
.sr-right { width: 1014px; flex: none; display: flex; flex-direction: column; }
.sr-title { height: 72px; flex: none; display: flex; align-items: center; font-size: 48px; font-weight: 500;
  letter-spacing: .96px; line-height: 48px; color: var(--tv-base-light); }
.sr-title.is-top { align-items: flex-start; }
.sr-empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 32px;
  text-align: center; }
.sr-empty b { font-size: 48px; font-weight: 500; letter-spacing: .96px; line-height: 48px; text-box: trim-both cap alphabetic; }
.sr-empty span { font-size: 32px; line-height: 36px; color: var(--tv-text-primary); }
.sr-list { margin-top: 24px; display: flex; flex-direction: column; gap: 16px; transition: transform 240ms cubic-bezier(.2,.8,.2,1); }
.sr-list .c-sli { width: 1014px; height: 132px; align-items: center; }
.sr-list .c-sli__body { padding-top: 0; }
.sr-list .c-sli__art .c-pill--played { left: 8px; top: 60px; right: auto; bottom: auto; }
.sr-rule { height: 0; border-top: 1px solid var(--tv-border-white-20); }
.sr-rule.is-hidden { border-color: transparent; }
.sr-skel { margin-top: 24px; display: flex; flex-direction: column; gap: 24px; }
.sr-skel i { height: 132px; border-radius: 12px; background: var(--tv-button-secondary);
  box-shadow: inset 0 0 0 1px var(--tv-border-white-20); backdrop-filter: blur(6px);
  animation: sr-pulse 1.4s ease-in-out infinite; }
@keyframes sr-pulse { 50% { filter: brightness(1.35); } }
.sr-clip { flex: 1; }   /* rows run off the frame foot, as the sixth does in the file */
@media (prefers-reduced-motion: reduce) { .sr-skel i, .sr-caret { animation: none; } }
`);const Gi=["abcdef","ghijkl","mnopqr","stuvwx","yz0123","456789"],qi=["Clear","␣","⌫"],_c=[...Gi.map(e=>[...e]),qi];function $c(e,t){const a=(i,d)=>i===e&&d===t?" is-focus":"",o=Gi.map((i,d)=>[...i].map((n,l)=>`<div class="c-kb__k c-kb__k--6${a(d,l)}">${n}</div>`).join("")).join(""),r=i=>i==="␣"?`<img src="${Wi}kb-space.svg" alt="Space">`:i==="⌫"?'<img src="assets/profile/kb-delete.svg" alt="Delete">':i,s=qi.map((i,d)=>`<div class="c-kb__k c-kb__k--w${a(6,d)}">${r(i)}</div>`).join("");return`<div class="sr-kb"><div class="c-kb c-kb--6">${o}${s}</div></div>`}const Tc={new:'<span class="c-pill c-pill--new">NEW</span>',prime:`<span class="c-pill c-pill--prime">${z("Crown",16)}PRIME TIME</span>`,played:`<span class="c-pill c-pill--played">${z("Done",16)}PLAYED</span>`},Sc="S2 E4 • Human Weed Whacker • 45m",Cc=[[["new"],["new"],["prime"],["prime","played"],["played"],["new"]],[["new"],["new"],["prime"],["prime","new"],["new"],["new"]]],ti=e=>Cc[e].map(t=>({title:"Family Feud",sub:Sc,pills:t})),Ac=["family feud","feud","family","human weed whacker"],Fc=e=>e.trim().length>0&&Ac.some(t=>t.includes(e.trim().toLowerCase())),ai={empty:["Search - Default - 1","1575:2274"],loading:["Search - Loading - 1","1629:11351"],results:["Search - Result - 1","1575:2342"],"results-2":["Search - Result (Prime Time + New)","13284:17060"],none:["Search - No results","1629:2531"]},Ec={nodes:[{id:"empty",label:"Search",sub:"Start searching",col:0,row:1},{id:"loading",label:"Loading",sub:"skeleton rows",col:1,row:1},{id:"results",label:"Results",sub:"NEW · PRIME · PLAYED",col:2,row:0},{id:"results-2",label:"Results",sub:"PRIME TIME + NEW",col:2,row:1,state:!0},{id:"none",label:"No results",sub:"try another search",col:2,row:2}],edges:[{from:"empty",to:"loading",label:"type"},{from:"loading",to:"results",label:"found"},{from:"loading",to:"none",label:"nothing"},{from:"none",to:"loading",label:"edit",dashed:!0}]},Lc=["Five frames, read on 2026-10-19. The keyboard, the result rows and their pills are the library's Email Keyboard, Search List Item and Tag; the field, the copy and the skeleton are the frames'.",`Typing runs the search: 500 ms after the last key the skeleton shows, 900 ms later the results — or "No results found". The demo's index is what the file shows, <strong>Family Feud</strong>: try <kbd>feud</kbd>, <kbd>fam</kbd>, <kbd>human</kbd>; anything else finds nothing. The real keyboard types too.`,'Both result frames and the no-results frame searched for <strong>"abc"</strong> — the same query gives six Family Feuds in one and nothing in the other. Example copy; the diagram opens each as drawn.',"The Search keyboard's last row is <strong>Clear, Space, Delete</strong> — the library Email Keyboard's search state has Clear, Delete, Mic. Its grid ends in the digits 0–9 instead of symbols.",'The list has <strong>no divider between the first and second rows</strong>; every later pair has a 1px White 20 rule. Read here as "no rule next to the focused row", so the gap moves with focus.',"The PLAYED pill sits where NEW does — bottom left of the still — and pairs with PRIME TIME the same way. Both result frames draw the same still on every row.","The frames use the <strong>old 140 Collapsed Menu</strong>, with the content from x 164. Drawn with the 160 rail as everywhere else; the content keeps the frames' x.",'In the loading frame the title sits 10px higher (its "Heading 2" box aligns the text to the top) than in the other four. Kept as drawn.'];function Ic(e){const t=document.createElement("section");t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">Search</h1>
      <p class="card__desc">The menu's Search page: an on-screen keyboard, live results, a skeleton while loading and an
        empty state. <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> move, <kbd>Enter</kbd> presses a key,
        or just type; → off the keyboard reaches the results.</p>
    </div></header>
    <div class="flow">
      <div class="flow__frame" data-role="frame"><div class="flow__stage pg-stage" data-role="stage"></div></div>
      <p class="flow__hint" data-role="where"></p>
      <div class="flow__map"><h2 class="demo__flow-title">Screens</h2><div data-role="map"></div></div>
      <ul class="flow__notes">${Lc.map(T=>`<li>${T}</li>`).join("")}</ul>
    </div>`;const a=t.querySelector("[data-role=frame]"),o=t.querySelector("[data-role=stage]"),r=t.querySelector("[data-role=where]");let s="",i="empty",d=0,n={r:0,c:0},l="kb",c=0,p="";const m=[],y=()=>{m.forEach(clearTimeout),m.length=0},h=ye(Ec,{current:"empty",onPick:T=>_(T)});t.querySelector("[data-role=map]").appendChild(h);function $(){if(i==="empty"||i==="none"){const C=i==="none";return`<div class="sr-title">Search Results</div><div class="sr-empty">
        ${C?"":z("Search",84)}<b>${C?"No results found":"Start searching"}</b>
        <span>${C?"Try a different search to find what you’re looking for":"Enter keywords to explore games and shows"}</span></div>`}if(i==="loading")return`<div class="sr-title is-top">Search Results</div>
        <div class="sr-skel">${[1,.8,.5,.3,.1].map(C=>`<i style="opacity:${C}"></i>`).join("")}</div>`;const T=ti(d),D=l==="list"?c:-1,q=Math.max(0,c-3)*148,k=T.map((C,W)=>`${W?`<div class="sr-rule${W===D||W-1===D||D<0&&W===1?" is-hidden":""}"></div>`:""}
      <div class="c-sli${W===D?" is-focus":""}">
        <div class="c-sli__art"><img src="${Wi}thumb.jpg" alt="">${C.pills.map(S=>Tc[S]).join("")}</div>
        <div class="c-sli__body"><span class="c-sli__title">${C.title}</span><span class="c-sli__sub">${C.sub}</span></div></div>`).join("");return`<div class="sr-title">Search Results</div>
      <div class="sr-clip"><div class="sr-list" style="transform:translateY(-${q}px)">${k}</div></div>`}function b(){const T=l==="kb"?'<i class="sr-caret"></i>':"";o.innerHTML=`<img class="pg-bg" src="assets/redesign/background-midnight-stars.jpg" alt=""><div class="pg-ramp"></div>${Ee(1,!1,void 0,"My Profile")}
      <div class="sr-page">
        <div class="sr-left">
          <div class="sr-field">${z("Search",40)}${s?`<span>${s.replace(/[&<>]/g,q=>`&#${q.charCodeAt(0)};`)}${T}</span>`:'<span class="is-ph">Search</span>'}</div>
          ${$c(l==="kb"?n.r:-1,n.c)}
        </div>
        <div class="sr-right">${$()}</div>
      </div>`,h.setCurrent(i);const D=ai[i];pe(r,D[0],D[1],p)}function f(){if(y(),!s.trim()){i="empty";return}m.push(window.setTimeout(()=>{i="loading",b(),m.push(window.setTimeout(()=>{i=Fc(s)?"results":"none",d=0,c=0,b()},900))},500))}function u(T){T==="Clear"?s="":T==="⌫"?s=s.slice(0,-1):T==="␣"?s+=" ":s.length<24&&(s+=T),f()}function _(T){y(),p="",l="kb",n={r:0,c:0},c=0,i=T,s=T==="empty"?"":"abc",d=T==="results-2"?1:0,(T==="results"||T==="results-2")&&(l="list"),b()}const I=T=>{if(!t.isConnected)return;const D=T.key;p="";const q=i==="results"||i==="results-2";if(l==="list"){if(D==="ArrowDown")c=Math.min(ti(d).length-1,c+1);else if(D==="ArrowUp")c=Math.max(0,c-1);else if(D==="ArrowLeft"||D==="Escape")l="kb",n.c=5;else if(D==="Enter")p="opens the show — another demo";else if(D.length===1&&!T.metaKey&&!T.ctrlKey)l="kb",u(D.toLowerCase());else return;T.preventDefault(),b();return}const k=n.r===6;if(D==="ArrowRight")(k?n.c===2:n.c===5)&&q?(l="list",c=0):n.c=Math.min(k?2:5,n.c+1);else if(D==="ArrowLeft")n.c=Math.max(0,n.c-1);else if(D==="ArrowDown")n.r===5&&(n.c=Math.floor(n.c/2)),n.r=Math.min(6,n.r+1);else if(D==="ArrowUp")n.r===6&&(n.c=n.c*2),n.r=Math.max(0,n.r-1);else if(D==="Enter")u(_c[n.r][n.c]);else if(D==="Backspace")u("⌫");else if(D===" ")u("␣");else if(D.length===1&&/[a-z0-9]/i.test(D)&&!T.metaKey&&!T.ctrlKey)u(D.toLowerCase());else return;T.preventDefault(),b()};window.addEventListener("keydown",I);const N=()=>{const T=a.clientWidth||t.clientWidth;if(!T)return;const D=T/1920;o.style.transform=`scale(${D})`,a.style.height=`${Math.round(1080*D)}px`};return requestAnimationFrame(N),window.addEventListener("resize",N),_(e&&e in ai?e:"empty"),t.__destroy=()=>{y(),window.removeEventListener("keydown",I),window.removeEventListener("resize",N)},t}const Rc={id:"flow-search",title:"Search",kind:"demo",section:"Demos",badge:{text:"Demo",tone:"demo"},open:(e,t)=>{e.innerHTML="";const a=Ic(t);return e.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}},J="assets/event/",bt="assets/episode-summary/",te=5,oi=200,Mc=400,zc=2200;F("css-flow-event",`
.ev-tools .btn--on { box-shadow: inset 0 0 0 2px currentColor; }
.ev-stage { background: var(--tv-base-dark); overflow: hidden; color: var(--tv-base-light);
  font-family: var(--type-body-l-family); font-weight: 400; }
.ev-stage [hidden] { display: none !important; }
.ev-hero { position: absolute; left: 338.85px; top: 0; width: 1581.15px; height: 889.4px; object-fit: cover; }
.ev-ramp { position: absolute; inset: 0;
  background: linear-gradient(180deg, rgb(10 22 99 / 0) 0%, var(--ev-ground, var(--tv-base-dark)) 80.8%),
    linear-gradient(90deg, var(--ev-ground, var(--tv-base-dark)) 0%, var(--ev-ground, var(--tv-base-dark)) 17.8%, rgb(10 22 99 / 0) 44.7%); }
.ev-band { position: absolute; left: 161px; top: 472px; width: 1920px; height: 970px; pointer-events: none; }

/* tags: Game Type Tag 42 tall, Label/M */
.ev-tags { display: flex; gap: 24px; }
.ev-tag { height: 42px; box-sizing: border-box; padding: 9px 17px; display: inline-flex; align-items: center; gap: 8px;
  border-radius: 8px; font-size: 18px; font-weight: 500; line-height: 20px; text-transform: uppercase; white-space: nowrap;
  background: rgb(255 255 255 / .1); border: 1px solid var(--tv-border-white-20); backdrop-filter: blur(6px); }
.ev-tag img { width: 24px; height: 24px; }
.ev-tag--ev { background: var(--ev-accent, var(--tv-tags-mission)); border-color: var(--ev-accent, var(--tv-tags-mission)); color: var(--ev-on-accent, var(--tv-base-black)); }
.ev-h1 { margin: 0; width: 1000px; font-size: 96px; font-weight: 600; line-height: 88px; letter-spacing: -3.84px;
  text-box: trim-both cap alphabetic; }

/* buttons: 240 x 72; the focused one wears the primary gradient (Button: focus is the same gradient whatever the type) */
.ev-btn { width: 240px; height: 72px; box-sizing: border-box; padding: 20px 32px; border-radius: 12px; display: inline-flex;
  align-items: center; justify-content: center; gap: 10px; font-size: 24px; white-space: nowrap;
  background: rgb(255 255 255 / .1); border: 1px solid var(--tv-border-white-20); backdrop-filter: blur(6px);
  transition: background 160ms ease, border-color 160ms ease; }
.ev-btn img, .ev-btn svg { width: 32px; height: 32px; flex: none; }
.ev-pop .ev-btn { cursor: pointer; }
/* The icons are exported white for the glass button; on the white focused one they print black like the label. */
.ev-btn.is-f img { filter: brightness(0); }
.ev-btn.is-f { background: var(--ev-focus-grad, var(--gradient-tv-button-primary)); color: var(--tv-base-black);
  box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--ev-focus, var(--tv-focus-ring-color)); }

/* ---- Home */
.ev-home { position: absolute; left: 160px; top: 0; right: 0; bottom: 0; padding: 96px 0; box-sizing: border-box;
  display: flex; flex-direction: column; gap: 160px; z-index: 2; }
.ev-home__top { display: flex; align-items: flex-end; justify-content: space-between; padding-right: 96px; }
.ev-home__hero { width: 1000px; display: flex; flex-direction: column; gap: 44px; align-items: flex-start; }
.ev-home__copy { display: flex; flex-direction: column; gap: 32px; }
.ev-home__sub { font-size: 36px; font-weight: 500; line-height: 38px; white-space: nowrap; }
.ev-prog { display: flex; align-items: center; gap: 32px; font-size: 24px; font-weight: 500; line-height: 28px; }
.ev-segs { display: flex; gap: 11px; }
.ev-segs i { position: relative; width: 65px; height: 12px; border-radius: 40px; background: var(--tv-transparent-white-25); overflow: hidden; }
.ev-segs i b { position: absolute; inset: 0; border-radius: 40px; background: var(--ev-accent, var(--tv-tags-mission)); }
.ev-prog__done { display: inline-flex; align-items: center; gap: 12px; }
.ev-prog__done svg { width: 24px; height: 24px; color: var(--ev-accent, var(--tv-tags-mission)); }
.ev-dots { width: 162px; display: flex; justify-content: flex-end; }
.ev-dots img { width: 96px; height: 24px; }
.ev-sec { display: flex; flex-direction: column; gap: 32px; width: 1756px; }
.ev-sec h2 { margin: 0; font-size: 32px; font-weight: 400; line-height: 36px; }
.ev-cards { display: flex; gap: 24px; }
.ev-card { width: 400px; flex: none; display: flex; flex-direction: column; gap: 16px; }
.ev-card__img { position: relative; height: 225px; box-sizing: border-box; border-radius: 12px; overflow: hidden;
  border: 1px solid var(--ev-accent, var(--tv-tags-mission)); background: var(--tv-base-neutral); }
.ev-card__img > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ev-card.is-f .ev-card__img { border: 6px solid var(--ev-focus, var(--tv-focus-ring-color)); }
.ev-pill { position: absolute; height: 24px; box-sizing: border-box; padding: 4px 8px; border-radius: 4px; display: inline-flex;
  align-items: center; gap: 6px; font-size: 14px; line-height: 16px; letter-spacing: .3px; text-transform: uppercase; white-space: nowrap; }
.ev-pill img { width: 16px; height: 16px; }
.ev-pill--ev { left: 16px; top: 13px; background: var(--ev-accent, var(--tv-tags-mission)); color: var(--ev-on-accent, var(--tv-base-black)); }
.ev-pill--new { right: 13px; bottom: 13px; background: var(--tv-tags-primary); }
.ev-pill--played { right: 13px; bottom: 13px; background: var(--ev-ground, var(--tv-base-dark)); }
.ev-card > b { font-size: 24px; font-weight: 500; line-height: 28px; }
.ev-card > span { margin-top: -12px; font-size: 20px; line-height: 24px; color: var(--tv-text-primary); white-space: nowrap;
  overflow: hidden; text-overflow: ellipsis; }

/* ---- Event page (no rail: the page starts at 96) */
.ev-page { position: absolute; inset: 0; padding: 96px 0 96px 96px; box-sizing: border-box; display: flex;
  flex-direction: column; gap: 44px; z-index: 2; }
.ev-page__top { display: flex; justify-content: space-between; padding-right: 96px; }
.ev-page__copy { display: flex; flex-direction: column; gap: 44px; }
.ev-page__desc { margin: -44px 0 0; padding-top: 44px; width: 1000px; font-size: 24px; line-height: 39px; color: var(--tv-text-primary); }
.ev-badge { display: flex; flex-direction: column; align-items: center; }
.ev-badge__art { position: relative; width: 200px; height: 200px; }
.ev-badge__glow { position: absolute; left: -69px; top: -69px; width: 337.78px; height: 337.78px; }
.ev-badge__img { position: absolute; inset: 0; overflow: hidden; }
.ev-badge__img img { position: absolute; }
.ev-badge__img .is-silver { inset: 0; width: 100%; height: 100%; object-fit: fill; }
.ev-badge__img .is-gold, .ev-pop .is-gold { left: -231.35%; top: -100%; width: 338.09%; height: 208.64%; }
.ev-badge b { font-size: 24px; font-weight: 500; line-height: 28px; }
.ev-badge__gold { position: absolute; inset: 0; }

.ev-trk { width: 1728px; height: 190px; display: flex; align-items: center; gap: 40px; }
.ev-trk__count { width: 170px; flex: none; display: flex; flex-direction: column; gap: 8px; }
.ev-trk__num { position: relative; height: 70.4px; font-weight: 600; }
.ev-trk__n { position: absolute; left: 0; top: -.5px; height: 70.4px; overflow: hidden; font-size: 88px; line-height: 70.4px;
  letter-spacing: -3px; color: var(--ev-accent, var(--tv-tags-mission)); }
.ev-trk__n i { display: block; font-style: normal; height: 70.4px; }
.ev-trk__of { position: absolute; left: 61.68px; top: 32px; font-size: 44px; line-height: 35.2px; }
.ev-trk__count em { font-style: normal; font-size: 18px; font-weight: 500; line-height: 20px; text-transform: uppercase;
  color: var(--tv-text-primary); white-space: nowrap; }
.ev-trk__path { position: relative; flex: 1; height: 190px; }
.ev-trk__dash, .ev-trk__fill { position: absolute; top: 60px; height: 6px; border-radius: 6px; }
.ev-trk__dash { background: repeating-linear-gradient(90deg, rgb(255 255 255 / .5) 0 12px, transparent 12px 20px); height: 6px; }
.ev-trk__fill { left: 0; background: var(--ev-accent, var(--tv-tags-mission)); transform-origin: left center; }
.ev-trk__stops { position: absolute; left: 0; top: 0; display: grid; grid-template-columns: repeat(6, 235.6px); }
.ev-stop { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.ev-stop__pic { position: relative; width: 120px; height: 120px; border-radius: 60px; background: var(--tv-base-neutral);
  box-shadow: 0 0 0 4px var(--ev-ground, var(--tv-base-dark)), 0 0 0 8px rgb(255 255 255 / .5); }
.ev-stop__pic > img { width: 120px; height: 120px; border-radius: 60px; object-fit: cover; display: block; }
.ev-stop__chk { position: absolute; left: 86px; top: 82px; width: 40px; height: 40px; border-radius: 20px; background: var(--ev-accent, var(--tv-tags-mission));
  box-shadow: 0 0 0 4px var(--ev-ground, var(--tv-base-dark)); display: grid; place-items: center; }
.ev-stop__chk img { width: 32px; height: 32px; }
.ev-stop.is-done .ev-stop__pic { box-shadow: 0 0 0 4px var(--ev-ground, var(--tv-base-dark)), 0 0 0 8px var(--ev-accent-2, var(--tv-tags-mission)); }
.ev-stop b { padding-top: 6px; font-size: 22px; font-weight: 500; }
.ev-stop em { font-style: normal; font-size: 16px; letter-spacing: .3px; text-transform: uppercase; }
.ev-stop.is-done em { color: var(--ev-accent, var(--tv-tags-mission)); }
.ev-page .ev-sec { gap: 44px; width: auto; }
.ev-page .ev-card { cursor: pointer; }

/* ---- playback stand-in */
.ev-play { position: absolute; inset: 0; background: #000; display: grid; place-items: center; z-index: 5;
  font-size: 32px; color: var(--tv-text-primary); }
.ev-play i { display: block; width: 400px; height: 6px; margin-top: 24px; border-radius: 6px; background: rgb(255 255 255 / .2); overflow: hidden; }
.ev-play i::after { content: ''; display: block; height: 100%; background: var(--ev-focus, var(--tv-focus-ring-color)); animation: ev-grow 900ms linear both; }

/* ---- pop-ups */
.ev-scrim { position: absolute; inset: 0; z-index: 6; display: grid; place-items: center; }
.ev-scrim--dim { background: rgb(0 0 0 / .7); }
.ev-showbg { position: absolute; inset: 0; width: 1920px; height: 1080px; object-fit: cover; }
.ev-showdim { position: absolute; inset: 0; background: rgb(0 0 0 / .5); }
.ev-pop { position: relative; box-sizing: border-box; padding: 40px; border-radius: 32px; background: var(--tv-base-neutral);
  border: 1px solid var(--tv-border-white-20); overflow: hidden; }
.ev-pop--reward { width: 1215px; }
.ev-pop__col { position: relative; width: 1133px; display: flex; flex-direction: column; align-items: center; gap: 32px; }
/* Confetti, ballistic (as Win/Lose Confetti Burst): three layers so each axis has its own curve --
   outer = sideways drift (ease-out), middle = rise ease-out-quad then fall ease-in-quad, inner = tumble. */
.ev-cf { position: absolute; inset: 0; pointer-events: none; z-index: 2; }
.ev-cf__p { position: absolute; animation: ev-cf-dx calc(var(--tu) + var(--td)) cubic-bezier(.2,.6,.4,1) var(--d) both; }
.ev-cf__y { display: block; animation: ev-cf-up var(--tu) cubic-bezier(.33,.67,.67,1) var(--d) both,
  ev-cf-down var(--td) cubic-bezier(.33,0,.67,.33) calc(var(--d) + var(--tu)) forwards; }
.ev-cf__s { display: block; border-radius: 2px; animation: ev-fade 120ms linear var(--d) both, ev-cf-spin var(--spin) linear var(--d) infinite; }
@keyframes ev-cf-dx { to { transform: translateX(var(--dx)); } }
@keyframes ev-cf-up { to { transform: translateY(var(--peak)); } }
@keyframes ev-cf-down { from { transform: translateY(var(--peak)); } to { transform: translateY(var(--drop)); } }
@keyframes ev-cf-spin { from { transform: rotate(var(--r0)) rotateX(0deg); } to { transform: rotate(calc(var(--r0) + 360deg * var(--dir))) rotateX(360deg); } }
.ev-pop h2 { margin: 0; font-size: 64px; font-weight: 500; line-height: 88px; letter-spacing: -2.56px; text-box: trim-both cap alphabetic; }
.ev-pop__sub { width: 1000px; text-align: center; font-size: 24px; line-height: 39px; color: var(--tv-text-primary);
  text-box: trim-both cap alphabetic; }
.ev-pop__badge { height: 381px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
.ev-pop__art { position: relative; width: 264px; height: 264px; }
.ev-pop__art .ev-pop__glow { position: absolute; left: calc(50% - .5px); top: 50%; width: 463px; height: 463px; transform: translate(-50%, -50%); }
.ev-pop__art .ev-pop__cut { position: absolute; left: calc(50% - .5px); top: calc(50% - 1px); width: 265px; height: 265px;
  transform: translate(-50%, -50%); overflow: hidden; }
.ev-pop__art .ev-pop__cut img { position: absolute; }
.ev-pop__name { display: flex; align-items: center; gap: 8px; font-size: 36px; font-weight: 500; line-height: 38px; }
.ev-pop__name img { width: 44px; height: 44px; }
.ev-pop__btns { display: flex; gap: 32px; }
/* Spotlight reward (12458:37336): title on the left, Gold Wings, Trophy Cabinet / Awesome! */
.ev-pop--spot h2 { align-self: flex-start; }
.ev-pop__cut .ev-wings { left: -60.44%; top: -16.75%; width: 223.98%; height: 155.9%; filter: drop-shadow(0 0 20px rgb(0 0 0 / .6)); }
/* Hand-over: one pop-up throughout; handOver() animates the pieces that change (WAAPI). */
.ev-pop--alert { width: 1024px; }
.ev-pop--alert .ev-pop__col { width: auto; align-items: flex-end; gap: 64px; }
.ev-pop__text { width: 100%; display: flex; flex-direction: column; gap: 15px; }
.ev-pop__head { display: flex; align-items: center; gap: 4px; }
.ev-pop__head h2 { flex: 1; }
.ev-pop__head svg { width: 80px; height: 80px; flex: none; }
.ev-pop__text p { margin: 0; font-size: 32px; line-height: 36px; color: var(--tv-text-primary); }

/* ---- motion: an episode just played (once per return), glide = cubic-bezier(.3,.9,.3,1) */
@keyframes ev-ring { from { box-shadow: 0 0 0 4px var(--ev-ground, var(--tv-base-dark)), 0 0 0 8px rgb(255 255 255 / .5); } }
@keyframes ev-pop { 0% { transform: scale(0); } 60% { transform: scale(1.25); } 100% { transform: scale(1); } }
@keyframes ev-grow { from { transform: scaleX(0); } }
@keyframes ev-fade { from { opacity: 0; } }
@keyframes ev-roll { to { transform: translateY(-70.4px); } }
@keyframes ev-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.15); } }
@keyframes ev-flare { 0%, 100% { opacity: 1; } 50% { opacity: 1; filter: brightness(1.6); } }
@keyframes ev-in { from { opacity: 0; transform: scale(.94); } }
@keyframes ev-badge-in { 0% { opacity: 0; transform: translate(-50%, -50%) scale(.6); } 70% { opacity: 1; transform: translate(-50%, -50%) scale(1.08); } 100% { transform: translate(-50%, -50%) scale(1); } }
@keyframes ev-glow-in { from { opacity: 0; transform: translate(-50%, -50%) scale(.7); } }

.ev-anim .is-just .ev-stop__pic { animation: ev-ring 300ms ease-out both; }
.ev-anim .is-just .ev-stop__pic > img { animation: ev-fade 300ms ease-out both; }
.ev-anim .is-just .ev-stop__chk { animation: ev-pop 400ms cubic-bezier(.3,.9,.3,1) 150ms both; }
.ev-anim .is-just em { animation: ev-fade 300ms ease-out 150ms both; }
.ev-anim .ev-trk__fill.is-grow { animation: ev-grow 500ms cubic-bezier(.3,.9,.3,1) 300ms both; }
.ev-anim .ev-trk__n i { animation: ev-roll 400ms cubic-bezier(.3,.9,.3,1) 300ms both; }
@keyframes ev-bounce { 0% { transform: scale(1); } 35% { transform: scale(1.15); } 65% { transform: scale(.95); } 100% { transform: scale(1); } }
.ev-tag.is-bounce { animation: ev-bounce 500ms cubic-bezier(.3,.9,.3,1) both; }
.ev-anim .ev-tag.is-new { animation: ev-bounce 500ms cubic-bezier(.3,.9,.3,1) 800ms both; }
.ev-anim .ev-badge__gold { animation: ev-fade 300ms ease-out 800ms both; }
.ev-anim .ev-badge__art.is-won { animation: ev-pulse 600ms ease-in-out 800ms both; }
.ev-anim .ev-badge__art.is-won .ev-badge__glow { animation: ev-flare 600ms ease-in-out 800ms both; }
.ev-anim .ev-segs b.is-grow { transform-origin: left center; animation: ev-grow 400ms cubic-bezier(.3,.9,.3,1) both; }
.ev-scrim.is-in { animation: ev-fade 200ms ease-out both; }
.ev-scrim.is-in .ev-pop--alert { animation: ev-in 250ms cubic-bezier(.3,.9,.3,1) both; }
.ev-scrim.is-in .ev-pop--reward { animation: ev-in 350ms cubic-bezier(.3,.9,.3,1) both; }
.ev-scrim.is-in .ev-pop__cut { animation: ev-badge-in 500ms cubic-bezier(.3,.9,.3,1) 200ms both; }
.ev-scrim.is-in .ev-pop__glow { animation: ev-glow-in 600ms ease-out 200ms both; }
@media (prefers-reduced-motion: reduce) { .ev-stage *, .ev-stage { animation-duration: 1ms !important; animation-delay: 0s !important; } }
`);const Bc=["r1.jpg","r2.jpg","r3.jpg","r4.jpg","r5.jpg"],Pc=[["h1.jpg","The 1% Club","S4 E1 • Human Weed Whacker"],["h2.jpg","Family Feud","S2 E4 • Human Weed Whacker"],["h3.jpg","The 1% Club","S4 E5 • The Final 1%"],["h4.jpg","Match Game","S5 E2 • 45m"],["h5.jpg","Guess The Word","S2 E4 • Human Weed Whacker • 45m"]],Bt=[["c1.jpg","The 1% Club","S4 E1 • Human Weed Whacker • 45m"],["c2","Family Feud","S2 E4 • Human Weed Whacker • 45m"],["c3.jpg","The 1% Club","S4 E3 • Let's Goooooo • 45m"],["c4.jpg","The 1% Club","S4 E4 • Farmer Wants a Wife • 45m"],["c5.jpg","The 1% Club","S4 E5 • The Final 1% • 45m"]],Nt=(e,t,a=!1,o="")=>`<span class="ev-tag${a?" ev-tag--ev":""}${o?` ${o}`:""}"><img src="${J}${t}" alt="">${e}</span>`,Ui=()=>`${Nt("Oct 27 – Nov 9","i-calendar.svg")}${Nt("5 days left","i-clock.svg")}`,si=[0,1,2,3,4],Za=[0,1,2,3,4],ji=e=>e?`<span class="ev-pill ev-pill--played"><img src="${J}i-played.svg" alt="">Played</span>`:'<span class="ev-pill ev-pill--new">New</span>',Yi=([e,t,a],o)=>`
  <div class="ev-card${o.focus?" is-f":""}" data-ep="${o.ep??-1}">
    <div class="ev-card__img">${e==="c2"?`<img src="${J}c2a.jpg" alt=""><img src="${J}c2b.jpg" alt="">`:`<img src="${J}${e}" alt="">`}
      <span class="ev-pill ev-pill--ev"><img src="${J}i-events-16.svg" alt="">Events</span>
      ${ji(!!o.played)}</div>
    <b>${t}</b><span>${a}</span></div>`,Se=e=>e.filter(Boolean).length,pt=e=>Array.from({length:te},(t,a)=>a<e);function ii(e,t=e){const a=Se(e);let o=0;const r=e.map((i,d)=>`<i>${i?`<b class="${t[d]?"":"is-grow"}" style="animation-delay:${t[d]?0:o++*80}ms"></b>`:""}</i>`).join(""),s=a===0?"<span>5 episodes</span><span>None played yet</span>":a===te?`<span class="ev-prog__done">${z("Check Filled",24)}All 5 played</span>`:`<span>${a} of 5 played</span>`;return`<img class="ev-hero" src="${J}hero.jpg" alt=""><div class="ev-ramp"></div>
    ${Ee(0,!1)}
    <div class="ev-home${e.some((i,d)=>i&&!t[d])?" ev-anim":""}">
      <img class="ev-band" src="${J}band.svg" alt="" style="left:1px">
      <div class="ev-home__top" style="position:relative">
        <div class="ev-home__hero">
          <div class="ev-tags">${a===te?Nt("Mission complete","i-complete.svg",!0):Nt("Events","i-events.svg",!0)}${Ui()}</div>
          <div class="ev-home__copy">
            <h1 class="ev-h1">Happy Halloween Week</h1>
            <div class="ev-home__sub">Play 5 episodes of Season 4 · Earn the Brainiac Badge</div>
            <div class="ev-prog"><span class="ev-segs">${r}</span>${s}</div>
          </div>
          <span class="ev-btn is-f"><img src="${J}i-btn-events.svg" alt="">View Event</span>
        </div>
        <div class="ev-dots"><img src="${J}dots.svg" alt=""></div>
      </div>
      <section class="ev-sec" style="position:relative"><h2>Event Episodes</h2>
        <div class="ev-cards">${Pc.map((i,d)=>Yi(i,{played:!!e[si[d]],ep:si[d]})).join("")}</div></section>
    </div>`}const Lo=e=>117.8+e*235.6;function Ki(e,t=-1){const a=[{from:0,to:Lo(0),on:e[0],grow:t===0}];for(let o=0;o<te-1;o++)a.push({from:Lo(o),to:Lo(o+1),on:e[o]&&e[o+1],grow:t===o||t===o+1});return a.map(o=>o.on?`<span class="ev-trk__fill${o.grow?" is-grow":""}" style="left:${o.from}px;width:${o.to-o.from}px"></span>`:`<span class="ev-trk__dash" style="left:${o.from}px;width:${o.to-o.from}px"></span>`).join("")}function za(e,t,a){const o=Se(e),r=a>=0,s=o===te,i=Bc.map((l,c)=>{const p=e[c];return`<span class="ev-stop${p?" is-done":""}${c===a?" is-just":""}">
      <span class="ev-stop__pic"><img src="${J}${l}" alt="">${p?`<span class="ev-stop__chk"><img src="${J}check.svg" alt=""></span>`:""}</span>
      <b>E${c+1}</b><em>${p?"Played":"Not played"}</em></span>`}).join(""),d=r?`<span class="ev-trk__n"><i>${o-1}</i><i>${o}</i></span>`:`<span class="ev-trk__n"><i>${o}</i></span>`,n=s&&r;return`<img class="ev-hero" src="${J}hero.jpg" alt=""><div class="ev-ramp"></div>
    <div class="ev-page${r?" ev-anim":""}">
      <div class="ev-page__top">
        <div class="ev-page__copy">
          <div class="ev-tags">${s?Nt("Event complete","i-complete.svg",!0,n?"is-new":""):Nt("Events","i-events.svg",!0)}${Ui()}</div>
          <h1 class="ev-h1">Happy Halloween Week</h1>
          <p class="ev-page__desc">Play all 5 episodes of Season 4 before Nov 9 and the Brainiac badge is yours.</p>
        </div>
        <div class="ev-badge">
          <span class="ev-badge__art${s?" is-won":""}">
            ${s&&!n?"":`<img class="ev-badge__glow" src="${J}badge-glow.png" alt=""><span class="ev-badge__img"><img class="is-silver" src="${J}badge-silver.png" alt=""></span>`}
            ${s?`<span class="ev-badge__gold"><img class="ev-badge__glow" src="${J}badge-glow-gold.png" alt=""><span class="ev-badge__img"><img class="is-gold" src="${J}badges.png" alt=""></span></span>`:""}
          </span>
          <b>Brainiac Badge</b>
        </div>
      </div>
      <div class="ev-trk">
        <div class="ev-trk__count"><div class="ev-trk__num">${d}<span class="ev-trk__of">/5</span></div><em>episodes played</em></div>
        <div class="ev-trk__path">${Ki(e,a)}<div class="ev-trk__stops">${i}</div></div>
      </div>
      <section class="ev-sec"><h2>Event Episodes</h2>
        <div class="ev-cards">${Bt.map((l,c)=>Yi(l,{focus:c===t,played:!!e[Za[c]],ep:Za[c]})).join("")}</div></section>
    </div>`}const Xi="Event complete!",Qi=()=>'<div class="ev-pop__sub">The 1% Club Week · 5 of 5 episodes played · Badge unlocked!</div>',Ji=()=>`<span class="ev-pop__art"><img class="ev-pop__glow" src="${J}pop-glow.png" alt=""><span class="ev-pop__cut"><img class="is-gold" src="${J}badges.png" alt=""></span></span>
        <span class="ev-pop__name"><img src="${bt}star.png" alt="">Brainiac<img src="${bt}star.png" alt=""></span>`,Zi=(e,t)=>`<div class="ev-pop__btns"><span class="ev-btn${e===0?" is-f":""}">Trophy Cabinet</span><span class="ev-btn${e===1?" is-f":""}"><span>${t}</span></span></div>`,Dc=e=>`<h2>${Xi}</h2>
      ${Qi()}
      <div class="ev-pop__badge">${Ji()}</div>
      ${Zi(e,"Close")}`,Oc=e=>`<h2>Reward Unlocked!</h2>
      <div class="ev-pop__badge">
        <span class="ev-pop__art"><img class="ev-pop__glow" src="${bt}glow.png" alt=""><span class="ev-pop__cut"><img class="ev-wings" src="${bt}wings.png" alt=""></span></span>
        <span class="ev-pop__name"><img src="${bt}star.png" alt="">Gold Wings<img src="${bt}star.png" alt=""></span>
      </div>
      ${Zi(e,"Awesome!")}`,Vc=(e,t=!1)=>`<div class="ev-scrim is-in">
    <img class="ev-showbg" src="${bt}bg.png" alt=""><div class="ev-showdim"></div>
    <div class="ev-pop ev-pop--reward${t?" ev-pop--spot":""}"><div class="ev-pop__col">
      ${t?Oc(e):Dc(e)}
    </div></div></div>`,ri=["#F74F9E","#FF5257","#FC76FF","#FFC700","#018EFD","#018D10"],ni=.0014,Hc=70,Nc=350,Wc=600,Gc=3200;function qc(e,t,a){return`<div class="ev-cf">${Array.from({length:Hc},(o,r)=>{const s=Math.min(t-30,160+Math.random()*260),i=a-t+Wc,d=Math.sqrt(2*s/ni),n=Math.sqrt(2*(s+i)/ni),l=(Math.random()-.5)*1100,c=12+Math.random()*8,p=r%3===0?c*2.2:r%2?c*1.5:c;return`<span class="ev-cf__p" style="left:${(e+(Math.random()-.5)*120).toFixed(0)}px;top:${(t+(Math.random()-.5)*60).toFixed(0)}px;
      --dx:${l.toFixed(0)}px;--peak:${-s.toFixed(0)}px;--drop:${i.toFixed(0)}px;--tu:${d.toFixed(0)}ms;--td:${n.toFixed(0)}ms;
      --d:${(Nc+Math.random()*250).toFixed(0)}ms;--spin:${(500+Math.random()*700).toFixed(0)}ms;--dir:${Math.random()<.5?1:-1};--r0:${Math.round(Math.random()*360)}deg">
      <span class="ev-cf__y"><span class="ev-cf__s" style="width:${c.toFixed(0)}px;height:${p.toFixed(0)}px;background:${ri[r%ri.length]}"></span></span></span>`}).join("")}</div>`}const Uc=e=>`<div class="ev-scrim ev-scrim--dim is-in">
    <div class="ev-pop ev-pop--alert"><div class="ev-pop__col">
      <div class="ev-pop__text">
        <div class="ev-pop__head"><h2>This mission has ended!</h2>${z("Clock",80)}</div>
        <p>The 1% Club Week ended on Nov 9 and can no longer be played.</p>
      </div>
      <div class="ev-pop__btns"><span class="ev-btn${e===0?" is-f":""}">${z("Home",32)}Go to Home</span><span class="ev-btn${e===1?" is-f":""}">Cancel</span></div>
    </div></div></div>`,aa=[{id:"home-0",frame:"Missions - None played - 1",node:"15357:43900"},{id:"home-4",frame:"Missions - 4 of 5 played - 1",node:"15157:24543"},{id:"home-5",frame:"Missions - Complete - 1",node:"15357:44613"},{id:"page-0",frame:"Missions - Details - 0/5 - 1",node:"15382:46232"},{id:"page-4",frame:"Missions - Details - 4/5 - 1",node:"15357:45306"},{id:"page-5",frame:"Missions - Details - 5/5 - 1",node:"15357:45519"},{id:"page-mix",frame:"Missions - Details - 4/5 - 1 (out of order: not in the file)",node:"15357:45306"},{id:"spot",frame:"Episode Summary - Reward unloked celebration screen - 1",node:"12458:37336"},{id:"reward",frame:"Missions - Reward Unlocked! - 1",node:"15157:27827"},{id:"expired",frame:"Missions - Expired - 1",node:"15756:20332"}],jc={nodes:[{id:"home-0",label:"Home · none played",sub:"hero rail",col:0,row:0},{id:"home-4",label:"Home · 1–4 of 5",sub:"hero rail",col:0,row:1},{id:"home-5",label:"Home · complete",sub:"All 5 played",col:0,row:2},{id:"page-0",label:"Event · 0/5",sub:"tracker",col:1,row:0},{id:"page-4",label:"Event · 1–4/5",sub:"tracker",col:1,row:1},{id:"page-5",label:"Event · 5/5",sub:"gold badge",col:1,row:2},{id:"spot",label:"Reward Unlocked",sub:"Gold Wings · spotlights",col:2,row:1},{id:"reward",label:"Event complete!",sub:"Brainiac · same pop-up",col:2,row:2,state:!0},{id:"expired",label:"Mission ended",sub:"pop-up",col:1,row:3,state:!0},{id:"page-mix",label:"Out of order",sub:"E1, E3 played",col:2,row:0,state:!0}],edges:[{from:"home-0",to:"page-0",label:"View Event"},{from:"home-4",to:"page-4",label:"View Event"},{from:"home-5",to:"page-5",label:"View Event"},{from:"page-0",to:"page-4",label:"play",dashed:!0},{from:"page-0",to:"page-mix",label:"play E3",dashed:!0},{from:"page-4",to:"spot",label:"last one"},{from:"spot",to:"reward",label:"Awesome!"},{from:"reward",to:"page-5",label:"Close"},{from:"home-5",to:"expired",label:"ended",dashed:!0}]},Yc=["Eight frames, read on 2026-11-05, and the spotlight reward pop-up, read on 2026-11-09; strings, colours and positions are the file's, the stills, badge art, band and confetti exported from it.","<strong>Play animation</strong> moves the tracker on by one episode per press, animated on the page as it stands: the line grows to the next stop (Play animation plays the first unplayed episode), the stop turns played, the counter rolls on; the fifth turns the badge gold. The press after 5/5 goes back to 0, so it loops. On Home it fills the next segment; on Reward Unlocked and the ended pop-up it replays the pop-up's entrance.","<strong>Playing.</strong> OK on a card of the Event Episodes rail plays <em>that</em> episode (card N = EN) through a one-second stand-in for playback, then comes back to the Event page, which animates the change; an episode already played plays again and changes nothing. So episodes can be played in any order. A click on a card does the same. <kbd>Esc</kbd> on the Event page goes back to Home, where the new segment fills in.","<strong>Out of order</strong> (not in the file; asked for on 2026-11-19, Roku drew uneven lines there). The tracker's line is pieces: a lead-in from the left edge to E1, then one piece between each two stops. A piece is <em>solid coral</em> when the episodes at <em>both</em> its ends are played (the lead-in: when E1 is), <em>dashed</em> otherwise. Played in order this is exactly the file's line; with E1 and E3 played it is solid lead-in → E1, dashed E1 → E2 → E3 → E4 → E5, because no two neighbours are both played; play E2 and E1 → E2 → E3 turns solid. The counter counts played episodes, whichever they are (2/5); the stops and the rail cards mark exactly those; Home fills segment N for EN. Animation: the pieces the new episode makes solid grow from their left end, 500 ms from 300 ms, together. The badge goes gold when all five are played, in whatever order. The <em>Out of order</em> button sets E1 + E3.","<strong>Tracker, an episode just played</strong> (cubic-bezier(.3,.9,.3,1) unless noted): 0 ms the stop's ring turns white 50% → coral #FF6A4D and the still fades in, 300 ms ease-out · 150 ms the check badge pops scale 0 → 1.25 → 1, 400 ms · 150 ms NOT PLAYED → PLAYED fades in, 300 ms · 300 ms the solid line grows from the previous stop to this one, scaleX 0 → 1 from the left, 500 ms · 300 ms the counter rolls N−1 → N upward, 400 ms.","<strong>The last one:</strong> 800 ms the EVENTS tag turns into EVENT COMPLETE in place and bounces scale 1 → 1.15 → .95 → 1, 500 ms, and the gold badge with its glow fades in over the silver, 300 ms, while the badge pulses scale 1 → 1.15 → 1 with the glow brightened ×1.6, 600 ms ease-in-out. At 1600 ms Reward Unlocked opens.",'<strong>Home hero:</strong> segments filled since Home was last shown grow from the left, 400 ms, 80 ms apart; the "N of 5 played" line just changes, with no animation.',"<strong>Reward Unlocked:</strong> the pop-up fades in 200 ms and scales .94 → 1, 350 ms · 200 ms the badge pops .6 → 1.08 → 1 (500 ms) and its glow opens .7 → 1 (600 ms ease-out) · from 350 ms 70 pieces of confetti (the file's six colours) are thrown up from behind the badge, 160–420 px (never past the pop-up's top), and fall back under gravity ≈1400 px/s² past the pop-up's foot: rise ease-out-quad, fall ease-in-quad, t = √(2h/g), with a sideways drift up to ±550 px and a tumble. <strong>Mission ended:</strong> fades in 200 ms, the panel scales .94 → 1, 250 ms.",'<strong>Expired.</strong> With "Event expired" on, View Event, and coming back from an episode, open "This mission has ended!" instead. Go to Home goes Home; Cancel closes it. The file does not say whether the hero still shows the event afterwards; the demo leaves it.',"<strong>Rail and tracker agree:</strong> the Event Episodes rail is read as the event's episodes in order, card N = EN, and a card shows PLAYED once that episode is played on the tracker, NEW until then. The file shows NEW on episodes the tracker counts as played, and draws other shows (Family Feud, Match Game, Guess The Word) and S4 E5 third among them -- the cards' pictures and titles are kept as drawn.",'<strong>In the file:</strong> the tag reads <em>MISSION COMPLETE</em> on Home but <em>EVENT COMPLETE</em> on the Event page; the pop-up says "The 1% Club Week" and "This mission has ended!" for an event called Happy Halloween Week; the Event Episodes rail includes a Family Feud episode. Kept as drawn.',"<strong>Two rewards at once.</strong> The last episode earns a spotlight reward (Gold Wings, the Episode Summary celebration, 12458:37336) and completes the event (Brainiac). They come one after the other in <em>one</em> pop-up, smaller first: Gold Wings with Trophy Cabinet / Awesome!, then Awesome! hands over to the event reward with Trophy Cabinet / Close. The pop-up never closes in between, so the show behind does not flash through.","<strong>One window.</strong> The two rewards are one pop-up whose content changes: the panel, the show behind and the buttons stay put. (The event reward was updated in the file on 2026-11-10: the EVENT COMPLETE tag above the title is gone, the title itself now says <em>Event complete!</em>.)","<strong>Hand-over</strong> (glide = cubic-bezier(.3,.9,.3,1)): 0 ms the title, the Gold Wings name and the Awesome! label fade out and the badge fades and shrinks to .85, 200 ms ease-in · 200 ms the title, now <em>Event complete!</em>, glides from the left edge to the centre while fading in, 450 ms glide; the subtitle slides down 12 px into place, 350 ms from 300 ms; the panel grows by the subtitle's height, 400 ms glide · 400 ms the Brainiac badge pops .6 → 1.08 → 1 and its glow opens, as on its own · 500 ms the name fades in, 300 ms; Close fades in at once, 200 ms · 550 ms a second confetti burst; the first keeps falling through. Focus stays on the right button. <strong>Play animation</strong> on the pop-up plays the pair in order: Gold Wings opens, holds 2.2 s, then hands over. The pop-up buttons also take a mouse click.","Trophy Cabinet on either pop-up opens the Trophy Cabinet demo."];function Kc(e){const t=document.createElement("section");t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">Event</h1>
      <p class="card__desc">A limited-time event in the hero rail, its page with the episode tracker, Reward Unlocked
        and the ended pop-up. <kbd>Enter</kbd> on View Event opens the event, on an episode plays it; <kbd>←</kbd> <kbd>→</kbd>
        move along the rail and between buttons; <kbd>Esc</kbd> goes back.</p>
      <div class="ev-tools" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <button type="button" class="btn" data-p="0">0 played</button>
        <button type="button" class="btn" data-p="4">4 played</button>
        <button type="button" class="btn" data-p="5">5 played</button>
        <button type="button" class="btn" data-p="mix">Out of order: E1 + E3</button>
        <button type="button" class="btn" data-act="expired">Event expired: off</button>
        <button type="button" class="btn" data-act="replay">Play animation</button>
      </div>
    </div></header>
    <div class="flow">
      <div class="flow__frame" data-role="frame"><div class="flow__stage ev-stage" data-role="stage"></div></div>
      <p class="flow__hint" data-role="where"></p>
      <div class="flow__map"><h2 class="demo__flow-title">Screens</h2><div data-role="map"></div></div>
      <ul class="flow__notes">${Yc.map(v=>`<li>${v}</li>`).join("")}</ul>
    </div>`;const a=t.querySelector("[data-role=frame]"),o=t.querySelector("[data-role=stage]"),r=t.querySelector("[data-role=where]"),s=t.querySelector("[data-act=expired]");let i="home",d="home",n=pt(4),l=[...n];const c=[!0,!1,!0,!1,!1],p=()=>n.every((v,g)=>v===g<Se(n));let m=!1,y=0,h=-1,$=[];const b=()=>{$.forEach(v=>window.clearTimeout(v)),$=[]},f=(v,g)=>$.push(window.setTimeout(g,v)),u=()=>{if(i==="reward"||i==="spot"||i==="expired")return i;const v=Se(n);return i==="page"&&!p()?"page-mix":`${i}-${v===0?0:v===te?5:4}`},_=ye(jc,{current:u(),onPick:v=>k(v)});t.querySelector("[data-role=map]").appendChild(_);function I(){let v;const g=Se(n);i==="home"?(v=ii(n,l),l=[...n]):i==="page"?v=za(n,y,h):i==="reward"||i==="spot"?v=za(n,-1,-1)+Vc(y,i==="spot"):v=(d==="home"?ii(n):za(n,-1,-1))+Uc(y),o.innerHTML=v,(i==="reward"||i==="spot")&&N();const x=u();_.setCurrent(x);const R=aa.find(w=>w.id===x),U=n.map((w,L)=>w?`E${L+1}`:"").filter(Boolean).join(", ");pe(r,R.frame,R.node,g>0&&g<te&&(i==="page"||i==="home")?`${g} of 5 played${p()?"":` (${U})`}`:""),t.querySelectorAll("[data-p]").forEach(w=>w.classList.toggle("btn--on",w.dataset.p==="mix"?n.join()===c.join():p()&&Number(w.dataset.p)===g)),s.textContent=`Event expired: ${m?"on":"off"}`}function N(v,g=10){const x=o.querySelector(".ev-pop--reward"),R=o.querySelector(".ev-pop__art");if(!x||!R)return;if(!x.isConnected||!x.offsetWidth){g&&requestAnimationFrame(()=>N(v,g-1));return}let U=R.offsetWidth/2,w=R.offsetHeight/2;for(let M=R;M&&M!==x;M=M.offsetParent)U+=M.offsetLeft,w+=M.offsetTop;x.insertAdjacentHTML("beforeend",qc(U,w,v??x.offsetHeight));const L=x.lastElementChild;window.setTimeout(()=>L.remove(),Gc)}function T(v,g=0){b(),i=v,y=g,I(),h=-1}function D(v){v<0||v>=te||(b(),o.insertAdjacentHTML("beforeend",`<div class="ev-play"><div>Playing S4 E${v+1}…<i></i></div></div>`),f(1e3,()=>{if(m){d="page",T("expired");return}const g=!n[v];n[v]=!0,h=g?v:-1,i="page";const x=n.findIndex(R=>!R);y=x<0?Bt.length-1:x,I(),h=-1,g&&Se(n)===te&&f(1600,()=>T("spot",1))}))}function q(){b();const v=o.querySelector(".ev-pop--reward"),g=v==null?void 0:v.querySelector("h2"),x=v==null?void 0:v.querySelector(".ev-pop__badge"),R=v==null?void 0:v.querySelector(".ev-btn:last-child > span");if(!v||!g||!x||!R){T("reward",1);return}i="reward",y=1,_.setCurrent("reward");const U=aa.find(Y=>Y.id==="reward");pe(r,U.frame,U.node,"");const w="cubic-bezier(.3,.9,.3,1)",L={duration:oi,easing:"cubic-bezier(.4,0,1,1)",fill:"forwards"},M=[{opacity:1},{opacity:0}];g.animate(M,L),R.animate(M,L),x.querySelector(".ev-pop__name").animate(M,L),x.querySelector(".ev-pop__art").animate([{opacity:1,transform:"scale(1)"},{opacity:0,transform:"scale(.85)"}],L),f(oi,()=>{const Y=v.offsetHeight,ue=g.offsetLeft;v.classList.remove("ev-pop--spot"),g.textContent=Xi,g.insertAdjacentHTML("afterend",Qi()),x.innerHTML=Ji(),R.textContent="Close",[g,R].forEach(lr=>lr.getAnimations().forEach(dr=>dr.cancel()));const vt=v.offsetHeight;v.animate([{height:`${Y}px`},{height:`${vt}px`}],{duration:Mc,easing:w}),g.animate([{opacity:0,transform:`translateX(${ue-g.offsetLeft}px)`},{opacity:1,transform:"none"}],{duration:450,easing:w}),g.nextElementSibling.animate([{opacity:0,transform:"translateY(-12px)"},{opacity:1,transform:"none"}],{duration:350,delay:100,easing:w,fill:"backwards"}),x.querySelector(".ev-pop__name").animate([{opacity:0},{opacity:1}],{duration:300,delay:300,easing:"ease-out",fill:"backwards"}),R.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease-out"}),N(vt)})}function k(v){if(b(),h=-1,v==="page-mix"){n=[...c],T("page",1);return}const g=v.endsWith("-0")?0:v.endsWith("-4")?4:5;v.startsWith("home")?(n=pt(g),l=[...n],T("home")):v.startsWith("page")?(n=pt(g),T("page")):v==="reward"||v==="spot"?(n=pt(te),T(v,1)):(m=!0,d="home",T("expired"))}function C(){if(b(),h=-1,i==="expired"){I();return}if(i==="spot"||i==="reward"){T("spot",1),f(zc,q);return}if(Se(n)>=te){n=pt(0),l=[...n],y=0,I();return}const v=n.findIndex(w=>!w);n[v]=!0,l=[...n];const g=Se(n);if(i==="home"){P(v);return}const x=o.querySelector(".ev-page");x.classList.add("ev-anim");const R=x.querySelector(".ev-trk__path");R.querySelectorAll(".ev-trk__fill, .ev-trk__dash").forEach(w=>w.remove()),R.insertAdjacentHTML("afterbegin",Ki(n,v));const U=x.querySelectorAll(".ev-stop")[v];if(U.classList.remove("is-just"),U.offsetWidth,U.classList.add("is-done","is-just"),U.querySelector(".ev-stop__pic").insertAdjacentHTML("beforeend",`<span class="ev-stop__chk"><img src="${J}check.svg" alt=""></span>`),U.querySelector("em").textContent="Played",W(x,v),x.querySelector(".ev-trk__n").innerHTML=`<i>${g-1}</i><i>${g}</i>`,g===te){const w=document.createElement("div");w.innerHTML=za(pt(te),0,te-1),x.querySelector(".ev-badge__art").replaceWith(w.querySelector(".ev-badge__art")),S(x.querySelector(".ev-tag--ev"),"Event complete")}_.setCurrent(u()),pe(r,aa.find(w=>w.id===u()).frame,aa.find(w=>w.id===u()).node,g<te?`${g} of 5 played`:""),t.querySelectorAll("[data-p]").forEach(w=>w.classList.toggle("btn--on",p()&&Number(w.dataset.p)===g))}function W(v,g){var x;(x=v.querySelector(`.ev-card[data-ep="${g}"] .ev-pill--new`))==null||x.replaceWith(Object.assign(document.createElement("template"),{innerHTML:ji(!0)}).content)}function S(v,g){v.innerHTML=`<img src="${J}i-complete.svg" alt="">${g}`,v.classList.remove("is-bounce"),v.offsetWidth,v.classList.add("is-bounce")}function P(v){const g=o.querySelector(".ev-home");g.classList.add("ev-anim"),g.querySelectorAll(".ev-segs i")[v].innerHTML='<b class="is-grow"></b>',W(g,v);const x=g.querySelector(".ev-prog");x.querySelectorAll(":scope > span:not(.ev-segs)").forEach(U=>U.remove());const R=Se(n);x.insertAdjacentHTML("beforeend",R===te?`<span class="ev-prog__done">${z("Check Filled",24)}All 5 played</span>`:`<span>${R} of 5 played</span>`),Se(n)===te&&S(g.querySelector(".ev-tag--ev"),"Mission complete"),_.setCurrent(u())}t.querySelector(".ev-tools").addEventListener("click",v=>{const g=v.target.closest("button");g&&(g.dataset.p?(b(),h=-1,n=g.dataset.p==="mix"?[...c]:pt(Number(g.dataset.p)),l=[...n],(i==="reward"||i==="spot"||i==="expired")&&(i="page"),g.dataset.p==="mix"&&i==="page"&&(y=1),I()):g.dataset.act==="expired"?(m=!m,I()):g.dataset.act==="replay"&&C())}),o.addEventListener("click",v=>{const g=v.target.closest(".ev-page .ev-card");!g||i!=="page"||(y=[...g.parentElement.children].indexOf(g),I(),D(Za[y]))}),o.addEventListener("click",v=>{const g=v.target.closest(".ev-pop .ev-btn");g&&(y=[...g.parentElement.children].indexOf(g),j(new KeyboardEvent("keydown",{key:"Enter"})))});const j=v=>{if(!t.isConnected)return;const g=v.key,x=g==="ArrowLeft"?-1:g==="ArrowRight"?1:0;if(i==="home"){if(g!=="Enter")return;v.preventDefault();const R=n.findIndex(U=>!U);m?(d="home",T("expired")):T("page",R<0?Bt.length-1:R)}else if(i==="page")x?(v.preventDefault(),y=Math.max(0,Math.min(Bt.length-1,y+x)),I()):g==="Enter"?(v.preventDefault(),D(Za[y])):(g==="Escape"||g==="Backspace")&&(v.preventDefault(),T("home"));else if(x)v.preventDefault(),y=x>0?1:0,I();else if(g==="Enter")if(v.preventDefault(),(i==="reward"||i==="spot")&&y===0)location.hash="flow-trophies";else if(i==="spot")q();else if(i==="reward")T("page",Bt.length-1);else if(y===0)T("home");else{const R=n.findIndex(U=>!U);T(d,d==="page"?R<0?Bt.length-1:R:0)}else(g==="Escape"||g==="Backspace")&&(v.preventDefault(),i==="spot"?q():T(i==="reward"?"page":d))};window.addEventListener("keydown",j);const Q=()=>{const v=a.clientWidth||t.clientWidth;if(!v)return;const g=v/1920;o.style.transform=`scale(${g})`,a.style.height=`${Math.round(1080*g)}px`};return requestAnimationFrame(Q),window.addEventListener("resize",Q),e&&aa.some(v=>v.id===e)?k(e):I(),t.__destroy=()=>{b(),window.removeEventListener("keydown",j),window.removeEventListener("resize",Q)},t}const Xc={id:"flow-event",title:"Event — limited-time episodes",kind:"demo",section:"Demos",badge:{text:"Demo",tone:"demo"},open:(e,t)=>{e.innerHTML="";const a=Kc(t);return e.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}},ve="assets/details/",Vt={7:58,11:193,14:342.5,100:455.5},Jo=[7,11,14,100];F("css-flow-next-reward",`
.nr-stage { background: var(--tv-base-dark); overflow: hidden; color: var(--tv-base-light);
  font-family: var(--type-body-l-family); font-weight: 400; }
.nr-hero { position: absolute; left: 338.85px; top: 0; width: 1581.15px; height: 889.4px; object-fit: cover; }
.nr-ramp { position: absolute; inset: 0;
  background: var(--gradient-tv-scrim-card), var(--gradient-tv-scrim-overlay); }
.nr-page { position: absolute; inset: 0; padding: 96px 0 96px 96px; box-sizing: border-box; display: flex;
  flex-direction: column; gap: 44px; z-index: 2; }
.nr-top { display: flex; flex-direction: column; gap: 44px; }
.nr-tags { display: flex; gap: 24px; }
.nr-tag { height: 42px; box-sizing: border-box; padding: 9px 17px; display: inline-flex; align-items: center; gap: 8px;
  border-radius: 8px; font-size: 18px; font-weight: 500; line-height: 20px; text-transform: uppercase; white-space: nowrap;
  background: rgb(255 255 255 / .1); border: 1px solid var(--tv-border-white-20); backdrop-filter: blur(6px); }
.nr-tag img { width: 24px; height: 24px; }
.nr-copy { display: flex; flex-direction: column; gap: 32px; }
.nr-h1 { margin: 0; width: 1000px; font-size: 96px; font-weight: 600; line-height: 88px; letter-spacing: -3.84px;
  text-box: trim-both cap alphabetic; }
.nr-sub { font-size: 36px; font-weight: 500; line-height: 38px; }
.nr-desc { margin: 0; width: 1000px; font-size: 24px; line-height: 39px; color: var(--tv-text-primary); text-box: trim-both cap alphabetic; }

/* the reward row: the line, 38, the 477 x 101 Reward Track */
.nr-row { height: 88px; display: flex; align-items: center; gap: 38px; }
/* The track goes first and the line after it, so a line changing length never moves the track. */
.nr-line { order: 2; font-size: 24px; font-weight: 500; line-height: 28px; white-space: nowrap; display: flex; gap: 24px; }
.nr-line em { font-style: normal; color: var(--tv-game-ui-yellow); }
/* The bar runs at y 59 of the 101-tall track, 8.5 below its middle: the line sits on the bar, not on the box. */
.nr-row:has(.nr-trk) .nr-line { position: relative; top: 8.5px; }
.nr-line.is-swap { animation: nr-fade 300ms ease-out both; }
.nr-trk { position: relative; width: 477px; height: 101px; flex: none; }
.nr-rail, .nr-fill { position: absolute; top: 55px; height: 8px; }
.nr-rail { background: var(--tv-progress-track); border-radius: 20px; }
.nr-fill { left: 0; background: var(--tv-game-ui-yellow); }
/* A stop is the library's Reward Track Tag and a medal is its New Reward: the
   same drawing the components page shows, positioned by this flow. Both used to
   be exported SVGs of the old file -- dot.svg, dot-reached.svg, tag-ptr*.svg,
   medal-ring.svg -- which baked the old palette into the image. */
.nr-stop { position: absolute; top: -13.19px; }

/* the medal: 78 on the track, top 20 -- a Base/Dark disc under a 4 Game UI
   /Yellow ring, which is exactly New Reward (17028:20304). */
.nr-medal { position: absolute; top: 20px; width: 78px; height: 78px; box-sizing: border-box;
  border-radius: 50%; background: var(--tv-base-dark); border: 4px solid var(--tv-game-ui-yellow); }
.nr-medal__art { position: absolute; left: 1.64px; top: 1.39px; width: 66.2px; height: 66.2px; overflow: hidden; border-radius: 50%; }
.nr-medal__art img { position: absolute; }
.nr-medal__art.is-crown { box-sizing: border-box; border: 1px solid rgb(255 255 255 / .1); }
.nr-medal__art.is-crown img { left: -4.9%; top: -4.9%; width: 109.8%; height: 109.8%; }
.nr-lock { position: absolute; left: 42px; top: 42px; width: 51px; height: 51px; box-sizing: border-box; border-radius: 100px;
  background: var(--tv-base-dark); border: 4px solid var(--tv-base-light); display: grid; place-items: center; }
.nr-lock img { width: 24px; height: 24px; }
/* guest "?" avatar: the Reward Type Icon at 2/3 scale */
.nr-q { position: absolute; left: -4.33px; top: -3.99px; width: 86.67px; height: 86.67px; }
.nr-q__mark { position: absolute; left: 26.67px; top: 14px; font-size: 42.67px; font-weight: 500; line-height: 58.67px;
  letter-spacing: -1.7px; background: var(--gradient-tv-placeholder-light); -webkit-background-clip: text; background-clip: text; color: transparent; }
.nr-q__label { position: absolute; left: 39px; top: 62.9px; transform: translateX(-50%); padding: 2.67px 6.67px; border-radius: 999px;
  border: 2.67px solid #1e1e1e; background: var(--gradient-tv-placeholder-light); color: var(--tv-base-black); font-size: 12px; font-weight: 500;
  line-height: 13.33px; text-transform: uppercase; }

/* the rail of episodes under the tabs */
.nr-tabs { display: flex; gap: 24px; }
.nr-tabs span { min-width: 151px; white-space: nowrap; box-sizing: border-box; padding: 12px 24px; text-align: center; font-size: 24px; line-height: 32px;
  color: var(--tv-text-primary); border-radius: 12px; }
.nr-tabs span.is-sel { color: var(--tv-base-light); background: rgb(255 255 255 / .1); border: 1px solid var(--tv-border-white-20);
  border-radius: 8px; backdrop-filter: blur(6px); }
.nr-sec { display: flex; flex-direction: column; gap: 44px; }
.nr-cards { display: flex; gap: 24px; }
.nr-card { width: 400px; flex: none; display: flex; flex-direction: column; gap: 16px; }
.nr-card__img { position: relative; height: 225px; box-sizing: border-box; border-radius: 12px; overflow: hidden;
  border: 1px solid var(--tv-border-white-20); background: var(--tv-base-neutral); }
.nr-card.is-f .nr-card__img { border: 6px solid var(--tv-focus-ring-color); }
.nr-card__img > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.nr-pill { position: absolute; height: 24px; box-sizing: border-box; padding: 4px 8px; border-radius: 4px; display: inline-flex; gap: 6px;
  align-items: center; font-size: 14px; line-height: 16px; letter-spacing: .3px; text-transform: uppercase; white-space: nowrap; }
.nr-pill img { width: 16px; height: 16px; }
.nr-pill--new { right: 13px; bottom: 13px; background: var(--tv-tags-primary); }
.nr-pill--prime { left: 13px; top: 13px; background: var(--tv-game-ui-yellow); color: var(--tv-base-black); }
.nr-prog { position: absolute; left: 0; right: 0; bottom: 0; height: 12px; }
.nr-prog::before { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 8px; background: var(--tv-transparent-dark-40); }
.nr-prog i { position: absolute; left: 0; top: 0; bottom: 0; width: 54px; background: var(--tv-game-ui-yellow); }
.nr-card > b { font-size: 24px; font-weight: 500; line-height: 28px; }
.nr-card > span { margin-top: -12px; font-size: 20px; line-height: 24px; color: var(--tv-text-primary); white-space: nowrap; }

/* ---- motion */
@keyframes nr-fade { from { opacity: 0; } }
@keyframes nr-burst { 0% { transform: scale(1); opacity: 1; } 40% { transform: scale(1.35) rotate(-12deg); opacity: 1; }
  100% { transform: scale(1.7) rotate(-20deg); opacity: 0; } }
@keyframes nr-flare { 0% { transform: scale(1); } 35% { transform: scale(1.18); } 70% { transform: scale(.97); } 100% { transform: scale(1); } }
@keyframes nr-glow { 0% { opacity: 0; transform: scale(.5); } 30% { opacity: 1; transform: scale(1.1); } 100% { opacity: 0; transform: scale(1.6); } }
@keyframes nr-rays { from { transform: rotate(0deg); } to { transform: rotate(90deg); } }
@keyframes nr-spark { 0% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(var(--sx), var(--sy)) scale(.3); } }
@keyframes nr-grow { from { transform: scale(.31); opacity: .4; } 60% { transform: scale(1.08); opacity: 1; } to { transform: scale(1); } }
@keyframes nr-shrink { to { transform: scale(.31); opacity: 0; } }
.nr-lock.is-burst, .nr-q__label.is-burst, .nr-q__mark.is-burst { animation: nr-burst 380ms cubic-bezier(.3,.9,.3,1) forwards; }
.nr-medal.is-won { animation: nr-flare 600ms cubic-bezier(.3,.9,.3,1) both; }
.nr-medal__glow { position: absolute; left: 50%; top: 50%; width: 180px; height: 180px; margin: -90px 0 0 -90px; border-radius: 50%;
  pointer-events: none; background: radial-gradient(circle, rgb(255 214 90 / .85) 0%, rgb(202 165 18 / .45) 35%, rgb(202 165 18 / 0) 70%);
  animation: nr-glow 900ms ease-out both; }
.nr-medal__rays { position: absolute; left: 50%; top: 50%; width: 200px; height: 200px; margin: -100px 0 0 -100px; border-radius: 50%;
  pointer-events: none; opacity: .7; background: repeating-conic-gradient(rgb(255 220 120 / .55) 0 6deg, transparent 6deg 30deg);
  -webkit-mask: radial-gradient(circle, #000 20%, transparent 70%); mask: radial-gradient(circle, #000 20%, transparent 70%);
  animation: nr-rays 1200ms linear both, nr-glow 1200ms ease-out both; }
.nr-spark { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%;
  background: #ffd75a; box-shadow: 0 0 8px #ffd75a; animation: nr-spark 600ms cubic-bezier(.2,.7,.3,1) both; }
.nr-medal.is-leave { animation: nr-shrink 350ms cubic-bezier(.4,0,.6,1) forwards; }
.nr-medal.is-enter { animation: nr-grow 500ms cubic-bezier(.3,.9,.3,1) both; }
.nr-stop.is-enter { animation: nr-fade 300ms ease-out both; }
.nr-stop.is-leave { animation: nr-shrink 300ms ease-in forwards; }
.nr-trk.is-out { animation: nr-shrink 400ms ease-in forwards; transform-origin: left center; }
@media (prefers-reduced-motion: reduce) { .nr-stage * { animation-duration: 1ms !important; animation-delay: 0s !important; } }
`);const Qc=(e,t)=>e==="avatar"?`<img class="nr-q" src="${ve}q-ring.svg" alt=""><span class="nr-q__mark">?</span><span class="nr-q__label">Avatar</span>`:`${e==="mystery"?`<span class="nr-medal__art"><img src="${ve}badges.png" alt="" style="left:-13.38%;top:-12.85%;width:373.72%;height:245.67%"></span>`:e==="frame"?`<span class="nr-medal__art" style="border-radius:0;overflow:hidden"><img src="${ve}frame-gold.png" alt="" style="left:-60.44%;top:-16.75%;width:223.98%;height:155.9%"></span>`:`<span class="nr-medal__art is-crown"><img src="${ve}crown.png" alt=""></span>`}${t?`<span class="nr-lock"><img src="${ve}lock.svg" alt=""></span>`:""}`,hs=(e,t,a,o="")=>`<span class="nr-medal${o?` ${o}`:""}" data-r="${t}" style="left:${e-39}px">${Qc(t,a)}</span>`,ca=(e,t,a,o="")=>`<span class="nr-stop c-rtag${o?` ${o}`:""}" data-n="${t}" style="left:${e-21.5}px">
    <span class="c-rtag__pill"><span class="c-rtag__v">${t}</span><span class="c-rtag__tip"></span></span>
    <span class="c-rtag__dot${a?" c-rtag__dot--next":""}"></span></span>`;function er(e,t,a,o){return`<div class="nr-trk">
    <span class="nr-rail" style="left:58px;right:12px"></span>
    <span class="nr-fill" style="width:${Vt[7]+6}px"></span>
    ${Jo.filter(s=>s!==t).map(s=>ca(Vt[s],s,e>=s)).join("")}
    ${hs(Vt[t],a,o)}
  </div>`}const Jc=(e,t)=>`<div class="nr-trk">
    <span class="nr-rail" style="left:0;width:465px"></span>
    ${ca(215.5,11,!1)}${ca(342.5,14,!1)}${ca(455.5,100,!1)}
    ${hs(85,e,t)}
  </div>`,Zc=[["c1.jpg","The 1% Club","S4 E1 • Human Weed Whacker • 45m","prime"],["c2","Family Feud","S2 E4 • Human Weed Whacker • 45m","new"],["c3.jpg","The 1% Club","S4 E3 • Let's Goooooo • 45m","prog"],["c4.jpg","The 1% Club","S4 E4 • Farmer Wants a Wife ... • 45m","new"],["c5.jpg","The 1% Club","S4 E5 • Farmer Wants a Wife ... • 45m","new"]],ep=[["i-check.svg","Multiple Choice (A-D)"],["i-free.svg","Free Text Entry"],["i-updown.svg","up/down select"],["i-voice.svg","voice input"],["i-time.svg","time-limited"]],tr=e=>`<img class="nr-hero" src="${ve}hero.jpg" alt=""><div class="nr-ramp"></div>
  <div class="nr-page">
    <div class="nr-top">
      <div class="nr-tags">${ep.map(([t,a])=>`<span class="nr-tag"><img src="${ve}${t}" alt="">${a}</span>`).join("")}</div>
      <div class="nr-copy">
        <h1 class="nr-h1">The 1% Club</h1>
        <div class="nr-sub">S4.E1 ∙ Human Weed Whacker</div>
        <p class="nr-desc">The show begins with 100 contestants, who are then whittled down as they compete to make it to the end and answer a question only 1% of the country can get right, in hopes of winning up to 100,000 pounds.</p>
        <div class="nr-row" data-role="row">${e}</div>
      </div>
    </div>
    <section class="nr-sec">
      <div class="nr-tabs"><span class="is-sel">Season 4</span><span>Season 3</span><span>Season 2</span><span>Season 1</span></div>
      <div class="nr-cards">${Zc.map(([t,a,o,r],s)=>`<div class="nr-card${s===0?" is-f":""}">
        <div class="nr-card__img">${t==="c2"?`<img src="${ve}c2a.jpg" alt=""><img src="${ve}c2b.jpg" alt="">`:`<img src="${ve}${t}" alt="">`}
          ${r==="prime"?`<span class="nr-pill nr-pill--prime"><img src="${ve}i-prime.svg" alt="">Prime Time</span>`:""}
          ${r==="prog"?'<span class="nr-prog"><i></i></span>':'<span class="nr-pill nr-pill--new">New</span>'}</div>
        <b>${a}</b><span>${o}</span></div>`).join("")}</div>
    </section>
  </div>`,Ba=[{id:"empty",title:"0 earned",frame:"Details - Reward Info panel - 1",node:"14983:19475",guest:!1,reward:"mystery"},{id:"next",title:"4 to go",frame:"Details - Reward Info panel - 2",node:"14983:18535",guest:!1,reward:"mystery"},{id:"complete",title:"Complete",frame:"Details - Reward Info panel - 3",node:"15249:20322",guest:!1,reward:"mystery"},{id:"guest-avatar",title:"Guest · avatar",frame:"Details - Reward Info panel - Guest - 3",node:"15645:20724",guest:!0,reward:"avatar"},{id:"guest-frame",title:"Guest · frame",frame:"Details - Reward Info panel - Guest - 2",node:"15640:20516",guest:!0,reward:"frame"},{id:"guest-crown",title:"Guest · crown",frame:"Details - Reward Info panel - Guest - 1",node:"15640:19978",guest:!0,reward:"crown"}],tp={nodes:[{id:"empty",label:"0 earned",sub:"first reward at 7",col:0,row:0},{id:"next",label:"4 to go",sub:"Next Reward in…",col:1,row:0},{id:"complete",label:"Complete",sub:"100 spotlights",col:2,row:0},{id:"guest-avatar",label:"Guest · avatar",sub:"? AVATAR",col:0,row:1,state:!0},{id:"guest-frame",label:"Guest · frame",sub:"lock",col:1,row:1,state:!0},{id:"guest-crown",label:"Guest · crown",sub:"lock",col:2,row:1,state:!0}],edges:[{from:"empty",to:"next",label:"+7"},{from:"next",to:"complete",label:"→ 100"}]},li={11:"mystery",14:"frame",100:"crown"},ap=["Six frames, read on 2026-11-05: the tracker sits under the show's description on Details. Strings, positions and artwork are the file's; the medal pictures are cropped from the same sheets.","<strong>One reward at a time.</strong> The track's milestones are 7, 11, 14 and 100. Exactly one is the medal -- the next reward, with its picture (and a lock for a guest); every other milestone is a plain dot with its number, filled once reached.",`<strong>Play animation</strong> (on 4 to go and the guest states) plays what the user sees on opening Details after earning spotlights, one reward per press: 0 ms the bar runs from where it was to the medal, 900 ms ease-in-out, while the line counts the spotlights down · 900 ms the lock (or the ? and AVATAR label) bursts, scale 1 → 1.35 → 1.7, rotate −20°, fade, 380 ms · 900 ms the medal flares 1 → 1.18 → .97 → 1, 600 ms, a gold glow and rays open and fade, 900–1200 ms, eight sparks fly 40–60 px, 600 ms · 1200 ms the line reads "Reward unlocked!" · 1900 ms the medal shrinks into a plain dot with its number (350 ms) while the next milestone's dot grows into the new medal, scale .31 → 1.08 → 1, 500 ms, and the line reads the spotlights to it.`,'<strong>The last reward</strong> (100): after the flare the track shrinks away (400 ms) and the line becomes "Reward Track Complete! 100 spotlights earned". The press after that starts again from 4 to go.',"<strong>Track left, line right</strong> -- swapped from the file, where the line comes first: the line changes length as it counts and switches text, and in front of the track it pushed the track sideways.",'<strong>Not in the file:</strong> "Reward unlocked!" between two states, and the order of the next rewards (frame at 14, crown at 100) -- the frames only show one medal. A guest cannot earn, so on the guest states the animation shows what signing in and playing would unlock.'];function op(e){const t=document.createElement("section");t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">Next Reward</h1>
      <p class="card__desc">The reward tracker on a show's Details page — signed in (0 earned, 4 to go, complete) and as a guest
        (avatar, frame, crown, locked). <strong>Play animation</strong> shows what changes on opening the page after earning
        spotlights: the bar runs to the reward, it unlocks, and the next milestone becomes the reward.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <button type="button" class="btn" data-act="play">Play animation</button>
      </div>
    </div></header>
    <div class="flow">
      <div class="flow__frame" data-role="frame"><div class="flow__stage nr-stage" data-role="stage"></div></div>
      <p class="flow__hint" data-role="where"></p>
      <div class="flow__map"><h2 class="demo__flow-title">Screens</h2><div data-role="map"></div></div>
      <ul class="flow__notes">${ap.map(u=>`<li>${u}</li>`).join("")}</ul>
    </div>`;const a=t.querySelector("[data-role=frame]"),o=t.querySelector("[data-role=stage]"),r=t.querySelector("[data-role=where]");let s=Ba.find(u=>u.id===e)??Ba[1],i=[];const d=()=>{i.forEach(u=>window.clearTimeout(u)),i=[]},n=(u,_)=>i.push(window.setTimeout(_,u)),l=ye(tp,{current:s.id,onPick:u=>$(u)});t.querySelector("[data-role=map]").appendChild(l);let c=7,p=11;const m=(u,_)=>u?`<span>Sign in to earn it</span><em>${_} spotlights</em>`:`<span>Next Reward in <em>${_} spotlights</em></span>`;function y(u){return u.id==="empty"?`<div class="nr-line"><span><em>0</em> spotlights &nbsp;/&nbsp; first reward at <em>7</em></span></div>${Jc(u.reward,!1)}`:u.id==="complete"?'<div class="nr-line"><span>Reward Track Complete!</span><em>100 spotlights earned</em></div>':`<div class="nr-line">${m(u.guest,4)}</div>${er(7,11,u.reward,u.guest)}`}function h(){d(),c=7,p=11,o.innerHTML=tr(y(s)),l.setCurrent(s.id),pe(r,s.frame,s.node)}function $(u){s=Ba.find(_=>_.id===u)??s,h()}function b(){d(),(s.id==="empty"||s.id==="complete"||c>=100)&&(s=s.guest?s:Ba[1],h());const u=o.querySelector("[data-role=row]"),_=u.querySelector(".nr-trk"),I=u.querySelector(".nr-line"),N=_.querySelector(".nr-fill"),T=_.querySelector(".nr-medal");_.querySelectorAll(".is-enter").forEach(C=>C.classList.remove("is-enter"));const D=N.offsetWidth,q=Vt[p],k=p-c;N.animate([{width:`${D}px`},{width:`${q}px`}],{duration:900,easing:"cubic-bezier(.45,0,.25,1)",fill:"forwards"});for(let C=1;C<=k;C++)n(900*C/k,()=>{I.innerHTML=m(s.guest,k-C)});n(900,()=>{T.querySelectorAll(".nr-lock, .nr-q__mark, .nr-q__label").forEach(C=>C.classList.add("is-burst")),T.classList.add("is-won"),T.insertAdjacentHTML("afterbegin",`<span class="nr-medal__rays"></span><span class="nr-medal__glow"></span>${Array.from({length:8},(C,W)=>{const S=W/8*Math.PI*2,P=40+W%2*20;return`<span class="nr-spark" style="--sx:${(Math.cos(S)*P).toFixed(0)}px;--sy:${(Math.sin(S)*P).toFixed(0)}px"></span>`}).join("")}`)}),n(1200,()=>{I.innerHTML="<span><em>Reward unlocked!</em></span>",I.classList.remove("is-swap"),I.offsetWidth,I.classList.add("is-swap")}),n(1900,()=>{if(c=p,p===100){_.classList.add("is-out"),n(400,()=>{I.innerHTML="<span>Reward Track Complete!</span><em>100 spotlights earned</em>";const j=I.offsetLeft,Q=I.offsetTop;_.remove();const v=j-I.offsetLeft,g=Q-I.offsetTop;I.animate([{transform:`translate(${v}px, ${g}px)`},{transform:"none"}],{duration:500,easing:"cubic-bezier(.3,.9,.3,1)"})});return}const C=Jo[Jo.indexOf(p)+1];T.classList.remove("is-won"),T.classList.add("is-leave"),_.insertAdjacentHTML("beforeend",ca(Vt[p],p,!0,"is-enter"));const W=_.querySelector(`.nr-stop[data-n="${C}"]`);W==null||W.classList.add("is-leave");const S=T.dataset.r,P=li[C]!==S?li[C]:["frame","crown","mystery"].find(j=>j!==S);_.insertAdjacentHTML("beforeend",hs(Vt[C],P,s.guest,"is-enter")),n(400,()=>{T.remove(),W==null||W.remove()}),p=C,I.innerHTML=m(s.guest,p-c),I.classList.remove("is-swap"),I.offsetWidth,I.classList.add("is-swap")})}t.querySelector("[data-act=play]").addEventListener("click",b);const f=()=>{const u=a.clientWidth||t.clientWidth;if(!u)return;const _=u/1920;o.style.transform=`scale(${_})`,a.style.height=`${Math.round(1080*_)}px`};return requestAnimationFrame(f),window.addEventListener("resize",f),h(),t.__destroy=()=>{d(),window.removeEventListener("resize",f)},t}const sp=()=>`<div class="nr-line"><span>Next Reward in <em>4 spotlights</em></span></div>${er(7,11,"mystery",!1)}`,ip={id:"flow-next-reward",title:"Next Reward — Details tracker",kind:"demo",section:"Demos",badge:{text:"Demo",tone:"demo"},open:(e,t)=>{e.innerHTML="";const a=op(t);return e.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}},eo="assets/loading/",oa="assets/details/",ar=1500,rp=2200;F("css-flow-loading",`
.ld-stage { background: var(--tv-base-dark); overflow: hidden; color: var(--tv-base-light);
  font-family: var(--type-body-l-family); font-weight: 400; }
.ld-spin { position: absolute; left: 990px; top: 490px; width: 100px; height: 100px; z-index: 2;
  animation: ld-rot 1s linear infinite; }
@keyframes ld-rot { to { transform: rotate(360deg); } }
.ld-bg { position: absolute; left: 338.85px; top: 0; width: 1581.15px; height: 889.4px; object-fit: cover; }
.ld-bg--home { opacity: .2; filter: blur(12.5px); }
.ld-bg--det { opacity: .5; }
.ld-ramp-home { position: absolute; inset: 0; background:
  linear-gradient(270deg, rgb(10 22 99 / 0) 39.04%, var(--tv-base-dark) 80.46%, var(--tv-base-dark) 88.54%),
  var(--gradient-tv-scrim-card); }
.ld-ramp-det { position: absolute; inset: 0;
  background: var(--gradient-tv-scrim-card), var(--gradient-tv-scrim-overlay); }
.ld-home { position: absolute; left: 160px; top: 0; right: 0; bottom: 0; padding: 96px 0; box-sizing: border-box;
  display: flex; flex-direction: column; gap: 64px; z-index: 2; }
.ld-det { position: absolute; inset: 0; padding: 96px 0 96px 96px; box-sizing: border-box; display: flex; flex-direction: column;
  gap: 64px; z-index: 2; }
.ld-hero { display: flex; align-items: flex-end; justify-content: space-between; padding-right: 96px; }
.ld-copy-col { width: 1000px; display: flex; flex-direction: column; gap: 44px; }
.ld-tags { display: flex; gap: 24px; }
.ld-tag { height: 42px; box-sizing: border-box; padding: 9px 17px; display: inline-flex; align-items: center; gap: 8px;
  border-radius: 8px; font-size: 18px; font-weight: 500; line-height: 20px; text-transform: uppercase; white-space: nowrap;
  background: rgb(255 255 255 / .1); border: 1px solid var(--tv-border-white-20); backdrop-filter: blur(6px); }
.ld-tag img { width: 24px; height: 24px; }
.ld-copy { display: flex; flex-direction: column; gap: 32px; }
.ld-h1 { margin: 0; width: 1000px; font-size: 96px; font-weight: 600; line-height: 88px; letter-spacing: -3.84px; text-box: trim-both cap alphabetic; }
.ld-sub { font-size: 36px; font-weight: 500; line-height: 38px; white-space: nowrap; }
.ld-desc { margin: 0; width: 1000px; font-size: 24px; line-height: 39px; color: var(--tv-text-primary); text-box: trim-both cap alphabetic; }
.ld-btn { width: 240px; height: 72px; box-sizing: border-box; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center;
  gap: 10px; font-size: 24px; background: var(--gradient-tv-button-primary); color: var(--tv-base-black);
  box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }
.ld-btn img { width: 32px; height: 32px; filter: brightness(0); }   /* the icon is exported white; on the white focused button it prints black like the label */
.ld-dots { width: 162px; display: flex; justify-content: flex-end; }
.ld-dots img { width: 96px; height: 24px; }
.ld-sec { display: flex; flex-direction: column; gap: 32px; width: 1756px; }
.ld-sec h2 { margin: 0; font-size: 32px; font-weight: 400; line-height: 36px; }
.ld-sec--det { gap: 44px; width: auto; }
.ld-tabs { display: flex; gap: 24px; }
.ld-tabs span { min-width: 151px; box-sizing: border-box; padding: 12px 24px; text-align: center; font-size: 24px; line-height: 32px;
  color: var(--tv-text-primary); white-space: nowrap; }
.ld-tabs span.is-sel { color: var(--tv-base-black); border-radius: var(--tv-radius-s);
  background: var(--gradient-tv-button-primary);
  box-shadow: 0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color); }

/* skeleton cards: the Horizontal Rail Card's Skeleton variant (1252:8633) */
.ld-skel { display: flex; gap: 24px; animation: ld-pulse 1400ms cubic-bezier(.4,0,.2,1) infinite; }
.ld-skel__card { width: 400px; flex: none; display: flex; flex-direction: column; gap: 16px; }
.ld-skel__img { height: 225px; box-sizing: border-box; border-radius: 12px; background: rgb(255 255 255 / .1); border: 1px solid var(--tv-border-white-20); }
.ld-skel__bars { display: flex; flex-direction: column; gap: 4px; }
.ld-skel__bars i { height: 24px; border-radius: 4px; background: rgb(255 255 255 / .1); }
@keyframes ld-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .45; } }
.ld-in { animation: ld-in 300ms ease-out both; }
@keyframes ld-in { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ld-skel, .ld-spin { animation: none; } }
`);const gs=(e=5)=>`<div class="ld-skel">${Array.from({length:e},()=>'<div class="ld-skel__card"><div class="ld-skel__img"></div><div class="ld-skel__bars"><i style="width:300px"></i><i style="width:100px"></i></div></div>').join("")}</div>`,np=[[`${oa}i-check.svg`,"Multiple Choice (A-D)"],[`${eo}i-numeric.svg`,"numeric input"],[`${oa}i-free.svg`,"Free Text Entry"],[`${oa}i-updown.svg`,"up/down select"],[`${oa}i-voice.svg`,"voice input"],[`${oa}i-time.svg`,"time-limited"]],or=()=>`<div class="ld-tags">${np.map(([e,t])=>`<span class="ld-tag"><img src="${e}" alt="">${t}</span>`).join("")}</div>`,sr=()=>`<div class="ld-copy"><h1 class="ld-h1">The 1% Club</h1><div class="ld-sub">S4.E1 ∙ Human Weed Whacker</div>
  <p class="ld-desc">The show begins with 100 contestants, who are then whittled down as they compete to make it to the end and answer a question only 1% of the country can get right, in hopes of winning up to 100,000 pounds.</p></div>`,lp=()=>'<div class="ld-tabs"><span class="is-sel">Season 4</span><span>Season 3</span><span>Season 2</span><span>Season 1</span></div>',dp=()=>`<img class="ld-bg ld-bg--home" src="assets/redesign/background-midnight-stars.jpg" alt=""><div class="ld-ramp-home"></div>
  ${Ee(0,!1)}<img class="ld-spin" src="${eo}loader.png" alt="">`,di=e=>`<img class="ld-bg ld-bg--home" src="assets/redesign/background-midnight-stars.jpg" alt=""><div class="ld-ramp-home"></div>
  ${Ee(0,!1)}
  <div class="ld-home${e?" ld-in":""}">
    <div class="ld-hero">
      <div class="ld-copy-col">${or()}${sr()}<span class="ld-btn"><img src="${eo}i-play.svg" alt="">Play Now</span></div>
      <div class="ld-dots"><img src="${eo}dots.svg" alt=""></div>
    </div>
    <section class="ld-sec"><h2>Trending Interactive Shows</h2>${gs()}</section>
  </div>`,cp=()=>`<img class="ld-bg ld-bg--det" src="assets/redesign/background-show-artwork.jpg" alt=""><div class="ld-ramp-det"></div>
  <div class="ld-det">
    <div style="display:flex;gap:64px;align-items:flex-end;padding-right:96px">
      <div class="ld-copy-col">${or()}${sr()}</div>
    </div>
    <section class="ld-sec ld-sec--det">${lp()}${gs()}</section>
  </div>`,Io=[{id:"home-spin",frame:"Loader (Home)",node:"3057:3464"},{id:"home-skel",frame:"Homepage - Skeleton - 1",node:"15951:20609"},{id:"det-skel",frame:"Details - Sceleton - 1",node:"15956:20742"},{id:"reward-skel",frame:"Details skeleton, reward track",node:"15956:21754"},{id:"reward-ready",frame:"Details - Reward Info panel - 2",node:"14983:18535"}],pp={nodes:[{id:"home-spin",label:"Home · spinner",sub:"app start",col:0,row:0},{id:"home-skel",label:"Home · skeleton",sub:"copy in, rail pulsing",col:1,row:0},{id:"det-skel",label:"Details · skeleton",sub:"show copy and rails",col:0,row:1},{id:"reward-skel",label:"Details · skeleton",sub:"reward track",col:1,row:1},{id:"reward-ready",label:"Details · loaded",sub:"Next Reward",col:2,row:1}],edges:[{from:"home-spin",to:"home-skel",label:`${ar/1e3} s`},{from:"reward-skel",to:"reward-ready",label:"data"}]},hp=["Five frames, read on 2026-11-09. <strong>Home</strong> starts on the spinner (Loader Big, one turn a second); then the hero copy and the rail's heading fade in (300 ms) over the blurred ground while the rail is still a skeleton. The file has no frame for Home with its cards loaded, so the demo stays on the skeleton.","<strong>Details</strong>: the copy is there at once, the season's rail is a skeleton. On the reward-track page the place of the track is kept empty, so nothing moves when it arrives; then the track and the cards fade in, 300 ms (here after 2.2 s, standing for the request).",`<strong>The pulse</strong> is the catalog's <a href="#app-skeleton-pulse">Skeleton Pulse</a>: ONE animation on the group of skeleton cards, opacity 1 → .45 → 1 over 1400 ms, ease-in-out, looping -- no gradient sweep, no blur, no per-card timers, so it costs next to nothing on a TV. It stops when the content is shown.`,'In the file the Details skeleton frame is named "Sceleton". The selected season tab is blue (Focus) on the skeleton frames and white on the loaded one.'];function gp(e){const t=document.createElement("section");t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">Loading</h1>
      <p class="card__desc">How Home and Details arrive: the spinner, then skeletons with a light pulse, then the content.
        <strong>Replay</strong> runs the current sequence again.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <button type="button" class="btn" data-go="home-spin">Home</button>
        <button type="button" class="btn" data-go="reward-skel">Details · reward track</button>
        <button type="button" class="btn" data-go="det-skel">Details · skeleton</button>
        <button type="button" class="btn" data-act="replay">Replay</button>
      </div>
    </div></header>
    <div class="flow">
      <div class="flow__frame" data-role="frame"><div class="flow__stage ld-stage" data-role="stage"></div></div>
      <p class="flow__hint" data-role="where"></p>
      <div class="flow__map"><h2 class="demo__flow-title">Screens</h2><div data-role="map"></div></div>
      <ul class="flow__notes">${hp.map(f=>`<li>${f}</li>`).join("")}</ul>
    </div>`;const a=t.querySelector("[data-role=frame]"),o=t.querySelector("[data-role=stage]"),r=t.querySelector("[data-role=where]");let s=Io.some(f=>f.id===e)?e:"home-spin",i=s,d=[];const n=()=>{d.forEach(f=>window.clearTimeout(f)),d=[]},l=(f,u)=>d.push(window.setTimeout(u,f)),c=ye(pp,{current:s,onPick:f=>$(f)});t.querySelector("[data-role=map]").appendChild(c);function p(f,u){s=f,o.innerHTML=u,c.setCurrent(f);const _=Io.find(I=>I.id===f);pe(r,_.frame,_.node)}const m=()=>tr(sp());function y(){p("reward-skel",m()),o.querySelector("[data-role=row]").innerHTML="",o.querySelector(".nr-tabs span").classList.add("ld-sel"),o.querySelector(".nr-tabs span").setAttribute("style","background:var(--gradient-tv-button-primary);color:var(--tv-base-black);box-shadow:0 0 0 var(--tv-focus-ring-width) var(--tv-focus-ring-color)"),o.querySelector(".nr-cards").outerHTML=gs()}function h(f){const u=document.createElement("div");if(u.innerHTML=m(),!o.querySelector("[data-role=row]")){p("reward-ready",m());return}s="reward-ready";const _=o.querySelector("[data-role=row]");_.innerHTML=u.querySelector("[data-role=row]").innerHTML,o.querySelector(".nr-tabs span").removeAttribute("style"),o.querySelector(".ld-skel").replaceWith(u.querySelector(".nr-cards")),f&&(_.classList.add("ld-in"),o.querySelector(".nr-cards").classList.add("ld-in")),c.setCurrent("reward-ready");const I=Io.find(N=>N.id==="reward-ready");pe(r,I.frame,I.node)}function $(f){n(),i=f,f==="home-spin"?(p("home-spin",dp()),l(ar,()=>p("home-skel",di(!0)))):f==="home-skel"?p("home-skel",di(!1)):f==="det-skel"?p("det-skel",cp()):f==="reward-skel"?(y(),l(rp,()=>h(!0))):(y(),h(!1))}t.querySelector(".card__head").addEventListener("click",f=>{const u=f.target.closest("button");u&&(u.dataset.go?$(u.dataset.go):u.dataset.act==="replay"&&$(i==="home-skel"?"home-spin":i==="reward-ready"?"reward-skel":i))});const b=()=>{const f=a.clientWidth||t.clientWidth;if(!f)return;const u=f/1920;o.style.transform=`scale(${u})`,a.style.height=`${Math.round(1080*u)}px`};return requestAnimationFrame(b),window.addEventListener("resize",b),$(s),t.__destroy=()=>{n(),window.removeEventListener("resize",b)},t}const up={id:"flow-loading",title:"Loading — spinner and skeletons",kind:"demo",section:"Demos",badge:{text:"Demo",tone:"demo"},open:(e,t)=>{e.innerHTML="";const a=gp(t);return e.appendChild(a),()=>{var o;return(o=a.__destroy)==null?void 0:o.call(a)}}};F("css-home",`
.home__lead { margin: 0 0 28px; max-width: 72ch; color: var(--text-dim); }
.home__lead strong { color: var(--text); }
.home__grid { display: grid; gap: 16px; margin-bottom: 36px;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
.home__tile { display: block; padding: 18px 20px; border-radius: var(--radius);
  border: 1px solid var(--border); background: var(--panel); color: inherit;
  text-decoration: none; transition: border-color .15s, transform .15s; }
.home__tile:hover { border-color: var(--accent); transform: translateY(-1px); }
.home__tile-head { display: flex; align-items: baseline; gap: 8px; margin-bottom: 6px; }
.home__tile-name { font-size: 15px; font-weight: 600; }
.home__tile-count { font-family: var(--mono); font-size: 11px; color: var(--text-dim); }
.home__tile-note { margin: 0; font-size: 13px; line-height: 1.5; color: var(--text-dim); }
.home__h2 { font-size: 13px; letter-spacing: .08em; text-transform: uppercase;
  color: var(--text-dim); margin: 0 0 12px; }
.home__list { margin: 0 0 32px; padding-left: 18px; max-width: 76ch; }
.home__list li { margin-bottom: 10px; line-height: 1.6; color: var(--text-dim); }
.home__list strong { color: var(--text); }
.home__list code { font-family: var(--mono); font-size: 12px; }
`);function mp(){const e=[{id:Vo[0].id,name:"Foundations",count:Vo.length,note:"Colour, typography and geometry, rendered from the token file itself — not from a table kept beside it. A swatch that is wrong here means the export is wrong."},{id:Uo[0].id,name:"Components",count:Uo.length,note:"Every component rebuilt from the Figma file, with the tokens it binds, the frames it appears on, and where the rebuild and the file disagree."},{id:Do[0].id,name:"Animations",count:Do.length,note:"The motion, playable and scrubbable: timings, easing and what triggers each one. Most of it was measured from the proof of concept rather than specified."},{id:Oo[0].id,name:"Demos",count:Oo.length+Mi.length,note:"Whole flows you can drive with the keyboard — the Stack It game loop, the TV proof of concept, and the sign-in / sign-up screens."}],t=document.createElement("section");return t.className="card",t.innerHTML=`
    <header class="card__head"><div>
      <h1 class="card__title">PlayAlong TV — UI catalog</h1>
      <p class="card__desc">The design side of PlayAlong in one place: the components, the tokens they are built from, and the motion between them.</p>
    </div></header>

    <p class="home__lead">Everything here is <strong>rebuilt from the Figma file</strong> and
      kept beside the token export, so it can be looked at, measured and argued with without
      opening Figma. It is a <strong>reference and a demo surface, not client code</strong> —
      the apps are built separately, and nothing in this repository ships to a television.</p>

    <div class="home__grid">
      ${e.map(a=>`
        <a class="home__tile" href="#${a.id}">
          <span class="home__tile-head">
            <span class="home__tile-name">${a.name}</span>
            <span class="home__tile-count">${a.count}</span>
          </span>
          <p class="home__tile-note">${a.note}</p>
        </a>`).join("")}
    </div>

    <h2 class="home__h2">How to read it</h2>
    <ul class="home__list">
      <li><strong>Known differences</strong> is the part worth reading. Every component page ends
        with what the rebuild and the Figma file do not agree on, and what is a defect in the file
        rather than in the rebuild — a misspelled variant, a stroke nothing binds, a radius that is
        one component's alone.</li>
      <li><strong>Where it is used</strong> is measured, not guessed: every instance in the file was
        resolved to the frame it sits on. A component used on no frame says so.</li>
      <li><strong>The tokens are generated.</strong> <code>design-tokens.json</code> comes from the
        <code>playalong-hub</code> repository and is turned into CSS variables by
        <code>npm run external:sync</code>. Nothing here hand-copies a colour, and a drift check
        catches it when Figma and the file disagree.</li>
      <li><strong>A number next to a component is its real size in Figma</strong>, and anything wider
        than the column is scaled with the factor written beside it — so a shrunken thing is never
        read as its own size.</li>
      <li><strong>Two links into Figma</strong> on every component. <em>Library</em> opens it on the
        <code>▣ Library</code> sheet, grouped with its neighbours, which is where the team reads it;
        <em>Component</em> opens the definition on <code>❖ Components</code>, which is where it is
        edited. A <em>Library ↗</em> means the sheet shows it only inside another component, and the
        hover says which. Three components are on no sheet at all and carry one link.</li>
    </ul>

    <h2 class="home__h2">What is not here</h2>
    <ul class="home__list">
      <li>Requirements and acceptance criteria — those live in <code>playalong-hub</code>, next to the
        specs they belong to. Per-screen geometry (<code>ui-spec.md</code>) is meant to join this
        catalog later.</li>
      <li>Anything about one platform's implementation. Roku, React Native and the web client each
        keep their own.</li>
    </ul>`,t}const fp=[{id:"home",title:"Start here",kind:"component",section:"Overview",open:e=>(e.innerHTML="",e.appendChild(mp()),()=>{})}];async function ci(e,t,a){try{await navigator.clipboard.writeText(e)}catch{const o=document.createElement("textarea");o.value=e,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),document.execCommand("copy"),document.body.removeChild(o)}t.classList.add("btn--copied"),t.textContent="Copied!",setTimeout(()=>{t.classList.remove("btn--copied"),t.textContent=a},1400)}const bp=[{id:"web",label:"Web · CSS (LG, Samsung)"},{id:"android",label:"Android TV · Compose"},{id:"ios",label:"iOS / tvOS · SwiftUI"},{id:"roku",label:"Roku · SceneGraph"}];function vp(e){var q;const t=wt.find(k=>k.id===e.defaults.easingId)??wt[0],a={duration:e.defaults.duration,easing:t};let o="web";const r=document.createElement("div");r.innerHTML=`
    <header class="page-header">
      <div class="page-header__eyebrow">${((q=e.usedIn)==null?void 0:q.join(" · "))??e.game}</div>
      <h1 class="page-header__title">${e.title}</h1>
      <p class="page-header__desc">${e.description}</p>
    </header>

    <div class="anim-card">
      <div class="anim-stage" data-role="stage"></div>

      ${e.frames&&e.frames.length>0?`
        <div class="frames-grid" data-role="frames">
          ${e.frames.map((k,C)=>`
            <div class="frame">
              <div class="frame__slot" data-frame-idx="${C}"></div>
              <div class="frame__label">${k.label}</div>
              ${k.sublabel?`<div class="frame__sublabel">${k.sublabel}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}

      <div class="actions">
        <button class="btn btn--primary" data-role="play">▶ Replay</button>
        <button class="btn" data-role="slow">⏱ Slow</button>
        <button class="btn" data-role="reset">Reset to defaults</button>
      </div>

      <div class="info-grid">
        <div class="info-grid__col">
          <details class="disclosure">
            <summary class="disclosure__head">Ticket description</summary>
            <div class="pm-block-wrap">
              <div class="pm-block" data-role="pm-output"></div>
              <button class="btn btn--small pm-block__copy" data-role="copy-pm">Copy</button>
            </div>
          </details>
        </div>
        <div class="info-grid__col">
          <h3 class="section__title">Controls</h3>
          <div class="anim-controls">
            <div class="control">
              <div class="control__label">Duration</div>
              <div class="control__row">
                <input type="range" min="100" max="2000" step="10" value="${a.duration}" data-role="duration" />
                <div class="control__value" data-role="duration-value">${a.duration} ms</div>
              </div>
            </div>

            <div class="control">
              <div class="control__label">Easing preset</div>
              <select data-role="easing-preset" style="width:100%">
                ${wt.map(k=>`<option value="${k.id}" ${k.id===a.easing.id?"selected":""}>${k.label}</option>`).join("")}
              </select>
            </div>

            <div class="control__hint" data-role="easing-desc">${a.easing.description}</div>

            <details class="disclosure disclosure--inline">
              <summary class="disclosure__head">Custom cubic-bezier</summary>
              <div class="bezier-inputs">
                ${a.easing.bezier.map((k,C)=>`<input type="number" step="0.01" value="${k}" data-role="bezier-${C}" />`).join("")}
              </div>
            </details>
          </div>
        </div>
      </div>

      ${e.detail?`
      <details class="disclosure disclosure--wide">
        <summary class="disclosure__head">How it is built — the measurements and the rules</summary>
        <div class="detail-cols">${e.detail}</div>
      </details>`:""}

      <details class="disclosure disclosure--wide">
        <summary class="disclosure__head">Implementation code</summary>
      <div class="tabs-row">
        <div class="tabs" role="tablist">
          ${bp.map(k=>`
            <button type="button" class="tab ${k.id===o?"is-active":""}" role="tab" data-platform="${k.id}">${k.label}</button>
          `).join("")}
        </div>
        <button class="btn btn--small" data-role="copy-snippet">Copy code</button>
      </div>

      <div class="code-block" data-role="snippet-output"></div>
      </details>
    </div>
  `;const s=r.querySelector("[data-role=stage]"),i=r.querySelector("[data-role=play]"),d=r.querySelector("[data-role=slow]"),n=r.querySelector("[data-role=reset]"),l=r.querySelector("[data-role=copy-snippet]"),c=r.querySelector("[data-role=copy-pm]"),p=r.querySelector("[data-role=duration]"),m=r.querySelector("[data-role=duration-value]"),y=r.querySelector("[data-role=easing-preset]"),h=r.querySelector("[data-role=easing-desc]"),$=[0,1,2,3].map(k=>r.querySelector(`[data-role=bezier-${k}]`)),b=r.querySelector("[data-role=snippet-output]"),f=r.querySelector("[data-role=pm-output]"),u=Array.from(r.querySelectorAll(".tab")),_=e.render(s);function I(){a.easing.bezier.forEach((k,C)=>{$[C].value=String(k)})}function N(){const k=e.snippets(a);b.textContent=k[o],f.textContent=e.pmTicket(),u.forEach(C=>{C.classList.toggle("is-active",C.dataset.platform===o)})}function T(k){a.easing={...k},h.textContent=k.description,I(),N(),e.tbd||e.play(a)}function D(){const k=$.map(C=>Number(C.value));if(!k.some(C=>Number.isNaN(C))){if(a.easing={id:"custom",label:`Custom (${k.join(", ")})`,bezier:k,description:`cubic-bezier(${k.join(", ")})`},!y.querySelector('option[value="custom"]')){const C=document.createElement("option");C.value="custom",C.textContent="Custom…",y.appendChild(C)}y.value="custom",h.textContent=`cubic-bezier(${k.join(", ")}) — ${G(k)}`,N(),e.tbd||e.play(a)}}return e.frames&&e.frames.length>0&&e.frames.forEach((k,C)=>{const W=r.querySelector(`[data-frame-idx="${C}"]`);W&&k.render(W)}),i.addEventListener("click",()=>{e.tbd||e.play(a)}),d.addEventListener("click",()=>{if(e.tbd)return;const k=e.slowFactor??4,C={...a,duration:a.duration*k};e.play(C)}),n.addEventListener("click",()=>{const k=wt.find(C=>C.id===e.defaults.easingId)??wt[0];a.duration=e.defaults.duration,p.value=String(a.duration),m.textContent=`${a.duration} ms`,y.value=k.id,T(k)}),p.addEventListener("input",()=>{a.duration=Number(p.value),m.textContent=`${a.duration} ms`,N(),e.tbd||e.play(a)}),y.addEventListener("change",()=>{const k=wt.find(C=>C.id===y.value);k&&T(k)}),$.forEach(k=>k.addEventListener("change",D)),u.forEach(k=>{k.addEventListener("click",()=>{o=k.dataset.platform,N()})}),l.addEventListener("click",()=>{const k=e.snippets(a)[o];ci(k,l,"Copy current snippet")}),c.addEventListener("click",()=>{ci(e.pmTicket(),c,"Copy description")}),N(),e.tbd||requestAnimationFrame(()=>e.play(a)),r.__destroy=()=>{_()},r}function wp(e){var h,$,b;const t=document.createElement("section");t.className="card demo";const a=e.href??(e.src?`/playalong-inflight/${e.src}`:null),o=a?`<div class="demo__stage">
         <iframe class="demo__frame" title="${e.title}" src="${a}" allow="autoplay; microphone" loading="lazy"></iframe>
       </div>`:`<div class="demo__stage demo__stage--empty"><div>
         <p class="demo__empty-title">No address yet</p>
         <p class="demo__empty-body">${e.hostedNote??"This demo is hosted elsewhere and its URL has not been recorded."}</p>
       </div></div>`,r=(e.notes??[]).map(f=>`<li>${f}</li>`).join(""),s=(e.controls??[]).map(f=>`<tr><td><kbd>${f.keys}</kbd></td><td>${f.does}</td></tr>`).join(""),i=f=>{try{const u=parseFloat(localStorage.getItem(f.key)??"");return Number.isFinite(u)?Math.min(f.max,Math.max(f.min,u)):f.fallback}catch{return f.fallback}},d=(e.settings??[]).map((f,u)=>{const _=i(f);return`<label class="demo__setting">
        <span class="demo__setting-label">${f.label}</span>
        <input type="range" min="${f.min}" max="${f.max}" step="${f.step}" value="${_}" data-setting="${u}" />
        <span class="demo__setting-value" data-setting-value="${u}">${f.format(_)}</span>
      </label>`}).join(""),n=(e.actions??[]).map((f,u)=>`<button type="button" class="btn" data-action="${u}">${f.label}</button>`).join(""),l=(((h=e.actions)==null?void 0:h.length)??0)>2?`<details class="demo__menu"><summary class="btn">Actions</summary><div class="demo__menu-list">${n}</div></details>`:n;t.innerHTML=`
    <header class="card__head">
      <div>
        <h1 class="card__title">${e.title}</h1>
        <p class="card__desc">${e.description}</p>
      </div>
      <div class="demo__actions">
        ${a?l:""}
        ${a?'<button type="button" class="btn" data-act="reload">Restart</button>':""}
        ${a?`<a class="btn" href="${a}" target="_blank" rel="noopener">Open full screen</a>`:""}
      </div>
    </header>

    ${o}

    ${e.flow?'<div class="demo__flow"><h2 class="demo__flow-title">Screens</h2><div data-role="flow"></div></div>':""}

    <div class="demo__side">
      ${d?`<div class="demo__block"><h2>Settings</h2><div class="demo__settings">${d}</div></div>`:""}
      ${s?`<div class="demo__block"><h2>Controls</h2><table class="demo__keys">${s}</table></div>`:""}
      ${r?`<div class="demo__block"><h2>Read this first</h2><ul class="demo__notes">${r}</ul></div>`:""}
    </div>

    ${e.detail?`<details class="disclosure disclosure--wide">
      <summary>How it is built &mdash; the measurements and the rules</summary>
      <div class="detail-cols">${e.detail}</div>
    </details>`:""}
  `,t.querySelectorAll("[data-setting]").forEach(f=>{const u=e.settings[Number(f.dataset.setting)],_=t.querySelector(`[data-setting-value="${f.dataset.setting}"]`);f.addEventListener("input",()=>{const I=Number(f.value);_.textContent=u.format(I);try{localStorage.setItem(u.key,String(I))}catch{}})});const c=t.querySelector(".demo__frame"),p=()=>{var f;return(f=c==null?void 0:c.contentWindow)==null?void 0:f.catalogFlow};let m;if(e.flow){const f=ye(e.flow,{onPick:u=>{var _;(_=p())==null||_.go(u),c==null||c.focus()}});t.querySelector('[data-role="flow"]').appendChild(f),m=window.setInterval(()=>{var u;try{f.setCurrent((u=p())==null?void 0:u.current())}catch{}},250)}if(!c)return t;t.querySelectorAll("[data-action]").forEach(f=>{const u=e.actions[Number(f.dataset.action)];f.addEventListener("click",()=>{c.contentWindow&&u.run(c.contentWindow),c.focus()})});const y=t.querySelector(".demo__menu");if(y){y.addEventListener("click",u=>{u.target.closest("[data-action]")&&(y.open=!1)});const f=u=>{if(!y.isConnected){document.removeEventListener("click",f),document.removeEventListener("keydown",f);return}(u instanceof KeyboardEvent?u.key==="Escape":!y.contains(u.target))&&(y.open=!1)};document.addEventListener("click",f),document.addEventListener("keydown",f)}return($=t.querySelector('[data-act="reload"]'))==null||$.addEventListener("click",()=>{c.src=c.src}),(b=t.querySelector(".demo__actions a"))==null||b.addEventListener("click",f=>{var u;try{f.currentTarget.href=((u=c.contentWindow)==null?void 0:u.location.href)??a}catch{}}),t.__destroy=()=>{c.src="about:blank",window.clearInterval(m)},t}const ir=(e,t)=>(e.innerHTML="",e.appendChild(t),()=>{var a;return(a=t.__destroy)==null?void 0:a.call(t)}),yp=Oo.map(e=>({id:e.id,title:e.title,kind:"demo",section:e.section,badge:{text:"Demo",tone:"demo"},open:t=>ir(t,wp(e))})),xp=Do.map(e=>({id:e.id,title:e.title,kind:"animation",section:"Animations",badge:e.usedIn&&e.usedIn.length>1?{text:`${e.usedIn.length} games`,tone:e.tbd?"tbd":"ready",title:e.usedIn.join(" · ")}:{text:e.game,tone:e.tbd?"tbd":"ready"},open:t=>ir(t,vp(e))})),Zo=[...fp,...Vo,...Uo,...Mi,Gd,sc,vc,hc,kc,Rc,Xc,ip,up,...yp,...xp],kp=["Overview","Foundations","Components","Animations","Demos"],_p=kp.map(e=>({name:e,items:Zo.filter(t=>t.section===e)})).filter(e=>e.items.length>0),rr="sidebar:collapsed";function $p(){try{return new Set(JSON.parse(localStorage.getItem(rr)??"[]"))}catch{return new Set}}function Tp(e){try{localStorage.setItem(rr,JSON.stringify([...e]))}catch{}}function Sp(e){var n,l;const t=document.createElement("aside");t.className="sidebar",t.innerHTML=`
    <div class="sidebar__brand">
      <p class="sidebar__title">PlayAlong TV</p>
      <p class="sidebar__subtitle">Catalog</p>
    </div>
    <input class="sidebar__search" type="search" placeholder="Filter…" aria-label="Filter the catalog" />
    <nav class="sidebar__nav"></nav>
    <div class="sidebar__footer">
      <a class="sidebar__link" href="/playalong-inflight/lab/">
        <span>Redesign Lab</span><span class="sidebar__link-arrow" aria-hidden="true">→</span>
      </a>
      <a class="sidebar__link" href="/playalong-inflight/inflight/">
        <span>In-flight pitch</span><span class="sidebar__link-arrow" aria-hidden="true">→</span>
      </a>
    </div>
  `;const a=t.querySelector(".sidebar__nav"),o=$p(),r=[];function s(c,p,m,y){p.classList.toggle("is-collapsed",y),m.setAttribute("aria-expanded",String(!y)),y?o.add(c):o.delete(c),Tp(o)}for(const c of _p){const p=document.createElement("div");p.className="sidebar__group",p.innerHTML=`
      <button type="button" class="sidebar__group-title" aria-expanded="true">
        <span class="sidebar__chevron" aria-hidden="true"></span>
        <span class="sidebar__group-name">${c.name}</span>
        <span class="sidebar__group-count">${c.items.length}</span>
      </button>
      <div class="sidebar__group-body"><div class="sidebar__group-items"></div></div>
    `;const m=p.querySelector(".sidebar__group-title"),y=p.querySelector(".sidebar__group-items");m.addEventListener("click",()=>{s(c.name,p,m,!p.classList.contains("is-collapsed"))}),o.has(c.name)&&(p.classList.add("is-collapsed"),m.setAttribute("aria-expanded","false")),r.push({name:c.name,el:p,toggle:m});for(const h of c.items){const $=document.createElement("div");$.className="sidebar__item",$.dataset.id=h.id,$.dataset.search=`${h.title} ${h.section} ${((n=h.badge)==null?void 0:n.text)??""} ${((l=h.badge)==null?void 0:l.title)??""}`.toLowerCase();const b=h.badge;$.innerHTML=`
        <span class="sidebar__item-name">${h.title}</span>
        ${b?`<span class="sidebar__badge is-${b.tone??"ready"}"${b.title?` title="${b.title}"`:""}>${b.text}</span>`:""}
      `,$.addEventListener("click",()=>e(h.id)),y.appendChild($)}a.appendChild(p)}const i=t.querySelector(".sidebar__search");i.addEventListener("input",()=>{const c=i.value.trim().toLowerCase();for(const p of r){let m=0;p.el.querySelectorAll(".sidebar__item").forEach(y=>{const h=!c||(y.dataset.search??"").includes(c);y.hidden=!h,h&&m++}),p.el.hidden=m===0,c&&m>0&&p.el.classList.contains("is-collapsed")&&s(p.name,p.el,p.toggle,!1)}});function d(c){t.querySelectorAll(".sidebar__item").forEach(y=>{y.classList.toggle("is-active",y.dataset.id===c)});const p=t.querySelector(".sidebar__item.is-active"),m=r.find(y=>y.el.contains(p));m&&m.el.classList.contains("is-collapsed")&&s(m.name,m.el,m.toggle,!1)}return{root:t,setActive:d}}`${location.pathname}/`=="/playalong-inflight/"&&location.replace(`/playalong-inflight/${location.search}${location.hash}`);const nr=new URLSearchParams(location.search);nr.has("embed")&&document.documentElement.classList.add("is-embed");nr.get("theme")==="midnight"&&document.documentElement.classList.add("is-midnight");function Cp(){const e=document.getElementById("app");if(!e)return;e.className="app",e.innerHTML="";const t=document.createElement("main");t.className="main";let a=null;function o(s){const[i,d]=s.split("~"),n=Zo.find(l=>l.id===i);n&&(a==null||a(),a=n.open(t,d),r.setActive(i),location.hash.replace(/^#/,"")!==s&&(location.hash=s))}const r=Sp(o);e.appendChild(r.root),e.appendChild(t),o(location.hash.replace(/^#/,"")||Zo[0].id),window.addEventListener("hashchange",()=>{const s=location.hash.replace(/^#/,"");s&&o(s)})}Cp();
