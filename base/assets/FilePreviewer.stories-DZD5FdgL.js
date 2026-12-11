var k=Object.defineProperty;var t=(i,n)=>k(i,"name",{value:n,configurable:!0});import{S as R,bm as a,j as e,d,r as I,ah as f}from"./iframe-DwzMgrHu.js";import{a as N}from"./atlas 1-DK2KYHpu.js";import{p as T}from"./Pikekyst Oppskrift-Mt2fCVYl.js";import{g as _,t as B}from"./tekstfil-D6SNzLkw.js";import"./preload-helper-WZGGo0DI.js";const O={files:[{contentType:"image",fileName:"Atlas.png",fileSizeInBytes:37e5,src:N},{contentType:"pdf",fileName:"PikekystOppskrift.pdf",fileSizeInBytes:24e4,src:T},{contentType:"json",fileName:"Kartdata.json",fileSizeInBytes:1e3,data:_},{contentType:"txt",fileName:"tekstfil.txt",fileSizeInBytes:700,src:B}]},W={title:"Komponenter/Datavisning/FilePreviewer",component:a,decorators:[R],tags:["autodocs","kyv","beta"],args:{animation:"slide",files:O.files},argTypes:{animation:{control:"radio",options:["slide","none"],description:"Animasjonstyper for transition",table:{type:{summary:"'slide' | 'none'"},defaultValue:{summary:"slide"}}},files:{control:"object",description:"Array av filer som vises",table:{type:{summary:"FileInfo[]"}}}}},l=t(i=>e.jsx(e.Fragment,{children:e.jsx(a,{animation:i.animation,children:i.files.map((n,r)=>e.jsx(d,{mt:2,children:e.jsx(a.Thumbnail,{file:n,index:r})},r))})}),"Default"),c=t(i=>e.jsx(e.Fragment,{children:e.jsx(a,{animation:i.animation,children:e.jsx(d,{align:"start",horizontal:!0,gap:2,children:i.files.map((n,r)=>e.jsx(a.Thumbnail,{file:n,index:r},r))})})}),"withFlex"),m=t(i=>{const n=I.useRef(null),r=t(()=>{var s;(s=n.current)==null||s.showModal()},"openPreview"),b=t(()=>{var s;(s=n.current)==null||s.showModal(2)},"openPreviewOnSecondItem");return e.jsx(e.Fragment,{children:e.jsxs(d,{gap:2,width:"form-sidebar",children:[e.jsx("p",{children:"Click the button below to open the file preview dialog."}),e.jsx(f,{onClick:r,children:"Open with Ref"}),e.jsx(f,{onClick:b,children:"Open on item with index 2"}),e.jsx(a,{animation:i.animation,files:i.files,ref:n})]})})},"openWithRef"),o=t(i=>e.jsx(e.Fragment,{children:e.jsx(d,{gap:2,width:"form-sidebar",children:e.jsx(a,{animation:i.animation,files:i.files,children:e.jsx(d,{align:"start",horizontal:!0,gap:2,children:i.files.map((n,r)=>e.jsx(a.Thumbnail,{file:n,index:r},r))})})})}),"withNoneAnimation");o.args={animation:"none"};l.__docgenInfo={description:"",methods:[],displayName:"Default"};c.__docgenInfo={description:"",methods:[],displayName:"withFlex"};m.__docgenInfo={description:"",methods:[],displayName:"openWithRef"};o.__docgenInfo={description:"",methods:[],displayName:"withNoneAnimation"};const K=["Default","withFlex","openWithRef","withNoneAnimation"];var p,u,h;l.parameters={...l.parameters,docs:{...(p=l.parameters)==null?void 0:p.docs,source:{originalSource:`args => {
  return <>
      <FilePreviewer animation={args.animation}>
        {args.files.map((file, idx) => <Surface key={idx} mt={2}>
            <FilePreviewer.Thumbnail file={file} index={idx} />
          </Surface>)}
      </FilePreviewer>
    </>;
}`,...(h=(u=l.parameters)==null?void 0:u.docs)==null?void 0:h.source}}};var w,g,x;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`args => {
  return <>
      <FilePreviewer animation={args.animation}>
        <Surface align="start" horizontal gap={2}>
          {args.files.map((file, idx) => <FilePreviewer.Thumbnail file={file} key={idx} index={idx} />)}
        </Surface>
      </FilePreviewer>
    </>;
}`,...(x=(g=c.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var v,y,j;m.parameters={...m.parameters,docs:{...(v=m.parameters)==null?void 0:v.docs,source:{originalSource:`args => {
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
}`,...(j=(y=m.parameters)==null?void 0:y.docs)==null?void 0:j.source}}};var P,S,F;o.parameters={...o.parameters,docs:{...(P=o.parameters)==null?void 0:P.docs,source:{originalSource:`args => {
  return <>
      <Surface gap={2} width="form-sidebar">
        <FilePreviewer animation={args.animation} files={args.files}>
          <Surface align="start" horizontal gap={2}>
            {args.files.map((file, idx) => <FilePreviewer.Thumbnail file={file} key={idx} index={idx} />)}
          </Surface>
        </FilePreviewer>
      </Surface>
    </>;
}`,...(F=(S=o.parameters)==null?void 0:S.docs)==null?void 0:F.source}}};export{l as Default,K as __namedExportsOrder,W as default,m as openWithRef,c as withFlex,o as withNoneAnimation};
