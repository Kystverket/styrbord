import{S as Ee,j as r,aK as b,r as We,aL as Re,aM as w,aN as Be}from"./iframe-Ba5xSwFt.js";import{c as N}from"./Cat 1-CDyACPiq.js";import{c as z}from"./Cat 2-CSvMt87v.js";import{p as Ue}from"./Pikekyst Oppskrift-Mt2fCVYl.js";import"./preload-helper-Dp1pzeXC.js";const h=async()=>new Promise(e=>{setTimeout(()=>{e([{storageId:"1",thumbnailUri:N,previewUri:N,sizeInBytes:9281231},{storageId:"2",thumbnailUri:z,previewUri:z,sizeInBytes:192811},{storageId:"3",thumbnailUri:void 0,previewUri:Ue,sizeInBytes:12122}])},1e3)}),De=e=>{const[s,i]=We.useState([...e.files]),k=T=>{var C;i(T),(C=e.onChange)==null||C.call(e,T)};return r.jsx(Re,{...e,files:s,onChange:k})},Ke={title:"Components/Form/FileUploader",component:De,decorators:[e=>r.jsx(b.Provider,{value:{deriveFileInfosFromStorageIds:h},children:r.jsx(e,{})}),Ee],tags:["autodocs","kyv","beta"],argTypes:{}},t={label:"Last opp filer",description:"Du kan laste opp flere filer samtidig",error:null,multiple:!0,files:[{fileName:"file1.txt",status:"uploaded",contentType:"text/plain",contextId:"214b3c2e-1f4d-4f8a-9b6c-5d7e8f9a0b1c",storageId:"1"},{fileName:"file2.txt",status:"uploaded",contentType:"text/plain",contextId:"214b3c2e-1f4d-4f3a-9b6c-5d7e8f9a0b1c",storageId:"1"},{fileName:"file3.jpeg",status:"uploaded",contentType:"image/jpeg",contextId:"214b3c2e-1f4d-4f8a-a127-5d7e8f9a0b1c",storageId:"1"}],maxFiles:5,maxSizeInBytes:10*1e3*1e3,onChange:e=>console.log("Files changed:",e),allowedFileTypes:[".pdf",".jpg",".jpeg",".png"]},S=async()=>(await new Promise(e=>setTimeout(e,1e3)),[{title:"Testfiler",label:"Dette er bare noen testfiler",files:[{contextId:"existing-1",fileName:"document1.pdf",storageId:"storage-id-1",contentType:"application/pdf",status:"uploaded"},{contextId:"existing-2",fileName:"image1.jpg",storageId:"storage-id-2",contentType:"image/jpeg",status:"uploaded"},{contextId:"existing-3",fileName:"screenshot.png",storageId:"1",contentType:"image/png",status:"uploaded"}]},{title:"Flere testfiler",label:"Abrakadabra, this page now has more testfiles",files:[{contextId:"existing-test2-1",fileName:"document1.pdf",storageId:"storage-id-test2-1",contentType:"application/pdf",status:"uploaded"},{contextId:"existing-test2-2",fileName:"image1.jpg",storageId:"2",contentType:"image/jpeg",status:"uploaded"},{contextId:"existing-test2-3",fileName:"aCoolDocument.pdf",storageId:"storage-id-test2-3",contentType:"application/pdf",status:"uploaded"},{contextId:"existing-test2-4",fileName:"screenshot.png",storageId:"3",contentType:"image/png",status:"uploaded"}]}]),n={args:t},o={args:{...t,optional:!0}},l={args:{...t,optional:"Spesialtilpasset Verdi"}},d={args:{...t,required:!0}},p={args:{...t,required:"Påkrevd"}},c={args:{...t,variant:"dropzone"}},u={args:{...t,variant:"dropzone",existingFilesProvider:S}},g={args:{...t,error:"Det oppstod en feil"}},f={args:{...t,description:"Capture button vises kun på mobilenheter",withCaptureButton:!0,files:[]}},m={args:{...t,description:"Viser kun kamera-knappen. På desktop faller den tilbake til vanlig opplastingsknapp",variant:"capture",files:[]}},x={args:{...t,files:[],existingFilesProvider:S}},v={args:{...t,description:"Egne knapper i knappraden, og «Rediger» på GeoJSON-filer",files:[...t.files,{fileName:"tegning.geojson",status:"uploaded",contentType:"application/geo+json",contextId:"7c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f",storageId:"4"}],existingFilesProvider:S,uploadActions:[{icon:"stylus",label:"Legg til tegning",onClick:()=>console.log("Legg til tegning")}],fileActions:e=>e.contentType.endsWith("json")?[{icon:"edit",label:"Rediger",onClick:s=>console.log("Rediger",s)}]:[]}},ze=async e=>new Promise(s=>{const i=e.get("file"),k=10*1024*1024;setTimeout(()=>{i&&i.size>k?s({storageId:"",success:!1,error:"file-too-large"}):s({storageId:Be(),success:!0})},1500)}),j=async()=>new Promise(e=>{setTimeout(()=>{e()},1e3)}),F={decorators:[e=>r.jsx(w.Provider,{value:{uploadFile:ze,deleteFile:j},children:r.jsx(b.Provider,{value:{deriveFileInfosFromStorageIds:h},children:r.jsx(e,{})})})],args:{...t,description:"Filer som er større enn 10MB vil bli avvist",files:[]}},I={decorators:[e=>r.jsx(w.Provider,{value:{uploadFile:ze,deleteFile:j},children:r.jsx(b.Provider,{value:{deriveFileInfosFromStorageIds:h},children:r.jsx(e,{})})})],args:{...t,allowFilePreview:!0,description:"Filer som er større enn 10MB vil bli avvist",files:[{fileName:"cat1.jpg",status:"uploaded",contentType:"image/jpeg",contextId:"214b3c2e-1f4d-4f8a-9b6c-5d7e8f9xxb1c",storageId:"1"},{fileName:"cat2.jpg",status:"uploaded",contentType:"image/jpeg",contextId:"214b3c2e-1f4d-4f3a-9b6c-5d7e8fdsd0b1c",storageId:"2"},{fileName:"file3.pdf",status:"uploaded",contentType:"application/pdf",contextId:"214b3c2e-1f4d-4f8a-a127-5d7e8ffff1c",storageId:"3"}]}},P={args:{...t,allowedFileTypes:[".exe",".bat",".zip","image/*"],description:"Aksepterer kun filer med utvidelsene .exe, .bat, .zip og bildefiler",files:[]}},Oe=async()=>new Promise(e=>{setTimeout(()=>{e({storageId:"",success:!1,error:"file-scan-failed"})},1500)}),y={decorators:[e=>r.jsx(w.Provider,{value:{uploadFile:Oe,deleteFile:j},children:r.jsx(b.Provider,{value:{deriveFileInfosFromStorageIds:h},children:r.jsx(e,{})})})],args:{...t,description:"Opplastning av fil vil gi feil ved scanning av filen",files:[]}},a={args:{...t,allowFilePreview:!0,description:"Klikk på forhåndsvisningsknappen for å se filer i full størrelse",files:[{fileName:"Pikekyst Oppskrift.pdf",status:"uploaded",contentType:"application/pdf",contextId:"preview-pdf-1",storageId:"1"},{fileName:"file3.jpeg",status:"uploaded",contentType:"image/jpeg",contextId:"preview-img-1",storageId:"2"},{fileName:"file4.jpeg",status:"uploaded",contentType:"image/jpeg",contextId:"preview-img-2",storageId:"3"},{fileName:"readme.txt",status:"uploaded",contentType:"text/plain",contextId:"preview-txt-1",storageId:"4"}]}},Ge=["Default","Optional","OptionalText","Required","RequiredText","Dropzone","DropzoneWithExistingFiles","WithError","WithCaptureButton","CaptureOnly","WithExistingFiles","WithCustomActions","withFileSizeLimit","withPreviews","withAllowedFileTypes","withFileScanFailed","WithFilePreview"];var E,W,R;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: defaultProps
}`,...(R=(W=n.parameters)==null?void 0:W.docs)==null?void 0:R.source}}};var B,U,D;o.parameters={...o.parameters,docs:{...(B=o.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: true
  }
}`,...(D=(U=o.parameters)==null?void 0:U.docs)==null?void 0:D.source}}};var O,A,L;l.parameters={...l.parameters,docs:{...(O=l.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(L=(A=l.parameters)==null?void 0:A.docs)==null?void 0:L.source}}};var q,M,V;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    required: true
  }
}`,...(V=(M=d.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};var K,G,J;p.parameters={...p.parameters,docs:{...(K=p.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    required: 'Påkrevd'
  }
}`,...(J=(G=p.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var _,H,Q;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    variant: 'dropzone'
  }
}`,...(Q=(H=c.parameters)==null?void 0:H.docs)==null?void 0:Q.source}}};var X,Y,Z;u.parameters={...u.parameters,docs:{...(X=u.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    variant: 'dropzone',
    existingFilesProvider: existingFilesProvider
  }
}`,...(Z=(Y=u.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var $,ee,te;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    error: 'Det oppstod en feil'
  }
}`,...(te=(ee=g.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var re,se,ae;f.parameters={...f.parameters,docs:{...(re=f.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: 'Capture button vises kun på mobilenheter',
    withCaptureButton: true,
    files: []
  }
}`,...(ae=(se=f.parameters)==null?void 0:se.docs)==null?void 0:ae.source}}};var ie,ne,oe;m.parameters={...m.parameters,docs:{...(ie=m.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: 'Viser kun kamera-knappen. På desktop faller den tilbake til vanlig opplastingsknapp',
    variant: 'capture',
    files: []
  }
}`,...(oe=(ne=m.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};var le,de,pe;x.parameters={...x.parameters,docs:{...(le=x.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    files: [],
    existingFilesProvider: existingFilesProvider
  }
}`,...(pe=(de=x.parameters)==null?void 0:de.docs)==null?void 0:pe.source}}};var ce,ue,ge;v.parameters={...v.parameters,docs:{...(ce=v.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: 'Egne knapper i knappraden, og «Rediger» på GeoJSON-filer',
    files: [...defaultProps.files, {
      fileName: 'tegning.geojson',
      status: 'uploaded',
      contentType: 'application/geo+json',
      contextId: '7c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f',
      storageId: '4'
    }],
    existingFilesProvider: existingFilesProvider,
    uploadActions: [{
      icon: 'stylus',
      label: 'Legg til tegning',
      onClick: () => console.log('Legg til tegning')
    }],
    fileActions: file => file.contentType.endsWith('json') ? [{
      icon: 'edit',
      label: 'Rediger',
      onClick: f => console.log('Rediger', f)
    }] : []
  }
}`,...(ge=(ue=v.parameters)==null?void 0:ue.docs)==null?void 0:ge.source}}};var fe,me,xe;F.parameters={...F.parameters,docs:{...(fe=F.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  decorators: [Story => <FileUploaderContext.Provider value={{
    uploadFile: uploadFileWithSizeLimit,
    deleteFile: deleteFile
  }}>
        <FileRetrieverContext.Provider value={{
      deriveFileInfosFromStorageIds
    }}>
          <Story />
        </FileRetrieverContext.Provider>
      </FileUploaderContext.Provider>],
  args: {
    ...defaultProps,
    description: 'Filer som er større enn 10MB vil bli avvist',
    files: []
  }
}`,...(xe=(me=F.parameters)==null?void 0:me.docs)==null?void 0:xe.source}}};var ve,Fe,Ie;I.parameters={...I.parameters,docs:{...(ve=I.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  decorators: [Story => <FileUploaderContext.Provider value={{
    uploadFile: uploadFileWithSizeLimit,
    deleteFile: deleteFile
  }}>
        <FileRetrieverContext.Provider value={{
      deriveFileInfosFromStorageIds
    }}>
          <Story />
        </FileRetrieverContext.Provider>
      </FileUploaderContext.Provider>],
  args: {
    ...defaultProps,
    allowFilePreview: true,
    description: 'Filer som er større enn 10MB vil bli avvist',
    files: [{
      fileName: 'cat1.jpg',
      status: 'uploaded',
      contentType: 'image/jpeg',
      contextId: '214b3c2e-1f4d-4f8a-9b6c-5d7e8f9xxb1c',
      storageId: '1'
    }, {
      fileName: 'cat2.jpg',
      status: 'uploaded',
      contentType: 'image/jpeg',
      contextId: '214b3c2e-1f4d-4f3a-9b6c-5d7e8fdsd0b1c',
      storageId: '2'
    }, {
      fileName: 'file3.pdf',
      status: 'uploaded',
      contentType: 'application/pdf',
      contextId: '214b3c2e-1f4d-4f8a-a127-5d7e8ffff1c',
      storageId: '3'
    }]
  }
}`,...(Ie=(Fe=I.parameters)==null?void 0:Fe.docs)==null?void 0:Ie.source}}};var Pe,ye,be;P.parameters={...P.parameters,docs:{...(Pe=P.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    allowedFileTypes: ['.exe', '.bat', '.zip', 'image/*'],
    description: 'Aksepterer kun filer med utvidelsene .exe, .bat, .zip og bildefiler',
    files: []
  }
}`,...(be=(ye=P.parameters)==null?void 0:ye.docs)==null?void 0:be.source}}};var he,ke,we;y.parameters={...y.parameters,docs:{...(he=y.parameters)==null?void 0:he.docs,source:{originalSource:`{
  decorators: [Story => <FileUploaderContext.Provider value={{
    uploadFile: uploadFileWithFileScan,
    deleteFile: deleteFile
  }}>
        <FileRetrieverContext.Provider value={{
      deriveFileInfosFromStorageIds
    }}>
          <Story />
        </FileRetrieverContext.Provider>
      </FileUploaderContext.Provider>],
  args: {
    ...defaultProps,
    description: 'Opplastning av fil vil gi feil ved scanning av filen',
    files: []
  }
}`,...(we=(ke=y.parameters)==null?void 0:ke.docs)==null?void 0:we.source}}};var Se,je,Te,Ce,Ne;a.parameters={...a.parameters,docs:{...(Se=a.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    allowFilePreview: true,
    description: 'Klikk på forhåndsvisningsknappen for å se filer i full størrelse',
    files: [{
      fileName: 'Pikekyst Oppskrift.pdf',
      status: 'uploaded',
      contentType: 'application/pdf',
      contextId: 'preview-pdf-1',
      storageId: '1'
    }, {
      fileName: 'file3.jpeg',
      status: 'uploaded',
      contentType: 'image/jpeg',
      contextId: 'preview-img-1',
      storageId: '2'
    }, {
      fileName: 'file4.jpeg',
      status: 'uploaded',
      contentType: 'image/jpeg',
      contextId: 'preview-img-2',
      storageId: '3'
    }, {
      fileName: 'readme.txt',
      status: 'uploaded',
      contentType: 'text/plain',
      contextId: 'preview-txt-1',
      storageId: '4'
    }]
  }
}`,...(Te=(je=a.parameters)==null?void 0:je.docs)==null?void 0:Te.source},description:{story:"Bildene og forhåndsvisningene hentes fra `FileRetrieverContext`, ikke fra `files`. Komponenten slår opp hver fil\nmed `storageId`. I denne storyen gir contexten tilbake to kattebilder og en PDF, så det er `storageId` som\nbestemmer hva som vises, ikke filnavnet.",...(Ne=(Ce=a.parameters)==null?void 0:Ce.docs)==null?void 0:Ne.description}}};export{m as CaptureOnly,n as Default,c as Dropzone,u as DropzoneWithExistingFiles,o as Optional,l as OptionalText,d as Required,p as RequiredText,f as WithCaptureButton,v as WithCustomActions,g as WithError,x as WithExistingFiles,a as WithFilePreview,Ge as __namedExportsOrder,Ke as default,P as withAllowedFileTypes,y as withFileScanFailed,F as withFileSizeLimit,I as withPreviews};
