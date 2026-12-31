import{j as i}from"./jsx-runtime-Cf8x2fCZ.js";import{useMDXComponents as r}from"./react-h3OAy68V.js";import{M as a}from"./index-BBLgkaxt.js";import{t}from"./tokens-D1N212UR.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-D4HNntU8.js";import"./index-CWEPZhgD.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function d(n){const e={code:"code",div:"div",h1:"h1",h2:"h2",i:"i",li:"li",p:"p",span:"span",ul:"ul",...r(),...n.components};return i.jsxs(i.Fragment,{children:[i.jsx(a,{title:"Foundations/Spacing & Radius"}),`
`,i.jsx(e.h1,{id:"spacing--radius",children:"Spacing & Radius"}),`
`,i.jsx(e.h2,{id:"spacing--4px-grid",children:"Spacing — 4px grid"}),`
`,i.jsx("div",{style:{display:"grid",gap:8},children:["1","2","3","4","5","6","8"].map(s=>i.jsxs(e.div,{style:{display:"flex",alignItems:"center",gap:12},children:[i.jsxs(e.code,{style:{width:90},children:["--space-",s]}),i.jsx(e.span,{style:{width:48},children:t[`primitive.space.${s}`]}),i.jsx(e.i,{style:{display:"block",height:16,width:t[`primitive.space.${s}`],background:"#3ddc97",borderRadius:4}})]},s))}),`
`,i.jsx(e.h2,{id:"radius",children:"Radius"}),`
`,i.jsxs(e.p,{children:["Like shadcn/ui there is one base radius (",i.jsx(e.code,{children:"--radius-base"}),", 16px) and derived roles. Orbit is rounder than shadcn's default to feel friendly."]}),`
`,i.jsx("div",{style:{display:"flex",gap:16,flexWrap:"wrap"},children:[["sm","kbd"],["md","inputs, rows (= base)"],["lg","pots, empty states"],["xl","cards, orbit (= card)"],["pill","buttons, chips (= control)"]].map(([s,o])=>i.jsxs(e.div,{style:{textAlign:"center"},children:[i.jsx(e.div,{style:{width:96,height:64,background:"#262626",border:"1px solid #2e2e2e",borderRadius:t[`primitive.radius.${s}`]}}),i.jsxs(e.code,{children:["--radius-",s]}),i.jsxs(e.div,{style:{fontSize:12.8,color:"#a3a3a0"},children:[t[`primitive.radius.${s}`]," · ",o]})]},s))}),`
`,i.jsx(e.h2,{id:"sizes",children:"Sizes"}),`
`,i.jsxs(e.p,{children:[`| Token | Value | Use |
| --- | --- | --- |
| `,i.jsx(e.code,{children:"--button-height"}),` | 44px | default button, minimum touch target |
| `,i.jsx(e.code,{children:"--button-height-sm"}),` | 36px | small buttons |
| `,i.jsx(e.code,{children:"--button-height-lg"}),` | 56px | capture bar, primary mode buttons |
| `,i.jsx(e.code,{children:"--input-height"}),` | 48px | inputs |
| `,i.jsx(e.code,{children:"--card-padding"}),` | 18px | cards |
| `,i.jsx(e.code,{children:"--orbit-aspect"})," | 2 | half-circle orbit (16:10 on mobile) |"]}),`
`,i.jsx(e.h2,{id:"layout",children:"Layout"}),`
`,i.jsxs(e.ul,{children:[`
`,i.jsxs(e.li,{children:["Desktop: main column + side column ",i.jsx(e.code,{children:"minmax(300px, 380px)"}),", gap 12px, page gutter ",i.jsx(e.code,{children:"max(2vw, 16px)"}),"."]}),`
`,i.jsx(e.li,{children:"≤ 760px: one column, garden shows 2 pots per row, the task detail becomes a bottom sheet."}),`
`]})]})}function w(n={}){const{wrapper:e}={...r(),...n.components};return e?i.jsx(e,{...n,children:i.jsx(d,{...n})}):d(n)}export{w as default};
