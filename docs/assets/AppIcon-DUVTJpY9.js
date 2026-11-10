import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{r as n}from"./client-BW70DHsE.js";import{E as r,dt as i,ft as a,v as o}from"./iframe-n90x0Xd7.js";import{n as s,t as c}from"./bundle-mjs-Dl858AZQ.js";import{n as l,t as u}from"./dist-BCd0Qou4.js";import{n as d,t as f}from"./useColors-uS4YpV-R.js";import{n as p,t as m}from"./FontAwesome-B5oYNYEh.js";function h({icon:e,color:t=`iconIconPrimary`,variant:n=`regular`,size:r=32,className:a}){let o=d(),c=(0,g.useMemo)(()=>typeof e==`string`?()=>(0,_.jsx)(m,{name:e,size:y(r),variant:n,color:o[t]}):()=>g.createElement(e,{width:`100%`,height:`100%`,fill:o[t]}),[e,n,r,t,o]);return(0,_.jsx)(i,{className:s(a,v({size:r})),children:g.createElement(c)})}var g,_,v,y;function b(){return(b=e((()=>{g=t(n()),r(),l(),c(),p(),f(),_=o(),v=u(`aspect-square items-center justify-center`,{variants:{size:{16:[`w-4 h-4`],24:[`w-6 h-6`],32:[`w-8 h-8 p-1.5`],40:[`w-10 h-10 p-2`],48:[`w-12 h-12 p-2`]}},defaultVariants:{size:32}}),y=e=>{switch(e){case 16:return 12;case 24:return 14;case 32:return 16;case 40:return 20;case 48:return 32}return 20},h.__docgenInfo={description:`Implements resizable icons with predefined sizes and colors

The sizes are the following (total size/icon size):
xxs:    16/12

xs:     24/16

Small:  32/20

Medium: 40/24 (default)

Large:  48/32`,methods:[],displayName:`AppIcon`,props:{icon:{required:!0,tsType:{name:`union`,raw:`FAIconName | React.ComponentType<SvgProps>`,elements:[{name:`union['name']`,raw:`IconProps['name']`},{name:`ReactComponentType`,raw:`React.ComponentType<SvgProps>`,elements:[{name:`SvgProps`}]}]},description:``},className:{required:!1,tsType:{name:`string`},description:``},color:{required:!1,tsType:{name:`ReturnType`,elements:[{name:`useColors`}],raw:`ReturnType<typeof useColors>`},description:``,defaultValue:{value:`'iconIconPrimary'`,computed:!1}},variant:{required:!1,tsType:{name:`union['variant']`,raw:`IconProps['variant']`},description:``,defaultValue:{value:`'regular'`,computed:!1}},size:{defaultValue:{value:`32`,computed:!1},required:!1}}}})))()}export{b as n,h as t};