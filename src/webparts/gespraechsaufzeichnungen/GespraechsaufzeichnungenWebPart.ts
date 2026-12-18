import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import { type IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'GespraechsaufzeichnungenWebPartStrings';
import Gespraechsaufzeichnungen from './components/Gespraechsaufzeichnungen';
import { IGespraechsaufzeichnungenProps } from './components/IGespraechsaufzeichnungenProps';
import { RecordingService } from './services/RecordingService';
import { setLanguage } from './i18n';

export interface IGespraechsaufzeichnungenWebPartProps {
  /** Serverrelativer Pfad der Site mit den Aufnahmen */
  sitePath: string;
  /** Name der Bibliothek */
  library: string;
}

export const DEFAULT_SITE_PATH: string = '/sites/app-callrecording';
export const DEFAULT_LIBRARY: string = 'Aufzeichnungen';

export default class GespraechsaufzeichnungenWebPart extends BaseClientSideWebPart<IGespraechsaufzeichnungenWebPartProps> {
  private _root: Root | undefined;

  /** Sprache des Benutzers: in Teams aus dem Teams-Kontext, sonst aus SharePoint */
  protected async onInit(): Promise<void> {
    await super.onInit();
    let tag = this.context.pageContext.cultureInfo.currentUICultureName;
    try {
      const teams = this.context.sdks.microsoftTeams;
      if (teams) {
        const ctx = await teams.teamsJs.app.getContext();
        tag = ctx.app.locale || tag;
      }
    } catch {
      // ohne Teams-Kontext gilt die Sprache von SharePoint
    }
    setLanguage(tag || navigator.language);
  }

  public render(): void {
    const origin = new URL(this.context.pageContext.site.absoluteUrl).origin;
    const sitePath = (this.properties.sitePath || DEFAULT_SITE_PATH).replace(/\/+$/, '');
    const service = new RecordingService(
      this.context.spHttpClient,
      origin + sitePath,
      this.properties.library || DEFAULT_LIBRARY
    );
    const element: React.ReactElement<IGespraechsaufzeichnungenProps> = React.createElement(Gespraechsaufzeichnungen, {
      service,
      origin,
      userDisplayName: this.context.pageContext.user.displayName,
      version: this.manifest.version
    });
    if (!this._root) {
      this._root = createRoot(this.domElement);
    }
    this._root.render(element);
  }

  protected onDispose(): void {
    this._root?.unmount();
    this._root = undefined;
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: strings.PropertyPaneDescription },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('sitePath', { label: strings.SitePathLabel, placeholder: DEFAULT_SITE_PATH }),
                PropertyPaneTextField('library', { label: strings.LibraryLabel, placeholder: DEFAULT_LIBRARY })
              ]
            }
          ]
        }
      ]
    };
  }
}
