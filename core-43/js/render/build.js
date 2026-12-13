// Gathers everything a render needs (kit, images, fonts, profile) and produces site HTML.
import { renderSite, sectionDocument } from './site.js';
import { getKit } from '../core/repo.js';
import { assetMap } from '../core/assets.js';
import { embeddedFontCss } from '../kits/fonts.js';
import { state } from '../core/store.js';

export async function buildSite(project, { mode = 'export', kit = null, pageId = null } = {}) {
  const k = kit || await getKit(project.kitId);
  const [assets, fontCss] = await Promise.all([assetMap(project), embeddedFontCss([k.fonts.heading, k.fonts.body])]);
  return renderSite(project, { kit: k, assets, fontCss, mode, profile: state.profile, pageId });
}

export async function buildSection(project, secId) {
  const kit = await getKit(project.kitId);
  return sectionDocument(project, secId, { kit, assets: await assetMap(project), profile: state.profile });
}
