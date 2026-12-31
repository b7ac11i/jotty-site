import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as X}from"./dist-DH-M5T-F.js";import{P as _,S as m}from"./PlantPot-DphYC9y2.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./model-BpJtA0df.js";import"./tokens-D1N212UR.js";import"./badge-DA_CkEzb.js";import"./index-BmQwk0Uf.js";import"./utils-Di0XqhyI.js";import"./progress-B6n5lhtk.js";import"./index-D-TikVFo.js";import"./index-B9jhUeqP.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-CGsYmUju.js";const L=Date.now(),U=e=>new Date(L-e*864e5).toISOString(),ne={title:"Jotty/PlantPot",component:_,tags:["autodocs"],args:{name:"เว็บร้านกาแฟ",type:"client",total:8,done:3,open:5,pct:38,next:"",lastActivity:U(1),now:L,onOpen:X()},argTypes:{type:{control:"select",options:["client","internal","personal","none"]},pct:{control:{type:"range",min:0,max:100}}},decorators:[e=>t.jsx("div",{style:{width:200,minWidth:200,flex:"none"},children:t.jsx(e,{})})],parameters:{docs:{story:{inline:!1,height:"340px"},description:{component:'One project = one potted space plant on the overview shelf. **Growth** follows % done: ดินว่าง (no tasks) → เมล็ด (<20%) → ต้นอ่อน (<60%) → ต้นโต (<100%) → ออกดอก (100%). **Pot colour** = project type. **Wilting** (gold drooping leaves, dashed border, "เหี่ยว") = open work but no change for 7 days. Badges show late and blocked counts. The whole pot is one button with a full spoken summary.'}}}},n={name:"0 · ดินว่าง",args:{name:"โปรเจกต์ใหม่",type:"internal",total:0,done:0,open:0,pct:0}},o={name:"1 · เมล็ด",args:{total:6,done:0,open:6,pct:0}},a={name:"2 · ต้นอ่อน",args:{total:4,done:1,open:3,pct:25}},r={name:"3 · ต้นโต",args:{name:"Design System",type:"internal",total:4,done:3,open:1,pct:75}},s={name:"4 · ออกดอก",args:{name:"ย้ายบ้าน",type:"personal",total:3,done:3,open:0,pct:100}},p={args:{name:"รายงานผู้บริหาร",type:"internal",total:3,done:2,open:1,pct:67,late:1,blocked:1}},c={args:{name:"คอร์ส UX",type:"personal",total:2,done:0,open:2,pct:0,lastActivity:U(12)}},l={decorators:[],parameters:{docs:{story:{height:"360px"}}},render:()=>t.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(5, 120px)",gap:12},children:[[0,1,2,3,4].map(e=>t.jsx(m,{stage:e,type:["internal","client","client","internal","personal"][e]},e)),[1,2,3].map(e=>t.jsx(m,{stage:e,type:"personal",dry:!0},"d"+e))]})};var i,d,g;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: '0 · ดินว่าง',
  args: {
    name: 'โปรเจกต์ใหม่',
    type: 'internal',
    total: 0,
    done: 0,
    open: 0,
    pct: 0
  }
}`,...(g=(d=n.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var y,u,S;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: '1 · เมล็ด',
  args: {
    total: 6,
    done: 0,
    open: 6,
    pct: 0
  }
}`,...(S=(u=o.parameters)==null?void 0:u.docs)==null?void 0:S.source}}};var h,x,w;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: '2 · ต้นอ่อน',
  args: {
    total: 4,
    done: 1,
    open: 3,
    pct: 25
  }
}`,...(w=(x=a.parameters)==null?void 0:x.docs)==null?void 0:w.source}}};var f,k,v;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: '3 · ต้นโต',
  args: {
    name: 'Design System',
    type: 'internal',
    total: 4,
    done: 3,
    open: 1,
    pct: 75
  }
}`,...(v=(k=r.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var j,P,A;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: '4 · ออกดอก',
  args: {
    name: 'ย้ายบ้าน',
    type: 'personal',
    total: 3,
    done: 3,
    open: 0,
    pct: 100
  }
}`,...(A=(P=s.parameters)==null?void 0:P.docs)==null?void 0:A.source}}};var b,B,D;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    name: 'รายงานผู้บริหาร',
    type: 'internal',
    total: 3,
    done: 2,
    open: 1,
    pct: 67,
    late: 1,
    blocked: 1
  }
}`,...(D=(B=p.parameters)==null?void 0:B.docs)==null?void 0:D.source}}};var E,O,T;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    name: 'คอร์ส UX',
    type: 'personal',
    total: 2,
    done: 0,
    open: 2,
    pct: 0,
    lastActivity: ago(12)
  }
}`,...(T=(O=c.parameters)==null?void 0:O.docs)==null?void 0:T.source}}};var W,G,C;l.parameters={...l.parameters,docs:{...(W=l.parameters)==null?void 0:W.docs,source:{originalSource:`{
  decorators: [],
  parameters: {
    docs: {
      story: {
        height: '360px'
      }
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 120px)',
    gap: 12
  }}>
      {([0, 1, 2, 3, 4] as const).map(s => <SpacePlant key={s} stage={s} type={(['internal', 'client', 'client', 'internal', 'personal'] as const)[s]} />)}
      {([1, 2, 3] as const).map(s => <SpacePlant key={'d' + s} stage={s} type="personal" dry />)}
    </div>
}`,...(C=(G=l.parameters)==null?void 0:G.docs)==null?void 0:C.source}}};const oe=["EmptySoil","Seed","Sprout","Grown","Bloom","LateAndBlocked","Wilting","AllStages"];export{l as AllStages,s as Bloom,n as EmptySoil,r as Grown,p as LateAndBlocked,o as Seed,a as Sprout,c as Wilting,oe as __namedExportsOrder,ne as default};
