import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{useMDXComponents as t}from"./react-h3OAy68V.js";import{M as i}from"./index-BxwN6zUM.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-DtxjuiCV.js";import"./index-CWEPZhgD.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function s(o){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...t(),...o.components};return n.jsxs(n.Fragment,{children:[n.jsx(i,{title:"Foundations/Motion"}),`
`,n.jsx(e.h1,{id:"motion",children:"Motion"}),`
`,n.jsx(e.p,{children:"Motion explains time and state. It is slow and calm, never decorative noise."}),`
`,n.jsxs(e.p,{children:[`| Token | Value | Use |
| --- | --- | --- |
| `,n.jsx(e.code,{children:"--duration-fast"}),` | 150ms | hover, colour changes |
| `,n.jsx(e.code,{children:"--duration-base"}),` | 200ms | dialogs, toasts, pot lift |
| `,n.jsx(e.code,{children:"--duration-slow"}),` | 450ms | progress bars, planet pop |
| `,n.jsx(e.code,{children:"--easing-standard"})," / ",n.jsx(e.code,{children:"--motion-ease"}),` | cubic-bezier(0.2, 0, 0, 1) | everything |
| `,n.jsx(e.code,{children:"--motion-drift-speed"})," | 0.25 | orbit drift (deg/s ÷ orbit fraction): inner orbits move faster |"]}),`
`,n.jsx(e.h2,{id:"patterns",children:"Patterns"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Drift"}),": planets glide back and forth across the sky. Pauses while the pointer or focus is inside the orbit."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Sway / glow"}),": plants sway ±2.5° over 6s; glowing buds pulse over 2.8s."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Enter"}),": toasts slide up 12px, dialogs scale from 0.97."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Reduced motion"}),": with ",n.jsx(e.code,{children:"prefers-reduced-motion: reduce"})," all animation and drift stop; layout is still correct."]}),`
`]})]})}function g(o={}){const{wrapper:e}={...t(),...o.components};return e?n.jsx(e,{...o,children:n.jsx(s,{...o})}):s(o)}export{g as default};
