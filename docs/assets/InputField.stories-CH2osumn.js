import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{r as n}from"./client-BW70DHsE.js";import{E as r,dt as i,ft as a,v as o}from"./iframe-n90x0Xd7.js";import{n as s,t as c}from"./FontAwesome-B5oYNYEh.js";import{n as l,t as u}from"./InputField-CUEQPvbm.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{d=t(n()),r(),l(),s(),f=o(),p={title:`Commons/Components/InputField`,component:u,decorators:[e=>(0,f.jsx)(i,{style:{top:`15%`,padding:20},children:(0,f.jsx)(e,{})})],argTypes:{maskType:{control:`select`,options:[`TEXT`,`NAME`,`KENNITALA`,`PHONE`,`INTEGER`,`NUMBER`]},isError:{control:`boolean`},disabled:{control:`boolean`}},args:{setValue:()=>{},maskType:`TEXT`,isError:!1,disabled:!1}},m={render:()=>{let[e,t]=d.useState(``);return(0,f.jsx)(u,{value:e,setValue:t,placeholder:`Enter text`})}},h={render:()=>{let[e,t]=d.useState(``);return(0,f.jsx)(u,{label:`Full Name`,value:e,setValue:t,placeholder:`John Doe`})}},g={render:()=>{let[e,t]=d.useState(`Invalid input`);return(0,f.jsx)(u,{label:`Email`,value:e,setValue:t,placeholder:`email@example.com`,isError:!0,errorMessage:`Invalid email address`})}},_={render:()=>{let[e,t]=d.useState(`Cannot edit this`);return(0,f.jsx)(u,{label:`Disabled Field`,value:e,setValue:t,disabled:!0})}},v={render:()=>{let[e,t]=d.useState(``);return(0,f.jsx)(u,{label:`Search`,value:e,setValue:t,placeholder:`Search...`,leftIcon:(0,f.jsx)(i,{style:{justifyContent:`center`,paddingRight:8},children:(0,f.jsx)(c,{name:`magnifying-glass`,variant:`sharp`,size:16,color:`#999`})})})}},y={render:()=>{let[e,t]=d.useState(``);return(0,f.jsx)(u,{label:`Search`,value:e,setValue:t,placeholder:`Search...`,rightIcon:(0,f.jsx)(c,{name:`magnifying-glass`,variant:`sharp`,size:16,color:`#999`})})}},b={render:()=>{let[e,t]=d.useState(``);return(0,f.jsx)(u,{label:`Full Name`,value:e,setValue:t,maskType:`NAME`,placeholder:`Enter your name`})}},x={render:()=>{let[e,t]=d.useState(``);return(0,f.jsx)(u,{label:`Kennitala`,value:e,setValue:t,maskType:`KENNITALA`,placeholder:`000000-0000`})}},S={render:()=>{let[e,t]=d.useState(``);return(0,f.jsx)(u,{label:`Age`,value:e,setValue:t,maskType:`INTEGER`,placeholder:`Enter age`})}},C={render:()=>{let[e,t]=d.useState(``);return(0,f.jsx)(u,{label:`Weight (kg)`,value:e,setValue:t,maskType:`NUMBER`,placeholder:`Enter weight`})}},w={render:()=>{let[e,t]=d.useState(``),[n,r]=d.useState(`Example text`),[a,o]=d.useState(`Error value`),[s,c]=d.useState(`Disabled value`);return(0,f.jsxs)(i,{style:{gap:16},children:[(0,f.jsx)(u,{label:`Empty`,value:e,setValue:t,placeholder:`Placeholder text`}),(0,f.jsx)(u,{label:`With Value`,value:n,setValue:r}),(0,f.jsx)(u,{label:`With Error`,value:a,setValue:o,isError:!0}),(0,f.jsx)(u,{label:`Disabled`,value:s,setValue:c,disabled:!0})]})}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = React.useState('');
    return <InputField value={value} setValue={setValue} placeholder='Enter text' />;
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = React.useState('');
    return <InputField label='Full Name' value={value} setValue={setValue} placeholder='John Doe' />;
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = React.useState('Invalid input');
    return <InputField label='Email' value={value} setValue={setValue} placeholder='email@example.com' isError={true} errorMessage='Invalid email address' />;
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = React.useState('Cannot edit this');
    return <InputField label='Disabled Field' value={value} setValue={setValue} disabled={true} />;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = React.useState('');
    return <InputField label='Search' value={value} setValue={setValue} placeholder='Search...' leftIcon={<View style={{
      justifyContent: 'center',
      paddingRight: 8
    }}>
            <FontAwesome name='magnifying-glass' variant='sharp' size={16} color='#999' />
          </View>} />;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = React.useState('');
    return <InputField label='Search' value={value} setValue={setValue} placeholder='Search...' rightIcon={<FontAwesome name='magnifying-glass' variant='sharp' size={16} color='#999' />} />;
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = React.useState('');
    return <InputField label='Full Name' value={value} setValue={setValue} maskType='NAME' placeholder='Enter your name' />;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = React.useState('');
    return <InputField label='Kennitala' value={value} setValue={setValue} maskType='KENNITALA' placeholder='000000-0000' />;
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = React.useState('');
    return <InputField label='Age' value={value} setValue={setValue} maskType='INTEGER' placeholder='Enter age' />;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = React.useState('');
    return <InputField label='Weight (kg)' value={value} setValue={setValue} maskType='NUMBER' placeholder='Enter weight' />;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value1, setValue1] = React.useState('');
    const [value2, setValue2] = React.useState('Example text');
    const [value3, setValue3] = React.useState('Error value');
    const [value4, setValue4] = React.useState('Disabled value');
    return <View style={{
      gap: 16
    }}>
        <InputField label='Empty' value={value1} setValue={setValue1} placeholder='Placeholder text' />
        <InputField label='With Value' value={value2} setValue={setValue2} />
        <InputField label='With Error' value={value3} setValue={setValue3} isError={true} />
        <InputField label='Disabled' value={value4} setValue={setValue4} disabled={true} />
      </View>;
  }
}`,...w.parameters?.docs?.source}}},T=[`Default`,`WithLabel`,`WithError`,`Disabled`,`WithLeftIcon`,`WithRightIcon`,`NameMask`,`KennitalaMask`,`IntegerMask`,`NumberMask`,`AllStates`]})))()}E();export{w as AllStates,m as Default,_ as Disabled,S as IntegerMask,x as KennitalaMask,b as NameMask,C as NumberMask,g as WithError,h as WithLabel,v as WithLeftIcon,y as WithRightIcon,T as __namedExportsOrder,p as default};