import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as V}from"./dist-DH-M5T-F.js";import{r as G}from"./index-G8LIXM5I.js";import{e as o,A as H,f as q}from"./parts-B9TzzzYi.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./utils-CXiv4qGh.js";import"./button-ClDSUXwV.js";import"./index-CGsYmUju.js";import"./index-Ba07GnqA.js";import"./badge-DWT71VUw.js";import"./card-C2SY4k3O.js";import"./label-BD_75ygN.js";import"./index-B9jhUeqP.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./kbd-CLwfw20F.js";import"./index-BwXU57zR.js";import"./toast-BqjrhRTM.js";import"./icons-BFj-jtrb.js";const me={title:"Jotty/TaskItem",component:o,tags:["autodocs"],args:{title:"ตามเรื่อง VPN กับทีม IT",project:"ระบบสมาชิก",palette:"blue",meta:"รอติดตาม",chip:{tone:"late",label:"เลย 2 วัน"},onCheckedChange:V()},argTypes:{palette:{control:"inline-radio",options:["blue","violet","green"]}},decorators:[t=>e.jsx("div",{style:{width:560,background:"var(--color-card)",padding:"0 24px",borderRadius:24,border:"1px solid var(--color-border)"},children:e.jsx(t,{})})],parameters:{docs:{description:{component:"One task: round check, title, “● project · meta” line, an optional due chip and a ⋯ menu. Leave out `onCheckedChange` for rows that cannot be ticked (a TOR milestone). The check has an accessible name that includes the task title."}}}},r={},a={args:{title:"ขออนุมัติหลักเกณฑ์จากผู้บริหาร",project:"ระบบรายงานผู้บริหาร",palette:"violet",meta:"รออนุมัติ",chip:{tone:"soon",label:"พรุ่งนี้"}}},n={args:{title:"รีวิวหน้าจอเข้าสู่ระบบ",meta:"วันนี้",chip:void 0,onMore:V()}},s={args:{title:"ส่ง TOR ฉบับแก้ไข",meta:"เสร็จแล้ว",chip:void 0,done:!0}},i={args:{title:"งวด 2 · พัฒนาระบบ",meta:"14 ม.ค.",chip:{tone:"late",label:"เสี่ยงล่าช้า"},onCheckedChange:void 0}},c={name:"TaskList",decorators:[t=>e.jsx("div",{style:{width:600},children:e.jsx(t,{})})],render:()=>{const[t,_]=G.useState({}),p=(m,J,z,B)=>e.jsx(o,{title:J,project:z,palette:B,meta:"วันนี้",done:t[m],onCheckedChange:F=>_({...t,[m]:F}),onMore:()=>{}},m);return e.jsx(q,{children:[p("a","รีวิวหน้าจอเข้าสู่ระบบ","ระบบสมาชิก","blue"),p("b","เตรียมข้อมูลประชุมกับ PO","ระบบรายงานผู้บริหาร","violet"),p("c","สรุป Requirement ให้บริษัท","ระบบสมาชิก","blue")]})}},d={name:"TaskList · empty",decorators:[t=>e.jsx("div",{style:{width:600},children:e.jsx(t,{})})],render:()=>e.jsx(q,{empty:"วันนี้ว่าง ไม่มีงานค้าง",children:[]})},l={name:"AttentionPanel",decorators:[t=>e.jsx("div",{style:{width:660},children:e.jsx(t,{})})],render:()=>e.jsxs(H,{count:3,children:[e.jsx(o,{title:"ตามเรื่อง VPN กับทีม IT",project:"ระบบสมาชิก",meta:"รอติดตาม",chip:{tone:"late",label:"เลย 2 วัน"},onCheckedChange:()=>{}}),e.jsx(o,{title:"ขออนุมัติหลักเกณฑ์จากผู้บริหาร",project:"ระบบรายงานผู้บริหาร",palette:"violet",meta:"รออนุมัติ",chip:{tone:"soon",label:"พรุ่งนี้"},onCheckedChange:()=>{}}),e.jsx(o,{title:"งวด 2 · พัฒนาระบบ",project:"ระบบสมาชิก",meta:"14 ม.ค.",chip:{tone:"late",label:"เสี่ยงล่าช้า"}})]})};var h,u,g;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:"{}",...(g=(u=r.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var k,j,v;a.parameters={...a.parameters,docs:{...(k=a.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    title: 'ขออนุมัติหลักเกณฑ์จากผู้บริหาร',
    project: 'ระบบรายงานผู้บริหาร',
    palette: 'violet',
    meta: 'รออนุมัติ',
    chip: {
      tone: 'soon',
      label: 'พรุ่งนี้'
    }
  }
}`,...(v=(j=a.parameters)==null?void 0:j.docs)==null?void 0:v.source}}};var b,T,x;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    title: 'รีวิวหน้าจอเข้าสู่ระบบ',
    meta: 'วันนี้',
    chip: undefined,
    onMore: fn()
  }
}`,...(x=(T=n.parameters)==null?void 0:T.docs)==null?void 0:x.source}}};var C,y,S;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    title: 'ส่ง TOR ฉบับแก้ไข',
    meta: 'เสร็จแล้ว',
    chip: undefined,
    done: true
  }
}`,...(S=(y=s.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var f,L,w;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    title: 'งวด 2 · พัฒนาระบบ',
    meta: '14 ม.ค.',
    chip: {
      tone: 'late',
      label: 'เสี่ยงล่าช้า'
    },
    onCheckedChange: undefined
  }
}`,...(w=(L=i.parameters)==null?void 0:L.docs)==null?void 0:w.source}}};var P,I,O;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'TaskList',
  decorators: [St => <div style={{
    width: 600
  }}><St /></div>],
  render: () => {
    const [done, setDone] = useState<Record<string, boolean>>({});
    const t = (id: string, title: string, project: string, palette: 'blue' | 'violet') => <TaskItem key={id} title={title} project={project} palette={palette} meta="วันนี้" done={done[id]} onCheckedChange={v => setDone({
      ...done,
      [id]: v
    })} onMore={() => {}} />;
    return <TaskList>{[t('a', 'รีวิวหน้าจอเข้าสู่ระบบ', 'ระบบสมาชิก', 'blue'), t('b', 'เตรียมข้อมูลประชุมกับ PO', 'ระบบรายงานผู้บริหาร', 'violet'), t('c', 'สรุป Requirement ให้บริษัท', 'ระบบสมาชิก', 'blue')]}</TaskList>;
  }
}`,...(O=(I=c.parameters)==null?void 0:I.docs)==null?void 0:O.source}}};var A,R,M;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'TaskList · empty',
  decorators: [St => <div style={{
    width: 600
  }}><St /></div>],
  render: () => <TaskList empty="วันนี้ว่าง ไม่มีงานค้าง">{[]}</TaskList>
}`,...(M=(R=d.parameters)==null?void 0:R.docs)==null?void 0:M.source}}};var D,E,N;l.parameters={...l.parameters,docs:{...(D=l.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'AttentionPanel',
  decorators: [St => <div style={{
    width: 660
  }}><St /></div>],
  render: () => <AttentionPanel count={3}>
    <TaskItem title="ตามเรื่อง VPN กับทีม IT" project="ระบบสมาชิก" meta="รอติดตาม" chip={{
      tone: 'late',
      label: 'เลย 2 วัน'
    }} onCheckedChange={() => {}} />
    <TaskItem title="ขออนุมัติหลักเกณฑ์จากผู้บริหาร" project="ระบบรายงานผู้บริหาร" palette="violet" meta="รออนุมัติ" chip={{
      tone: 'soon',
      label: 'พรุ่งนี้'
    }} onCheckedChange={() => {}} />
    <TaskItem title="งวด 2 · พัฒนาระบบ" project="ระบบสมาชิก" meta="14 ม.ค." chip={{
      tone: 'late',
      label: 'เสี่ยงล่าช้า'
    }} />
  </AttentionPanel>
}`,...(N=(E=l.parameters)==null?void 0:E.docs)==null?void 0:N.source}}};const he=["Overdue","Tomorrow","Today","Done","Milestone","List","Empty","Attention"];export{l as Attention,s as Done,d as Empty,c as List,i as Milestone,r as Overdue,n as Today,a as Tomorrow,he as __namedExportsOrder,me as default};
