import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{I as r,F as a,N as D,T as R}from"./label-BD_75ygN.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./utils-CXiv4qGh.js";import"./index-B9jhUeqP.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-CGsYmUju.js";const G={title:"UI/Input",component:r,tags:["autodocs"],args:{placeholder:"ไม่ระบุ"},parameters:{docs:{description:{component:"shadcn/ui `Input`, `Textarea` and `NativeSelect`, plus `Field` = `Label` + control wired with `htmlFor`. 44px tall, 12px radius, orange focus ring. `NativeSelect` is the soft pill used inside the note editor."}}}},t={},s={args:{size:"lg",placeholder:"ชื่องาน","aria-label":"ชื่องาน"}},l={args:{type:"date","aria-label":"กำหนดส่ง"}},o={render:()=>e.jsxs("div",{style:{maxWidth:420},children:[e.jsx(a,{label:"ชื่องาน",children:e.jsx(r,{placeholder:"เช่น ส่งเอกสารให้บริษัท"})}),e.jsx(a,{label:"วันนัดตาม",hint:"เว้นว่างได้",children:e.jsx(r,{type:"date"})})]})},i={render:()=>e.jsxs("div",{style:{maxWidth:380,background:"var(--color-surface-sunken)",padding:18,borderRadius:16},children:[e.jsx(a,{inline:!0,label:"โปรเจกต์",children:e.jsx(r,{placeholder:"ไม่ระบุ"})}),e.jsx(a,{inline:!0,label:"บริษัทแจ้ง",children:e.jsx(r,{placeholder:"%"})})]})},d={name:"Textarea",render:()=>e.jsx("div",{style:{maxWidth:420},children:e.jsx(a,{label:"รายละเอียด",children:e.jsx(R,{rows:3,placeholder:"บริบท ลิงก์ หรือสิ่งที่ต้องรู้"})})})},n={render:()=>e.jsxs(D,{"aria-label":"โปรเจกต์",defaultValue:"0",children:[e.jsx("option",{value:"0",children:"ระบบสมาชิก"}),e.jsx("option",{value:"1",children:"ระบบรายงานผู้บริหาร"})]})};var c,p,u;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(u=(p=t.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var m,h,x;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    placeholder: 'ชื่องาน',
    'aria-label': 'ชื่องาน'
  }
}`,...(x=(h=s.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var b,g,v;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    type: 'date',
    'aria-label': 'กำหนดส่ง'
  }
}`,...(v=(g=l.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var j,S,F;o.parameters={...o.parameters,docs:{...(j=o.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 420
  }}><Field label="ชื่องาน"><Input placeholder="เช่น ส่งเอกสารให้บริษัท" /></Field><Field label="วันนัดตาม" hint="เว้นว่างได้"><Input type="date" /></Field></div>
}`,...(F=(S=o.parameters)==null?void 0:S.docs)==null?void 0:F.source}}};var y,f,I;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 380,
    background: 'var(--color-surface-sunken)',
    padding: 18,
    borderRadius: 16
  }}><Field inline label="โปรเจกต์"><Input placeholder="ไม่ระบุ" /></Field><Field inline label="บริษัทแจ้ง"><Input placeholder="%" /></Field></div>
}`,...(I=(f=i.parameters)==null?void 0:f.docs)==null?void 0:I.source}}};var T,W,L;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Textarea',
  render: () => <div style={{
    maxWidth: 420
  }}><Field label="รายละเอียด"><Textarea rows={3} placeholder="บริบท ลิงก์ หรือสิ่งที่ต้องรู้" /></Field></div>
}`,...(L=(W=d.parameters)==null?void 0:W.docs)==null?void 0:L.source}}};var N,k,w;n.parameters={...n.parameters,docs:{...(N=n.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <NativeSelect aria-label="โปรเจกต์" defaultValue="0"><option value="0">ระบบสมาชิก</option><option value="1">ระบบรายงานผู้บริหาร</option></NativeSelect>
}`,...(w=(k=n.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};const H=["Default","Large","Date","WithLabel","InlineLabel","TextareaStory","Select"];export{l as Date,t as Default,i as InlineLabel,s as Large,n as Select,d as TextareaStory,o as WithLabel,H as __namedExportsOrder,G as default};
