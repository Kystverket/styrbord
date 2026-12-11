var We=Object.defineProperty;var r=(e,a)=>We(e,"name",{value:a,configurable:!0});import{S as Re,j as s,aK as h,r as Be,aL as Ue,aM as j,aN as De}from"./iframe-DwzMgrHu.js";import{c as z}from"./Cat 1-CDyACPiq.js";import{c as E}from"./Cat 2-CSvMt87v.js";import{p as Oe}from"./Pikekyst Oppskrift-Mt2fCVYl.js";import"./preload-helper-WZGGo0DI.js";const k=r(async()=>new Promise(e=>{setTimeout(()=>{e([{storageId:"1",thumbnailUri:z,previewUri:z,sizeInBytes:9281231},{storageId:"2",thumbnailUri:E,previewUri:E,sizeInBytes:192811},{storageId:"3",thumbnailUri:void 0,previewUri:Oe,sizeInBytes:12122}])},1e3)}),"deriveFileInfosFromStorageIds"),Ae=r(e=>{const[a,n]=Be.useState([...e.files]),S=r(C=>{var N;n(C),(N=e.onChange)==null||N.call(e,C)},"onChange");return s.jsx(Ue,{...e,files:a,onChange:S})},"Wrapper"),_e={title:"Komponenter/Skjema/FileUploader",component:Ae,decorators:[e=>s.jsx(h.Provider,{value:{deriveFileInfosFromStorageIds:k},children:s.jsx(e,{})}),Re],tags:["autodocs","kyv","beta"],argTypes:{}},t={label:"Last opp filer",description:"Du kan laste opp flere filer samtidig",error:null,multiple:!0,files:[{fileName:"file1.txt",status:"uploaded",contentType:"text/plain",contextId:"214b3c2e-1f4d-4f8a-9b6c-5d7e8f9a0b1c",storageId:"1"},{fileName:"file2.txt",status:"uploaded",contentType:"text/plain",contextId:"214b3c2e-1f4d-4f3a-9b6c-5d7e8f9a0b1c",storageId:"1"},{fileName:"file3.jpeg",status:"uploaded",contentType:"image/jpeg",contextId:"214b3c2e-1f4d-4f8a-a127-5d7e8f9a0b1c",storageId:"1"}],maxFiles:5,maxSizeInBytes:10*1e3*1e3,onChange:r(e=>console.log("Files changed:",e),"onChange"),allowedFileTypes:[".pdf",".jpg",".jpeg",".png"]},w=r(async()=>(await new Promise(e=>setTimeout(e,1e3)),[{title:"Testfiler",label:"Dette er bare noen testfiler",files:[{contextId:"existing-1",fileName:"document1.pdf",storageId:"storage-id-1",contentType:"application/pdf",status:"uploaded"},{contextId:"existing-2",fileName:"image1.jpg",storageId:"storage-id-2",contentType:"image/jpeg",status:"uploaded"},{contextId:"existing-3",fileName:"screenshot.png",storageId:"1",contentType:"image/png",status:"uploaded"}]},{title:"Flere testfiler",label:"Abrakadabra, this page now has more testfiles",files:[{contextId:"existing-test2-1",fileName:"document1.pdf",storageId:"storage-id-test2-1",contentType:"application/pdf",status:"uploaded"},{contextId:"existing-test2-2",fileName:"image1.jpg",storageId:"2",contentType:"image/jpeg",status:"uploaded"},{contextId:"existing-test2-3",fileName:"aCoolDocument.pdf",storageId:"storage-id-test2-3",contentType:"application/pdf",status:"uploaded"},{contextId:"existing-test2-4",fileName:"screenshot.png",storageId:"3",contentType:"image/png",status:"uploaded"}]}]),"existingFilesProvider"),o={args:t},l={args:{...t,optional:!0}},d={args:{...t,optional:"Spesialtilpasset Verdi"}},p={args:{...t,required:!0}},c={args:{...t,required:"Påkrevd"}},u={args:{...t,variant:"dropzone"}},g={args:{...t,variant:"dropzone",existingFilesProvider:w}},f={args:{...t,error:"Det oppstod en feil"}},m={args:{...t,description:"Capture button vises kun på mobilenheter",withCaptureButton:!0,files:[]}},x={args:{...t,description:"Viser kun kamera-knappen. På desktop faller den tilbake til vanlig opplastingsknapp",variant:"capture",files:[]}},v={args:{...t,files:[],existingFilesProvider:w}},F={args:{...t,description:"Egne knapper i knappraden, og «Rediger» på GeoJSON-filer",files:[...t.files,{fileName:"tegning.geojson",status:"uploaded",contentType:"application/geo+json",contextId:"7c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f",storageId:"4"}],existingFilesProvider:w,uploadActions:[{icon:"stylus",label:"Legg til tegning",onClick:r(()=>console.log("Legg til tegning"),"onClick")}],fileActions:r(e=>e.contentType.endsWith("json")?[{icon:"edit",label:"Rediger",onClick:r(a=>console.log("Rediger",a),"onClick")}]:[],"fileActions")}},Ee=r(async e=>new Promise(a=>{const n=e.get("file"),S=10*1024*1024;setTimeout(()=>{n&&n.size>S?a({storageId:"",success:!1,error:"file-too-large"}):a({storageId:De(),success:!0})},1500)}),"uploadFileWithSizeLimit"),T=r(async()=>new Promise(e=>{setTimeout(()=>{e()},1e3)}),"deleteFile"),I={decorators:[e=>s.jsx(j.Provider,{value:{uploadFile:Ee,deleteFile:T},children:s.jsx(h.Provider,{value:{deriveFileInfosFromStorageIds:k},children:s.jsx(e,{})})})],args:{...t,description:"Filer som er større enn 10MB vil bli avvist",files:[]}},P={decorators:[e=>s.jsx(j.Provider,{value:{uploadFile:Ee,deleteFile:T},children:s.jsx(h.Provider,{value:{deriveFileInfosFromStorageIds:k},children:s.jsx(e,{})})})],args:{...t,allowFilePreview:!0,description:"Filer som er større enn 10MB vil bli avvist",files:[{fileName:"cat1.jpg",status:"uploaded",contentType:"image/jpeg",contextId:"214b3c2e-1f4d-4f8a-9b6c-5d7e8f9xxb1c",storageId:"1"},{fileName:"cat2.jpg",status:"uploaded",contentType:"image/jpeg",contextId:"214b3c2e-1f4d-4f3a-9b6c-5d7e8fdsd0b1c",storageId:"2"},{fileName:"file3.pdf",status:"uploaded",contentType:"application/pdf",contextId:"214b3c2e-1f4d-4f8a-a127-5d7e8ffff1c",storageId:"3"}]}},y={args:{...t,allowedFileTypes:[".exe",".bat",".zip","image/*"],description:"Aksepterer kun filer med utvidelsene .exe, .bat, .zip og bildefiler",files:[]}},Le=r(async()=>new Promise(e=>{setTimeout(()=>{e({storageId:"",success:!1,error:"file-scan-failed"})},1500)}),"uploadFileWithFileScan"),b={decorators:[e=>s.jsx(j.Provider,{value:{uploadFile:Le,deleteFile:T},children:s.jsx(h.Provider,{value:{deriveFileInfosFromStorageIds:k},children:s.jsx(e,{})})})],args:{...t,description:"Opplastning av fil vil gi feil ved scanning av filen",files:[]}},i={args:{...t,allowFilePreview:!0,description:"Klikk på forhåndsvisningsknappen for å se filer i full størrelse",files:[{fileName:"Pikekyst Oppskrift.pdf",status:"uploaded",contentType:"application/pdf",contextId:"preview-pdf-1",storageId:"1"},{fileName:"file3.jpeg",status:"uploaded",contentType:"image/jpeg",contextId:"preview-img-1",storageId:"2"},{fileName:"file4.jpeg",status:"uploaded",contentType:"image/jpeg",contextId:"preview-img-2",storageId:"3"},{fileName:"readme.txt",status:"uploaded",contentType:"text/plain",contextId:"preview-txt-1",storageId:"4"}]}},He=["Default","Optional","OptionalText","Required","RequiredText","Dropzone","DropzoneWithExistingFiles","WithError","WithCaptureButton","CaptureOnly","WithExistingFiles","WithCustomActions","withFileSizeLimit","withPreviews","withAllowedFileTypes","withFileScanFailed","WithFilePreview"];var W,R,B;o.parameters={...o.parameters,docs:{...(W=o.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: defaultProps
}`,...(B=(R=o.parameters)==null?void 0:R.docs)==null?void 0:B.source}}};var U,D,O;l.parameters={...l.parameters,docs:{...(U=l.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: true
  }
}`,...(O=(D=l.parameters)==null?void 0:D.docs)==null?void 0:O.source}}};var A,L,q;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(q=(L=d.parameters)==null?void 0:L.docs)==null?void 0:q.source}}};var K,M,V;p.parameters={...p.parameters,docs:{...(K=p.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    required: true
  }
}`,...(V=(M=p.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};var G,J,_;c.parameters={...c.parameters,docs:{...(G=c.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    required: 'Påkrevd'
  }
}`,...(_=(J=c.parameters)==null?void 0:J.docs)==null?void 0:_.source}}};var H,Q,X;u.parameters={...u.parameters,docs:{...(H=u.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    variant: 'dropzone'
  }
}`,...(X=(Q=u.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Y,Z,$;g.parameters={...g.parameters,docs:{...(Y=g.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    variant: 'dropzone',
    existingFilesProvider: existingFilesProvider
  }
}`,...($=(Z=g.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var ee,te,re;f.parameters={...f.parameters,docs:{...(ee=f.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    error: 'Det oppstod en feil'
  }
}`,...(re=(te=f.parameters)==null?void 0:te.docs)==null?void 0:re.source}}};var se,ae,ie;m.parameters={...m.parameters,docs:{...(se=m.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: 'Capture button vises kun på mobilenheter',
    withCaptureButton: true,
    files: []
  }
}`,...(ie=(ae=m.parameters)==null?void 0:ae.docs)==null?void 0:ie.source}}};var ne,oe,le;x.parameters={...x.parameters,docs:{...(ne=x.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: 'Viser kun kamera-knappen. På desktop faller den tilbake til vanlig opplastingsknapp',
    variant: 'capture',
    files: []
  }
}`,...(le=(oe=x.parameters)==null?void 0:oe.docs)==null?void 0:le.source}}};var de,pe,ce;v.parameters={...v.parameters,docs:{...(de=v.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    files: [],
    existingFilesProvider: existingFilesProvider
  }
}`,...(ce=(pe=v.parameters)==null?void 0:pe.docs)==null?void 0:ce.source}}};var ue,ge,fe;F.parameters={...F.parameters,docs:{...(ue=F.parameters)==null?void 0:ue.docs,source:{originalSource:`{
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
}`,...(fe=(ge=F.parameters)==null?void 0:ge.docs)==null?void 0:fe.source}}};var me,xe,ve;I.parameters={...I.parameters,docs:{...(me=I.parameters)==null?void 0:me.docs,source:{originalSource:`{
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
}`,...(ve=(xe=I.parameters)==null?void 0:xe.docs)==null?void 0:ve.source}}};var Fe,Ie,Pe;P.parameters={...P.parameters,docs:{...(Fe=P.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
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
}`,...(Pe=(Ie=P.parameters)==null?void 0:Ie.docs)==null?void 0:Pe.source}}};var ye,be,he;y.parameters={...y.parameters,docs:{...(ye=y.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    allowedFileTypes: ['.exe', '.bat', '.zip', 'image/*'],
    description: 'Aksepterer kun filer med utvidelsene .exe, .bat, .zip og bildefiler',
    files: []
  }
}`,...(he=(be=y.parameters)==null?void 0:be.docs)==null?void 0:he.source}}};var ke,Se,je;b.parameters={...b.parameters,docs:{...(ke=b.parameters)==null?void 0:ke.docs,source:{originalSource:`{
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
}`,...(je=(Se=b.parameters)==null?void 0:Se.docs)==null?void 0:je.source}}};var we,Te,Ce,Ne,ze;i.parameters={...i.parameters,docs:{...(we=i.parameters)==null?void 0:we.docs,source:{originalSource:`{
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
}`,...(Ce=(Te=i.parameters)==null?void 0:Te.docs)==null?void 0:Ce.source},description:{story:"Bildene og forhåndsvisningene hentes fra `FileRetrieverContext`, ikke fra `files`. Komponenten slår opp hver fil\nmed `storageId`. I denne storyen gir contexten tilbake to kattebilder og en PDF, så det er `storageId` som\nbestemmer hva som vises, ikke filnavnet.",...(ze=(Ne=i.parameters)==null?void 0:Ne.docs)==null?void 0:ze.description}}};export{x as CaptureOnly,o as Default,u as Dropzone,g as DropzoneWithExistingFiles,l as Optional,d as OptionalText,p as Required,c as RequiredText,m as WithCaptureButton,F as WithCustomActions,f as WithError,v as WithExistingFiles,i as WithFilePreview,He as __namedExportsOrder,_e as default,y as withAllowedFileTypes,b as withFileScanFailed,I as withFileSizeLimit,P as withPreviews};
