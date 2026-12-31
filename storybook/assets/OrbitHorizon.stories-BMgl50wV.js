import{j as c}from"./jsx-runtime-Cf8x2fCZ.js";import{r as C}from"./index-G8LIXM5I.js";import{C as d,T as r,t as z,p as H,a as L}from"./model-BpJtA0df.js";import{O as v}from"./OrbitHorizon-Bc1vJtO-.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./tokens-D1N212UR.js";const P=t=>z(H(L(),t)),s=(t,e,i,j,k,E=!1)=>({id:t,title:e,due:P(i),pri:j,blocked:E,...k}),_=[s("a","สรุปผลงานประจำเดือน",-1,1,r.internal,!0),s("b","ตั้งค่า Storybook",0,2,d.mint),s("c","ส่งแบบหน้า Login",1,1,d.pink),s("d","ทำหน้า Checkout",4,2,r.client),s("e","จองตั๋วกลับบ้าน",6,3,r.personal),s("f","อ่านบทที่ 4",9,2,r.personal),s("g","ทำแบบฝึกหัด",13,2,r.personal)],K={title:"Jotty/OrbitHorizon",component:v,tags:["autodocs"],args:{planets:_},parameters:{layout:"padded",docs:{story:{inline:!1,height:"520px"},description:{component:"Half-circle orbit. The **sun** on the bottom edge is today. **Distance** from the sun = time to deadline (rings: 1 day, 3 days, 7 days, 2+ weeks); overdue planets hug the sun. **Size** = priority. **Colour** = task colour or project type. Orange ring = overdue, dashed gold ring = blocked. Planets drift slowly back and forth; drift pauses on hover/focus and is off with `prefers-reduced-motion`. Overlaps are solved by sliding along the orbit only, so the distance always stays true. Labels pick right/left/below/above and hide when there is no room (the selected one always shows). Each planet is a focusable button: Enter/Space selects."}}},decorators:[t=>c.jsx("div",{style:{maxWidth:900},children:c.jsx(t,{})})]},o={render:t=>{const[e,i]=C.useState(null);return c.jsx(v,{...t,selectedId:e,onSelect:i})}},a={name:"Still (no drift)",args:{still:!0}},n={args:{planets:Array.from({length:24},(t,e)=>s("x"+e,`งานที่ ${e+1}`,e%8-1,e%3+1,Object.values(d)[e%7],e%9===0))}},l={args:{planets:[],status:"ยังไม่มีงานที่มีวันส่ง"}};var p,u,m;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: a => {
    const [sel, setSel] = useState<string | null>(null);
    return <OrbitHorizon {...a} selectedId={sel} onSelect={setSel} />;
  }
}`,...(m=(u=o.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var g,f,h;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Still (no drift)',
  args: {
    still: true
  }
}`,...(h=(f=a.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var y,S,b;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    planets: Array.from({
      length: 24
    }, (_, i) => P('x' + i, \`งานที่ \${i + 1}\`, i % 8 - 1, i % 3 + 1 as 1 | 2 | 3, Object.values(COLORS)[i % 7], i % 9 === 0))
  }
}`,...(b=(S=n.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var O,x,w;l.parameters={...l.parameters,docs:{...(O=l.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    planets: [],
    status: 'ยังไม่มีงานที่มีวันส่ง'
  }
}`,...(w=(x=l.parameters)==null?void 0:x.docs)==null?void 0:w.source}}};const W=["Default","Still","Crowded","Empty"];export{n as Crowded,o as Default,l as Empty,a as Still,W as __namedExportsOrder,K as default};
