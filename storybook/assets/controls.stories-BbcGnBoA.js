import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as T}from"./index-G8LIXM5I.js";import{C as k,K as d,P as G,T as S,a as t}from"./kbd-CLwfw20F.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-CGsYmUju.js";import"./index-BwXU57zR.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-B9jhUeqP.js";import"./utils-CXiv4qGh.js";const $={title:"UI/Controls",tags:["autodocs"],parameters:{docs:{description:{component:"Radix-based primitives, same as shadcn/ui: `ToggleGroup` (filter tabs, arrow keys move), `Checkbox` (round task check), `Progress` (takes the project colour), plus `Kbd`."}}}},s={name:"ToggleGroup · filter tabs",render:()=>{const[r,o]=T.useState("today");return e.jsxs(S,{type:"single","aria-label":"กรองงาน",value:r,onValueChange:a=>a&&o(a),children:[e.jsx(t,{value:"today",children:"วันนี้ 3"}),e.jsx(t,{value:"wait",children:"รอตาม 4"}),e.jsx(t,{value:"all",children:"ทั้งหมด"}),e.jsx(t,{value:"done",children:"เสร็จแล้ว"})]})}},n={name:"Checkbox",render:()=>{const[r,o]=T.useState(!0);return e.jsxs("label",{style:{display:"flex",gap:10,alignItems:"center"},children:[e.jsx(k,{checked:r,onCheckedChange:a=>o(a===!0)}),"รีวิวหน้าจอเข้าสู่ระบบ"]})}},l={name:"Progress",render:()=>e.jsx("div",{style:{maxWidth:300},children:[["var(--project-blue-dot)",65],["var(--project-violet-dot)",45],["var(--project-green-dot)",100]].map(([r,o])=>e.jsx(G,{value:o,color:r,"aria-label":`${o}%`},r))})},c={name:"Kbd",render:()=>e.jsxs("p",{children:["กด ",e.jsx(d,{children:"N"})," เพื่อจดโน้ต · ",e.jsx(d,{children:"Esc"})," เพื่อปิด"]})};var p,u,m;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'ToggleGroup · filter tabs',
  render: () => {
    const [v, setV] = useState('today');
    return <ToggleGroup type="single" aria-label="กรองงาน" value={v} onValueChange={x => x && setV(x)}><ToggleGroupItem value="today">วันนี้ 3</ToggleGroupItem><ToggleGroupItem value="wait">รอตาม 4</ToggleGroupItem><ToggleGroupItem value="all">ทั้งหมด</ToggleGroupItem><ToggleGroupItem value="done">เสร็จแล้ว</ToggleGroupItem></ToggleGroup>;
  }
}`,...(m=(u=s.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var i,g,b;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Checkbox',
  render: () => {
    const [c, setC] = useState(true);
    return <label style={{
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }}><Checkbox checked={c} onCheckedChange={x => setC(x === true)} />รีวิวหน้าจอเข้าสู่ระบบ</label>;
  }
}`,...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var x,h,v;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Progress',
  render: () => <div style={{
    maxWidth: 300
  }}>{[['var(--project-blue-dot)', 65], ['var(--project-violet-dot)', 45], ['var(--project-green-dot)', 100]].map(([c, v]) => <Progress key={c} value={v as number} color={c as string} aria-label={\`\${v}%\`} />)}</div>
}`,...(v=(h=l.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var j,y,C;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Kbd',
  render: () => <p>กด <Kbd>N</Kbd> เพื่อจดโน้ต · <Kbd>Esc</Kbd> เพื่อปิด</p>
}`,...(C=(y=c.parameters)==null?void 0:y.docs)==null?void 0:C.source}}};const O=["Tabs","CheckboxStory","ProgressStory","KbdStory"];export{n as CheckboxStory,c as KbdStory,l as ProgressStory,s as Tabs,O as __namedExportsOrder,$ as default};
