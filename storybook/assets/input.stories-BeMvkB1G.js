import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{I as a,N as D,T as z}from"./input-CCpCESSk.js";import{F as r}from"./label-BOCk5Eu3.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./utils-Di0XqhyI.js";import"./index-B9jhUeqP.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-CGsYmUju.js";const G={title:"UI/Input",component:a,tags:["autodocs"],args:{placeholder:"ไม่ระบุ"},parameters:{docs:{description:{component:'shadcn/ui `Input`, `Textarea` and `NativeSelect`, plus `Field` = `Label` + control wired with `htmlFor`. 48px tall, 16px radius; `size="lg"` is the pill capture bar.'}}}},t={},l={args:{size:"lg",placeholder:"จดไว้ก่อน แล้วค่อยจัด เช่น ส่งแบบ #ลูกค้าA !สูง พรุ่งนี้","aria-label":"Quick note"}},s={args:{type:"date","aria-label":"กำหนดส่ง"}},o={render:()=>e.jsxs("div",{style:{maxWidth:420},children:[e.jsx(r,{label:"โปรเจกต์",children:e.jsx(a,{placeholder:"ไม่ระบุ"})}),e.jsx(r,{label:"กำหนดส่ง",hint:"เว้นว่างได้ จะไปอยู่ใน Seed tray",children:e.jsx(a,{type:"date"})})]})},i={render:()=>e.jsxs("div",{style:{maxWidth:380,background:"#1f1f1f",padding:18,borderRadius:22},children:[e.jsx(r,{inline:!0,label:"โปรเจกต์",children:e.jsx(a,{placeholder:"ไม่ระบุ"})}),e.jsx(r,{inline:!0,label:"หมายเหตุ",children:e.jsx(a,{placeholder:"ไม่มี"})})]})},n={name:"Textarea",render:()=>e.jsx("div",{style:{maxWidth:420},children:e.jsx(r,{label:"รายละเอียด",children:e.jsx(z,{rows:3,placeholder:"บริบท ลิงก์ หรือสิ่งที่ต้องรู้"})})})},d={render:()=>e.jsxs(D,{"aria-label":"ประเภท",defaultValue:"client",children:[e.jsx("option",{value:"client",children:"ลูกค้า"}),e.jsx("option",{value:"internal",children:"ภายใน"}),e.jsx("option",{value:"personal",children:"ส่วนตัว"})]})};var c,p,m;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,h,x;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    placeholder: 'จดไว้ก่อน แล้วค่อยจัด เช่น ส่งแบบ #ลูกค้าA !สูง พรุ่งนี้',
    'aria-label': 'Quick note'
  }
}`,...(x=(h=l.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var b,g,j;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    type: 'date',
    'aria-label': 'กำหนดส่ง'
  }
}`,...(j=(g=s.parameters)==null?void 0:g.docs)==null?void 0:j.source}}};var v,S,f;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 420
  }}><Field label="โปรเจกต์"><Input placeholder="ไม่ระบุ" /></Field><Field label="กำหนดส่ง" hint="เว้นว่างได้ จะไปอยู่ใน Seed tray"><Input type="date" /></Field></div>
}`,...(f=(S=o.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};var y,F,I;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 380,
    background: '#1f1f1f',
    padding: 18,
    borderRadius: 22
  }}><Field inline label="โปรเจกต์"><Input placeholder="ไม่ระบุ" /></Field><Field inline label="หมายเหตุ"><Input placeholder="ไม่มี" /></Field></div>
}`,...(I=(F=i.parameters)==null?void 0:F.docs)==null?void 0:I.source}}};var T,W,L;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Textarea',
  render: () => <div style={{
    maxWidth: 420
  }}><Field label="รายละเอียด"><Textarea rows={3} placeholder="บริบท ลิงก์ หรือสิ่งที่ต้องรู้" /></Field></div>
}`,...(L=(W=n.parameters)==null?void 0:W.docs)==null?void 0:L.source}}};var N,k,w;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <NativeSelect aria-label="ประเภท" defaultValue="client"><option value="client">ลูกค้า</option><option value="internal">ภายใน</option><option value="personal">ส่วนตัว</option></NativeSelect>
}`,...(w=(k=d.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};const H=["Default","CaptureBar","Date","WithLabel","InlineLabel","TextareaStory","Select"];export{l as CaptureBar,s as Date,t as Default,i as InlineLabel,d as Select,n as TextareaStory,o as WithLabel,H as __namedExportsOrder,G as default};
