# Call recordings (SPFx web part and Teams app)

[Deutsch](README.md) · **English**

Shows the call recordings of the [Teams SBC](https://github.com/mozilla0/freeswitch-teams) from a SharePoint library.

- **My recordings:** Every Teams user sees only their own recordings. When uploading, the SBC grants the user who took part in the call read access to the file; the app itself needs no additional permissions.
- **All recordings:** Site owners see all recordings, including the "Teams-Benutzer" (Teams user) column.
- Play directly in the list, download, filter by period and direction, search by number or name, icons for domestic (Swiss cross) and international (globe) calls.
- Runs as a personal app and as a tab in Teams, and as a web part on SharePoint pages.
- User interface in German, English, French and Italian (language from Teams or SharePoint).

![Mockup](docs/mockup.png)

## Requirements

- A SharePoint site with the library "Aufzeichnungen" (recordings) and the columns created by the SBC. Set it up with `scripts/sharepoint-setup.ps1` from the SBC repo (default site `/sites/app-callrecording`).
- SharePoint Framework 1.24, Node.js 22 (LTS).

## Build

```bash
npm ci
npm run build
```

The package is then at `sharepoint/solution/spfx-callrecording.sppkg`. Every push to `main` also builds it with a GitHub Action (artifact "sppkg").

## Deploy

```powershell
Connect-PnPOnline -Url https://contoso-admin.sharepoint.com -Interactive -ClientId <PnP app>
Add-PnPApp -Path ./spfx-callrecording.sppkg -Scope Tenant -Publish -Overwrite
```

Then select the app "Gespraechsaufzeichnungen" in the app catalog and choose **"Add to Teams"** or **"Sync to Teams"**. The package brings its own Teams manifest (`teams/manifest.json`, packed in `teams/TeamsSPFxApp.zip`): in Teams the app is called "Gesprächsaufzeichnungen" and can be pinned to the app bar as a personal app. Custom apps must be allowed in the Teams admin center.

After changing `teams/manifest.json` or the icons, rebuild the ZIP: `cd teams && zip -j TeamsSPFxApp.zip manifest.json en.json fr.json it.json *_color.png *_outline.png`.

Different site or library: change "Site (serverrelativer Pfad)" (server-relative path) and "Bibliothek" (library) in the web part properties.

## Privacy

The app only reads what the signed-in user is allowed to see in SharePoint. Retention and deletion are controlled by a retention policy on the site. Recording calls is subject to the law of your country (in Switzerland Art. 179ter of the Criminal Code and the Data Protection Act); see the notes in the SBC repo.

## License

[GNU AGPLv3](LICENSE)
