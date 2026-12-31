import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as d}from"./index-G8LIXM5I.js";import{B as s}from"./button-ClDSUXwV.js";import{D as u,a as g,T as h}from"./toast-BqjrhRTM.js";import{F as f,I as x}from"./label-BD_75ygN.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-CGsYmUju.js";import"./index-Ba07GnqA.js";import"./utils-CXiv4qGh.js";import"./index-BwXU57zR.js";import"./index-B9jhUeqP.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";const b={title:"UI/Overlays",tags:["autodocs"],parameters:{docs:{description:{component:"`Dialog` (Radix, focus trap, Esc closes, focus returns) and `Toast` (status + undo for 5 seconds)."}}}},t={name:"Dialog",render:()=>{const[m,o]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(s,{onClick:()=>o(!0),children:"เพิ่มงาน"}),e.jsxs(u,{open:m,onOpenChange:o,title:"เพิ่มงาน",description:"งานใหม่จะอยู่ในรายการวันนี้",children:[e.jsx(f,{label:"ชื่องาน",children:e.jsx(x,{placeholder:"เช่น ส่งเอกสารให้บริษัท"})}),e.jsxs(g,{children:[e.jsx(s,{variant:"ghost",onClick:()=>o(!1),children:"ยกเลิก"}),e.jsx(s,{onClick:()=>o(!1),children:"เพิ่มงาน"})]})]})]})}},r={name:"Toast",parameters:{layout:"fullscreen"},render:()=>e.jsx("div",{style:{height:160},children:e.jsx(h,{message:"เสร็จแล้ว: รีวิวหน้าจอเข้าสู่ระบบ",onUndo:()=>{}})})};var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'Dialog',
  render: () => {
    const [o, setO] = useState(false);
    return <>
  <Button onClick={() => setO(true)}>เพิ่มงาน</Button>
  <Dialog open={o} onOpenChange={setO} title="เพิ่มงาน" description="งานใหม่จะอยู่ในรายการวันนี้">
    <Field label="ชื่องาน"><Input placeholder="เช่น ส่งเอกสารให้บริษัท" /></Field>
    <DialogFooter><Button variant="ghost" onClick={() => setO(false)}>ยกเลิก</Button><Button onClick={() => setO(false)}>เพิ่มงาน</Button></DialogFooter>
  </Dialog></>;
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};var l,c,p;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Toast',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    height: 160
  }}><Toast message="เสร็จแล้ว: รีวิวหน้าจอเข้าสู่ระบบ" onUndo={() => {}} /></div>
}`,...(p=(c=r.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};const R=["DialogStory","ToastStory"];export{t as DialogStory,r as ToastStory,R as __namedExportsOrder,b as default};
