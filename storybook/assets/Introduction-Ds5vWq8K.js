import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{useMDXComponents as i}from"./react-h3OAy68V.js";import{M as r}from"./index-BxwN6zUM.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-DtxjuiCV.js";import"./index-CWEPZhgD.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function o(s){const n={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...i(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Introduction"}),`
`,e.jsx(n.h1,{id:"orbit-design-system",children:"Orbit Design System"}),`
`,e.jsxs(n.p,{children:["The design system behind ",e.jsx(n.strong,{children:"Orbitrack"}),`, a personal project manager that is fun to look at and fast to use.
Tasks are planets that orbit closer to the sun (today) as their deadline gets near. Projects are space plants that grow as work gets done.`]}),`
`,e.jsx(n.h2,{id:"built-on-shadcnui-conventions",children:"Built on shadcn/ui conventions"}),`
`,e.jsxs(n.p,{children:[`| shadcn/ui idea | How Orbit uses it |
| --- | --- |
| Semantic tokens in pairs: `,e.jsx(n.code,{children:"background/foreground"}),", ",e.jsx(n.code,{children:"primary"}),", ",e.jsx(n.code,{children:"secondary"}),", ",e.jsx(n.code,{children:"muted"}),", ",e.jsx(n.code,{children:"accent"}),", ",e.jsx(n.code,{children:"destructive"}),", ",e.jsx(n.code,{children:"border"}),", ",e.jsx(n.code,{children:"input"}),", ",e.jsx(n.code,{children:"ring"}),", ",e.jsx(n.code,{children:"radius"})," | Same names, as CSS variables generated from ",e.jsx(n.code,{children:"tokens/tokens.json"}),". Orbit adds ",e.jsx(n.code,{children:"brand"})," (the sun), ",e.jsx(n.code,{children:"success"}),", ",e.jsx(n.code,{children:"warning"}),", ",e.jsx(n.code,{children:"stage"}),", ",e.jsx(n.code,{children:"project.*"}),", ",e.jsx(n.code,{children:"planet.*"}),` |
| Components you own, in `,e.jsx(n.code,{children:"components/ui"})," | ",e.jsx(n.code,{children:"button, badge, card, input, label, checkbox, toggle-group, progress, dialog, toast, kbd"}),` |
| `,e.jsx(n.code,{children:"cva"})," variants + ",e.jsx(n.code,{children:"cn()"})," + ",e.jsx(n.code,{children:"forwardRef"})," + ",e.jsx(n.code,{children:"asChild"})," | Same API: ",e.jsx(n.code,{children:'<Button variant="outline" size="lg">'}),` |
| Radix primitives for behaviour and a11y | Dialog, Checkbox, ToggleGroup, Progress, Label, Slot |
| Product components composed from `,e.jsx(n.code,{children:"ui"})," | ",e.jsx(n.code,{children:"components/orbit"}),": PlantPot, OrbitHorizon, SeedCard, TaskRow … |"]}),`
`,e.jsxs(n.p,{children:["Styling is plain CSS that reads the token variables (no Tailwind), so every value in a component traces back to ",e.jsx(n.code,{children:"tokens.json"}),"."]}),`
`,e.jsx(n.h2,{id:"principles",children:"Principles"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Capture in one line."})," Quick note parses Thai: ",e.jsx(n.code,{children:"#project !สูง ศุกร์หน้า"}),". Detail is optional (Backlog)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Show time as space."})," Distance from the sun = time to deadline. You see what is urgent without reading."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Progress you can feel."})," A project's plant grows with % done and wilts after 7 quiet days."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Calm, not noisy."})," Motion is slow drift, it pauses on hover and stops for reduced-motion."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Bold and friendly."}),' Dark base, heavy type, pill buttons, big rounded cards, short Thai copy that says "คุณ".']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Every action can be undone."})," Toasts offer undo; done tasks can be restored."]}),`
`]}),`
`,e.jsx(n.h2,{id:"layers",children:"Layers"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Foundations"}),": colours, type, spacing & radius, motion, the token file."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"UI"}),": generic shadcn-style components."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Orbit"}),": product components."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Patterns"}),": the full app."]}),`
`]})]})}function b(s={}){const{wrapper:n}={...i(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(o,{...s})}):o(s)}export{b as default};
