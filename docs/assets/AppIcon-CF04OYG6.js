import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{_ as n,v as r}from"./iframe-Dpl2c_pO.js";import{r as i}from"./client-BA_u-2vq.js";import{bt as a,p as o,t as s,xt as c}from"./jsx-runtime-C2YpaNcU.js";import{f as l,n as u,p as d,r as f,t as p}from"./module-DG5luVPj.js";import{r as m,t as h}from"./bundle-mjs-6uFTrGyL.js";function g({icon:e,color:t=`iconIconPrimary`,variant:r=`regular`,size:i=32,fill:o=!1,className:s}){let c=f(),l=(0,_.useMemo)(()=>typeof e==`string`?()=>(0,v.jsx)(n,{name:e,size:x(i,o),variant:r,color:c[t]}):()=>_.createElement(e,{width:`100%`,height:`100%`,fill:c[t]}),[e,r,i,o,t,c]);return(0,v.jsx)(a,{className:m(y({size:i,fill:o}),s),children:_.createElement(l)})}var _,v,y,b,x;function S(){return(S=e((()=>{_=t(i()),o(),p(),d(),h(),r(),v=s(),y=l(`aspect-square items-center justify-center`,{variants:{size:{16:[`w-4 h-4`],24:[`w-6 h-6`],32:[`w-8 h-8 p-1.5`],40:[`w-10 h-10 p-2`],48:[`w-12 h-12`]},fill:{true:[`p-0`],false:[]}},defaultVariants:{size:32,fill:!1}}),b=.875,x=(e,t)=>{if(t)return Math.round((e??32)*b);switch(e){case 16:return 12;case 24:return 14;case 32:return 16;case 40:return 20;case 48:return 32}return 20},g.__docgenInfo={description:`Implements resizable icons with predefined sizes and colors

The sizes are the following (total size/icon size):
xxs:    16/12

xs:     24/16

Small:  32/20

Medium: 40/24 (default)

Large:  48/32

With \`fill\` the padding is removed and the icon takes up 7/8 of the total size (e.g. 32/28).`,methods:[],displayName:`AppIcon`,props:{icon:{required:!0,tsType:{name:`union`,raw:`FAIconName | React.ComponentType<SvgProps>`,elements:[{name:`union['name']`,raw:`IconProps['name']`},{name:`ReactComponentType`,raw:`React.ComponentType<SvgProps>`,elements:[{name:`SvgProps`}]}]},description:``},className:{required:!1,tsType:{name:`string`},description:``},color:{required:!1,tsType:{name:`unknown`},description:``,defaultValue:{value:`'iconIconPrimary'`,computed:!1}},variant:{required:!1,tsType:{name:`union['variant']`,raw:`IconProps['variant']`},description:``,defaultValue:{value:`'regular'`,computed:!1}},size:{defaultValue:{value:`32`,computed:!1},required:!1},fill:{defaultValue:{value:`false`,computed:!1},required:!1}}}})))()}export{S as n,g as t};