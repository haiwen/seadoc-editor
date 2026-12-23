# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 3.0.284

### Patch Changes

- Keep the editor's save status in sync with pending operations, restore saving feedback on Android after a rejected operation, and remove notifications dismissed before they mount (#384).

## 3.0.283

### Patch Changes

- Use the default font for new empty paragraphs created by pressing Enter while preserving the font of existing text (#383).

## 3.0.282

### Patch Changes

- Merge consecutive queued text insertions to reduce the number of unconfirmed edit batches (#382).

## 3.0.281

### Patch Changes

- Close the context toolbar's More menu when navigating with arrow keys (#380).
- Track edit batches until the server acknowledges them and resume sending pending edits when the socket is replaced (#381).

## 3.0.280

### Patch Changes

- hide header collapse button inside blockquote

## [3.0.279](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.278...%40seafile%2Fsdoc-editor%403.0.279) (2026-12-05)

### Bug Fixes

- modified arrow icons & their size ([#377](https://github.com/haiwen/seadoc-editor/pull/377))

## [3.0.278](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.277...%40seafile%2Fsdoc-editor%403.0.278) (2026-12-02)

### Bug Fixes

- close context toolbar color menu popover on arrow keys ([#374](https://github.com/haiwen/seadoc-editor/pull/374))
- address npm audit vulnerabilities ([#375](https://github.com/haiwen/seadoc-editor/pull/375))

## [3.0.277](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.276...%40seafile%2Fsdoc-editor%403.0.277) (2026-11-28)

### Bug Fixes

- mobile column layout and skip unchanged image resize saves ([#373](https://github.com/haiwen/seadoc-editor/issues/373)) ([a4f857d](https://github.com/haiwen/seadoc-editor/commit/a4f857d376f9a1c6898676f7d01f89cfb27cb4b6))
- use the shared tooltip for the quick insert clear button ([#372](https://github.com/haiwen/seadoc-editor/issues/372)) ([145cef5](https://github.com/haiwen/seadoc-editor/commit/145cef511d307c9f4f3e644ea222f08d83d71365))

## [3.0.276](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.275...%40seafile%2Fsdoc-editor%403.0.276) (2026-11-23)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.275](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.274...%40seafile%2Fsdoc-editor%403.0.275) (2026-11-23)

### Bug Fixes

- paste external URLs as regular links ([#369](https://github.com/haiwen/seadoc-editor/issues/369)) ([a4ee60e](https://github.com/haiwen/seadoc-editor/commit/a4ee60ed8bcbf3e0f7b5f9dba09ecc14d0c8b4e5))

## [3.0.274](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.273...%40seafile%2Fsdoc-editor%403.0.274) (2026-11-23)

### Bug Fixes

- restore image hover menu layout ([#368](https://github.com/haiwen/seadoc-editor/issues/368)) ([107aca7](https://github.com/haiwen/seadoc-editor/commit/107aca71bd4c1931d9eacb5427f162ec224939b1))

## [3.0.273](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.272...%40seafile%2Fsdoc-editor%403.0.273) (2026-11-21)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.272](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.271...%40seafile%2Fsdoc-editor%403.0.272) (2026-11-21)

### Bug Fixes

- **mathjax:** enable formula support for all document viewers ([eb5a5cf](https://github.com/haiwen/seadoc-editor/commit/eb5a5cfc4eb5c75d41ba6014f7159a21742e5432))
- **mathjax:** preserve shared script and glyph cache lifecycle ([25691b0](https://github.com/haiwen/seadoc-editor/commit/25691b0f84521d7fe8a060e44218bcfadb1490ce))

## [3.0.271](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.270...%40seafile%2Fsdoc-editor%403.0.271) (2026-11-20)

### Bug Fixes

- **styles:** prevent dropdown styles from overriding side menu ([a886209](https://github.com/haiwen/seadoc-editor/commit/a886209b08cbc2400346d94c2fd869360739768b))

## [3.0.270](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.269...%40seafile%2Fsdoc-editor%403.0.270) (2026-11-20)

### Bug Fixes

- normalize pasted HTML tables and cell content ([05b42bd](https://github.com/haiwen/seadoc-editor/commit/05b42bd3c7e650d5e5485eec8aba2ac7098cfe6f))
- preserve text from block elements in pasted table cells ([c1cecec](https://github.com/haiwen/seadoc-editor/commit/c1cecec6d3ba68750b31137f2fb4ec70b476eca4))

## [3.0.269](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.268...%40seafile%2Fsdoc-editor%403.0.269) (2026-11-19)

### Bug Fixes

- **styles:** namespace editor classes and animations ([#365](https://github.com/haiwen/seadoc-editor/issues/365)) ([9bed713](https://github.com/haiwen/seadoc-editor/commit/9bed713a0a76a639da1f04c99c8a4a5f53349df3))

## [3.0.268](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.267...%40seafile%2Fsdoc-editor%403.0.268) (2026-11-19)

### Bug Fixes

- **video:** improved the upload(add an immediate loading, cache the s… ([#355](https://github.com/haiwen/seadoc-editor/issues/355)) ([6a9fade](https://github.com/haiwen/seadoc-editor/commit/6a9fade7f8a8936e2b397b5c4a4e3d5638507434))

## [3.0.267](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.212...%40seafile%2Fsdoc-editor%403.0.267) (2026-11-19)

### Bug Fixes

- limit full-page WeChat paste to article content ([#362](https://github.com/haiwen/seadoc-editor/issues/362)) ([1847984](https://github.com/haiwen/seadoc-editor/commit/1847984ff10dc14206b5e4be6b3dc9c74e8a4507))
- mount mobile image fullscreen button outside article and preserve tap behavior ([#363](https://github.com/haiwen/seadoc-editor/issues/363)) ([92414dd](https://github.com/haiwen/seadoc-editor/commit/92414dd88cd2e69a7ed442c5062bdefed7d95a82))
- prevent cursor movement during IME composition ([#364](https://github.com/haiwen/seadoc-editor/issues/364)) ([5fca934](https://github.com/haiwen/seadoc-editor/commit/5fca93477bae1ee0c47c442d44b9968e13d977c1))

## [3.0.266](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.265...%40seafile%2Fsdoc-editor%403.0.266) (2026-11-16)

### Bug Fixes

- disable mobile image fullscreen button hover and tooltips ([#352](https://github.com/haiwen/seadoc-editor/issues/352)) ([16f8b96](https://github.com/haiwen/seadoc-editor/commit/16f8b9623535b62843acc23f7cb33d480e69b8fa))

## [3.0.265](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.264...%40seafile%2Fsdoc-editor%403.0.265) (2026-11-13)

### Bug Fixes

- prevent editing video loading placeholder ([#349](https://github.com/haiwen/seadoc-editor/issues/349)) ([b9f82ae](https://github.com/haiwen/seadoc-editor/commit/b9f82aea46b8e27db12820b845db25f085c0dab9))
- unify sdoc table borders and default header styles ([#350](https://github.com/haiwen/seadoc-editor/issues/350)) ([84c8a01](https://github.com/haiwen/seadoc-editor/commit/84c8a017b525185fcee04adae8ba967abfe5ca03))

### Features

- expose image preview lifecycle and close events ([#351](https://github.com/haiwen/seadoc-editor/issues/351)) ([8902976](https://github.com/haiwen/seadoc-editor/commit/8902976aa837b5622e6bc1b49ba5e588c809807d))

## [3.0.264](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.263...%40seafile%2Fsdoc-editor%403.0.264) (2026-11-09)

### Bug Fixes

- preserve WeChat image paragraphs and text styles on paste ([#348](https://github.com/haiwen/seadoc-editor/issues/348)) ([459ead5](https://github.com/haiwen/seadoc-editor/commit/459ead5cd4f6c0191cbd2423a1ff62a856fa1ac1))

## [3.0.263](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.262...%40seafile%2Fsdoc-editor%403.0.263) (2026-11-06)

### Bug Fixes

- respect read-only mode in image blocks ([#347](https://github.com/haiwen/seadoc-editor/issues/347)) ([c6b6860](https://github.com/haiwen/seadoc-editor/commit/c6b68607bab70bb259d45e58eaf7820b7a4b936b))

## [3.0.262](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.261...%40seafile%2Fsdoc-editor%403.0.262) (2026-11-04)

### Bug Fixes

- address CodeQL security alerts ([#345](https://github.com/haiwen/seadoc-editor/issues/345)) ([9807019](https://github.com/haiwen/seadoc-editor/commit/9807019d616e9233401e7c0182514ac8ae898b99))

## [3.0.261](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.260...%40seafile%2Fsdoc-editor%403.0.261) (2026-11-02)

### Bug Fixes

- preserve shift-arrow text selection ([#340](https://github.com/haiwen/seadoc-editor/issues/340)) ([d27548a](https://github.com/haiwen/seadoc-editor/commit/d27548accabcc1f60520aa8200435a84d22b24c6))

## [3.0.260](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.259...%40seafile%2Fsdoc-editor%403.0.260) (2026-11-02)

### Bug Fixes

- regroup comment bubbles by current paragraph ([#337](https://github.com/haiwen/seadoc-editor/issues/337)) ([0acb80f](https://github.com/haiwen/seadoc-editor/commit/0acb80f080cb36065f48b04642c0a3505217d22e))

## [3.0.259](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.258...%40seafile%2Fsdoc-editor%403.0.259) (2026-10-29)

### Bug Fixes

- preserve comments on first paste of fully cut text ([#332](https://github.com/haiwen/seadoc-editor/issues/332)) ([c886348](https://github.com/haiwen/seadoc-editor/commit/c88634801e9826945d174c88933f06f45547c0cc))

## [3.0.258](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.257...%40seafile%2Fsdoc-editor%403.0.258) (2026-10-28)

### Bug Fixes

- prevent inserted text from inheriting comment marks ([#329](https://github.com/haiwen/seadoc-editor/issues/329)) ([1c3697b](https://github.com/haiwen/seadoc-editor/commit/1c3697bd3763e6067943c32b88d8796dbbd0dd9a))

## [3.0.257](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.256...%40seafile%2Fsdoc-editor%403.0.257) (2026-10-24)

### Bug Fixes

- correct MathJax script URL ([#331](https://github.com/haiwen/seadoc-editor/issues/331)) ([18b61a3](https://github.com/haiwen/seadoc-editor/commit/18b61a34d3619db44c0667a4f370af4d4a2864e2))
- escape regex metacharacters in search input ([#330](https://github.com/haiwen/seadoc-editor/issues/330)) ([01af924](https://github.com/haiwen/seadoc-editor/commit/01af9241e4ed97f0170b7bc28b1b02ff4672ae84))

## [3.0.256](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.255...%40seafile%2Fsdoc-editor%403.0.256) (2026-10-21)

### Bug Fixes

- hide section links in plugin editors ([#327](https://github.com/haiwen/seadoc-editor/issues/327)) ([2ed6848](https://github.com/haiwen/seadoc-editor/commit/2ed6848de76b448b0a022f80f33a5c900aa6febd))

## [3.0.255](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.254...%40seafile%2Fsdoc-editor%403.0.255) (2026-10-20)

### Bug Fixes

- enable direct color value input in text color picker ([#322](https://github.com/haiwen/seadoc-editor/issues/322)) ([57e0dfa](https://github.com/haiwen/seadoc-editor/commit/57e0dfa2121a9a05f536c1865f6c67ea9c58765e))

## [3.0.254](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.253...%40seafile%2Fsdoc-editor%403.0.254) (2026-10-19)

### Bug Fixes

- add URL validation in use-copy-image.js (CWE-918) ([#319](https://github.com/haiwen/seadoc-editor/issues/319)) ([f1728f3](https://github.com/haiwen/seadoc-editor/commit/f1728f3789da72886c17f0014c61de9d4fa9a7f3))
- sync comment popover data without overwriting drafts ([#324](https://github.com/haiwen/seadoc-editor/issues/324)) ([ed14a79](https://github.com/haiwen/seadoc-editor/commit/ed14a79f90fcb9d5968ca94868f8f40f3c6ee496))

### Features

- persist last selected text and highlight colors ([#323](https://github.com/haiwen/seadoc-editor/issues/323)) ([db37ce3](https://github.com/haiwen/seadoc-editor/commit/db37ce3acc9d573492a70c1535b3a39a3e868acd))

## [3.0.253](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.252...%40seafile%2Fsdoc-editor%403.0.253) (2026-10-13)

## [3.0.252](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.246...%40seafile%2Fsdoc-editor%403.0.252) (2026-10-10)

### Bug Fixes

- **editor:** restrict link URLs to HTTP(S) ([#320](https://github.com/haiwen/seadoc-editor/issues/320)) ([3834be6](https://github.com/haiwen/seadoc-editor/commit/3834be611982906ed5f8134703a08b4821cdd5ad))

## [3.0.246](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.242...%40seafile%2Fsdoc-editor%403.0.246) (2026-09-28)

### Bug Fixes

- **wiki-editor:** improve block insertions ([#316](https://github.com/haiwen/seadoc-editor/issues/316)) ([3309f9c](https://github.com/haiwen/seadoc-editor/commit/3309f9cac5ceec75228d241e1b4ef83fcb2c9e22))

### Features

- configure Seadoc video upload limit ([#314](https://github.com/haiwen/seadoc-editor/issues/314)) ([07858e5](https://github.com/haiwen/seadoc-editor/commit/07858e5067ada7977d61dbc9333c491f03b5a464))

## [3.0.242](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.241...%40seafile%2Fsdoc-editor%403.0.242) (2026-09-17)

### Bug Fixes

- dismiss context toolbar tooltips before hiding ([#313](https://github.com/haiwen/seadoc-editor/issues/313)) ([5518075](https://github.com/haiwen/seadoc-editor/commit/55180751faa77735ee13f23979c619aa17664fc4))

## [3.0.241](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.239...%40seafile%2Fsdoc-editor%403.0.241) (2026-09-13)

### Bug Fixes

- print hide editor elements ([#312](https://github.com/haiwen/seadoc-editor/issues/312)) ([b2d75f2](https://github.com/haiwen/seadoc-editor/commit/b2d75f297445c86a31b9e9bc91d413e5e346f815))

## [3.0.239](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.238...%40seafile%2Fsdoc-editor%403.0.239) (2026-09-08)

### Bug Fixes

- show active state for code block auto wrap ([#310](https://github.com/haiwen/seadoc-editor/issues/310)) ([84e8da2](https://github.com/haiwen/seadoc-editor/commit/84e8da2ae5a30cb3167024a4e7402ef4537a80b7))
- support special superlink's display ([#309](https://github.com/haiwen/seadoc-editor/issues/309)) ([6793837](https://github.com/haiwen/seadoc-editor/commit/679383783badc8df3a50d7153fa1226f894d4e4b))

## [3.0.238](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.237...%40seafile%2Fsdoc-editor%403.0.238) (2026-09-03)

### Bug Fixes

- hide placeholders when printing ([#307](https://github.com/haiwen/seadoc-editor/issues/307)) ([77e2d9d](https://github.com/haiwen/seadoc-editor/commit/77e2d9d02f884f69934392de9bd8db6d0015fc51))

## [3.0.237](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.236...%40seafile%2Fsdoc-editor%403.0.237) (2026-09-01)

### Bug Fixes

- make wiki outline height content driven ([#306](https://github.com/haiwen/seadoc-editor/issues/306)) ([714c87e](https://github.com/haiwen/seadoc-editor/commit/714c87e3cc02a733aeeab0a58642ae65af577c0a))

## [3.0.236](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.235...%40seafile%2Fsdoc-editor%403.0.236) (2026-09-01)

## [3.0.235](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.234...%40seafile%2Fsdoc-editor%403.0.235) (2026-08-25)

### Bug Fixes

- normalize WeChat code snippets on paste ([#303](https://github.com/haiwen/seadoc-editor/issues/303)) ([8ae0fe6](https://github.com/haiwen/seadoc-editor/commit/8ae0fe6015b719cd692c136354a6e373a5afaa84))

## [3.0.234](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.233...%40seafile%2Fsdoc-editor%403.0.234) (2026-08-21)

## [3.0.233](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.232...%40seafile%2Fsdoc-editor%403.0.233) (2026-08-21)

### Bug Fixes

- **link:** handle encoded file URLs ([#304](https://github.com/haiwen/seadoc-editor/issues/304)) ([cde722e](https://github.com/haiwen/seadoc-editor/commit/cde722e1304aa20b50a961de4570e6bdb61f0463))

## [3.0.232](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.231...%40seafile%2Fsdoc-editor%403.0.232) (2026-08-19)

### Bug Fixes

- remove file insertion menu logic ([#301](https://github.com/haiwen/seadoc-editor/issues/301)) ([59d0641](https://github.com/haiwen/seadoc-editor/commit/59d06413b2561ec8edd20e17d49ba9da8b5ae941))

## [3.0.231](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.230...%40seafile%2Fsdoc-editor%403.0.231) (2026-08-17)

## [3.0.230](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.228...%40seafile%2Fsdoc-editor%403.0.230) (2026-08-11)

## [3.0.228](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.227...%40seafile%2Fsdoc-editor%403.0.228) (2026-08-05)

### Bug Fixes

- fix diff view bug ([0421cc7](https://github.com/haiwen/seadoc-editor/commit/0421cc7b26174ca9d493fa444e6642711d8bdc4e))

## [3.0.227](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.226...%40seafile%2Fsdoc-editor%403.0.227) (2026-08-05)

### Bug Fixes

- scope deleted image styles to diff views ([#298](https://github.com/haiwen/seadoc-editor/issues/298)) ([09283fe](https://github.com/haiwen/seadoc-editor/commit/09283fe6f6ecd202895333f91c955dc1b5f6ff27))

## [3.0.226](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.225...%40seafile%2Fsdoc-editor%403.0.226) (2026-08-05)

### Bug Fixes

- disable image display switch in list items ([#297](https://github.com/haiwen/seadoc-editor/issues/297)) ([497d39c](https://github.com/haiwen/seadoc-editor/commit/497d39cfd198246c3b412e41b3c51cf84b2c4627))

## [3.0.225](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.224...%40seafile%2Fsdoc-editor%403.0.225) (2026-08-04)

### Bug Fixes

- preserve links pasted into table cells ([#296](https://github.com/haiwen/seadoc-editor/issues/296)) ([27751f5](https://github.com/haiwen/seadoc-editor/commit/27751f5e26c1dc21659a61335b26c2e6e72a6e6d))

## [3.0.224](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.223...%40seafile%2Fsdoc-editor%403.0.224) (2026-07-31)

## [3.0.223](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.222...%40seafile%2Fsdoc-editor%403.0.223) (2026-07-27)

## [3.0.222](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.221...%40seafile%2Fsdoc-editor%403.0.222) (2026-07-25)

### Bug Fixes

- **search:** handle highlight canvas boundaries ([#287](https://github.com/haiwen/seadoc-editor/issues/287)) ([fa68ede](https://github.com/haiwen/seadoc-editor/commit/fa68edecc1f97df7c48445fe345e67c79e304640))

## [3.0.221](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.220...%40seafile%2Fsdoc-editor%403.0.221) (2026-07-23)

### Bug Fixes

- fix delete before table bug ([#286](https://github.com/haiwen/seadoc-editor/issues/286)) ([b531006](https://github.com/haiwen/seadoc-editor/commit/b531006efccf24b602ddd28828466e7a008a4f38))

## [3.0.220](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.219...%40seafile%2Fsdoc-editor%403.0.220) (2026-07-21)

### Features

- **image:** support URL and wiki page links ([#8994](https://github.com/haiwen/seadoc-editor/issues/8994)) ([#281](https://github.com/haiwen/seadoc-editor/issues/281)) ([eef1c74](https://github.com/haiwen/seadoc-editor/commit/eef1c742d9d57235e913bd88025bbd0547cbadb5))

## [3.0.219](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.218...%40seafile%2Fsdoc-editor%403.0.219) (2026-07-21)

### Performance Improvements

- optimize caret style ([2b18e03](https://github.com/haiwen/seadoc-editor/commit/2b18e03ebe92da5f0f7918fee51b8bbafe2cccab))

## [3.0.218](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.216...%40seafile%2Fsdoc-editor%403.0.218) (2026-07-20)

### Performance Improvements

- optimize tooltip style ([#283](https://github.com/haiwen/seadoc-editor/issues/283)) ([f041915](https://github.com/haiwen/seadoc-editor/commit/f0419150b6fdf81ede23b1abc79c3685ce0ab45b))

## [3.0.216](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.207...%40seafile%2Fsdoc-editor%403.0.216) (2026-07-15)

### Bug Fixes

- fix toggle outline bug when header is hidden ([#277](https://github.com/haiwen/seadoc-editor/issues/277)) ([30f9219](https://github.com/haiwen/seadoc-editor/commit/30f9219bee3a05372d3f35b2136830a1fee614dc))

### Performance Improvements

- optimize caret style ([c0d8ab8](https://github.com/haiwen/seadoc-editor/commit/c0d8ab8f8bf7a6a2073839bc1906fb5aa7b567ca))

## [3.0.207](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.206...%40seafile%2Fsdoc-editor%403.0.207) (2026-06-26)

### Performance Improvements

- optimize code ([#270](https://github.com/haiwen/seadoc-editor/issues/270)) ([aa91faa](https://github.com/haiwen/seadoc-editor/commit/aa91faa7f4fd59375736ba564e1ffe517bd9f262))

## [3.0.206](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.205...%40seafile%2Fsdoc-editor%403.0.206) (2026-06-25)

## [3.0.205](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.204...%40seafile%2Fsdoc-editor%403.0.205) (2026-06-25)

### Performance Improvements

- intergrate localstorage ([1ce0552](https://github.com/haiwen/seadoc-editor/commit/1ce0552c4ca696de8933931ff63d0523b282eea8))
- optimize header plugin interactive ([#265](https://github.com/haiwen/seadoc-editor/issues/265)) ([f2bef66](https://github.com/haiwen/seadoc-editor/commit/f2bef6676d00964baf556ffe4e71e60f3f0f1c77))

## [3.0.204](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.203...%40seafile%2Fsdoc-editor%403.0.204) (2026-06-24)

## [3.0.203](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.202...%40seafile%2Fsdoc-editor%403.0.203) (2026-06-24)

## [3.0.202](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.201...%40seafile%2Fsdoc-editor%403.0.202) (2026-06-24)

## [3.0.201](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.200...%40seafile%2Fsdoc-editor%403.0.201) (2026-06-23)

## [3.0.200](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.199...%40seafile%2Fsdoc-editor%403.0.200) (2026-06-16)

## [3.0.199](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.198...%40seafile%2Fsdoc-editor%403.0.199) (2026-06-13)

## [3.0.198](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.197...%40seafile%2Fsdoc-editor%403.0.198) (2026-06-13)

## [3.0.197](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.196...%40seafile%2Fsdoc-editor%403.0.197) (2026-06-12)

## [3.0.196](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.194...%40seafile%2Fsdoc-editor%403.0.196) (2026-06-11)

## [3.0.194](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.193...%40seafile%2Fsdoc-editor%403.0.194) (2026-06-09)

## [3.0.193](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.192...%40seafile%2Fsdoc-editor%403.0.193) (2026-06-08)

## [3.0.192](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.191...%40seafile%2Fsdoc-editor%403.0.192) (2026-06-08)

### Bug Fixes

- fix wiki sdoc preview bug ([00c3c87](https://github.com/haiwen/seadoc-editor/commit/00c3c87ed03566924be13f5340be17e709be4842))

## [3.0.191](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.190...%40seafile%2Fsdoc-editor%403.0.191) (2026-06-08)

### Performance Improvements

- optimize embed link ([#257](https://github.com/haiwen/seadoc-editor/issues/257)) ([b33ac5c](https://github.com/haiwen/seadoc-editor/commit/b33ac5c2f8428d3bb772e9e803bbda2b0ee6d06c))

## [3.0.190](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.184...%40seafile%2Fsdoc-editor%403.0.190) (2026-06-06)

### Features

- support seatable.io embed link ([#255](https://github.com/haiwen/seadoc-editor/issues/255)) ([3da82e8](https://github.com/haiwen/seadoc-editor/commit/3da82e8d9984d3f932d5a054396e4e1222618e08))

## [3.0.184](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.183...%40seafile%2Fsdoc-editor%403.0.184) (2026-06-03)

## [3.0.183](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.175...%40seafile%2Fsdoc-editor%403.0.183) (2026-06-03)

## [3.0.175](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.174...%40seafile%2Fsdoc-editor%403.0.175) (2026-05-27)

## [3.0.174](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.173...%40seafile%2Fsdoc-editor%403.0.174) (2026-05-26)

## [3.0.173](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.171...%40seafile%2Fsdoc-editor%403.0.173) (2026-05-26)

## [3.0.171](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.170...%40seafile%2Fsdoc-editor%403.0.171) (2026-05-25)

### Bug Fixes

- fix copy pycharm code bug ([#247](https://github.com/haiwen/seadoc-editor/issues/247)) ([3a925a4](https://github.com/haiwen/seadoc-editor/commit/3a925a4ecfe66d4aed3929e3749f9658b0cdca6b))

## [3.0.170](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.168...%40seafile%2Fsdoc-editor%403.0.170) (2026-05-22)

## [3.0.168](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.167...%40seafile%2Fsdoc-editor%403.0.168) (2026-05-21)

### Performance Improvements

- optimize code ([b34cdb5](https://github.com/haiwen/seadoc-editor/commit/b34cdb5728ccece47ad2d22fa588b333a2ba325e))

## [3.0.167](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.166...%40seafile%2Fsdoc-editor%403.0.167) (2026-05-15)

## [3.0.166](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.165...%40seafile%2Fsdoc-editor%403.0.166) (2026-05-11)

### Bug Fixes

- fix image preview close toaster bug ([#240](https://github.com/haiwen/seadoc-editor/issues/240)) ([c499f7b](https://github.com/haiwen/seadoc-editor/commit/c499f7b1ac520907b83145badc10a1abb8d61eff))

## [3.0.165](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.164...%40seafile%2Fsdoc-editor%403.0.165) (2026-05-11)

## [3.0.164](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.163...%40seafile%2Fsdoc-editor%403.0.164) (2026-05-11)

### Reverts

- Revert "feat: add insert file link in quick insert menu (#238)" (#239) ([f524eb1](https://github.com/haiwen/seadoc-editor/commit/f524eb1422b444db4e46bc479f1617d53bf84f71)), closes [#238](https://github.com/haiwen/seadoc-editor/issues/238) [#239](https://github.com/haiwen/seadoc-editor/issues/239)

## [3.0.163](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.162...%40seafile%2Fsdoc-editor%403.0.163) (2026-05-11)

### Features

- add insert file link in quick insert menu ([#238](https://github.com/haiwen/seadoc-editor/issues/238)) ([0c6b38a](https://github.com/haiwen/seadoc-editor/commit/0c6b38aa51ac33f6d013e9c1471f68880d59c7ba))

## [3.0.162](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.161...%40seafile%2Fsdoc-editor%403.0.162) (2026-05-09)

### Bug Fixes

- fix tab in blockquoute bug ([#237](https://github.com/haiwen/seadoc-editor/issues/237)) ([5825d45](https://github.com/haiwen/seadoc-editor/commit/5825d45d53d55cba75eabc5d4f0b8acee46b8bbe))

## [3.0.161](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.160...%40seafile%2Fsdoc-editor%403.0.161) (2026-05-09)

### Bug Fixes

- fix tab in callout bug ([#234](https://github.com/haiwen/seadoc-editor/issues/234)) ([3ea1db8](https://github.com/haiwen/seadoc-editor/commit/3ea1db8f248f8303c902431ef36d66a5405736c8))

## [3.0.160](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.159...%40seafile%2Fsdoc-editor%403.0.160) (2026-05-08)

## [3.0.159](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.158...%40seafile%2Fsdoc-editor%403.0.159) (2026-05-07)

## [3.0.158](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.157...%40seafile%2Fsdoc-editor%403.0.158) (2026-05-07)

## [3.0.157](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.156...%40seafile%2Fsdoc-editor%403.0.157) (2026-05-06)

## [3.0.156](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.155...%40seafile%2Fsdoc-editor%403.0.156) (2026-04-30)

## [3.0.155](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.154...%40seafile%2Fsdoc-editor%403.0.155) (2026-04-29)

### Bug Fixes

- fix table diff bug ([#232](https://github.com/haiwen/seadoc-editor/issues/232)) ([bfa39f6](https://github.com/haiwen/seadoc-editor/commit/bfa39f6affea41ebd9e9d97acff0383eae16538d))

## [3.0.154](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.153...%40seafile%2Fsdoc-editor%403.0.154) (2026-04-29)

## [3.0.153](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.152...%40seafile%2Fsdoc-editor%403.0.153) (2026-04-28)

## [3.0.152](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.151...%40seafile%2Fsdoc-editor%403.0.152) (2026-04-27)

## [3.0.151](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.150...%40seafile%2Fsdoc-editor%403.0.151) (2026-04-24)

## [3.0.150](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.149...%40seafile%2Fsdoc-editor%403.0.150) (2026-04-24)

## [3.0.149](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.148...%40seafile%2Fsdoc-editor%403.0.149) (2026-04-21)

## [3.0.148](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.147...%40seafile%2Fsdoc-editor%403.0.148) (2026-04-21)

## [3.0.147](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.146...%40seafile%2Fsdoc-editor%403.0.147) (2026-04-21)

## [3.0.146](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.145...%40seafile%2Fsdoc-editor%403.0.146) (2026-04-21)

## [3.0.145](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.143...%40seafile%2Fsdoc-editor%403.0.145) (2026-04-20)

## [3.0.143](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.142...%40seafile%2Fsdoc-editor%403.0.143) (2026-04-20)

## [3.0.142](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.138...%40seafile%2Fsdoc-editor%403.0.142) (2026-04-15)

### Bug Fixes

- optimize icon ([#225](https://github.com/haiwen/seadoc-editor/issues/225)) ([1ab2d8e](https://github.com/haiwen/seadoc-editor/commit/1ab2d8ea0e68dcf68ad3de64d2b0d95238fb3cbf))

## [3.0.138](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.137...%40seafile%2Fsdoc-editor%403.0.138) (2026-04-14)

## [3.0.137](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.136...%40seafile%2Fsdoc-editor%403.0.137) (2026-04-13)

## [3.0.136](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.135...%40seafile%2Fsdoc-editor%403.0.136) (2026-04-13)

### Bug Fixes

- resolve code block ([#223](https://github.com/haiwen/seadoc-editor/issues/223)) ([260222f](https://github.com/haiwen/seadoc-editor/commit/260222f05d600e55f987fa68e2dce5a60711eca1))

## [3.0.135](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.134...%40seafile%2Fsdoc-editor%403.0.135) (2026-04-13)

## [3.0.134](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.133...%40seafile%2Fsdoc-editor%403.0.134) (2026-04-13)

### Bug Fixes

- resolve wiki link page ui ([#222](https://github.com/haiwen/seadoc-editor/issues/222)) ([abe2478](https://github.com/haiwen/seadoc-editor/commit/abe2478caa2fa15221383c276618579622b5837a))

## [3.0.133](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.132...%40seafile%2Fsdoc-editor%403.0.133) (2026-04-09)

## [3.0.132](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.131...%40seafile%2Fsdoc-editor%403.0.132) (2026-04-07)

### Bug Fixes

- resolve wiki link page ([#221](https://github.com/haiwen/seadoc-editor/issues/221)) ([e6f372a](https://github.com/haiwen/seadoc-editor/commit/e6f372a01285c771661991264bbd2867c7ad2ce3))

## [3.0.131](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.130...%40seafile%2Fsdoc-editor%403.0.131) (2026-04-07)

### Features

- add resizer ([#220](https://github.com/haiwen/seadoc-editor/issues/220)) ([22b0215](https://github.com/haiwen/seadoc-editor/commit/22b021573df75edab89302337b2b36d07fc7f6a8))

## [3.0.130](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.129...%40seafile%2Fsdoc-editor%403.0.130) (2026-04-03)

## [3.0.129](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.128...%40seafile%2Fsdoc-editor%403.0.129) (2026-04-03)

## [3.0.128](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.127...%40seafile%2Fsdoc-editor%403.0.128) (2026-04-02)

## [3.0.127](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.126...%40seafile%2Fsdoc-editor%403.0.127) (2026-04-02)

## [3.0.126](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.125...%40seafile%2Fsdoc-editor%403.0.126) (2026-04-01)

## [3.0.125](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.124...%40seafile%2Fsdoc-editor%403.0.125) (2026-03-30)

### Features

- add embed link ([#214](https://github.com/haiwen/seadoc-editor/issues/214)) ([3e3a912](https://github.com/haiwen/seadoc-editor/commit/3e3a9124ebfe33bcd09f0bad60c55bdb2dbc08ab))

## [3.0.124](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.123...%40seafile%2Fsdoc-editor%403.0.124) (2026-03-28)

## [3.0.123](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.122...%40seafile%2Fsdoc-editor%403.0.123) (2026-03-27)

## [3.0.122](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.121...%40seafile%2Fsdoc-editor%403.0.122) (2026-03-25)

## [3.0.121](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.120...%40seafile%2Fsdoc-editor%403.0.121) (2026-03-23)

### Features

- add search in wiki ([#210](https://github.com/haiwen/seadoc-editor/issues/210)) ([a570825](https://github.com/haiwen/seadoc-editor/commit/a57082524b1c5d92347d77e1a8c558e7690fc886))

## [3.0.120](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.119...%40seafile%2Fsdoc-editor%403.0.120) (2026-03-20)

## [3.0.119](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.118...%40seafile%2Fsdoc-editor%403.0.119) (2026-03-20)

## [3.0.118](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.117...%40seafile%2Fsdoc-editor%403.0.118) (2026-03-19)

### Performance Improvements

- optimize file view interactive ([#208](https://github.com/haiwen/seadoc-editor/issues/208)) ([bd69513](https://github.com/haiwen/seadoc-editor/commit/bd69513bf0cce129428724a2365769bea1075c8c))

## [3.0.117](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.116...%40seafile%2Fsdoc-editor%403.0.117) (2026-03-18)

### Bug Fixes

- fix paste list html into sdoc bug ([#207](https://github.com/haiwen/seadoc-editor/issues/207)) ([c7a7bb0](https://github.com/haiwen/seadoc-editor/commit/c7a7bb0a693e655240c4a677f708c2efa1b277fd))

## [3.0.116](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.115...%40seafile%2Fsdoc-editor%403.0.116) (2026-03-17)

## [3.0.115](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.114...%40seafile%2Fsdoc-editor%403.0.115) (2026-03-17)

### Features

- translation ([#197](https://github.com/haiwen/seadoc-editor/issues/197)) ([e5eaba1](https://github.com/haiwen/seadoc-editor/commit/e5eaba110b9dc17e91a6d80553e5569a2bc3be12))

## [3.0.114](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.113...%40seafile%2Fsdoc-editor%403.0.114) (2026-03-16)

### Performance Improvements

- add control for file-view ([#206](https://github.com/haiwen/seadoc-editor/issues/206)) ([b86071c](https://github.com/haiwen/seadoc-editor/commit/b86071cb6571bc760cdf0a88c45ceb79afa8b09c))

## [3.0.113](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.112...%40seafile%2Fsdoc-editor%403.0.113) (2026-03-16)

## [3.0.112](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.111...%40seafile%2Fsdoc-editor%403.0.112) (2026-03-13)

## [3.0.111](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.110...%40seafile%2Fsdoc-editor%403.0.111) (2026-03-13)

## [3.0.110](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.109...%40seafile%2Fsdoc-editor%403.0.110) (2026-03-12)

## [3.0.109](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.108...%40seafile%2Fsdoc-editor%403.0.109) (2026-03-11)

### Bug Fixes

- fix copy link into codeblock problem ([#204](https://github.com/haiwen/seadoc-editor/issues/204)) ([6f00893](https://github.com/haiwen/seadoc-editor/commit/6f00893ca55e122b2949dd1c0757e3e15a87e7f1))

## [3.0.108](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.107...%40seafile%2Fsdoc-editor%403.0.108) (2026-03-11)

### Bug Fixes

- resolve readonly ui ([#203](https://github.com/haiwen/seadoc-editor/issues/203)) ([01ab4d2](https://github.com/haiwen/seadoc-editor/commit/01ab4d20fd72bbfa871900c182d9bc60d286cd56))

## [3.0.107](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.106...%40seafile%2Fsdoc-editor%403.0.107) (2026-03-10)

## [3.0.106](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.105...%40seafile%2Fsdoc-editor%403.0.106) (2026-03-10)

## [3.0.105](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.104...%40seafile%2Fsdoc-editor%403.0.105) (2026-03-09)

## [3.0.104](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.103...%40seafile%2Fsdoc-editor%403.0.104) (2026-03-06)

## [3.0.103](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.102...%40seafile%2Fsdoc-editor%403.0.103) (2026-03-06)

## [3.0.102](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.101...%40seafile%2Fsdoc-editor%403.0.102) (2026-03-06)

## [3.0.101](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.100...%40seafile%2Fsdoc-editor%403.0.101) (2026-03-05)

## [3.0.100](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.99...%40seafile%2Fsdoc-editor%403.0.100) (2026-03-05)

## [3.0.99](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.98...%40seafile%2Fsdoc-editor%403.0.99) (2026-03-05)

## [3.0.98](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.97...%40seafile%2Fsdoc-editor%403.0.98) (2026-03-05)

### Bug Fixes

- resolve code block ([9b3da45](https://github.com/haiwen/seadoc-editor/commit/9b3da45c27ede1a49d27efe23bcff872286c77eb))

## [3.0.97](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.96...%40seafile%2Fsdoc-editor%403.0.97) (2026-03-04)

## [3.0.96](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.95...%40seafile%2Fsdoc-editor%403.0.96) (2026-03-04)

### Bug Fixes

- resolve hidden height ([#199](https://github.com/haiwen/seadoc-editor/issues/199)) ([27a0667](https://github.com/haiwen/seadoc-editor/commit/27a0667ab07984018e44313686d0f56fd60032ba))

## [3.0.95](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.94...%40seafile%2Fsdoc-editor%403.0.95) (2026-03-03)

## [3.0.94](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.93...%40seafile%2Fsdoc-editor%403.0.94) (2026-03-03)

### Performance Improvements

- optimize code ([d6167a0](https://github.com/haiwen/seadoc-editor/commit/d6167a0a6633cc470de1613eadb3765b4c884867))

## [3.0.93](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.92...%40seafile%2Fsdoc-editor%403.0.93) (2026-03-03)

### Performance Improvements

- optimize code ([#198](https://github.com/haiwen/seadoc-editor/issues/198)) ([d97bcb4](https://github.com/haiwen/seadoc-editor/commit/d97bcb440d3aeba3fe0b2e57cff36016436bc6f7))

## [3.0.92](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.91...%40seafile%2Fsdoc-editor%403.0.92) (2026-03-03)

## [3.0.91](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.90...%40seafile%2Fsdoc-editor%403.0.91) (2026-03-02)

## [3.0.90](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.89...%40seafile%2Fsdoc-editor%403.0.90) (2026-03-02)

### Performance Improvements

- optimize code ([075eca2](https://github.com/haiwen/seadoc-editor/commit/075eca2bf9cd2f06a98e0008fe27d4a142640308))

## [3.0.89](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.86...%40seafile%2Fsdoc-editor%403.0.89) (2026-03-02)

## [3.0.86](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.85...%40seafile%2Fsdoc-editor%403.0.86) (2026-02-25)

## [3.0.85](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.83...%40seafile%2Fsdoc-editor%403.0.85) (2026-02-24)

### Features

- optimize code block hidden ([#193](https://github.com/haiwen/seadoc-editor/issues/193)) ([8a697c8](https://github.com/haiwen/seadoc-editor/commit/8a697c8fb9d542ae373fd7562d938ff9b1599575))

## [3.0.83](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.82...%40seafile%2Fsdoc-editor%403.0.83) (2026-02-12)

### Bug Fixes

- optimize whiteboard ([#194](https://github.com/haiwen/seadoc-editor/issues/194)) ([20fdd82](https://github.com/haiwen/seadoc-editor/commit/20fdd82275ef54f99f01370f47f4eeec7a5ef8eb))

## [3.0.82](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.81...%40seafile%2Fsdoc-editor%403.0.82) (2026-02-11)

### Features

- support dragging to form multicolumn ([#192](https://github.com/haiwen/seadoc-editor/issues/192)) ([e50c380](https://github.com/haiwen/seadoc-editor/commit/e50c380114167f705fb19bea44e9f719239c7503))

## [3.0.81](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.80...%40seafile%2Fsdoc-editor%403.0.81) (2026-02-05)

### Bug Fixes

- fix link bug ([ac276ac](https://github.com/haiwen/seadoc-editor/commit/ac276ac49a17d8f90243bc59acdc20aeef0c4f17))

## [3.0.80](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.79...%40seafile%2Fsdoc-editor%403.0.80) (2026-02-03)

### Features

- optimize editor state ([#191](https://github.com/haiwen/seadoc-editor/issues/191)) ([7a46276](https://github.com/haiwen/seadoc-editor/commit/7a4627690a68aa6c82950e33b7d1be599272b4af))

## [3.0.79](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.78...%40seafile%2Fsdoc-editor%403.0.79) (2026-02-03)

### Features

- add source url for revision editor ([49b8a62](https://github.com/haiwen/seadoc-editor/commit/49b8a6230cfb65494093728ff1cf796f77b7bbbd))

## [3.0.78](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.77...%40seafile%2Fsdoc-editor%403.0.78) (2026-02-02)

### Features

- add formula ([#190](https://github.com/haiwen/seadoc-editor/issues/190)) ([596ff0b](https://github.com/haiwen/seadoc-editor/commit/596ff0b5666e39be9f80ac5eac8a8b5c385ed3b2))

## [3.0.77](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.211...%40seafile%2Fsdoc-editor%403.0.77) (2026-01-31)

## [3.0.76](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.210...%40seafile%2Fsdoc-editor%403.0.76) (2026-01-31)

## [3.0.75](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.209...%40seafile%2Fsdoc-editor%403.0.75) (2026-01-31)

## [3.0.74](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.73...%40seafile%2Fsdoc-editor%403.0.74) (2026-01-28)

## [3.0.73](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.72...%40seafile%2Fsdoc-editor%403.0.73) (2026-01-27)

### Bug Fixes

- optimize image icon ([#186](https://github.com/haiwen/seadoc-editor/issues/186)) ([95449c5](https://github.com/haiwen/seadoc-editor/commit/95449c58eee72318d9b7e674c1639f5ba920f2d7))

## [3.0.72](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.71...%40seafile%2Fsdoc-editor%403.0.72) (2026-01-26)

### Bug Fixes

- optimize css ([#185](https://github.com/haiwen/seadoc-editor/issues/185)) ([94cc6b6](https://github.com/haiwen/seadoc-editor/commit/94cc6b6eba2fdee16df16af76333041ebf74766d))

### Features

- add link page ([#183](https://github.com/haiwen/seadoc-editor/issues/183)) ([86d46a0](https://github.com/haiwen/seadoc-editor/commit/86d46a08acf6a42964d3ec7277c45f10bd3e40d6))

## [3.0.71](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.70...%40seafile%2Fsdoc-editor%403.0.71) (2026-01-21)

## [3.0.70](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.69...%40seafile%2Fsdoc-editor%403.0.70) (2026-01-20)

## [3.0.69](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.68...%40seafile%2Fsdoc-editor%403.0.69) (2026-01-19)

### Bug Fixes

- optimize multi column width ([#181](https://github.com/haiwen/seadoc-editor/issues/181)) ([95ab5b0](https://github.com/haiwen/seadoc-editor/commit/95ab5b07ba0ebf06e347391b864f109580213e5e))

## [3.0.68](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.67...%40seafile%2Fsdoc-editor%403.0.68) (2026-01-16)

## [3.0.67](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.66...%40seafile%2Fsdoc-editor%403.0.67) (2026-01-16)

## [3.0.66](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.65...%40seafile%2Fsdoc-editor%403.0.66) (2026-01-15)

## [3.0.65](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.64...%40seafile%2Fsdoc-editor%403.0.65) (2026-01-15)

## [3.0.64](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.63...%40seafile%2Fsdoc-editor%403.0.64) (2026-01-15)

## [3.0.63](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.62...%40seafile%2Fsdoc-editor%403.0.63) (2026-01-15)

### Bug Fixes

- keep link style ([#180](https://github.com/haiwen/seadoc-editor/issues/180)) ([8bb133f](https://github.com/haiwen/seadoc-editor/commit/8bb133f32816c6a89d67b608a113c7eaa2725988))

### Features

- add shortcut key for sdoc link ([#177](https://github.com/haiwen/seadoc-editor/issues/177)) ([9975fe8](https://github.com/haiwen/seadoc-editor/commit/9975fe8ab14d59b23e5bac36245fd570b2d02ba7))
- toggle-cursor-between-editor-and-title ([#179](https://github.com/haiwen/seadoc-editor/issues/179)) ([4d8acaf](https://github.com/haiwen/seadoc-editor/commit/4d8acafb0bd531b1d5eb15dd6f9602baf4d045e9))
- transfer url to file link ([#175](https://github.com/haiwen/seadoc-editor/issues/175)) ([66ed379](https://github.com/haiwen/seadoc-editor/commit/66ed37966496ef1d2abee1775491a780d41def6a))

## [3.0.62](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.61...%40seafile%2Fsdoc-editor%403.0.62) (2026-01-15)

## [3.0.61](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.60...%40seafile%2Fsdoc-editor%403.0.61) (2026-01-14)

## [3.0.60](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.59...%40seafile%2Fsdoc-editor%403.0.60) (2026-01-14)

## [3.0.59](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.58...%40seafile%2Fsdoc-editor%403.0.59) (2026-01-14)

## [3.0.58](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.57...%40seafile%2Fsdoc-editor%403.0.58) (2026-01-14)

## [3.0.57](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.56...%40seafile%2Fsdoc-editor%403.0.57) (2026-01-12)

### Bug Fixes

- resolve long title css ([#174](https://github.com/haiwen/seadoc-editor/issues/174)) ([5ba431f](https://github.com/haiwen/seadoc-editor/commit/5ba431fb93c1112d99a404f0653c6e1160232e0a))

## [3.0.56](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.55...%40seafile%2Fsdoc-editor%403.0.56) (2026-01-09)

### Performance Improvements

- optimize code ([495a816](https://github.com/haiwen/seadoc-editor/commit/495a8168b192276c4dba676b34be7ee17c3dadd2))

## [3.0.55](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.54...%40seafile%2Fsdoc-editor%403.0.55) (2026-01-09)

### Bug Fixes

- add wiki link ([#170](https://github.com/haiwen/seadoc-editor/issues/170)) ([2dfe1d5](https://github.com/haiwen/seadoc-editor/commit/2dfe1d583a7b0f4407cfb0c6f361e310885fa006))

### Features

- insert file view ([#173](https://github.com/haiwen/seadoc-editor/issues/173)) ([78acbe5](https://github.com/haiwen/seadoc-editor/commit/78acbe583a7a2d567497d24386611ee0946202ad))

## [3.0.54](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.53...%40seafile%2Fsdoc-editor%403.0.54) (2026-01-07)

## [3.0.53](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.52...%40seafile%2Fsdoc-editor%403.0.53) (2026-01-07)

### Bug Fixes

- add shortcut key ([#169](https://github.com/haiwen/seadoc-editor/issues/169)) ([98cdf50](https://github.com/haiwen/seadoc-editor/commit/98cdf50102949db585562b67220db2530c9a7661))
- insert list text to check list ([#172](https://github.com/haiwen/seadoc-editor/issues/172)) ([97ed816](https://github.com/haiwen/seadoc-editor/commit/97ed81651676c6a3cb74debe0dc5d6004d5c4aaf))
- update list css ([#171](https://github.com/haiwen/seadoc-editor/issues/171)) ([ce26c33](https://github.com/haiwen/seadoc-editor/commit/ce26c335c367684c4cf45364e5f99299a634c27d))

## [3.0.52](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.51...%40seafile%2Fsdoc-editor%403.0.52) (2026-01-07)

## [3.0.51](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.208...%40seafile%2Fsdoc-editor%403.0.51) (2026-01-06)

## [3.0.50](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.49...%40seafile%2Fsdoc-editor%403.0.50) (2026-01-05)

## [3.0.49](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.48...%40seafile%2Fsdoc-editor%403.0.49) (2026-01-04)

### Bug Fixes

- resolve ai module ([#168](https://github.com/haiwen/seadoc-editor/issues/168)) ([afd7d9d](https://github.com/haiwen/seadoc-editor/commit/afd7d9de8f9ee11e61770f1603aa4eacf3410be5))

## [3.0.48](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.47...%40seafile%2Fsdoc-editor%403.0.48) (2025-12-30)

### Bug Fixes

- change diff view to revision update editor bug ([#167](https://github.com/haiwen/seadoc-editor/issues/167)) ([ee10131](https://github.com/haiwen/seadoc-editor/commit/ee1013125eefd57be04e9a34d16181d6fbe0a35e))
- optimize video cursor ([#165](https://github.com/haiwen/seadoc-editor/issues/165)) ([22cb724](https://github.com/haiwen/seadoc-editor/commit/22cb7249ce17fdb72610bd8c522dc55f8dfc2926))
- resolve list position ([#166](https://github.com/haiwen/seadoc-editor/issues/166)) ([5149d05](https://github.com/haiwen/seadoc-editor/commit/5149d05bdae10bb3df8dbba8c0adfb288487f4f3))
- update version ([f2de7d4](https://github.com/haiwen/seadoc-editor/commit/f2de7d4eec551936cfe401add589f3fbe6e4d150))

## [3.0.47](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.46...%40seafile%2Fsdoc-editor%403.0.47) (2025-12-26)

### Bug Fixes

- optimize color ([f160d65](https://github.com/haiwen/seadoc-editor/commit/f160d656a87f84fb44d8891ba192816698aa7bb1))

## [3.0.46](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.45...%40seafile%2Fsdoc-editor%403.0.46) (2025-12-26)

## [3.0.45](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.44...%40seafile%2Fsdoc-editor%403.0.45) (2025-12-26)

### Bug Fixes

- directly show ai module when click side bar aio ([#161](https://github.com/haiwen/seadoc-editor/issues/161)) ([112810b](https://github.com/haiwen/seadoc-editor/commit/112810b9a01be57af5342bd3a5fdab53dbf82bc0))

## [3.0.44](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.43...%40seafile%2Fsdoc-editor%403.0.44) (2025-12-25)

## [3.0.43](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.42...%40seafile%2Fsdoc-editor%403.0.43) (2025-12-25)

## [3.0.42](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.41...%40seafile%2Fsdoc-editor%403.0.42) (2025-12-25)

### Bug Fixes

- optimize style ([#163](https://github.com/haiwen/seadoc-editor/issues/163)) ([d703082](https://github.com/haiwen/seadoc-editor/commit/d703082e9d67e5ecc37b0692e50156f1ad02df4f))
- update color ([#164](https://github.com/haiwen/seadoc-editor/issues/164)) ([7f4c868](https://github.com/haiwen/seadoc-editor/commit/7f4c868c55ceb9db6425e5251683b9c0deb8b1d1))

## [3.0.41](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.40...%40seafile%2Fsdoc-editor%403.0.41) (2025-12-24)

### Bug Fixes

- update translation ([ee726af](https://github.com/haiwen/seadoc-editor/commit/ee726afba0daff9fc8ff08dfef25d4a61e282f94))

### Performance Improvements

- optimize file-link interactive ([#162](https://github.com/haiwen/seadoc-editor/issues/162)) ([6d20eef](https://github.com/haiwen/seadoc-editor/commit/6d20eef81e53ca96d5841b9eb567ee764a23bbc1))

## [3.0.40](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.39...%40seafile%2Fsdoc-editor%403.0.40) (2025-12-23)

### Features

- add rename func for file view ([#160](https://github.com/haiwen/seadoc-editor/issues/160)) ([b37eacc](https://github.com/haiwen/seadoc-editor/commit/b37eacc638cb9c471a8fea1110eef48d8c00db79))

## [3.0.39](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.38...%40seafile%2Fsdoc-editor%403.0.39) (2025-12-23)

### Features

- add resize for video ([#159](https://github.com/haiwen/seadoc-editor/issues/159)) ([eedfccf](https://github.com/haiwen/seadoc-editor/commit/eedfccf2de398daa054d4e6832ce1e5f3ff6dc5c))

## [3.0.38](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.37...%40seafile%2Fsdoc-editor%403.0.38) (2025-12-22)

### Features

- add resize feature for file-view ([#158](https://github.com/haiwen/seadoc-editor/issues/158)) ([010a0f4](https://github.com/haiwen/seadoc-editor/commit/010a0f41531dfee59ef1f81a348ec7477ca7a7aa))

## [3.0.37](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.36...%40seafile%2Fsdoc-editor%403.0.37) (2025-12-20)

### Features

- optimize image ciewer ([#155](https://github.com/haiwen/seadoc-editor/issues/155)) ([3ccb6d8](https://github.com/haiwen/seadoc-editor/commit/3ccb6d8eb1e80a75cdf83ab79901586094f9c9fa))

## [3.0.36](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.35...%40seafile%2Fsdoc-editor%403.0.36) (2025-12-20)

## [3.0.35](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.34...%40seafile%2Fsdoc-editor%403.0.35) (2025-12-20)

## [3.0.34](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.33...%40seafile%2Fsdoc-editor%403.0.34) (2025-12-20)

## [3.0.33](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.32...%40seafile%2Fsdoc-editor%403.0.33) (2025-12-20)

## [3.0.32](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.31...%40seafile%2Fsdoc-editor%403.0.32) (2025-12-20)

## [3.0.31](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.30...%40seafile%2Fsdoc-editor%403.0.31) (2025-12-20)

## [3.0.30](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.29...%40seafile%2Fsdoc-editor%403.0.30) (2025-12-19)

## [3.0.29](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.28...%40seafile%2Fsdoc-editor%403.0.29) (2025-12-19)

## [3.0.28](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.27...%40seafile%2Fsdoc-editor%403.0.28) (2025-12-19)

## [3.0.27](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.26...%40seafile%2Fsdoc-editor%403.0.27) (2025-12-18)

## [3.0.26](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.25...%40seafile%2Fsdoc-editor%403.0.26) (2025-12-18)

## [3.0.25](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.24...%40seafile%2Fsdoc-editor%403.0.25) (2025-12-15)

### Features

- support list type in ai ([#154](https://github.com/haiwen/seadoc-editor/issues/154)) ([f8ae937](https://github.com/haiwen/seadoc-editor/commit/f8ae93723170205a63aa0a4346c10eb769b95998))

## [3.0.24](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.23...%40seafile%2Fsdoc-editor%403.0.24) (2025-12-12)

### Bug Fixes

- adjust menu order ([#152](https://github.com/haiwen/seadoc-editor/issues/152)) ([1e81261](https://github.com/haiwen/seadoc-editor/commit/1e8126163683ffe7dbfe64e153451e828939c43b))

### Features

- transfer exdraw smart link into whiteboard element ([#153](https://github.com/haiwen/seadoc-editor/issues/153)) ([09e12ab](https://github.com/haiwen/seadoc-editor/commit/09e12abc74d2b503316afe31a5fd2724705b86bb))

## [3.0.23](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.22...%40seafile%2Fsdoc-editor%403.0.23) (2025-12-10)

## [3.0.22](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.21...%40seafile%2Fsdoc-editor%403.0.22) (2025-12-10)

## [3.0.21](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.20...%40seafile%2Fsdoc-editor%403.0.21) (2025-12-09)

### Bug Fixes

- optimize code ([#151](https://github.com/haiwen/seadoc-editor/issues/151)) ([449ff0a](https://github.com/haiwen/seadoc-editor/commit/449ff0aae276e1fe521d033384c3e841dfc2ebfc))

## [3.0.20](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.19...%40seafile%2Fsdoc-editor%403.0.20) (2025-12-09)

### Bug Fixes

- collapse all initial selections to start point ([#149](https://github.com/haiwen/seadoc-editor/issues/149)) ([fa968bf](https://github.com/haiwen/seadoc-editor/commit/fa968bfc17caa4034a28316713220d36cd6057bf))

## [3.0.19](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.18...%40seafile%2Fsdoc-editor%403.0.19) (2025-12-06)

## [3.0.18](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.17...%40seafile%2Fsdoc-editor%403.0.18) (2025-12-05)

## [3.0.17](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.16...%40seafile%2Fsdoc-editor%403.0.17) (2025-12-05)

## [3.0.16](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.15...%40seafile%2Fsdoc-editor%403.0.16) (2025-12-05)

## [3.0.15](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.14...%40seafile%2Fsdoc-editor%403.0.15) (2025-12-05)

### Bug Fixes

- show table size popver ([#148](https://github.com/haiwen/seadoc-editor/issues/148)) ([3bd7e32](https://github.com/haiwen/seadoc-editor/commit/3bd7e32ad51685e1dd77af202917e5b964eee21d))

## [3.0.14](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.13...%40seafile%2Fsdoc-editor%403.0.14) (2025-12-05)

## [3.0.13](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.12...%40seafile%2Fsdoc-editor%403.0.13) (2025-12-05)

## [3.0.12](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.11...%40seafile%2Fsdoc-editor%403.0.12) (2025-12-05)

## [3.0.11](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.10...%40seafile%2Fsdoc-editor%403.0.11) (2025-12-04)

## [3.0.10](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.9...%40seafile%2Fsdoc-editor%403.0.10) (2025-12-03)

### Performance Improvements

- update iconfont ([96ae051](https://github.com/haiwen/seadoc-editor/commit/96ae0512b7cdb634441dcc0439eb510bc207f888))

## [3.0.9](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.8...%40seafile%2Fsdoc-editor%403.0.9) (2025-12-02)

## [3.0.8](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.7...%40seafile%2Fsdoc-editor%403.0.8) (2025-11-26)

### Bug Fixes

- optimize sdoc link ([58782e3](https://github.com/haiwen/seadoc-editor/commit/58782e37b3b973c68de284af60deed549fc2b633))

### Features

- update image viewer ([#146](https://github.com/haiwen/seadoc-editor/issues/146)) ([f204036](https://github.com/haiwen/seadoc-editor/commit/f204036939921130ef9c07ea78174bb96517a9c7))

## [3.0.7](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.6...%40seafile%2Fsdoc-editor%403.0.7) (2025-11-20)

## [3.0.6](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.206...%40seafile%2Fsdoc-editor%403.0.6) (2025-11-19)

## [3.0.5](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.4...%40seafile%2Fsdoc-editor%403.0.5) (2025-11-18)

### Bug Fixes

- fix revision comment bug ([a2905c4](https://github.com/haiwen/seadoc-editor/commit/a2905c4806e330b8c1cb6f6dc5e6eb927ab0c9d9))
- optimize css ([d2b6a0e](https://github.com/haiwen/seadoc-editor/commit/d2b6a0e742818dcba728b4f1d6f16e709cb159fe))

## [3.0.4](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.205...%40seafile%2Fsdoc-editor%403.0.4) (2025-11-17)

## [3.0.3](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.2...%40seafile%2Fsdoc-editor%403.0.3) (2025-11-17)

### Features

- optimize code-block dragging ([cda6890](https://github.com/haiwen/seadoc-editor/commit/cda6890c7635e24149befd5753935362b30573bd))

## [3.0.2](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.1...%40seafile%2Fsdoc-editor%403.0.2) (2025-11-14)

## [3.0.1](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.204...%40seafile%2Fsdoc-editor%403.0.1) (2025-11-13)

### Bug Fixes

- fix copy blockquote content into blockquote bug ([d1b7eb2](https://github.com/haiwen/seadoc-editor/commit/d1b7eb2f9d7440229d0294b7e083819b2dcda898))

### Features

- add file-view plugin ([0a3f2f2](https://github.com/haiwen/seadoc-editor/commit/0a3f2f2d9879861664d4b7334684f965c91c4eba))
- add select module ([82a1a7c](https://github.com/haiwen/seadoc-editor/commit/82a1a7c4b0e8ff323a00321c6d16a7f87f161cd8))
- optimize drap rule ([cb38619](https://github.com/haiwen/seadoc-editor/commit/cb38619f84fcadcd5af77a0075687f368a3cffc0))
- support dragging codeblock into list ([43d4f35](https://github.com/haiwen/seadoc-editor/commit/43d4f35791932d2ba42286ef6666f2597f9fc502))

# [3.0.0](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.201...%40seafile%2Fsdoc-editor%403.0.0) (2025-11-03)

## [2.0.201](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.200...%40seafile%2Fsdoc-editor%402.0.201) (2025-11-03)

### Features

- add video link in wki ([58ec301](https://github.com/haiwen/seadoc-editor/commit/58ec301b68083d510ed735500f65f0126a90e074))
- insert video below blocks ([b729201](https://github.com/haiwen/seadoc-editor/commit/b729201fd9da6e99f94992f71f6571d1694023be))

## [3.0.266](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.265...%40seafile%2Fsdoc-editor%403.0.266) (2026-11-16)

### Bug Fixes

- disable mobile image fullscreen button hover and tooltips ([#352](https://github.com/haiwen/seadoc-editor/issues/352)) ([16f8b96](https://github.com/haiwen/seadoc-editor/commit/16f8b9623535b62843acc23f7cb33d480e69b8fa))

## [3.0.265](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.264...%40seafile%2Fsdoc-editor%403.0.265) (2026-11-13)

### Bug Fixes

- prevent editing video loading placeholder ([#349](https://github.com/haiwen/seadoc-editor/issues/349)) ([b9f82ae](https://github.com/haiwen/seadoc-editor/commit/b9f82aea46b8e27db12820b845db25f085c0dab9))
- unify sdoc table borders and default header styles ([#350](https://github.com/haiwen/seadoc-editor/issues/350)) ([84c8a01](https://github.com/haiwen/seadoc-editor/commit/84c8a017b525185fcee04adae8ba967abfe5ca03))

### Features

- expose image preview lifecycle and close events ([#351](https://github.com/haiwen/seadoc-editor/issues/351)) ([8902976](https://github.com/haiwen/seadoc-editor/commit/8902976aa837b5622e6bc1b49ba5e588c809807d))

## [3.0.264](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.263...%40seafile%2Fsdoc-editor%403.0.264) (2026-11-09)

### Bug Fixes

- preserve WeChat image paragraphs and text styles on paste ([#348](https://github.com/haiwen/seadoc-editor/issues/348)) ([459ead5](https://github.com/haiwen/seadoc-editor/commit/459ead5cd4f6c0191cbd2423a1ff62a856fa1ac1))

## [3.0.263](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.262...%40seafile%2Fsdoc-editor%403.0.263) (2026-11-06)

### Bug Fixes

- respect read-only mode in image blocks ([#347](https://github.com/haiwen/seadoc-editor/issues/347)) ([c6b6860](https://github.com/haiwen/seadoc-editor/commit/c6b68607bab70bb259d45e58eaf7820b7a4b936b))

## [3.0.262](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.261...%40seafile%2Fsdoc-editor%403.0.262) (2026-11-04)

### Bug Fixes

- address CodeQL security alerts ([#345](https://github.com/haiwen/seadoc-editor/issues/345)) ([9807019](https://github.com/haiwen/seadoc-editor/commit/9807019d616e9233401e7c0182514ac8ae898b99))

## [3.0.261](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.260...%40seafile%2Fsdoc-editor%403.0.261) (2026-11-02)

### Bug Fixes

- preserve shift-arrow text selection ([#340](https://github.com/haiwen/seadoc-editor/issues/340)) ([d27548a](https://github.com/haiwen/seadoc-editor/commit/d27548accabcc1f60520aa8200435a84d22b24c6))

## Unreleased

### Bug Fixes

- preserve native Shift+Left/Right text selection from a collapsed caret in SeaDoc and Wiki editors, including selection across paragraphs

## [3.0.260](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.259...%40seafile%2Fsdoc-editor%403.0.260) (2026-11-02)

### Bug Fixes

- regroup comment bubbles by current paragraph ([#337](https://github.com/haiwen/seadoc-editor/issues/337)) ([0acb80f](https://github.com/haiwen/seadoc-editor/commit/0acb80f080cb36065f48b04642c0a3505217d22e))

## [3.0.259](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.258...%40seafile%2Fsdoc-editor%403.0.259) (2026-10-29)

### Bug Fixes

- preserve comments on first paste of fully cut text ([#332](https://github.com/haiwen/seadoc-editor/issues/332)) ([c886348](https://github.com/haiwen/seadoc-editor/commit/c88634801e9826945d174c88933f06f45547c0cc))

## [3.0.258](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.257...%40seafile%2Fsdoc-editor%403.0.258) (2026-10-28)

### Bug Fixes

- prevent inserted text from inheriting comment marks ([#329](https://github.com/haiwen/seadoc-editor/issues/329)) ([1c3697b](https://github.com/haiwen/seadoc-editor/commit/1c3697bd3763e6067943c32b88d8796dbbd0dd9a))

## [3.0.257](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.256...%40seafile%2Fsdoc-editor%403.0.257) (2026-10-24)

### Bug Fixes

- correct MathJax script URL ([#331](https://github.com/haiwen/seadoc-editor/issues/331)) ([18b61a3](https://github.com/haiwen/seadoc-editor/commit/18b61a34d3619db44c0667a4f370af4d4a2864e2))
- escape regex metacharacters in search input ([#330](https://github.com/haiwen/seadoc-editor/issues/330)) ([01af924](https://github.com/haiwen/seadoc-editor/commit/01af9241e4ed97f0170b7bc28b1b02ff4672ae84))

## [3.0.256](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.255...%40seafile%2Fsdoc-editor%403.0.256) (2026-10-21)

### Bug Fixes

- hide section links in plugin editors ([#327](https://github.com/haiwen/seadoc-editor/issues/327)) ([2ed6848](https://github.com/haiwen/seadoc-editor/commit/2ed6848de76b448b0a022f80f33a5c900aa6febd))

## [3.0.255](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.254...%40seafile%2Fsdoc-editor%403.0.255) (2026-10-20)

### Bug Fixes

- enable direct color value input in text color picker ([#322](https://github.com/haiwen/seadoc-editor/issues/322)) ([57e0dfa](https://github.com/haiwen/seadoc-editor/commit/57e0dfa2121a9a05f536c1865f6c67ea9c58765e))

## [3.0.254](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.253...%40seafile%2Fsdoc-editor%403.0.254) (2026-10-19)

### Bug Fixes

- add URL validation in use-copy-image.js (CWE-918) ([#319](https://github.com/haiwen/seadoc-editor/issues/319)) ([f1728f3](https://github.com/haiwen/seadoc-editor/commit/f1728f3789da72886c17f0014c61de9d4fa9a7f3))
- sync comment popover data without overwriting drafts ([#324](https://github.com/haiwen/seadoc-editor/issues/324)) ([ed14a79](https://github.com/haiwen/seadoc-editor/commit/ed14a79f90fcb9d5968ca94868f8f40f3c6ee496))

### Features

- persist last selected text and highlight colors ([#323](https://github.com/haiwen/seadoc-editor/issues/323)) ([db37ce3](https://github.com/haiwen/seadoc-editor/commit/db37ce3acc9d573492a70c1535b3a39a3e868acd))

## [3.0.253](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.252...%40seafile%2Fsdoc-editor%403.0.253) (2026-10-13)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.252](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.246...%40seafile%2Fsdoc-editor%403.0.252) (2026-10-10)

### Bug Fixes

- **editor:** restrict link URLs to HTTP(S) ([#320](https://github.com/haiwen/seadoc-editor/issues/320)) ([3834be6](https://github.com/haiwen/seadoc-editor/commit/3834be611982906ed5f8134703a08b4821cdd5ad))

## [3.0.251](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.250...%40seafile%2Fsdoc-editor%403.0.251) (2026-10-08)

### Bug Fixes

- improve side toolbar drag drop handling ([e650b61](https://github.com/haiwen/seadoc-editor/commit/e650b614ffd3747c249076849c595d98be938ef7))

## [3.0.250](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.249...%40seafile%2Fsdoc-editor%403.0.250) (2026-09-30)

### Bug Fixes

- avoid side drop on cancelled drag ([076859d](https://github.com/haiwen/seadoc-editor/commit/076859de0211cf0278cdeabc78e8263012cef916))

## [3.0.249](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.248...%40seafile%2Fsdoc-editor%403.0.249) (2026-09-30)

### Bug Fixes

- scope side toolbar drag events to editor container ([19f8dd3](https://github.com/haiwen/seadoc-editor/commit/19f8dd3d4425f45bcfea64590d548f6421066790))

## [3.0.248](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.246...%40seafile%2Fsdoc-editor%403.0.248) (2026-09-29)

### Bug Fixes

- stabilize side toolbar drag and drop ([f9f1417](https://github.com/haiwen/seadoc-editor/commit/f9f141711acf7d061069d4d338e1501833ca5206))

## [3.0.247](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.246...%40seafile%2Fsdoc-editor%403.0.247) (2026-09-29)

### Bug Fixes

- stabilize side toolbar drag and drop ([f9f1417](https://github.com/haiwen/seadoc-editor/commit/f9f141711acf7d061069d4d338e1501833ca5206))

## [3.0.246](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.242...%40seafile%2Fsdoc-editor%403.0.246) (2026-09-28)

### Bug Fixes

- **wiki-editor:** improve block insertions ([#316](https://github.com/haiwen/seadoc-editor/issues/316)) ([3309f9c](https://github.com/haiwen/seadoc-editor/commit/3309f9cac5ceec75228d241e1b4ef83fcb2c9e22))

### Features

- configure Seadoc video upload limit ([#314](https://github.com/haiwen/seadoc-editor/issues/314)) ([07858e5](https://github.com/haiwen/seadoc-editor/commit/07858e5067ada7977d61dbc9333c491f03b5a464))

## [3.0.245](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.244...%40seafile%2Fsdoc-editor%403.0.245) (2026-09-22)

### Bug Fixes

- **video:** use fixed 100 MB upload limit ([2e7443c](https://github.com/haiwen/seadoc-editor/commit/2e7443c053c0696ab504155e994ab15db52ec566))

## [3.0.244](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.243...%40seafile%2Fsdoc-editor%403.0.244) (2026-09-22)

### Bug Fixes

- **video:** show configured upload size limit ([85a8cd7](https://github.com/haiwen/seadoc-editor/commit/85a8cd712f709cf9d13b212842ae2e732f1e3ecb))

## [3.0.243](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.242...%40seafile%2Fsdoc-editor%403.0.243) (2026-09-22)

### Features

- configure Seadoc video upload limit ([a6cafc3](https://github.com/haiwen/seadoc-editor/commit/a6cafc3795822036e1e463e8e242e5dbb5c8a94f))

## [3.0.242](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.241...%40seafile%2Fsdoc-editor%403.0.242) (2026-09-17)

### Bug Fixes

- dismiss context toolbar tooltips before hiding ([#313](https://github.com/haiwen/seadoc-editor/issues/313)) ([5518075](https://github.com/haiwen/seadoc-editor/commit/55180751faa77735ee13f23979c619aa17664fc4))

## [3.0.241](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.239...%40seafile%2Fsdoc-editor%403.0.241) (2026-09-13)

### Bug Fixes

- print hide editor elements ([#312](https://github.com/haiwen/seadoc-editor/issues/312)) ([b2d75f2](https://github.com/haiwen/seadoc-editor/commit/b2d75f297445c86a31b9e9bc91d413e5e346f815))

## [3.0.240](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.239...%40seafile%2Fsdoc-editor%403.0.240) (2026-09-13)

### Bug Fixes

- print hide editor elements ([#312](https://github.com/haiwen/seadoc-editor/issues/312)) ([b2d75f2](https://github.com/haiwen/seadoc-editor/commit/b2d75f297445c86a31b9e9bc91d413e5e346f815))

## [3.0.239](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.238...%40seafile%2Fsdoc-editor%403.0.239) (2026-09-08)

### Bug Fixes

- show active state for code block auto wrap ([#310](https://github.com/haiwen/seadoc-editor/issues/310)) ([84e8da2](https://github.com/haiwen/seadoc-editor/commit/84e8da2ae5a30cb3167024a4e7402ef4537a80b7))
- support special superlink's display ([#309](https://github.com/haiwen/seadoc-editor/issues/309)) ([6793837](https://github.com/haiwen/seadoc-editor/commit/679383783badc8df3a50d7153fa1226f894d4e4b))

## [3.0.238](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.237...%40seafile%2Fsdoc-editor%403.0.238) (2026-09-03)

### Bug Fixes

- hide placeholders when printing ([#307](https://github.com/haiwen/seadoc-editor/issues/307)) ([77e2d9d](https://github.com/haiwen/seadoc-editor/commit/77e2d9d02f884f69934392de9bd8db6d0015fc51))

## [3.0.237](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.236...%40seafile%2Fsdoc-editor%403.0.237) (2026-09-01)

### Bug Fixes

- make wiki outline height content driven ([#306](https://github.com/haiwen/seadoc-editor/issues/306)) ([714c87e](https://github.com/haiwen/seadoc-editor/commit/714c87e3cc02a733aeeab0a58642ae65af577c0a))

## [3.0.236](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.235...%40seafile%2Fsdoc-editor%403.0.236) (2026-09-01)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.235](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.234...%40seafile%2Fsdoc-editor%403.0.235) (2026-08-25)

### Bug Fixes

- normalize WeChat code snippets on paste ([#303](https://github.com/haiwen/seadoc-editor/issues/303)) ([8ae0fe6](https://github.com/haiwen/seadoc-editor/commit/8ae0fe6015b719cd692c136354a6e373a5afaa84))

## [3.0.234](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.233...%40seafile%2Fsdoc-editor%403.0.234) (2026-08-21)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.233](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.232...%40seafile%2Fsdoc-editor%403.0.233) (2026-08-21)

### Bug Fixes

- **link:** handle encoded file URLs ([#304](https://github.com/haiwen/seadoc-editor/issues/304)) ([cde722e](https://github.com/haiwen/seadoc-editor/commit/cde722e1304aa20b50a961de4570e6bdb61f0463))

## [3.0.232](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.231...%40seafile%2Fsdoc-editor%403.0.232) (2026-08-19)

### Bug Fixes

- remove file insertion menu logic ([#301](https://github.com/haiwen/seadoc-editor/issues/301)) ([59d0641](https://github.com/haiwen/seadoc-editor/commit/59d06413b2561ec8edd20e17d49ba9da8b5ae941))

## [3.0.231](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.230...%40seafile%2Fsdoc-editor%403.0.231) (2026-08-17)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.230](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.228...%40seafile%2Fsdoc-editor%403.0.230) (2026-08-11)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.229](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.228...%40seafile%2Fsdoc-editor%403.0.229) (2026-08-11)

### Bug Fixes

- fix print header&list bug ([64aa932](https://github.com/haiwen/seadoc-editor/commit/64aa932b652e47b09fcc6b35758d0c9c5a3bfd3e))

## [3.0.228](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.227...%40seafile%2Fsdoc-editor%403.0.228) (2026-08-05)

### Bug Fixes

- fix diff view bug ([0421cc7](https://github.com/haiwen/seadoc-editor/commit/0421cc7b26174ca9d493fa444e6642711d8bdc4e))

## [3.0.227](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.226...%40seafile%2Fsdoc-editor%403.0.227) (2026-08-05)

### Bug Fixes

- scope deleted image styles to diff views ([#298](https://github.com/haiwen/seadoc-editor/issues/298)) ([09283fe](https://github.com/haiwen/seadoc-editor/commit/09283fe6f6ecd202895333f91c955dc1b5f6ff27))

## [3.0.226](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.225...%40seafile%2Fsdoc-editor%403.0.226) (2026-08-05)

### Bug Fixes

- disable image display switch in list items ([#297](https://github.com/haiwen/seadoc-editor/issues/297)) ([497d39c](https://github.com/haiwen/seadoc-editor/commit/497d39cfd198246c3b412e41b3c51cf84b2c4627))

## [3.0.225](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%403.0.224...%40seafile%2Fsdoc-editor%403.0.225) (2026-08-04)

### Bug Fixes

- preserve links pasted into table cells ([#296](https://github.com/haiwen/seadoc-editor/issues/296)) ([27751f5](https://github.com/haiwen/seadoc-editor/commit/27751f5e26c1dc21659a61335b26c2e6e72a6e6d))

## [3.0.224](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.223...@seafile/sdoc-editor@3.0.224) (2026-07-31)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.223](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.222...@seafile/sdoc-editor@3.0.223) (2026-07-27)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.222](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.221...@seafile/sdoc-editor@3.0.222) (2026-07-25)

### Bug Fixes

- **search:** handle highlight canvas boundaries ([#287](https://github.com/haiwen/seadoc-editor/issues/287)) ([fa68ede](https://github.com/haiwen/seadoc-editor/commit/fa68edecc1f97df7c48445fe345e67c79e304640))

## [3.0.221](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.220...@seafile/sdoc-editor@3.0.221) (2026-07-23)

### Bug Fixes

- fix delete before table bug ([#286](https://github.com/haiwen/seadoc-editor/issues/286)) ([b531006](https://github.com/haiwen/seadoc-editor/commit/b531006efccf24b602ddd28828466e7a008a4f38))

## [3.0.220](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.219...@seafile/sdoc-editor@3.0.220) (2026-07-21)

### Features

- **image:** support URL and wiki page links ([#8994](https://github.com/haiwen/seadoc-editor/issues/8994)) ([#281](https://github.com/haiwen/seadoc-editor/issues/281)) ([eef1c74](https://github.com/haiwen/seadoc-editor/commit/eef1c742d9d57235e913bd88025bbd0547cbadb5))

## [3.0.219](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.218...@seafile/sdoc-editor@3.0.219) (2026-07-21)

### Performance Improvements

- optimize caret style ([2b18e03](https://github.com/haiwen/seadoc-editor/commit/2b18e03ebe92da5f0f7918fee51b8bbafe2cccab))

## [3.0.218](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.216...@seafile/sdoc-editor@3.0.218) (2026-07-20)

### Performance Improvements

- optimize tooltip style ([#283](https://github.com/haiwen/seadoc-editor/issues/283)) ([f041915](https://github.com/haiwen/seadoc-editor/commit/f0419150b6fdf81ede23b1abc79c3685ce0ab45b))

## [3.0.217](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.216...@seafile/sdoc-editor@3.0.217) (2026-07-18)

### Performance Improvements

- optimize wiki link interactive ([38420e1](https://github.com/haiwen/seadoc-editor/commit/38420e13a44fa34f855c4e783bcf128b86144592))

## [3.0.216](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.207...@seafile/sdoc-editor@3.0.216) (2026-07-15)

### Bug Fixes

- fix toggle outline bug when header is hidden ([#277](https://github.com/haiwen/seadoc-editor/issues/277)) ([30f9219](https://github.com/haiwen/seadoc-editor/commit/30f9219bee3a05372d3f35b2136830a1fee614dc))

### Performance Improvements

- optimize caret style ([c0d8ab8](https://github.com/haiwen/seadoc-editor/commit/c0d8ab8f8bf7a6a2073839bc1906fb5aa7b567ca))

## [3.0.215](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.214...@seafile/sdoc-editor@3.0.215) (2026-07-15)

### Performance Improvements

- optimize cusor ([00ace82](https://github.com/haiwen/seadoc-editor/commit/00ace82dde8313efd2206b63af75eea8c690af9c))

## [3.0.214](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.207...@seafile/sdoc-editor@3.0.214) (2026-07-14)

### Bug Fixes

- fix list style bug in mobile ([36e82c8](https://github.com/haiwen/seadoc-editor/commit/36e82c88ed2c580ea947d877370a17ccd9d2097e))
- fix toggle outline bug when header is hidden ([#277](https://github.com/haiwen/seadoc-editor/issues/277)) ([30f9219](https://github.com/haiwen/seadoc-editor/commit/30f9219bee3a05372d3f35b2136830a1fee614dc))

## [3.0.213](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.207...@seafile/sdoc-editor@3.0.213) (2026-07-14)

### Bug Fixes

- fix toggle outline bug when header is hidden ([71567e6](https://github.com/haiwen/seadoc-editor/commit/71567e68c0add3840499b106ad294dc61c2ca0f8))

## [3.0.212](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.211...@seafile/sdoc-editor@3.0.212) (2026-07-10)

### Performance Improvements

- optimize style ([92d1d9f](https://github.com/haiwen/seadoc-editor/commit/92d1d9ff8062181efa64cab6edbc50d42c69fef5))

## [3.0.211](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.207...@seafile/sdoc-editor@3.0.211) (2026-07-10)

### Performance Improvements

- optimize code ([8ee0366](https://github.com/haiwen/seadoc-editor/commit/8ee0366c5049376c6da5c7b0b259144aeb1d2883))

## [3.0.210](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.207...@seafile/sdoc-editor@3.0.210) (2026-07-03)

### Performance Improvements

- update wiki-link title ([986bb91](https://github.com/haiwen/seadoc-editor/commit/986bb91405978115add2e06168b3ee79433b4900))

## [3.0.209](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.208...@seafile/sdoc-editor@3.0.209) (2026-06-27)

### Performance Improvements

- optimize interactive ([273ec75](https://github.com/haiwen/seadoc-editor/commit/273ec750460c7ea38eb146726d0232c8b413a3a3))

## [3.0.208](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.207...@seafile/sdoc-editor@3.0.208) (2026-06-26)

### Performance Improvements

- optimize code ([7120c33](https://github.com/haiwen/seadoc-editor/commit/7120c334964427b8b9ce34761f823d723a58c34e))

## [3.0.207](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.206...@seafile/sdoc-editor@3.0.207) (2026-06-26)

### Performance Improvements

- optimize code ([#270](https://github.com/haiwen/seadoc-editor/issues/270)) ([aa91faa](https://github.com/haiwen/seadoc-editor/commit/aa91faa7f4fd59375736ba564e1ffe517bd9f262))

## [3.0.206](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.205...@seafile/sdoc-editor@3.0.206) (2026-06-25)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.205](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.204...@seafile/sdoc-editor@3.0.205) (2026-06-25)

### Performance Improvements

- intergrate localstorage ([1ce0552](https://github.com/haiwen/seadoc-editor/commit/1ce0552c4ca696de8933931ff63d0523b282eea8))
- optimize header plugin interactive ([#265](https://github.com/haiwen/seadoc-editor/issues/265)) ([f2bef66](https://github.com/haiwen/seadoc-editor/commit/f2bef6676d00964baf556ffe4e71e60f3f0f1c77))

## [3.0.204](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.203...@seafile/sdoc-editor@3.0.204) (2026-06-24)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.203](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.202...@seafile/sdoc-editor@3.0.203) (2026-06-24)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.202](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.201...@seafile/sdoc-editor@3.0.202) (2026-06-24)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.201](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.200...@seafile/sdoc-editor@3.0.201) (2026-06-23)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.200](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.199...@seafile/sdoc-editor@3.0.200) (2026-06-16)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.199](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.198...@seafile/sdoc-editor@3.0.199) (2026-06-13)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.198](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.197...@seafile/sdoc-editor@3.0.198) (2026-06-13)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.197](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.196...@seafile/sdoc-editor@3.0.197) (2026-06-12)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.196](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.194...@seafile/sdoc-editor@3.0.196) (2026-06-11)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.195](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.194...@seafile/sdoc-editor@3.0.195) (2026-06-11)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.194](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.193...@seafile/sdoc-editor@3.0.194) (2026-06-09)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.193](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.192...@seafile/sdoc-editor@3.0.193) (2026-06-08)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.192](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.191...@seafile/sdoc-editor@3.0.192) (2026-06-08)

### Bug Fixes

- fix wiki sdoc preview bug ([00c3c87](https://github.com/haiwen/seadoc-editor/commit/00c3c87ed03566924be13f5340be17e709be4842))

## [3.0.191](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.190...@seafile/sdoc-editor@3.0.191) (2026-06-08)

### Performance Improvements

- optimize embed link ([#257](https://github.com/haiwen/seadoc-editor/issues/257)) ([b33ac5c](https://github.com/haiwen/seadoc-editor/commit/b33ac5c2f8428d3bb772e9e803bbda2b0ee6d06c))

## [3.0.190](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.184...@seafile/sdoc-editor@3.0.190) (2026-06-06)

### Features

- support seatable.io embed link ([#255](https://github.com/haiwen/seadoc-editor/issues/255)) ([3da82e8](https://github.com/haiwen/seadoc-editor/commit/3da82e8d9984d3f932d5a054396e4e1222618e08))

## [3.0.189](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.188...@seafile/sdoc-editor@3.0.189) (2026-06-06)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.188](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.187...@seafile/sdoc-editor@3.0.188) (2026-06-06)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.187](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.186...@seafile/sdoc-editor@3.0.187) (2026-06-06)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.186](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.185...@seafile/sdoc-editor@3.0.186) (2026-06-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.185](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.184...@seafile/sdoc-editor@3.0.185) (2026-06-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.184](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.183...@seafile/sdoc-editor@3.0.184) (2026-06-03)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.183](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.175...@seafile/sdoc-editor@3.0.183) (2026-06-03)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.182](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.181...@seafile/sdoc-editor@3.0.182) (2026-06-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.181](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.180...@seafile/sdoc-editor@3.0.181) (2026-06-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.180](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.175...@seafile/sdoc-editor@3.0.180) (2026-06-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.179](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.178...@seafile/sdoc-editor@3.0.179) (2026-06-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.178](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.175...@seafile/sdoc-editor@3.0.178) (2026-06-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.177](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.176...@seafile/sdoc-editor@3.0.177) (2026-05-29)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.176](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.175...@seafile/sdoc-editor@3.0.176) (2026-05-29)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.175](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.174...@seafile/sdoc-editor@3.0.175) (2026-05-27)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.174](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.173...@seafile/sdoc-editor@3.0.174) (2026-05-26)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.173](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.171...@seafile/sdoc-editor@3.0.173) (2026-05-26)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.172](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.171...@seafile/sdoc-editor@3.0.172) (2026-05-25)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.171](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.170...@seafile/sdoc-editor@3.0.171) (2026-05-25)

### Bug Fixes

- fix copy pycharm code bug ([#247](https://github.com/haiwen/seadoc-editor/issues/247)) ([3a925a4](https://github.com/haiwen/seadoc-editor/commit/3a925a4ecfe66d4aed3929e3749f9658b0cdca6b))

## [3.0.170](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.168...@seafile/sdoc-editor@3.0.170) (2026-05-22)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.169](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.168...@seafile/sdoc-editor@3.0.169) (2026-05-22)

### Performance Improvements

- optimzie notification ([87891cd](https://github.com/haiwen/seadoc-editor/commit/87891cd1d23433d99fcc4c4f015b53a8db3b4c94))

## [3.0.168](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.167...@seafile/sdoc-editor@3.0.168) (2026-05-21)

### Performance Improvements

- optimize code ([b34cdb5](https://github.com/haiwen/seadoc-editor/commit/b34cdb5728ccece47ad2d22fa588b333a2ba325e))

## [3.0.167](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.166...@seafile/sdoc-editor@3.0.167) (2026-05-15)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.166](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.165...@seafile/sdoc-editor@3.0.166) (2026-05-11)

### Bug Fixes

- fix image preview close toaster bug ([#240](https://github.com/haiwen/seadoc-editor/issues/240)) ([c499f7b](https://github.com/haiwen/seadoc-editor/commit/c499f7b1ac520907b83145badc10a1abb8d61eff))

## [3.0.165](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.164...@seafile/sdoc-editor@3.0.165) (2026-05-11)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.164](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.163...@seafile/sdoc-editor@3.0.164) (2026-05-11)

### Reverts

- Revert "feat: add insert file link in quick insert menu (#238)" (#239) ([f524eb1](https://github.com/haiwen/seadoc-editor/commit/f524eb1422b444db4e46bc479f1617d53bf84f71)), closes [#238](https://github.com/haiwen/seadoc-editor/issues/238) [#239](https://github.com/haiwen/seadoc-editor/issues/239)

## [3.0.163](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.162...@seafile/sdoc-editor@3.0.163) (2026-05-11)

### Features

- add insert file link in quick insert menu ([#238](https://github.com/haiwen/seadoc-editor/issues/238)) ([0c6b38a](https://github.com/haiwen/seadoc-editor/commit/0c6b38aa51ac33f6d013e9c1471f68880d59c7ba))

## [3.0.162](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.161...@seafile/sdoc-editor@3.0.162) (2026-05-09)

### Bug Fixes

- fix tab in blockquoute bug ([#237](https://github.com/haiwen/seadoc-editor/issues/237)) ([5825d45](https://github.com/haiwen/seadoc-editor/commit/5825d45d53d55cba75eabc5d4f0b8acee46b8bbe))

## [3.0.161](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.160...@seafile/sdoc-editor@3.0.161) (2026-05-09)

### Bug Fixes

- fix tab in callout bug ([#234](https://github.com/haiwen/seadoc-editor/issues/234)) ([3ea1db8](https://github.com/haiwen/seadoc-editor/commit/3ea1db8f248f8303c902431ef36d66a5405736c8))

## [3.0.160](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.159...@seafile/sdoc-editor@3.0.160) (2026-05-08)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.159](https://github.com/haiwen/seadoc-editor/compare/@seafile/sdoc-editor@3.0.158...@seafile/sdoc-editor@3.0.159) (2026-05-07)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.158](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.157...@seafile/sdoc-editor@3.0.158) (2026-05-07)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.157](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.156...@seafile/sdoc-editor@3.0.157) (2026-05-06)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.156](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.155...@seafile/sdoc-editor@3.0.156) (2026-04-30)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.155](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.154...@seafile/sdoc-editor@3.0.155) (2026-04-29)

### Bug Fixes

- fix table diff bug ([#232](https://github.com/seafileltd/sea-sdoc-editor/issues/232)) ([bfa39f6](https://github.com/seafileltd/sea-sdoc-editor/commit/bfa39f6affea41ebd9e9d97acff0383eae16538d))

## [3.0.154](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.153...@seafile/sdoc-editor@3.0.154) (2026-04-29)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.153](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.152...@seafile/sdoc-editor@3.0.153) (2026-04-28)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.152](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.151...@seafile/sdoc-editor@3.0.152) (2026-04-27)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.151](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.150...@seafile/sdoc-editor@3.0.151) (2026-04-24)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.150](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.149...@seafile/sdoc-editor@3.0.150) (2026-04-24)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.149](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.148...@seafile/sdoc-editor@3.0.149) (2026-04-21)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.148](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.147...@seafile/sdoc-editor@3.0.148) (2026-04-21)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.147](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.146...@seafile/sdoc-editor@3.0.147) (2026-04-21)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.146](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.145...@seafile/sdoc-editor@3.0.146) (2026-04-21)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.145](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.143...@seafile/sdoc-editor@3.0.145) (2026-04-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.144](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.143...@seafile/sdoc-editor@3.0.144) (2026-04-20)

### Bug Fixes

- mobile click upload image bug ([0d18f51](https://github.com/seafileltd/sea-sdoc-editor/commit/0d18f510c65fb1540058e499a4422167e61231e1))

## [3.0.143](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.142...@seafile/sdoc-editor@3.0.143) (2026-04-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.142](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.138...@seafile/sdoc-editor@3.0.142) (2026-04-15)

### Bug Fixes

- optimize icon ([#225](https://github.com/seafileltd/sea-sdoc-editor/issues/225)) ([1ab2d8e](https://github.com/seafileltd/sea-sdoc-editor/commit/1ab2d8ea0e68dcf68ad3de64d2b0d95238fb3cbf))

## [3.0.141](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.140...@seafile/sdoc-editor@3.0.141) (2026-04-15)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.140](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.138...@seafile/sdoc-editor@3.0.140) (2026-04-15)

### Features

- add wiki ssr viewer ([b6e7be6](https://github.com/seafileltd/sea-sdoc-editor/commit/b6e7be6de3a6db5f0fc72b3a8185b7f224b2bbc4))

## [3.0.139](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.138...@seafile/sdoc-editor@3.0.139) (2026-04-14)

### Features

- support mobile upload image ([6a0ecee](https://github.com/seafileltd/sea-sdoc-editor/commit/6a0ecee9dfb712bf1d25db374143a72f7cf0805e))

## [3.0.138](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.137...@seafile/sdoc-editor@3.0.138) (2026-04-14)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.137](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.136...@seafile/sdoc-editor@3.0.137) (2026-04-13)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.136](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.135...@seafile/sdoc-editor@3.0.136) (2026-04-13)

### Bug Fixes

- resolve code block ([#223](https://github.com/seafileltd/sea-sdoc-editor/issues/223)) ([260222f](https://github.com/seafileltd/sea-sdoc-editor/commit/260222f05d600e55f987fa68e2dce5a60711eca1))

## [3.0.135](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.134...@seafile/sdoc-editor@3.0.135) (2026-04-13)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.134](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.133...@seafile/sdoc-editor@3.0.134) (2026-04-13)

### Bug Fixes

- resolve wiki link page ui ([#222](https://github.com/seafileltd/sea-sdoc-editor/issues/222)) ([abe2478](https://github.com/seafileltd/sea-sdoc-editor/commit/abe2478caa2fa15221383c276618579622b5837a))

## [3.0.133](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.132...@seafile/sdoc-editor@3.0.133) (2026-04-09)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.132](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.131...@seafile/sdoc-editor@3.0.132) (2026-04-07)

### Bug Fixes

- resolve wiki link page ([#221](https://github.com/seafileltd/sea-sdoc-editor/issues/221)) ([e6f372a](https://github.com/seafileltd/sea-sdoc-editor/commit/e6f372a01285c771661991264bbd2867c7ad2ce3))

## [3.0.131](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.130...@seafile/sdoc-editor@3.0.131) (2026-04-07)

### Features

- add resizer ([#220](https://github.com/seafileltd/sea-sdoc-editor/issues/220)) ([22b0215](https://github.com/seafileltd/sea-sdoc-editor/commit/22b021573df75edab89302337b2b36d07fc7f6a8))

## [3.0.130](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.129...@seafile/sdoc-editor@3.0.130) (2026-04-03)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.129](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.128...@seafile/sdoc-editor@3.0.129) (2026-04-03)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.128](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.127...@seafile/sdoc-editor@3.0.128) (2026-04-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.127](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.126...@seafile/sdoc-editor@3.0.127) (2026-04-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.126](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.125...@seafile/sdoc-editor@3.0.126) (2026-04-01)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.125](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.124...@seafile/sdoc-editor@3.0.125) (2026-03-30)

### Features

- add embed link ([#214](https://github.com/seafileltd/sea-sdoc-editor/issues/214)) ([3e3a912](https://github.com/seafileltd/sea-sdoc-editor/commit/3e3a9124ebfe33bcd09f0bad60c55bdb2dbc08ab))

## [3.0.124](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.123...@seafile/sdoc-editor@3.0.124) (2026-03-28)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.123](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.122...@seafile/sdoc-editor@3.0.123) (2026-03-27)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.122](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.121...@seafile/sdoc-editor@3.0.122) (2026-03-25)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.121](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.120...@seafile/sdoc-editor@3.0.121) (2026-03-23)

### Features

- add search in wiki ([#210](https://github.com/seafileltd/sea-sdoc-editor/issues/210)) ([a570825](https://github.com/seafileltd/sea-sdoc-editor/commit/a57082524b1c5d92347d77e1a8c558e7690fc886))

## [3.0.120](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.119...@seafile/sdoc-editor@3.0.120) (2026-03-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.119](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.118...@seafile/sdoc-editor@3.0.119) (2026-03-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.118](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.117...@seafile/sdoc-editor@3.0.118) (2026-03-19)

### Performance Improvements

- optimize file view interactive ([#208](https://github.com/seafileltd/sea-sdoc-editor/issues/208)) ([bd69513](https://github.com/seafileltd/sea-sdoc-editor/commit/bd69513bf0cce129428724a2365769bea1075c8c))

## [3.0.117](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.116...@seafile/sdoc-editor@3.0.117) (2026-03-18)

### Bug Fixes

- fix paste list html into sdoc bug ([#207](https://github.com/seafileltd/sea-sdoc-editor/issues/207)) ([c7a7bb0](https://github.com/seafileltd/sea-sdoc-editor/commit/c7a7bb0a693e655240c4a677f708c2efa1b277fd))

## [3.0.116](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.115...@seafile/sdoc-editor@3.0.116) (2026-03-17)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.115](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.114...@seafile/sdoc-editor@3.0.115) (2026-03-17)

### Features

- translation ([#197](https://github.com/seafileltd/sea-sdoc-editor/issues/197)) ([e5eaba1](https://github.com/seafileltd/sea-sdoc-editor/commit/e5eaba110b9dc17e91a6d80553e5569a2bc3be12))

## [3.0.114](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.113...@seafile/sdoc-editor@3.0.114) (2026-03-16)

### Performance Improvements

- add control for file-view ([#206](https://github.com/seafileltd/sea-sdoc-editor/issues/206)) ([b86071c](https://github.com/seafileltd/sea-sdoc-editor/commit/b86071cb6571bc760cdf0a88c45ceb79afa8b09c))

## [3.0.113](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.112...@seafile/sdoc-editor@3.0.113) (2026-03-16)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.112](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.111...@seafile/sdoc-editor@3.0.112) (2026-03-13)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.111](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.110...@seafile/sdoc-editor@3.0.111) (2026-03-13)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.110](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.109...@seafile/sdoc-editor@3.0.110) (2026-03-12)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.109](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.108...@seafile/sdoc-editor@3.0.109) (2026-03-11)

### Bug Fixes

- fix copy link into codeblock problem ([#204](https://github.com/seafileltd/sea-sdoc-editor/issues/204)) ([6f00893](https://github.com/seafileltd/sea-sdoc-editor/commit/6f00893ca55e122b2949dd1c0757e3e15a87e7f1))

## [3.0.108](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.107...@seafile/sdoc-editor@3.0.108) (2026-03-11)

### Bug Fixes

- resolve readonly ui ([#203](https://github.com/seafileltd/sea-sdoc-editor/issues/203)) ([01ab4d2](https://github.com/seafileltd/sea-sdoc-editor/commit/01ab4d20fd72bbfa871900c182d9bc60d286cd56))

## [3.0.107](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.106...@seafile/sdoc-editor@3.0.107) (2026-03-10)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.106](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.105...@seafile/sdoc-editor@3.0.106) (2026-03-10)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.105](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.104...@seafile/sdoc-editor@3.0.105) (2026-03-09)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.104](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.103...@seafile/sdoc-editor@3.0.104) (2026-03-06)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.103](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.102...@seafile/sdoc-editor@3.0.103) (2026-03-06)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.102](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.101...@seafile/sdoc-editor@3.0.102) (2026-03-06)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.101](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.100...@seafile/sdoc-editor@3.0.101) (2026-03-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.100](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.99...@seafile/sdoc-editor@3.0.100) (2026-03-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.99](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.98...@seafile/sdoc-editor@3.0.99) (2026-03-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.98](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.97...@seafile/sdoc-editor@3.0.98) (2026-03-05)

### Bug Fixes

- resolve code block ([9b3da45](https://github.com/seafileltd/sea-sdoc-editor/commit/9b3da45c27ede1a49d27efe23bcff872286c77eb))

## [3.0.97](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.96...@seafile/sdoc-editor@3.0.97) (2026-03-04)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.96](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.95...@seafile/sdoc-editor@3.0.96) (2026-03-04)

### Bug Fixes

- resolve hidden height ([#199](https://github.com/seafileltd/sea-sdoc-editor/issues/199)) ([27a0667](https://github.com/seafileltd/sea-sdoc-editor/commit/27a0667ab07984018e44313686d0f56fd60032ba))

## [3.0.95](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.94...@seafile/sdoc-editor@3.0.95) (2026-03-03)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.94](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.93...@seafile/sdoc-editor@3.0.94) (2026-03-03)

### Performance Improvements

- optimize code ([d6167a0](https://github.com/seafileltd/sea-sdoc-editor/commit/d6167a0a6633cc470de1613eadb3765b4c884867))

## [3.0.93](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.92...@seafile/sdoc-editor@3.0.93) (2026-03-03)

### Performance Improvements

- optimize code ([#198](https://github.com/seafileltd/sea-sdoc-editor/issues/198)) ([d97bcb4](https://github.com/seafileltd/sea-sdoc-editor/commit/d97bcb440d3aeba3fe0b2e57cff36016436bc6f7))

## [3.0.92](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.91...@seafile/sdoc-editor@3.0.92) (2026-03-03)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.91](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.90...@seafile/sdoc-editor@3.0.91) (2026-03-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.90](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.89...@seafile/sdoc-editor@3.0.90) (2026-03-02)

### Performance Improvements

- optimize code ([075eca2](https://github.com/seafileltd/sea-sdoc-editor/commit/075eca2bf9cd2f06a98e0008fe27d4a142640308))

## [3.0.89](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.86...@seafile/sdoc-editor@3.0.89) (2026-03-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.88](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.87...@seafile/sdoc-editor@3.0.88) (2026-02-28)

### Performance Improvements

- optimize code ([9d15d22](https://github.com/seafileltd/sea-sdoc-editor/commit/9d15d22718e8017232c049bd0d201960d7364b1d))

## [3.0.87](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.86...@seafile/sdoc-editor@3.0.87) (2026-02-28)

### Performance Improvements

- optimize code ([c32f18b](https://github.com/seafileltd/sea-sdoc-editor/commit/c32f18ba797248148f9c6c3684289d8dee40cb9f))
- optimize code ([53201ae](https://github.com/seafileltd/sea-sdoc-editor/commit/53201aef8cef1a5de5e2e15eb11bb81e94a13550))
- optimize code ([9cbb78d](https://github.com/seafileltd/sea-sdoc-editor/commit/9cbb78dc0f4a5bbdb26b009ab002919bb65aed6a))
- optimize code ([ebb4574](https://github.com/seafileltd/sea-sdoc-editor/commit/ebb4574bd4af9f992ede3e3e399c6aa4d3c9afc0))

## [3.0.86](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.85...@seafile/sdoc-editor@3.0.86) (2026-02-25)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.85](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.83...@seafile/sdoc-editor@3.0.85) (2026-02-24)

### Features

- optimize code block hidden ([#193](https://github.com/seafileltd/sea-sdoc-editor/issues/193)) ([8a697c8](https://github.com/seafileltd/sea-sdoc-editor/commit/8a697c8fb9d542ae373fd7562d938ff9b1599575))

## [3.0.84](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.83...@seafile/sdoc-editor@3.0.84) (2026-02-24)

### Features

- optimize code block hidden ([#193](https://github.com/seafileltd/sea-sdoc-editor/issues/193)) ([8a697c8](https://github.com/seafileltd/sea-sdoc-editor/commit/8a697c8fb9d542ae373fd7562d938ff9b1599575))

## [3.0.83](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.82...@seafile/sdoc-editor@3.0.83) (2026-02-12)

### Bug Fixes

- optimize whiteboard ([#194](https://github.com/seafileltd/sea-sdoc-editor/issues/194)) ([20fdd82](https://github.com/seafileltd/sea-sdoc-editor/commit/20fdd82275ef54f99f01370f47f4eeec7a5ef8eb))

## [3.0.82](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.81...@seafile/sdoc-editor@3.0.82) (2026-02-11)

### Features

- support dragging to form multicolumn ([#192](https://github.com/seafileltd/sea-sdoc-editor/issues/192)) ([e50c380](https://github.com/seafileltd/sea-sdoc-editor/commit/e50c380114167f705fb19bea44e9f719239c7503))

## [3.0.81](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.80...@seafile/sdoc-editor@3.0.81) (2026-02-05)

### Bug Fixes

- fix link bug ([ac276ac](https://github.com/seafileltd/sea-sdoc-editor/commit/ac276ac49a17d8f90243bc59acdc20aeef0c4f17))

## [3.0.80](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.79...@seafile/sdoc-editor@3.0.80) (2026-02-03)

### Features

- optimize editor state ([#191](https://github.com/seafileltd/sea-sdoc-editor/issues/191)) ([7a46276](https://github.com/seafileltd/sea-sdoc-editor/commit/7a4627690a68aa6c82950e33b7d1be599272b4af))

## [3.0.79](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.78...@seafile/sdoc-editor@3.0.79) (2026-02-03)

### Features

- add source url for revision editor ([49b8a62](https://github.com/seafileltd/sea-sdoc-editor/commit/49b8a6230cfb65494093728ff1cf796f77b7bbbd))

## [3.0.78](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.77...@seafile/sdoc-editor@3.0.78) (2026-02-02)

### Features

- add formula ([#190](https://github.com/seafileltd/sea-sdoc-editor/issues/190)) ([596ff0b](https://github.com/seafileltd/sea-sdoc-editor/commit/596ff0b5666e39be9f80ac5eac8a8b5c385ed3b2))

## [3.0.77](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.211...@seafile/sdoc-editor@3.0.77) (2026-01-31)

### Bug Fixes

- add shortcut key ([#169](https://github.com/seafileltd/sea-sdoc-editor/issues/169)) ([98cdf50](https://github.com/seafileltd/sea-sdoc-editor/commit/98cdf50102949db585562b67220db2530c9a7661))
- add wiki link ([#170](https://github.com/seafileltd/sea-sdoc-editor/issues/170)) ([2dfe1d5](https://github.com/seafileltd/sea-sdoc-editor/commit/2dfe1d583a7b0f4407cfb0c6f361e310885fa006))
- adjust menu order ([#152](https://github.com/seafileltd/sea-sdoc-editor/issues/152)) ([1e81261](https://github.com/seafileltd/sea-sdoc-editor/commit/1e8126163683ffe7dbfe64e153451e828939c43b))
- change diff view to revision update editor bug ([#167](https://github.com/seafileltd/sea-sdoc-editor/issues/167)) ([ee10131](https://github.com/seafileltd/sea-sdoc-editor/commit/ee1013125eefd57be04e9a34d16181d6fbe0a35e))
- collapse all initial selections to start point ([#149](https://github.com/seafileltd/sea-sdoc-editor/issues/149)) ([fa968bf](https://github.com/seafileltd/sea-sdoc-editor/commit/fa968bfc17caa4034a28316713220d36cd6057bf))
- directly show ai module when click side bar aio ([#161](https://github.com/seafileltd/sea-sdoc-editor/issues/161)) ([112810b](https://github.com/seafileltd/sea-sdoc-editor/commit/112810b9a01be57af5342bd3a5fdab53dbf82bc0))
- fix copy blockquote content into blockquote bug ([d1b7eb2](https://github.com/seafileltd/sea-sdoc-editor/commit/d1b7eb2f9d7440229d0294b7e083819b2dcda898))
- fix revision comment bug ([a2905c4](https://github.com/seafileltd/sea-sdoc-editor/commit/a2905c4806e330b8c1cb6f6dc5e6eb927ab0c9d9))
- insert list text to check list ([#172](https://github.com/seafileltd/sea-sdoc-editor/issues/172)) ([97ed816](https://github.com/seafileltd/sea-sdoc-editor/commit/97ed81651676c6a3cb74debe0dc5d6004d5c4aaf))
- keep link style ([#180](https://github.com/seafileltd/sea-sdoc-editor/issues/180)) ([8bb133f](https://github.com/seafileltd/sea-sdoc-editor/commit/8bb133f32816c6a89d67b608a113c7eaa2725988))
- optimize code ([#151](https://github.com/seafileltd/sea-sdoc-editor/issues/151)) ([449ff0a](https://github.com/seafileltd/sea-sdoc-editor/commit/449ff0aae276e1fe521d033384c3e841dfc2ebfc))
- optimize color ([f160d65](https://github.com/seafileltd/sea-sdoc-editor/commit/f160d656a87f84fb44d8891ba192816698aa7bb1))
- optimize css ([d2b6a0e](https://github.com/seafileltd/sea-sdoc-editor/commit/d2b6a0e742818dcba728b4f1d6f16e709cb159fe))
- optimize css ([#185](https://github.com/seafileltd/sea-sdoc-editor/issues/185)) ([94cc6b6](https://github.com/seafileltd/sea-sdoc-editor/commit/94cc6b6eba2fdee16df16af76333041ebf74766d))
- optimize image icon ([#186](https://github.com/seafileltd/sea-sdoc-editor/issues/186)) ([95449c5](https://github.com/seafileltd/sea-sdoc-editor/commit/95449c58eee72318d9b7e674c1639f5ba920f2d7))
- optimize multi column width ([#181](https://github.com/seafileltd/sea-sdoc-editor/issues/181)) ([95ab5b0](https://github.com/seafileltd/sea-sdoc-editor/commit/95ab5b07ba0ebf06e347391b864f109580213e5e))
- optimize sdoc link ([58782e3](https://github.com/seafileltd/sea-sdoc-editor/commit/58782e37b3b973c68de284af60deed549fc2b633))
- optimize style ([#163](https://github.com/seafileltd/sea-sdoc-editor/issues/163)) ([d703082](https://github.com/seafileltd/sea-sdoc-editor/commit/d703082e9d67e5ecc37b0692e50156f1ad02df4f))
- optimize video cursor ([#165](https://github.com/seafileltd/sea-sdoc-editor/issues/165)) ([22cb724](https://github.com/seafileltd/sea-sdoc-editor/commit/22cb7249ce17fdb72610bd8c522dc55f8dfc2926))
- resolve ai module ([#168](https://github.com/seafileltd/sea-sdoc-editor/issues/168)) ([afd7d9d](https://github.com/seafileltd/sea-sdoc-editor/commit/afd7d9de8f9ee11e61770f1603aa4eacf3410be5))
- resolve list position ([#166](https://github.com/seafileltd/sea-sdoc-editor/issues/166)) ([5149d05](https://github.com/seafileltd/sea-sdoc-editor/commit/5149d05bdae10bb3df8dbba8c0adfb288487f4f3))
- resolve long title css ([#174](https://github.com/seafileltd/sea-sdoc-editor/issues/174)) ([5ba431f](https://github.com/seafileltd/sea-sdoc-editor/commit/5ba431fb93c1112d99a404f0653c6e1160232e0a))
- show table size popver ([#148](https://github.com/seafileltd/sea-sdoc-editor/issues/148)) ([3bd7e32](https://github.com/seafileltd/sea-sdoc-editor/commit/3bd7e32ad51685e1dd77af202917e5b964eee21d))
- update color ([#164](https://github.com/seafileltd/sea-sdoc-editor/issues/164)) ([7f4c868](https://github.com/seafileltd/sea-sdoc-editor/commit/7f4c868c55ceb9db6425e5251683b9c0deb8b1d1))
- update list css ([#171](https://github.com/seafileltd/sea-sdoc-editor/issues/171)) ([ce26c33](https://github.com/seafileltd/sea-sdoc-editor/commit/ce26c335c367684c4cf45364e5f99299a634c27d))
- update translation ([ee726af](https://github.com/seafileltd/sea-sdoc-editor/commit/ee726afba0daff9fc8ff08dfef25d4a61e282f94))
- update version ([f2de7d4](https://github.com/seafileltd/sea-sdoc-editor/commit/f2de7d4eec551936cfe401add589f3fbe6e4d150))

### Features

- add file-view plugin ([0a3f2f2](https://github.com/seafileltd/sea-sdoc-editor/commit/0a3f2f2d9879861664d4b7334684f965c91c4eba))
- add link page ([#183](https://github.com/seafileltd/sea-sdoc-editor/issues/183)) ([86d46a0](https://github.com/seafileltd/sea-sdoc-editor/commit/86d46a08acf6a42964d3ec7277c45f10bd3e40d6))
- add rename func for file view ([#160](https://github.com/seafileltd/sea-sdoc-editor/issues/160)) ([b37eacc](https://github.com/seafileltd/sea-sdoc-editor/commit/b37eacc638cb9c471a8fea1110eef48d8c00db79))
- add resize feature for file-view ([#158](https://github.com/seafileltd/sea-sdoc-editor/issues/158)) ([010a0f4](https://github.com/seafileltd/sea-sdoc-editor/commit/010a0f41531dfee59ef1f81a348ec7477ca7a7aa))
- add resize for video ([#159](https://github.com/seafileltd/sea-sdoc-editor/issues/159)) ([eedfccf](https://github.com/seafileltd/sea-sdoc-editor/commit/eedfccf2de398daa054d4e6832ce1e5f3ff6dc5c))
- add select module ([82a1a7c](https://github.com/seafileltd/sea-sdoc-editor/commit/82a1a7c4b0e8ff323a00321c6d16a7f87f161cd8))
- add shortcut key for sdoc link ([#177](https://github.com/seafileltd/sea-sdoc-editor/issues/177)) ([9975fe8](https://github.com/seafileltd/sea-sdoc-editor/commit/9975fe8ab14d59b23e5bac36245fd570b2d02ba7))
- add video link in wki ([58ec301](https://github.com/seafileltd/sea-sdoc-editor/commit/58ec301b68083d510ed735500f65f0126a90e074))
- insert file view ([#173](https://github.com/seafileltd/sea-sdoc-editor/issues/173)) ([78acbe5](https://github.com/seafileltd/sea-sdoc-editor/commit/78acbe583a7a2d567497d24386611ee0946202ad))
- insert video below blocks ([b729201](https://github.com/seafileltd/sea-sdoc-editor/commit/b729201fd9da6e99f94992f71f6571d1694023be))
- optimize code-block dragging ([cda6890](https://github.com/seafileltd/sea-sdoc-editor/commit/cda6890c7635e24149befd5753935362b30573bd))
- optimize drap rule ([cb38619](https://github.com/seafileltd/sea-sdoc-editor/commit/cb38619f84fcadcd5af77a0075687f368a3cffc0))
- optimize image ciewer ([#155](https://github.com/seafileltd/sea-sdoc-editor/issues/155)) ([3ccb6d8](https://github.com/seafileltd/sea-sdoc-editor/commit/3ccb6d8eb1e80a75cdf83ab79901586094f9c9fa))
- support dragging codeblock into list ([43d4f35](https://github.com/seafileltd/sea-sdoc-editor/commit/43d4f35791932d2ba42286ef6666f2597f9fc502))
- support list type in ai ([#154](https://github.com/seafileltd/sea-sdoc-editor/issues/154)) ([f8ae937](https://github.com/seafileltd/sea-sdoc-editor/commit/f8ae93723170205a63aa0a4346c10eb769b95998))
- toggle-cursor-between-editor-and-title ([#179](https://github.com/seafileltd/sea-sdoc-editor/issues/179)) ([4d8acaf](https://github.com/seafileltd/sea-sdoc-editor/commit/4d8acafb0bd531b1d5eb15dd6f9602baf4d045e9))
- transfer exdraw smart link into whiteboard element ([#153](https://github.com/seafileltd/sea-sdoc-editor/issues/153)) ([09e12ab](https://github.com/seafileltd/sea-sdoc-editor/commit/09e12abc74d2b503316afe31a5fd2724705b86bb))
- transfer url to file link ([#175](https://github.com/seafileltd/sea-sdoc-editor/issues/175)) ([66ed379](https://github.com/seafileltd/sea-sdoc-editor/commit/66ed37966496ef1d2abee1775491a780d41def6a))
- update image viewer ([#146](https://github.com/seafileltd/sea-sdoc-editor/issues/146)) ([f204036](https://github.com/seafileltd/sea-sdoc-editor/commit/f204036939921130ef9c07ea78174bb96517a9c7))

### Performance Improvements

- optimize code ([495a816](https://github.com/seafileltd/sea-sdoc-editor/commit/495a8168b192276c4dba676b34be7ee17c3dadd2))
- optimize file-link interactive ([#162](https://github.com/seafileltd/sea-sdoc-editor/issues/162)) ([6d20eef](https://github.com/seafileltd/sea-sdoc-editor/commit/6d20eef81e53ca96d5841b9eb567ee764a23bbc1))
- update iconfont ([96ae051](https://github.com/seafileltd/sea-sdoc-editor/commit/96ae0512b7cdb634441dcc0439eb510bc207f888))

## [3.0.76](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.210...@seafile/sdoc-editor@3.0.76) (2026-01-31)

### Bug Fixes

- add shortcut key ([#169](https://github.com/seafileltd/sea-sdoc-editor/issues/169)) ([98cdf50](https://github.com/seafileltd/sea-sdoc-editor/commit/98cdf50102949db585562b67220db2530c9a7661))
- add wiki link ([#170](https://github.com/seafileltd/sea-sdoc-editor/issues/170)) ([2dfe1d5](https://github.com/seafileltd/sea-sdoc-editor/commit/2dfe1d583a7b0f4407cfb0c6f361e310885fa006))
- adjust menu order ([#152](https://github.com/seafileltd/sea-sdoc-editor/issues/152)) ([1e81261](https://github.com/seafileltd/sea-sdoc-editor/commit/1e8126163683ffe7dbfe64e153451e828939c43b))
- change diff view to revision update editor bug ([#167](https://github.com/seafileltd/sea-sdoc-editor/issues/167)) ([ee10131](https://github.com/seafileltd/sea-sdoc-editor/commit/ee1013125eefd57be04e9a34d16181d6fbe0a35e))
- collapse all initial selections to start point ([#149](https://github.com/seafileltd/sea-sdoc-editor/issues/149)) ([fa968bf](https://github.com/seafileltd/sea-sdoc-editor/commit/fa968bfc17caa4034a28316713220d36cd6057bf))
- directly show ai module when click side bar aio ([#161](https://github.com/seafileltd/sea-sdoc-editor/issues/161)) ([112810b](https://github.com/seafileltd/sea-sdoc-editor/commit/112810b9a01be57af5342bd3a5fdab53dbf82bc0))
- fix copy blockquote content into blockquote bug ([d1b7eb2](https://github.com/seafileltd/sea-sdoc-editor/commit/d1b7eb2f9d7440229d0294b7e083819b2dcda898))
- fix revision comment bug ([a2905c4](https://github.com/seafileltd/sea-sdoc-editor/commit/a2905c4806e330b8c1cb6f6dc5e6eb927ab0c9d9))
- insert list text to check list ([#172](https://github.com/seafileltd/sea-sdoc-editor/issues/172)) ([97ed816](https://github.com/seafileltd/sea-sdoc-editor/commit/97ed81651676c6a3cb74debe0dc5d6004d5c4aaf))
- keep link style ([#180](https://github.com/seafileltd/sea-sdoc-editor/issues/180)) ([8bb133f](https://github.com/seafileltd/sea-sdoc-editor/commit/8bb133f32816c6a89d67b608a113c7eaa2725988))
- optimize code ([#151](https://github.com/seafileltd/sea-sdoc-editor/issues/151)) ([449ff0a](https://github.com/seafileltd/sea-sdoc-editor/commit/449ff0aae276e1fe521d033384c3e841dfc2ebfc))
- optimize color ([f160d65](https://github.com/seafileltd/sea-sdoc-editor/commit/f160d656a87f84fb44d8891ba192816698aa7bb1))
- optimize css ([d2b6a0e](https://github.com/seafileltd/sea-sdoc-editor/commit/d2b6a0e742818dcba728b4f1d6f16e709cb159fe))
- optimize css ([#185](https://github.com/seafileltd/sea-sdoc-editor/issues/185)) ([94cc6b6](https://github.com/seafileltd/sea-sdoc-editor/commit/94cc6b6eba2fdee16df16af76333041ebf74766d))
- optimize image icon ([#186](https://github.com/seafileltd/sea-sdoc-editor/issues/186)) ([95449c5](https://github.com/seafileltd/sea-sdoc-editor/commit/95449c58eee72318d9b7e674c1639f5ba920f2d7))
- optimize multi column width ([#181](https://github.com/seafileltd/sea-sdoc-editor/issues/181)) ([95ab5b0](https://github.com/seafileltd/sea-sdoc-editor/commit/95ab5b07ba0ebf06e347391b864f109580213e5e))
- optimize sdoc link ([58782e3](https://github.com/seafileltd/sea-sdoc-editor/commit/58782e37b3b973c68de284af60deed549fc2b633))
- optimize style ([#163](https://github.com/seafileltd/sea-sdoc-editor/issues/163)) ([d703082](https://github.com/seafileltd/sea-sdoc-editor/commit/d703082e9d67e5ecc37b0692e50156f1ad02df4f))
- optimize video cursor ([#165](https://github.com/seafileltd/sea-sdoc-editor/issues/165)) ([22cb724](https://github.com/seafileltd/sea-sdoc-editor/commit/22cb7249ce17fdb72610bd8c522dc55f8dfc2926))
- resolve ai module ([#168](https://github.com/seafileltd/sea-sdoc-editor/issues/168)) ([afd7d9d](https://github.com/seafileltd/sea-sdoc-editor/commit/afd7d9de8f9ee11e61770f1603aa4eacf3410be5))
- resolve list position ([#166](https://github.com/seafileltd/sea-sdoc-editor/issues/166)) ([5149d05](https://github.com/seafileltd/sea-sdoc-editor/commit/5149d05bdae10bb3df8dbba8c0adfb288487f4f3))
- resolve long title css ([#174](https://github.com/seafileltd/sea-sdoc-editor/issues/174)) ([5ba431f](https://github.com/seafileltd/sea-sdoc-editor/commit/5ba431fb93c1112d99a404f0653c6e1160232e0a))
- show table size popver ([#148](https://github.com/seafileltd/sea-sdoc-editor/issues/148)) ([3bd7e32](https://github.com/seafileltd/sea-sdoc-editor/commit/3bd7e32ad51685e1dd77af202917e5b964eee21d))
- update color ([#164](https://github.com/seafileltd/sea-sdoc-editor/issues/164)) ([7f4c868](https://github.com/seafileltd/sea-sdoc-editor/commit/7f4c868c55ceb9db6425e5251683b9c0deb8b1d1))
- update list css ([#171](https://github.com/seafileltd/sea-sdoc-editor/issues/171)) ([ce26c33](https://github.com/seafileltd/sea-sdoc-editor/commit/ce26c335c367684c4cf45364e5f99299a634c27d))
- update translation ([ee726af](https://github.com/seafileltd/sea-sdoc-editor/commit/ee726afba0daff9fc8ff08dfef25d4a61e282f94))
- update version ([f2de7d4](https://github.com/seafileltd/sea-sdoc-editor/commit/f2de7d4eec551936cfe401add589f3fbe6e4d150))

### Features

- add file-view plugin ([0a3f2f2](https://github.com/seafileltd/sea-sdoc-editor/commit/0a3f2f2d9879861664d4b7334684f965c91c4eba))
- add link page ([#183](https://github.com/seafileltd/sea-sdoc-editor/issues/183)) ([86d46a0](https://github.com/seafileltd/sea-sdoc-editor/commit/86d46a08acf6a42964d3ec7277c45f10bd3e40d6))
- add rename func for file view ([#160](https://github.com/seafileltd/sea-sdoc-editor/issues/160)) ([b37eacc](https://github.com/seafileltd/sea-sdoc-editor/commit/b37eacc638cb9c471a8fea1110eef48d8c00db79))
- add resize feature for file-view ([#158](https://github.com/seafileltd/sea-sdoc-editor/issues/158)) ([010a0f4](https://github.com/seafileltd/sea-sdoc-editor/commit/010a0f41531dfee59ef1f81a348ec7477ca7a7aa))
- add resize for video ([#159](https://github.com/seafileltd/sea-sdoc-editor/issues/159)) ([eedfccf](https://github.com/seafileltd/sea-sdoc-editor/commit/eedfccf2de398daa054d4e6832ce1e5f3ff6dc5c))
- add select module ([82a1a7c](https://github.com/seafileltd/sea-sdoc-editor/commit/82a1a7c4b0e8ff323a00321c6d16a7f87f161cd8))
- add shortcut key for sdoc link ([#177](https://github.com/seafileltd/sea-sdoc-editor/issues/177)) ([9975fe8](https://github.com/seafileltd/sea-sdoc-editor/commit/9975fe8ab14d59b23e5bac36245fd570b2d02ba7))
- add video link in wki ([58ec301](https://github.com/seafileltd/sea-sdoc-editor/commit/58ec301b68083d510ed735500f65f0126a90e074))
- insert file view ([#173](https://github.com/seafileltd/sea-sdoc-editor/issues/173)) ([78acbe5](https://github.com/seafileltd/sea-sdoc-editor/commit/78acbe583a7a2d567497d24386611ee0946202ad))
- insert video below blocks ([b729201](https://github.com/seafileltd/sea-sdoc-editor/commit/b729201fd9da6e99f94992f71f6571d1694023be))
- optimize code-block dragging ([cda6890](https://github.com/seafileltd/sea-sdoc-editor/commit/cda6890c7635e24149befd5753935362b30573bd))
- optimize drap rule ([cb38619](https://github.com/seafileltd/sea-sdoc-editor/commit/cb38619f84fcadcd5af77a0075687f368a3cffc0))
- optimize image ciewer ([#155](https://github.com/seafileltd/sea-sdoc-editor/issues/155)) ([3ccb6d8](https://github.com/seafileltd/sea-sdoc-editor/commit/3ccb6d8eb1e80a75cdf83ab79901586094f9c9fa))
- support dragging codeblock into list ([43d4f35](https://github.com/seafileltd/sea-sdoc-editor/commit/43d4f35791932d2ba42286ef6666f2597f9fc502))
- support list type in ai ([#154](https://github.com/seafileltd/sea-sdoc-editor/issues/154)) ([f8ae937](https://github.com/seafileltd/sea-sdoc-editor/commit/f8ae93723170205a63aa0a4346c10eb769b95998))
- toggle-cursor-between-editor-and-title ([#179](https://github.com/seafileltd/sea-sdoc-editor/issues/179)) ([4d8acaf](https://github.com/seafileltd/sea-sdoc-editor/commit/4d8acafb0bd531b1d5eb15dd6f9602baf4d045e9))
- transfer exdraw smart link into whiteboard element ([#153](https://github.com/seafileltd/sea-sdoc-editor/issues/153)) ([09e12ab](https://github.com/seafileltd/sea-sdoc-editor/commit/09e12abc74d2b503316afe31a5fd2724705b86bb))
- transfer url to file link ([#175](https://github.com/seafileltd/sea-sdoc-editor/issues/175)) ([66ed379](https://github.com/seafileltd/sea-sdoc-editor/commit/66ed37966496ef1d2abee1775491a780d41def6a))
- update image viewer ([#146](https://github.com/seafileltd/sea-sdoc-editor/issues/146)) ([f204036](https://github.com/seafileltd/sea-sdoc-editor/commit/f204036939921130ef9c07ea78174bb96517a9c7))

### Performance Improvements

- optimize code ([495a816](https://github.com/seafileltd/sea-sdoc-editor/commit/495a8168b192276c4dba676b34be7ee17c3dadd2))
- optimize file-link interactive ([#162](https://github.com/seafileltd/sea-sdoc-editor/issues/162)) ([6d20eef](https://github.com/seafileltd/sea-sdoc-editor/commit/6d20eef81e53ca96d5841b9eb567ee764a23bbc1))
- update iconfont ([96ae051](https://github.com/seafileltd/sea-sdoc-editor/commit/96ae0512b7cdb634441dcc0439eb510bc207f888))

## [3.0.75](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.209...@seafile/sdoc-editor@3.0.75) (2026-01-31)

### Bug Fixes

- add shortcut key ([#169](https://github.com/seafileltd/sea-sdoc-editor/issues/169)) ([98cdf50](https://github.com/seafileltd/sea-sdoc-editor/commit/98cdf50102949db585562b67220db2530c9a7661))
- add wiki link ([#170](https://github.com/seafileltd/sea-sdoc-editor/issues/170)) ([2dfe1d5](https://github.com/seafileltd/sea-sdoc-editor/commit/2dfe1d583a7b0f4407cfb0c6f361e310885fa006))
- adjust menu order ([#152](https://github.com/seafileltd/sea-sdoc-editor/issues/152)) ([1e81261](https://github.com/seafileltd/sea-sdoc-editor/commit/1e8126163683ffe7dbfe64e153451e828939c43b))
- change diff view to revision update editor bug ([#167](https://github.com/seafileltd/sea-sdoc-editor/issues/167)) ([ee10131](https://github.com/seafileltd/sea-sdoc-editor/commit/ee1013125eefd57be04e9a34d16181d6fbe0a35e))
- collapse all initial selections to start point ([#149](https://github.com/seafileltd/sea-sdoc-editor/issues/149)) ([fa968bf](https://github.com/seafileltd/sea-sdoc-editor/commit/fa968bfc17caa4034a28316713220d36cd6057bf))
- directly show ai module when click side bar aio ([#161](https://github.com/seafileltd/sea-sdoc-editor/issues/161)) ([112810b](https://github.com/seafileltd/sea-sdoc-editor/commit/112810b9a01be57af5342bd3a5fdab53dbf82bc0))
- fix copy blockquote content into blockquote bug ([d1b7eb2](https://github.com/seafileltd/sea-sdoc-editor/commit/d1b7eb2f9d7440229d0294b7e083819b2dcda898))
- fix revision comment bug ([a2905c4](https://github.com/seafileltd/sea-sdoc-editor/commit/a2905c4806e330b8c1cb6f6dc5e6eb927ab0c9d9))
- insert list text to check list ([#172](https://github.com/seafileltd/sea-sdoc-editor/issues/172)) ([97ed816](https://github.com/seafileltd/sea-sdoc-editor/commit/97ed81651676c6a3cb74debe0dc5d6004d5c4aaf))
- keep link style ([#180](https://github.com/seafileltd/sea-sdoc-editor/issues/180)) ([8bb133f](https://github.com/seafileltd/sea-sdoc-editor/commit/8bb133f32816c6a89d67b608a113c7eaa2725988))
- optimize code ([#151](https://github.com/seafileltd/sea-sdoc-editor/issues/151)) ([449ff0a](https://github.com/seafileltd/sea-sdoc-editor/commit/449ff0aae276e1fe521d033384c3e841dfc2ebfc))
- optimize color ([f160d65](https://github.com/seafileltd/sea-sdoc-editor/commit/f160d656a87f84fb44d8891ba192816698aa7bb1))
- optimize css ([d2b6a0e](https://github.com/seafileltd/sea-sdoc-editor/commit/d2b6a0e742818dcba728b4f1d6f16e709cb159fe))
- optimize css ([#185](https://github.com/seafileltd/sea-sdoc-editor/issues/185)) ([94cc6b6](https://github.com/seafileltd/sea-sdoc-editor/commit/94cc6b6eba2fdee16df16af76333041ebf74766d))
- optimize image icon ([#186](https://github.com/seafileltd/sea-sdoc-editor/issues/186)) ([95449c5](https://github.com/seafileltd/sea-sdoc-editor/commit/95449c58eee72318d9b7e674c1639f5ba920f2d7))
- optimize multi column width ([#181](https://github.com/seafileltd/sea-sdoc-editor/issues/181)) ([95ab5b0](https://github.com/seafileltd/sea-sdoc-editor/commit/95ab5b07ba0ebf06e347391b864f109580213e5e))
- optimize sdoc link ([58782e3](https://github.com/seafileltd/sea-sdoc-editor/commit/58782e37b3b973c68de284af60deed549fc2b633))
- optimize style ([#163](https://github.com/seafileltd/sea-sdoc-editor/issues/163)) ([d703082](https://github.com/seafileltd/sea-sdoc-editor/commit/d703082e9d67e5ecc37b0692e50156f1ad02df4f))
- optimize video cursor ([#165](https://github.com/seafileltd/sea-sdoc-editor/issues/165)) ([22cb724](https://github.com/seafileltd/sea-sdoc-editor/commit/22cb7249ce17fdb72610bd8c522dc55f8dfc2926))
- resolve ai module ([#168](https://github.com/seafileltd/sea-sdoc-editor/issues/168)) ([afd7d9d](https://github.com/seafileltd/sea-sdoc-editor/commit/afd7d9de8f9ee11e61770f1603aa4eacf3410be5))
- resolve list position ([#166](https://github.com/seafileltd/sea-sdoc-editor/issues/166)) ([5149d05](https://github.com/seafileltd/sea-sdoc-editor/commit/5149d05bdae10bb3df8dbba8c0adfb288487f4f3))
- resolve long title css ([#174](https://github.com/seafileltd/sea-sdoc-editor/issues/174)) ([5ba431f](https://github.com/seafileltd/sea-sdoc-editor/commit/5ba431fb93c1112d99a404f0653c6e1160232e0a))
- show table size popver ([#148](https://github.com/seafileltd/sea-sdoc-editor/issues/148)) ([3bd7e32](https://github.com/seafileltd/sea-sdoc-editor/commit/3bd7e32ad51685e1dd77af202917e5b964eee21d))
- update color ([#164](https://github.com/seafileltd/sea-sdoc-editor/issues/164)) ([7f4c868](https://github.com/seafileltd/sea-sdoc-editor/commit/7f4c868c55ceb9db6425e5251683b9c0deb8b1d1))
- update list css ([#171](https://github.com/seafileltd/sea-sdoc-editor/issues/171)) ([ce26c33](https://github.com/seafileltd/sea-sdoc-editor/commit/ce26c335c367684c4cf45364e5f99299a634c27d))
- update translation ([ee726af](https://github.com/seafileltd/sea-sdoc-editor/commit/ee726afba0daff9fc8ff08dfef25d4a61e282f94))
- update version ([f2de7d4](https://github.com/seafileltd/sea-sdoc-editor/commit/f2de7d4eec551936cfe401add589f3fbe6e4d150))

### Features

- add file-view plugin ([0a3f2f2](https://github.com/seafileltd/sea-sdoc-editor/commit/0a3f2f2d9879861664d4b7334684f965c91c4eba))
- add link page ([#183](https://github.com/seafileltd/sea-sdoc-editor/issues/183)) ([86d46a0](https://github.com/seafileltd/sea-sdoc-editor/commit/86d46a08acf6a42964d3ec7277c45f10bd3e40d6))
- add rename func for file view ([#160](https://github.com/seafileltd/sea-sdoc-editor/issues/160)) ([b37eacc](https://github.com/seafileltd/sea-sdoc-editor/commit/b37eacc638cb9c471a8fea1110eef48d8c00db79))
- add resize feature for file-view ([#158](https://github.com/seafileltd/sea-sdoc-editor/issues/158)) ([010a0f4](https://github.com/seafileltd/sea-sdoc-editor/commit/010a0f41531dfee59ef1f81a348ec7477ca7a7aa))
- add resize for video ([#159](https://github.com/seafileltd/sea-sdoc-editor/issues/159)) ([eedfccf](https://github.com/seafileltd/sea-sdoc-editor/commit/eedfccf2de398daa054d4e6832ce1e5f3ff6dc5c))
- add select module ([82a1a7c](https://github.com/seafileltd/sea-sdoc-editor/commit/82a1a7c4b0e8ff323a00321c6d16a7f87f161cd8))
- add shortcut key for sdoc link ([#177](https://github.com/seafileltd/sea-sdoc-editor/issues/177)) ([9975fe8](https://github.com/seafileltd/sea-sdoc-editor/commit/9975fe8ab14d59b23e5bac36245fd570b2d02ba7))
- add video link in wki ([58ec301](https://github.com/seafileltd/sea-sdoc-editor/commit/58ec301b68083d510ed735500f65f0126a90e074))
- insert file view ([#173](https://github.com/seafileltd/sea-sdoc-editor/issues/173)) ([78acbe5](https://github.com/seafileltd/sea-sdoc-editor/commit/78acbe583a7a2d567497d24386611ee0946202ad))
- insert video below blocks ([b729201](https://github.com/seafileltd/sea-sdoc-editor/commit/b729201fd9da6e99f94992f71f6571d1694023be))
- optimize code-block dragging ([cda6890](https://github.com/seafileltd/sea-sdoc-editor/commit/cda6890c7635e24149befd5753935362b30573bd))
- optimize drap rule ([cb38619](https://github.com/seafileltd/sea-sdoc-editor/commit/cb38619f84fcadcd5af77a0075687f368a3cffc0))
- optimize image ciewer ([#155](https://github.com/seafileltd/sea-sdoc-editor/issues/155)) ([3ccb6d8](https://github.com/seafileltd/sea-sdoc-editor/commit/3ccb6d8eb1e80a75cdf83ab79901586094f9c9fa))
- support dragging codeblock into list ([43d4f35](https://github.com/seafileltd/sea-sdoc-editor/commit/43d4f35791932d2ba42286ef6666f2597f9fc502))
- support list type in ai ([#154](https://github.com/seafileltd/sea-sdoc-editor/issues/154)) ([f8ae937](https://github.com/seafileltd/sea-sdoc-editor/commit/f8ae93723170205a63aa0a4346c10eb769b95998))
- toggle-cursor-between-editor-and-title ([#179](https://github.com/seafileltd/sea-sdoc-editor/issues/179)) ([4d8acaf](https://github.com/seafileltd/sea-sdoc-editor/commit/4d8acafb0bd531b1d5eb15dd6f9602baf4d045e9))
- transfer exdraw smart link into whiteboard element ([#153](https://github.com/seafileltd/sea-sdoc-editor/issues/153)) ([09e12ab](https://github.com/seafileltd/sea-sdoc-editor/commit/09e12abc74d2b503316afe31a5fd2724705b86bb))
- transfer url to file link ([#175](https://github.com/seafileltd/sea-sdoc-editor/issues/175)) ([66ed379](https://github.com/seafileltd/sea-sdoc-editor/commit/66ed37966496ef1d2abee1775491a780d41def6a))
- update image viewer ([#146](https://github.com/seafileltd/sea-sdoc-editor/issues/146)) ([f204036](https://github.com/seafileltd/sea-sdoc-editor/commit/f204036939921130ef9c07ea78174bb96517a9c7))

### Performance Improvements

- optimize code ([495a816](https://github.com/seafileltd/sea-sdoc-editor/commit/495a8168b192276c4dba676b34be7ee17c3dadd2))
- optimize file-link interactive ([#162](https://github.com/seafileltd/sea-sdoc-editor/issues/162)) ([6d20eef](https://github.com/seafileltd/sea-sdoc-editor/commit/6d20eef81e53ca96d5841b9eb567ee764a23bbc1))
- update iconfont ([96ae051](https://github.com/seafileltd/sea-sdoc-editor/commit/96ae0512b7cdb634441dcc0439eb510bc207f888))

## [3.0.74](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.73...@seafile/sdoc-editor@3.0.74) (2026-01-28)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.73](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.72...@seafile/sdoc-editor@3.0.73) (2026-01-27)

### Bug Fixes

- optimize image icon ([#186](https://github.com/seafileltd/sea-sdoc-editor/issues/186)) ([95449c5](https://github.com/seafileltd/sea-sdoc-editor/commit/95449c58eee72318d9b7e674c1639f5ba920f2d7))

## [3.0.72](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.71...@seafile/sdoc-editor@3.0.72) (2026-01-26)

### Bug Fixes

- optimize css ([#185](https://github.com/seafileltd/sea-sdoc-editor/issues/185)) ([94cc6b6](https://github.com/seafileltd/sea-sdoc-editor/commit/94cc6b6eba2fdee16df16af76333041ebf74766d))

### Features

- add link page ([#183](https://github.com/seafileltd/sea-sdoc-editor/issues/183)) ([86d46a0](https://github.com/seafileltd/sea-sdoc-editor/commit/86d46a08acf6a42964d3ec7277c45f10bd3e40d6))

## [3.0.71](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.70...@seafile/sdoc-editor@3.0.71) (2026-01-21)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.70](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.69...@seafile/sdoc-editor@3.0.70) (2026-01-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.69](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.68...@seafile/sdoc-editor@3.0.69) (2026-01-19)

### Bug Fixes

- optimize multi column width ([#181](https://github.com/seafileltd/sea-sdoc-editor/issues/181)) ([95ab5b0](https://github.com/seafileltd/sea-sdoc-editor/commit/95ab5b07ba0ebf06e347391b864f109580213e5e))

## [3.0.68](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.67...@seafile/sdoc-editor@3.0.68) (2026-01-16)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.67](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.66...@seafile/sdoc-editor@3.0.67) (2026-01-16)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.66](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.65...@seafile/sdoc-editor@3.0.66) (2026-01-15)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.65](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.64...@seafile/sdoc-editor@3.0.65) (2026-01-15)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.64](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.63...@seafile/sdoc-editor@3.0.64) (2026-01-15)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.63](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.62...@seafile/sdoc-editor@3.0.63) (2026-01-15)

### Bug Fixes

- keep link style ([#180](https://github.com/seafileltd/sea-sdoc-editor/issues/180)) ([8bb133f](https://github.com/seafileltd/sea-sdoc-editor/commit/8bb133f32816c6a89d67b608a113c7eaa2725988))

### Features

- add shortcut key for sdoc link ([#177](https://github.com/seafileltd/sea-sdoc-editor/issues/177)) ([9975fe8](https://github.com/seafileltd/sea-sdoc-editor/commit/9975fe8ab14d59b23e5bac36245fd570b2d02ba7))
- toggle-cursor-between-editor-and-title ([#179](https://github.com/seafileltd/sea-sdoc-editor/issues/179)) ([4d8acaf](https://github.com/seafileltd/sea-sdoc-editor/commit/4d8acafb0bd531b1d5eb15dd6f9602baf4d045e9))
- transfer url to file link ([#175](https://github.com/seafileltd/sea-sdoc-editor/issues/175)) ([66ed379](https://github.com/seafileltd/sea-sdoc-editor/commit/66ed37966496ef1d2abee1775491a780d41def6a))

## [3.0.62](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.61...@seafile/sdoc-editor@3.0.62) (2026-01-15)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.61](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.60...@seafile/sdoc-editor@3.0.61) (2026-01-14)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.60](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.59...@seafile/sdoc-editor@3.0.60) (2026-01-14)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.59](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.58...@seafile/sdoc-editor@3.0.59) (2026-01-14)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.58](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.57...@seafile/sdoc-editor@3.0.58) (2026-01-14)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.57](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.56...@seafile/sdoc-editor@3.0.57) (2026-01-12)

### Bug Fixes

- resolve long title css ([#174](https://github.com/seafileltd/sea-sdoc-editor/issues/174)) ([5ba431f](https://github.com/seafileltd/sea-sdoc-editor/commit/5ba431fb93c1112d99a404f0653c6e1160232e0a))

## [3.0.56](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.55...@seafile/sdoc-editor@3.0.56) (2026-01-09)

### Performance Improvements

- optimize code ([495a816](https://github.com/seafileltd/sea-sdoc-editor/commit/495a8168b192276c4dba676b34be7ee17c3dadd2))

## [3.0.55](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.54...@seafile/sdoc-editor@3.0.55) (2026-01-09)

### Bug Fixes

- add wiki link ([#170](https://github.com/seafileltd/sea-sdoc-editor/issues/170)) ([2dfe1d5](https://github.com/seafileltd/sea-sdoc-editor/commit/2dfe1d583a7b0f4407cfb0c6f361e310885fa006))

### Features

- insert file view ([#173](https://github.com/seafileltd/sea-sdoc-editor/issues/173)) ([78acbe5](https://github.com/seafileltd/sea-sdoc-editor/commit/78acbe583a7a2d567497d24386611ee0946202ad))

## [3.0.54](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.53...@seafile/sdoc-editor@3.0.54) (2026-01-07)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.53](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.52...@seafile/sdoc-editor@3.0.53) (2026-01-07)

### Bug Fixes

- add shortcut key ([#169](https://github.com/seafileltd/sea-sdoc-editor/issues/169)) ([98cdf50](https://github.com/seafileltd/sea-sdoc-editor/commit/98cdf50102949db585562b67220db2530c9a7661))
- insert list text to check list ([#172](https://github.com/seafileltd/sea-sdoc-editor/issues/172)) ([97ed816](https://github.com/seafileltd/sea-sdoc-editor/commit/97ed81651676c6a3cb74debe0dc5d6004d5c4aaf))
- update list css ([#171](https://github.com/seafileltd/sea-sdoc-editor/issues/171)) ([ce26c33](https://github.com/seafileltd/sea-sdoc-editor/commit/ce26c335c367684c4cf45364e5f99299a634c27d))

## [3.0.52](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.51...@seafile/sdoc-editor@3.0.52) (2026-01-07)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.51](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.208...@seafile/sdoc-editor@3.0.51) (2026-01-06)

### Bug Fixes

- adjust menu order ([#152](https://github.com/seafileltd/sea-sdoc-editor/issues/152)) ([1e81261](https://github.com/seafileltd/sea-sdoc-editor/commit/1e8126163683ffe7dbfe64e153451e828939c43b))
- change diff view to revision update editor bug ([#167](https://github.com/seafileltd/sea-sdoc-editor/issues/167)) ([ee10131](https://github.com/seafileltd/sea-sdoc-editor/commit/ee1013125eefd57be04e9a34d16181d6fbe0a35e))
- collapse all initial selections to start point ([#149](https://github.com/seafileltd/sea-sdoc-editor/issues/149)) ([fa968bf](https://github.com/seafileltd/sea-sdoc-editor/commit/fa968bfc17caa4034a28316713220d36cd6057bf))
- directly show ai module when click side bar aio ([#161](https://github.com/seafileltd/sea-sdoc-editor/issues/161)) ([112810b](https://github.com/seafileltd/sea-sdoc-editor/commit/112810b9a01be57af5342bd3a5fdab53dbf82bc0))
- fix copy blockquote content into blockquote bug ([d1b7eb2](https://github.com/seafileltd/sea-sdoc-editor/commit/d1b7eb2f9d7440229d0294b7e083819b2dcda898))
- fix revision comment bug ([a2905c4](https://github.com/seafileltd/sea-sdoc-editor/commit/a2905c4806e330b8c1cb6f6dc5e6eb927ab0c9d9))
- optimize code ([#151](https://github.com/seafileltd/sea-sdoc-editor/issues/151)) ([449ff0a](https://github.com/seafileltd/sea-sdoc-editor/commit/449ff0aae276e1fe521d033384c3e841dfc2ebfc))
- optimize color ([f160d65](https://github.com/seafileltd/sea-sdoc-editor/commit/f160d656a87f84fb44d8891ba192816698aa7bb1))
- optimize css ([d2b6a0e](https://github.com/seafileltd/sea-sdoc-editor/commit/d2b6a0e742818dcba728b4f1d6f16e709cb159fe))
- optimize sdoc link ([58782e3](https://github.com/seafileltd/sea-sdoc-editor/commit/58782e37b3b973c68de284af60deed549fc2b633))
- optimize style ([#163](https://github.com/seafileltd/sea-sdoc-editor/issues/163)) ([d703082](https://github.com/seafileltd/sea-sdoc-editor/commit/d703082e9d67e5ecc37b0692e50156f1ad02df4f))
- optimize video cursor ([#165](https://github.com/seafileltd/sea-sdoc-editor/issues/165)) ([22cb724](https://github.com/seafileltd/sea-sdoc-editor/commit/22cb7249ce17fdb72610bd8c522dc55f8dfc2926))
- resolve ai module ([#168](https://github.com/seafileltd/sea-sdoc-editor/issues/168)) ([afd7d9d](https://github.com/seafileltd/sea-sdoc-editor/commit/afd7d9de8f9ee11e61770f1603aa4eacf3410be5))
- resolve list position ([#166](https://github.com/seafileltd/sea-sdoc-editor/issues/166)) ([5149d05](https://github.com/seafileltd/sea-sdoc-editor/commit/5149d05bdae10bb3df8dbba8c0adfb288487f4f3))
- show table size popver ([#148](https://github.com/seafileltd/sea-sdoc-editor/issues/148)) ([3bd7e32](https://github.com/seafileltd/sea-sdoc-editor/commit/3bd7e32ad51685e1dd77af202917e5b964eee21d))
- update color ([#164](https://github.com/seafileltd/sea-sdoc-editor/issues/164)) ([7f4c868](https://github.com/seafileltd/sea-sdoc-editor/commit/7f4c868c55ceb9db6425e5251683b9c0deb8b1d1))
- update translation ([ee726af](https://github.com/seafileltd/sea-sdoc-editor/commit/ee726afba0daff9fc8ff08dfef25d4a61e282f94))
- update version ([f2de7d4](https://github.com/seafileltd/sea-sdoc-editor/commit/f2de7d4eec551936cfe401add589f3fbe6e4d150))

### Features

- add file-view plugin ([0a3f2f2](https://github.com/seafileltd/sea-sdoc-editor/commit/0a3f2f2d9879861664d4b7334684f965c91c4eba))
- add rename func for file view ([#160](https://github.com/seafileltd/sea-sdoc-editor/issues/160)) ([b37eacc](https://github.com/seafileltd/sea-sdoc-editor/commit/b37eacc638cb9c471a8fea1110eef48d8c00db79))
- add resize feature for file-view ([#158](https://github.com/seafileltd/sea-sdoc-editor/issues/158)) ([010a0f4](https://github.com/seafileltd/sea-sdoc-editor/commit/010a0f41531dfee59ef1f81a348ec7477ca7a7aa))
- add resize for video ([#159](https://github.com/seafileltd/sea-sdoc-editor/issues/159)) ([eedfccf](https://github.com/seafileltd/sea-sdoc-editor/commit/eedfccf2de398daa054d4e6832ce1e5f3ff6dc5c))
- add select module ([82a1a7c](https://github.com/seafileltd/sea-sdoc-editor/commit/82a1a7c4b0e8ff323a00321c6d16a7f87f161cd8))
- add video link in wki ([58ec301](https://github.com/seafileltd/sea-sdoc-editor/commit/58ec301b68083d510ed735500f65f0126a90e074))
- insert video below blocks ([b729201](https://github.com/seafileltd/sea-sdoc-editor/commit/b729201fd9da6e99f94992f71f6571d1694023be))
- optimize code-block dragging ([cda6890](https://github.com/seafileltd/sea-sdoc-editor/commit/cda6890c7635e24149befd5753935362b30573bd))
- optimize drap rule ([cb38619](https://github.com/seafileltd/sea-sdoc-editor/commit/cb38619f84fcadcd5af77a0075687f368a3cffc0))
- optimize image ciewer ([#155](https://github.com/seafileltd/sea-sdoc-editor/issues/155)) ([3ccb6d8](https://github.com/seafileltd/sea-sdoc-editor/commit/3ccb6d8eb1e80a75cdf83ab79901586094f9c9fa))
- support dragging codeblock into list ([43d4f35](https://github.com/seafileltd/sea-sdoc-editor/commit/43d4f35791932d2ba42286ef6666f2597f9fc502))
- support list type in ai ([#154](https://github.com/seafileltd/sea-sdoc-editor/issues/154)) ([f8ae937](https://github.com/seafileltd/sea-sdoc-editor/commit/f8ae93723170205a63aa0a4346c10eb769b95998))
- transfer exdraw smart link into whiteboard element ([#153](https://github.com/seafileltd/sea-sdoc-editor/issues/153)) ([09e12ab](https://github.com/seafileltd/sea-sdoc-editor/commit/09e12abc74d2b503316afe31a5fd2724705b86bb))
- update image viewer ([#146](https://github.com/seafileltd/sea-sdoc-editor/issues/146)) ([f204036](https://github.com/seafileltd/sea-sdoc-editor/commit/f204036939921130ef9c07ea78174bb96517a9c7))

### Performance Improvements

- optimize file-link interactive ([#162](https://github.com/seafileltd/sea-sdoc-editor/issues/162)) ([6d20eef](https://github.com/seafileltd/sea-sdoc-editor/commit/6d20eef81e53ca96d5841b9eb567ee764a23bbc1))
- update iconfont ([96ae051](https://github.com/seafileltd/sea-sdoc-editor/commit/96ae0512b7cdb634441dcc0439eb510bc207f888))

## [3.0.50](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.49...@seafile/sdoc-editor@3.0.50) (2026-01-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.49](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.48...@seafile/sdoc-editor@3.0.49) (2026-01-04)

### Bug Fixes

- resolve ai module ([#168](https://github.com/seafileltd/sea-sdoc-editor/issues/168)) ([afd7d9d](https://github.com/seafileltd/sea-sdoc-editor/commit/afd7d9de8f9ee11e61770f1603aa4eacf3410be5))

## [3.0.48](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.47...@seafile/sdoc-editor@3.0.48) (2025-12-30)

### Bug Fixes

- change diff view to revision update editor bug ([#167](https://github.com/seafileltd/sea-sdoc-editor/issues/167)) ([ee10131](https://github.com/seafileltd/sea-sdoc-editor/commit/ee1013125eefd57be04e9a34d16181d6fbe0a35e))
- optimize video cursor ([#165](https://github.com/seafileltd/sea-sdoc-editor/issues/165)) ([22cb724](https://github.com/seafileltd/sea-sdoc-editor/commit/22cb7249ce17fdb72610bd8c522dc55f8dfc2926))
- resolve list position ([#166](https://github.com/seafileltd/sea-sdoc-editor/issues/166)) ([5149d05](https://github.com/seafileltd/sea-sdoc-editor/commit/5149d05bdae10bb3df8dbba8c0adfb288487f4f3))
- update version ([f2de7d4](https://github.com/seafileltd/sea-sdoc-editor/commit/f2de7d4eec551936cfe401add589f3fbe6e4d150))

## [3.0.47](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.46...@seafile/sdoc-editor@3.0.47) (2025-12-26)

### Bug Fixes

- optimize color ([f160d65](https://github.com/seafileltd/sea-sdoc-editor/commit/f160d656a87f84fb44d8891ba192816698aa7bb1))

## [3.0.46](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.45...@seafile/sdoc-editor@3.0.46) (2025-12-26)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.45](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.44...@seafile/sdoc-editor@3.0.45) (2025-12-26)

### Bug Fixes

- directly show ai module when click side bar aio ([#161](https://github.com/seafileltd/sea-sdoc-editor/issues/161)) ([112810b](https://github.com/seafileltd/sea-sdoc-editor/commit/112810b9a01be57af5342bd3a5fdab53dbf82bc0))

## [3.0.44](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.43...@seafile/sdoc-editor@3.0.44) (2025-12-25)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.43](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.42...@seafile/sdoc-editor@3.0.43) (2025-12-25)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.42](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.41...@seafile/sdoc-editor@3.0.42) (2025-12-25)

### Bug Fixes

- optimize style ([#163](https://github.com/seafileltd/sea-sdoc-editor/issues/163)) ([d703082](https://github.com/seafileltd/sea-sdoc-editor/commit/d703082e9d67e5ecc37b0692e50156f1ad02df4f))
- update color ([#164](https://github.com/seafileltd/sea-sdoc-editor/issues/164)) ([7f4c868](https://github.com/seafileltd/sea-sdoc-editor/commit/7f4c868c55ceb9db6425e5251683b9c0deb8b1d1))

## [3.0.41](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.40...@seafile/sdoc-editor@3.0.41) (2025-12-24)

### Bug Fixes

- update translation ([ee726af](https://github.com/seafileltd/sea-sdoc-editor/commit/ee726afba0daff9fc8ff08dfef25d4a61e282f94))

### Performance Improvements

- optimize file-link interactive ([#162](https://github.com/seafileltd/sea-sdoc-editor/issues/162)) ([6d20eef](https://github.com/seafileltd/sea-sdoc-editor/commit/6d20eef81e53ca96d5841b9eb567ee764a23bbc1))

## [3.0.40](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.39...@seafile/sdoc-editor@3.0.40) (2025-12-23)

### Features

- add rename func for file view ([#160](https://github.com/seafileltd/sea-sdoc-editor/issues/160)) ([b37eacc](https://github.com/seafileltd/sea-sdoc-editor/commit/b37eacc638cb9c471a8fea1110eef48d8c00db79))

## [3.0.39](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.38...@seafile/sdoc-editor@3.0.39) (2025-12-23)

### Features

- add resize for video ([#159](https://github.com/seafileltd/sea-sdoc-editor/issues/159)) ([eedfccf](https://github.com/seafileltd/sea-sdoc-editor/commit/eedfccf2de398daa054d4e6832ce1e5f3ff6dc5c))

## [3.0.38](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.37...@seafile/sdoc-editor@3.0.38) (2025-12-22)

### Features

- add resize feature for file-view ([#158](https://github.com/seafileltd/sea-sdoc-editor/issues/158)) ([010a0f4](https://github.com/seafileltd/sea-sdoc-editor/commit/010a0f41531dfee59ef1f81a348ec7477ca7a7aa))

## [3.0.37](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.36...@seafile/sdoc-editor@3.0.37) (2025-12-20)

### Features

- optimize image ciewer ([#155](https://github.com/seafileltd/sea-sdoc-editor/issues/155)) ([3ccb6d8](https://github.com/seafileltd/sea-sdoc-editor/commit/3ccb6d8eb1e80a75cdf83ab79901586094f9c9fa))

## [3.0.36](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.35...@seafile/sdoc-editor@3.0.36) (2025-12-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.35](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.34...@seafile/sdoc-editor@3.0.35) (2025-12-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.34](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.33...@seafile/sdoc-editor@3.0.34) (2025-12-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.33](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.32...@seafile/sdoc-editor@3.0.33) (2025-12-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.32](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.31...@seafile/sdoc-editor@3.0.32) (2025-12-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.31](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.30...@seafile/sdoc-editor@3.0.31) (2025-12-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.30](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.29...@seafile/sdoc-editor@3.0.30) (2025-12-19)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.29](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.28...@seafile/sdoc-editor@3.0.29) (2025-12-19)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.28](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.27...@seafile/sdoc-editor@3.0.28) (2025-12-19)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.27](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.26...@seafile/sdoc-editor@3.0.27) (2025-12-18)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.26](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.25...@seafile/sdoc-editor@3.0.26) (2025-12-18)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.25](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.24...@seafile/sdoc-editor@3.0.25) (2025-12-15)

### Features

- support list type in ai ([#154](https://github.com/seafileltd/sea-sdoc-editor/issues/154)) ([f8ae937](https://github.com/seafileltd/sea-sdoc-editor/commit/f8ae93723170205a63aa0a4346c10eb769b95998))

## [3.0.24](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.23...@seafile/sdoc-editor@3.0.24) (2025-12-12)

### Bug Fixes

- adjust menu order ([#152](https://github.com/seafileltd/sea-sdoc-editor/issues/152)) ([1e81261](https://github.com/seafileltd/sea-sdoc-editor/commit/1e8126163683ffe7dbfe64e153451e828939c43b))

### Features

- transfer exdraw smart link into whiteboard element ([#153](https://github.com/seafileltd/sea-sdoc-editor/issues/153)) ([09e12ab](https://github.com/seafileltd/sea-sdoc-editor/commit/09e12abc74d2b503316afe31a5fd2724705b86bb))

## [3.0.23](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.22...@seafile/sdoc-editor@3.0.23) (2025-12-10)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.22](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.21...@seafile/sdoc-editor@3.0.22) (2025-12-10)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.21](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.20...@seafile/sdoc-editor@3.0.21) (2025-12-09)

### Bug Fixes

- optimize code ([#151](https://github.com/seafileltd/sea-sdoc-editor/issues/151)) ([449ff0a](https://github.com/seafileltd/sea-sdoc-editor/commit/449ff0aae276e1fe521d033384c3e841dfc2ebfc))

## [3.0.20](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.19...@seafile/sdoc-editor@3.0.20) (2025-12-09)

### Bug Fixes

- collapse all initial selections to start point ([#149](https://github.com/seafileltd/sea-sdoc-editor/issues/149)) ([fa968bf](https://github.com/seafileltd/sea-sdoc-editor/commit/fa968bfc17caa4034a28316713220d36cd6057bf))

## [3.0.19](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.18...@seafile/sdoc-editor@3.0.19) (2025-12-06)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.18](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.17...@seafile/sdoc-editor@3.0.18) (2025-12-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.17](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.16...@seafile/sdoc-editor@3.0.17) (2025-12-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.16](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.15...@seafile/sdoc-editor@3.0.16) (2025-12-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.15](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.14...@seafile/sdoc-editor@3.0.15) (2025-12-05)

### Bug Fixes

- show table size popver ([#148](https://github.com/seafileltd/sea-sdoc-editor/issues/148)) ([3bd7e32](https://github.com/seafileltd/sea-sdoc-editor/commit/3bd7e32ad51685e1dd77af202917e5b964eee21d))

## [3.0.14](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.13...@seafile/sdoc-editor@3.0.14) (2025-12-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.13](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.12...@seafile/sdoc-editor@3.0.13) (2025-12-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.12](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.11...@seafile/sdoc-editor@3.0.12) (2025-12-05)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.11](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.10...@seafile/sdoc-editor@3.0.11) (2025-12-04)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.10](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.9...@seafile/sdoc-editor@3.0.10) (2025-12-03)

### Performance Improvements

- update iconfont ([96ae051](https://github.com/seafileltd/sea-sdoc-editor/commit/96ae0512b7cdb634441dcc0439eb510bc207f888))

## [3.0.9](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.8...@seafile/sdoc-editor@3.0.9) (2025-12-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.8](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.7...@seafile/sdoc-editor@3.0.8) (2025-11-26)

### Bug Fixes

- optimize sdoc link ([58782e3](https://github.com/seafileltd/sea-sdoc-editor/commit/58782e37b3b973c68de284af60deed549fc2b633))

### Features

- update image viewer ([#146](https://github.com/seafileltd/sea-sdoc-editor/issues/146)) ([f204036](https://github.com/seafileltd/sea-sdoc-editor/commit/f204036939921130ef9c07ea78174bb96517a9c7))

## [3.0.7](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.6...@seafile/sdoc-editor@3.0.7) (2025-11-20)

**Note:** Version bump only for package @seafile/sdoc-editor

## [3.0.6](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.206...@seafile/sdoc-editor@3.0.6) (2025-11-19)

### Bug Fixes

- fix copy blockquote content into blockquote bug ([d1b7eb2](https://github.com/seafileltd/sea-sdoc-editor/commit/d1b7eb2f9d7440229d0294b7e083819b2dcda898))
- fix revision comment bug ([a2905c4](https://github.com/seafileltd/sea-sdoc-editor/commit/a2905c4806e330b8c1cb6f6dc5e6eb927ab0c9d9))
- optimize css ([d2b6a0e](https://github.com/seafileltd/sea-sdoc-editor/commit/d2b6a0e742818dcba728b4f1d6f16e709cb159fe))

### Features

- add file-view plugin ([0a3f2f2](https://github.com/seafileltd/sea-sdoc-editor/commit/0a3f2f2d9879861664d4b7334684f965c91c4eba))
- add select module ([82a1a7c](https://github.com/seafileltd/sea-sdoc-editor/commit/82a1a7c4b0e8ff323a00321c6d16a7f87f161cd8))
- add video link in wki ([58ec301](https://github.com/seafileltd/sea-sdoc-editor/commit/58ec301b68083d510ed735500f65f0126a90e074))
- insert video below blocks ([b729201](https://github.com/seafileltd/sea-sdoc-editor/commit/b729201fd9da6e99f94992f71f6571d1694023be))
- optimize code-block dragging ([cda6890](https://github.com/seafileltd/sea-sdoc-editor/commit/cda6890c7635e24149befd5753935362b30573bd))
- optimize drap rule ([cb38619](https://github.com/seafileltd/sea-sdoc-editor/commit/cb38619f84fcadcd5af77a0075687f368a3cffc0))
- support dragging codeblock into list ([43d4f35](https://github.com/seafileltd/sea-sdoc-editor/commit/43d4f35791932d2ba42286ef6666f2597f9fc502))

## [3.0.5](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.4...@seafile/sdoc-editor@3.0.5) (2025-11-18)

### Bug Fixes

- fix revision comment bug ([a2905c4](https://github.com/seafileltd/sea-sdoc-editor/commit/a2905c4806e330b8c1cb6f6dc5e6eb927ab0c9d9))
- optimize css ([d2b6a0e](https://github.com/seafileltd/sea-sdoc-editor/commit/d2b6a0e742818dcba728b4f1d6f16e709cb159fe))

## [3.0.4](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.205...@seafile/sdoc-editor@3.0.4) (2025-11-17)

### Bug Fixes

- fix copy blockquote content into blockquote bug ([d1b7eb2](https://github.com/seafileltd/sea-sdoc-editor/commit/d1b7eb2f9d7440229d0294b7e083819b2dcda898))

### Features

- add file-view plugin ([0a3f2f2](https://github.com/seafileltd/sea-sdoc-editor/commit/0a3f2f2d9879861664d4b7334684f965c91c4eba))
- add select module ([82a1a7c](https://github.com/seafileltd/sea-sdoc-editor/commit/82a1a7c4b0e8ff323a00321c6d16a7f87f161cd8))
- add video link in wki ([58ec301](https://github.com/seafileltd/sea-sdoc-editor/commit/58ec301b68083d510ed735500f65f0126a90e074))
- insert video below blocks ([b729201](https://github.com/seafileltd/sea-sdoc-editor/commit/b729201fd9da6e99f94992f71f6571d1694023be))
- optimize code-block dragging ([cda6890](https://github.com/seafileltd/sea-sdoc-editor/commit/cda6890c7635e24149befd5753935362b30573bd))
- optimize drap rule ([cb38619](https://github.com/seafileltd/sea-sdoc-editor/commit/cb38619f84fcadcd5af77a0075687f368a3cffc0))
- support dragging codeblock into list ([43d4f35](https://github.com/seafileltd/sea-sdoc-editor/commit/43d4f35791932d2ba42286ef6666f2597f9fc502))

## [3.0.3](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.2...@seafile/sdoc-editor@3.0.3) (2025-11-17)

### Features

- optimize code-block dragging ([cda6890](https://github.com/seafileltd/sea-sdoc-editor/commit/cda6890c7635e24149befd5753935362b30573bd))
- optimize drap rule ([cb38619](https://github.com/seafileltd/sea-sdoc-editor/commit/cb38619f84fcadcd5af77a0075687f368a3cffc0))
- support dragging codeblock into list ([43d4f35](https://github.com/seafileltd/sea-sdoc-editor/commit/43d4f35791932d2ba42286ef6666f2597f9fc502))

## [3.0.2](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@3.0.1...@seafile/sdoc-editor@3.0.2) (2025-11-14)

### Features

- add file-view plugin ([0a3f2f2](https://github.com/seafileltd/sea-sdoc-editor/commit/0a3f2f2d9879861664d4b7334684f965c91c4eba))
- add select module ([82a1a7c](https://github.com/seafileltd/sea-sdoc-editor/commit/82a1a7c4b0e8ff323a00321c6d16a7f87f161cd8))

## [3.0.1](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.204...@seafile/sdoc-editor@3.0.1) (2025-11-13)

### Bug Fixes

- fix copy blockquote content into blockquote bug ([d1b7eb2](https://github.com/seafileltd/sea-sdoc-editor/commit/d1b7eb2f9d7440229d0294b7e083819b2dcda898))

### Features

- add video link in wki ([58ec301](https://github.com/seafileltd/sea-sdoc-editor/commit/58ec301b68083d510ed735500f65f0126a90e074))
- insert video below blocks ([b729201](https://github.com/seafileltd/sea-sdoc-editor/commit/b729201fd9da6e99f94992f71f6571d1694023be))

# [3.0.0](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.201...@seafile/sdoc-editor@3.0.0) (2025-11-03)

**Note:** Version bump only for package @seafile/sdoc-editor

### Features

- add video link in wki ([58ec301](https://github.com/seafileltd/sea-sdoc-editor/commit/58ec301b68083d510ed735500f65f0126a90e074))
- insert video below blocks ([b729201](https://github.com/seafileltd/sea-sdoc-editor/commit/b729201fd9da6e99f94992f71f6571d1694023be))

## [2.0.212](https://github.com/haiwen/seadoc-editor/compare/%40seafile%2Fsdoc-editor%402.0.211...%40seafile%2Fsdoc-editor%402.0.212) (2026-11-19)

### Bug Fixes

- handle socket expiry and sync failures in 2.0 ([#356](https://github.com/haiwen/seadoc-editor/issues/356)) ([c742152](https://github.com/haiwen/seadoc-editor/commit/c742152001f3a1c32620e35e28207cccbe2fd68f))

## [2.0.211](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.210...@seafile/sdoc-editor@2.0.211) (2026-01-31)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.210](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.209...@seafile/sdoc-editor@2.0.210) (2026-01-31)

### Performance Improvements

- optimize code ([#189](https://github.com/seafileltd/sea-sdoc-editor/issues/189)) ([063f17d](https://github.com/seafileltd/sea-sdoc-editor/commit/063f17dbe46011a224d4459fb8d05ba7de395368))

## [2.0.209](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.208...@seafile/sdoc-editor@2.0.209) (2026-01-31)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.208](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.207...@seafile/sdoc-editor@2.0.208) (2026-01-06)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.207](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.206...@seafile/sdoc-editor@2.0.207) (2026-01-06)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.206](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.205...@seafile/sdoc-editor@2.0.206) (2025-11-19)

### Bug Fixes

- fix mobile sync bug ([63d3b48](https://github.com/seafileltd/sea-sdoc-editor/commit/63d3b488a730e901b7358abfb84f72a6ba169588))

## [2.0.205](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.204...@seafile/sdoc-editor@2.0.205) (2025-11-17)

### Features

- update mobile toolbar ([d4b4910](https://github.com/seafileltd/sea-sdoc-editor/commit/d4b49104facb51149af0ea4e2ed34de9ab9d06a0))

## [2.0.204](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.203...@seafile/sdoc-editor@2.0.204) (2025-11-08)

### Features

- optimize header syle in link ([b7ca1e8](https://github.com/seafileltd/sea-sdoc-editor/commit/b7ca1e801a826a4fb2ce9fb4a295f3d635a5888e))

## [2.0.203](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.202...@seafile/sdoc-editor@2.0.203) (2025-11-04)

### Bug Fixes

- update sdoc preview syle ([d9c51a3](https://github.com/seafileltd/sea-sdoc-editor/commit/d9c51a34011e2c58ec61a3e336092605536a4166))

## [2.0.202](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.200...@seafile/sdoc-editor@2.0.202) (2025-11-04)

### Bug Fixes

- show image slection in link ([8a7dcf8](https://github.com/seafileltd/sea-sdoc-editor/commit/8a7dcf8d40482858a71c20e5d6b492063dff21dd))
- update file link style ([930c4d2](https://github.com/seafileltd/sea-sdoc-editor/commit/930c4d2adfdefdb4d2c218c706a9093e0b4b485e))

## [2.0.201](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.200...@seafile/sdoc-editor@2.0.201) (2025-11-04)

### Bug Fixes

- show image slection in link ([8a7dcf8](https://github.com/seafileltd/sea-sdoc-editor/commit/8a7dcf8d40482858a71c20e5d6b492063dff21dd))
- update file link style ([930c4d2](https://github.com/seafileltd/sea-sdoc-editor/commit/930c4d2adfdefdb4d2c218c706a9093e0b4b485e))

## [2.0.200](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.199...@seafile/sdoc-editor@2.0.200) (2025-10-29)

### Bug Fixes

- resolve link style ([4eab3e0](https://github.com/seafileltd/sea-sdoc-editor/commit/4eab3e04aa46313816b68712703e3c3c17b17202))
- resolve updated link title ([ae6f502](https://github.com/seafileltd/sea-sdoc-editor/commit/ae6f502f9ccdc8c3207bb26d51fd051d34f9b7bc))
- resolve updated link title ([a950bb9](https://github.com/seafileltd/sea-sdoc-editor/commit/a950bb93124aaa5cc8f8558dc0f9c1e38b560c6a))

## [2.0.199](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.198...@seafile/sdoc-editor@2.0.199) (2025-10-27)

### Bug Fixes

- make block image unselected ([c29a1fc](https://github.com/seafileltd/sea-sdoc-editor/commit/c29a1fcf1d489e9e09eada121aaa412b15d9b563))

## [2.0.198](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.197...@seafile/sdoc-editor@2.0.198) (2025-10-25)

### Bug Fixes

- fix paste pdf content into sdoc bug ([621a419](https://github.com/seafileltd/sea-sdoc-editor/commit/621a419fee8cdbb9db3426864bba55e6ff8b3dba))
- make link and image uneditable in preview and presentation view ([5fca947](https://github.com/seafileltd/sea-sdoc-editor/commit/5fca947a977b3a0c7e49c58ad0ec9f3533f4353d))
- resolve link style ([aba961e](https://github.com/seafileltd/sea-sdoc-editor/commit/aba961e583d2d75adc8a60cefc3262110c1958d0))

## [2.0.197](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.196...@seafile/sdoc-editor@2.0.197) (2025-10-24)

### Bug Fixes

- fix copy image into blockquote bug ([0691f88](https://github.com/seafileltd/sea-sdoc-editor/commit/0691f88afcebff801891e3a1a7e381dd65429713))
- fix hotkey bug ([6416ace](https://github.com/seafileltd/sea-sdoc-editor/commit/6416aceba5197f984e2373b0f3334b61e6644a3d))
- update whiteboard hover menu position ([a4817be](https://github.com/seafileltd/sea-sdoc-editor/commit/a4817be9437dea442ec5c8ba019d9774b4a1b62f))

## [2.0.196](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.195...@seafile/sdoc-editor@2.0.196) (2025-10-23)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.195](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.194...@seafile/sdoc-editor@2.0.195) (2025-10-23)

### Bug Fixes

- remove 'Comment filter' ([#116](https://github.com/seafileltd/sea-sdoc-editor/issues/116)) ([88a5b6b](https://github.com/seafileltd/sea-sdoc-editor/commit/88a5b6b6fad4c85acd1c09a694ec8af375c24661))

## [2.0.194](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.193...@seafile/sdoc-editor@2.0.194) (2025-10-23)

### Bug Fixes

- optimize drag handerbar ([8083433](https://github.com/seafileltd/sea-sdoc-editor/commit/8083433ed7adc9cce53310ef21743ade2854d5d0))
- optimize video link ([57887f1](https://github.com/seafileltd/sea-sdoc-editor/commit/57887f128fc5e7d6a55e087d108f86d8982cd8ad))

## [2.0.193](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.192...@seafile/sdoc-editor@2.0.193) (2025-10-22)

### Bug Fixes

- drag element bug in wiki ([0dfbe91](https://github.com/seafileltd/sea-sdoc-editor/commit/0dfbe9171a4983bce5c65610ddb48f4b75d9314e))

## [2.0.192](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.191...@seafile/sdoc-editor@2.0.192) (2025-10-22)

### Features

- add video hover menu ([3c90be2](https://github.com/seafileltd/sea-sdoc-editor/commit/3c90be2de948a79f9e71f0d88cff2e52c96bb1a1))

## [2.0.191](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.190...@seafile/sdoc-editor@2.0.191) (2025-10-21)

### Bug Fixes

- cancel selecting default first one ([bdf3246](https://github.com/seafileltd/sea-sdoc-editor/commit/bdf32460182e9fbff78915d6402e94537544f857))

### Features

- add wiki preview ([bb6fe67](https://github.com/seafileltd/sea-sdoc-editor/commit/bb6fe67eafb787280a8b52640639a2f9fa03f6c0))
- optimize code ([1c7e3c0](https://github.com/seafileltd/sea-sdoc-editor/commit/1c7e3c0575fd4b01c9e8b9073db348e993bb21c1))

## [2.0.190](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.189...@seafile/sdoc-editor@2.0.190) (2025-10-17)

### Bug Fixes

- cancal highlight by dom search ([211bb34](https://github.com/seafileltd/sea-sdoc-editor/commit/211bb34a899c4d7360e1aaa0851e106e6de2a088))

## [2.0.189](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.188...@seafile/sdoc-editor@2.0.189) (2025-10-17)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.188](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.187...@seafile/sdoc-editor@2.0.188) (2025-10-16)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.187](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.186...@seafile/sdoc-editor@2.0.187) (2025-10-14)

### Bug Fixes

- change file mtime ([368ce92](https://github.com/seafileltd/sea-sdoc-editor/commit/368ce9295e080d52211fcb0981308f78118823d9))

## [2.0.186](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.185...@seafile/sdoc-editor@2.0.186) (2025-10-14)

### Bug Fixes

- optimize date ([d7ffe50](https://github.com/seafileltd/sea-sdoc-editor/commit/d7ffe50b65f370f572c3fe00b4a892ee1b1f1716))
- optimize file select component ([4ec3361](https://github.com/seafileltd/sea-sdoc-editor/commit/4ec336161864f16ac9e91d51f19211d7b78b71c0))

## [2.0.185](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.184...@seafile/sdoc-editor@2.0.185) (2025-10-14)

### Bug Fixes

- update link style ([a04a6ca](https://github.com/seafileltd/sea-sdoc-editor/commit/a04a6ca99de63f6687be93a679ebbf910393b257))
- update link style ([a40819d](https://github.com/seafileltd/sea-sdoc-editor/commit/a40819dab9aeac564595bcdec47fc988239d56fb))

## [2.0.184](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.183...@seafile/sdoc-editor@2.0.184) (2025-10-14)

### Bug Fixes

- optimize blockquote border ([6794c50](https://github.com/seafileltd/sea-sdoc-editor/commit/6794c50c69296df8ce90c16d1c02f17d4055a94d))
- optimize external link style ([737f1b1](https://github.com/seafileltd/sea-sdoc-editor/commit/737f1b1b4367f68ac669fbdbecdd86aa95b62036))

## [2.0.183](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.182...@seafile/sdoc-editor@2.0.183) (2025-10-11)

### Bug Fixes

- optimize code ([269bfe0](https://github.com/seafileltd/sea-sdoc-editor/commit/269bfe068d083295cb7ce6be2e0c9a774fc143f4))

### Features

- add dependences ([f44b481](https://github.com/seafileltd/sea-sdoc-editor/commit/f44b4817c4915aab8896d0460ede412ef615f0ef))
- add file list view ([e7f0906](https://github.com/seafileltd/sea-sdoc-editor/commit/e7f0906cabb9fa7207996e238df4276ac244b6a5))
- add toggle view setup ([b0a5b23](https://github.com/seafileltd/sea-sdoc-editor/commit/b0a5b23d4d053110e78927eaa55261843b8b25a0))
- optimize comment header ([#100](https://github.com/seafileltd/sea-sdoc-editor/issues/100)) ([c5744d2](https://github.com/seafileltd/sea-sdoc-editor/commit/c5744d2b4a2652415f3fd80b31d74c96c8f82955))
- update code ([cbf318e](https://github.com/seafileltd/sea-sdoc-editor/commit/cbf318ed2661e1429339bf9d538683e6aa0c9e95))
- update code ([6af4628](https://github.com/seafileltd/sea-sdoc-editor/commit/6af4628503b478b395460a62ec55f589c55af028))
- update file tree style ([77211de](https://github.com/seafileltd/sea-sdoc-editor/commit/77211dea826ebe8cebf20db54526914b4cfa8043))
- update import ([d4e7127](https://github.com/seafileltd/sea-sdoc-editor/commit/d4e7127590a706e1d5265a24fc021dc3ebb86afb))
- update import ([8b607eb](https://github.com/seafileltd/sea-sdoc-editor/commit/8b607eb7192c9451cb9211dc0b143b55bb308641))

## [2.0.182](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.181...@seafile/sdoc-editor@2.0.182) (2025-10-11)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.181](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.180...@seafile/sdoc-editor@2.0.181) (2025-09-26)

### Features

- add internal link ([45dc539](https://github.com/seafileltd/sea-sdoc-editor/commit/45dc5397818614be852314ab573444c2565d2e0f))
- update code ([a55745e](https://github.com/seafileltd/sea-sdoc-editor/commit/a55745e2ac292dc2a1dcc3c7c87dc6f187366d84))
- update frame height ([b9b057f](https://github.com/seafileltd/sea-sdoc-editor/commit/b9b057f18b679dbe3eb390565b927c80fd46efd6))
- update image style ([87fa9d0](https://github.com/seafileltd/sea-sdoc-editor/commit/87fa9d0d4113e9b5e67060aa4dd7e90c31349e8b))
- update link component style ([106375c](https://github.com/seafileltd/sea-sdoc-editor/commit/106375cd354ebf91a09108e0dfc26042db5b35f5))
- update link node ([1346935](https://github.com/seafileltd/sea-sdoc-editor/commit/1346935ca5fc11525e9d8b37861d4a7e2ee24e2e))
- update link test ([a919e36](https://github.com/seafileltd/sea-sdoc-editor/commit/a919e36d1c9ee3ee8147172cb35c892e6186d9f3))
- update link test ([3814ceb](https://github.com/seafileltd/sea-sdoc-editor/commit/3814ceb776d6e4e262f1524a0be37ec10b892764))
- update link test ([9e66ecb](https://github.com/seafileltd/sea-sdoc-editor/commit/9e66ecb8f73f534c4b48e2993b2faf55d5bf4f3a))
- update link test ([65f3d21](https://github.com/seafileltd/sea-sdoc-editor/commit/65f3d211db9f1909de72238678604f1c8be1d4b0))
- update link test ([bcb1183](https://github.com/seafileltd/sea-sdoc-editor/commit/bcb1183161c0c065c42e11908c18a3abe898fa91))
- update link test ([4cce834](https://github.com/seafileltd/sea-sdoc-editor/commit/4cce83419d5479f4ad350b061daf331bcd5999a1))
- update node iterate ([a9bbd36](https://github.com/seafileltd/sea-sdoc-editor/commit/a9bbd36cd1016eed935c5556a5c6aab37e7c05ee))

## [2.0.180](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.179...@seafile/sdoc-editor@2.0.180) (2025-09-23)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.179](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.178...@seafile/sdoc-editor@2.0.179) (2025-09-22)

### Bug Fixes

- fix deleteBackward bug ([aaee06d](https://github.com/seafileltd/sea-sdoc-editor/commit/aaee06d8a3d5a9abbe90538125c32cb9f9d1b1a4))

## [2.0.178](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.177...@seafile/sdoc-editor@2.0.178) (2025-09-19)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.177](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.176...@seafile/sdoc-editor@2.0.177) (2025-09-18)

### Bug Fixes

- resolve comment box misplaced while collabroation ([35b5b19](https://github.com/seafileltd/sea-sdoc-editor/commit/35b5b190c35dfb79a7daef5015c49b52bc54ffcd))

### Features

- update whiteboard fullscreen ([173845f](https://github.com/seafileltd/sea-sdoc-editor/commit/173845fa32405786820e518aec166f5a78ce6f58))

## [2.0.176](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.175...@seafile/sdoc-editor@2.0.176) (2025-09-16)

### Features

- open current dir by default ([c83a55a](https://github.com/seafileltd/sea-sdoc-editor/commit/c83a55a1bda5d1bf72818bb14790c427fc743a07))

## [2.0.175](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.174...@seafile/sdoc-editor@2.0.175) (2025-09-15)

### Bug Fixes

- fix safari interactive bug ([5577033](https://github.com/seafileltd/sea-sdoc-editor/commit/55770333d5b72b37a12844400861d2850ed0a731))

## [2.0.174](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.173...@seafile/sdoc-editor@2.0.174) (2025-09-15)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.173](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.172...@seafile/sdoc-editor@2.0.173) (2025-09-15)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.172](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.171...@seafile/sdoc-editor@2.0.172) (2025-09-15)

### Bug Fixes

- fix comment interactive bug ([4630c0c](https://github.com/seafileltd/sea-sdoc-editor/commit/4630c0cfa0cca76341c052b3ec5afc9b3a2df602))

## [2.0.171](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.170...@seafile/sdoc-editor@2.0.171) (2025-09-15)

### Bug Fixes

- fix image full screen bug ([1ac62e2](https://github.com/seafileltd/sea-sdoc-editor/commit/1ac62e2f5b2304583af8e52093dce27ca74cc2da))

## [2.0.170](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.169...@seafile/sdoc-editor@2.0.170) (2025-09-13)

### Bug Fixes

- fix image caption bug ([8fc1c96](https://github.com/seafileltd/sea-sdoc-editor/commit/8fc1c96f33c3413de69d280e9f15af492b134f19))

## [2.0.169](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.168...@seafile/sdoc-editor@2.0.169) (2025-09-13)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.168](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.167...@seafile/sdoc-editor@2.0.168) (2025-09-13)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.167](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.166...@seafile/sdoc-editor@2.0.167) (2025-09-12)

### Bug Fixes

- fix header owner image bug ([dd59824](https://github.com/seafileltd/sea-sdoc-editor/commit/dd59824ba6417479f48c830993cc966c63b513f8))

## [2.0.166](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.165...@seafile/sdoc-editor@2.0.166) (2025-09-11)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.165](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.164...@seafile/sdoc-editor@2.0.165) (2025-09-11)

### Bug Fixes

- copied list insert bug ([9032647](https://github.com/seafileltd/sea-sdoc-editor/commit/90326479c7a0326d71e027606757badfc399dd05))

### Features

- link element interaction ([c57e4a1](https://github.com/seafileltd/sea-sdoc-editor/commit/c57e4a1ed19d62ac1341b42908f9f11bf12a5d79))

## [2.0.164](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.163...@seafile/sdoc-editor@2.0.164) (2025-09-10)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.163](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.162...@seafile/sdoc-editor@2.0.163) (2025-09-09)

### Bug Fixes

- fix delete backwrad bug at list start position ([f055e23](https://github.com/seafileltd/sea-sdoc-editor/commit/f055e23cb7a81f19507a43659e718961e24f2172))

## [2.0.162](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.161...@seafile/sdoc-editor@2.0.162) (2025-09-09)

### Bug Fixes

- fix paste list into sdoc bug ([2b631bb](https://github.com/seafileltd/sea-sdoc-editor/commit/2b631bb01a5f902ec092e6468425cac4839f4b0b))

## [2.0.161](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.160...@seafile/sdoc-editor@2.0.161) (2025-09-09)

### Bug Fixes

- fix copy list bug ([c657ae4](https://github.com/seafileltd/sea-sdoc-editor/commit/c657ae482f4ca9d9db166ca0e86bb922372b3359))

## [2.0.160](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.159...@seafile/sdoc-editor@2.0.160) (2025-09-05)

### Bug Fixes

- fix timeout bug ([4f70d0a](https://github.com/seafileltd/sea-sdoc-editor/commit/4f70d0a8f1d1f36238a2f3ec30644a545ccf0b53))

## [2.0.159](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.158...@seafile/sdoc-editor@2.0.159) (2025-09-05)

### Bug Fixes

- fix upload many image bug ([3140995](https://github.com/seafileltd/sea-sdoc-editor/commit/3140995cea833ad5410823a2ec24af3f61c1a75e))

## [2.0.158](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.157...@seafile/sdoc-editor@2.0.158) (2025-09-04)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.157](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.156...@seafile/sdoc-editor@2.0.157) (2025-09-03)

### Bug Fixes

- adjust helper ([3434052](https://github.com/seafileltd/sea-sdoc-editor/commit/3434052c95aa5f68c4c27907dccb407f58df3bd1))
- resolve image and video url ([224b577](https://github.com/seafileltd/sea-sdoc-editor/commit/224b5778176bfe383db3d762be6f6c93a98ba429))
- resolve image and video url in preview ([3be7996](https://github.com/seafileltd/sea-sdoc-editor/commit/3be799634235dfbc5a448f43a0685dc136638897))
- resolve sdoc link file preview ([876a0a7](https://github.com/seafileltd/sea-sdoc-editor/commit/876a0a7367c348925bbcbb75e8ac1030ace3a991))
- resolve style ([4b41db4](https://github.com/seafileltd/sea-sdoc-editor/commit/4b41db406b82805ec3988a3f36c8ec03957250cb))
- update translation ([27bedfc](https://github.com/seafileltd/sea-sdoc-editor/commit/27bedfcaf1b5d7e3977b79fad4a629a351c94938))
- update translation ([30ae4c3](https://github.com/seafileltd/sea-sdoc-editor/commit/30ae4c34959fe82c26343e3a50c1b0881f2e5765))

## [2.0.156](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.155...@seafile/sdoc-editor@2.0.156) (2025-09-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.155](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.154...@seafile/sdoc-editor@2.0.155) (2025-09-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.154](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.153...@seafile/sdoc-editor@2.0.154) (2025-09-01)

### Bug Fixes

- fix copy md image to sdoc bug ([ed06476](https://github.com/seafileltd/sea-sdoc-editor/commit/ed06476fec46557c9c229e4fa96ac1047a752d5c))

## [2.0.153](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.152...@seafile/sdoc-editor@2.0.153) (2025-09-01)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.152](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.151...@seafile/sdoc-editor@2.0.152) (2025-09-01)

### Bug Fixes

- esc can not close select file dialog bug ([39ad5b2](https://github.com/seafileltd/sea-sdoc-editor/commit/39ad5b2544ef0b301f8bc313b9bb0f1dffc9f9c3))

## [2.0.151](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.150...@seafile/sdoc-editor@2.0.151) (2025-09-01)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.150](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.149...@seafile/sdoc-editor@2.0.150) (2025-08-30)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.149](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.148...@seafile/sdoc-editor@2.0.149) (2025-08-30)

### Bug Fixes

- wiki page hover bug ([c593153](https://github.com/seafileltd/sea-sdoc-editor/commit/c5931530d29d5a0d32dca5d48c746c774c37f6a0))

## [2.0.148](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.147...@seafile/sdoc-editor@2.0.148) (2025-08-30)

### Bug Fixes

- fix wiki bug ([71f192d](https://github.com/seafileltd/sea-sdoc-editor/commit/71f192d0d31af108cae5d3e62469e1ef0ea3373b))

## [2.0.147](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.146...@seafile/sdoc-editor@2.0.147) (2025-08-28)

### Bug Fixes

- arrowUp after image bug ([ef20b17](https://github.com/seafileltd/sea-sdoc-editor/commit/ef20b17c930fbf7a0c9c9aeede33f603b6fcbd04))
- close hover menu ([f0053d4](https://github.com/seafileltd/sea-sdoc-editor/commit/f0053d49ec510195bc96b025758435adb7784a64))
- optimize code ([08ffa3a](https://github.com/seafileltd/sea-sdoc-editor/commit/08ffa3a63b50b7ec5dc6b51000bb47c2233782c6))
- resolve hover menu postion in big screen ([e273084](https://github.com/seafileltd/sea-sdoc-editor/commit/e273084cb3eb58ede0a641cfcc0b58d2d8ce92fd))
- **test:** resolve test bug ([1b90384](https://github.com/seafileltd/sea-sdoc-editor/commit/1b90384dab0657fd74e1d94a8d91a9bfd2eb240c))

### Features

- add get filecontent api ([f9492b8](https://github.com/seafileltd/sea-sdoc-editor/commit/f9492b830778774991f2037a238cee827dba112e))
- close outline when open sdoc file preview ([1751a97](https://github.com/seafileltd/sea-sdoc-editor/commit/1751a974b26c50d6411154aa484d50dd2d4ad71a))
- **file-preview:** add file preview for sdoc link ([0b9646a](https://github.com/seafileltd/sea-sdoc-editor/commit/0b9646ad54c59651fcaf99dd4000dbb68254572a))
- **test:** test ([8a5f542](https://github.com/seafileltd/sea-sdoc-editor/commit/8a5f542e79c4f4a90ccac3e5adafbecb08f6bd18))

## [2.0.146](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.145...@seafile/sdoc-editor@2.0.146) (2025-08-27)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.145](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.144...@seafile/sdoc-editor@2.0.145) (2025-08-26)

### Bug Fixes

- fix quick insert&translate bug ([81d12d0](https://github.com/seafileltd/sea-sdoc-editor/commit/81d12d0e582f10e3e4304a70acc1423ed7065b13))
- repair resove comment bug ([166ff62](https://github.com/seafileltd/sea-sdoc-editor/commit/166ff62adfd2d65dfde522e96262be8bd3881290))

## [2.0.144](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.143...@seafile/sdoc-editor@2.0.144) (2025-08-25)

### Bug Fixes

- fix blob enter bug ([eda639a](https://github.com/seafileltd/sea-sdoc-editor/commit/eda639ab36630a5a4fb159a42274efe027a0130b))
- insert link element problem ([6ffe44b](https://github.com/seafileltd/sea-sdoc-editor/commit/6ffe44b7be127dd873b50cc9eb52f9444119fea0))

## [2.0.143](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.142...@seafile/sdoc-editor@2.0.143) (2025-08-21)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.142](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.141...@seafile/sdoc-editor@2.0.142) (2025-08-21)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.141](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.140...@seafile/sdoc-editor@2.0.141) (2025-08-21)

### Bug Fixes

- print image bug ([1f02aa3](https://github.com/seafileltd/sea-sdoc-editor/commit/1f02aa33abca13c0c59699e0a5e870b40343903d))
- resolve bontext bar style ([5d0cbf0](https://github.com/seafileltd/sea-sdoc-editor/commit/5d0cbf0d72331922403b6bde2440d1f8aa45672e))
- resolve bontext bar style ([9566ce8](https://github.com/seafileltd/sea-sdoc-editor/commit/9566ce86b4ecee59de89f1e98fc14e062bc5c292))

## [2.0.140](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.139...@seafile/sdoc-editor@2.0.140) (2025-08-21)

### Features

- **comment:** refactor comment module ([4034610](https://github.com/seafileltd/sea-sdoc-editor/commit/4034610dc8c3b7e79a99947ffa913974461bf901))

## [2.0.139](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.138...@seafile/sdoc-editor@2.0.139) (2025-08-20)

### Bug Fixes

- resolve dropdown color ([ede3d65](https://github.com/seafileltd/sea-sdoc-editor/commit/ede3d65e3bdf1eafc8c2bbba2600b8084ec42806))
- wiki code bug ([b9f3c3f](https://github.com/seafileltd/sea-sdoc-editor/commit/b9f3c3fc809024b4429bdd873822a3c84ab14e47))

## [2.0.138](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.137...@seafile/sdoc-editor@2.0.138) (2025-08-19)

### Bug Fixes

- resolve hover menu color ([4191d08](https://github.com/seafileltd/sea-sdoc-editor/commit/4191d08bcf8ab0529881d660cb1efa71cbdb948f))

## [2.0.137](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.136...@seafile/sdoc-editor@2.0.137) (2025-08-19)

### Bug Fixes

- optimize code ([07592d5](https://github.com/seafileltd/sea-sdoc-editor/commit/07592d5eeacf3857abd4be38b3d045b98a8558b9))
- resolve chinese input method ([a8feca2](https://github.com/seafileltd/sea-sdoc-editor/commit/a8feca25029f0e7ab29e3c7bcca29c1bbcdccd76))

## [2.0.136](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.135...@seafile/sdoc-editor@2.0.136) (2025-08-15)

### Bug Fixes

- draw row bug ([f7e8072](https://github.com/seafileltd/sea-sdoc-editor/commit/f7e80726fdf9d49388f5dd5c51856fad0917d47f))

## [2.0.135](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.134...@seafile/sdoc-editor@2.0.135) (2025-08-14)

### Bug Fixes

- optimize code ([a38f2a4](https://github.com/seafileltd/sea-sdoc-editor/commit/a38f2a4eadbd508ef3bc6f9262fd6f78add855e9))
- optimize code ([09896d5](https://github.com/seafileltd/sea-sdoc-editor/commit/09896d59c204bb3348221cd9aa1e7e281d88e945))

### Features

- add whiteboard hover menu ([fc63ad0](https://github.com/seafileltd/sea-sdoc-editor/commit/fc63ad0b83fe20b6b92746a44e019061c63c191d))
- **comment:** add comment in wiki ([014aa61](https://github.com/seafileltd/sea-sdoc-editor/commit/014aa61bdb875edd602e6df7731fae6b9ec4230d))

## [2.0.134](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.133...@seafile/sdoc-editor@2.0.134) (2025-08-10)

### Features

- keep the list style after AI translation ([2947c1f](https://github.com/seafileltd/sea-sdoc-editor/commit/2947c1f29b10f8c1348eae8002aedd358298ee42))

## [2.0.133](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.132...@seafile/sdoc-editor@2.0.133) (2025-08-07)

### Bug Fixes

- resolve translation ([799db86](https://github.com/seafileltd/sea-sdoc-editor/commit/799db86575b4eba12ef6ae849bf9ce53a5cae743))

## [2.0.132](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.131...@seafile/sdoc-editor@2.0.132) (2025-08-05)

### Bug Fixes

- **comment:** resolve auto scroll ([7aea5ee](https://github.com/seafileltd/sea-sdoc-editor/commit/7aea5eec4a719e7c7b31232708981c4eec1af983))

## [2.0.131](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.130...@seafile/sdoc-editor@2.0.131) (2025-08-04)

### Bug Fixes

- optimize code ([d1c45bd](https://github.com/seafileltd/sea-sdoc-editor/commit/d1c45bd7e92c87c795cbd034406ae46ae5b648c7))
- resolve object key ([3932df5](https://github.com/seafileltd/sea-sdoc-editor/commit/3932df50409fbaa21effd49b00636ae0bc977ace))
- resolve translation ([a2e5063](https://github.com/seafileltd/sea-sdoc-editor/commit/a2e5063e0f6dc73dbab3dcd8eebf4ceec0ab56da))

### Features

- add iframe ([1e0d53b](https://github.com/seafileltd/sea-sdoc-editor/commit/1e0d53b6543ad866092cfcdd749a69c410202bf9))
- add whiteboard elemet ([46a17b4](https://github.com/seafileltd/sea-sdoc-editor/commit/46a17b403db7948eee61c734c22bd32aabcfe65b))
- update translation ([33147ed](https://github.com/seafileltd/sea-sdoc-editor/commit/33147edf3d811716fb29c01e2025ed53d0ed66b8))

## [2.0.130](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.129...@seafile/sdoc-editor@2.0.130) (2025-08-04)

### Bug Fixes

- the last line of text is not fully displayed ([3d3d4a7](https://github.com/seafileltd/sea-sdoc-editor/commit/3d3d4a75d80b623fc1a678866aebc7e7593fecb8))

## [2.0.129](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.128...@seafile/sdoc-editor@2.0.129) (2025-07-31)

### Features

- **ai:** add french, italian, german translate ([fb50cf5](https://github.com/seafileltd/sea-sdoc-editor/commit/fb50cf581c54d879e7c0079b25a5093de901879e))
- comment box blocks the editor ([dc001c3](https://github.com/seafileltd/sea-sdoc-editor/commit/dc001c3de6c6691e61ff8217f910e8934c6f1351))

## [2.0.128](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.127...@seafile/sdoc-editor@2.0.128) (2025-07-29)

### Bug Fixes

- reconnect ping timeout bug ([9127d5d](https://github.com/seafileltd/sea-sdoc-editor/commit/9127d5ddf758714047639ceb30db9c0d7d5a241d))

## [2.0.127](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.126...@seafile/sdoc-editor@2.0.127) (2025-07-28)

### Bug Fixes

- resolve selected content tansfer style ([65c5ec8](https://github.com/seafileltd/sea-sdoc-editor/commit/65c5ec860c088b040663756a15d07ec8c3e7acfb))
- **slash:** resolve compatible browers ([6fa2a02](https://github.com/seafileltd/sea-sdoc-editor/commit/6fa2a02d94c628641fe881f6516fea265098d276))

### Features

- feat link element cursor ([ca7b9d5](https://github.com/seafileltd/sea-sdoc-editor/commit/ca7b9d5d0187de2e7e00c924b1d9be96c6e8eaa9))
- real-time comment ([7dd36bd](https://github.com/seafileltd/sea-sdoc-editor/commit/7dd36bd2816b7d06de84670c453563cd46b70250))

## [2.0.126](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.125...@seafile/sdoc-editor@2.0.126) (2025-07-23)

### Bug Fixes

- arrow-left & arrow-right bug ([e92768e](https://github.com/seafileltd/sea-sdoc-editor/commit/e92768e437bd274c1232946ddf0a7e32c2d887cd))

## [2.0.125](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.124...@seafile/sdoc-editor@2.0.125) (2025-07-22)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.124](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.123...@seafile/sdoc-editor@2.0.124) (2025-07-19)

### Bug Fixes

- fix sync image bug by copy imag from different repo sdoc ([03a8206](https://github.com/seafileltd/sea-sdoc-editor/commit/03a8206ea2de02b5ceafb8fa42b9a0040704566d))

### Features

- mark comment as read ([09bc281](https://github.com/seafileltd/sea-sdoc-editor/commit/09bc281274a90e6694c117f2fe8f456c94aa7243))

## [2.0.123](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.122...@seafile/sdoc-editor@2.0.123) (2025-07-18)

### Bug Fixes

- fix copy image bug ([978e64f](https://github.com/seafileltd/sea-sdoc-editor/commit/978e64f853ba10f9a1c370130267e66423fdd234))

## [2.0.122](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.121...@seafile/sdoc-editor@2.0.122) (2025-07-17)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.121](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.120...@seafile/sdoc-editor@2.0.121) (2025-07-17)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.120](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.119...@seafile/sdoc-editor@2.0.120) (2025-07-17)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.119](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.118...@seafile/sdoc-editor@2.0.119) (2025-07-17)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.118](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.117...@seafile/sdoc-editor@2.0.118) (2025-07-16)

### Bug Fixes

- sync scroll bug ([37b35b9](https://github.com/seafileltd/sea-sdoc-editor/commit/37b35b9f5961c2c28322827c972ee65c7ba4e7f9))

## [2.0.117](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.116...@seafile/sdoc-editor@2.0.117) (2025-07-16)

### Bug Fixes

- update comment editor style ([07e65d8](https://github.com/seafileltd/sea-sdoc-editor/commit/07e65d8de3eb54c56f246d5f3943542254165736))

## [2.0.116](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.115...@seafile/sdoc-editor@2.0.116) (2025-07-16)

### Features

- add share link editor ([719d8de](https://github.com/seafileltd/sea-sdoc-editor/commit/719d8de238a375a9f9deb060c3a3a9f44733503e))
- ai translation ([1df73b5](https://github.com/seafileltd/sea-sdoc-editor/commit/1df73b5f2bdfaaab252599546a7929c495f10170))
- feat ai translation ([f406e69](https://github.com/seafileltd/sea-sdoc-editor/commit/f406e6966340a23b647b4bfb396f91cc59244bc3))
- feat ai translation about list ([f4f4e75](https://github.com/seafileltd/sea-sdoc-editor/commit/f4f4e751bb932d6da9afa4ccc519909a6cc54f9e))

## [2.0.115](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.114...@seafile/sdoc-editor@2.0.115) (2025-07-15)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.114](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.113...@seafile/sdoc-editor@2.0.114) (2025-07-11)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.113](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.112...@seafile/sdoc-editor@2.0.113) (2025-07-11)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.112](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.111...@seafile/sdoc-editor@2.0.112) (2025-07-11)

### Bug Fixes

- fix mobile login bug ([20fd15e](https://github.com/seafileltd/sea-sdoc-editor/commit/20fd15e0cd141e0f3e6a524ceb89db47cafa57d8))

## [2.0.111](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.110...@seafile/sdoc-editor@2.0.111) (2025-07-11)

### Bug Fixes

- fix mobile connect bug ([3ecf9fd](https://github.com/seafileltd/sea-sdoc-editor/commit/3ecf9fd3475f609312bc330ce6122e47a5964144))

## [2.0.110](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.109...@seafile/sdoc-editor@2.0.110) (2025-07-10)

### Bug Fixes

- update mobile mobile ([161fbb2](https://github.com/seafileltd/sea-sdoc-editor/commit/161fbb2faadec99a8d5a9e24e08b334920e39d81))

## [2.0.109](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.108...@seafile/sdoc-editor@2.0.109) (2025-07-10)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.108](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.107...@seafile/sdoc-editor@2.0.108) (2025-07-10)

### Features

- add tooltip ([6e3391e](https://github.com/seafileltd/sea-sdoc-editor/commit/6e3391eb23831507d9b2b5181fa4c8939782465c))

## [2.0.107](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.106...@seafile/sdoc-editor@2.0.107) (2025-07-09)

### Features

- wiki cursor is after the title ([8c0b363](https://github.com/seafileltd/sea-sdoc-editor/commit/8c0b363ebb7db50b70679a5e9b28d879179680e4))

## [2.0.106](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.105...@seafile/sdoc-editor@2.0.106) (2025-07-09)

### Bug Fixes

- color menu bug ([1137570](https://github.com/seafileltd/sea-sdoc-editor/commit/1137570334b55d933bd0fc9f914bcfdc2ac470e5))

## [2.0.105](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.104...@seafile/sdoc-editor@2.0.105) (2025-07-08)

### Bug Fixes

- fix sync image to another user bug ([9f13c65](https://github.com/seafileltd/sea-sdoc-editor/commit/9f13c6566157e2c8786c32e8f3025f29b5f58d0f))
- sync copy image bug ([eefb00a](https://github.com/seafileltd/sea-sdoc-editor/commit/eefb00ae5e4a78d86e42eca428312f518bdf9af5))

## [2.0.104](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.103...@seafile/sdoc-editor@2.0.104) (2025-07-07)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.103](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.102...@seafile/sdoc-editor@2.0.103) (2025-07-04)

### Features

- **comment-read:** add auto mark comments as read ([f19f183](https://github.com/seafileltd/sea-sdoc-editor/commit/f19f183a44b6b76bc6f6cd0b950d79d30a947db2))

## [2.0.102](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.101...@seafile/sdoc-editor@2.0.102) (2025-07-03)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.101](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.100...@seafile/sdoc-editor@2.0.101) (2025-07-03)

### Bug Fixes

- **context-bar:** resolve comment btn click bug ([fa9accf](https://github.com/seafileltd/sea-sdoc-editor/commit/fa9accfc458ce96649479396a5260272e7e647dc))
- photo show in comment reply ([0f13453](https://github.com/seafileltd/sea-sdoc-editor/commit/0f134530050b3f9b4f955020e4826ba04c897ea4))

## [2.0.100](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.99...@seafile/sdoc-editor@2.0.100) (2025-07-02)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.99](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.98...@seafile/sdoc-editor@2.0.99) (2025-06-30)

### Features

- title bar parameter transfer ([b56555d](https://github.com/seafileltd/sea-sdoc-editor/commit/b56555d2cb6caf8428387175aa901062bd31bbeb))

## [2.0.98](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.97...@seafile/sdoc-editor@2.0.98) (2025-06-27)

### Bug Fixes

- scroll with context menu bug ([a0705f5](https://github.com/seafileltd/sea-sdoc-editor/commit/a0705f57d1923ec2c76b555e0cde8eefb2c34b26))

## [2.0.97](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.96...@seafile/sdoc-editor@2.0.97) (2025-06-27)

### Bug Fixes

- context menu scroll bug ([0f865bc](https://github.com/seafileltd/sea-sdoc-editor/commit/0f865bc9f143284863b49538ab69b99103c092da))

## [2.0.96](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.95...@seafile/sdoc-editor@2.0.96) (2025-06-27)

### Bug Fixes

- **ai:** fix ai insert below in boundary condition ([dc5ded6](https://github.com/seafileltd/sea-sdoc-editor/commit/dc5ded6d62f4f4410469cc5b695baf05719d056a))
- **ai:** resolve more fluent ([76be8b0](https://github.com/seafileltd/sea-sdoc-editor/commit/76be8b075cc69739bd339921619417b93a00e716))
- **file-link:** add file link hover style ([21577ab](https://github.com/seafileltd/sea-sdoc-editor/commit/21577aba2e59a6c13cab8936b5a57fb8d7900811))

### Features

- cursor position processing ([09a0399](https://github.com/seafileltd/sea-sdoc-editor/commit/09a0399a099cbe6431e4d5067f300055ec0d2237))
- **file-link:** resolve file link type display ([cea3fbd](https://github.com/seafileltd/sea-sdoc-editor/commit/cea3fbd7d31ace37703378f9e633a3b0dc73a03f))

## [2.0.95](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.94...@seafile/sdoc-editor@2.0.95) (2025-06-25)

### Bug Fixes

- mobile editor fixed ([b3d79f8](https://github.com/seafileltd/sea-sdoc-editor/commit/b3d79f8be6e06478333766eb594c69854a931869))

## [2.0.94](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.93...@seafile/sdoc-editor@2.0.94) (2025-06-20)

### Bug Fixes

- fix sdoc trash history bug ([e9fb2d4](https://github.com/seafileltd/sea-sdoc-editor/commit/e9fb2d48e9c9869623a3f08f9984e5f282c51f93))

## [2.0.93](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.92...@seafile/sdoc-editor@2.0.93) (2025-06-20)

### Bug Fixes

- fix sdoc trash history bug ([5dca2bd](https://github.com/seafileltd/sea-sdoc-editor/commit/5dca2bd531863cf16aa85702f9c7ae16106669f7))

## [2.0.92](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.90...@seafile/sdoc-editor@2.0.92) (2025-06-11)

### Bug Fixes

- fix edit table bug ([d2f232e](https://github.com/seafileltd/sea-sdoc-editor/commit/d2f232e4770dd7a61f14035481da41bd08d55077))

## [2.0.91](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.90...@seafile/sdoc-editor@2.0.91) (2025-06-11)

### Bug Fixes

- fix edit table bug ([d2f232e](https://github.com/seafileltd/sea-sdoc-editor/commit/d2f232e4770dd7a61f14035481da41bd08d55077))

## [2.0.90](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.89...@seafile/sdoc-editor@2.0.90) (2025-06-09)

### Features

- mobile editing ([e55dd57](https://github.com/seafileltd/sea-sdoc-editor/commit/e55dd573f497fc5b8d7cbad695e7921514af7a7e))

## [2.0.89](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.88...@seafile/sdoc-editor@2.0.89) (2025-06-06)

### Bug Fixes

- **socket:** optimize code ([c3bc72b](https://github.com/seafileltd/sea-sdoc-editor/commit/c3bc72bc89328dbf34c4a91980c1d2b67126e7fa))
- **socket:** update collobrate sync cursor ([5767cc0](https://github.com/seafileltd/sea-sdoc-editor/commit/5767cc07c1bc79d8f7958d43154209cab8e1097b))

## [2.0.88](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.87...@seafile/sdoc-editor@2.0.88) (2025-06-04)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.87](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.86...@seafile/sdoc-editor@2.0.87) (2025-06-04)

**Note:** Version bump only for package @seafile/sdoc-editor

## [2.0.86](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.85...@seafile/sdoc-editor@2.0.86) (2025-06-03)

### Bug Fixes

- fix upload image in comment editor bug ([5a05568](https://github.com/seafileltd/sea-sdoc-editor/commit/5a055687458daf2e5660c050e2be06bc6a29c545))

## [2.0.85](https://github.com/seafileltd/sea-sdoc-editor/compare/@seafile/sdoc-editor@2.0.84...@seafile/sdoc-editor@2.0.85) (2025-05-30)

### Bug Fixes

- comment bug ([244ff81](https://github.com/seafileltd/sea-sdoc-editor/commit/244ff81220609c294e599171f8014c3ca600e447))


## 2.0.84 (2025-05-30)

### Bug Fixes

- fix code bug ([55bc028](https://github.com/seafileltd/sea-sdoc-editor/commit/55bc0289d07b38f36ed44119f9fe1c556503be02))
- fix code bug ([9712889](https://github.com/seafileltd/sea-sdoc-editor/commit/971288900d125e1bc831a60202c297b034ec2a5e))

### Features

- init sdoc-editor code ([7955970](https://github.com/seafileltd/sea-sdoc-editor/commit/79559701c83b488d584950c4b212f602e93260e3))
