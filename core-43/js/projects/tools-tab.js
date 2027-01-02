// Project tab "Editor tools": Core 12 (Glyphora) and Core 17 (Print Press) for this business.
import { icon } from '../ui/icons.js';
import { esc } from '../core/util.js';
import { listFonts } from '../core12/store12.js';
import { hasInk } from '../core12/store12.js';

export async function toolsTab(root, { project }) {
  const fonts = await listFonts().catch(() => []);
  const on = fonts.filter(f => f.useInSites && Object.values(f.glyphs).some(hasInk));
  const biz = project.business?.name || project.name || 'this business';
  root.innerHTML = `
    <section class="panel"><span class="br"></span><h2>Editor tools</h2>
      <div class="tool-cards">
        <a class="card tool-card" href="#/core17?project=${encodeURIComponent(project.id)}"><div class="k">Core 17</div><div class="v">Print Press</div><div class="rule"></div>
          <p>Make print-ready merch files for ${esc(biz)}: shirts, mugs, keychains, stickers and more, with mockups and a pitch pack. This project's pictures are ready to use there.</p></a>
        <a class="card tool-card" href="#/core12"><div class="k">Core 12</div><div class="v">Glyphora</div><div class="rule"></div>
          <p>${on.length ? `${on.length} of your fonts can be picked in the Style tab under Heading font and Body font.` : 'Draw your own font. Once it has letters, pick it in the Style tab under Heading font and Body font.'}</p></a>
      </div>
      <p class="dim small" style="margin-top:12px">${icon('layers')} Both tools also open from Home.</p>
    </section>`;
}
