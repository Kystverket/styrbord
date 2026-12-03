import{S as b,bm as a,j as e,d as m,r as k,ah as d}from"./iframe-Ba5xSwFt.js";import{a as R}from"./atlas 1-DK2KYHpu.js";import{p as I}from"./Pikekyst Oppskrift-Mt2fCVYl.js";import{g as N,t as T}from"./tekstfil-D6SNzLkw.js";import"./preload-helper-Dp1pzeXC.js";const _={files:[{contentType:"image",fileName:"Atlas.png",fileSizeInBytes:37e5,src:R},{contentType:"pdf",fileName:"PikekystOppskrift.pdf",fileSizeInBytes:24e4,src:I},{contentType:"json",fileName:"Kartdata.json",fileSizeInBytes:1e3,data:N},{contentType:"txt",fileName:"tekstfil.txt",fileSizeInBytes:700,src:T}]},D={title:"Components/Data display/FilePreviewer",component:a,decorators:[b],tags:["autodocs","kyv","beta"],args:{animation:"slide",files:_.files},argTypes:{animation:{control:"radio",options:["slide","none"],description:"Animasjonstyper for transition",table:{type:{summary:"'slide' | 'none'"},defaultValue:{summary:"slide"}}},files:{control:"object",description:"Array av filer som vises",table:{type:{summary:"FileInfo[]"}}}}},s=i=>e.jsx(e.Fragment,{children:e.jsx(a,{animation:i.animation,children:i.files.map((r,n)=>e.jsx(m,{mt:2,children:e.jsx(a.Thumbnail,{file:r,index:n})},n))})}),l=i=>e.jsx(e.Fragment,{children:e.jsx(a,{animation:i.animation,children:e.jsx(m,{align:"start",horizontal:!0,gap:2,children:i.files.map((r,n)=>e.jsx(a.Thumbnail,{file:r,index:n},n))})})}),c=i=>{const r=k.useRef(null),n=()=>{var o;(o=r.current)==null||o.showModal()},F=()=>{var o;(o=r.current)==null||o.showModal(2)};return e.jsx(e.Fragment,{children:e.jsxs(m,{gap:2,width:"form-sidebar",children:[e.jsx("p",{children:"Click the button below to open the file preview dialog."}),e.jsx(d,{onClick:n,children:"Open with Ref"}),e.jsx(d,{onClick:F,children:"Open on item with index 2"}),e.jsx(a,{animation:i.animation,files:i.files,ref:r})]})})},t=i=>e.jsx(e.Fragment,{children:e.jsx(m,{gap:2,width:"form-sidebar",children:e.jsx(a,{animation:i.animation,files:i.files,children:e.jsx(m,{align:"start",horizontal:!0,gap:2,children:i.files.map((r,n)=>e.jsx(a.Thumbnail,{file:r,index:n},n))})})})});t.args={animation:"none"};s.__docgenInfo={description:"",methods:[],displayName:"Default"};l.__docgenInfo={description:"",methods:[],displayName:"withFlex"};c.__docgenInfo={description:"",methods:[],displayName:"openWithRef"};t.__docgenInfo={description:"",methods:[],displayName:"withNoneAnimation"};const M=["Default","withFlex","openWithRef","withNoneAnimation"];var f,p,u;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`args => {
  return <>
      <FilePreviewer animation={args.animation}>
        {args.files.map((file, idx) => <Surface key={idx} mt={2}>
            <FilePreviewer.Thumbnail file={file} index={idx} />
          </Surface>)}
      </FilePreviewer>
    </>;
}`,...(u=(p=s.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var h,w,x;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`args => {
  return <>
      <FilePreviewer animation={args.animation}>
        <Surface align="start" horizontal gap={2}>
          {args.files.map((file, idx) => <FilePreviewer.Thumbnail file={file} key={idx} index={idx} />)}
        </Surface>
      </FilePreviewer>
    </>;
}`,...(x=(w=l.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};var g,v,y;c.parameters={...c.parameters,docs:{...(g=c.parameters)==null?void 0:g.docs,source:{originalSource:`args => {
  const filePreviewRef = useRef<FilePreviewRef>(null);
  const openPreview = () => {
    filePreviewRef.current?.showModal();
  };
  const openPreviewOnSecondItem = () => {
    filePreviewRef.current?.showModal(2);
  };
  return <>
      <Surface gap={2} width="form-sidebar">
        <p>Click the button below to open the file preview dialog.</p>
        <Button onClick={openPreview}>Open with Ref</Button>
        <Button onClick={openPreviewOnSecondItem}>Open on item with index 2</Button>
        <FilePreviewer animation={args.animation} files={args.files} ref={filePreviewRef} />
      </Surface>
    </>;
}`,...(y=(v=c.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var j,P,S;t.parameters={...t.parameters,docs:{...(j=t.parameters)==null?void 0:j.docs,source:{originalSource:`args => {
  return <>
      <Surface gap={2} width="form-sidebar">
        <FilePreviewer animation={args.animation} files={args.files}>
          <Surface align="start" horizontal gap={2}>
            {args.files.map((file, idx) => <FilePreviewer.Thumbnail file={file} key={idx} index={idx} />)}
          </Surface>
        </FilePreviewer>
      </Surface>
    </>;
}`,...(S=(P=t.parameters)==null?void 0:P.docs)==null?void 0:S.source}}};export{s as Default,M as __namedExportsOrder,D as default,c as openWithRef,l as withFlex,t as withNoneAnimation};
