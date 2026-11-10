import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{r as n}from"./client-BW70DHsE.js";import{E as r,dt as i,ft as a,v as o}from"./iframe-n90x0Xd7.js";import{n as s,t as c}from"./SwitchToggle-DDZ5r4bm.js";var l,u,d,f,p;function m(){return(m=e((()=>{l=t(n()),r(),s(),u=o(),d={title:`Commons/Components/SwitchToggle`,component:c,decorators:[e=>(0,u.jsx)(i,{style:{flex:1,justifyContent:`center`,alignItems:`center`},children:(0,u.jsx)(i,{style:{bottom:`30%`},children:(0,u.jsx)(e,{})})})],argTypes:{isEnabled:{control:`boolean`}}},f={args:{isEnabled:!0},render:()=>{let[e,t]=l.useState(!0);return(0,u.jsx)(c,{onValueChange:()=>t(e=>!e),isEnabled:e})}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    isEnabled: true
  },
  render: () => {
    const [isEnabled, setIsEnabled] = React.useState(true);
    const toggleSwitch = () => setIsEnabled(previousState => !previousState);
    return <SwitchToggle onValueChange={toggleSwitch} isEnabled={isEnabled} />;
  }
}`,...f.parameters?.docs?.source}}},p=[`Toggle`]})))()}m();export{f as Toggle,p as __namedExportsOrder,d as default};