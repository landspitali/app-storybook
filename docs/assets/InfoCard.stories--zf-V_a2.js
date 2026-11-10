import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{r as n}from"./client-BW70DHsE.js";import{E as r,H as i,Q as a,V as o,Z as s,dt as c,ft as ee,gt as l,ht as u,mt as d,pt as f,v as p}from"./iframe-n90x0Xd7.js";import{n as m,t as h}from"./useColors-uS4YpV-R.js";import{n as g,t as _}from"./Spinner-CttH9GSw.js";import{n as v,t as y}from"./Text-BqSngVsc.js";import{n as b,t as x}from"./Card-CHlNvblf.js";import{n as S,t as C}from"./CardButton-D4f5Ud-V.js";import{n as te,t as w}from"./Tag-DRJO6eKb.js";import{f as T,l as E,m as ne,t as D}from"./module-tI7M4mFT.js";import{t as O,v as k,y as re}from"./assets-BoFko_ME.js";import{n as A,t as j}from"./Divider-TlOsEQwu.js";function M(e){let t=m();return(0,N.jsx)(T,{width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...e,children:(0,N.jsx)(E,{d:`M7 10L12 15L17 10`,stroke:t.svgBase,strokeLinecap:`round`,strokeLinejoin:`round`})})}var N;function P(){return(P=e((()=>{n(),D(),h(),N=p(),M.__docgenInfo={description:``,methods:[],displayName:`SvgArrowDown2`}})))()}function F(e){return(0,I.jsx)(T,{width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...e,children:(0,I.jsx)(E,{d:`M17 14L12 9L7 14`,stroke:`#242328`,strokeLinecap:`round`,strokeLinejoin:`round`})})}var I;function L(){return(L=e((()=>{n(),D(),I=p(),F.__docgenInfo={description:``,methods:[],displayName:`SvgArrowUp2`}})))()}function R(e){if(!e)return(0,V.jsx)(V.Fragment,{});let{title:t,value:n}=e;return(0,V.jsxs)(c,{className:`flex-row flex-wrap justify-between gap-2 px-1 py-2`,children:[(0,V.jsx)(c,{className:`flex-none`,children:(0,V.jsx)(y,{children:t})}),typeof n==`string`?(0,V.jsx)(y,{textBreakStrategy:`balanced`,className:`grow text-right text-textTertiary`,children:n}):(0,V.jsx)(c,{className:`items-end`,children:n})]})}function z({cardButtonProps:e,info:t,isLoading:n=!1,collapsible:r=!1,initialExpanded:i=!1}){let[a,ee]=(0,B.useState)(!r||i),[l,u]=(0,B.useState)(0),d=(0,B.useRef)(new s.Value(0)).current,f=(0,B.useMemo)(()=>(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(j,{}),(0,V.jsx)(c,{className:`gap-1`,children:t?.map((e,t)=>(0,V.jsx)(R,{...e},`info_val_${t}`))})]}),[t]);return(0,B.useEffect)(()=>{s.timing(d,{toValue:a?l:0,duration:250,useNativeDriver:!1}).start()},[a,l,d]),(0,V.jsx)(x,{variant:`elevated`,className:`p-4`,children:(0,V.jsx)(o,{disabled:!r,onPress:()=>{ee(e=>!e)},children:n?(0,V.jsx)(c,{className:`py-4`,children:(0,V.jsx)(_,{})}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(C,{className:`px-0`,disabled:!0,numberOfLines:0,rightIcon:r?a?F:M:void 0,...e}),(0,V.jsx)(V.Fragment,{children:r?(0,V.jsxs)(s.View,{style:{height:d,overflow:`hidden`},children:[(0,V.jsx)(c,{style:{position:`absolute`,opacity:0,zIndex:-1,left:0,right:0},pointerEvents:`none`,onLayout:e=>{l===0&&u(e.nativeEvent.layout.height)},children:(0,V.jsx)(c,{children:f})}),(0,V.jsx)(c,{style:{opacity:l===0?0:1},children:f})]}):(0,V.jsx)(c,{children:f})})]})})})}var B,V;function H(){return(H=e((()=>{B=n(),r(),g(),b(),S(),A(),v(),P(),L(),V=p(),f.OS===`android`&&u.setLayoutAnimationEnabledExperimental&&u.setLayoutAnimationEnabledExperimental(!0),z.__docgenInfo={description:``,methods:[],displayName:`InfoCard`,props:{cardButtonProps:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  title?: string | null;
  leftIcon?: React.ComponentType;
  className?: string | null;
  subTitle?: string | null;
  subTitleIcon?: Icon;
  rightIcon?: Icon;
  secondaryText?: string | null;
  statusTag?: string | null;
  statusTagColor?: string | null;
  eyebrowTimestamp?: string | null;
  eyebrowTitle?: string | null;
  border?: boolean;
  backgroundColor?: string | null;
  taskProgressBar?: TreatmentProgressItem[];
  onPress?: () => void;
  disabled?: boolean;
  toggleEnabled?: boolean;
  onToggleChange?: (value: boolean) => void;
  variant?: 'elevated';
  numberOfLines?: number;
}`,signature:{properties:[{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`leftIcon`,value:{name:`ReactComponentType`,raw:`React.ComponentType`,required:!1}},{key:`className`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`subTitle`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`subTitleIcon`,value:{name:`union`,raw:`FAIconName | React.ComponentType<SvgProps>`,elements:[{name:`union['name']`,raw:`IconProps['name']`},{name:`ReactComponentType`,raw:`React.ComponentType<SvgProps>`,elements:[{name:`SvgProps`}]}],required:!1}},{key:`rightIcon`,value:{name:`union`,raw:`FAIconName | React.ComponentType<SvgProps>`,elements:[{name:`union['name']`,raw:`IconProps['name']`},{name:`ReactComponentType`,raw:`React.ComponentType<SvgProps>`,elements:[{name:`SvgProps`}]}],required:!1}},{key:`secondaryText`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`statusTag`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`statusTagColor`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`eyebrowTimestamp`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`eyebrowTitle`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`border`,value:{name:`boolean`,required:!1}},{key:`backgroundColor`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`taskProgressBar`,value:{name:`Array`,elements:[{name:`TreatmentProgressItem`}],raw:`TreatmentProgressItem[]`,required:!1}},{key:`onPress`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1}},{key:`disabled`,value:{name:`boolean`,required:!1}},{key:`toggleEnabled`,value:{name:`boolean`,required:!1}},{key:`onToggleChange`,value:{name:`signature`,type:`function`,raw:`(value: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`value`}],return:{name:`void`}},required:!1}},{key:`variant`,value:{name:`literal`,value:`'elevated'`,required:!1}},{key:`numberOfLines`,value:{name:`number`,required:!1}}]}},description:``},info:{required:!1,tsType:{name:`Array`,elements:[{name:`union`,raw:`InfoProps | null`,elements:[{name:`signature`,type:`object`,raw:`{
  title?: string | null;
  value?: string | ReactElement | null;
}`,signature:{properties:[{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`value`,value:{name:`union`,raw:`string | ReactElement | null`,elements:[{name:`string`},{name:`ReactElement`},{name:`null`}],required:!1}}]}},{name:`null`}]}],raw:`Array<InfoProps | null>`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},collapsible:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},initialExpanded:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}}})))()}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),r(),H(),te(),O(),U=p(),W={title:`Commons/Components/InfoCard`,component:z,decorators:[e=>(0,U.jsx)(c,{style:{padding:16},children:(0,U.jsx)(e,{})})]},G=[{title:`Tegund`,value:`Blóðmeinafræði
    Klínísk lífefnafræði
    Tekið af blóðtökusveit`},{title:`Tímasetning`,value:`30.11.2026 14:15`},{title:`Staðsetning`,value:`HNE (FV-A4)`},{title:`Læknir`,value:`Óskar Einarsson`},{title:`Staða`,value:`Beiðni send`}],K={args:{cardButtonProps:{title:`Blóðmeinafræði`,leftIcon:k,eyebrowTitle:`Blóðrannsókn`,eyebrowTimestamp:`30.11.26 14:15`},info:G},render:e=>(0,U.jsx)(z,{...e,info:e.info?.map(e=>({title:e.title,value:e.title===`Staða`?(0,U.jsx)(w,{title:e.value||``}):e.value}))})},q=[{title:`Stutt`,value:`Stutt`},{title:`Multiline`,value:`Blóðmeinafræði
    Klínísk lífefnafræði
    Tekið af blóðtökusveit`},{title:`Miðlungs`,value:`Aðeins lengri texti`},{title:`Langt`,value:`Allra lengsta sem kemst fyrir í einni línu---`},{title:`Lengra`,value:`Kemst útfyrir fyrstu línuna þótt ekki multiline`},{title:`Mjög Langt`,value:`Rosalega langur texti fyrir þegar það birtist fyrir notendur sem þurfa sérstaklega langan texta`},{title:`Langt multiline`,value:`Rosalega langur texti fyrir þegar það birtist
    Önnur lína af svakalega löngum texta og fleira og meira`}],J={args:{cardButtonProps:{title:`Blóðmeinafræði`,leftIcon:k,eyebrowTitle:`Blóðrannsókn`},info:q},render:e=>(0,U.jsx)(z,{...e,info:e.info?.map(e=>({title:e.title,value:e.title===`Staða`?(0,U.jsx)(w,{title:e.value||``}):e.value}))})},Y={args:{cardButtonProps:{title:`Blóðmeinafræði`,leftIcon:k,eyebrowTitle:`Blóðrannsókn`,eyebrowTimestamp:`30.11.26 14:15`},info:q,collapsible:!0},render:e=>(0,U.jsx)(z,{...e,info:e.info?.map(e=>({title:e.title,value:e.title===`Staða`?(0,U.jsx)(w,{title:e.value||``}):e.value}))})},X={args:{cardButtonProps:{title:``},info:[]}},Z={args:{cardButtonProps:{title:`Loading state`},info:void 0,isLoading:!0}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    cardButtonProps: {
      title: 'Blóðmeinafræði',
      leftIcon: BloodTest,
      eyebrowTitle: 'Blóðrannsókn',
      eyebrowTimestamp: '30.11.26 14:15'
    },
    info: sampleInfo
  },
  render: (args: StoryProps) => {
    return <InfoCard {...args} info={args.info?.map(x => ({
      title: x.title,
      // Nativewind doesn't allow non-serializable props, so we do it like this to showcase passing JSX elements in value
      value: x.title === 'Staða' ? <Tag title={x.value || ''} /> : x.value
    }))} />;
  }
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    cardButtonProps: {
      title: 'Blóðmeinafræði',
      leftIcon: BloodTest,
      eyebrowTitle: 'Blóðrannsókn'
    },
    info: lengthSampleInfo
  },
  render: (args: StoryProps) => {
    return <InfoCard {...args} info={args.info?.map(x => ({
      title: x.title,
      // Nativewind doesn't allow non-serializable props, so we do it like this to showcase passing JSX elements in value
      value: x.title === 'Staða' ? <Tag title={x.value || ''} /> : x.value
    }))} />;
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    cardButtonProps: {
      title: 'Blóðmeinafræði',
      leftIcon: BloodTest,
      eyebrowTitle: 'Blóðrannsókn',
      eyebrowTimestamp: '30.11.26 14:15'
    },
    info: lengthSampleInfo,
    collapsible: true
  },
  render: (args: StoryProps) => {
    return <InfoCard {...args} info={args.info?.map(x => ({
      title: x.title,
      // Nativewind doesn't allow non-serializable props, so we do it like this to showcase passing JSX elements in value
      value: x.title === 'Staða' ? <Tag title={x.value || ''} /> : x.value
    }))} />;
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    cardButtonProps: {
      title: ''
    } as any,
    info: []
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    cardButtonProps: {
      title: 'Loading state'
    } as any,
    info: undefined,
    isLoading: true
  }
}`,...Z.parameters?.docs?.source}}},Q=[`Default`,`TextLength`,`Collapsible`,`EmptyInfo`,`Loading`]})))()}$();export{Y as Collapsible,K as Default,X as EmptyInfo,Z as Loading,J as TextLength,Q as __namedExportsOrder,W as default};