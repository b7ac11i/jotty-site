import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as j}from"./dist-DH-M5T-F.js";import{L,a as n,b as h,M as k,S as I}from"./parts-B9TzzzYi.js";import{I as S,a as M}from"./icons-BFj-jtrb.js";import"./index-yBjzXJbu.js";import"./utils-CXiv4qGh.js";import"./button-ClDSUXwV.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-CGsYmUju.js";import"./index-Ba07GnqA.js";import"./badge-DWT71VUw.js";import"./card-C2SY4k3O.js";import"./label-BD_75ygN.js";import"./index-B9jhUeqP.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./kbd-CLwfw20F.js";import"./index-BwXU57zR.js";import"./toast-BqjrhRTM.js";const P={title:"Jotty/Brand",component:L,tags:["autodocs"],args:{onHome:j()},parameters:{docs:{description:{component:"The logo is always a way home: clicking it opens the วันนี้ page (`onHome`, or `href` for a link). Illustrations use fixed `--illustration-*` tokens, so they look the same on every surface. All drawings are decorative (`aria-hidden`)."}}}},r={name:"Logo (home button)"},o={name:"Mark, mascot, sun",render:()=>e.jsxs("div",{style:{display:"flex",gap:32,alignItems:"center"},children:[e.jsx(h,{size:56}),e.jsx(k,{}),e.jsx(I,{size:56})]})},a={render:()=>e.jsxs("div",{style:{display:"grid",gap:12,width:400},children:[e.jsx(n,{palette:"blue"}),e.jsx(n,{palette:"violet",sunLeft:!0}),e.jsx(n,{palette:"green"})]})},s={render:()=>e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:20},children:Object.keys(S).map(t=>e.jsxs("span",{style:{display:"grid",justifyItems:"center",gap:6,fontSize:"var(--text-caption)",color:"var(--color-muted-foreground)"},children:[e.jsx(M,{name:t,size:24,style:{color:"var(--color-foreground)"}}),t]},t))})};var i,p,c;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Logo (home button)'
}`,...(c=(p=r.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var d,m,l;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Mark, mascot, sun',
  render: () => <div style={{
    display: 'flex',
    gap: 32,
    alignItems: 'center'
  }}><LogoMark size={56} /><Mascot /><SunFace size={56} /></div>
}`,...(l=(m=o.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var u,g,y;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: 12,
    width: 400
  }}><Landscape palette="blue" /><Landscape palette="violet" sunLeft /><Landscape palette="green" /></div>
}`,...(y=(g=a.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var f,x,v;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 20
  }}>{(Object.keys(ICONS) as IconName[]).map(n => <span key={n} style={{
      display: 'grid',
      justifyItems: 'center',
      gap: 6,
      fontSize: 'var(--text-caption)',
      color: 'var(--color-muted-foreground)'
    }}><Icon name={n} size={24} style={{
        color: 'var(--color-foreground)'
      }} />{n}</span>)}</div>
}`,...(v=(x=s.parameters)==null?void 0:x.docs)==null?void 0:v.source}}};const Q=["LogoButton","Marks","Landscapes","Icons"];export{s as Icons,a as Landscapes,r as LogoButton,o as Marks,Q as __namedExportsOrder,P as default};
