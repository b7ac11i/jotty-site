import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as m}from"./index-G8LIXM5I.js";import{C as V,T as K,a as o}from"./toggle-group-_9_MyVxT.js";import{P as f}from"./progress-B6n5lhtk.js";import{K as d}from"./kbd-C0mcjVEq.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-CGsYmUju.js";import"./index-D-TikVFo.js";import"./index-DGV4F8MB.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-B9jhUeqP.js";import"./utils-Di0XqhyI.js";const q={title:"UI/Controls",tags:["autodocs"],parameters:{docs:{description:{component:"Radix-based primitives, same as shadcn/ui: `ToggleGroup` (segmented control, arrow keys move), `Checkbox`, `Progress`, plus `Kbd`."}}}},t={name:"ToggleGroup · priority",render:()=>{const[r,s]=m.useState("2");return e.jsx("div",{style:{maxWidth:300},children:e.jsxs(K,{type:"single","aria-label":"ความสำคัญ",value:r,onValueChange:a=>a&&s(a),children:[e.jsx(o,{value:"1",children:"สูง"}),e.jsx(o,{value:"2",children:"กลาง"}),e.jsx(o,{value:"3",children:"ต่ำ"})]})})}},n={name:"ToggleGroup · optional size",render:()=>{const[r,s]=m.useState("");return e.jsxs("div",{style:{maxWidth:240},children:[e.jsxs(K,{type:"single","aria-label":"ขนาดงาน",value:r,onValueChange:s,children:[e.jsx(o,{value:"S",children:"S"}),e.jsx(o,{value:"M",children:"M"}),e.jsx(o,{value:"L",children:"L"})]}),e.jsxs("p",{className:"ot-muted",children:["กดซ้ำเพื่อล้างค่า · ค่าปัจจุบัน: ",r||"ไม่ระบุ"]})]})}},l={name:"Checkbox",render:()=>{const[r,s]=m.useState(!0);return e.jsxs("label",{style:{display:"flex",gap:10,alignItems:"center"},children:[e.jsx(V,{checked:r,onCheckedChange:a=>s(a===!0)}),"ส่งออกรายวันได้"]})}},c={name:"Progress",render:()=>e.jsx("div",{style:{maxWidth:300},children:[0,25,67,100].map(r=>e.jsx(f,{value:r,"aria-label":`${r}%`},r))})},i={name:"Kbd",render:()=>e.jsxs("p",{children:["กด ",e.jsx(d,{children:"N"})," เพื่อเปิด Quick note · ",e.jsx(d,{children:"Esc"})," เพื่อปิด"]})};var p,u,g;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'ToggleGroup · priority',
  render: () => {
    const [v, setV] = useState('2');
    return <div style={{
      maxWidth: 300
    }}><ToggleGroup type="single" aria-label="ความสำคัญ" value={v} onValueChange={x => x && setV(x)}><ToggleGroupItem value="1">สูง</ToggleGroupItem><ToggleGroupItem value="2">กลาง</ToggleGroupItem><ToggleGroupItem value="3">ต่ำ</ToggleGroupItem></ToggleGroup></div>;
  }
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var x,h,v;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'ToggleGroup · optional size',
  render: () => {
    const [v, setV] = useState('');
    return <div style={{
      maxWidth: 240
    }}><ToggleGroup type="single" aria-label="ขนาดงาน" value={v} onValueChange={setV}><ToggleGroupItem value="S">S</ToggleGroupItem><ToggleGroupItem value="M">M</ToggleGroupItem><ToggleGroupItem value="L">L</ToggleGroupItem></ToggleGroup><p className="ot-muted">กดซ้ำเพื่อล้างค่า · ค่าปัจจุบัน: {v || 'ไม่ระบุ'}</p></div>;
  }
}`,...(v=(h=n.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var b,S,y;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Checkbox',
  render: () => {
    const [c, setC] = useState(true);
    return <label style={{
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }}><Checkbox checked={c} onCheckedChange={x => setC(x === true)} />ส่งออกรายวันได้</label>;
  }
}`,...(y=(S=l.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var T,G,j;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Progress',
  render: () => <div style={{
    maxWidth: 300
  }}>{[0, 25, 67, 100].map(v => <Progress key={v} value={v} aria-label={\`\${v}%\`} />)}</div>
}`,...(j=(G=c.parameters)==null?void 0:G.docs)==null?void 0:j.source}}};var C,I,k;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Kbd',
  render: () => <p>กด <Kbd>N</Kbd> เพื่อเปิด Quick note · <Kbd>Esc</Kbd> เพื่อปิด</p>
}`,...(k=(I=i.parameters)==null?void 0:I.docs)==null?void 0:k.source}}};const A=["Segmented","SegmentedOptional","CheckboxStory","ProgressStory","KbdStory"];export{l as CheckboxStory,i as KbdStory,c as ProgressStory,t as Segmented,n as SegmentedOptional,A as __namedExportsOrder,q as default};
