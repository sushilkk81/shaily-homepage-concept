/* =========================================================
   Shaily website concept — editable content
   Edit text here; pages update automatically.
   ========================================================= */
var R = (document.currentScript && document.currentScript.dataset.root) || '';
/* ---------- Image catalogue: every image used on shaily.naked.dev and innovations.naked.dev ----------
   Referenced in content as 'nk<number>'. A/ and B/ are the two image CDNs behind the agency's sites. */
var NK_A = 'https://d7g70at8z2wm1.cloudfront.net/media/images/', NK_B = 'https://d2tcge7dwi4nft.cloudfront.net/media/images/', NK_BM = 'https://d2tcge7dwi4nft.cloudfront.net/media/';
var NK = [
  'https://shaily.naked.dev/images/shaily-logo.webp',
  'A/4lTCwTMBfEGbs8d8WJov-c167x169x1587x1058-780w-ikea-godmorgon-shaily-colours-white.webp',
  'A/B30JZlD6QqxhWEoIDauf-780w-ikea-mammut-children-s-stool.webp',
  'A/PJbLansc75u7JlXgfWpX-c0x0x2000x1333-780w-switchgears.webp',
  'A/cUhdwMAFQFKMOzkomu7l-c340x325x4852x3235-2560w-consumer-kallas-family-shaily-dark-green.webp',
  'A/1mLhL50W1No4PQHHLiGb-c0x1651x4640x3093-2560w-0r9a1151.webp',
  'A/95kdZjL9GcZck8HEBSnR-2560w-neo-banner.webp',
  'A/dKSrupPvMGfpnyylivt7-c0x127x2048x1365-2048w-shaily-cphi-2026-09.webp',
  'A/xbWFhPdEU6zE2J9NvFgF-c0x116x1086x724-1086w-rick-davidson.webp',
  'A/n6k323asI0txvaQwsvi2-c0x217x1500x1000-1500w-stefan-bohling-extended.webp',
  'A/M6NXKKrKVsTKXdRdoY0Y-1169w-screenshot-2026-01-08-at-14-00-15-cropped.webp',
  'A/gA8fRZEQQyjcknwCCSFU-0r9a0028-jpg',
  'A/Tc4trerSyc6Jm37f6ZAA-world-map-3-scaled-png',
  'A/hBOsZbU6NtTMT1ZaLzYy-c0x4x175x175-175w-amit-sanghvi.webp',
  'A/u0LjkiTKEnH2yDDKQPkk-c0x4x175x175-175w-mahendra-sanghvi.webp',
  'A/B8GrCbgS17U83v9imPMp-c0x4x175x175-175w-tilottama-sanghvi.webp',
  'A/QNu02oWUlm06HViYoeBI-c0x4x175x175-175w-ranjit-singh.webp',
  'A/qiRQZtr7xuU7oHdtYmnf-c0x4x175x175-175w-shailesh-ayyangar.webp',
  'A/rRRPWGUsdrqWrIlk9RWA-c0x3x175x175-175w-laxman-sanghvi.webp',
  'A/eV28p9wmGkmIehsWcvqd-c0x4x175x175-175w-samaresh-parida.webp',
  'A/yYyW97knJVcgweDyQcPN-c0x4x175x175-175w-sangeeta-singh.webp',
  'A/MYW9t8aSQPSeaMj7e8Tl-healthcare-lab-equipment-jpg-jpeg',
  'A/plEXfwdFRS4Kjj2hZKkP-tool-room-crane-jpeg',
  'A/leG8nLoT7qgN37fRZYrv-cmm-close-up-jpeg',
  'A/98lLhM4URafIzIhXUSCx-quality-control-checking-lakme-compact-jpeg',
  'A/YwZ4Zp5FQvqQRVTcgcSP-recycle-plastics-jpg',
  'A/tMWVETY9SjiubgICGUi0-solar-power-jpeg',
  'A/ta8qBgHSCIZ5COiSikXA-lean-sigma-jpg',
  'A/3UHFEmZrRkqTMyjltPyi-sustainability-2-jpeg',
  'A/tMa6yx1SI60ntZ9yuveY-ikea-kalas-cups-stacking-2-jpg',
  'A/JHTeHXXdHdC6Yhe2t2xG-c0x114x1374x687-1374w-consumer-injection-moulding-cropped.webp',
  'A/7M6Sc3n8igPnyGnmhqbI-c339x771x522x522-522w-consumer-printing-and-foiling.webp',
  'A/vlmrHIB9k5YjsjFU3VfM-c0x280x1000x750-1000w-consumer-pvd-2.webp',
  'A/WUNw29154H0MlqXz08s9-c136x297x1209x605-1209w-consumer-powder-coating.webp',
  'A/s5fZfH1dKdj2Y4gAVX3z-c358x0x1333x1333-1333w-consumer-steel-fabrication.webp',
  'A/i3ZzVj0umPqLeR4PVuoW-2000w-ikea-kallas-family-black-bg.webp',
  'A/OB9whXKC8DzViHBY7Mmc-2000w-ikea-bolmen-toilet-brush.webp',
  'A/BYa7VTpPNhIs1WJ0Dj9Z-2000w-ikea-octopus.webp',
  'A/eIyXQ68cxmpZuMlTnrDs-2000w-ikea-mammut-children-s-chair.webp',
  'A/zhbCx2dNRCajUqM5dCzs-c0x0x2000x1125-2000w-ikea-washing-up-brushes.webp',
  'A/FJ16JCa9Q4CRgm2QApyi-1460w-dsc-2916-jpg.webp',
  'A/SHF8w40vrmiCdNerDgut-2000w-dsc-3199-shadow-small.webp',
  'A/ZC5MJ5oXh4h0x9f6Nbnn-2000w-lakme-compact.webp',
  'A/R3Vry8INuSzUXbue2ysL-2000w-lakme-mousse-white.webp',
  'A/U9mqv4mCSZOSbDaZnnwI-dsc-2988-jpg-jpeg',
  'A/tPXckpZkQpqsSJYW42LE-steel-furniture-drawer-units-jpg',
  'A/mZwYMY3S3iaqhFuZPFNx-0r9a0077-jpg',
  'A/d0SbSsvERX6Ajw6Pg88y-tool-machining-detail-jpg',
  'A/JyL7zGMRHav0Ivf4AmZm-injection-molding-automation-jpg',
  'A/ESmTJguVQTq1JUtf5NmU-do5pvwugqd2glaffdpsd-1200w-dsc-3294-jpg',
  'A/pbJbWrbCMemX1zeVkqqI-2000w-pvd-vacuum-metalising-2.webp',
  'A/qfnGyfeDRCuDwkYTFolS-c130x183x1354x1016-1354w-0r9a0726.webp',
  'A/zJHWg8rjweMunnoQ84Nj-2560w-vacuum-metalizing-detail.webp',
  'A/mw47LkSCRJRp6xTklfT0-2000w-vacuum-metalising-plant.webp',
  'A/z6wmA7rnPPpQoQzg7f9f-2000w-pvd-vacuum-metalising.webp',
  'A/EZFc3clqR6bDUbNxBctg-istock-000019303017-large-scaled-jpg',
  'A/2Ko5st7BKftzcZFnoUwx-c415x0x5049x2840-2560w-dji-0187.webp',
  'A/vQsJbFpRF2uwUCxi0Ufw-steel-plant-laser-cutting-copy-jpg',
  'A/jKxXAk18FuzR4AKe3A1O-c0x1172x4640x2610-2560w-0r9a1176.webp',
  'A/ZBLEEfaXgN4D6h2VuhTh-c0x0x3000x2000-2560w-switchgears-grey.webp',
  'A/BXy400zuAOxY4C8GNLY9-c0x0x6960x4640-2560w-0r9a1185.webp',
  'A/CxyDfLCNQvSkiZVcyhxQ-metal-to-plastic-2-jpg',
  'A/qFbEDnLksjSzKJTORBg4-2000w-switchgears-2.webp',
  'A/BVTSKpgsQSKp3elMt9eZ-2560w-automotive-precision-parts-scaled.webp',
  'A/90sxz8U5QWqVAJvV2nSO-2000w-ge-knobs-family.webp',
  'A/JSH3XXOLfU0bi1r5cHGI-2560w-0r9a1145.webp',
  'A/dcXMXzIsrhD7AbVfichS-2000w-metal-to-plastic.webp',
  'A/aH2zBzXiU1iKNnueRwyM-2560w-0r9a1191.webp',
  'A/4cuHjEOmT0aNel5N6BKg-2000w-led-fittings.webp',
  'A/2KIjF46h7gUjq82nyg5B-c0x0x6960x3915-2560w-0r9a7735.webp',
  'A/Zb1BCIdNVEWZmLUwZqh2-2560w-0r9a0902.webp',
  'A/eapPl7mcP2U2f5EOCo9v-c455x256x2745x1544-2560w-switchgears-banner.webp',
  'A/Ka7a1nNgrKH3vWvZmSEW-2560w-investors.webp',
  'A/PMjzOPzpzAhLYbkoCqkS-c1177x0x3323x1869-2560w-annual-report-banner.webp',
  'A/dhIdYXosSxiI4Fe0Ak2o-1600w-invent-the-future.webp',
  'A/J75Wv1cASsy2eiYx4KPf-800w-legacy-of-excellence.webp',
  'A/rBlXWSyzQESeGAQhJQM2-800w-certified-to-lead-committed-to-excel.webp',
  'A/HsKLHCVgTBzex0RPeuW4-1600w-img-20250203-wa0042.webp',
  'A/X96ae9szJH0uvDenj3OU-c0x122x2000x1125-2000w-tool-machining-not-cropped.webp',
  'A/fdzo7PxrSdKmnatibRkV-drone-campus-jpg',
  'A/oMLM5GjnWuTEpyck5XRt-c0x384x2048x1152-2048w-shaily-cphi-2026-08.webp',
  'A/WOhxp23oTyXzGyRxLBe9-c0x0x2500x1406-2500w-rick-davidson-banner.webp',
  'A/xddvMcgbUUJvuV6lJxn5-c78x0x2844x1600-2560w-stefan-bohling-banner.webp',
  'A/bZM26qtH4MTAALqAq66F-c0x375x6960x3915-2560w-0r9a3755.webp',
  'B/iPimDal5f1FBa7qiM4Rf-173w-harmony-2-vertical.webp',
  'B/8tPTnAwg2tmXs0N7byid-2560w-cad-injection-device-screen.webp',
  'B/HkiIwyKJHyjefhATjhbm-c8x0x3004x1690-2560w-neo-in-hand.webp',
  'B/7e3nR4581furEd5Mvvec-2000w-f2tnwlojqz2zt1oqjery-2000w-shaily-innovations-header-jpg.webp',
  'B/mqMHFB6oPZwiomNGssWu-800w-9c4c07pxsngcjqsk6gox-800w-new-cleanroom-assembly-corridor-jpg.webp',
  'B/UfGJusFo6tSh1brwtiFu-800w-tilluts7tucdsqyomuqb-800w-jsw-healthcare-injection-moulding-jpg.webp',
  'B/46dd4j3Y41GDy7lyu30q-800w-irvkabvvsjylz0wnmrom-800w-ultrasonic-welding-jpg.webp',
  'B/9R1nfofXcA6cjm7SWd8C-800w-vptnvn7lrxwpik8hjrja-800w-rotary-pad-printing-2-jpg.webp',
  'B/kvewlRbsLFruZVlgY1te-800w-r5lthnwuqbowycxhq5qy-800w-zeiss-ct-external-3-4-jpg.webp',
  'B/RJwEQSLjJTcmfZxsbGU6-800w-lpcgkyxtquwa0qvizazv-800w-keyence-jpg.webp',
  'B/GYxUS1sftK2ieFkpeEg3-800w-ut0085motiwlfvf4qys6-800w-metrology-o-inspect-jpg.webp',
  'B/R2wX6ayCPKK7J1HlhrPN-2000w-zzmr1bgsqq6tfnxiacmz-2000w-clean-room-banner-image-jpg.webp',
  'B/WsfuRZ1dY8PPIBg5wQDw-167w-neo-vertical-shadow.webp',
  'B/43ZnEOJIcOMSS3TVlca7-167w-neo-vertical.webp',
  'B/uwiVIGuy1596LhSWyQYQ-173w-harmony-2-vertical-shadow.webp',
  'B/CY0Bn4US1V0d9QNGHYxz-111w-axiom-vertical-shadow.webp',
  'B/bKBvJFdVbQCbZIOBSiC9-111w-axiom-vertical.webp',
  'B/3ic3nPtfiWXY4LQ6IMJd-235w-protean-vertical-shadow.webp',
  'B/cgsbeLSaWeKAqrTfcS89-235w-protean-vertical.webp',
  'B/jtgbbRMU0bKG8KGqPdrA-101w-toby-vertical-shadow.webp',
  'B/yttX3RdfkIYqN5mI7lEU-101w-toby-vertical.webp',
  'B/ViQVpSwtn55eNoD7pxRu-137w-tristan-vertical-shadow.webp',
  'B/T9NGDGN75F7q8D3fcZbe-137w-tristan-vertical.webp',
  'B/IPDXtwlGscs5oiZ5K22F-173w-toby-reusable-vertical-shadow.webp',
  'B/oqvwX7O9025d6SHYY1el-173w-toby-reusable-vertical.webp',
  'B/KSewCEkVksf6Dw4COHat-85w-toby-eu-vertical-shadow.webp',
  'B/kBmVVhOIghp4HzItRqyC-85w-toby-eu-vertical.webp',
  'B/G72qNU0nESp70EdFXsOV-172w-maxim-vertical-shadow.webp',
  'B/2DBmutET0MhfZXRHqvvA-172w-maxim-vertical.webp',
  'B/cyjNUHcBbpWpV9uSzIUb-85w-axiom-max-vertical-shadow.webp',
  'B/n6uD6qXwApHaTe6klB1S-85w-axiom-max-vertical.webp',
  'B/UzIkhzRaWWoaHhvkXrlW-161w-mira-vertical-shadow.webp',
  'B/e5WinjoPpMw0Jihbo0sD-161w-mira-vertical.webp',
  'B/57nhWZo6zJBnILHTiHPg-157w-shailysafe-vertical-shadow.webp',
  'B/4NlqAhBUzxmBn75tXF9j-157w-shailysafe-vertical.webp',
  'B/ivi7JrNiIji58NFxDJHK-c0x0x6960x3915-2560w-hmf-0341.webp',
  'B/B3rEYl4IKwMYCdOGMQsB-1332w-neo-horizontal.webp',
  'BM/ZqFbHUHjNqOmQhv5AeBy-ifizzhj2unmm43hay7iv-shaily-platforms-brochure-2026-web-pdf-thumbnail.webp',
  'B/yCBtYLGv549FfJZyK3mh-c0x306x3012x1694-2560w-neo-banner.webp',
  'B/upqWxT7V2MhXXDBKTdAd-1333w-harmony-2-horizontal.webp',
  'B/sJpkYdnB5ZcHxewDn03X-2560w-harmony-2-push-dial.webp',
  'B/oqVRjXEyfak16DQsBibu-1090w-axiom-horizontal.webp',
  'B/4NB8mn9Lfio4z6LxylWt-975w-protean-horizontal.webp',
  'B/JmjzVeZDU4KCb5KPKzxF-1333w-toby-horizontal.webp',
  'B/nd479N0PUhByi9lmKb2N-1333w-tristan-horizontal.webp',
  'B/ukkQmUqxyM4HM1D1ovdI-1333w-toby-reusable-horizontal.webp',
  'B/3OnLKeOSpnu7EutKJ9d0-2560w-toby-reusable-resetting-device.webp',
  'B/KaneLBfwIo0Xl6L3NKw1-1333w-toby-eu-horizontal.webp',
  'B/lRcxYGBu75CE1E0WbucF-1332w-maxim-horizontal.webp',
  'B/1hJZ3aF3K0H4W5T4IrMo-1332w-axiom-max-horizontal.webp',
  'B/9CzFabzSRBImbAUAa5KQ-2560w-axiom-max-in-hand.webp',
  'B/DZ4YSAU65DABVAchAAFO-1333w-mira-horizontal.webp',
  'B/TwXXVenHZ2eudc11zm8Y-1333w-shailysafe-horizontal.webp',
  'B/aNLqcXNUWIq0JQQJTXWi-c0x0x3209x2139-2560w-prototype-device-validation.webp',
  'B/RMk2DU8d2HCMTXO20eAR-c170x0x2529x1686-2529w-design-review-component-part.webp',
  'B/mNhHdu7yguv8yYmp5W9D-2560w-cad-injection-device-screen.webp',
  'B/F9eyOINOgvHnMyTszuNP-1035w-vsmmybhqczr5rhnfvs2w-1035w-quality-and-risk-assessment-2x-png.webp',
  'B/FKy0SJ2wz3uFe9wRyZfX-c0x0x6960x4640-2560w-pharma-quality-control.webp',
  'B/o9Mi0cqcEBwpKKwml3do-c1x0x3810x2143-2560w-shaily-innovations-lab.webp',
  'B/TKlZinKIPneJiCECqr5r-800w-5s9wrvbpqbo3yilsje2u-800w-vmm-pen-devices-1-jpg.webp',
  'B/ve5fJke72hPDRCOvKHZO-800w-kxwhs7frguufktznvdpo-800w-ultrasonic-welding-jpg.webp',
  'B/jVjoZ1PbuKS6gxQpuMIV-800w-iw6pj6dlqzocsm98kyvz-800w-tool-machining-jpg.webp',
  'B/CqfXfLzm318pwx6ZNjcG-800w-te8aw4w4shs6f9nmtkme-800w-automation-sortimat-jpg.webp',
  'B/UEpPni4ZMxRZtos3VwYB-1035w-efefs5qrhkyzuwkqorcw-1035w-healthcare-quality-control-lab-2-jpg.webp',
  'B/aNWsq900l4GsoIISf8xS-800w-b41ttwgruawgundyyfeo-800w-logistics-ikea-plant-jpg.webp',
  'B/A1v5e9u7aZl2WBZhdQY2-2560w-all-star-pen-grey-background.webp',
  'B/YQuHPDFfFM7KWZyOTd4C-c70x192x1978x1113-1978w-shaily-cphi-2026-05.webp',
  'https://innovations.naked.dev/images/shaily-innovations-stacked-logo.webp'
].map(function (u) { return u.replace(/^A\//, NK_A).replace(/^BM\//, NK_BM).replace(/^B\//, NK_B); });
var IMG = function (n) { if (/^https?:/.test(n)) return n; var m = /^nk(\d+)$/.exec(n); if (m) return NK[+m[1]]; var b = /^board-(.+)\.webp$/.exec(n); if (b && typeof BOARD_IMG !== 'undefined' && BOARD_IMG[b[1]]) return NK[+BOARD_IMG[b[1]].slice(2)]; return R + 'assets/img/' + n; };
/* Devices: vertical cut-out + matching shadow layer, as on the agency's product pages */
var DEVS = { neo: [97, 96], harmony: [84, 98], axiom: [100, 99], axiommax: [114, 113], protean: [102, 101], toby: [104, 103], tristan: [106, 105], tobyr: [108, 107], tobyeu: [110, 109], maxim: [112, 111], mira: [116, 115], lan: [118, 117] };
var DEV = function (n) { var d = DEVS[n.replace(/_[a-z]$/, '').replace('toby225', 'toby')]; return d ? NK[d[0]] : R + 'assets/dev/' + n + '.webp'; };
var DEVSH = function (n) { var d = DEVS[n.replace(/_[a-z]$/, '').replace('toby225', 'toby')]; return d ? NK[d[1]] : ''; };
var DEVHTML = function (n, cls, style) { var s = DEVSH(n); return '<span class="dv ' + (cls || '') + '"' + (style ? ' style="' + style + '"' : '') + '>' + (s ? '<img class="shd" src="' + s + '" alt="">' : '') + '<img class="dvi" src="' + DEV(n) + '" alt=""></span>'; };
var VIMEO = { header: '1249819792', axiommax: '1154981021', plastindia: '794281063', pvd: '1250624259' };
var SHAILY_STATIC = 'https://static.shaily.com/images/';

var SITE = {
  regOffice: 'Survey No. 364/366, At & Po Rania, Taluka Savli, Vadodara 391780, Gujarat, India',
  corrOffice: '8, J P Nagar, Old Padra Road, Vadodara 390007, Gujarat, India',
  plants: ['Rania, Vadodara (three plants)', 'GIDC Halol, Panchmahal', 'Chandrapura, Halol–Savli Road (two plants)'],
  phonesGroup: ['+91 75748 05122', '+91 75748 05181'],
  pharma: { email: 'sales.pharma@shaily.com', india: '+91 6357 880 788', europe: '+44 (0)20 4615 1615', na: '+1 855 391 9989' },
  sales: 'sales@shaily.com',
  investors: { email: 'investors@shaily.com', bse: '501423', nse: 'SHAILY', link: 'https://shaily.com/investors/' }
};

/* ---------- Businesses (Our businesses + mega menu + quick-view pop-ups) ---------- */
var BUSINESSES = [
  { id: 'healthcare', name: 'Healthcare', url: 'healthcare/', color: 'teal', img: 'pens_lineup.webp',
    tagline: 'Self-injection platforms and drug-delivery devices for global pharma.',
    summary: 'Our fastest-growing business. Proprietary pen injectors, auto-injectors, an on-body injector, an eye applicator and primary pharmaceutical packaging — designed in the UK, made at scale in India.',
    facts: [['13', 'device platforms'], ['~35 mn', 'pens a year, installed capacity'], ['ISO 13485', 'MDSAP · ISO 15378']],
    points: ['Platforms behind the first generic semaglutide approvals in Canada', 'GLP-1, insulin, growth hormone, teriparatide and more', 'Clean-room moulding and automated assembly'] },
  { id: 'consumer', name: 'Consumer', url: 'consumer/', color: 'orange', img: 'cups_trays.webp',
    tagline: 'Products for homes and families, made for the world’s best-loved brands.',
    summary: 'Our founding business. Home furnishings, kitchen and storage, FMCG and personal-care packaging, and carbon-steel furniture — from design and tooling to finished, decorated products.',
    facts: [['10–25 yrs', 'customer relationships'], ['31+', 'countries served'], ['100%', 'renewable power']],
    points: ['Home furnishings, kitchenware, dining and storage', 'Personal-care and FMCG packaging', 'Decoration: pad printing, hot stamping, PVD, vacuum metallising'] },
  { id: 'key', name: 'Key Segments', url: 'key-segments/', color: 'green', img: 'auto_parts_black.webp',
    tagline: 'Industrial, consumer-electronics and semiconductor components at micron precision.',
    summary: 'Three growth engines on one precision platform: industrial components for automotive, appliances, lighting and power tools; precision internals for consumer electronics; and conductive trays for semiconductor assembly and test.',
    facts: [['+41%', 'industrial growth last year'], ['5 µm', 'tolerances'], ['IATF 16949', 'automotive quality']],
    points: ['Automotive, appliance, LED-lighting and power-tool parts', 'Precision internal components for consumer electronics', 'Conductive chip trays for semiconductor assembly and test'] }
];

/* ---------- Group numbers ---------- */
var NUMBERS = [
  ['1987', 'Our story began', 'plain'], ['31', 'Countries served', '+'], ['3,200', 'People', '+'],
  ['6', 'Manufacturing plants'], ['35', 'Million pens a year capacity', ' mn'], ['100', 'Renewable power', '%']
];

/* ---------- Did you know ---------- */
var FACTS = [
  'Some Shaily components weigh as little as 0.03 grams — and are moulded to tolerances of five microns.',
  'Shaily has been named best exporter of engineering plastic components by PLEXCONCIL for 21 consecutive years.',
  'Every unit of Shaily’s operating power now comes from renewable sources, including a 1.3 MW rooftop solar plant.',
  'ShailyPen Neo™ has zero dial extension and delivers its maximum dose in about four seconds.',
  'Shaily Mira™ can deliver up to 20 ml under the skin, programmable from one minute to two hours.',
  'Shaily is a licensed processor of Torlon, one of the toughest high-performance polymers.',
  'Shaily products reach customers in more than 31 countries from one base near Vadodara.'
];

/* ---------- News ---------- */
var NEWS = [
  { tag: 'Healthcare', date: 'FY 2025-26', title: 'Shaily-made semaglutide pens launch in Canada',
    text: 'A customer launched semaglutide pens manufactured by Shaily in Canada — one of the first markets to open after patent expiry. ShailyPen Neo™ and Harmony® 2 also launched commercially across India and other global markets.', img: 'pens_four.webp' },
  { tag: 'Healthcare', date: 'FY 2025-26', title: '₹423 crore, four-year pen-injector supply agreement',
    text: 'Shaily secured a four-year agreement with a large domestic pharmaceutical company for the supply of pen injectors.', img: 'pen_dose_window.webp' },
  { tag: 'Key Segments', date: 'FY 2025-26', title: 'Into the semiconductor supply chain',
    text: 'Shaily signed a supply agreement with a Korean technology partner to manufacture conductive chip trays for semiconductor assembly and test, as the partner’s intended sole manufacturing partner in India.', img: 'semi_tray.webp' },
  { tag: 'Key Segments', date: 'Q4 FY 2025-26', title: 'First consumer-electronics supplies begin',
    text: 'After multi-quarter qualification, Shaily began commercial supply of precision internal components to its first consumer-electronics customer.', img: 'pcb.webp' },
  { tag: 'Healthcare', date: 'FY 2025-26', title: 'New eye-applicator platform commissioned',
    text: 'A new eye-applicator platform was commissioned for a customer, with commercialisation targeted for FY 2026-27. A customer also received EMA approval for a teriparatide product using a Shaily device.', img: 'device_trio.webp' },
  { tag: 'People', date: 'March 2026', title: 'Joe Kam joins as COO – Healthcare',
    text: 'Chi Hung (Joe) Kam, a two-decade veteran of SHL Medical and Flextronics who has managed nine manufacturing sites, joined as Chief Operating Officer – Healthcare.', img: 'cleanroom_line.webp' }
];

/* ---------- Leadership ---------- */
var BOARD = [
  { id: 'mahendra-sanghvi', name: 'Mahendra (Mike) Sanghvi', role: 'Executive Chairman',
    bio: 'Promoter and Executive Chairman, involved in Shaily’s operations since its inception in 1987. A chemical engineer from Wayne State University, USA, and a plastics technologist with an MBA diploma from the University of Toronto. He has served on the boards of PLEXCONCIL and PlastIndia, and is an executive member of the Organisation of Plastics Processors of India.' },
  { id: 'amit-sanghvi', name: 'Amit Sanghvi', role: 'Managing Director',
    bio: 'Managing Director since May 2015. An electrical engineer from the University of Ottawa with an M.Sc. in Supply Chain and Manufacturing from Penn State, he worked with Arete Inc., PAS Romania, Pepsi Bottling Group and Coca-Cola Bottling before joining Shaily as GM – Projects. He also serves on the boards of Shaily Innovations in London and Dubai.' },
  { id: 'laxman-sanghvi', name: 'Laxman Sanghvi', role: 'Executive Director',
    bio: 'A chartered accountant and law graduate who has overseen projects, procurement, stores, budget control and administration. He was instrumental in establishing the carbon-steel facility and in developing the plastics plant at Halol, and is a past President of the Panchmahals Industries Association.' },
  { id: 'tilottama-sanghvi', name: 'Tilottama Sanghvi', role: 'Whole-Time Director',
    bio: 'A science graduate involved in Shaily’s operations since inception. She has managed the export-oriented and Rania plants, oversees administration and stores across facilities, and contributes to project budgeting, planning and execution.' },
  { id: 'ranjit-singh', name: 'Ranjit Singh', role: 'Independent Director',
    bio: 'Over 36 years in industrial management. A mechanical engineer from BITS Pilani and an IIM Ahmedabad MBA, he has been Managing Director of Kalpataru Power Transmission and Global COO of Polyplex Corporation, and sits on the Board of Governors of IIM Jammu.' },
  { id: 'shailesh-ayyangar', name: 'Dr. Shailesh Ayyangar', role: 'Independent Director',
    bio: 'Over 36 years of healthcare leadership. An alumnus of IIM Ahmedabad and INSEAD, he led the Organisation of Pharmaceutical Producers of India as President for four years and held leadership roles at GlaxoSmithKline in India and the UK.' },
  { id: 'samaresh-parida', name: 'Samaresh Parida', role: 'Independent Director',
    bio: 'A chartered accountant and IIM Ahmedabad MBA with 36+ years across strategy, finance, operations and M&A in India, the USA, Latin America and Russia — including Vodafone, PepsiCo (CFO, New York) and Toyota.' },
  { id: 'sangeeta-singh', name: 'Sangeeta Singh', role: 'Independent Director',
    bio: 'A seasoned HR leader with 36+ years across human resources, employer branding, communications and operations, and a postgraduate in Strategic HR Management from Harvard Business School. She was India Head of KPMG’s Network of Women.' }
];
var OFFICIALS = [
  ['Sanjay Shah', 'Chief Strategy Officer'], ['Paresh Jain', 'Chief Financial Officer'],
  ['Chi Hung (Joe) Kam', 'Chief Operating Officer – Healthcare'], ['Harish Punwani', 'Company Secretary & Compliance Officer']
];

/* ---------- Certifications ---------- */
var CERTS = ['ISO 9001', 'IATF 16949', 'ISO 13485', 'ISO 15378', 'MDSAP', 'ISO 14001', 'ISO 50001', 'SA 8000', 'RBA', 'SCAN', 'AEO', 'ISCC Plus'];

/* ---------- Stories (group carousel, one per business) ---------- */
var STORIES = [
  { business: 'Healthcare', bg: 'teal', img: 'pens_four.webp', title: 'The device has become as critical as the drug',
    text: 'As therapies move from hospital to home, Shaily’s pen injectors and auto-injectors are helping generic and innovator partners bring GLP-1 and other injectables to patients — including the first generic semaglutide launches.', link: 'healthcare/' },
  { business: 'Consumer', bg: 'orange', img: 'bio_tableware.webp', title: 'Everyday products, made more responsibly',
    text: 'For brands in home furnishing, FMCG and personal care, Shaily designs, tools, moulds and decorates at scale — and is moving towards bio-based and recycled polymers without giving up a micron of quality.', link: 'consumer/' },
  { business: 'Key Segments', bg: 'green', img: 'semi_tray.webp', title: 'From pharma-grade precision to semiconductors',
    text: 'The discipline built in regulated healthcare now powers new frontiers: precision internals for consumer electronics, and conductive trays for semiconductor assembly and test.', link: 'key-segments/' }
];

/* ---------- Group capability explorer ---------- */
var CAP_GROUP = [
  { label: 'Facilities', eyebrow: 'India · UK · UAE', title: 'One integrated base, a global reach',
    desc: 'Six plants near Vadodara bring moulding, automation, tooling and metal capabilities together, with innovation in the UK and a growing presence in the UAE.',
    facts: ['Six plants at Rania and Halol, Gujarat', 'Shaily Innovations — R&D hub in the UK', 'Products shipped to 31+ countries', 'Connected to key suppliers and ports'],
    items: [{ src: 'fac_india.webp', cap: 'India manufacturing facility' }, { src: 'hall_wide.webp', cap: 'Moulding hall' }, { src: 'fac_ukstudio.webp', cap: 'Shaily R&D Studio, UK' }] },
  { label: 'Moulding', eyebrow: 'Precision moulding', title: 'Small parts, very large numbers',
    desc: 'High-precision injection moulding in advanced engineering polymers, with servo-driven and all-electric presses and clean-room moulding for healthcare.',
    facts: ['Parts as light as 0.03 g', 'Tolerances down to 5 microns', 'PA, PBT, POM, PC, LCP, PPS, PES, PEEK, Torlon', 'Clean-room moulding for medical devices'],
    items: [{ src: 'tech_moulding_jsw300.webp', cap: 'Automated material feed to every press' }, { src: 'tech_moulding_robots.webp', cap: 'Robot-tended moulding lines' }, { src: 'mould_2.webp', cap: 'Healthcare moulding hall' }, { src: 'micro_moulding.webp', cap: 'Micro-precision moulding' }] },
  { label: 'Tool room', eyebrow: 'Tooling', title: 'Moulds made in-house',
    desc: 'Our own tool rooms design and build high-precision moulds, with recent investment in machining and EDM so tooling keeps pace with programmes.',
    facts: ['5-axis machining centres', 'Spark erosion (EDM) and graphite milling', 'Mould trials and optimisation', 'Faster iterations, one roof'],
    items: [{ src: 'tech_toolroom_haas_vf5.webp', cap: 'Tool room' }, { src: 'tech_toolroom_haas_cnc.webp', cap: 'CNC machining of mould parts' }, { src: 'edm_machine.webp', cap: 'Spark erosion' }, { src: 'toolroom_worker.webp', cap: 'Mould maintenance' }, { src: 'cnc_laser.webp', cap: 'Precision machining' }] },
  { label: 'Assembly & finishing', eyebrow: 'Value-added operations', title: 'From part to finished product',
    desc: 'Automated assembly and a full range of secondary operations turn moulded parts into finished, decorated products.',
    facts: ['Automated and clean-room assembly', 'Pad printing, hot stamping, screen printing', 'Painting, laser marking, ultrasonic welding', 'PVD coating and vacuum metallising'],
    items: [{ src: 'cleanroom_line.webp', cap: 'Automated assembly line' }, { src: 'pad_printing.webp', cap: 'Multi-colour pad printing' }, { src: 'assembly.webp', cap: 'Clean-room assembly' }] },
  { label: 'Quality & digital', eyebrow: 'Quality 4.0', title: 'From inspection to prediction',
    desc: 'CT scanning, optical and tactile metrology and mechanical testing, connected through IoT-enabled manufacturing and predictive quality systems.',
    facts: ['ZEISS METROTOM CT scanning', 'VMMs and CMMs from ZEISS, Micro-Vu and Keyence', 'IoT-enabled, traceable manufacturing', 'Moving from detect-and-correct to predict-and-prevent'],
    items: [{ src: 'tech_ct_scan_pen.webp', cap: 'A pen injector on the CT stage' }, { src: 'metrology_engineer.webp', cap: 'Metrology' }, { src: 'qc_vmm.webp', cap: 'Video measuring machine lab' }, { src: 'tech_force_testing.webp', cap: 'Mechanical testing' }] }
];

/* ---------- Healthcare capability explorer ---------- */
var CAP_HC = [
  { label: 'Clean rooms', eyebrow: 'Class 8 clean rooms', title: 'Moulded and assembled in clean rooms',
    desc: 'Injection moulding and automated assembly lines for medical devices run in Class 8 clean rooms, with lines for 25 million units and more coming online.',
    facts: ['Injection moulding in Class 8 clean rooms', 'Automated assembly lines in Class 8 clean rooms', '~35 million pens a year installed capacity', 'Lines scaling towards 40–60 million pens'],
    items: [{ src: 'cleanroom_assembly.webp', cap: 'Clean-room assembly' }, { src: 'cleanroom_line.webp', cap: 'Automated pen assembly line' }, { src: 'gloved_hands.webp', cap: 'Clean-room operations' }, { src: 'mould_1.webp', cap: 'Clean-room moulding' }] },
  { label: 'Quality lab', eyebrow: 'Quality & testing', title: 'Measured, scanned and tested in-house',
    desc: 'CT scanning, optical and tactile metrology and mechanical testing verify every critical dimension and device function.',
    facts: ['ZEISS METROTOM CT scanning', 'VMMs and CMMs from ZEISS, Micro-Vu and Keyence', 'Force and tensile testing of device functions', 'ISO 13485 QMS, audited by TÜV SÜD'],
    items: [{ src: SHAILY_STATIC + 'yVboBOFqRHCofZ3HUc51-800w-zeiss-ct-external-3-4-jpg', fb: 'qc_ct.webp', cap: 'ZEISS METROTOM CT scanner', abs: true }, { src: 'tech_ct_scan_pen.webp', cap: 'A pen injector on the CT stage' }, { src: 'testing_lab.webp', cap: 'Mecmesin force testing' }, { src: 'qc_vmm.webp', cap: 'Video measuring machine lab' }, { src: 'lab_microscope.webp', cap: 'Inspection' }] },
  { label: 'Design & tooling', eyebrow: 'Design to tooling', title: 'Concept, CAD and moulds under one roof',
    desc: 'Shaily Innovations in the UK takes devices from concept, patent landscaping and industrial design to tolerance analysis, prototyping and DFM — with moulds built in our own tool rooms.',
    facts: ['Concept creation and patent landscaping', 'Industrial design and tolerance analysis', 'Prototyping, DFM and DFA', 'In-house mould development'],
    items: [{ src: 'tech_design_workstation.webp', cap: 'Device engineering on CAD' }, { src: 'cad_engineer.webp', cap: 'Engineering workstation' }, { src: 'tech_toolroom_makino_edm.webp', cap: 'Precision machining' }, { src: 'fac_ukstudio.webp', cap: 'Shaily R&D Studio, UK' }] }
];

/* ---------- Healthcare platforms ---------- */
var PLATFORMS = [
 { id: 'neo', name: 'ShailyPen Neo™', status: 'mr', type: 'pen', kind: 'Spring-driven pen injector', len: 169,
   tag: 'Spring-driven pen for GLP-1 and other injectables, variable and fixed-dose.',
   desc: 'The injection force is stored mechanically and released on activation, delivering a consistent dose regardless of patient strength or dexterity. Variable and fixed-dose variants; 3 ml cartridges with a 1.5 ml fill option.',
   imgs: ['neo_a', 'neo_b'], key: [['0 mm', 'Extension'], ['~4 s', 'Max-dose delivery'], ['5–7 N', 'Force']],
   spec: { 'Length': '169.0 mm', 'Width': '17.8 mm', 'Dose setting': 'Dial – no extension', 'Dose actuation': 'Press button', 'Dose size': '0.75 ml max dose', 'Resolution': '0.01 ml', 'Primary pack': '3 ml cartridge (1.5 ml fill available)', 'Force': '5–7 N', 'Delivery time': '~4 s at max dose', 'Key features': 'No extension, spring driven, low consistent force', 'Compliance': 'ISO 11608, EU MDR, US FDA' } },
 { id: 'harmony', name: 'ShailyPen Harmony® 2', status: 'mr', type: 'pen', kind: 'Variable-dose pen injector', len: 162.5,
   tag: 'Variable-dose GLP-1 pen with low dial extension, 1.5 ml and 3 ml cartridges.',
   desc: 'Designed around GLP-1 dosing, with a dial-out mechanism that stays compact even at high doses — improving handling and discretion for long-term therapy.',
   imgs: ['harmony_a', 'harmony_b'], key: [['10.1 mm', 'Extension'], ['1.5 / 3 ml', 'Cartridge'], ['<15 N', 'Force']],
   spec: { 'Length': '162.5 mm', 'Width': '19.7 mm', 'Dose setting': 'Dial out', 'Dose actuation': 'Press in', 'Dose size': '0.75 / 0.6 ml (3 ml); 0.375 / 0.1875 ml (1.5 ml)', 'Primary pack': '3 ml or 1.5 ml cartridge', 'Extension': '10.1 mm', 'Force': '<15 N (3 ml); <13 N (1.5 ml)', 'Compliance': 'ISO 11608, EU MDR, US FDA' } },
 { id: 'axiommax', name: 'ShailyPen Axiom Max™', status: 'mr', type: 'pen', kind: 'Fixed-dose pen injector', len: 158,
   tag: 'Fixed-dose GLP-1 pen, zero-prime, with remaining-dose counter.',
   desc: 'Built to belong in a home, not a hospital: factory-primed, with a simple attach, pull and push. Launched commercially as part of the GLP-1 portfolio.',
   imgs: ['axiommax_a', 'axiommax_b'], key: [['Zero', 'Priming'], ['0.75 ml', 'Dose'], ['Counter', 'Doses left']],
   spec: { 'Length': '158 mm', 'Width': '18.3 mm', 'Dose setting': 'Pull out', 'Dose actuation': 'Push in', 'Dose size': '0.75 ml (customisable)', 'Primary pack': '3 ml or 1.5 ml cartridge', 'Extension': '21 mm', 'Force': '6–12 N', 'Key features': 'Zero prime, large dose volume, simple user steps', 'Compliance': 'ISO 11608, EU MDR, US FDA' } },
 { id: 'axiom', name: 'ShailyPen Axiom®', status: 'mr', type: 'pen', kind: 'Fixed-dose pen injector', len: 162,
   tag: 'Pen platform qualified across growth hormone, FSH, PTH and GLP-1 therapies.',
   desc: 'Factory-primed, removing the two most common user errors — priming and dose-setting — for therapies taken at home over months or years.',
   imgs: ['axiom'], key: [['Zero', 'Priming'], ['0.08 ml', 'Dose'], ['5–7 N', 'Force']],
   spec: { 'Length': '162.0 mm', 'Width': '24.5 mm', 'Dose setting': 'Pull out', 'Dose actuation': 'Push in', 'Dose size': '0.08 ml', 'Primary pack': '3 ml cartridge', 'Extension': '18.5 mm', 'Force': '5–7 N', 'Compliance': 'ISO 11608, EU MDR, US FDA' } },
 { id: 'protean', name: 'ShailyPen Protean®', status: 'mr', type: 'pen', kind: 'Variable-dose pen injector', len: 158.5,
   tag: 'Customisable variable-dose insulin pen, disposable or reusable, up to 60 units.',
   desc: 'Covers therapies in the 1 to 60 unit range in disposable and reusable formats.',
   variants: ['P3 · 3 dose', 'P5 · 5 dose', 'P60 · Disposable', 'PS1 · Single dose', 'PR60 · Reusable'],
   imgs: ['protean_a', 'protean_b', 'protean_c'], key: [['1–60', 'Units'], ['5', 'Variants'], ['5–8 N', 'Force']],
   spec: { 'Length': '158.5 mm', 'Width': '16 mm', 'Dose setting': 'Dial out', 'Dose size': '0.01 to 0.6 ml', 'Primary pack': '3 ml or 1.5 ml cartridge', 'Extension': '4.4–33 mm', 'Force': '5–8 N', 'Compliance': 'ISO 11608, EU MDR, US FDA' } },
 { id: 'toby', name: 'Shaily AI Toby™', status: 'mr', type: 'auto', kind: 'Two-step auto-injector', len: 137,
   tag: 'Two-step disposable auto-injector: cap off, push on skin.',
   desc: 'A minimal interaction for self-administration at scale, with needle lockout on withdrawal for sharps safety.',
   imgs: ['toby_a'], key: [['2', 'User steps'], ['1–7 s', 'Delivery'], ['1 ml', 'PFS']],
   spec: { 'Length': '137 mm', 'Width': '19 mm', 'Dose actuation': 'Press on skin', 'Dose size': 'Up to 1 ml', 'Primary pack': '1 ml PFS', 'Force': '10–15 N', 'Delivery time': '1–7 s (configurable)', 'Compliance': 'ISO 11040, ISO 11608, EU MDR, US FDA' } },
 { id: 'tristan', name: 'Shaily AI Tristan™', status: 'mr', type: 'auto', kind: 'Three-step auto-injector', len: 150,
   tag: 'Three-step auto-injector up to 1.0 ml, with lock and unlock.',
   desc: 'Lock and unlock guards against accidental firing; activation drives automatic needle insertion, delivery and retraction.',
   imgs: ['tristan'], key: [['~2 s', 'Delivery'], ['1.0 ml', 'PFS'], ['Auto', 'Retraction']],
   spec: { 'Length': '150 mm', 'Width': '20.9 mm', 'Dose setting': 'Remove cap, twist to unlock', 'Dose actuation': 'Press button', 'Primary pack': '1.0 ml PFS', 'Force': '~15 N', 'Delivery time': '~2 s', 'Compliance': 'ISO 11040, ISO 11608, EU MDR, US FDA' } },
 { id: 'toby225', name: 'Shaily AI Toby™ 2.25 ml', status: 'pl', type: 'auto', kind: 'Two-step auto-injector', len: 137,
   tag: 'The Toby interaction for larger doses up to 2.25 ml.',
   desc: 'Extends Toby to a 2.25 ml pre-filled syringe for higher-volume subcutaneous therapies.',
   imgs: ['toby_b'], key: [['2.25 ml', 'PFS'], ['1–7 s', 'Delivery'], ['2', 'User steps']],
   spec: { 'Width': '21.6 mm', 'Dose size': 'Up to 2.25 ml', 'Primary pack': '2.25 ml PFS', 'Force': '10–15 N', 'Compliance': 'ISO 11040, ISO 11608, EU MDR, US FDA' } },
 { id: 'tobyr', name: 'Shaily AI Toby™ Reusable', status: 'pl', type: 'auto', kind: 'Reusable auto-injector', len: 179.8,
   tag: 'Reusable auto-injector that cuts material, energy, shipping and cold-chain demands.',
   desc: 'The pre-filled syringe sits in a single-use Syringe Pod that attaches to a retained driver.',
   imgs: ['tobyr_a', 'tobyr_b'], key: [['Reusable', 'Driver'], ['1 ml', 'PFS'], ['1–7 s', 'Delivery']],
   spec: { 'Length': '179.8 mm (assembly)', 'Width': '24.3 mm', 'Primary pack': '1 ml PFS', 'Resettable': 'Yes', 'Compliance': 'ISO 11040, ISO 11608, EU MDR, US FDA' } },
 { id: 'tobyeu', name: 'Shaily AI Toby™ Emergency Use', status: 'pl', type: 'auto', kind: 'Emergency auto-injector', len: 160,
   tag: 'High-reliability auto-injector for epinephrine and other rescue drugs.',
   desc: 'Engineered for the reliability and ease of use rescue drugs demand under pressure.',
   imgs: ['tobyeu'], key: [['5 nines', 'Reliability target'], ['1 / 2.25 ml', 'PFS'], ['Auto', 'Insertion']],
   spec: { 'Length': '160 mm', 'Width': '28 mm', 'Primary pack': '1.0 ml long or 2.25 ml PFS', 'Needle': '1" 22 G / 1" 23 G', 'Compliance': 'ISO 11608, ISO 11040, EU MDR, US FDA' } },
 { id: 'maxim', name: 'ShailyPen Maxim™', status: 'pl', type: 'pen', kind: '80-unit variable-dose pen', len: 160,
   tag: '80-unit variable-dose pen, disposable or reusable.',
   desc: 'An 80-unit range with compact extension, so high-dose insulin users needn’t split an injection.',
   imgs: ['maxim_a', 'maxim_b'], key: [['80', 'Units'], ['22 mm', 'Extension'], ['0.8 ml', 'Dose']],
   spec: { 'Length': '160.0 mm', 'Width': '18.5 mm', 'Dose size': '0.8 ml', 'Primary pack': '3 ml cartridge', 'Force': '8–12 N', 'Compliance': 'ISO 11608, EU MDR, US FDA' } },
 { id: 'mira', name: 'Shaily Mira™', status: 'pl', type: 'obi', kind: 'Wearable on-body injector', len: 132, wide: true,
   tag: 'On-body injector for large-volume therapies up to 20 ml.',
   desc: 'Lets large-volume biologics be self-administered at home, with delivery programmable to the therapy.',
   imgs: ['mira'], key: [['20 ml', 'Max volume'], ['1 min–2 h', 'Delivery'], ['Play/pause', 'Control']],
   spec: { 'Size': '132 × 62 mm', 'Dose actuation': 'Electronic button', 'Dose size': 'Up to 20 ml', 'Delivery time': '1 minute to 2 hours', 'Compliance': 'ISO 11608, EU MDR, US FDA' } },
 { id: 'lan', name: 'ShailySafe LAN™', status: 'pl', type: 'safe', kind: 'Integrated safety syringe', len: 209,
   tag: 'Safety syringe for high-viscosity injectables such as lanreotide.',
   desc: 'For high-value, high-viscosity drugs given by healthcare professionals, with automatic needle retraction.',
   imgs: ['lan'], key: [['18 G', 'Needle'], ['20 s', 'Delivery'], ['Auto', 'Retraction']],
   spec: { 'Length': '209 mm', 'Dose size': 'Up to 0.5 ml', 'Needle': '18 G, 20 mm', 'Force': '20 N max', 'Compliance': 'ISO 11608, ISO 11040, ISO 23908, ISO 7886' } }
];

/* ---------- Innovation concepts (healthcare) ---------- */
var STAGES = ['Concept', 'Feasibility', 'Development', 'Pipeline', 'Market-ready'];
var CONCEPTS = [
  { id: 'closed-loop', title: 'Closed-loop wearable', theme: 'smart', stage: 1, device: 'Wearable sensing + delivery', therapy: 'Chronic conditions needing continuous management',
    need: 'A device that senses as well as delivers, so therapy responds to the patient in real time.',
    teaser: 'Continuous sensing and controlled delivery in a single wearable platform — across materials, miniaturisation, electronics and software.', img: 'device_trio.webp' },
  { id: 'eye-applicator', title: 'Eye-applicator platform', theme: 'niche', stage: 2, device: 'Ophthalmic applicator', therapy: 'Ophthalmic therapies',
    need: 'Precise, comfortable self-application of eye therapies.',
    teaser: 'Commissioned for a customer, with commercialisation targeted for the coming year.', img: 'lab_microscope.webp' },
  { id: 'mira', title: 'Shaily Mira™ on-body injector', theme: 'volume', stage: 3, device: 'Wearable on-body injector', therapy: 'Large-volume biologics',
    need: 'Moving infusions of up to 20 ml from clinic to home.', teaser: 'Programmable delivery from one minute to two hours, with play/pause control.', dev: 'mira' },
  { id: 'tobyr', title: 'Toby™ Reusable', theme: 'sustain', stage: 3, device: 'Reusable auto-injector', therapy: 'Weekly self-injected therapies',
    need: 'Less material, energy, shipping and cold-chain load per dose.', teaser: 'A single-use Syringe Pod on a retained driver.', dev: 'tobyr_a' },
  { id: 'tobyeu', title: 'Toby™ Emergency Use', theme: 'emergency', stage: 3, device: 'Emergency auto-injector', therapy: 'Epinephrine, tranexamic acid and other rescue drugs',
    need: 'Absolute reliability when every second counts.', teaser: 'Designed for five-nines reliability across every essential output.', dev: 'tobyeu' },
  { id: 'green-device', title: 'Low-material, recyclable devices', theme: 'sustain', stage: 0, device: 'Pen and auto-injector architectures', therapy: 'All self-injection platforms',
    need: 'Lower the footprint of every device without losing a micron of tolerance.', teaser: 'Less material intensity, design for recyclability, bio-based and recycled polymers.', img: 'bio_tableware.webp' }
];
var THEMES = { smart: 'Smart devices', niche: 'Niche therapies', volume: 'Large-volume', sustain: 'Sustainability', emergency: 'Emergency use' };

/* ---------- Careers (sample roles) ---------- */
var ROLES = [
  { id: 'bd', business: 'healthcare', title: 'Business Development Manager — Drug Delivery Platforms', fn: 'Business Development', loc: ['India', 'UK', 'North America'], type: 'Full-time', exp: '8+ years',
    sum: 'Bring Shaily’s self-injection platforms to pharmaceutical partners — from the first conversation to a signed development and supply agreement.',
    do: ['Build a pipeline of pharma, biotech, biosimilar and generic partners', 'Lead platform evaluations with customers’ device, formulation and regulatory teams', 'Own proposals, development and supply agreements', 'Act as the customer’s single point of contact across engineering, quality and operations'],
    bring: ['BD experience in drug-delivery devices, combination products or CDMO services', 'Working knowledge of ISO 11608 and combination-product regulation', 'A network across pharma device and procurement teams', 'Comfort with international travel'], tags: ['Platform sales', 'Key accounts', 'Contracts'] },
  { id: 'design', business: 'healthcare', title: 'Senior Device Design Engineer — Pens & Auto-injectors', fn: 'Engineering', loc: ['UK'], type: 'Full-time', exp: '6+ years',
    sum: 'Design and customise mechanisms for our pen and auto-injector platforms at the UK R&D Studio.',
    do: ['Design mechanisms for variable, fixed-dose and spring-driven devices', 'Customise platforms to drug, dose and user needs', 'Tolerance analysis and design for moulding and assembly', 'Own design inputs, risk files and verification'],
    bring: ['Mechanical design on injectable devices or precision products', 'Strong 3D CAD and tolerance stack-up skills', 'Understanding of ISO 11608 and design controls'], tags: ['CAD', 'Mechanisms', 'Design controls'] },
  { id: 'qra', business: 'healthcare', title: 'Quality & Regulatory Specialist — Medical Devices', fn: 'Quality', loc: ['India'], type: 'Full-time', exp: '5+ years',
    sum: 'Keep our QMS and device documentation audit-ready across ISO 13485, FDA 21 CFR 820, MDSAP and CDSCO.',
    do: ['Maintain QMS processes, CAPA and change control', 'Host customer and notified-body audits', 'Compile technical documentation for customer submissions'],
    bring: ['Medical-device QMS experience', 'Audit experience with FDA, notified bodies or customers', 'ISO 14971 risk management'], tags: ['ISO 13485', 'Audits', 'CAPA'] },
  { id: 'kam', business: 'consumer', title: 'Key Account Manager — Home Furnishings', fn: 'Business Development', loc: ['India'], type: 'Full-time', exp: '6+ years',
    sum: 'Grow long-term relationships with global home-furnishing and FMCG brands.',
    do: ['Manage programmes from brief to launch', 'Coordinate design, tooling and production teams', 'Develop new categories with existing customers'],
    bring: ['Account management in consumer products or packaging', 'Understanding of injection-moulded product development', 'Export customer experience'], tags: ['Key accounts', 'Exports'] },
  { id: 'pde', business: 'consumer', title: 'Product Development Engineer — Consumer Products', fn: 'Engineering', loc: ['India'], type: 'Full-time', exp: '3+ years',
    sum: 'Turn customer concepts into manufacturable, decorated products.',
    do: ['Design for moulding, assembly and decoration', 'Run trials and first-article approvals', 'Drive material and cost improvements, including recycled polymers'],
    bring: ['Plastic part design experience', 'Knowledge of decoration processes', 'Hands-on problem solving'], tags: ['DFM', 'Decoration', 'Recycled materials'] },
  { id: 'semi', business: 'key', title: 'Process Engineer — Semiconductor Trays', fn: 'Engineering', loc: ['India'], type: 'Full-time', exp: '4+ years',
    sum: 'Industrialise conductive chip trays for semiconductor assembly and test.',
    do: ['Qualify moulding processes for conductive polymers', 'Set up inspection for flatness and dimensional control', 'Work with the technology partner on ramp-up'],
    bring: ['Precision moulding process experience', 'Familiarity with ESD-safe materials', 'Data-driven process control'], tags: ['Semiconductors', 'Process'] },
  { id: 'auto', business: 'key', title: 'Programme Manager — Automotive & Industrial', fn: 'Programme Management', loc: ['India'], type: 'Full-time', exp: '6+ years',
    sum: 'Lead new automotive, power-tool and lighting programmes to launch under IATF 16949.',
    do: ['Run APQP and PPAP', 'Coordinate tooling, moulding and quality', 'Manage customer milestones and change'],
    bring: ['Automotive programme experience', 'IATF 16949 and APQP knowledge', 'Clear customer communication'], tags: ['APQP', 'IATF 16949'] },
  { id: 'q40', business: 'group', title: 'Data & Automation Engineer — Quality 4.0', fn: 'Digital', loc: ['India'], type: 'Full-time', exp: '3+ years',
    sum: 'Connect machines and quality systems to move from inspection to prediction.',
    do: ['Integrate IoT data from presses and assembly lines', 'Build dashboards and predictive-quality models', 'Support digital traceability'],
    bring: ['Industrial IoT or MES experience', 'Python/SQL and analytics', 'Curiosity about manufacturing'], tags: ['IoT', 'Analytics', 'AI'] },
  { id: 'tool', business: 'group', title: 'Tool Design & Manufacturing Engineer', fn: 'Tooling', loc: ['India'], type: 'Full-time', exp: '5+ years',
    sum: 'Design and build high-precision multi-cavity moulds in our in-house tool rooms.',
    do: ['Design moulds for precision components', 'Programme 5-axis machining and EDM', 'Run mould trials and optimisation'],
    bring: ['Mould design and tool-room experience', 'CAM on 5-axis machines', 'Shop-floor problem solving'], tags: ['Mould design', '5-axis', 'EDM'] }
];
var BUSINESS_NAMES = { healthcare: 'Healthcare', consumer: 'Consumer', key: 'Key Segments', group: 'Group functions' };

/* ---------- Consumer ---------- */
var CONSUMER_PRODUCTS = [
  { title: 'Home furnishings', img: 'kids_chair.webp', tone: 'o', short: 'Precision components and finished products for global home and furniture brands.',
    text: 'Components and finished products for global home-furnishing brands, many in long-running programmes spanning 10–25 years.', list: ['Furniture components and fittings', 'Children’s furniture', 'Assembled and packed products'] },
  { title: 'Kitchen & dining', img: 'kitchen_jar.webp', tone: '', short: 'Kitchenware, integrated cooking and dining products.',
    text: 'Food-contact kitchenware, integrated cooking and dining products, moulded and finished for retail.', list: ['Storage jars and containers', 'Tableware and serveware', 'Integrated cooking products'] },
  { title: 'Storage & organisation', img: 'cups_trays.webp', tone: 't', short: 'Organisational and storage solutions for every room.',
    text: 'Stackable, modular storage and organisation products designed for durability and flat-pack logistics.', list: ['Trays, bins and organisers', 'Modular, stackable designs', 'Multi-colour programmes'] },
  { title: 'Household care', img: 'brushes.webp', tone: 'o', short: 'Brushes and cleaning products built for daily use.',
    text: 'Household cleaning products, moulded, assembled and finished in-house.', list: ['Multi-material products', 'Moulded and assembled in-house', 'Decorated to brand standards'] },
  { title: 'Personal-care packaging', img: 'cosmetic_caps.webp', tone: '', short: 'Caps, closures and dispensers for FMCG and beauty brands.',
    text: 'High-volume precision packaging for personal-care and FMCG brands, decorated to brand standards.', list: ['Caps, closures and dispensers', 'Hot stamping and metallised finishes', 'Higher-cavitation moulds'] },
  { title: 'FMCG closures', img: 'caps.webp', tone: 't', short: 'Closures in brand colours at very high volume.',
    text: 'Closures and components in brand colours for leading FMCG brands, produced at very high volumes.', list: ['Brand colours', 'High-volume moulding', 'Higher-cavitation moulds'] },
  { title: 'Bio-based tableware', img: 'bio_tableware.webp', tone: '', short: 'Plates, cups and cutlery in bio-based and recycled polymers.',
    text: 'Products in bio-based and recycled polymers, supported by ISCC Plus certification for traceable sustainable materials.', list: ['Bio-polymers and recycled content', 'ISCC Plus certification', 'Lower-carbon materials'] },
  { title: 'Carbon-steel furniture', img: 'hall_close.webp', tone: 'o', short: 'Metal furniture made alongside our plastics.',
    text: 'A dedicated carbon-steel facility with press shop, laser cutting, welding and powder coating, so multi-material furniture is built under one roof.', list: ['Press shop and laser cutting', 'Robotic welding', 'Powder coating'] }
];
var CAP_CONS = [
  { label: 'Design & tooling', eyebrow: 'Concept to tool', title: 'Designed for the shelf, engineered for the line',
    desc: 'We develop products with our customers’ design teams and build the tools in-house, balancing aesthetics, function, durability and cost.',
    facts: ['Product development with brand teams', 'In-house mould design and tool rooms', 'Higher-cavitation moulds', 'Trials and approvals in-house'],
    items: [{ src: 'cad_engineer.webp', cap: 'Product engineering' }, { src: 'tech_toolroom_haas_vf5.webp', cap: 'Tool room' }, { src: 'toolroom_worker.webp', cap: 'Mould maintenance' }] },
  { label: 'Moulding at scale', eyebrow: 'High-volume moulding', title: 'Millions of parts, every one the same',
    desc: 'Large halls of robot-tended presses, from small to large tonnage, with automated material handling.',
    facts: ['Robot-tended moulding lines', 'Presses from small to large tonnage', 'Engineering and commodity polymers', 'Automated material feed'],
    items: [{ src: 'tech_moulding_robots.webp', cap: 'Robot-tended moulding lines' }, { src: 'hall_wide.webp', cap: 'Moulding hall' }, { src: 'tech_moulding_bl550.webp', cap: 'Large-tonnage presses' }] },
  { label: 'Decoration', eyebrow: 'Finishing', title: 'Finishes that carry the brand',
    desc: 'A full range of decoration and secondary operations in-house.',
    facts: ['Pad printing and screen printing', 'Hot stamping and painting', 'PVD coating and vacuum metallising', 'Laser marking and ultrasonic welding'],
    items: [{ src: 'pad_printing.webp', cap: 'Multi-colour pad printing' }, { src: 'cosmetic_caps.webp', cap: 'Decorated closures' }, { src: 'knobs.webp', cap: 'Metallised finishes' }] },
  { label: 'Assembly & delivery', eyebrow: 'Assembly', title: 'Finished, packed and shipped',
    desc: 'Automated assembly and packing, shipped from one base near Vadodara to customers in 31+ countries.',
    facts: ['Assembly and packing', 'Finished, packed products', 'Close to key ports', 'Exports to 31+ countries'],
    items: [{ src: 'cleanroom_line.webp', cap: 'Automated assembly' }, { src: 'organiser.webp', cap: 'Retail-ready products' }, { src: 'fac_india.webp', cap: 'India manufacturing facility' }] }
];
var CONSUMER_CUSTOMERS = ['IKEA', 'Unilever', 'P&G', 'Gillette', 'Corvi', 'Lidl', 'Lowe’s'];

/* ---------- Key Segments ---------- */
var KEY_SEGMENTS = [
  { id: 'industrial', name: 'Industrial', short: 'Automotive, appliances, lighting and power tools', img: 'auto_parts_black.webp',
    title: 'Precision parts for demanding applications',
    text: 'Automotive components including knobs and switchgear parts, appliance casings, LED-lighting components, power-tool parts and high-performance engineering products — where dimensional accuracy, repeatability and material performance are non-negotiable.',
    list: ['Automotive interior and switchgear parts', 'Appliance casings and knobs', 'LED-lighting components', 'Power-tool components', 'High-performance engineering parts in PEEK and Torlon'],
    facts: [['+41%', 'Growth last year'], ['IATF 16949', 'Automotive quality'], ['Torlon', 'Licensed processor']] },
  { id: 'electronics', name: 'Consumer electronics', short: 'Precision internal components', img: 'pcb.webp',
    title: 'Inside the devices people carry',
    text: 'After multi-quarter qualification, Shaily began commercial supply of precision internal components to its first consumer-electronics customer — with two new business wins during the year.',
    list: ['Precision internal components', 'Tight-tolerance precision moulding', 'Qualified with leading global OEMs', 'Scaling production through a South India facility'],
    facts: [['2', 'New business wins'], ['5 µm', 'Tolerances'], ['0.03 g', 'Lightest parts']] },
  { id: 'semis', name: 'Semiconductors', short: 'Conductive chip trays for assembly and test', img: 'semi_tray.webp',
    title: 'Inside the semiconductor supply chain',
    text: 'A supply agreement with a Korean technology partner to manufacture conductive chip trays — a daily-use consumable for semiconductor assembly and test — with Shaily as the partner’s intended sole manufacturing partner in India.',
    list: ['Conductive, ESD-safe chip trays', 'Recurring, consumable-style demand', 'Serving assembly and test first, fabs as India’s ecosystem grows', 'Export potential beyond India'],
    facts: [['Sole', 'Intended partner in India'], ['ESD', 'Conductive materials'], ['Daily', 'Consumable demand']] }
];
var MATERIALS = [
  ['PEEK', 'Ultra-high-performance polymer for heat, chemical and wear resistance.'], ['Torlon', 'Polyamide-imide for extreme strength at high temperature — Shaily is a licensed processor.'],
  ['LCP', 'Liquid-crystal polymer for thin walls and fine features in electronics.'], ['PPS', 'Dimensionally stable, flame-resistant and chemically resistant.'],
  ['PES', 'Transparent, tough and heat-resistant engineering polymer.'], ['PA6 / 66 / 12', 'Nylons for strength, toughness and wear.'],
  ['PBT', 'Electrical-grade polyester for connectors and housings.'], ['POM', 'Low-friction acetal for gears and mechanisms.'], ['PC', 'Clear, impact-resistant polycarbonate.']
];
var REASONS = [
  ['Proven precision', 'Components as light as 0.03 g, to tolerances as tight as five microns, at commercial volumes — built over fifteen years in regulated healthcare.'],
  ['Established quality systems', 'ISO 9001, IATF 16949, ISO 13485, MDSAP, ISO 14001 and RBA — with consistency, traceability and audit readiness built in.'],
  ['Commercial traction', 'Supplying a first consumer-electronics customer and contracted to make semiconductor chip trays — proof of moving from qualification to supply.'],
  ['Disciplined capacity', 'Asset utilisation and productivity first, with a strong credit profile to support growth.'],
  ['Global presence', 'An India-based manufacturing platform with international operations and customers across 31+ countries.']
];
var CAP_KEY = [
  { label: 'Precision moulding', eyebrow: 'Micro-precision', title: 'Tolerances measured in microns',
    desc: 'Servo-driven and all-electric presses mould engineering polymers to five-micron tolerances.',
    facts: ['Servo-driven and all-electric presses', 'Higher-cavitation moulds', 'Engineering and ultra-high-performance polymers', 'IoT-enabled process data'],
    items: [{ src: 'micro_moulding.webp', cap: 'Micro-precision moulding' }, { src: 'tech_moulding_jsw220.webp', cap: 'All-electric presses' }, { src: 'tech_moulding_jsw300.webp', cap: 'Automated material feed' }] },
  { label: 'Tooling', eyebrow: 'Tool room', title: 'Moulds built in-house',
    desc: '5-axis machining, graphite milling and spark erosion for high-precision, multi-cavity moulds.',
    facts: ['5-axis machining centres', 'Graphite milling and EDM', 'Mould trials and optimisation', 'Faster tooling iterations'],
    items: [{ src: 'tech_toolroom_haas_cnc.webp', cap: 'CNC machining' }, { src: 'edm_machine.webp', cap: 'Spark erosion' }, { src: 'cnc_laser.webp', cap: 'Precision machining' }] },
  { label: 'Metrology', eyebrow: 'Quality 4.0', title: 'Measured, traced, predicted',
    desc: 'CT scanning, optical and tactile metrology, with IoT-enabled manufacturing and predictive quality.',
    facts: ['ZEISS METROTOM CT scanning', 'VMMs and CMMs from ZEISS, Micro-Vu and Keyence', 'Digital traceability', 'IATF 16949 quality system'],
    items: [{ src: 'metrology_engineer.webp', cap: 'Metrology' }, { src: 'qc_vmm.webp', cap: 'Video measuring machine lab' }, { src: 'tech_ct_metrotom.webp', cap: 'CT scanner' }] }
];
var KEY_CUSTOMERS = ['GE Appliances', 'Garrett Advancing Motion', 'MABE', 'Phoenix Mechano', 'Schaeffler', 'Hilti', 'Focus Light', 'Armivan', 'Muviq'];

/* =========================================================
   Agency-asset edition: images and films from shaily.naked.dev
   and innovations.naked.dev ('nk<number>' = NK catalogue above)
   ========================================================= */
BUSINESSES[0].img = 'nk86'; BUSINESSES[1].img = 'nk4'; BUSINESSES[2].img = 'nk5';
BUSINESSES[0].gallery = ['nk6', 'nk122', 'nk149', 'nk95'];
BUSINESSES[1].gallery = ['nk35', 'nk29', 'nk40', 'nk45'];
BUSINESSES[2].gallery = ['nk59', 'nk63', 'nk67', 'nk65'];

var BOARD_IMG = { 'amit-sanghvi': 'nk13', 'mahendra-sanghvi': 'nk14', 'tilottama-sanghvi': 'nk15', 'ranjit-singh': 'nk16', 'shailesh-ayyangar': 'nk17', 'laxman-sanghvi': 'nk18', 'samaresh-parida': 'nk19', 'sangeeta-singh': 'nk20' };

/* News: the agency site's four posts first, then the year's other milestones */
NEWS = [
  { tag: 'Healthcare', date: '2026', title: 'ShailyPen Neo™ gains tentative FDA approval for generic semaglutide',
    text: 'The spring-driven ShailyPen Neo™ received FDA tentative approval for a customer’s generic semaglutide — one of the first commercially available spring-driven pens to reach this status — alongside Health Canada and CDSCO approval. Neo is market-ready: designed, tested and manufactured by Shaily, with variable and fixed doses and full compatibility with ISO-standard 3 ml cartridges.', img: 'nk122', gallery: ['nk122', 'nk6', 'nk120'] },
  { tag: 'Events', date: 'October 2026', title: 'Meet us at CPHI Milan, PDA Palm Springs and PODD Boston',
    text: 'The healthcare team will showcase market-ready pen injectors and auto-injectors, and talk design, development and commercial manufacturing of high-precision devices: CPHI Milan, 6–8 October; PDA Conference, Palm Springs, 6–8 October; PODD Boston, 29–30 October 2026.', img: 'nk80', gallery: ['nk80', 'nk7', 'nk150'] },
  { tag: 'People', date: '2026', title: 'Rick Davidson joins Shaily’s US healthcare division',
    text: 'Rick Davidson joins as Head of US Business & Corporate Development, Healthcare. He brings more than 23 years in plastics-based contract manufacturing and pharmaceutical combination products, with leadership roles at Haselmeier, Stevanato Group, Phillips-Medisize and West Pharmaceutical Services.', img: 'nk81', gallery: ['nk81', 'nk8'] },
  { tag: 'People', date: '2026', title: 'Stefan Bohling joins Shaily’s healthcare division',
    text: 'After nearly two decades of collaboration, medical-device veteran Stefan Bohling joins as an exclusive Consultant and Advisory Board Member, bringing deep experience in device development and industrialisation.', img: 'nk82', gallery: ['nk82', 'nk9'] },
  { tag: 'Key Segments', date: 'FY 2025-26', title: 'Into the semiconductor supply chain',
    text: 'Shaily signed a supply agreement with a Korean technology partner to manufacture conductive chip trays for semiconductor assembly and test, as the partner’s intended sole manufacturing partner in India.', img: 'nk60' },
  { tag: 'Key Segments', date: 'Q4 FY 2025-26', title: 'First consumer-electronics supplies begin',
    text: 'After multi-quarter qualification, Shaily began commercial supply of precision internal components to its first consumer-electronics customer.', img: 'nk58' }
];

STORIES[0].img = 'nk86'; STORIES[1].img = 'nk35'; STORIES[2].img = 'nk58';

CAP_GROUP = [
  { label: 'Facilities', eyebrow: 'India · UK · UAE', title: 'One integrated base, a global reach',
    desc: 'Six plants near Vadodara bring moulding, automation, tooling and metal capabilities together, with innovation in the UK and a growing presence in the UAE.',
    facts: ['Six plants at Rania and Halol, Gujarat', 'Shaily Innovations — R&D hub in the UK', 'Products shipped to 31+ countries', 'Connected to key suppliers and ports'],
    items: [{ src: 'nk79', cap: 'Shaily campus from the air' }, { src: 'nk11', cap: 'Inside our moulding halls' }, { src: 'nk75', cap: 'A legacy of excellence' }, { src: 'nk12', cap: 'Customers on every continent' }] },
  { label: 'Moulding', eyebrow: 'Precision moulding', title: 'Small parts, very large numbers',
    desc: 'High-precision injection moulding in advanced engineering polymers, with servo-driven and all-electric presses and clean-room moulding for healthcare.',
    facts: ['Parts as light as 0.03 g', 'Tolerances down to 5 microns', 'PA, PBT, POM, PC, LCP, PPS, PES, PEEK, Torlon', 'Clean-room moulding for medical devices'],
    items: [{ src: 'nk48', cap: 'Automated injection moulding' }, { src: 'nk46', cap: 'Mould services and hot runners' }, { src: 'nk70', cap: 'Appliance components moulding' }, { src: 'nk119', cap: 'Robot take-out and handling' }] },
  { label: 'Tool room', eyebrow: 'Tooling', title: 'Moulds made in-house',
    desc: 'Our own tool rooms design and build high-precision moulds, with recent investment in machining and EDM so tooling keeps pace with programmes.',
    facts: ['5-axis machining centres', 'Spark erosion (EDM) and graphite milling', 'Mould trials and optimisation', 'Faster iterations, one roof'],
    items: [{ src: 'nk78', cap: 'CNC machining of mould parts' }, { src: 'nk47', cap: 'Machining detail' }, { src: 'nk22', cap: 'Tool room' }, { src: 'nk83', cap: 'Mould fitting and maintenance' }] },
  { label: 'Assembly & finishing', eyebrow: 'Value-added operations', title: 'From part to finished product',
    desc: 'Automated assembly and a full range of secondary operations turn moulded parts into finished, decorated products.',
    facts: ['Automated and clean-room assembly', 'Pad printing, hot stamping, screen printing', 'Painting, laser marking, ultrasonic welding', 'PVD coating and vacuum metallising'],
    items: [{ src: 'nk146', cap: 'Automated assembly' }, { src: 'nk91', cap: 'Rotary pad printing' }, { src: 'nk90', cap: 'Ultrasonic welding' }, { src: 'nk148', cap: 'Packed and ready to ship' }] },
  { label: 'Quality & digital', eyebrow: 'Quality 4.0', title: 'From inspection to prediction',
    desc: 'CT scanning, optical and tactile metrology and mechanical testing, connected through IoT-enabled manufacturing and predictive quality systems.',
    facts: ['ZEISS METROTOM CT scanning', 'VMMs and CMMs from ZEISS, Micro-Vu and Keyence', 'IoT-enabled, traceable manufacturing', 'Moving from detect-and-correct to predict-and-prevent'],
    items: [{ src: 'nk23', cap: 'CMM measurement' }, { src: 'nk21', cap: 'Healthcare lab equipment' }, { src: 'nk24', cap: 'Visual quality checks' }, { src: 'nk27', cap: 'Lean Six Sigma culture' }] }
];

CAP_HC = [
  { label: 'Clean rooms', eyebrow: 'A 127,000 sq ft healthcare facility', title: 'Moulded and assembled in clean rooms',
    desc: 'Injection moulding and automated assembly lines for medical devices run in Class 8 clean rooms, with lines for 25 million units and more coming online.',
    facts: ['Injection moulding in Class 8 clean rooms', 'Automated assembly lines in Class 8 clean rooms', '~35 million pens a year installed capacity', 'Lines scaling towards 40–60 million pens'],
    items: [{ src: 'nk95', cap: 'Clean-room corridor' }, { src: 'nk88', cap: 'New clean-room assembly corridor' }, { src: 'nk89', cap: 'Healthcare injection moulding' }, { src: 'nk144', cap: 'Ultrasonic welding of device parts' }] },
  { label: 'Quality lab', eyebrow: 'Quality & testing', title: 'Measured, scanned and tested in-house',
    desc: 'CT scanning, optical and tactile metrology and mechanical testing verify every critical dimension and device function.',
    facts: ['ZEISS METROTOM CT scanning', 'VMMs and CMMs from ZEISS, Micro-Vu and Keyence', 'Force and tensile testing of device functions', 'ISO 13485 QMS, audited by TÜV SÜD'],
    items: [{ src: 'nk92', cap: 'ZEISS CT scanner' }, { src: 'nk143', cap: 'Video measurement of pen components' }, { src: 'nk93', cap: 'Keyence optical measurement' }, { src: 'nk94', cap: 'ZEISS O-INSPECT metrology' }, { src: 'nk147', cap: 'Healthcare quality-control lab' }, { src: 'nk141', cap: 'Pharma quality control' }] },
  { label: 'Design & development', eyebrow: 'Shaily Innovations, UK', title: 'Concept, CAD and prototypes under one roof',
    desc: 'Shaily Innovations takes devices from concept, patent landscaping and industrial design to tolerance analysis, prototyping and DFM — with moulds built in our own tool rooms.',
    facts: ['Concept creation and patent landscaping', 'Industrial design and tolerance analysis', 'Prototyping, verification and DFM', 'Quality and risk built in from the start'],
    items: [{ src: 'nk139', cap: 'Device engineering on CAD' }, { src: 'nk138', cap: 'Design review of a component part' }, { src: 'nk137', cap: 'Prototype device validation' }, { src: 'nk142', cap: 'Shaily Innovations lab' }, { src: 'nk140', cap: 'Quality and risk assessment' }] },
  { label: 'CDMO & supply', eyebrow: 'CDMO for global pharma', title: 'Industrialised and shipped at scale',
    desc: 'From tooling to automated assembly and logistics, platforms are industrialised for commercial volumes and shipped worldwide.',
    facts: ['In-house tooling for device moulds', 'Automated feeding and assembly', 'Device decoration and marking', 'Global logistics from Gujarat'],
    items: [{ src: 'nk145', cap: 'Tool machining' }, { src: 'nk146', cap: 'Automated feeding and sorting' }, { src: 'nk91', cap: 'Rotary pad printing' }, { src: 'nk148', cap: 'Logistics' }] }
];

/* Platforms: horizontal product shot, lifestyle shots, and the Axiom Max film */
(function () {
  var H = { neo: ['nk120', 'nk122', 'nk86', 'nk6'], harmony: ['nk123', 'nk124'], axiommax: ['nk133', 'nk134'], axiom: ['nk125'], protean: ['nk126'],
    toby: ['nk127'], tristan: ['nk128'], toby225: ['nk127'], tobyr: ['nk129', 'nk130'], tobyeu: ['nk131'], maxim: ['nk132'], mira: ['nk135'], lan: ['nk136'] };
  PLATFORMS.forEach(function (p) { p.gallery = H[p.id] || []; if (p.id === 'axiommax') p.vimeo = VIMEO.axiommax; });
})();
CONCEPTS.forEach(function (c) { if (c.id === 'closed-loop') c.img = 'nk85'; if (c.id === 'eye-applicator') c.img = 'nk21'; if (c.id === 'green-device') c.img = 'nk25'; });

/* Consumer */
CONSUMER_PRODUCTS = [
  { title: 'Home furnishings', img: 'nk1', tone: 'o', short: 'Components and finished products for global home-furnishing brands.',
    text: 'Components and finished products for global home-furnishing brands, many in long-running programmes spanning 10–25 years.', list: ['Bathroom and storage organisers', 'Furniture components and fittings', 'Assembled and packed products'], gallery: ['nk1', 'nk35', 'nk148'] },
  { title: 'Children’s furniture & toys', img: 'nk38', tone: '', short: 'Colourful, safe and stackable — made by the million.',
    text: 'Children’s chairs, stools and play products in bright, durable polymers, moulded and finished for global retail.', list: ['Chairs and stools', 'Play and storage products', 'Multi-colour programmes'], gallery: ['nk38', 'nk2', 'nk37', 'nk4'] },
  { title: 'Kitchen & dining', img: 'nk29', tone: 't', short: 'Cups, plates and cutlery that stack, nest and last.',
    text: 'Kitchenware, tableware and dining products that stack and nest for efficient shipping and storage.', list: ['Cups, plates, bowls and cutlery', 'Stackable designs', 'Brand colour programmes'], gallery: ['nk29', 'nk35', 'nk4'] },
  { title: 'Household care', img: 'nk39', tone: 'o', short: 'Brushes and cleaning products built for daily use.',
    text: 'Household cleaning products, moulded, assembled and finished in-house.', list: ['Washing-up and cleaning brushes', 'Bathroom accessories', 'Multi-material products'], gallery: ['nk39', 'nk36'] },
  { title: 'Personal care & beauty', img: 'nk40', tone: '', short: 'Compacts, caps and packs for beauty and personal-care brands.',
    text: 'Precision packaging for personal-care and beauty brands, decorated to brand standards with printing, foiling and metallised finishes.', list: ['Compacts, cases and caps', 'Printing, hot foiling and PVD finishes', 'Quality checks on every finish'], gallery: ['nk40', 'nk41', 'nk42', 'nk43', 'nk44', 'nk24'] },
  { title: 'Carbon-steel furniture', img: 'nk45', tone: 't', short: 'Metal furniture made alongside our plastics.',
    text: 'A dedicated carbon-steel facility with laser cutting, fabrication and powder coating, so multi-material furniture is built under one roof.', list: ['Laser cutting and fabrication', 'Powder coating', 'Drawer units and storage'], gallery: ['nk45', 'nk34', 'nk57', 'nk33'] }
];
CAP_CONS = [
  { label: 'Injection moulding', eyebrow: 'High-volume moulding', title: 'Millions of parts, every one the same',
    desc: 'Large halls of robot-tended presses, from small to large tonnage, with automated material handling.',
    facts: ['Robot-tended moulding lines', 'Presses from small to large tonnage', 'Engineering and commodity polymers', 'In-house tooling'],
    items: [{ src: 'nk30', cap: 'Consumer injection moulding' }, { src: 'nk48', cap: 'Moulding automation' }, { src: 'nk46', cap: 'Mould services' }, { src: 'nk47', cap: 'Tool machining' }] },
  { label: 'Printing & foiling', eyebrow: 'Decoration', title: 'Finishes that carry the brand',
    desc: 'Pad printing, screen printing and hot foiling applied in-house to brand standards.',
    facts: ['Pad and screen printing', 'Hot stamping and foiling', 'Multi-colour decoration', 'Checked under controlled light'],
    items: [{ src: 'nk31', cap: 'Printing and foiling' }, { src: 'nk49', cap: 'Decorated parts' }, { src: 'nk91', cap: 'Rotary pad printing' }] },
  { label: 'PVD & vacuum metallising', eyebrow: 'Metallised finishes', title: 'The look of metal, the weight of plastic',
    desc: 'PVD coating and vacuum metallising give plastic parts premium metallic finishes for beauty, appliance and automotive brands.',
    facts: ['PVD coating', 'Vacuum metallising', 'Racking and masking in-house', 'Premium, durable finishes'],
    items: [{ src: 'nk54', cap: 'PVD and vacuum metallising' }, { src: 'nk50', cap: 'Parts racked for metallising' }, { src: 'nk51', cap: 'Metallising machine' }, { src: 'nk52', cap: 'Vacuum metallising detail' }, { src: 'nk53', cap: 'Metallising plant' }, { src: 'nk32', cap: 'Metallised parts' }] },
  { label: 'Powder coating', eyebrow: 'Metal finishing', title: 'Tough finishes for steel furniture',
    desc: 'An automated powder-coating line finishes our carbon-steel furniture in-house.',
    facts: ['Automated conveyor line', 'Wide colour range', 'Durable, even finish', 'Integrated with fabrication'],
    items: [{ src: 'nk33', cap: 'Powder coating' }, { src: 'nk55', cap: 'Spray booth' }, { src: 'nk56', cap: 'Powder-coating line' }] },
  { label: 'Steel fabrication', eyebrow: 'Carbon steel', title: 'Cut, formed and welded under one roof',
    desc: 'Laser cutting and fabrication of carbon-steel components for furniture programmes.',
    facts: ['Laser cutting', 'Forming and welding', 'Assembly and packing', 'Combined with plastic parts'],
    items: [{ src: 'nk34', cap: 'Steel fabrication' }, { src: 'nk57', cap: 'Laser cutting' }, { src: 'nk45', cap: 'Finished drawer units' }] }
];

/* Key Segments */
KEY_SEGMENTS[0].img = 'nk63'; KEY_SEGMENTS[0].gallery = ['nk63', 'nk62', 'nk3', 'nk64', 'nk67', 'nk69'];
KEY_SEGMENTS[1].img = 'nk58'; KEY_SEGMENTS[1].gallery = ['nk58', 'nk65', 'nk5'];
KEY_SEGMENTS[2].img = 'nk60'; KEY_SEGMENTS[2].gallery = ['nk60', 'nk5', 'nk65'];
var APPLICATIONS = [
  { title: 'Automotive', img: 'nk62', text: 'Switchgear, knobs and precision parts for automotive interiors and systems, made to IATF 16949.', gallery: ['nk62', 'nk63', 'nk59', 'nk71'] },
  { title: 'Appliances', img: 'nk64', text: 'Knobs, casings and metallised trims for leading appliance brands.', gallery: ['nk64', 'nk70', 'nk53'] },
  { title: 'Electronics & semiconductors', img: 'nk58', text: 'Surface-mount assembly, testing and precision internal components.', gallery: ['nk58', 'nk60', 'nk65', 'nk5'] },
  { title: 'Engineering components', img: 'nk66', text: 'Metal-to-plastic conversion and insert-moulded engineering parts.', gallery: ['nk66', 'nk61'] },
  { title: 'Lighting', img: 'nk67', text: 'LED fittings and lighting components, tested on our demonstration wall.', gallery: ['nk67', 'nk68'] },
  { title: 'Power tools', img: 'nk69', text: 'Housings and components for professional power tools, moulded with robotic handling.', gallery: ['nk69', 'nk3'] }
];
CAP_KEY = [
  { label: 'Injection moulding', eyebrow: 'Precision moulding', title: 'Tolerances measured in microns',
    desc: 'Servo-driven and all-electric presses mould engineering polymers to five-micron tolerances.',
    facts: ['Servo-driven and all-electric presses', 'Engineering and ultra-high-performance polymers', 'Robotic handling', 'IoT-enabled process data'],
    items: [{ src: 'nk70', cap: 'Appliance components moulding' }, { src: 'nk71', cap: 'Switchgear components' }, { src: 'nk119', cap: 'Robotic handling' }] },
  { label: 'SMT', eyebrow: 'Electronics', title: 'Surface-mount assembly in-house',
    desc: 'SMT lines place and test electronic components for integrated mechatronic products.',
    facts: ['Surface-mount assembly lines', 'Automated optical inspection', 'Functional testing', 'Plastics and electronics combined'],
    items: [{ src: 'nk60', cap: 'SMT line' }, { src: 'nk58', cap: 'Component reels feeding the line' }, { src: 'nk65', cap: 'Testing electronic components' }, { src: 'nk5', cap: 'Solder-paste printing' }] },
  { label: 'Insert & metal moulding', eyebrow: 'Metal to plastic', title: 'Lighter parts, fewer steps',
    desc: 'Insert moulding and metal-to-plastic conversion replace machined metal with lighter, cheaper engineering polymers.',
    facts: ['Insert moulding of metal parts', 'Metal-to-plastic conversion', 'Fewer assembly steps', 'PEEK, Torlon and other high-performance polymers'],
    items: [{ src: 'nk66', cap: 'Metal-to-plastic parts' }, { src: 'nk61', cap: 'Insert-moulded components' }] },
  { label: 'Metrology', eyebrow: 'Quality 4.0', title: 'Measured, traced, predicted',
    desc: 'CT scanning, optical and tactile metrology, with IoT-enabled manufacturing and predictive quality.',
    facts: ['ZEISS METROTOM CT scanning', 'VMMs and CMMs from ZEISS, Micro-Vu and Keyence', 'Digital traceability', 'IATF 16949 quality system'],
    items: [{ src: 'nk23', cap: 'CMM measurement' }, { src: 'nk92', cap: 'CT scanner' }, { src: 'nk93', cap: 'Optical measurement' }] }
];
var REASON_IMG = ['nk63', 'nk23', 'nk60', 'nk75', 'nk12'];

/* Films (Vimeo) */
var FILMS = [
  { id: VIMEO.plastindia, title: 'Shaily in 90 seconds', tag: 'Group', len: '1:51', img: 'nk11' },
  { id: VIMEO.header, title: 'Innovative devices for global health', tag: 'Healthcare', len: '0:45', img: 'nk87' },
  { id: VIMEO.axiommax, title: 'ShailyPen Axiom Max™', tag: 'Healthcare', len: '1:46', img: 'nk134' },
  { id: VIMEO.pvd, title: 'PVD coating', tag: 'Consumer', len: '0:56', img: 'nk54' }
];
