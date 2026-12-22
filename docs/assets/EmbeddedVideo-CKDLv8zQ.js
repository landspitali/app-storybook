import{a as e,n as t,o as n,t as r}from"./rolldown-runtime-CRPlNszT.js";import{ot as i}from"./iframe-DGP6A31I.js";import{r as a}from"./client-BA_u-2vq.js";import{bt as o,f as s,h as c,m as l,p as u,r as d,t as f,xt as p}from"./jsx-runtime-C2YpaNcU.js";import{r as m,t as h}from"./bundle-mjs-6uFTrGyL.js";import{n as g,t as _}from"./Spinner-B4_B9P_7.js";var v=r((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,t.default=(u(),e(s)).StyleSheet.create({container:{flex:1,overflow:`hidden`},loadingOrErrorView:{position:`absolute`,flex:1,justifyContent:`center`,alignItems:`center`,height:`100%`,width:`100%`,backgroundColor:`white`},loadingProgressBar:{height:20},errorText:{fontSize:14,textAlign:`center`,marginBottom:2},errorTextTitle:{fontSize:15,fontWeight:`500`,marginBottom:10},webView:{backgroundColor:`#ffffff`},flexStart:{alignSelf:`flex-start`},colorRed:{color:`red`}})})),y=r((t=>{var n=i();Object.defineProperty(t,"__esModule",{value:!0}),t.default=t.WebView=void 0,n(a());var r=(u(),e(s)),o=n(v()),c=d();t.default=t.WebView=function(){return(0,c.jsx)(r.View,{style:o.default.flexStart,children:(0,c.jsx)(r.Text,{style:o.default.colorRed,children:`React Native WebView does not support this platform.`})})}})),b,x;function S(){return(S=t((()=>{b=n(y()),x=b.default})))()}function C(e,t){let n=t.replace(/"/g,`&quot;`);return`<!DOCTYPE html>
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
</html>`}function w(e,t){let[n,r]=(0,E.useState)();return(0,E.useEffect)(()=>{if(!t)return;let n=new AbortController;return r(void 0),fetch(`${k}?url=${encodeURIComponent(e)}`,{signal:n.signal}).then(e=>e.ok?e.json():void 0).then(e=>{e?.width&&e?.height&&r(e.width/e.height)}).catch(()=>{}),()=>n.abort()},[e,t]),n}function T({uri:e,title:t=``,aspectRatio:n,className:r,style:i,...a}){let[s,l]=(0,E.useState)(!0),[u,d]=(0,E.useState)(),{height:f}=c(),p=w(e,n===void 0),h=n??p??A,g=f*j,v=u?Math.min(u,g*h):`100%`;return(0,D.jsx)(o,{className:`w-full items-center`,onLayout:e=>d(e.nativeEvent.layout.width),children:(0,D.jsxs)(o,{accessibilityLabel:t||void 0,className:m(`overflow-hidden rounded-lg bg-black`,r),style:[{width:v,aspectRatio:h},i],...a,children:[(0,D.jsx)(x,{source:{html:C(e,t),baseUrl:O},style:{backgroundColor:`transparent`},allowsInlineMediaPlayback:!0,allowsFullscreenVideo:!0,mediaPlaybackRequiresUserAction:!0,scrollEnabled:!1,onLoadEnd:()=>l(!1),onOpenWindow:()=>{}}),s&&(0,D.jsx)(o,{className:`absolute inset-0 items-center justify-center`,children:(0,D.jsx)(_,{})})]})})}var E,D,O,k,A,j;function M(){return(M=t((()=>{E=n(a()),u(),S(),h(),g(),D=f(),O=`https://www.landspitali.is`,k=`https://vimeo.com/api/oembed.json`,A=16/9,j=.6,T.__docgenInfo={description:``,methods:[],displayName:`EmbeddedVideo`,props:{uri:{required:!0,tsType:{name:`string`},description:``},title:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},aspectRatio:{required:!1,tsType:{name:`number`},description:``}}}})))()}export{M as n,T as t};