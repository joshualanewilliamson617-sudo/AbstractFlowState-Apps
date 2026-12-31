/* Microscope Lab 2 - data carried over from the original Microscope Lab.
   Every photo, text and credit of the original is kept here. Credits are the
   original META entries (only HTML entities decoded and scraped noise in two
   author fields tidied). fovUm = real width of the whole photo in micrometres,
   estimated from the scale bar printed in the photo where there is one, else
   from the real size of the specimen. */
(function(){
"use strict";
var META={"snake_macro":{"file":"snake_macro.jpg","title":"File:Speckled Kingsnake (Lampropeltis holbrooki) - Flickr - 2ndPeter.jpg","lic":"CC BY 4.0","artist":"Peter Paplanus from St. Louis, Missouri"},
"fern_sori":{"file":"fern_sori.jpg","title":"File:Polypodium appalachianum sori macro photo.jpg","lic":"CC BY 4.0","artist":"Alex Abair"},
"fly_macro":{"file":"fly_macro.jpg","title":"File:Big eyed fly 2020-08-28-10.45.55 ZS PMax UDR (50287567652).jpg","lic":"Public domain","artist":"USGS Bee Inventory and Monitoring Lab from Beltsville, Maryland, USA"},
"bfly_macro":{"file":"bfly_macro.jpg","title":"File:2021-08-16 - Peacock butterfly (Aglais io) - eyespot on forewing - colourful scales - DSG3404-1 (magnif. ratio 2.2x, HiRes focus stack).jpg","lic":"CC BY-SA 4.0","artist":"Franz van Duns"},
"salt_macro":{"file":"salt_macro.jpg","title":"File:Salt Crystals.JPG","lic":"CC BY-SA 3.0","artist":"Mark Schellhase"},
"snowflake":{"file":"snowflake.jpg","title":"File:Snowflake macro photography 1.jpg","lic":"CC BY-SA 4.0","artist":"Alexey Kljatov"},
"frog_hist":{"file":"frog_hist.png","title":"File:FrogSkin.png","lic":"CC BY-SA 3.0","artist":"Jon Houseman"},
"gecko_foot":{"file":"gecko_foot.jpg","title":"File:Gecko foot on glass.JPG","lic":"CC BY-SA 3.0","artist":"Bjørn Christian Tørrissen"},
"stem":{"file":"stem.jpg","title":"File:Chicory Stem (40x).jpg","lic":"CC0","artist":"JHern OW"},
"mitosis":{"file":"mitosis.jpg","title":"File:Mitosis in Onion Root - various stages.jpg","lic":"CC BY-SA 4.0","artist":"Natalierussell77"},
"bpae":{"file":"bpae.jpg","title":"File:Bovine Pulmonary Artery Endothelial Cells Fluorescent Image.jpg","lic":"CC BY 4.0","artist":"Erin Rod"},
"gold_stm":{"file":"gold_stm.jpg","title":"File:Atomic resolution Au100.JPG","lic":"Public domain","artist":"Erwinrossen"},
"blood_sem":{"file":"blood_sem.jpg","title":"File:SEM blood cells.jpg","lic":"Public domain","artist":"Bruce Wetzel (photographer). Harry Schaefer (photographer)"},
"stoma_sem":{"file":"stoma_sem.jpg","title":"File:Tomato leaf stomate 1-color.jpg","lic":"Public domain","artist":"Photohound"},
"phage":{"file":"phage.jpg","title":"File:Enterobacteria phage T2 transmission electron micrograph.jpg","lic":"CC BY-SA 4.0","artist":"SnaxMikn"},
"graphene":{"file":"graphene.jpg","title":"File:Graphene-TEM.jpg","lic":"CC BY 3.0","artist":"M. H. Gass"},
"neurons":{"file":"neurons.png","title":"File:GFP Neurons.png","lic":"CC BY-SA 4.0","artist":"ManuelSchottdorf"},
"scale_sem":{"file":"scale_sem.jpg","title":"File:Escama de ala de mariposa SEM.jpg","lic":"CC BY-SA 4.0","artist":"Brandon Antonio Segura Torres & Priscilla Vieto Bonilla"},
"scale_sem2":{"file":"scale_sem2.jpg","title":"File:Detalle a estructuras más pequeñas de las escamas del ala de una mariposa SEM.jpg","lic":"CC BY-SA 4.0","artist":"Brandon Antonio Segura Torres & Priscilla Vieto Bonilla"},
"frog_100x":{"file":"frog_100x.jpg","title":"File:Adult frog rana skin 100x mag.jpg","lic":"CC BY 4.0","artist":"Tgru001"},
"onion":{"file":"onion.jpg","title":"File:Onion Epidermis Cells W.M. 40x - 276.jpg","lic":"CC BY 2.0","artist":"loganrickert"},
"diatom_df":{"file":"diatom_df.jpg","title":"File:Diatomaceous Earth DarkField.jpg","lic":"CC BY-SA 3.0","artist":"Zephyris"},
"pollen":{"file":"pollen.jpg","title":"File:Misc pollen.jpg","lic":"Public domain","artist":"Dartmouth College Electron Microscope Facility"},
"chloro":{"file":"chloro.png","title":"File:Chloroplast in leaf of Anemone sp TEM 12000x.png","lic":"CC BY-SA 3.0","artist":"and3k and caper437"},
"tmv":{"file":"tmv.png","title":"File:TMV under TEM.png","lic":"CC BY-SA 4.0","artist":"The International Committee on Taxonomy of Viruses"},
"flyeye_sem":{"file":"flyeye_sem.jpg","title":"File:Drosophilidae compound eye edit1.jpg","lic":"Public domain","artist":""},
"mito":{"file":"mito.jpg","title":"File:Mitochondria, mammalian lung - TEM.jpg","lic":"Public domain","artist":"Louisa Howard"},
"gram":{"file":"gram.jpg","title":"File:Staphylococcus aureus Gram.jpg","lic":"CC BY-SA 3.0","artist":"Y Tambe"},
"tardigrade":{"file":"tardigrade.png","title":"File:SEM image of Milnesium tardigradum in active state - journal.pone.0045682.g001-2.png","lic":"CC BY 2.5","artist":"Schokraie E, Warnken U, Hotz-Wagenblatt A, Grohme MA, Hengherr S, et al. (2012)"},
"borrelia_df":{"file":"borrelia_df.jpg","title":"File:Borrelia burgdorferi (CDC-PHIL -6631) lores.jpg","lic":"Public domain","artist":"CDC (Content Providers(s): CDC)"},
"arab":{"file":"arab.jpg","title":"File:Cortical microtubules in pavement and stomatal cells of Arabidopsis thaliana (GFP-MBD) cotyledons. Live cell imaging confocal microscopy.tif","lic":"CC BY-SA 4.0","artist":"Yuliya Krasylenko"},
"leaf_xs2":{"file":"leaf_xs2.jpg","title":"File:Hydrophytic Leaf Cross Section Stained Microscope Slide.jpg","lic":"CC BY-SA 3.0","artist":"Iceclanl"},
"graphite_stm":{"file":"graphite_stm.jpg","title":"File:Graphite ambient STM.jpg","lic":"Public domain","artist":"Frank Trixler, Ludwig-Maximilians-Universität München (LMU); adapted from LMU/CeNS: Organic Semiconductor Group"},
"diatom_ph":{"file":"diatom_ph.jpg","title":"File:Diatomaceous Earth PhaseContrast.jpg","lic":"CC BY-SA 3.0","artist":"Zephyris"},
"diatom_bf":{"file":"diatom_bf.jpg","title":"File:Diatomaceous Earth BrightField.jpg","lic":"CC BY-SA 3.0","artist":"Zephyris"},
"sars":{"file":"sars.jpg","title":"File:Novel Coronavirus SARS-CoV-2.jpg","lic":"CC BY 2.0","artist":"NIAID-RML (https://www.niaid.nih.gov/ & https://www.niaid.nih.gov/about/rocky-mountain-laboratories)"},
"glass_afm":{"file":"glass_afm.jpg","title":"File:AFMimageRoughGlass20x20.JPG","lic":"Public domain","artist":"AFMimageRoughGlass20x20.png: Chych; derivative work: Materialscientist"},
"poly_afm":{"file":"poly_afm.jpg","title":"File:Single-Molecule-Under-Water-AFM-Tapping-Mode.jpg","lic":"CC BY-SA 3.0","artist":"Yurko"},
"amoeba_ph":{"file":"amoeba_ph.jpg","title":"File:Korotnevella hortobotanici.tif","lic":"CC BY 4.0","artist":"AmoeboidProtist"},
"snake_sem":{"file":"snake_sem.jpg","title":"File:Pelle di serpente (Serpentes o Ophidia) - 2.jpg","lic":"CC BY 4.0","artist":"Maria Teresa Buscaglia, Giovanna Canu"},
"stomata_lm":{"file":"stomata_lm.jpg","title":"File:Dicot Leaf Epidermis Observed Under Compound Microscope.jpg","lic":"CC BY-SA 4.0","artist":"Knowledge genome"},
"hela_ph":{"file":"hela_ph.jpg","title":"File:HeLa Cells Culture Phase Contrast 1 v1.jpg","lic":"CC BY-SA 4.0","artist":"Catfaster"},
"cd_afm":{"file":"cd_afm.jpg","title":"File:Afm cd-rom.jpg","lic":"CC BY 3.0","artist":"freiermensch"},
"volvox_df":{"file":"volvox_df.jpg","title":"File:Volvox Aureus 400x.jpg","lic":"CC BY 4.0","artist":"Massimo brizzi"},
"diatom_sem":{"file":"diatom_sem.jpg","title":"File:Diatom algae Amphora sp.jpg","lic":"CC BY-SA 4.0","artist":"Berezovska"},
"amoeba":{"file":"amoeba.jpg","title":"File:Amoeba proteus.jpg","lic":"CC BY-SA 3.0","artist":"Cymothoa exigua"},
"moth_sem":{"file":"moth_sem.jpg","title":"File:Butterfly tongue.jpg","lic":"Public domain","artist":"Released into the public domain by its author, http://remf."},
"ecoli":{"file":"ecoli.jpg","title":"File:Escherichia coli (SEM).jpg","lic":"Public domain","artist":"CDC/Evangeline Sowers, Janice Carr"},
"blood":{"file":"blood.jpg","title":"File:Blood smear.jpg","lic":"CC BY 4.0","artist":"Nbnidhi"}};

/* Original specimen notes. s = original microscope id, n = name, w = what you
   are looking at, z = typical size. Exactly as in the original app. */
var S={
snake_macro:{s:"stereo",n:"Snake scales",w:"A speckled kingsnake (Lampropeltis holbrooki). Zoom in to see how the skin is made of overlapping scales, each with its own yellow spot. Snake scales are folds of the outer skin, made of keratin like your fingernails.",z:"Body scales: a few millimeters each"},
gecko_foot:{s:"stereo",n:"Gecko foot",w:"The underside of a gecko's toes pressed on glass. The stripes are flaps called lamellae. Each flap carries thousands of microscopic hairs (setae) that grip by weak attraction between molecules.",z:"Toe pads: a few mm wide. Setae: about 0.1 mm long"},
fern_sori:{s:"stereo",n:"Fern spore cases",w:"The underside of an Appalachian rockcap fern frond. Each round cluster is a sorus, a group of spore cases (sporangia) that fling spores into the air.",z:"Each sorus: about 1–3 mm across"},
fly_macro:{s:"stereo",n:"Fly head and eyes",w:"A fly whose head is nearly all eye. Each compound eye is built from hundreds to thousands of separate lenses called ommatidia.",z:"Head: a few mm wide"},
bfly_macro:{s:"stereo",n:"Butterfly wing eyespot",w:"The eyespot on a peacock butterfly's forewing. The colour comes from thousands of tiny overlapping scales, laid like roof tiles.",z:"Single scales: roughly 0.05–0.1 mm wide"},
salt_macro:{s:"stereo",n:"Salt crystals",w:"Crystals of salt (sodium chloride). Salt grows as cubes because its sodium and chlorine atoms stack in a square grid.",z:"Table salt grains: about 0.3 mm"},
snowflake:{s:"stereo",n:"Snowflake",w:"A natural snow crystal. Water molecules lock together at 60° and 120° angles, which is why snowflakes have six arms.",z:"Source states this crystal is 4–5 mm across"},
frog_hist:{s:"bright",n:"Frog skin, sliced and stained",w:"A thin slice through frog skin, stained pink and purple. The labels on the photo mark, in the author's words: A mucus gland, B pigment cell (chromophore), C granular poison gland, D connective tissue, E stratum corneum (the dead outer layer), F transition zone, G epidermis, H dermis. The mucus glands keep the skin wet. The granular glands make the frog's defensive toxins.",z:"Glands: roughly 0.05–0.3 mm across"},
frog_100x:{s:"bright",n:"Frog skin, long section",w:"A long strip of adult Rana frog skin, cut thin, stained blue and photographed at 100×. Many photos were stitched side by side to show the whole strip. Zoom in and drag along it.",z:"Source states the real length of the strip is 6.1 mm"},
leaf_xs:{s:"bright",n:"Leaf cross-section (dry-climate plant)",w:"A stained slice across the leaf of a xerophyte, a plant built for dry places. Look for the thick outer skin (cuticle and epidermis) that holds water in.",z:"Leaf thickness: usually 0.2–1 mm"},
leaf_xs2:{s:"bright",n:"Leaf cross-section (water plant)",w:"A stained slice across the leaf of a hydrophyte, a plant that lives in water. The big empty spaces are air chambers that help the leaf float and move gases.",z:"Leaf thickness: usually 0.2–1 mm"},
onion:{s:"bright",n:"Onion skin cells",w:"The thin skin between onion layers, one cell thick. Each brick shape is a single plant cell inside its cell wall. This is a classic first slide in school.",z:"Each cell: about 0.25–0.4 mm long"},
stomata_lm:{s:"bright",n:"Leaf pores (stomata)",w:"The surface layer peeled from a leaf. The jigsaw shapes are skin cells. The paired bean-shaped guard cells form stomata, pores that open and close to let gases in and water vapour out.",z:"Each pore with its guard cells: about 20–50 µm long"},
stem:{s:"bright",n:"Plant stem cross-section",w:"A slice across a chicory stem. The centre is hollow. The ring of tissue around it holds the vascular bundles: xylem carries water up, phloem carries sugar around the plant.",z:"Individual cells: about 10–100 µm"},
mitosis:{s:"bright",n:"Dividing cells (onion root tip)",w:"The growing tip of an onion root, where cells divide constantly. Stain makes the chromosomes dark. Look for cells where they line up across the middle or pull apart to opposite ends.",z:"Each cell: about 15–30 µm"},
paramecium:{s:"bright",n:"Paramecium",w:"Paramecium caudatum, a single-celled pond animal that swims with thousands of beating hairs called cilia.",z:"About 0.2–0.3 mm long"},
amoeba:{s:"bright",n:"Amoeba",w:"Amoeba proteus, one large cell that crawls by pushing out arms of itself (pseudopods). The source notes the round contractile vacuole, which pumps out water, and the nucleus.",z:"About 0.25–0.75 mm across"},
daphnia:{s:"bright",n:"Water flea (Daphnia)",w:"A female Daphnia, a tiny freshwater crustacean, at 40×. Its shell is clear, so you can see inside the living animal.",z:"About 1–5 mm long"},
gram:{s:"bright",n:"Bacteria, Gram stained",w:"Staphylococcus aureus after a Gram stain, at 1,000× with an oil lens. The cells stay purple, which marks them as Gram-positive. They are round and grow in bunches like grapes.",z:"Each cell: about 1 µm"},
blood:{s:"bright",n:"Blood smear",w:"A drop of blood spread thin on a slide, photographed through the eyepiece at low power. Each tiny pink dot is a single red blood cell.",z:"Red blood cell: about 7–8 µm"},
diatom_bf:{s:"bright",n:"Diatom shells",w:"Diatomaceous earth: fossil glass shells of diatoms, single-celled algae. In plain brightfield the clear shells are faint. Compare the same slide under Darkfield and Phase contrast.",z:"Diatoms: about 2–200 µm"},
diatom_df:{s:"dark",n:"Diatom shells",w:"The same diatomaceous earth slide in darkfield. Only light scattered by the glass shells reaches the lens, so every edge glows.",z:"Diatoms: about 2–200 µm"},
volvox_df:{s:"dark",n:"Volvox colony",w:"Volvox aureus at 400× in darkfield. It is a hollow ball of hundreds to thousands of green algae cells. The bright spheres inside are daughter colonies.",z:"Colony: about 0.2–0.5 mm"},
borrelia_df:{s:"dark",n:"Spiral bacteria",w:"Borrelia burgdorferi, the corkscrew-shaped bacterium that causes Lyme disease, at 400× (CDC photo). These cells are too thin to see in brightfield. Darkfield is the standard way to spot them.",z:"About 10–30 µm long, only 0.2–0.3 µm thick"},
diatom_ph:{s:"phase",n:"Diatom shells",w:"The same diatomaceous earth slide in phase contrast. Differences in thickness of the glass become light and dark, with a bright halo round each shell.",z:"Diatoms: about 2–200 µm"},
hela_ph:{s:"phase",n:"Living human cells (HeLa)",w:"HeLa cells growing in a culture flask, alive and unstained. HeLa is a human cell line grown in labs since 1951, from cells taken from Henrietta Lacks.",z:"Each cell: about 20–40 µm"},
amoeba_ph:{s:"phase",n:"Crawling amoeba",w:"Korotnevella hortobotanici, a naked amoeba, in its moving form.",z:"Tens of micrometers"},
bpae:{s:"fluor",n:"Artery lining cells",w:"Cow lung-artery lining cells with three glowing labels. Nuclei are blue, actin fibres (the cell's skeleton) are green and mitochondria are red.",z:"Nucleus: about 10–15 µm"},
neurons:{s:"fluor",n:"Neurons",w:"Rat cortex neurons grown in a dish and made to produce green fluorescent protein (GFP), which lights up every branch. The glow is shown here in blue-green.",z:"Cell body: about 10–25 µm"},
arab:{s:"fluor",n:"Leaf skin skeleton",w:"Skin cells and stomata of a 4-day-old Arabidopsis seedling under a confocal microscope. The glowing threads are microtubules, part of the scaffolding inside each cell.",z:"Microtubule: 25 nm thick, seen here as a glowing line"},
pollen:{s:"sem",n:"Pollen grains",w:"Pollen from several common plants, including sunflower, morning glory, hollyhock, lily, primrose and castor bean (Dartmouth Electron Microscope Facility). Each species has its own shape and surface.",z:"Pollen grains: about 10–100 µm"},
snake_sem:{s:"sem",n:"Snake skin surface",w:"The shed outer layer of a snake's skin (the exuvia), which comes off in one continuous sheet when the snake moults. The raised lines are the borders between scales.",z:"Each scale: about a millimeter or more across"},
flyeye_sem:{s:"sem",n:"Fruit fly eye",w:"The compound eye of a fruit fly. Every bump is one lens (ommatidium), packed in a honeycomb. Bristles stand between them.",z:"About 700–800 lenses, each about 16 µm wide"},
blood_sem:{s:"sem",n:"Blood cells",w:"Normal human blood. The dimpled discs are red blood cells. The knobbly spheres are white blood cells, and the small fragments are platelets.",z:"Red blood cell: about 7–8 µm"},
stoma_sem:{s:"sem",n:"Leaf pore (stoma)",w:"One stoma on a tomato leaf. The two guard cells form the lips of the pore. Colour was added afterwards.",z:"Pore with guard cells: about 20–50 µm long"},
diatom_sem:{s:"sem",n:"Diatom shell",w:"The glass shell of the diatom Amphora. It is made of silica and comes in two halves that fit like a box and lid.",z:"Diatoms: about 2–200 µm"},
tardigrade:{s:"sem",n:"Water bear (tardigrade)",w:"Milnesium tardigradum in its active state. Tardigrades are eight-legged animals famous for surviving drying, freezing and vacuum.",z:"About 0.1–1 mm long"},
ecoli:{s:"sem",n:"E. coli bacterium",w:"Escherichia coli resting on a filter, at 12,800×. The round holes are pores in the filter.",z:"About 1–2 µm long, 0.5 µm wide"},
scale_sem:{s:"sem",n:"Butterfly wing scale",w:"A single scale from a butterfly wing. The long parallel ridges are what scatter light into colour.",z:"Scale: roughly 50–100 µm wide"},
scale_sem2:{s:"sem",n:"Butterfly scale, closer",w:"The fine structure of a butterfly wing scale: ridges joined by cross-ribs with open windows between.",z:"Ridges: about 1–2 µm apart"},
moth_sem:{s:"sem",n:"Moth head",w:"The side of a pyralid moth's head, showing the compound eye and the coiled feeding tube (proboscis).",z:"Head: about 1–2 mm"},
chloro:{s:"tem",n:"Chloroplast",w:"A chloroplast inside a leaf cell of an Anemone plant at 12,000×. The dark stacks (grana) are where sunlight is captured.",z:"Chloroplast: about 5–10 µm long"},
chloro2:{s:"tem",n:"Chloroplast, closer",w:"Part of the same kind of chloroplast at 85,000×. The stacked membranes are thylakoids.",z:"Each membrane: a few nanometers thick"},
mito:{s:"tem",n:"Mitochondria",w:"A thin slice of mammalian lung tissue. Mitochondria, the cell's power stations, show their folded inner membranes (cristae).",z:"About 0.5–1 µm wide"},
nucleus:{s:"tem",n:"Cell nucleus",w:"The nucleus of a chloride cell from a fish gill at 13,950×, wrapped in its double membrane.",z:"Nucleus: about 5–10 µm"},
phage:{s:"tem",n:"Virus that attacks bacteria (T2 phage)",w:"T2 bacteriophage, negatively stained. Each has a head that holds its DNA and a tail it uses to inject that DNA into E. coli.",z:"About 200 nm long. Head about 90 nm wide"},
tmv:{s:"tem",n:"Tobacco mosaic virus",w:"Rod-shaped particles of tobacco mosaic virus, the first virus ever discovered. The scale bar in the photo is 100 nm.",z:"Each rod: 300 nm long, 18 nm wide"},
sars:{s:"tem",n:"SARS-CoV-2 virus",w:"Particles of the virus that causes COVID-19, from a patient sample (NIAID). The crown of spikes gives coronaviruses their name. Colour was added afterwards.",z:"About 100 nm across"},
graphene:{s:"tem",n:"Atoms in graphene",w:"A single layer of carbon atoms (graphene) at atomic resolution, in two imaging modes (panels a and b). The fine repeating pattern is the real arrangement of the atoms. The scale bars are 1 nm.",z:"Carbon atoms sit 0.142 nm apart"},
cd_afm:{s:"probe",n:"Surface of a CD (AFM)",w:"The data layer of a CD-ROM scanned with an atomic force microscope. The marks in rows are the pits that store the ones and zeros. The axes are in micrometers.",z:"Tracks are 1.6 µm apart. Pits are about 0.5 µm wide"},
glass_afm:{s:"probe",n:"Glass surface (AFM)",w:"An AFM height map of a glass surface that looks perfectly smooth to the eye. At this scale it is hills and valleys.",z:"Scan area: 20 µm × 20 µm (from the file name)"},
dna_afm:{s:"probe",n:"DNA folded into triangles",w:"DNA origami: strands of DNA designed to fold themselves into triangles, laid on silicon and scanned by a probe microscope.",z:"Each triangle: roughly 120 nm on a side"},
poly_afm:{s:"probe",n:"Single molecules (AFM)",w:"Single chain molecules of the polymer poly(2-vinylpyridine), scanned under water with an AFM in tapping mode. Colour shows height.",z:"Chain thickness: about 0.4 nm"},
bact_afm:{s:"probe",n:"Bacteria (AFM)",w:"Rod-shaped bacteria on a fragment of bacterial film, drawn as a 3D height map by an AFM.",z:"Bacteria: about 1–3 µm long"},
gold_stm:{s:"probe",n:"Gold atoms (STM)",w:"A clean gold surface imaged with a scanning tunnelling microscope. The fine dots are single gold atoms. The broad stripes are rows where the top layer of atoms buckles (a surface reconstruction).",z:"Gold atoms sit about 0.29 nm apart"},
graphite_stm:{s:"probe",n:"Graphite atoms (STM)",w:"The surface of graphite (pencil lead) imaged with a scanning tunnelling microscope in ordinary air. The scale bar is 0.5 nm.",z:"Repeat of the pattern: 0.246 nm"}
};

/* Real width of each photo (µm), the new scope id, and how the width was judged. */
var FOV={
snake_macro:[300000,"macro","whole coiled kingsnake; body about 3 cm thick spans a tenth of the frame"],
gecko_foot:[30000,"macro","gecko toes, each pad a few mm wide"],
fern_sori:[12000,"macro","sori about 1.5 mm across, about 8 fit across"],
fly_macro:[7000,"macro","fly head of about 3 mm fills about 45% of the width"],
bfly_macro:[16000,"macro","2.2x magnification ratio on a 36 mm sensor"],
salt_macro:[30000,"macro","rock salt crystals of about 1 cm"],
snowflake:[10000,"macro","source states the crystal is 4-5 mm across; it spans about 45% of the width"],
frog_hist:[1600,"brightfield","glands of 0.05-0.3 mm; two panels side by side"],
frog_100x:[6400,"brightfield","source states the strip is 6.1 mm long; it spans almost the full width"],
leaf_xs2:[800,"brightfield","leaf about 0.3 mm thick crosses about half the height"],
onion:[350,"brightfield","40x objective field; cells about 60-100 µm wide"],
stomata_lm:[450,"brightfield","round eyepiece field at 40x objective; stomata about 30 µm"],
stem:[5000,"brightfield","titled 40x total (4x objective), whole stem section in the field"],
mitosis:[130,"brightfield","root tip cells 15-30 µm, about five across"],
amoeba:[900,"brightfield","Amoeba proteus about 400 µm fills about 45% of the width"],
gram:[50,"brightfield","10 µm scale bar printed in the photo"],
blood:[700,"brightfield","red cells of 7.5 µm show as dots about 3 px wide"],
diatom_bf:[800,"brightfield","diatom shells 10-50 µm across"],
diatom_df:[800,"darkfield","same slide and framing as the brightfield photo"],
diatom_ph:[800,"phase","same slide and framing as the brightfield photo"],
volvox_df:[450,"darkfield","400x field; colony about 300 µm"],
borrelia_df:[150,"darkfield","spirochetes 10-30 µm long, cropped from a 400x field"],
hela_ph:[350,"phase","HeLa cells 20-40 µm, about ten across"],
amoeba_ph:[70,"phase","amoeba of about 40 µm fills 60% of the width"],
bpae:[100,"fluor","nuclei about 12 µm across"],
neurons:[1200,"fluor","cell bodies 10-25 µm show as small dots"],
arab:[120,"confocal","stomata about 25 µm wide"],
pollen:[200,"sem","sunflower grain about 30 µm"],
snake_sem:[2500,"sem","scale outlines about 1 mm across"],
flyeye_sem:[200,"sem","lenses about 16 µm wide"],
blood_sem:[30,"sem","red cells 7.5 µm across"],
stoma_sem:[100,"sem","stoma about 30 µm long"],
diatom_sem:[21,"sem","2 µm scale bar printed in the photo"],
tardigrade:[400,"sem","animal about 300 µm long"],
ecoli:[10,"sem","2 µm scale bar printed in the photo"],
scale_sem:[220,"sem","10 µm scale bar printed in the photo"],
scale_sem2:[5,"sem","200 nm scale bar printed in the photo"],
moth_sem:[1600,"sem","compound eye about 0.6 mm"],
chloro:[7,"tem","1 µm scale bar printed in the photo"],
mito:[1.2,"tem","50 nm scale bar printed in the photo"],
phage:[0.32,"tem","100 nm scale bar printed in the photo"],
tmv:[0.56,"tem","100 nm scale bar printed in the photo"],
sars:[0.5,"tem","virus particles about 100 nm across"],
graphene:[0.022,"tem","1 nm scale bars printed in the photo"],
cd_afm:[23,"afm","axis marks 2 µm apart; 15 µm scan plus axes"],
glass_afm:[25,"afm","20 µm by 20 µm scan drawn in perspective"],
poly_afm:[0.15,"afm","25 nm scale bar printed in the photo"],
gold_stm:[0.009,"stm","surface rows 1.44 nm apart"],
graphite_stm:[0.0025,"stm","0.5 nm scale bar printed in the photo"]
};

function page(t){return "https://commons.wikimedia.org/wiki/"+encodeURIComponent(t.replace(/ /g,"_"));}
function credit(k){var m=META[k];return {title:m.title.replace(/^File:/,""),author:m.artist||"see source page",license:m.lic||"see source page",page:page(m.title)};}
function view(k,cap){var f=FOV[k];return {key:k,img:"img/"+META[k].file,scope:f[1],fovUm:f[0],fovBasis:f[2],caption:cap||S[k].w,credit:credit(k)};}

window.ML_SLIDES_ORIG=[
/* reptiles first */
{id:"snake-skin",name:"Snake scales and shed skin",group:"reptiles",size:"body scales a few millimetres each",sizeUm:3000,
 blurb:S.snake_macro.w+" "+S.snake_sem.w,
 views:[view("snake_macro"),view("snake_sem")]},
{id:"gecko-foot",name:"Gecko foot",group:"reptiles",size:"toe pads a few mm wide; setae about 0.1 mm long",sizeUm:5000,blurb:S.gecko_foot.w,views:[view("gecko_foot")]},
/* amphibians */
{id:"frog-skin-section",name:"Frog skin, sliced and stained",group:"amphibians",size:"glands roughly 0.05–0.3 mm across",sizeUm:150,blurb:S.frog_hist.w,views:[view("frog_hist")]},
{id:"frog-skin-strip",name:"Frog skin, long section",group:"amphibians",size:"the whole strip is 6.1 mm long",sizeUm:6100,blurb:S.frog_100x.w,views:[view("frog_100x")]},
/* insects */
{id:"butterfly-wing",name:"Butterfly wing scales",group:"insects",size:"single scales roughly 0.05–0.1 mm wide",sizeUm:80,
 blurb:S.bfly_macro.w+" Under the SEM one scale shows long ridges, and closer still the ridges are joined by cross-ribs.",
 views:[view("bfly_macro"),view("scale_sem"),view("scale_sem2")]},
{id:"fly-head",name:"Fly head and eyes",group:"insects",size:"head a few mm wide",sizeUm:3000,blurb:S.fly_macro.w,views:[view("fly_macro")]},
{id:"fruit-fly-eye",name:"Fruit fly eye",group:"insects",size:"about 700–800 lenses, each about 16 µm wide",sizeUm:16,blurb:S.flyeye_sem.w,views:[view("flyeye_sem")]},
{id:"moth-head",name:"Moth head",group:"insects",size:"head about 1–2 mm",sizeUm:1500,blurb:S.moth_sem.w,views:[view("moth_sem")]},
/* plants */
{id:"leaf-stomata",name:"Leaf pores (stomata)",group:"plants",size:"each pore with its guard cells about 20–50 µm long",sizeUm:35,
 blurb:S.stomata_lm.w,views:[view("stomata_lm"),view("stoma_sem",S.stoma_sem.w)]},
{id:"leaf-section",name:"Leaf cross-section (water plant)",group:"plants",size:"leaf thickness usually 0.2–1 mm",sizeUm:300,blurb:S.leaf_xs2.w,views:[view("leaf_xs2")]},
{id:"onion-skin",name:"Onion skin cells",group:"plants",size:"each cell about 0.25–0.4 mm long",sizeUm:300,blurb:S.onion.w,views:[view("onion")]},
{id:"onion-root-mitosis",name:"Dividing cells (onion root tip)",group:"plants",size:"each cell about 15–30 µm",sizeUm:22,blurb:S.mitosis.w,views:[view("mitosis")]},
{id:"plant-stem",name:"Plant stem cross-section",group:"plants",size:"individual cells about 10–100 µm",sizeUm:50,blurb:S.stem.w,views:[view("stem")]},
{id:"fern-sori",name:"Fern spore cases",group:"plants",size:"each sorus about 1–3 mm across",sizeUm:2000,blurb:S.fern_sori.w,views:[view("fern_sori")]},
{id:"pollen",name:"Pollen grains",group:"plants",size:"pollen grains about 10–100 µm",sizeUm:30,blurb:S.pollen.w,views:[view("pollen")]},
{id:"leaf-microtubules",name:"Leaf skin skeleton (microtubules)",group:"plants",size:"microtubule 25 nm thick, seen as a glowing line",sizeUm:0.025,blurb:S.arab.w,views:[view("arab")]},
/* human and animal cells */
{id:"hela-cells",name:"Living human cells (HeLa)",group:"human",size:"each cell about 20–40 µm",sizeUm:30,blurb:S.hela_ph.w,views:[view("hela_ph")]},
{id:"artery-cells",name:"Artery lining cells",group:"human",size:"nucleus about 10–15 µm",sizeUm:12,blurb:S.bpae.w,views:[view("bpae")]},
{id:"neurons",name:"Neurons",group:"human",size:"cell body about 10–25 µm",sizeUm:18,blurb:S.neurons.w,views:[view("neurons")]},
/* blood */
{id:"blood",name:"Blood",group:"blood",size:"red blood cell about 7–8 µm",sizeUm:7.5,
 blurb:S.blood.w+" "+S.blood_sem.w,views:[view("blood"),view("blood_sem")]},
/* bacteria */
{id:"staph-gram",name:"Bacteria, Gram stained",group:"bacteria",size:"each cell about 1 µm",sizeUm:1,blurb:S.gram.w,views:[view("gram")]},
{id:"borrelia",name:"Spiral bacteria",group:"bacteria",size:"about 10–30 µm long, only 0.2–0.3 µm thick",sizeUm:20,blurb:S.borrelia_df.w,views:[view("borrelia_df")]},
{id:"ecoli",name:"E. coli bacterium",group:"bacteria",size:"about 1–2 µm long, 0.5 µm wide",sizeUm:2,blurb:S.ecoli.w,views:[view("ecoli")]},
/* protists */
{id:"amoeba",name:"Amoeba",group:"protists",size:"about 0.25–0.75 mm across",sizeUm:500,blurb:S.amoeba.w,views:[view("amoeba")]},
{id:"amoeba-crawling",name:"Crawling amoeba",group:"protists",size:"tens of micrometres",sizeUm:40,blurb:S.amoeba_ph.w,views:[view("amoeba_ph")]},
/* pond */
{id:"diatoms",name:"Diatom shells",group:"pond",size:"diatoms about 2–200 µm",sizeUm:30,
 blurb:"Diatomaceous earth: fossil glass shells of diatoms, single-celled algae. The same slide was photographed in brightfield, darkfield and phase contrast. The SEM photo shows one diatom shell (Amphora) close up.",
 views:[view("diatom_bf"),view("diatom_df"),view("diatom_ph"),view("diatom_sem",S.diatom_sem.w)]},
{id:"volvox",name:"Volvox colony",group:"pond",size:"colony about 0.2–0.5 mm",sizeUm:350,blurb:S.volvox_df.w,views:[view("volvox_df")]},
{id:"tardigrade",name:"Water bear (tardigrade)",group:"pond",size:"about 0.1–1 mm long",sizeUm:300,blurb:S.tardigrade.w,views:[view("tardigrade")]},
/* organelles */
{id:"chloroplast",name:"Chloroplast",group:"organelles",size:"chloroplast about 5–10 µm long",sizeUm:7,blurb:S.chloro.w,views:[view("chloro")]},
{id:"mitochondria",name:"Mitochondria",group:"organelles",size:"about 0.5–1 µm wide",sizeUm:0.7,blurb:S.mito.w,views:[view("mito")]},
/* viruses */
{id:"t2-phage",name:"Virus that attacks bacteria (T2 phage)",group:"viruses",size:"about 200 nm long, head about 90 nm wide",sizeUm:0.2,blurb:S.phage.w,views:[view("phage")]},
{id:"tmv",name:"Tobacco mosaic virus",group:"viruses",size:"each rod 300 nm long, 18 nm wide",sizeUm:0.3,blurb:S.tmv.w,views:[view("tmv")]},
{id:"sars-cov-2",name:"SARS-CoV-2 virus",group:"viruses",size:"about 100 nm across",sizeUm:0.1,blurb:S.sars.w,views:[view("sars")]},
/* crystals */
{id:"salt",name:"Salt crystals",group:"crystals",size:"table salt grains about 0.3 mm",sizeUm:300,blurb:S.salt_macro.w,views:[view("salt_macro")]},
{id:"snowflake",name:"Snowflake",group:"crystals",size:"this crystal is 4–5 mm across",sizeUm:4500,blurb:S.snowflake.w,views:[view("snowflake")]},
/* molecules and atoms */
{id:"graphene",name:"Atoms in graphene",group:"molecules",size:"carbon atoms sit 0.142 nm apart",sizeUm:0.000142,blurb:S.graphene.w,views:[view("graphene")]},
{id:"graphite",name:"Graphite atoms (STM)",group:"molecules",size:"repeat of the pattern 0.246 nm",sizeUm:0.000246,blurb:S.graphite_stm.w,views:[view("graphite_stm")]},
{id:"gold-atoms",name:"Gold atoms (STM)",group:"molecules",size:"gold atoms sit about 0.29 nm apart",sizeUm:0.00029,blurb:S.gold_stm.w,views:[view("gold_stm")]},
{id:"polymer-molecules",name:"Single molecules (AFM)",group:"molecules",size:"chain thickness about 0.4 nm",sizeUm:0.0004,blurb:S.poly_afm.w,views:[view("poly_afm")]},
/* everyday */
{id:"cd-surface",name:"Surface of a CD (AFM)",group:"everyday",size:"tracks 1.6 µm apart, pits about 0.5 µm wide",sizeUm:1.6,blurb:S.cd_afm.w,views:[view("cd_afm")]},
{id:"glass-surface",name:"Glass surface (AFM)",group:"everyday",size:"scan area 20 µm × 20 µm",sizeUm:20,blurb:S.glass_afm.w,views:[view("glass_afm")]}
];

/* Zoom chains for the electronic zoom. Widest first. x,y = where the next step sits in this photo (0-1). */
window.ML_CHAINS=[
{id:"into-butterfly",name:"Into a butterfly wing",steps:[
 {img:"img/bfly_macro.jpg",fovUm:16000,scope:"macro",caption:"Peacock butterfly eyespot. The colours are made of thousands of scales.",x:0.55,y:0.5,credit:credit("bfly_macro")},
 {img:"img/scale_sem.jpg",fovUm:220,scope:"sem",caption:"One wing scale under the SEM, covered in long ridges.",x:0.5,y:0.5,credit:credit("scale_sem")},
 {img:"img/scale_sem2.jpg",fovUm:5,scope:"sem",caption:"Ridges and cross-ribs, finer than a wavelength of light.",credit:credit("scale_sem2")}]},
{id:"into-blood",name:"Into blood",steps:[
 {img:"img/blood.jpg",fovUm:700,scope:"brightfield",caption:"A blood smear at low power. Each pink dot is a red cell.",x:0.45,y:0.6,credit:credit("blood")},
 {img:"img/blood_sem.jpg",fovUm:30,scope:"sem",caption:"Red cells, white cells and platelets in 3D under the SEM.",credit:credit("blood_sem")}]},
{id:"into-leaf",name:"Into a leaf",steps:[
 {img:"img/leaf_xs2.jpg",fovUm:800,scope:"brightfield",caption:"A stained slice across a leaf: layers of cells and air spaces.",x:0.5,y:0.5,credit:credit("leaf_xs2")},
 {img:"img/stomata_lm.jpg",fovUm:450,scope:"brightfield",caption:"The skin of a leaf, peeled off: jigsaw cells and pores.",x:0.55,y:0.5,credit:credit("stomata_lm")},
 {img:"img/stoma_sem.jpg",fovUm:100,scope:"sem",caption:"One pore (stoma) in relief under the SEM.",x:0.5,y:0.5,credit:credit("stoma_sem")},
 {img:"img/chloro.png",fovUm:7,scope:"tem",caption:"Inside a leaf cell: a chloroplast, sliced thin for the TEM.",credit:credit("chloro")}]},
{id:"into-snake",name:"Into snake skin",steps:[
 {img:"img/snake_macro.jpg",fovUm:300000,scope:"macro",caption:"A speckled kingsnake: overlapping scales, each with a yellow spot.",x:0.45,y:0.55,credit:credit("snake_macro")},
 {img:"img/snake_sem.jpg",fovUm:2500,scope:"sem",caption:"Shed snake skin under the SEM. Raised lines mark the borders between scales.",credit:credit("snake_sem")}]},
{id:"into-fly",name:"Into a fly's eye",steps:[
 {img:"img/fly_macro.jpg",fovUm:7000,scope:"macro",caption:"A fly whose head is nearly all eye.",x:0.4,y:0.45,credit:credit("fly_macro")},
 {img:"img/flyeye_sem.jpg",fovUm:200,scope:"sem",caption:"Single lenses (ommatidia) of a fruit fly eye, with bristles between.",credit:credit("flyeye_sem")}]},
{id:"into-diatom",name:"Into a diatom",steps:[
 {img:"img/diatom_bf.jpg",fovUm:800,scope:"brightfield",caption:"Diatomaceous earth in brightfield: faint glass shells.",x:0.5,y:0.5,credit:credit("diatom_bf")},
 {img:"img/diatom_sem.jpg",fovUm:21,scope:"sem",caption:"One diatom shell under the SEM, with rows of tiny pores.",credit:credit("diatom_sem")}]},
{id:"into-carbon",name:"Into carbon atoms",steps:[
 {img:"img/graphene.jpg",fovUm:0.022,scope:"tem",caption:"Graphene: one layer of carbon atoms, imaged by TEM.",x:0.25,y:0.5,credit:credit("graphene")},
 {img:"img/graphite_stm.jpg",fovUm:0.0025,scope:"stm",caption:"Graphite atoms felt by an STM tip. Scale bar 0.5 nm.",credit:credit("graphite_stm")}]}
];

/* Original zoom ladder, kept exactly: [photo key, instrument, magnification, text]. */
window.ML_LADDER=[
{n:"A leaf",steps:[["fern_sori","Hand lens and stereo","10×–50×","Start with what the eye and a stereo microscope can see: the surface of a whole frond."],["leaf_xs2","Compound microscope","40×–100×","Slice a leaf thin and stain it. Now the layers of cells and air spaces appear."],["stomata_lm","Compound microscope","400×","Peel the skin of the leaf to find its breathing pores."],["stoma_sem","SEM","thousands of times","An electron beam shows one pore's surface in sharp relief."],["chloro","TEM","12,000×","Inside one leaf cell: a chloroplast, where light becomes sugar."],["chloro2","TEM","85,000×","The stacked membranes inside the chloroplast."]]},
{n:"A butterfly wing",steps:[["bfly_macro","Stereo","10×–50×","Colour patches on the wing turn out to be made of scales."],["scale_sem","SEM","hundreds of times","One scale, covered in long ridges."],["scale_sem2","SEM","tens of thousands of times","Ridges and cross-ribs smaller than a wavelength of light. This structure creates much of the wing's colour."]]},
{n:"Blood",steps:[["blood","Compound microscope","100×","A smear at low power: thousands of red cells, each a tiny dot."],["blood_sem","SEM","several thousand ×","The same kinds of cells in 3D. The dimple in each red cell is now obvious."]]},
{n:"A diatom",steps:[["diatom_bf","Brightfield","100×–400×","Glass shells, faint against the bright background."],["diatom_df","Darkfield","100×–400×","The same slide lit from the side. The shells glow."],["diatom_sem","SEM","several thousand ×","One shell's surface, with pores the light microscope could not separate."]]},
{n:"Snake and frog skin",steps:[["snake_macro","Eye and stereo","1×–50×","Skin as we see it: overlapping scales."],["snake_sem","SEM","tens to hundreds of times","The shed outer layer of the skin, with the outline of each scale."],["frog_100x","Compound microscope","100×","Frog skin for comparison: no scales. A thin stained strip, 6.1 mm long."],["frog_hist","Compound microscope","100×–400×","Sliced and stained, the frog's mucus and poison glands show clearly."]]}
];

/* The rest of the original's data. */
var photos={};Object.keys(META).forEach(function(k){if(S[k]){photos[k]={key:k,img:"img/"+META[k].file,n:S[k].n,w:S[k].w,z:S[k].z,s:S[k].s,scope:FOV[k]?FOV[k][1]:S[k].s,fovUm:FOV[k]?FOV[k][0]:null,credit:credit(k)};}});
window.ML_ORIG={
META:META,S:S,photos:photos,
SCOPES:[
{id:"stereo",name:"Stereo microscope",range:"10×–50×",limit:"about 5–10 µm",view:"round",
 how:"Two separate light paths, one for each eye, give a true 3D view of a whole object. Light bounces off the surface, so the sample can be thick and solid.",
 sample:"Whole, uncut things: insects, skin, leaves, crystals. Living animals are fine.",cant:"Single cells and bacteria are too small for it."},
{id:"bright",name:"Compound (brightfield)",range:"40×–1,000×",limit:"about 0.2 µm (200 nm)",view:"round",
 how:"Light shines up through a thin sample, an objective lens magnifies it and the eyepiece magnifies it again. The specimen looks dark on a bright background.",
 sample:"Thin, see-through samples on a glass slide. Stains add colour and contrast.",cant:"Unstained living cells are nearly invisible, and anything smaller than about 200 nm blurs together because of the wavelength of light."},
{id:"dark",name:"Darkfield",range:"40×–1,000×",limit:"about 0.2 µm",view:"round",
 how:"A stop in the condenser blocks the direct beam. Only light scattered by the specimen reaches the lens, so it glows on a black background.",
 sample:"Unstained, living or very thin things: pond life, diatoms, thin spiral bacteria.",cant:"Thick samples scatter too much light and wash out."},
{id:"phase",name:"Phase contrast",range:"100×–1,000×",limit:"about 0.2 µm",view:"round",
 how:"Light slows down slightly as it passes through a cell. A ring in the objective turns those tiny delays into light and dark, so clear cells show detail with no stain.",
 sample:"Living, unstained cells in a dish or on a slide.",cant:"Thick samples give bright halos and blur."},
{id:"fluor",name:"Fluorescence",range:"100×–1,000×",limit:"about 0.2 µm",view:"round",
 how:"The sample is tagged with dyes or proteins that glow. One colour of light excites them and they give off another colour, which is all the camera collects. Confocal models scan with a laser to cut out blur.",
 sample:"Cells and tissues labelled with fluorescent dyes or proteins such as GFP. Living cells work.",cant:"Anything not labelled stays dark. Colours show which label is where. They are not the natural colours of the cell."},
{id:"sem",name:"Scanning electron (SEM)",range:"10×–200,000×",limit:"about 0.5–1 nm",view:"screen",
 how:"A fine beam of electrons sweeps across the surface in a vacuum. Detectors count the electrons knocked back, building a picture with huge depth that looks 3D. The image is grey: electrons carry no colour, so any colour is added afterwards.",
 sample:"Dry, solid surfaces, usually coated with a thin layer of metal.",cant:"Ordinary SEM needs a vacuum, so nothing alive survives. It shows surfaces only, never insides."},
{id:"tem",name:"Transmission electron (TEM)",range:"1,000×–1,000,000×+",limit:"below 0.05 nm (50 pm) on the best instruments",view:"screen",
 how:"Electrons are fired straight through an extremely thin slice. Dense parts block more electrons and look darker. It reaches the highest resolution of any microscope here.",
 sample:"Slices thinner than about 150 nm, or tiny particles such as viruses dried on a film.",cant:"Nothing alive and nothing thick. Samples sit in a vacuum and need long preparation."},
{id:"probe",name:"Scanning probe (AFM and STM)",range:"up to 10,000,000×+",limit:"single atoms on flat surfaces",view:"screen",
 how:"No lenses. A needle with a tip a few atoms wide is dragged over the surface line by line. An atomic force microscope (AFM) feels the tiny force on the tip. A scanning tunnelling microscope (STM) measures a tiny electric current. A computer turns the heights into a picture.",
 sample:"Very flat surfaces: crystals, DNA or single molecules laid on mica or silicon.",cant:"Rough or tall samples, and fast-moving things. A scan takes time. The colours are a height map chosen by the computer."}
],
/* original scope id -> new scope id */
SCOPEMAP:{stereo:"stereo",bright:"brightfield",dark:"darkfield",phase:"phase",fluor:"fluor",sem:"sem",tem:"tem",probe:"afm"},
RUL:[
{n:"Finest detail the eye can separate",m:2e-4,lim:1},{n:"Grain of table salt",m:3e-4},{n:"Paramecium",m:2.5e-4},{n:"Width of a human hair",m:7.5e-5},
{n:"Pollen grain",m:3e-5},{n:"Red blood cell",m:7.5e-6},{n:"E. coli bacterium (length)",m:2e-6},{n:"Mitochondrion (width)",m:7e-7},
{n:"Light microscope limit",m:2e-7,lim:1},{n:"SARS-CoV-2 virus",m:1e-7},{n:"Tobacco mosaic virus (width)",m:1.8e-8},{n:"DNA double helix (width)",m:2e-9},
{n:"SEM limit",m:5e-10,lim:1},{n:"Gap between gold atoms",m:2.9e-10},{n:"Carbon atoms in graphene",m:1.42e-10},{n:"Best TEM limit",m:5e-11,lim:1}],
RUL_NEW:[
{n:"Human egg cell",m:1.2e-4,add:1},{n:"Salamander skin gland (they range 50–500 µm)",m:2e-4,add:1},{n:"Human skin cell",m:3e-5,add:1},
{n:"Micro-ridge on a snake scale (spacing)",m:1e-6,add:1},{n:"Ribosome",m:2.5e-8,add:1},{n:"DNA width (2 nm)",m:2e-9,add:1},{n:"Hydrogen atom (diameter, about 0.1 nm)",m:1e-10,add:1}],
LR:["Living pond life in water","Thin stained tissue slice","Whole insect","Bacteria","Virus","Atoms on a crystal"],
LT:{stereo:["p|You see whole living animals such as water fleas moving. Single cells are too small at 50×.","p|It works, but at 50× you cannot pick out single cells in the slice.","y|This is what it is built for: a solid, uncut object lit from above and seen in 3D.","n|Bacteria are about 1 µm. A stereo microscope cannot separate details that small.","n|Far too small. Viruses are about a thousand times below its limit.","n|Atoms are about a hundred thousand times too small."],
bright:["p|It can, but living cells are almost clear, so they show very little contrast without stain.","y|The standard use. Stains give colour and contrast to a slice thin enough for light to pass through.","n|Light cannot pass through a thick, opaque body. You would see a black shape.","y|Yes, once stained, at 1,000× with an oil-immersion lens.","n|Most viruses are smaller than about 200 nm, the smallest detail visible light can separate.","n|Atoms are about a thousand times smaller than the wavelength of light."],
dark:["y|Clear living things glow brightly against black.","p|It works, but stain is not needed here. Darkfield is meant for unstained samples.","n|Too thick. It scatters light everywhere and washes out the view.","y|Yes. Very thin bacteria such as spirochetes are easier to find this way than in brightfield.","n|Still limited by the wavelength of light.","n|Still limited by the wavelength of light."],
phase:["y|The best light method for clear living cells. No stain, so the cells stay alive.","p|It works, but phase contrast is made for unstained samples. Stained ones do better in brightfield.","n|Too thick. Phase contrast needs thin samples.","y|Yes. Living bacteria show clearly without stain.","n|Still limited by the wavelength of light.","n|Still limited by the wavelength of light."],
fluor:["y|Yes, if the cells carry a fluorescent dye or protein such as GFP.","y|Yes, with fluorescent stains. Each stain lights up one kind of structure.","p|Thick samples blur. A confocal microscope, which scans with a laser, handles them better.","y|Yes, once labelled.","p|A single labelled virus can show as a dot of light, but its shape cannot be seen.","n|Still limited by the wavelength of light."],
sem:["n|An ordinary SEM works in a vacuum, and samples are dried and coated in metal. Special environmental SEMs can take wet samples.","p|It shows only the cut surface, not the stained colours or the inside.","y|Dried and coated, an insect gives a sharp picture with great depth.","y|Yes. Their shape and surface show clearly.","y|Yes, as small bumps on a surface. Fine internal detail needs a TEM.","n|An SEM separates details down to about 0.5–1 nm. Atoms sit closer together than that."],
tem:["n|Samples sit in a vacuum and must be thinner than about 150 nm.","y|Yes, if the slice is ultra-thin and stained with heavy metals instead of coloured dyes.","n|Far too thick for electrons to pass through. It would have to be cut into ultra-thin slices.","y|Yes, as thin slices or dried whole on a film.","y|The classic tool for seeing viruses and their shapes.","y|High-resolution TEM shows columns of atoms in thin crystals."],
probe:["p|An AFM can scan living cells under liquid, but slowly, so fast swimmers are out.","p|It can map the height of the slice surface. It does not see colour.","n|Far too tall and rough. The tip only travels a few micrometers up and down.","y|Yes, fixed to a flat surface.","y|Yes. Single virus particles can be measured.","y|On a clean flat surface, each atom shows as a bump."]},
LM:[["diatom_bf","Brightfield","Light passes straight through. Clear glass shells barely change it, so they are hard to see. This is why clear specimens usually get stained."],
["diatom_df","Darkfield","The direct beam is blocked. Only light bent or scattered by the shells reaches your eye, so they shine on black."],
["diatom_ph","Phase contrast","Light that passes through glass falls slightly behind light that misses it. The microscope converts that delay into brightness, so thickness shows as shading."]],
MS:[["ecoli","E. coli (SEM). Scale bar at the bottom reads 2 µm",2,"µm"],["gram","Staph bacteria (brightfield). Scale bar is 10 µm",10,"µm"],["tmv","Tobacco mosaic virus (TEM). White scale bar is 100 nm",100,"nm"],["phage","T2 virus (TEM). Scale bar is 100 nm",100,"nm"],["cd_afm","CD surface (AFM). Axis marks are 2 µm apart",2,"µm"],["diatom_sem","Diatom (SEM). Scale bar at the bottom reads 2 µm",2,"µm"],["graphite_stm","Graphite atoms (STM). Scale bar is 0.5 nm",0.5,"nm"],["frog_100x","Frog skin strip. The strip is 6.1 mm long",6.1,"mm"]],
FS:["onion","mitosis","stomata_lm","blood","paramecium","stem","hela_ph","volvox_df"],
UNITS:[["Millimeter","1 mm = 0.001 m","The smallest marks on a ruler. A grain of table salt is about a third of one."],["Micrometer","1 µm = 0.001 mm","Also called a micron. Cells and bacteria are measured in these."],["Nanometer","1 nm = 0.001 µm","Viruses, DNA and the parts inside a cell."],["Picometer","1 pm = 0.001 nm","Atoms and the gaps between them. 100 pm is also called 1 ångström (Å)."]],
NOTE:"All specimen photographs are real micrographs and macro photographs from Wikimedia Commons, used under the licence shown beside each one, with the author credited there. Typical sizes are textbook ranges for that kind of specimen, not measurements of the exact object in the photo."
};
})();
