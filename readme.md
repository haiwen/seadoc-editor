# Sea-sdoc-editor Introduction

Sea-sdoc-editor contains two projects, namely sdoc-editor, seafile-sdoc-editor. sdoc-editor is a basic editor developed based on slate. seafile-sdoc-editor is a further extension of sdoc-editor, providing a complete UI and interaction. seafile-sdoc-editor powers the SeaDoc feature and Wiki page editing feature in Seafile.

## Project usage steps

### Download the project

```bash
git clone git@github.com:seafileltd/sea-sdoc-editor.git
```

### Install Dependencies

```
npm install
```

### Packaging and assembly library

```
npm run build
```

### Release version

Add a changeset for each change to be released and commit it with the change:

```bash
npm run changeset
```

On an up-to-date `main`, apply the pending changesets. Changesets keeps the two public packages at the same version and updates their changelogs. The command also refreshes the npm lockfile.

```bash
npm run version-packages
```

Review and commit the version changes as `chore(release): publish`. Then create the tags on that commit and push them with `main`. The wrapper tag triggers the npm publish workflow.

```bash
npm run release
VERSION=$(node -p "require('./packages/sdoc-editor/package.json').version")
git push --atomic origin main "refs/tags/@seafile/sdoc-editor@$VERSION" "refs/tags/@seafile/seafile-sdoc-editor@$VERSION"
```

## Developer test

### Install Dependencies

```
npm install
```

### Open test page

```
npm start
```
