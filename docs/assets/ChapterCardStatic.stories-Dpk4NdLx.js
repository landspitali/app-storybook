import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{r as n}from"./client-BW70DHsE.js";import{n as r,t as i}from"./useTranslation-CqXy7-be.js";import{E as a,bt as o,dt as s,ft as c,v as l,yt as u}from"./iframe-n90x0Xd7.js";import{n as d,t as f}from"./useColors-uS4YpV-R.js";import{n as p,t as m}from"./Text-BqSngVsc.js";import{n as h,t as g}from"./AppButton-D0Vf7fTu.js";import{n as _,t as v}from"./Card-CHlNvblf.js";import{n as y,t as b}from"./CardButton-D4f5Ud-V.js";import{C as x,S,_ as C,f as w,g as T,p as E,t as D}from"./assets-BoFko_ME.js";import{a as O,i as k,n as A,o as j,r as M,s as N,t as P}from"./dateTime-DvmQdAi5.js";import{n as F,t as I}from"./Divider-TlOsEQwu.js";var L,R,z,B,V;function H(){return(H=e((()=>{n(),a(),L=t(N()),R=t(j()),i(),D(),P(),f(),h(),_(),y(),F(),p(),z=l(),B=({caption:e,description:t,date:n,location:i,onPressButton:a,dateCaption:o,isExternalLink:c,isLoading:l})=>{let{t:u,i18n:f}=r(`more`);L.default.extend(R.default);let p=d(),h=!!a;return(0,z.jsxs)(v,{variant:`elevated`,children:[(0,z.jsx)(b,{className:`mx-1 mt-1`,numberOfLines:5,title:e}),(0,z.jsxs)(s,{className:`px-5 pb-5`,children:[(0,z.jsx)(I,{}),(0,z.jsxs)(s,{children:[(0,z.jsx)(s,{children:(0,z.jsxs)(s,{children:[(0,z.jsx)(m,{className:`text-sm text-textTextSecondary`,children:u(`Lýsing`)}),t?.split(`
`).map((e,t)=>(0,z.jsx)(m,{children:e},t))]})}),(0,z.jsxs)(s,{style:V.infoItems,children:[(0,z.jsxs)(s,{style:V.infoItem,children:[(0,z.jsx)(s,{style:V.infoItemIcon,children:(0,z.jsx)(T,{})}),(0,z.jsx)(m,{style:V.infoItemText,className:`text-textTextBrand`,children:`${o} ${n&&M((0,L.default)(n,O).format(A),f.language)}`})]}),(0,z.jsxs)(s,{style:V.infoItem,children:[(0,z.jsx)(s,{style:V.infoItemIcon,children:(0,z.jsx)(w,{})}),(0,z.jsx)(m,{style:V.infoItemText,className:`text-textTextBrand`,children:i})]})]}),h&&(0,z.jsx)(s,{children:(0,z.jsx)(s,{style:[{paddingTop:10}],children:(0,z.jsx)(g,{title:u(`Opna spurningalista`),iconRight:c?(0,z.jsx)(S,{stroke:p.onPrimary}):void 0,onPress:a,round:!0,isLoading:l})})})]})]})]})},V=o.create({infoItems:{display:`flex`,flexDirection:`column`,paddingTop:10},infoItem:{display:`flex`,flexDirection:`row`,paddingBottom:5},infoItemIcon:{alignSelf:`center`,paddingRight:10},infoItemText:{fontSize:14,lineHeight:22}}),B.__docgenInfo={description:``,methods:[],displayName:`ChapterCardStatic`,props:{caption:{required:!1,tsType:{name:`string`},description:``},onPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},description:{required:!1,tsType:{name:`string`},description:``},date:{required:!1,tsType:{name:`string`},description:``},location:{required:!1,tsType:{name:`string`},description:``},dateCaption:{required:!0,tsType:{name:`string`},description:``},onPressButton:{required:!0,tsType:{name:`union`,raw:`(() => any) | null`,elements:[{name:`unknown`},{name:`null`}]},description:``},isExternalLink:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),a(),H(),U=l(),W={title:`Commons/Components/ChapterCard/ChapterCardStatic`,component:B,tags:[`autodocs`],decorators:[e=>(0,U.jsx)(s,{style:{padding:16},children:(0,U.jsx)(e,{})})],parameters:{docs:{description:{component:`A non-collapsible chapter card that shows description, date/location info, and an optional CTA button.`}}},argTypes:{caption:{control:`text`},description:{control:`text`},date:{control:`text`,description:`Date string parsed internally using dayjs and wsDateFormat.`},location:{control:`text`},dateCaption:{control:`text`},isExternalLink:{control:`boolean`},isLoading:{control:`boolean`},onPress:{control:!1,description:`Not used by this component (kept for prop parity).`},onPressButton:{control:!1,description:`CTA handler. Button renders only when provided.`}}},G=()=>{},K={caption:`ChapterCardStatic`,description:`This is the first line.
And here is the second line.`,dateCaption:`Dags:`,date:`03-09-2026 11:15:29`,location:`Reykjavík`},q={args:{...K}},J={args:{...K,onPressButton:G}},Y={args:{...K,onPressButton:G,isExternalLink:!0}},X={args:{...K,onPressButton:G,isLoading:!0}},Z={args:{...K,caption:`A very long chapter title that should wrap onto multiple lines nicely`,description:`Line one of a longer description.
Line two adds more detail.
Line three keeps going to show spacing.`,onPressButton:G}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    ...baseArgs
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    ...baseArgs,
    onPressButton: noop
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    ...baseArgs,
    onPressButton: noop,
    isExternalLink: true
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    ...baseArgs,
    onPressButton: noop,
    isLoading: true
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    ...baseArgs,
    caption: 'A very long chapter title that should wrap onto multiple lines nicely',
    description: 'Line one of a longer description.\\nLine two adds more detail.\\nLine three keeps going to show spacing.',
    onPressButton: noop
  }
}`,...Z.parameters?.docs?.source}}},Q=[`Default`,`WithButton`,`WithExternalLinkButton`,`WithLoadingButton`,`LongContent`]})))()}$();export{q as Default,Z as LongContent,J as WithButton,Y as WithExternalLinkButton,X as WithLoadingButton,Q as __namedExportsOrder,W as default};