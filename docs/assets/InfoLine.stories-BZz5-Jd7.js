import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{E as t,dt as n,ft as r,v as i}from"./iframe-n90x0Xd7.js";import{n as a,t as o}from"./bundle-mjs-Dl858AZQ.js";import{n as s,t as c}from"./dist-BCd0Qou4.js";import{n as l,t as u}from"./Text-BqSngVsc.js";function d({title:e,content:t,variant:r,className:i,titleClassName:o,contentClassName:s,...c}){return(0,f.jsxs)(n,{className:a(v({variant:r}),i),...c,children:[(0,f.jsx)(n,{className:`flex-none`,children:(0,f.jsx)(u,{className:a(g({variant:r}),o),children:e??``})}),(0,f.jsx)(u,{className:a(_({variant:r}),s),children:t??``})]})}var f,p,m,h,g,_,v;function y(){return(y=e((()=>{t(),s(),o(),l(),f=i(),p={variant:{default:[`bg-backgroundBgSecondary`],secondary:[`bg-transparent`,`android:bg-backgroundBgPrimary`],error:[`bg-backgroundBgErrorSubtle`],warning:[`bg-backgroundBgWarningSubtle`],success:[`bg-backgroundBgSuccessSubtle`]}},m={variant:{default:[`text-textTextPrimary`],secondary:[`text-textTextPrimary`],error:[`text-textTextErrorSecondary`],warning:[`text-textTextWarningSecondary`],success:[`text-textTextSuccessSecondary`]}},h={variant:{default:[`text-textTextTertiary`],secondary:[`text-textTextTertiary`],error:[`text-textTextErrorSecondary`],warning:[`text-textTextWarningSecondary`],success:[`text-textTextSuccessSecondary`]}},g=c(``,{variants:m,defaultVariants:{variant:`default`}}),_=c(`grow text-right`,{variants:h,defaultVariants:{variant:`default`}}),v=c(`flex-row flex-wrap items-center justify-between gap-2 rounded-[4px] px-4 py-2`,{variants:p,defaultVariants:{variant:`default`}}),d.__docgenInfo={description:``,methods:[],displayName:`InfoLine`,props:{title:{required:!1,tsType:{name:`string`},description:``},content:{required:!1,tsType:{name:`string`},description:``},titleClassName:{required:!1,tsType:{name:`string`},description:``},contentClassName:{required:!1,tsType:{name:`string`},description:``}}}})))()}var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{t(),y(),b=i(),x={title:`Commons/Components/InfoLine`,component:d,args:{},decorators:[e=>(0,b.jsx)(n,{style:{padding:16,gap:8},children:(0,b.jsx)(e,{})})]},S={args:{title:`Info line`,content:`With content`,variant:`default`}},C={render:()=>(0,b.jsxs)(n,{style:{gap:8},children:[(0,b.jsx)(d,{title:`Default`,content:`Content`,variant:`default`}),(0,b.jsx)(d,{title:`Secondary`,content:`(Transparent background)`,variant:`secondary`}),(0,b.jsx)(d,{title:`Error`,content:`Content`,variant:`error`}),(0,b.jsx)(d,{title:`Warning`,content:`Content`,variant:`warning`}),(0,b.jsx)(d,{title:`Success`,content:`Content`,variant:`success`})]})},w={args:{title:`Long content`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam fringilla, tellus eu tempor dignissim, quam lacus interdum eros,`,variant:`default`}},T={args:{title:`No content`}},E={args:{content:`No title`}},D={args:{}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Info line',
    content: 'With content',
    variant: 'default'
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    gap: 8
  }}>
      <InfoLine title='Default' content='Content' variant='default' />
      <InfoLine title='Secondary' content='(Transparent background)' variant='secondary' />
      <InfoLine title='Error' content='Content' variant='error' />
      <InfoLine title='Warning' content='Content' variant='warning' />
      <InfoLine title='Success' content='Content' variant='success' />
    </View>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Long content',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam fringilla, tellus eu tempor dignissim, quam lacus interdum eros,',
    variant: 'default'
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'No content'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'No title'
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...D.parameters?.docs?.source}}},O=[`Default`,`AllVariants`,`LongContent`,`EmptyContent`,`EmptyTitle`,`Empty`]})))()}k();export{C as AllVariants,S as Default,D as Empty,T as EmptyContent,E as EmptyTitle,w as LongContent,O as __namedExportsOrder,x as default};