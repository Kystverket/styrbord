var y=Object.defineProperty;var e=(s,d)=>y(s,"name",{value:d,configurable:!0});import{aA as n,j as a}from"./iframe-DwzMgrHu.js";import{u as S}from"./use-pagination-03Yu_g40.js";import"./preload-helper-WZGGo0DI.js";const{useArgs:f}=__STORYBOOK_MODULE_PREVIEW_API__,F={title:"Komponenter/Navigasjon/Pagination",component:n,tags:["autodocs","ds"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/pagination/overview)"}}}},r=e(()=>a.jsx(n,{children:a.jsxs(n.List,{children:[a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Forrige side","data-variant":"tertiary",children:"Forrige"})}),a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Side 1","data-variant":"tertiary",children:"1"})}),a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Side 2","data-variant":"primary",children:"2"})}),a.jsx(n.Item,{}),a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Side 9","data-variant":"tertiary",children:"9"})}),a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Side 10","data-variant":"tertiary",children:"10"})}),a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Neste side","data-variant":"tertiary",children:"Neste"})})]})}),"Preview"),i=e(s=>{const[,d]=f(),{pages:B,nextButtonProps:x,prevButtonProps:j}=S({...s,setCurrentPage:e(t=>d({currentPage:t}),"setCurrentPage")});return a.jsx(n,{"aria-label":"Sidenavigering",children:a.jsxs(n.List,{children:[a.jsx(n.Item,{children:a.jsx(n.Button,{asChild:!0,"aria-label":"Forrige side",...j,children:a.jsx("a",{href:"#forrige-side",children:"Forrige"})})}),B.map(({page:t,itemKey:b,buttonProps:v})=>a.jsx(n.Item,{children:typeof t=="number"&&a.jsx(n.Button,{asChild:!0,"aria-label":`Side ${t}`,...v,children:a.jsx("a",{href:`#side-${t}`,children:t})})},b)),a.jsx(n.Item,{children:a.jsx(n.Button,{asChild:!0,"aria-label":"Neste side",...x,children:a.jsx("a",{href:"#neste-side",children:"Neste"})})})]})})},"WithAnchor");i.args={currentPage:2,onChange:console.log,totalPages:10,showPages:7};const o=e(()=>a.jsx(n,{children:a.jsxs(n.List,{children:[a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Forrige side","data-variant":"tertiary"})}),a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Side 2","data-variant":"tertiary",children:"2"})}),a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Side 3",children:"3"})}),a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Side 4","data-variant":"tertiary",children:"4"})}),a.jsx(n.Item,{children:a.jsx(n.Button,{"aria-label":"Neste side","data-variant":"tertiary"})})]})}),"Mobile");r.__docgenInfo={description:"",methods:[],displayName:"Preview"};i.__docgenInfo={description:"",methods:[],displayName:"WithAnchor"};o.__docgenInfo={description:"",methods:[],displayName:"Mobile"};const L=["Preview","WithAnchor","Mobile"];var g,l,P;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`() => {
  return <Pagination>
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Button aria-label="Forrige side" data-variant="tertiary">
            Forrige
          </Pagination.Button>
        </Pagination.Item>

        <Pagination.Item>
          <Pagination.Button aria-label="Side 1" data-variant="tertiary">
            1
          </Pagination.Button>
        </Pagination.Item>

        <Pagination.Item>
          <Pagination.Button aria-label="Side 2" data-variant="primary">
            2
          </Pagination.Button>
        </Pagination.Item>

        <Pagination.Item />

        <Pagination.Item>
          <Pagination.Button aria-label="Side 9" data-variant="tertiary">
            9
          </Pagination.Button>
        </Pagination.Item>

        <Pagination.Item>
          <Pagination.Button aria-label="Side 10" data-variant="tertiary">
            10
          </Pagination.Button>
        </Pagination.Item>

        <Pagination.Item>
          <Pagination.Button aria-label="Neste side" data-variant="tertiary">
            Neste
          </Pagination.Button>
        </Pagination.Item>
      </Pagination.List>
    </Pagination>;
}`,...(P=(l=r.parameters)==null?void 0:l.docs)==null?void 0:P.source}}};var m,c,u;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:`args => {
  const [, updateArgs] = useArgs();
  const {
    pages,
    nextButtonProps,
    prevButtonProps
  } = usePagination({
    ...args,
    setCurrentPage: currentPage => updateArgs({
      currentPage
    })
  });
  return <Pagination aria-label="Sidenavigering">
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Button asChild aria-label="Forrige side" {...prevButtonProps}>
            <a href="#forrige-side">Forrige</a>
          </Pagination.Button>
        </Pagination.Item>
        {pages.map(({
        page,
        itemKey,
        buttonProps
      }) => <Pagination.Item key={itemKey}>
            {typeof page === 'number' && <Pagination.Button asChild aria-label={\`Side \${page}\`} {...buttonProps}>
                <a href={\`#side-\${page}\`}>{page}</a>
              </Pagination.Button>}
          </Pagination.Item>)}
        <Pagination.Item>
          <Pagination.Button asChild aria-label="Neste side" {...nextButtonProps}>
            <a href="#neste-side">Neste</a>
          </Pagination.Button>
        </Pagination.Item>
      </Pagination.List>
    </Pagination>;
}`,...(u=(c=i.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var h,p,I;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`() => <Pagination>
    <Pagination.List>
      <Pagination.Item>
        <Pagination.Button aria-label="Forrige side" data-variant="tertiary" />
      </Pagination.Item>

      <Pagination.Item>
        <Pagination.Button aria-label="Side 2" data-variant="tertiary">
          2
        </Pagination.Button>
      </Pagination.Item>

      <Pagination.Item>
        <Pagination.Button aria-label="Side 3">3</Pagination.Button>
      </Pagination.Item>

      <Pagination.Item>
        <Pagination.Button aria-label="Side 4" data-variant="tertiary">
          4
        </Pagination.Button>
      </Pagination.Item>

      <Pagination.Item>
        <Pagination.Button aria-label="Neste side" data-variant="tertiary" />
      </Pagination.Item>
    </Pagination.List>
  </Pagination>`,...(I=(p=o.parameters)==null?void 0:p.docs)==null?void 0:I.source}}};export{o as Mobile,r as Preview,i as WithAnchor,L as __namedExportsOrder,F as default};
