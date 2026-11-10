import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{r as n}from"./client-BW70DHsE.js";import{E as r,dt as i,ft as a,v as o}from"./iframe-n90x0Xd7.js";import{n as s,t as c}from"./Checkbox-CXa21DIM.js";var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{l=t(n()),r(),s(),u=o(),d={title:`Commons/Components/CheckBox`,component:c,args:{value:!1,disabled:!1,rounded:!1}},f=({initialValue:e=!1,disabled:t=!1,rounded:n=!1})=>{let[r,i]=(0,l.useState)(e);return(0,u.jsx)(c,{value:r,disabled:t,rounded:n,onValueChange:e=>i(e)})},p={render:()=>(0,u.jsx)(f,{initialValue:!1})},m={render:()=>(0,u.jsx)(f,{initialValue:!0})},h={render:()=>(0,u.jsx)(f,{initialValue:!1,disabled:!0})},g={render:()=>(0,u.jsx)(f,{initialValue:!0,disabled:!0})},_={render:()=>(0,u.jsxs)(i,{style:{padding:16,flexDirection:`row`,gap:16},children:[(0,u.jsxs)(i,{style:{gap:16},children:[(0,u.jsx)(f,{initialValue:!1}),(0,u.jsx)(f,{initialValue:!0}),(0,u.jsx)(f,{disabled:!0})]}),(0,u.jsxs)(i,{style:{gap:16},children:[(0,u.jsx)(f,{rounded:!0,initialValue:!1}),(0,u.jsx)(f,{rounded:!0,initialValue:!0}),(0,u.jsx)(f,{rounded:!0,disabled:!0})]})]})},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveCheckbox initialValue={false} />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveCheckbox initialValue={true} />
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveCheckbox initialValue={false} disabled />
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveCheckbox initialValue={true} disabled />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    padding: 16,
    flexDirection: 'row',
    gap: 16
  }}>
      <View style={{
      gap: 16
    }}>
        <InteractiveCheckbox initialValue={false} />
        <InteractiveCheckbox initialValue={true} />
        <InteractiveCheckbox disabled />
      </View>
      <View style={{
      gap: 16
    }}>
        <InteractiveCheckbox rounded initialValue={false} />
        <InteractiveCheckbox rounded initialValue={true} />
        <InteractiveCheckbox rounded disabled />
      </View>
    </View>
}`,..._.parameters?.docs?.source}}},v=[`Unchecked`,`Checked`,`DisabledUnchecked`,`DisabledChecked`,`AllVariants`]})))()}y();export{_ as AllVariants,m as Checked,g as DisabledChecked,h as DisabledUnchecked,p as Unchecked,v as __namedExportsOrder,d as default};