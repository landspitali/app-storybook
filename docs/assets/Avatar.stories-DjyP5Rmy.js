import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{r as n}from"./client-BW70DHsE.js";import{E as r,bt as i,dt as a,ft as o,i as s,n as c,r as l,v as u,yt as d}from"./iframe-n90x0Xd7.js";import{n as f,t as p}from"./useColors-uS4YpV-R.js";import{n as m,t as h}from"./Text-BqSngVsc.js";import{n as g,r as _}from"./colors-DrBUasTu.js";function v({userName:e,size:t=40,style:n}){let r=(0,y.useMemo)(()=>e?.at(0)?.toUpperCase(),[e])||``,i=f(),o=g(i.border);return(0,b.jsx)(a,{style:[S.container,{backgroundColor:r?x.at((r?.charCodeAt(0)||0)%x.length):i.backgroundBgBrandSubtle,width:t,height:t,borderColor:`rgba(${o.r}, ${o.g}, ${o.b}, 0.4)`},n],children:r&&(0,b.jsx)(h,{className:`font-semibold`,style:{lineHeight:t-4,textAlign:`center`,fontSize:t*.5,textAlignVertical:`center`,color:`white`},children:r})})}var y,b,x,S;function C(){return(C=e((()=>{y=t(n()),r(),m(),p(),b=u(),x=[`#1565D8`,`#1E40AF`,`#1D4ED8`,`#C62828`,`#B91C1C`,`#15803D`,`#166534`,`#6B21A8`,`#7C3AED`,`#0F766E`,`#0E7490`,`#BE185D`],S=i.create({container:{position:`relative`,overflow:`hidden`,borderRadius:100,justifyContent:`center`,alignItems:`center`,borderWidth:2}}),v.__docgenInfo={description:``,methods:[],displayName:`Avatar`,props:{userName:{required:!1,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:``},size:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`40`,computed:!1}},style:{required:!1,tsType:{name:`union`,raw:`ViewStyle | ViewStyle[]`,elements:[{name:`ViewStyle`},{name:`Array`,elements:[{name:`ViewStyle`}],raw:`ViewStyle[]`}]},description:``}}}})))()}var w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),r(),c(),C(),w=u(),T={title:`Commons/Components/Avatar`,component:v,decorators:[e=>(0,w.jsx)(a,{style:{flex:1,justifyContent:`flex-start`,alignItems:`center`,paddingTop:100},children:(0,w.jsx)(e,{})})],argTypes:{size:{control:{type:`number`},defaultValue:40}}},E=`a á b d ð e é f g h i í j k l m n o ó p r s t u ú v x y ý þ æ ö`.split(` `),console.log(E),D={args:{size:40},render:({size:e})=>(0,w.jsx)(l,{style:{display:`flex`,padding:16},contentContainerStyle:{flexDirection:`row`,flexWrap:`wrap`,justifyContent:`center`,gap:12},children:E.map(t=>(0,w.jsx)(a,{style:{display:`flex`},children:(0,w.jsx)(v,{size:e,userName:t},t)}))})},O={render:()=>(0,w.jsx)(v,{})},k={args:{size:80},render:({size:e})=>(0,w.jsx)(l,{style:{display:`flex`,padding:16},contentContainerStyle:{flexDirection:`row`,flexWrap:`wrap`,justifyContent:`center`,gap:12},children:E.map(t=>(0,w.jsx)(a,{style:{display:`flex`},children:(0,w.jsx)(v,{size:e,userName:t},t)}))})},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    size: 40
  },
  render: ({
    size
  }: AvatarProps) => <ScrollView style={{
    display: 'flex',
    padding: 16
  }} contentContainerStyle={{
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12
  }}>
      {alphabet.map(val => <View style={{
      display: 'flex'
    }}>
          <Avatar size={size} key={val} userName={val} />
        </View>)}
    </ScrollView>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <Avatar />
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    size: 80
  },
  render: ({
    size
  }: AvatarProps) => <ScrollView style={{
    display: 'flex',
    padding: 16
  }} contentContainerStyle={{
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12
  }}>
      {alphabet.map(val => <View style={{
      display: 'flex'
    }}>
          <Avatar size={size} key={val} userName={val} />
        </View>)}
    </ScrollView>
}`,...k.parameters?.docs?.source}}},A=[`Default`,`Empty`,`Large`]})))()}j();export{D as Default,O as Empty,k as Large,A as __namedExportsOrder,T as default};