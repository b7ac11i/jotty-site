import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as f}from"./index-G8LIXM5I.js";import{fn as h}from"./dist-DH-M5T-F.js";import{t as H,p as J,a as L}from"./model-BpJtA0df.js";import{P as Q,C as X,D as Y,T as x,a as t,b as j,S as Z,c as s,V as $}from"./ProjectRow-HVkj2D_5.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./tokens-D1N212UR.js";import"./toggle-group-_9_MyVxT.js";import"./index-CGsYmUju.js";import"./index-D-TikVFo.js";import"./index-DGV4F8MB.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-B9jhUeqP.js";import"./utils-Di0XqhyI.js";import"./input-CCpCESSk.js";import"./badge-COdMVhm0.js";import"./index-BmQwk0Uf.js";import"./progress-B6n5lhtk.js";const Pe={title:"Orbit/Parts",tags:["autodocs"],parameters:{docs:{description:{component:"Smaller building blocks of Orbitrack, composed from the UI layer."}}}},C=r=>H(J(L(),r)),o={render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 150px)",gap:8},children:[e.jsx(s,{value:3,label:"ต้องทำวันนี้"}),e.jsx(s,{value:1,label:"เลยกำหนด",hot:!0}),e.jsx(s,{value:2,label:"เมล็ดรอคัด"}),e.jsx(s,{value:5,label:"เสร็จวันนี้"})]})},d={name:"ParsedChip (capture preview)",render:()=>e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx(t,{children:"ส่งแบบ"}),e.jsx(t,{kind:"project",children:"#ลูกค้าA · โปรเจกต์ใหม่"}),e.jsx(t,{dot:"#a8236f",children:"ชมพู"}),e.jsx(t,{kind:"priority",children:"สูง"}),e.jsx(t,{kind:"date",children:"ศ. 1 ม.ค. · อีก 1 วัน"}),e.jsx(t,{kind:"seed",children:"ไม่มีวันส่ง · ลง Seed tray"})]})},n={name:"PlanetColorPicker",render:()=>{const[r,a]=f.useState("");return e.jsxs(e.Fragment,{children:[e.jsx(Q,{value:r,onChange:a}),e.jsxs("p",{className:"ot-muted",children:["เลือก: ",r||"อัตโนมัติ (ตามประเภทโปรเจกต์)"]})]})}},i={name:"Checklist",render:()=>{const[r,a]=f.useState([{t:"ส่งออกรายวันได้",ok:!0},{t:"ส่งออกรายเดือนได้",ok:!1}]);return e.jsx("div",{style:{maxWidth:360},children:e.jsx(X,{items:r,onChange:a})})}},c={name:"ViewSwitcher",render:()=>{const[r,a]=f.useState("project");return e.jsx($,{value:r,project:"เว็บร้านกาแฟ",onChange:a})}},p={name:"TaskRow",render:()=>e.jsxs("div",{style:{maxWidth:520,display:"grid",gap:6},children:[e.jsx(x,{title:"สรุปผลงานประจำเดือน",due:C(-1),dot:"#6a4fd1"}),e.jsx(x,{title:"ตั้งค่า Storybook",due:C(0),dot:"#0d7552",selected:!0}),e.jsx(x,{title:"ทำหน้า Checkout",due:C(4),dot:"#2f6fd6"})]})},ee={id:"s",title:"ปุ่มส่งออก PDF",project:"เว็บร้านกาแฟ",pri:2,due:"",done:!1,doneAt:"",blocked:!1,blockNote:"",createdAt:"",kind:"backlog",size:"M",dod:[{t:"a",ok:!0},{t:"b",ok:!1}],remark:"รอโลโก้"},l={name:"SeedCard",render:()=>e.jsx("div",{style:{maxWidth:380},children:e.jsx(Z,{task:ee,dot:"#2f6fd6",onPlant:h(),onDiscard:h(),onOpen:h()})})},m={name:"DoneRow",render:()=>e.jsx("div",{style:{maxWidth:380},children:e.jsx(Y,{title:"ต่อประกันรถ",doneAt:new Date().toISOString(),project:"ส่วนตัว",dot:"#8a8fbf",onRestore:h()})})},u={name:"ProjectRow",render:()=>e.jsxs("div",{style:{maxWidth:380,display:"grid",gap:6},children:[e.jsx(j,{name:"รายงานผู้บริหาร",type:"internal",pct:67,total:3,open:1,late:1,current:!0}),e.jsx(j,{name:"โปรเจกต์ใหม่",type:"none",pct:0,total:0,open:0}),e.jsx(j,{name:"ไม่มีโปรเจกต์",type:"none",pct:0,total:1,open:1,canType:!1})]})};var k,S,P;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 150px)',
    gap: 8
  }}><StatTile value={3} label="ต้องทำวันนี้" /><StatTile value={1} label="เลยกำหนด" hot /><StatTile value={2} label="เมล็ดรอคัด" /><StatTile value={5} label="เสร็จวันนี้" /></div>
}`,...(P=(S=o.parameters)==null?void 0:S.docs)==null?void 0:P.source}}};var v,y,g;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'ParsedChip (capture preview)',
  render: () => <div style={{
    display: 'flex',
    gap: 6,
    flexWrap: 'wrap'
  }}><ParsedChip>ส่งแบบ</ParsedChip><ParsedChip kind="project">#ลูกค้าA · โปรเจกต์ใหม่</ParsedChip><ParsedChip dot="#a8236f">ชมพู</ParsedChip><ParsedChip kind="priority">สูง</ParsedChip><ParsedChip kind="date">ศ. 1 ม.ค. · อีก 1 วัน</ParsedChip><ParsedChip kind="seed">ไม่มีวันส่ง · ลง Seed tray</ParsedChip></div>
}`,...(g=(y=d.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var w,b,R;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'PlanetColorPicker',
  render: () => {
    const [c, setC] = useState<PlanetColor | ''>('');
    return <><PlanetColorPicker value={c} onChange={setC} /><p className="ot-muted">เลือก: {c || 'อัตโนมัติ (ตามประเภทโปรเจกต์)'}</p></>;
  }
}`,...(R=(b=n.parameters)==null?void 0:b.docs)==null?void 0:R.source}}};var T,D,W;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Checklist',
  render: () => {
    const [i, setI] = useState<Check[]>([{
      t: 'ส่งออกรายวันได้',
      ok: true
    }, {
      t: 'ส่งออกรายเดือนได้',
      ok: false
    }]);
    return <div style={{
      maxWidth: 360
    }}><Checklist items={i} onChange={setI} /></div>;
  }
}`,...(W=(D=i.parameters)==null?void 0:D.docs)==null?void 0:W.source}}};var V,O,A;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'ViewSwitcher',
  render: () => {
    const [v, setV] = useState<'overview' | 'today' | 'project'>('project');
    return <ViewSwitcher value={v} project="เว็บร้านกาแฟ" onChange={setV} />;
  }
}`,...(A=(O=c.parameters)==null?void 0:O.docs)==null?void 0:A.source}}};var I,N,E;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'TaskRow',
  render: () => <div style={{
    maxWidth: 520,
    display: 'grid',
    gap: 6
  }}><TaskRow title="สรุปผลงานประจำเดือน" due={d(-1)} dot="#6a4fd1" /><TaskRow title="ตั้งค่า Storybook" due={d(0)} dot="#0d7552" selected /><TaskRow title="ทำหน้า Checkout" due={d(4)} dot="#2f6fd6" /></div>
}`,...(E=(N=p.parameters)==null?void 0:N.docs)==null?void 0:E.source}}};var F,_,z;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'SeedCard',
  render: () => <div style={{
    maxWidth: 380
  }}><SeedCard task={seed} dot="#2f6fd6" onPlant={fn()} onDiscard={fn()} onOpen={fn()} /></div>
}`,...(z=(_=l.parameters)==null?void 0:_.docs)==null?void 0:z.source}}};var K,M,U;m.parameters={...m.parameters,docs:{...(K=m.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'DoneRow',
  render: () => <div style={{
    maxWidth: 380
  }}><DoneRow title="ต่อประกันรถ" doneAt={new Date().toISOString()} project="ส่วนตัว" dot="#8a8fbf" onRestore={fn()} /></div>
}`,...(U=(M=m.parameters)==null?void 0:M.docs)==null?void 0:U.source}}};var q,B,G;u.parameters={...u.parameters,docs:{...(q=u.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'ProjectRow',
  render: () => <div style={{
    maxWidth: 380,
    display: 'grid',
    gap: 6
  }}><ProjectRow name="รายงานผู้บริหาร" type="internal" pct={67} total={3} open={1} late={1} current /><ProjectRow name="โปรเจกต์ใหม่" type="none" pct={0} total={0} open={0} /><ProjectRow name="ไม่มีโปรเจกต์" type="none" pct={0} total={1} open={1} canType={false} /></div>
}`,...(G=(B=u.parameters)==null?void 0:B.docs)==null?void 0:G.source}}};const ve=["StatTiles","ParsedChips","ColorPicker","DefinitionOfDone","Views","NextRows","Seed","Done","Projects"];export{n as ColorPicker,i as DefinitionOfDone,m as Done,p as NextRows,d as ParsedChips,u as Projects,l as Seed,o as StatTiles,c as Views,ve as __namedExportsOrder,Pe as default};
