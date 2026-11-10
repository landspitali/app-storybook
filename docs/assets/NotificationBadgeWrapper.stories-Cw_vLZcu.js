import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{r as n}from"./client-BW70DHsE.js";import{E as r,dt as i,ft as a,v as o}from"./iframe-n90x0Xd7.js";import{n as s,t as c}from"./FontAwesome-B5oYNYEh.js";var l,u;function d(){return(d=e((()=>{n(),r(),l=o(),u=({show:e,position:t={top:-4,left:20},size:n=8,children:r})=>{let{top:a,right:o,bottom:s,left:c}=t;return(0,l.jsxs)(i,{children:[e&&(0,l.jsx)(i,{className:`absolute m-0 aspect-square flex-row items-center justify-center rounded-full bg-bottomNavbarBottomNavAlertDot p-0`,style:{width:n,top:a,right:o,bottom:s,left:c}}),r]})},u.__docgenInfo={description:``,methods:[],displayName:`NotificationBadgeWrapper`,props:{show:{required:!0,tsType:{name:`boolean`},description:``},position:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
}`,signature:{properties:[{key:`top`,value:{name:`number`,required:!1}},{key:`left`,value:{name:`number`,required:!1}},{key:`right`,value:{name:`number`,required:!1}},{key:`bottom`,value:{name:`number`,required:!1}}]}},description:``,defaultValue:{value:`{
  top: -4,
  left: 20
}`,computed:!1}},size:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`8`,computed:!1}},children:{required:!0,tsType:{name:`ReactNode`},description:``}}}})))()}var f,p,m,h,g;function _(){return(_=e((()=>{n(),r(),d(),s(),f=o(),p={title:`Commons/Components/NotificationBadgeWrapper`,component:u,decorators:[e=>(0,f.jsx)(i,{style:{flex:1,justifyContent:`flex-start`,alignItems:`center`,paddingTop:100},children:(0,f.jsx)(e,{})})],argTypes:{show:{control:`boolean`,defaultValue:!0},size:{control:{type:`number`,min:8,max:32},defaultValue:24},position:{control:`object`,defaultValue:{top:-4,left:20}}}},m={args:{size:24,show:!0,position:{top:-4,left:20}},render:({show:e,position:t,size:n})=>(0,f.jsx)(u,{show:e,position:t,children:(0,f.jsx)(c,{name:`bell`,size:n,color:`#1e90ff`,variant:`regular`})})},h={args:{size:24,show:!1,position:{top:-4,left:20}},render:({show:e,position:t,size:n})=>(0,f.jsx)(u,{show:e,position:t,children:(0,f.jsx)(c,{name:`bell`,size:n,color:`#1e90ff`,variant:`regular`})})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    size: 24,
    show: true,
    position: {
      top: -4,
      left: 20
    }
  },
  render: ({
    show,
    position,
    size
  }: NotificationBadgeWrapperProps) => <NotificationBadgeWrapper show={show} position={position}>
      <FontAwesome name='bell' size={size} color='#1e90ff' variant='regular' />
    </NotificationBadgeWrapper>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    size: 24,
    show: false,
    position: {
      top: -4,
      left: 20
    }
  },
  render: ({
    show,
    position,
    size
  }: NotificationBadgeWrapperProps) => <NotificationBadgeWrapper show={show} position={position}>
      <FontAwesome name='bell' size={size} color='#1e90ff' variant='regular' />
    </NotificationBadgeWrapper>
}`,...h.parameters?.docs?.source}}},g=[`Show`,`Hidden`]})))()}_();export{h as Hidden,m as Show,g as __namedExportsOrder,p as default};