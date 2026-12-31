import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{r as d}from"./index-G8LIXM5I.js";import{B as s}from"./button-D5c4xEZB.js";import{D as u,a as g,T as f}from"./toast-DCYZgukQ.js";import{F as h}from"./label-BOCk5Eu3.js";import{I as x}from"./input-7hPvWxGV.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-CGsYmUju.js";import"./index-BmQwk0Uf.js";import"./utils-Di0XqhyI.js";import"./index-DGV4F8MB.js";import"./index-D-TikVFo.js";import"./index-B9jhUeqP.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";const P={title:"UI/Overlays",tags:["autodocs"],parameters:{docs:{description:{component:"`Dialog` (Radix, focus trap, Esc closes, focus returns) and `Toast` (status + undo for 6 seconds)."}}}},t={name:"Dialog",render:()=>{const[p,e]=d.useState(!1);return o.jsxs(o.Fragment,{children:[o.jsx(s,{onClick:()=>e(!0),children:"สร้าง Backlog"}),o.jsxs(u,{open:p,onOpenChange:e,title:"สร้าง Backlog",description:"สำหรับงานที่ต้องการรายละเอียดครบ",children:[o.jsx(h,{label:"ชื่องาน",children:o.jsx(x,{placeholder:"เช่น ปุ่มส่งออกรายงานเป็น PDF"})}),o.jsxs(g,{children:[o.jsx(s,{variant:"outline",onClick:()=>e(!1),children:"ยกเลิก"}),o.jsx(s,{onClick:()=>e(!1),children:"บันทึก Backlog"})]})]})]})}},r={name:"Toast",parameters:{layout:"fullscreen"},render:()=>o.jsx("div",{style:{height:160},children:o.jsx(f,{message:"เสร็จแล้ว: ส่งแบบหน้า Login",onUndo:()=>{}})})};var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'Dialog',
  render: () => {
    const [o, setO] = useState(false);
    return <>
  <Button onClick={() => setO(true)}>สร้าง Backlog</Button>
  <Dialog open={o} onOpenChange={setO} title="สร้าง Backlog" description="สำหรับงานที่ต้องการรายละเอียดครบ">
    <Field label="ชื่องาน"><Input placeholder="เช่น ปุ่มส่งออกรายงานเป็น PDF" /></Field>
    <DialogFooter><Button variant="outline" onClick={() => setO(false)}>ยกเลิก</Button><Button onClick={() => setO(false)}>บันทึก Backlog</Button></DialogFooter>
  </Dialog></>;
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};var l,c,m;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Toast',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    height: 160
  }}><Toast message="เสร็จแล้ว: ส่งแบบหน้า Login" onUndo={() => {}} /></div>
}`,...(m=(c=r.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};const R=["DialogStory","ToastStory"];export{t as DialogStory,r as ToastStory,R as __namedExportsOrder,P as default};
