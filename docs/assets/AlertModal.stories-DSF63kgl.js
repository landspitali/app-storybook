import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{r as n}from"./client-BW70DHsE.js";import{n as r,t as i}from"./useTranslation-CqXy7-be.js";import{B as a,E as o,F as s,I as c,L as l,R as u,bt as d,dt as f,ft as p,mt as m,pt as h,v as g,yt as _,z as v}from"./iframe-n90x0Xd7.js";import{r as y,t as b}from"./bundle-mjs-Dl858AZQ.js";import{n as x,t as S}from"./Text-BqSngVsc.js";import{n as C,t as w}from"./AppButton-D0Vf7fTu.js";import{n as T,t as E}from"./Card-CHlNvblf.js";var D,O,k,A,j;function M(){return(M=e((()=>{D=t(n()),o(),O=g(),k=e=>{switch(e){case`dark`:return`rgba(0,0,0,0.35)`;case`light`:return`rgba(255,255,255,0.35)`;case`xlight`:return`rgba(255,255,255,0.2)`;case`prominent`:return`rgba(255,255,255,0.45)`;default:return`rgba(255,255,255,0.28)`}},A=D.forwardRef(({blurAmount:e=10,blurType:t=`regular`,reducedTransparencyFallbackColor:n,style:r,children:i,...a},o)=>{let s=n??k(String(t)),c=h.OS===`web`?{backdropFilter:`blur(${e}px)`,WebkitBackdropFilter:`blur(${e}px)`,backgroundColor:s}:null;return(0,O.jsx)(f,{ref:o,style:[j.base,c,r],...a,children:i})}),A.displayName=`BlurView`,j=d.create({base:{overflow:`hidden`}}),A.__docgenInfo={description:``,methods:[],displayName:`BlurView`,props:{blurType:{required:!1,tsType:{name:`union`,raw:`'xlight' | 'light' | 'dark' | 'regular' | 'prominent' | string`,elements:[{name:`literal`,value:`'xlight'`},{name:`literal`,value:`'light'`},{name:`literal`,value:`'dark'`},{name:`literal`,value:`'regular'`},{name:`literal`,value:`'prominent'`},{name:`string`}]},description:``,defaultValue:{value:`'regular'`,computed:!1}},blurAmount:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`10`,computed:!1}},reducedTransparencyFallbackColor:{required:!1,tsType:{name:`string`},description:``}}}})))()}var N,P;function F(){return(F=e((()=>{o(),M(),i(),b(),C(),T(),x(),N=g(),P=({visible:e,onClose:t,onConfirm:n,title:i,subtitle:a,confirmButtonProps:o,closeButtonProps:c})=>{let{t:u}=r([`appointments`,`timeline`]);return(0,N.jsx)(l,{transparent:!0,visible:e,animationType:`fade`,statusBarTranslucent:!0,onRequestClose:t,children:(0,N.jsxs)(s,{className:`flex-1 items-center justify-center`,onPress:t,children:[(0,N.jsx)(A,{blurAmount:1,style:d.absoluteFill}),(0,N.jsx)(s,{className:`w-full`,onPress:()=>{},children:(0,N.jsxs)(E,{className:`mx-8 items-center justify-center gap-y-2 rounded-[14px] bg-backgroundBgPrimary px-3 pb-2 pt-4`,children:[(0,N.jsxs)(f,{className:`px-2`,children:[(0,N.jsx)(S,{className:`text-center text-lg/6 font-semibold`,children:i}),a?(0,N.jsx)(S,{className:`text-center text-sm text-textTextSecondary`,children:a}):null]}),(0,N.jsxs)(f,{className:`flex-row gap-x-2`,children:[(0,N.jsx)(w,{round:!0,onPress:t,className:y([`flex-1`,c?.className]),variant:`secondary`,size:`small`,outline:!1,title:u(`timeline:Hætta við`),...c}),(0,N.jsx)(w,{round:!0,onPress:n,className:y([`flex-1`,o?.className]),size:`small`,title:u(`appointments:Staðfesta`),...o})]})]})})]})})},P.__docgenInfo={description:``,methods:[],displayName:`AlertModal`,props:{visible:{required:!0,tsType:{name:`boolean`},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onConfirm:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},confirmButtonProps:{required:!1,tsType:{name:`Partial`,elements:[{name:`Omit`,elements:[{name:`intersection`,raw:`{
  title?: string;
  onPress: () => void;
  type?: 'text' | 'icon';
  disabled?: boolean;
  isLoading?: boolean;
  style?: StyleProp<ViewStyle>;
  iconLeft?: JSX.Element;
  iconRight?: JSX.Element;
  iconPosition?: 'right' | 'left';
  textClassName?: string;
  className?: string;
} & TouchableOpacityProps &
  VariantProps<typeof buttonStyles> &
  // Pick the name key from IconProps and rename it to 'instance' to fit with Figma docs
  Rename<Partial<Pick<IconProps, 'name'>>, 'name', 'instance'>`,elements:[{name:`signature`,type:`object`,raw:`{
  title?: string;
  onPress: () => void;
  type?: 'text' | 'icon';
  disabled?: boolean;
  isLoading?: boolean;
  style?: StyleProp<ViewStyle>;
  iconLeft?: JSX.Element;
  iconRight?: JSX.Element;
  iconPosition?: 'right' | 'left';
  textClassName?: string;
  className?: string;
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!1}},{key:`onPress`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}},{key:`type`,value:{name:`union`,raw:`'text' | 'icon'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'icon'`}],required:!1}},{key:`disabled`,value:{name:`boolean`,required:!1}},{key:`isLoading`,value:{name:`boolean`,required:!1}},{key:`style`,value:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`,required:!1}},{key:`iconLeft`,value:{name:`JSX.Element`,required:!1}},{key:`iconRight`,value:{name:`JSX.Element`,required:!1}},{key:`iconPosition`,value:{name:`union`,raw:`'right' | 'left'`,elements:[{name:`literal`,value:`'right'`},{name:`literal`,value:`'left'`}],required:!1}},{key:`textClassName`,value:{name:`string`,required:!1}},{key:`className`,value:{name:`string`,required:!1}}]}},{name:`TouchableOpacityProps`},{name:`VariantProps`,elements:[{name:`buttonStyles`}],raw:`VariantProps<typeof buttonStyles>`},{name:`Rename`,elements:[{name:`Partial`,elements:[{name:`Pick`,elements:[{name:`union`,raw:`| ({ variant: 'regular'; name: FA6RegularIconsType } & IconCommonProps)
| ({ variant: 'brand'; name: FA6BrandIconsType } & IconCommonProps)
| ({ variant: 'solid'; name: FA6SolidIconsType } & IconCommonProps)
| ({ variant: 'light'; name: FA6LightIconsType } & IconCommonProps)
| ({ variant: 'thin'; name: FA6ThinIconsType } & IconCommonProps)
| ({ variant: 'duotone'; name: FA6DuotoneIconsType } & IconCommonProps)
| ({ variant: 'sharpSolid'; name: FA6SharpSolidIconsType } & IconCommonProps)
| ({ variant: 'sharpThin'; name: FA6SharpThinIconsType } & IconCommonProps)
| ({ variant: 'sharpLight'; name: FA6SharpLightIconsType } & IconCommonProps)
| ({ variant: 'sharp'; name: FA6SharpIconsType } & IconCommonProps)`,elements:[{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`}]},{name:`literal`,value:`'name'`}],raw:`Pick<IconProps, 'name'>`}],raw:`Partial<Pick<IconProps, 'name'>>`},{name:`literal`,value:`'name'`},{name:`literal`,value:`'instance'`}],raw:`Rename<Partial<Pick<IconProps, 'name'>>, 'name', 'instance'>`}]},{name:`literal`,value:`'onPress'`}],raw:`Omit<AppButtonProps, 'onPress'>`}],raw:`Partial<Omit<AppButtonProps, 'onPress'>>`},description:``},closeButtonProps:{required:!1,tsType:{name:`Partial`,elements:[{name:`Omit`,elements:[{name:`intersection`,raw:`{
  title?: string;
  onPress: () => void;
  type?: 'text' | 'icon';
  disabled?: boolean;
  isLoading?: boolean;
  style?: StyleProp<ViewStyle>;
  iconLeft?: JSX.Element;
  iconRight?: JSX.Element;
  iconPosition?: 'right' | 'left';
  textClassName?: string;
  className?: string;
} & TouchableOpacityProps &
  VariantProps<typeof buttonStyles> &
  // Pick the name key from IconProps and rename it to 'instance' to fit with Figma docs
  Rename<Partial<Pick<IconProps, 'name'>>, 'name', 'instance'>`,elements:[{name:`signature`,type:`object`,raw:`{
  title?: string;
  onPress: () => void;
  type?: 'text' | 'icon';
  disabled?: boolean;
  isLoading?: boolean;
  style?: StyleProp<ViewStyle>;
  iconLeft?: JSX.Element;
  iconRight?: JSX.Element;
  iconPosition?: 'right' | 'left';
  textClassName?: string;
  className?: string;
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!1}},{key:`onPress`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}},{key:`type`,value:{name:`union`,raw:`'text' | 'icon'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'icon'`}],required:!1}},{key:`disabled`,value:{name:`boolean`,required:!1}},{key:`isLoading`,value:{name:`boolean`,required:!1}},{key:`style`,value:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`,required:!1}},{key:`iconLeft`,value:{name:`JSX.Element`,required:!1}},{key:`iconRight`,value:{name:`JSX.Element`,required:!1}},{key:`iconPosition`,value:{name:`union`,raw:`'right' | 'left'`,elements:[{name:`literal`,value:`'right'`},{name:`literal`,value:`'left'`}],required:!1}},{key:`textClassName`,value:{name:`string`,required:!1}},{key:`className`,value:{name:`string`,required:!1}}]}},{name:`TouchableOpacityProps`},{name:`VariantProps`,elements:[{name:`buttonStyles`}],raw:`VariantProps<typeof buttonStyles>`},{name:`Rename`,elements:[{name:`Partial`,elements:[{name:`Pick`,elements:[{name:`union`,raw:`| ({ variant: 'regular'; name: FA6RegularIconsType } & IconCommonProps)
| ({ variant: 'brand'; name: FA6BrandIconsType } & IconCommonProps)
| ({ variant: 'solid'; name: FA6SolidIconsType } & IconCommonProps)
| ({ variant: 'light'; name: FA6LightIconsType } & IconCommonProps)
| ({ variant: 'thin'; name: FA6ThinIconsType } & IconCommonProps)
| ({ variant: 'duotone'; name: FA6DuotoneIconsType } & IconCommonProps)
| ({ variant: 'sharpSolid'; name: FA6SharpSolidIconsType } & IconCommonProps)
| ({ variant: 'sharpThin'; name: FA6SharpThinIconsType } & IconCommonProps)
| ({ variant: 'sharpLight'; name: FA6SharpLightIconsType } & IconCommonProps)
| ({ variant: 'sharp'; name: FA6SharpIconsType } & IconCommonProps)`,elements:[{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`},{name:`unknown`}]},{name:`literal`,value:`'name'`}],raw:`Pick<IconProps, 'name'>`}],raw:`Partial<Pick<IconProps, 'name'>>`},{name:`literal`,value:`'name'`},{name:`literal`,value:`'instance'`}],raw:`Rename<Partial<Pick<IconProps, 'name'>>, 'name', 'instance'>`}]},{name:`literal`,value:`'onPress'`}],raw:`Omit<AppButtonProps, 'onPress'>`}],raw:`Partial<Omit<AppButtonProps, 'onPress'>>`},description:``}}}})))()}var I,L,R,z,B;function V(){return(V=e((()=>{I=n(),o(),F(),L=g(),R={title:`Commons/Components/AlertModal`,component:P,decorators:[(e,t)=>{let[n,r]=(0,I.useState)(!1);return(0,L.jsxs)(f,{style:{flex:1,justifyContent:`center`,alignItems:`center`},children:[(0,L.jsx)(v,{title:`Show Modal`,onPress:()=>r(!0)}),(0,L.jsx)(P,{...t.args,visible:n,onClose:()=>{r(!1),t.args.onClose?.()},onConfirm:()=>{r(!1),t.args.onConfirm?.()}})]})}],tags:[`autodocs`]},z={args:{title:`Alert`,subtitle:`This is an alert message`}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Alert',
    subtitle: 'This is an alert message'
  }
}`,...z.parameters?.docs?.source}}},B=[`Default`]})))()}V();export{z as Default,B as __namedExportsOrder,R as default};