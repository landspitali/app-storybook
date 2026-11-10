import{a as e,n as t,o as n,t as r}from"./rolldown-runtime-BCiCTKAo.js";import{r as i}from"./client-BW70DHsE.js";import{D as a,E as o,O as s,T as c,_ as l,dt as u,ft as d,v as f,xt as p}from"./iframe-n90x0Xd7.js";import{r as m,t as h}from"./bundle-mjs-Dl858AZQ.js";import{n as g,t as _}from"./Spinner-CttH9GSw.js";var v=r((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,t.default=(o(),e(c)).StyleSheet.create({container:{flex:1,overflow:`hidden`},loadingOrErrorView:{position:`absolute`,flex:1,justifyContent:`center`,alignItems:`center`,height:`100%`,width:`100%`,backgroundColor:`white`},loadingProgressBar:{height:20},errorText:{fontSize:14,textAlign:`center`,marginBottom:2},errorTextTitle:{fontSize:15,fontWeight:`500`,marginBottom:10},webView:{backgroundColor:`#ffffff`},flexStart:{alignSelf:`flex-start`},colorRed:{color:`red`}})})),y=r((t=>{var n=l();Object.defineProperty(t,"__esModule",{value:!0}),t.default=t.WebView=void 0,n(i());var r=(o(),e(c)),a=n(v()),s=p();t.default=t.WebView=function(){return(0,s.jsx)(r.View,{style:a.default.flexStart,children:(0,s.jsx)(r.Text,{style:a.default.colorRed,children:`React Native WebView does not support this platform.`})})}})),b,x;function S(){return(S=t((()=>{b=n(y()),x=b.default})))()}function C(e,t){let n=t.replace(/"/g,`&quot;`);return`<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
    <style>
      html, body { margin: 0; padding: 0; height: 100%; background-color: #000; }
      iframe { border: 0; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <iframe
      src="${encodeURI(e)}"
      title="${n}"
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    ></iframe>
  </body>
</html>`}function w(e,t){let[n,r]=(0,E.useState)();return(0,E.useEffect)(()=>{if(!t)return;let n=new AbortController;return r(void 0),fetch(`${k}?url=${encodeURIComponent(e)}`,{signal:n.signal}).then(e=>e.ok?e.json():void 0).then(e=>{e?.width&&e?.height&&r(e.width/e.height)}).catch(()=>{}),()=>n.abort()},[e,t]),n}function T({uri:e,title:t=``,aspectRatio:n,className:r,style:i,...a}){let[o,c]=(0,E.useState)(!0),[l,d]=(0,E.useState)(),{height:f}=s(),p=w(e,n===void 0),h=n??p??A,g=f*j,v=l?Math.min(l,g*h):`100%`;return(0,D.jsx)(u,{className:`w-full items-center`,onLayout:e=>d(e.nativeEvent.layout.width),children:(0,D.jsxs)(u,{accessibilityLabel:t||void 0,className:m(`overflow-hidden rounded-lg bg-black`,r),style:[{width:v,aspectRatio:h},i],...a,children:[(0,D.jsx)(x,{source:{html:C(e,t),baseUrl:O},style:{backgroundColor:`transparent`},allowsInlineMediaPlayback:!0,allowsFullscreenVideo:!0,mediaPlaybackRequiresUserAction:!0,scrollEnabled:!1,onLoadEnd:()=>c(!1),onOpenWindow:()=>{}}),o&&(0,D.jsx)(u,{className:`absolute inset-0 items-center justify-center`,children:(0,D.jsx)(_,{})})]})})}var E,D,O,k,A,j;function M(){return(M=t((()=>{E=n(i()),o(),S(),h(),g(),D=f(),O=`https://www.landspitali.is`,k=`https://vimeo.com/api/oembed.json`,A=16/9,j=.6,T.__docgenInfo={description:``,methods:[],displayName:`EmbeddedVideo`,props:{uri:{required:!0,tsType:{name:`string`},description:``},title:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},aspectRatio:{required:!1,tsType:{name:`number`},description:``}}}})))()}var N,P,F,I,L,R;function z(){return(z=t((()=>{o(),M(),N=f(),P={title:`Commons/Components/EmbeddedVideo`,component:T,decorators:[e=>(0,N.jsx)(u,{style:{padding:16},children:(0,N.jsx)(e,{})})],argTypes:{aspectRatio:{control:`select`,options:[void 0,16/9,4/3,1,9/16]}},args:{uri:`https://player.vimeo.com/video/715284884`,title:`Papp`}},F={},I={args:{uri:`https://player.vimeo.com/video/1230936625`}},L={args:{aspectRatio:1}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    uri: 'https://player.vimeo.com/video/1230936625'
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    aspectRatio: 1
  }
}`,...L.parameters?.docs?.source}}},R=[`Default`,`Portrait`,`Square`]})))()}z();export{F as Default,I as Portrait,L as Square,R as __namedExportsOrder,P as default};