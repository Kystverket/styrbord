const t=`# Changelog

## [2.26.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.26.0...styrbord-v2.26.1) (2026-12-21)


### Bug Fixes

* **base:** SideSheet flytter fokus inn i panelet ved åpning og holder Tab inne ([#512](https://github.com/Kystverket/styrbord/issues/512)) ([2d4020e](https://github.com/Kystverket/styrbord/commit/2d4020e751cb8e13851868270f9e8b33a6bdc76a)), closes [#511](https://github.com/Kystverket/styrbord/issues/511)

## [2.26.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.25.0...styrbord-v2.26.0) (2026-12-21)


### Features

* **base:** ImageHoeringFarget, illustrasjon for høringer ([#509](https://github.com/Kystverket/styrbord/issues/509)) ([b2449aa](https://github.com/Kystverket/styrbord/commit/b2449aa10efdcb8fbd677871e339e740adb11350))

## [2.25.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.24.3...styrbord-v2.25.0) (2026-12-21)


### Features

* **base:** variabel ikonfont der ikoner følger tekstvekten (test) ([#491](https://github.com/Kystverket/styrbord/issues/491)) ([6b83721](https://github.com/Kystverket/styrbord/commit/6b837213b4611028eecc5c664f16541966e8a9c3))


### Bug Fixes

* **base:** Alert får riktig størrelse, én rolle og lukkeknapp med navn ([#502](https://github.com/Kystverket/styrbord/issues/502)) ([3c5bfc5](https://github.com/Kystverket/styrbord/commit/3c5bfc5c0ae0c86d81d297b35cdc0b44f42b2bf1))
* **base:** Chip har tynn tekst når den ikke er valgt og tykk når den er valgt, uten å endre bredde ([#489](https://github.com/Kystverket/styrbord/issues/489)) ([a572c9d](https://github.com/Kystverket/styrbord/commit/a572c9ddfeff99b8ef79053bef197a5ca5e8373d))
* **base:** ekte kategoriknapper, bibliotekets fokusring og justering i Storybook-sidebaren ([#503](https://github.com/Kystverket/styrbord/issues/503)) ([21f2993](https://github.com/Kystverket/styrbord/commit/21f299320126732573790d1c4629423cc09b310a))
* **base:** lukkeknappen i Dialog får navn på brukerens språk ([#505](https://github.com/Kystverket/styrbord/issues/505)) ([c857f46](https://github.com/Kystverket/styrbord/commit/c857f46b0fbbd8ed6140f648c16cc4650e598a9c))
* **base:** Popover har grå kant når data-color ikke er satt ([#506](https://github.com/Kystverket/styrbord/issues/506)) ([b9c2a3d](https://github.com/Kystverket/styrbord/commit/b9c2a3d3158e9a433ea490181f4cdc0a12af71ba))
* **base:** Stepper kutter ikke stegnavn og har strekene midt på sirklene ([#504](https://github.com/Kystverket/styrbord/issues/504)) ([f3c8b23](https://github.com/Kystverket/styrbord/commit/f3c8b23b8beedf44f75c54f05176d8646d7c701c))

## [2.24.3](https://github.com/Kystverket/styrbord/compare/styrbord-v2.24.2...styrbord-v2.24.3) (2026-12-18)


### Bug Fixes

* **base:** SlotDialog får ikke vannrett scrollbar på grunn av lukkeknappen ([#499](https://github.com/Kystverket/styrbord/issues/499)) ([27706ed](https://github.com/Kystverket/styrbord/commit/27706ed4f8c0d54b79e9914c6cf358d5b6f2cebf))

## [2.24.2](https://github.com/Kystverket/styrbord/compare/styrbord-v2.24.1...styrbord-v2.24.2) (2026-12-16)


### Bug Fixes

* **base,kart,consent:** søkefeltet i Storybook får fokus ved klikk på teksten ([#497](https://github.com/Kystverket/styrbord/issues/497)) ([8c38d3a](https://github.com/Kystverket/styrbord/commit/8c38d3a893e1848289def1a0e9e33e699306475f))
* **base:** ColorSchemeToggle icon-variant viser sol i stedet for lyspære ([#496](https://github.com/Kystverket/styrbord/issues/496)) ([11df87b](https://github.com/Kystverket/styrbord/commit/11df87b7a387d5d67a06c62ef4a5f374d004de3b))

## [2.24.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.24.0...styrbord-v2.24.1) (2026-12-15)


### Bug Fixes

* **base:** FileUploader reports finished uploads to the latest onChange and files ([#494](https://github.com/Kystverket/styrbord/issues/494)) ([2f92d2f](https://github.com/Kystverket/styrbord/commit/2f92d2ff9dab5f53df66b151f103e98102985e98))

## [2.24.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.23.0...styrbord-v2.24.0) (2026-12-15)


### Features

* **base:** radiokort for enkeltvalg med ikon og tekst ([#477](https://github.com/Kystverket/styrbord/issues/477)) ([29fe674](https://github.com/Kystverket/styrbord/commit/29fe6748257238950c91e8c5c304905235b464b9))
* **base:** ToggleGroup er neutral og secondary som standard ([#487](https://github.com/Kystverket/styrbord/issues/487)) ([3204aee](https://github.com/Kystverket/styrbord/commit/3204aeed16d5de8a3bba89ccfd296ad58fd96799))


### Bug Fixes

* **base:** checkbox, radio og switch står midt på labelen på data-size="sm" ([#485](https://github.com/Kystverket/styrbord/issues/485)) ([b710aeb](https://github.com/Kystverket/styrbord/commit/b710aeb5b5e385b4a5e1d9ed2242161da0f13f97))
* **base:** Stepper og FileUploader sier tilstand og filnavn til skjermlesere ([#475](https://github.com/Kystverket/styrbord/issues/475)) ([df61fc1](https://github.com/Kystverket/styrbord/commit/df61fc146792d5feae12355d0db582f267f4b03c))

## [2.23.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.22.1...styrbord-v2.23.0) (2026-12-15)


### Features

* **base:** hideLabel og aria-props på TextInput og NumberInput ([#479](https://github.com/Kystverket/styrbord/issues/479)) ([d05df8f](https://github.com/Kystverket/styrbord/commit/d05df8f1e295c8dec5688947768bb8857bc123bf)), closes [#471](https://github.com/Kystverket/styrbord/issues/471)


### Bug Fixes

* **base:** Header viser ikke applikasjonsknappen når det bare finnes én applikasjon ([#482](https://github.com/Kystverket/styrbord/issues/482)) ([0cd7519](https://github.com/Kystverket/styrbord/commit/0cd751995708b679ae77ef2d83516af2a4bf3508)), closes [#480](https://github.com/Kystverket/styrbord/issues/480)
* **base:** knappene i headeren ser like ut ([#478](https://github.com/Kystverket/styrbord/issues/478)) ([8e6bd06](https://github.com/Kystverket/styrbord/commit/8e6bd06bdd1e7b96c19fd5ed398deb03d8164def)), closes [#468](https://github.com/Kystverket/styrbord/issues/468)
* **base:** KyvSpinner viser høytidsutgaven fra første tegning ([#490](https://github.com/Kystverket/styrbord/issues/490)) ([bdab1c9](https://github.com/Kystverket/styrbord/commit/bdab1c9f30ce9c178e17c317e6e17eae5f448d76))
* **base:** required={true} viser «Må fylles ut» i stedet for stjerne ([#474](https://github.com/Kystverket/styrbord/issues/474)) ([f3005c0](https://github.com/Kystverket/styrbord/commit/f3005c07770b45d61c9befb899794be10eb4a219)), closes [#422](https://github.com/Kystverket/styrbord/issues/422)
* **base:** tynnere hvit fokusring i ToggleGroup ([#488](https://github.com/Kystverket/styrbord/issues/488)) ([1573a48](https://github.com/Kystverket/styrbord/commit/1573a485a320ed3f91f57621c8f08495e8b1356d))

## [2.22.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.22.0...styrbord-v2.22.1) (2026-12-11)


### Bug Fixes

* **base:** tekstfelt beholder hjørnene når en passordbehandler legger inn knappen sin ([#465](https://github.com/Kystverket/styrbord/issues/465)) ([ab8b5ab](https://github.com/Kystverket/styrbord/commit/ab8b5abba8f336e4386490c125db0366ee4aea91))

## [2.22.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.21.3...styrbord-v2.22.0) (2026-12-04)


### Features

* **base:** høytidsutgaver av KyvSpinner, valgt automatisk etter dato ([#457](https://github.com/Kystverket/styrbord/issues/457)) ([8510c7f](https://github.com/Kystverket/styrbord/commit/8510c7f4fefe8d85c81b299da5db34dde6385da8))
* **base:** innholdsfortegnelse og bedre beskrivelser på docs-sidene ([#458](https://github.com/Kystverket/styrbord/issues/458)) ([9a6f0fa](https://github.com/Kystverket/styrbord/commit/9a6f0faa832d3de80e258e94c2b675112b2f8b0b))


### Bug Fixes

* **base:** ClickableCard følger Figma-størrelsene og er tilgjengelig for skjermlesere ([#460](https://github.com/Kystverket/styrbord/issues/460)) ([8bd4a88](https://github.com/Kystverket/styrbord/commit/8bd4a8829128a68ebeedf4874db6bafa34608382))

## [2.21.3](https://github.com/Kystverket/styrbord/compare/styrbord-v2.21.2...styrbord-v2.21.3) (2026-12-04)


### Bug Fixes

* **base:** keep component names in the production Storybook build ([#446](https://github.com/Kystverket/styrbord/issues/446)) ([3ed9e83](https://github.com/Kystverket/styrbord/commit/3ed9e833ceb1653cc7619a8bd064b247f255babf))
* Checkbox uses variables for picker instead of function ([#453](https://github.com/Kystverket/styrbord/issues/453)) ([635bedd](https://github.com/Kystverket/styrbord/commit/635bedde3dd0f413515b5320d14e0ab788f1172d))

## [2.21.2](https://github.com/Kystverket/styrbord/compare/styrbord-v2.21.1...styrbord-v2.21.2) (2026-12-03)


### Bug Fixes

* **base:** open date and time pickers on iOS ([#447](https://github.com/Kystverket/styrbord/issues/447)) ([d326bb7](https://github.com/Kystverket/styrbord/commit/d326bb78e1b881bbcd11c8fe9aef412b08bc726f))

## [2.21.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.21.0...styrbord-v2.21.1) (2026-12-03)


### Bug Fixes

* **base:** Oppdater storybook dokumentasjon til å være mer riktig til hvordan komponentene brukes samt Storybook update ([#444](https://github.com/Kystverket/styrbord/issues/444)) ([b117cf7](https://github.com/Kystverket/styrbord/commit/b117cf7ce57cd823a853c72d19ebb9804122ba7a))

## [2.21.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.20.0...styrbord-v2.21.0) (2026-12-02)


### Features

* **base:** minWidth og maxWidth på SideSheet, og mål bredden på SideSheet.Layout ([#440](https://github.com/Kystverket/styrbord/issues/440)) ([54788b8](https://github.com/Kystverket/styrbord/commit/54788b84e29349bccaa5d4209020ec89e88484d7))
* **base:** Oppdater kodevisning i stories samt oppdatere look og feel på stories ([#442](https://github.com/Kystverket/styrbord/issues/442)) ([49998ee](https://github.com/Kystverket/styrbord/commit/49998ee1ba87a7005fbb289ca704e2c51afbc1a1))
* Change how Date/Time pickers work to make it more compatible with input on phone ([#437](https://github.com/Kystverket/styrbord/issues/437)) ([524544f](https://github.com/Kystverket/styrbord/commit/524544f5e68a7fe0b60ff94ed61780e2333a8c1d))


### Bug Fixes

* **base:** gyldig markup i Logo, Link og Footer (WCAG 4.1.1) ([#439](https://github.com/Kystverket/styrbord/issues/439)) ([9c221db](https://github.com/Kystverket/styrbord/commit/9c221dbb7f0e278481217c8d30e8e26d8e442ce8))
* **base:** ikonet i Tag følger tag-størrelsen ([#438](https://github.com/Kystverket/styrbord/issues/438)) ([f1c911e](https://github.com/Kystverket/styrbord/commit/f1c911ee6644a43df0ebd82c72a85a6e49318234))

## [2.20.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.19.0...styrbord-v2.20.0) (2026-11-26)


### Features

* **base:** ColorSchemeToggle får data-size, icon-variant og mono som standard ([#429](https://github.com/Kystverket/styrbord/issues/429)) ([b14a5cf](https://github.com/Kystverket/styrbord/commit/b14a5cf510d2e2db48b83eae876ceed5110506bd))

## [2.19.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.18.1...styrbord-v2.19.0) (2026-11-25)


### Features

* **base:** veiledning og mønstre følger med pakken for utviklere og KI-verktøy ([#421](https://github.com/Kystverket/styrbord/issues/421)) ([8abac52](https://github.com/Kystverket/styrbord/commit/8abac522efa323086333d0e78932f73e8e0ef839))

## [2.18.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.18.0...styrbord-v2.18.1) (2026-11-25)


### Bug Fixes

* **base:** Table body="white" følger fargemodus ([#418](https://github.com/Kystverket/styrbord/issues/418)) ([ff20670](https://github.com/Kystverket/styrbord/commit/ff20670a11d856e910f8bee7048c76eb4bf11459))

## [2.18.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.17.0...styrbord-v2.18.0) (2026-11-24)


### Features

* **base:** Avatar bruker base- og contrast-farger fra tokens ([#413](https://github.com/Kystverket/styrbord/issues/413)) ([665be2d](https://github.com/Kystverket/styrbord/commit/665be2d4a7121d591ff22100e2de0dd18081925f))


### Bug Fixes

* **base:** hvit logo er hvit også i mørk modus ([#414](https://github.com/Kystverket/styrbord/issues/414)) ([8aa382d](https://github.com/Kystverket/styrbord/commit/8aa382dcf738b8f79af8fc044e1eb3de240b5696))
* **base:** la Datepicker, TimePicker, DateTimePicker og FileUploader ta imot id ([#417](https://github.com/Kystverket/styrbord/issues/417)) ([67f9ae2](https://github.com/Kystverket/styrbord/commit/67f9ae2531ea71898a90ec4121854f5b97bd8897))
* **base:** skjermleser leser feilmeldingen i BorderedRadioGroup og BorderedToggleGroup ([#415](https://github.com/Kystverket/styrbord/issues/415)) ([be7cd2e](https://github.com/Kystverket/styrbord/commit/be7cd2ee56d4281e2c8c4e4e3ea47c3b0060ce26))

## [2.17.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.16.0...styrbord-v2.17.0) (2026-11-23)


### Features

* **base:** favicon i Storybook og som ferdige filer i pakken ([#407](https://github.com/Kystverket/styrbord/issues/407)) ([a0e4325](https://github.com/Kystverket/styrbord/commit/a0e43257dc913df120f6decdbf274ae6a3273868))
* **base:** Logo bytter til hvit variant i mørk modus ([#408](https://github.com/Kystverket/styrbord/issues/408)) ([a03d3e4](https://github.com/Kystverket/styrbord/commit/a03d3e4714f698e5487ba7afed5e2053c8ca7c0e))


### Bug Fixes

* **base:** Footer beholder mørke farger i mørk modus ([#409](https://github.com/Kystverket/styrbord/issues/409)) ([ad8b8dc](https://github.com/Kystverket/styrbord/commit/ad8b8dc99eb2257b883e7d73fd44408e773a5458))

## [2.16.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.15.1...styrbord-v2.16.0) (2026-11-19)


### Features

* **base:** legg til ColorSchemeToggle med horisontmotiv og useColorScheme ([#404](https://github.com/Kystverket/styrbord/issues/404)) ([44d7704](https://github.com/Kystverket/styrbord/commit/44d7704fb1b26025e040af50ba1ffe7eceecde99))
* **base:** ny KyvSpinner med fyr på øy, roterende lysstråle og bølger ([#402](https://github.com/Kystverket/styrbord/issues/402)) ([0e4e01a](https://github.com/Kystverket/styrbord/commit/0e4e01ac31e1e67ad88bb94fe771cc228ef87d02))

## [2.15.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.15.0...styrbord-v2.15.1) (2026-11-19)


### Bug Fixes

* **base:** bruk riktig hvit logo i footer og legg til hvite logovarianter ([#397](https://github.com/Kystverket/styrbord/issues/397)) ([c50caa1](https://github.com/Kystverket/styrbord/commit/c50caa1d65a6e673cc5a102ec6957b1d9d603b8b))
* **base:** ikke les HTMLInputElement ved import av Search ([#399](https://github.com/Kystverket/styrbord/issues/399)) ([fb25c49](https://github.com/Kystverket/styrbord/commit/fb25c493383d1505c66b6faea9513939cc14d967))

## [2.15.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.14.0...styrbord-v2.15.0) (2026-11-18)


### Features

* **base,kart,consent:** Designsystemet 1.24.0, styrbord-tokens 1.2.0 og egen Search ([#394](https://github.com/Kystverket/styrbord/issues/394)) ([cba92f8](https://github.com/Kystverket/styrbord/commit/cba92f8446f98b1cd8dc4c9aa123cba7e2026d78))
* **base:** tykk opp tekst i vekt 300 og 500 med text-stroke ([#395](https://github.com/Kystverket/styrbord/issues/395)) ([9b3cd5a](https://github.com/Kystverket/styrbord/commit/9b3cd5a9bc3bbaf62bdf990c018f76c7ec7f44e1))


### Bug Fixes

* **base:** bruk border-subtle på kantlinjer i stedet for surface-hover/active ([#392](https://github.com/Kystverket/styrbord/issues/392)) ([9532bd5](https://github.com/Kystverket/styrbord/commit/9532bd54e2424531bca47eeeb3c47b6e4b511b12))


### Reverts

* **base:** fjern text-stroke på tekst i vekt 300 og 500 ([#396](https://github.com/Kystverket/styrbord/issues/396)) ([c3efc59](https://github.com/Kystverket/styrbord/commit/c3efc593b98e7d8496ca342d35a8d806ad2b76ea))

## [2.14.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.13.0...styrbord-v2.14.0) (2026-11-17)


### Features

* **base:** SaksbehandlingShell med egen sidesheet, styrbart sammenligningspanel og FilePreviewer.Panel ([#391](https://github.com/Kystverket/styrbord/issues/391)) ([105bf02](https://github.com/Kystverket/styrbord/commit/105bf0246e14020e210097a1fdcb8b28f56ab375))

## [2.13.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.12.0...styrbord-v2.13.0) (2026-11-16)


### Features

* **base:** egne handlinger i knapprad og per fil i FileUploader ([#388](https://github.com/Kystverket/styrbord/issues/388)) ([3bfdc6b](https://github.com/Kystverket/styrbord/commit/3bfdc6b8bc121cc774ca897e08f07b316dc7e9cb)), closes [#387](https://github.com/Kystverket/styrbord/issues/387)

## [2.12.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.11.0...styrbord-v2.12.0) (2026-11-10)


### Features

* **base:** Valgfrie overskrifter og lenker i RichTextArea ([#371](https://github.com/Kystverket/styrbord/issues/371)) ([362a863](https://github.com/Kystverket/styrbord/commit/362a863e44a8f6b770ec396410a75a8e6da56fdc))

## [2.11.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.10.0...styrbord-v2.11.0) (2026-11-09)


### Features

* **base:** Header-avatar tar alle Avatar-props og seedes fra profile.id ([#382](https://github.com/Kystverket/styrbord/issues/382)) ([737f06d](https://github.com/Kystverket/styrbord/commit/737f06d4a42caabf25d3a315b44ea3b7cbae8997))

## [2.10.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.9.1...styrbord-v2.10.0) (2026-11-09)


### Features

* **base:** auto-seed på Avatar og auto-reserved-seed på AvatarProvider ([#380](https://github.com/Kystverket/styrbord/issues/380)) ([1a36af0](https://github.com/Kystverket/styrbord/commit/1a36af0ef74b34267ea69e2c8e2124428251a39c))

## [2.9.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.9.0...styrbord-v2.9.1) (2026-11-09)


### Bug Fixes

* **base:** MarkdownToReact-lenker arver farge i stedet for accent ([#378](https://github.com/Kystverket/styrbord/issues/378)) ([e4d3ceb](https://github.com/Kystverket/styrbord/commit/e4d3ceb1fda1d9caeedb5f2fa34111bb66996031))
* Footer now properly selects the class instead of all selects ([#376](https://github.com/Kystverket/styrbord/issues/376)) ([055bf44](https://github.com/Kystverket/styrbord/commit/055bf44459fa31bfab04721e4a581208db3302cb))

## [2.9.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.8.1...styrbord-v2.9.0) (2026-11-05)


### Features

* **base:** maxLength med teller i RichTextArea, som i TextArea ([#374](https://github.com/Kystverket/styrbord/issues/374)) ([c933a3c](https://github.com/Kystverket/styrbord/commit/c933a3c64d3b9dfd676273a4b659c251f947ea0a))

## [2.8.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.8.0...styrbord-v2.8.1) (2026-11-04)


### Bug Fixes

* **base:** Editoren lagrer ikke når startverdien har en overskrift ([#372](https://github.com/Kystverket/styrbord/issues/372)) ([f288d02](https://github.com/Kystverket/styrbord/commit/f288d02ed2c6674e53a692b22922bc1b7ea60f63))

## [2.8.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.7.1...styrbord-v2.8.0) (2026-10-30)


### Features

* Legg inn ikoner for filtype ([#369](https://github.com/Kystverket/styrbord/issues/369)) ([b6cfdb5](https://github.com/Kystverket/styrbord/commit/b6cfdb5243f97c0948a773e6be575ace48abb2ff))

## [2.7.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.7.0...styrbord-v2.7.1) (2026-10-30)


### Bug Fixes

* **base:** hide Logo product name when there is no room for it ([#367](https://github.com/Kystverket/styrbord/issues/367)) ([7746448](https://github.com/Kystverket/styrbord/commit/7746448af48a3fc58f8e0b49629bd502d30e81e5))

## [2.7.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.6.0...styrbord-v2.7.0) (2026-10-29)


### Features

* Datepicker default width ([#363](https://github.com/Kystverket/styrbord/issues/363)) ([8fe72ee](https://github.com/Kystverket/styrbord/commit/8fe72eeb94d0aee8c3b36c604dc5ae1f2719f3c9))


### Bug Fixes

* **base:** Several style and bugfixes to TextInput, Link, KyvDivider and Summary components ([#360](https://github.com/Kystverket/styrbord/issues/360)) ([347ce2d](https://github.com/Kystverket/styrbord/commit/347ce2d6d17e9941907882b145a9c19279c4b8dc))

## [2.6.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.5.0...styrbord-v2.6.0) (2026-10-20)


### Features

* **base:** add profile image to Header avatar ([#357](https://github.com/Kystverket/styrbord/issues/357)) ([05ec3cf](https://github.com/Kystverket/styrbord/commit/05ec3cf9a273cc0fabc921393591602c0eb8bf66))

## [2.5.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.4.2...styrbord-v2.5.0) (2026-10-20)


### Features

* **base:** add AvatarProvider for default Avatar auto mode ([#355](https://github.com/Kystverket/styrbord/issues/355)) ([2c88085](https://github.com/Kystverket/styrbord/commit/2c8808508d60df5192d294cb3d07972e13248207))

## [2.4.2](https://github.com/Kystverket/styrbord/compare/styrbord-v2.4.1...styrbord-v2.4.2) (2026-10-20)


### Bug Fixes

* **base:** size Avatar through Designsystemet 1.23 variables ([#353](https://github.com/Kystverket/styrbord/issues/353)) ([be3201a](https://github.com/Kystverket/styrbord/commit/be3201aab844a2ef44d8ba46a16e94574d729ac0))

## [2.4.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.4.0...styrbord-v2.4.1) (2026-10-19)


### Bug Fixes

* **base:** Make \`lg\` and \`md\` tags be less bold ([#350](https://github.com/Kystverket/styrbord/issues/350)) ([fd6e468](https://github.com/Kystverket/styrbord/commit/fd6e46803dfc28557512b062de15aec02789985f))

## [2.4.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.3.0...styrbord-v2.4.0) (2026-10-19)


### Features

* **base:** Add prop for AvatarStack customization, and fix so border (mask) on AvatarStack works ([#345](https://github.com/Kystverket/styrbord/issues/345)) ([49cb77a](https://github.com/Kystverket/styrbord/commit/49cb77ac6299ae6fff76791a5703c62077290139))
* **base:** Legge inn  \`focusgroup="toolbar"\` på toolbar i RichTextArea for å forbedre accessibility ([#348](https://github.com/Kystverket/styrbord/issues/348)) ([f61771a](https://github.com/Kystverket/styrbord/commit/f61771a2617afa11c887c6fe635028c179d055bb))

## [2.3.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.2.0...styrbord-v2.3.0) (2026-10-16)


### Features

* Endre data-font-weight til data-weight og endre boldness på label ([#342](https://github.com/Kystverket/styrbord/issues/342)) ([4b88e06](https://github.com/Kystverket/styrbord/commit/4b88e06372843d9d44ad01cac7fd450fda31f760))

## [2.2.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.1.0...styrbord-v2.2.0) (2026-10-15)


### Features

* **base:** add allowResize to SideSheet ([#335](https://github.com/Kystverket/styrbord/issues/335)) ([d0ca975](https://github.com/Kystverket/styrbord/commit/d0ca975c0ed8deef5ef76046f60db2158cf5623d))

## [2.1.0](https://github.com/Kystverket/styrbord/compare/styrbord-v2.0.4...styrbord-v2.1.0) (2026-10-15)


### Features

* Ny Kystverketlogo med knekkende (men enkle) endringer ([#336](https://github.com/Kystverket/styrbord/issues/336)) ([284a3e4](https://github.com/Kystverket/styrbord/commit/284a3e4b1c2afa74e024560520eba30d4154e6b2))

## [2.0.4](https://github.com/Kystverket/styrbord/compare/styrbord-v2.0.3...styrbord-v2.0.4) (2026-10-14)


### Bug Fixes

* Chevron vises feil i Suggestion, og fikse Suggestion multiple ([#333](https://github.com/Kystverket/styrbord/issues/333)) ([40e1444](https://github.com/Kystverket/styrbord/commit/40e14441dafc833496d6b0d8acfeb3529ffd2558))

## [2.0.3](https://github.com/Kystverket/styrbord/compare/styrbord-v2.0.2...styrbord-v2.0.3) (2026-09-29)


### Bug Fixes

* Surface med hvit bakgrunn ([d89bc35](https://github.com/Kystverket/styrbord/commit/d89bc358dda18081001844cc354950523d44e86d))

## [2.0.2](https://github.com/Kystverket/styrbord/compare/styrbord-v2.0.1...styrbord-v2.0.2) (2026-09-29)


### Bug Fixes

* **base:** Neutral dropdown i header ([9eefd8c](https://github.com/Kystverket/styrbord/commit/9eefd8c30b8f14b0da9cc0cf2025e5bbc7ae9e2c))

## [2.0.1](https://github.com/Kystverket/styrbord/compare/styrbord-v2.0.0...styrbord-v2.0.1) (2026-09-29)


### Bug Fixes

* **base:** release 2.0.1 to npmjs ([#325](https://github.com/Kystverket/styrbord/issues/325)) ([5e1a078](https://github.com/Kystverket/styrbord/commit/5e1a0785616ba1c6f41404420fa69c25466c0f81))

## [2.0.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.20.1...styrbord-v2.0.0) (2026-09-29)


### ⚠ BREAKING CHANGES

* **base,kart:** Styrbord 2.x!

### Features

* **base,kart:** Styrbord 2.x! ([018f512](https://github.com/Kystverket/styrbord/commit/018f512909a9208a2726f5d74a7eae40dca85b96))

## [1.20.1](https://github.com/Kystverket/styrbord/compare/styrbord-v1.20.0...styrbord-v1.20.1) (2026-09-29)


### Bug Fixes

* **base:** allow rich text code markdown ([#317](https://github.com/Kystverket/styrbord/issues/317)) ([45ad100](https://github.com/Kystverket/styrbord/commit/45ad1003a33cad5c8f21db452986dc4e58d812b0))

## [1.20.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.19.0...styrbord-v1.20.0) (2026-09-16)


### Features

* Oppdatere designsystemet til 1.21.1 ([#298](https://github.com/Kystverket/styrbord/issues/298)) ([7dcf72f](https://github.com/Kystverket/styrbord/commit/7dcf72f6e02df396d447074dad334643daf3ecd7))


### Bug Fixes

* **base:** correct invalid design token references and hardcoded colors ([#300](https://github.com/Kystverket/styrbord/issues/300)) ([2105027](https://github.com/Kystverket/styrbord/commit/2105027da3c0adb88f4d1fa4945bf18964b08989))

## [1.19.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.18.0...styrbord-v1.19.0) (2026-09-14)


### Features

* **base:** add capture variant to FileUploader ([#295](https://github.com/Kystverket/styrbord/issues/295)) ([2e74697](https://github.com/Kystverket/styrbord/commit/2e746975b0b5c260d2eb745a5b63faa95c6e3f0c))

## [1.18.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.17.1...styrbord-v1.18.0) (2026-09-09)


### Features

* mulig å skru av border og radius på alert ([#293](https://github.com/Kystverket/styrbord/issues/293)) ([88e5d4b](https://github.com/Kystverket/styrbord/commit/88e5d4b7787857310faa0661330c68dc13d0ce1b))

## [1.17.1](https://github.com/Kystverket/styrbord/compare/styrbord-v1.17.0...styrbord-v1.17.1) (2026-09-01)


### Bug Fixes

* **base:** Eksportere MaterialIconProps ([80a58fa](https://github.com/Kystverket/styrbord/commit/80a58fa33428463de62d8d227e414eef18d94059))

## [1.17.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.16.0...styrbord-v1.17.0) (2026-09-01)


### Features

* **base:** Legg til ny Text komponent, deprecate Body ([#287](https://github.com/Kystverket/styrbord/issues/287)) ([80d84d9](https://github.com/Kystverket/styrbord/commit/80d84d9fae7ffce894a5a40776230da9476f781a))
* **base:** Legg til TimePicker komponent & Legg til bedre usability for alle "pickers" på nettlesere som støtter dette ([#288](https://github.com/Kystverket/styrbord/issues/288)) ([5bb0740](https://github.com/Kystverket/styrbord/commit/5bb07407434322b77547540dda3dc58af27550f1))

## [1.16.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.15.3...styrbord-v1.16.0) (2026-08-24)


### Features

* **base:** add checked state to Avatar ([#286](https://github.com/Kystverket/styrbord/issues/286)) ([2963381](https://github.com/Kystverket/styrbord/commit/2963381d71bfa4fb784a0d66dd25ef22b2588f27))
* **base:** Gjøre SideSheet mer responsive, legge inn utils i main ([#284](https://github.com/Kystverket/styrbord/issues/284)) ([57ea7e8](https://github.com/Kystverket/styrbord/commit/57ea7e887fadfdae5ccfcbe9e1fc0666d7937cd8))

## [1.15.3](https://github.com/Kystverket/styrbord/compare/styrbord-v1.15.2...styrbord-v1.15.3) (2026-08-18)


### Bug Fixes

* **base:** Add counter for maxLength on TextArea ([#282](https://github.com/Kystverket/styrbord/issues/282)) ([b39172b](https://github.com/Kystverket/styrbord/commit/b39172b56d67e18f32e92ed7c5bd829565eefde9))

## [1.15.2](https://github.com/Kystverket/styrbord/compare/styrbord-v1.15.1...styrbord-v1.15.2) (2026-08-13)


### Bug Fixes

* **base:** RichTextArea improvements ([#280](https://github.com/Kystverket/styrbord/issues/280)) ([478e168](https://github.com/Kystverket/styrbord/commit/478e1685e5debf504575a4ffbb7d107a0f1a528b))

## [1.15.1](https://github.com/Kystverket/styrbord/compare/styrbord-v1.15.0...styrbord-v1.15.1) (2026-08-11)


### Bug Fixes

* **base:** Fikse litt styling på saksbehandlingshell ([#278](https://github.com/Kystverket/styrbord/issues/278)) ([4d576f0](https://github.com/Kystverket/styrbord/commit/4d576f0907c57d759c49cf207d35c82be707adb6))

## [1.15.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.14.5...styrbord-v1.15.0) (2026-08-10)


### Features

* **base:** mulighet til å velge posisjon på ikonindikatorer ([#275](https://github.com/Kystverket/styrbord/issues/275)) ([002a054](https://github.com/Kystverket/styrbord/commit/002a054dc18f968584d8a8e9069c53f80de3d064))

## [1.14.5](https://github.com/Kystverket/styrbord/compare/styrbord-v1.14.4...styrbord-v1.14.5) (2026-08-06)


### Bug Fixes

* **base:** add 'kyv' tag to ClickableCard stories ([#272](https://github.com/Kystverket/styrbord/issues/272)) ([321ad06](https://github.com/Kystverket/styrbord/commit/321ad066ea5d30c6c800ab7654430e52529aa10a))
* **base:** correct Details documentation link (accordion → details) ([#271](https://github.com/Kystverket/styrbord/issues/271)) ([3f7fcd7](https://github.com/Kystverket/styrbord/commit/3f7fcd7f8858d5a4f4402b725d7df513c0a08fd9))
* update deps ([#274](https://github.com/Kystverket/styrbord/issues/274)) ([01e3546](https://github.com/Kystverket/styrbord/commit/01e35463c5c31efd4ad9a7ba80f16394c8bb8efa))

## [1.14.4](https://github.com/Kystverket/styrbord/compare/styrbord-v1.14.3...styrbord-v1.14.4) (2026-07-30)


### Bug Fixes

* **base:** Override border-color for radio and checkbox outline ([#264](https://github.com/Kystverket/styrbord/issues/264)) ([e7981f7](https://github.com/Kystverket/styrbord/commit/e7981f72a8a2211a1c8ccfc67ec775096a661913))

## [1.14.3](https://github.com/Kystverket/styrbord/compare/styrbord-v1.14.2...styrbord-v1.14.3) (2026-07-13)


### Bug Fixes

* update badge background color to use new color variable ([64a8667](https://github.com/Kystverket/styrbord/commit/64a8667cd932e5364d7f8bbb88528d6086ddf8a0))

## [1.14.2](https://github.com/Kystverket/styrbord/compare/styrbord-v1.14.1...styrbord-v1.14.2) (2026-07-10)


### Bug Fixes

* pin npm version to 11.18.0 for OIDC provenance support and update iconIdList with new icons ([fc23c1f](https://github.com/Kystverket/styrbord/commit/fc23c1f6fb00bb82dd74e79eed7ac5bb593cd196))

## [1.14.1](https://github.com/Kystverket/styrbord/compare/styrbord-v1.14.0...styrbord-v1.14.1) (2026-07-10)


### Bug Fixes

* add icon to force new release ([5d70d6c](https://github.com/Kystverket/styrbord/commit/5d70d6c2b25c84ce97b3d369b3bf4fb91ae842be))

## [1.14.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.13.3...styrbord-v1.14.0) (2026-07-10)


### Features

* add new icons to iconIdList for enhanced UI options ([#258](https://github.com/Kystverket/styrbord/issues/258)) ([0f07dac](https://github.com/Kystverket/styrbord/commit/0f07dac2e4b79b5cae967e5cd40eb72ed1305d44))


### Bug Fixes

* **base:** Add ClassName and Style prop to SlotDialog ([#257](https://github.com/Kystverket/styrbord/issues/257)) ([5baa1d1](https://github.com/Kystverket/styrbord/commit/5baa1d140e2059196511946f99d7f244c2aa6df4))

## [1.13.3](https://github.com/Kystverket/styrbord/compare/styrbord-v1.13.2...styrbord-v1.13.3) (2026-07-07)


### Bug Fixes

* **stepper:** remove unnecessary line-height and letter-spacing from icon styles ([#255](https://github.com/Kystverket/styrbord/issues/255)) ([70a924c](https://github.com/Kystverket/styrbord/commit/70a924cf1a4582cd145a406c9f28bf4526a8861b))

## [1.13.2](https://github.com/Kystverket/styrbord/compare/styrbord-v1.13.1...styrbord-v1.13.2) (2026-07-03)


### Bug Fixes

* enhance SaksbehandlingShell with improved styling and internationalization support ([#253](https://github.com/Kystverket/styrbord/issues/253)) ([a38d2f6](https://github.com/Kystverket/styrbord/commit/a38d2f68a07d897808618d6abbd9faf7192fb05f))

## [1.13.1](https://github.com/Kystverket/styrbord/compare/styrbord-v1.13.0...styrbord-v1.13.1) (2026-07-03)


### Bug Fixes

* **base:** Fixed version after accidentally releasing as 2.0.0. Updated docs with changelog page. ([eea13c1](https://github.com/Kystverket/styrbord/commit/eea13c1df53523c49564f0e44ebc13040c96ab8d))

## [1.13.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.12.0...styrbord-v1.13.0) (2026-07-03)

### ⚠ BREAKING CHANGES

* Byttet fra button asChild i header mobile til ren button. Endret header link til å kun tillate en child. ([#249](https://github.com/Kystverket/styrbord/issues/249))

### Features

* New app shell for Saksbehandling and new icon capabilities ([#247](https://github.com/Kystverket/styrbord/issues/247)) ([b38fb13](https://github.com/Kystverket/styrbord/commit/b38fb13f2fa1058c3103ac6f86c088f836b17e64))

### Bug Fixes

* Byttet fra button asChild i header mobile til ren button. Endret header link til å kun tillate en child. ([#249](https://github.com/Kystverket/styrbord/issues/249)) ([61117b3](https://github.com/Kystverket/styrbord/commit/61117b3ab7d5bfb39ad78030d3e845907b3acf6d))

## [1.12.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.11.0...styrbord-v1.12.0) (2026-06-29)

### Features

* definer opp bottomToolbar, og ny story ([#234](https://github.com/Kystverket/styrbord/issues/234)) ([4221e4f](https://github.com/Kystverket/styrbord/commit/4221e4f1dde9f660ba3710538c965d78fc15c7a8))

### Bug Fixes

* **base:** Legg til subtle farge til Chip ([#243](https://github.com/Kystverket/styrbord/issues/243)) ([cb8ee97](https://github.com/Kystverket/styrbord/commit/cb8ee975d609ed50e9d94a2f8d8095bb3fde4f44))

## [1.11.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.10.0...styrbord-v1.11.0) (2026-06-26)

### Features

* **base:** add Storybook story for styrbord-tokens color values ([#240](https://github.com/Kystverket/styrbord/issues/240)) ([96192a8](https://github.com/Kystverket/styrbord/commit/96192a8e896569c7482c2a9c998bb15fc7e4465a))

## [1.10.0](https://github.com/Kystverket/styrbord/compare/styrbord-v1.9.11...styrbord-v1.10.0) (2026-06-26)

### Features

* **base:** Add AIS ship type data to base package ([#216](https://github.com/Kystverket/styrbord/issues/216)) ([ef8d355](https://github.com/Kystverket/styrbord/commit/ef8d355c826a2c2713fae56be74abe2524a5368a))

### Bug Fixes

* **base:** Oppdaterer UI til chip til å være mer likt figma ([#233](https://github.com/Kystverket/styrbord/issues/233)) ([61ac4ac](https://github.com/Kystverket/styrbord/commit/61ac4aca7576ae02e044cfc7e688eab2293f2fa9))

## 2026-06-22 -- v1.9.9

Lagt inn en ny context for å hente filer som er lastet opp til RichTextArea, MarkdownToReact og FileUploader kalt \`FileRetrieverContext\`. Uten en provider til denne så vil komponentene fortsatt fungere, men preview av opplastede/refererte filer vil ikke bli vist.

## 2026-06-09 -- v1.9.0

Oppdatert RichTextArea og MarkdownToReact til å bruke FileUploader sin context for å håndtere henting av fil-informasjon gjennom \`deriveFileInfosFromStorageIds\`

## 2026-05-22 -- v1.7.2

Lagt inn bildehåndtering i RichTextArea og MarkdownToReact. Du laster opp bildet selv og legger inn en referanse-lenke i markdownen. Lenken tolkes i MarkdownToReact, slik at markdownen holdes så liten som mulig.

## 2026-05-19 -- v1.7.0

Etter mange problemer med implementasjon og styling av en DatePicker har vi gått til en native datepicker. Noen attributter på datepicker er ikke lenger nødvendige eller tilgjengelige.

## 2026-04-14 -- v1.5.0

* Oppdatert Header til å støtte 'applikasjoner'. For å overstyre LinkComponent som brukes (for å slippe full reload i f.eks. NextJS) kan man wrapper Header med HeaderContext.

\`\`\`ts
<HeaderContext.Provider value={{ LinkComponent: Link }}>
  <Header
    logo={{ variant: 'selvbetjening', url: '/' + language }}
    slots={{ postLinks: <LanguageSwitcher language={language} /> }}
  />
</HeaderContext.Provider>
\`\`\`

Alle linker er nå plassert i links propertyen. Linker som skal plasseres under profile må ha \`position="profile"\`. Det er slots for å sette inn egne komponenter i menyen som ikke er en link (for eksempel varselsbjelle).

Header bruker nå hamburger-ikon for mobilmeny.

Fullt navn vises ikke lenger, kun initialer. Initialer blir automatisk lagd basert på navn.

## 2026-03-10 -- v1.4.0

Endret fra StyrbordTranslationContext til å bruke @kystverket/sprak-react.

Internt i Styrbord-komponenter kan man bruke følgende for å hente oversettelsesfunksjonen.

\`\`\`ts
import { useStyrbordTranslation } from '~/translations';
...
const { t } = useTranslation();
\`\`\`

Applikasjoner som bruker Styrbord må wrappe alt med både \`<SprakProvider>\` (for å velge språk) og \`<StyrbordTranslations>\` (for å hente oversettelsene til Styrbord).

## 2026-01-13 -- v1.3.0

### Knekkende endring

Fjernet parameteren language fra Header og Footer. For å endre språk i Styrbord-komponenter kan man nå bruke følgende context provider rundt hele applikasjonen.

\`\`\`jsx
<StyrbordTranslationContext.Provider value={{ language: 'nb-NO' }}>...</StyrbordTranslationContext.Provider>
\`\`\`

Internt i Styrbord-komponenter kan man bruke følgende for å hente oversettelsesfunksjonen.

\`\`\`ts
import { useStyrbordTranslation } from '~/i18n/translations';
...
const { t } = useStyrbordTranslation();
\`\`\`

## 2025-11-11 -- v1.2.1

* Oppdatert Alert til å ikke være egenprodusert, men istedet være en variant av Alert fra Designsystemet. Deler av interfacet endres til å være likere Designsystemet (size).

## 2025-11-11 -- v1.1.0

* Oppdatert til Designsystemet versjon 1.7.2 fra 1.6.1.
* Fjernet unødvendig dependency til @navikt/aksel-icons.

## 2025-10-24 -- v1.0

Offisielt versjon 1.0.

* Fjernet all duplisering av CSS-variabler. Tidligere har vi for bakoverkompatibilitet duplisert alle Designsystemvariabler til en variabel uten \`--ds-\` foran. Disse variablene er nå ikke lenger tilstede. Versjon 1.0 var en god anledning til å rydde i dette.
* \`--spacing-#\`-variablene er flyttet fra styrbord-tokens til styrbord. Skal ikke ha noen effekt. Oppfordrer til å bruke \`--ds-size-#\` over \`--spacing-#\`.

## 2025-10-23

Oppdatert til Designsystemet 1.6.1 fra 1.4.0.

Endret Avatar.

* Størrelser er nå \`2x\` og \`3x\` fra \`xxs\` og \`xxxs\`.
* Endret fargevalg. \`data-color\` er nå kun vanlige farger, men man kan legge på \`data-color-variant="surface-tinted"\` for å få dusere farger.

## 2025-10-16

Footer har blitt endret. Den er ikke bakoverkompatibel, men siden footer stort sett settes en gang bør
dette gå bra. Se [Footer.stories.tsx](https://github.com/Kystverket/styrbord/blob/main/src/components/kystverket/Footer/Footer.stories.tsx) for hvordan den skal brukes i din applikasjon.

## 2025-09-08

Box har fått noen endringer på fargene og interfacet. Dette er gjort for å gjøre default-fargene
mer attraktive og bruke, og samtidig endre fargenavn til å matche variabelnavn fra Designsystemet.

* Fargen \`action\` er fjernet og endret til \`primary\`.
* Attributten \`subtle\` er fjernet. Default-farge er nå mye likere \`subtle\`.
* Fargevarianter kan velges ved å sette \`color="farge/variant"\`. For å matche den gamle \`action\`-fargen
  kan man ha \`color="primary/active"\`. Se Box-storyen for alle variantene.

## 2025-08-15

Arbeid for å gjøre Styrbord mindre forskjellig fra Designsystemet. Dette gjør at det forhåpentligvis blir lettere å lære, og lettere å ta i bruk dokumentasjonen til Designsystemet.

* \`<InputLabel>\` er fjernet. Man kan bruke \`<Label>\` med \`<LabelContent>\` (ny) for å oppnå samme visning.
* \`<ErrorLabel>\` er fjernet. Man kan bruke \`<ValidationMessage>\` (fra Designsystemet) for å oppnå samme visning.
* \`<Label>\` (fra typografi) er fjernet fra vanlig eksport. Svært lite brukt, og blokkerer \`<Label>\`-komponenten fra Designsystemet. Har man fortsatt behov for den er den tilgjengelig som \`<Typography.Label>\`.
* Overskrivingen av \`<Card>\` er fjernet. For å oppnå samme stil kan man plassere \`<CardTitle>\` (ny) i et Card.
* Overskrivingen av \`<Details>\` er fjernet. Dette gjør at man må gi innhold til \`<Details>\` som komponenter og ikke attributter slik vi gjorde det før.
* Tillater ikke lenger å sende en boolsk verdi til error attributter i input-komponenter.

Komponentene \`<Button>\`, \`<Tabs>\`, \`<Select>\`, \`<NumberInput>\`, \`<TextInput>\` og \`<TextArea>\` overskriver fortsatt noen Designsystem-komponenter med mer eller mindre inkompatible interface.
`;export{t as C};
