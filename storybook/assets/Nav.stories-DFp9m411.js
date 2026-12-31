import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{r as h}from"./index-G8LIXM5I.js";import{T as d,P as v,S as j,c as N}from"./parts-B9TzzzYi.js";import{B as r}from"./button-ClDSUXwV.js";import{B as S}from"./badge-DWT71VUw.js";import"./card-C2SY4k3O.js";import"./label-BD_75ygN.js";import"./kbd-CLwfw20F.js";import"./toast-BqjrhRTM.js";import{a}from"./icons-BFj-jtrb.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./utils-CXiv4qGh.js";import"./index-CGsYmUju.js";import"./index-Ba07GnqA.js";import"./index-B9jhUeqP.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-BwXU57zR.js";const l=[{id:"today",label:"วันนี้",icon:"home"},{id:"projects",label:"โปรเจกต์",icon:"folder"},{id:"notes",label:"โน้ต",icon:"note"},{id:"reports",label:"รายงาน",icon:"report"}],J={title:"Jotty/Navigation",component:d,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:'`TopNav`: logo (always goes to วันนี้), pill navigation with `aria-current="page"`, and a status pill on the right. On phones the nav wraps under the logo; under 390px the icons hide. `PageIntro` and `SectionTitle` set the page rhythm.'}}}},e={args:{items:l,current:"today",onNavigate:()=>{}},render:u=>{const[g,x]=h.useState("notes");return t.jsx(d,{...u,current:g,onNavigate:x,aside:t.jsx(S,{variant:"outline",children:"ข้อมูลตัวอย่าง · เริ่มใช้"})})}},o={name:"PageIntro + SectionTitle",args:{items:l,current:"today",onNavigate:()=>{}},render:()=>t.jsxs("div",{style:{padding:"0 34px 34px",maxWidth:1190},children:[t.jsx(v,{title:t.jsxs(t.Fragment,{children:["สวัสดี ",t.jsx(j,{})]}),subtitle:"วันพฤหัสบดีที่ 31 ธันวาคม พ.ศ. 2569",action:t.jsxs(r,{children:[t.jsx(a,{name:"write"}),"จดโน้ต"]})}),t.jsx(N,{title:"อย่าให้ตกหล่น",count:3,action:t.jsxs(r,{variant:"link",children:["ดูทั้งหมด ",t.jsx(a,{name:"arrow",size:16})]})})]})};var n,i,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    items: NAV,
    current: 'today',
    onNavigate: () => {}
  },
  render: a => {
    const [c, setC] = useState('notes');
    return <TopNav {...a} current={c} onNavigate={setC} aside={<Badge variant="outline">ข้อมูลตัวอย่าง · เริ่มใช้</Badge>} />;
  }
}`,...(s=(i=e.parameters)==null?void 0:i.docs)==null?void 0:s.source}}};var c,m,p;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'PageIntro + SectionTitle',
  args: {
    items: NAV,
    current: 'today',
    onNavigate: () => {}
  },
  render: () => <div style={{
    padding: '0 34px 34px',
    maxWidth: 1190
  }}>
    <PageIntro title={<>สวัสดี <SunFace /></>} subtitle="วันพฤหัสบดีที่ 31 ธันวาคม พ.ศ. 2569" action={<Button><Icon name="write" />จดโน้ต</Button>} />
    <SectionTitle title="อย่าให้ตกหล่น" count={3} action={<Button variant="link">ดูทั้งหมด <Icon name="arrow" size={16} /></Button>} />
  </div>
}`,...(p=(m=o.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};const R=["Header","Intro"];export{e as Header,o as Intro,R as __namedExportsOrder,J as default};
