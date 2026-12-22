import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{Mt as n,O as r,b as i,dt as a,ft as o}from"./iframe-B95waPvb.js";import{_ as s,d as c,n as l,r as u,t as d,u as f,y as p}from"./module-CUzCn8uM.js";import{n as m,t as h}from"./FontAwesome-DcjLLovZ.js";function g({icon:e,color:t=`iconIconPrimary`,variant:n=`regular`,size:r=32,fill:i=!1,className:o}){let s=u(),c=(0,_.useMemo)(()=>typeof e==`string`?()=>(0,v.jsx)(h,{name:e,size:x(r,i),variant:n,color:s[t]}):()=>_.createElement(e,{width:`100%`,height:`100%`,fill:s[t]}),[e,n,r,i,t,s]);return(0,v.jsx)(a,{className:p(y({size:r,fill:i}),o),children:_.createElement(c)})}var _,v,y,b,x;function S(){return(S=e((()=>{_=t(n()),r(),d(),c(),s(),m(),v=i(),y=f(`aspect-square items-center justify-center`,{variants:{size:{16:[`w-4 h-4`],24:[`w-6 h-6`],32:[`w-8 h-8 p-1.5`],40:[`w-10 h-10 p-2`],48:[`w-12 h-12`]},fill:{true:[`p-0`],false:[]}},defaultVariants:{size:32,fill:!1}}),b=.875,x=(e,t)=>{if(t)return Math.round((e??32)*b);switch(e){case 16:return 12;case 24:return 14;case 32:return 16;case 40:return 20;case 48:return 32}return 20},g.__docgenInfo={description:`Implements resizable icons with predefined sizes and colors

The sizes are the following (total size/icon size):
xxs:    16/12

xs:     24/16

Small:  32/20

Medium: 40/24 (default)

Large:  48/32

With \`fill\` the padding is removed and the icon takes up 7/8 of the total size (e.g. 32/28).`,methods:[],displayName:`AppIcon`,props:{icon:{required:!0,tsType:{name:`union`,raw:`FAIconName | React.ComponentType<SvgProps>`,elements:[{name:`union['name']`,raw:`IconProps['name']`},{name:`ReactComponentType`,raw:`React.ComponentType<SvgProps>`,elements:[{name:`SvgProps`}]}]},description:``},className:{required:!1,tsType:{name:`string`},description:``},color:{required:!1,tsType:{name:`unknown`},description:``,defaultValue:{value:`'iconIconPrimary'`,computed:!1}},variant:{required:!1,tsType:{name:`union['variant']`,raw:`IconProps['variant']`},description:``,defaultValue:{value:`'regular'`,computed:!1}},size:{defaultValue:{value:`32`,computed:!1},required:!1},fill:{defaultValue:{value:`false`,computed:!1},required:!1}}}})))()}export{S as n,g as t};