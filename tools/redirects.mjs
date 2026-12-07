// 301 map from the old WordPress site (src/data/legacy-urls.json, scraped 2026-12-05) to the new pages.
// Each rule lists targets in order of preference; the first one that exists as a built page wins, so
// redirects upgrade automatically when a more specific page (e.g. /tinnitus/) is added later.
// Old URLs that are also new URLs (/, /hearing-aids/, /services/, /privacy-policy/) are never redirected.

// keywords match at the start of a slug word, so 'emi' matches 'emi-options' but not 'premium'
const w = (...k) => new RegExp(`(?:^|[-/])(?:${k.join('|')})`);

const RULES = [
  // exact pages first
  [/^\/(about|about-us)\/$/, ['/about/']],
  [/^\/(contact-us|our-centre-location)\/$/, ['/clinics/', '/contact/']],
  [/^\/(terms-and-conditions|privacy-policy-for-soundrich-hearing|disclaimer|disclaimer-for-soundrich-hearing)\/$/, ['/terms/']],
  [/^\/(faq|faqs)\/$/, ['/faq/']],
  [/^\/(blog|learn)\/$|^\/(blog\/)?page\/\d+\/$/, ['/blog/', '/']],
  [/^\/(product|latest-hearing-aids-models)\/$/, ['/hearing-aids/brands/']],
  [/^\/author\//, ['/about/']],
  [/^\/(header|footer)\//, ['/']],
  [/^\/hearing-aid-dealer-in-delhi\/$/, ['/hearing-aids/brands/']],
  // brand comparisons (before single brands)
  [/signia.*-vs-.*phonak|phonak.*-vs-.*signia/, ['/hearing-aids/brands/phonak-vs-signia/']],
  [/oticon.*-vs-.*phonak|phonak.*-vs-.*oticon/, ['/hearing-aids/brands/oticon-vs-phonak/']],
  // blog articles (before brands and conditions, so a topic post lands on its matching guide)
  [/pta-test|pure-tone/, ['/services/pta-test/', '/services/hearing-test/']],
  [/tympanomet|impedance/, ['/services/tympanometry/', '/services/hearing-test/']],
  [/ear-?wax|cerumen/, ['/blog/ear-wax-and-hearing-loss/', '/hearing-loss/']],
  [/battery|batteries/, ['/blog/hearing-aid-batteries-sizes-guide/', '/blog/hearing-aid-care-cleaning/']],
  [/hearing-aids-for-kids|childrens-hearing-aid|hearing-aids-for-children/, ['/blog/hearing-aids-for-children-school/', '/hearing-loss/children/']],
  [/entry-level-vs-premium-rechargeable|rechargeable-hearing-aids-a-truly/, ['/blog/rechargeable-vs-battery-hearing-aids/', '/hearing-aids/rechargeable-bluetooth/']],
  [/myth|misconception/, ['/blog/hearing-aid-myths/', '/hearing-aids/']],
  [/glasses|spectacle/, ['/blog/hearing-aids-with-glasses/', '/hearing-aids/']],
  [/travel|airport|flight|holiday/, ['/blog/travelling-with-hearing-aids/', '/hearing-aids/']],
  [/earphone|headphone|overusing|safe-listening/, ['/blog/earphones-hearing-loss/', '/hearing-loss/noise-induced/']],
  [/audiogram|how-audiologists-conduct/, ['/blog/how-to-read-an-audiogram/', '/services/hearing-test/']],
  [/^(?!.*(bluetooth|android|under|price|lakh)).*(buying-guide|avoid-costly-mistakes|questions-to-ask|choosing-the-right-hearing-aid|how-to-choose-the-right|choose-the-right-one|choosing-the-best-hearing-aid-for-your-needs)/, ['/blog/hearing-aid-buying-checklist/', '/hearing-aids/']],
  [/old-people|golden-years/, ['/hearing-aids/seniors/', '/hearing-aids/']],
  [/seniors-stay-socially|elderly-parent/, ['/blog/parent-refuses-hearing-aid/', '/hearing-aids/seniors/']],
  [/maintenance-checklist|taking-care-of-your-hearing-aid|long-lasting-hearing-aid|cold-weather|monsoon|humidity|clean(ing)?-(your-)?hearing-aid/, ['/blog/hearing-aid-care-cleaning/', '/services/hearing-aid-repair/']],
  [/cochlear|implant/, ['/blog/hearing-aids-vs-cochlear-implants/', '/hearing-aids/']],
  [/untreated/, ['/blog/untreated-hearing-loss-effects/', '/hearing-loss/']],
  [/adjust-to-hearing-aid|get(ting)?-used-to|occlusion|own-voice/, ['/blog/getting-used-to-hearing-aids/', '/services/hearing-aid-fitting/']],
  [/one-ear|single-sided|unilateral/, ['/blog/hearing-loss-in-one-ear/', '/hearing-loss/']],
  [/how-do-hearing-aids-work|how-hearing-aids-work/, ['/blog/how-hearing-aids-work/', '/hearing-aids/']],
  [/^(?!.*test).*online/, ['/blog/online-vs-clinic-hearing-aids/', '/hearing-aids/']],
  [/mild-hearing-loss|with-a-mild/, ['/blog/mild-hearing-loss-hearing-aids/', '/hearing-loss/']],
  [w('second-opinion', 'not-happy', 'not-working-hearing-aid'), ['/services/hearing-aid-second-opinion/', '/services/hearing-aid-repair/']],
  [w('bera', 'abr', 'brainstem'), ['/services/bera-test/', '/services/hearing-test/']],
  [w('oae', 'otoacoustic', 'newborn-hearing', 'newborn-screening'), ['/services/oae-test/', '/services/hearing-test/']],
  [/signia.*-vs-.*oticon|oticon.*-vs-.*signia/, ['/hearing-aids/brands/signia-vs-oticon/']],
  [/kaan-ki-machine|ear-machine-price|kan-ki-machine/, ['/hi/hearing-aid-price/', '/hearing-aid-price/']],
  // brands (before price, so "signia-price" lands on the Signia page)
  [w('signia', 'siemens', 'styletto', 'pure-charge', 'insio', 'silk'), ['/hearing-aids/brands/signia/']],
  [w('phonak', 'audeo', 'lumity', 'infinio', 'naida', 'virto', 'terra'), ['/hearing-aids/brands/phonak/']],
  [w('oticon', 'zircon', 'intent', 'opn'), ['/hearing-aids/brands/oticon/']],
  [w('resound', 'nexia', 'omnia'), ['/hearing-aids/brands/resound/']],
  [w('widex', 'smartric'), ['/hearing-aids/brands/widex/']],
  [w('starkey', 'evolv', 'picasso', 'genesis'), ['/hearing-aids/brands/starkey/']],
  // conditions
  [w('tinnitus', 'ringing', 'buzzing', 'seeti'), ['/tinnitus/', '/hearing-loss/', '/services/']],
  [w('child', 'kid', 'baby', 'newborn', 'infant', 'pediatric', 'paediatric'), ['/hearing-loss/children/', '/services/hearing-test/']],
  [w('sudden'), ['/hearing-loss/sudden-hearing-loss/', '/hearing-loss/', '/services/hearing-test/']],
  [w('symptom', 'signs-of', 'sign-of'), ['/hearing-loss/symptoms/', '/hearing-loss/', '/services/hearing-test/']],
  [w('dementia', 'cognitive', 'brain-health', 'untreated', 'depression', 'mental'), ['/hearing-loss/', '/hearing-aids/']],
  [w('earphone', 'headphone', 'noise-induced', 'loud-noise', 'noise-exposure'), ['/hearing-loss/noise-induced/', '/hearing-loss/', '/hearing-aids/']],
  [w('hearing-loss', 'deaf', 'presbycusis', 'ear-wax', 'earwax', 'vertigo', 'otitis', 'ear-infection', 'causes'), ['/hearing-loss/', '/hearing-aids/']],
  // services
  [w('hearing-test', 'audiometr', 'audiogram', 'pta', 'bera', 'oae', 'tympan', 'assr', 'screening', 'check-up', 'checkup'), ['/services/hearing-test/']],
  [w('trial', 'try-before'), ['/services/hearing-aid-trial/']],
  [w('fitting', 'programming', 'fine-tun'), ['/services/hearing-aid-fitting/']],
  [w('home-visit', 'at-home', 'doorstep', 'home-service'), ['/services/home-visit/']],
  [w('repair', 'service-cent', 'servicing', 'maintenance', 'clean'), ['/services/hearing-aid-repair/', '/services/']],
  // price and finance
  [w('emi', 'instal', 'finance', 'loan'), ['/hearing-aid-price/emi/', '/hearing-aid-price/']],
  [w('adip', 'cghs', 'echs', 'scheme', 'insurance', 'gst', 'subsid', 'government'), ['/hearing-aid-price/schemes-insurance/', '/hearing-aid-price/']],
  [w('price', 'cost', 'cheap', 'afford', 'budget', 'lakh', 'offer', 'discount', 'dhamaka', 'deal'), ['/hearing-aid-price/']],
  // areas served from a nearby centre (/areas/)
  [w('greater-noida'), ['/areas/greater-noida/', '/areas/']],
  [w('gurugram', 'gurgaon'), ['/areas/gurugram/', '/areas/']],
  [w('faridabad'), ['/areas/faridabad/', '/areas/']],
  [w('ghaziabad'), ['/areas/ghaziabad/', '/areas/']],
  [w('janakpuri'), ['/areas/janakpuri/', '/areas/']],
  [w('najafgarh'), ['/areas/najafgarh/', '/areas/']],
  // places with a real centre
  [w('dwarka', 'palam'), ['/clinics/dwarka/', '/clinics/', '/contact/']],
  [w('uttam-nagar', 'vikaspuri', 'om-vihar'), ['/clinics/uttam-nagar/', '/clinics/', '/contact/']],
  [w('noida'), ['/clinics/noida/', '/clinics/', '/contact/']],
  [w('varanasi', 'banaras', 'benaras'), ['/clinics/varanasi/', '/clinics/', '/contact/']],
  [w('patna', 'bihar'), ['/clinics/patna/', '/clinics/', '/contact/']],
  [w('ahmedabad', 'gujarat'), ['/clinics/ahmedabad/', '/clinics/', '/contact/']],
  // places without a centre, and generic "near me / centre / clinic" pages
  [w('delhi', 'rohini', 'model-town', 'connaught', 'south-ex', 'chandigrah', 'chandigarh', 'meerut', 'mumbai', 'near-me', 'centre', 'center', 'clinic', 'dealer', 'audiologist'), ['/clinics/', '/contact/']],
  // hearing aid types and features
  [w('invisible', 'cic', 'iic', 'smallest', 'discreet'), ['/hearing-aids/invisible/', '/hearing-aids/']],
  [w('rechargeable', 'battery', 'batteries'), ['/hearing-aids/rechargeable-bluetooth/', '/hearing-aids/']],
  [w('bluetooth', 'smartphone', 'app-control', 'connectivity', 'streaming'), ['/hearing-aids/rechargeable-bluetooth/', '/hearing-aids/']],
  [w('senior', 'elderly', 'old-age', 'aged', 'parents', 'grand'), ['/hearing-aids/seniors/', '/hearing-aids/']],
  [w('compare', 'vs', 'versus', 'best-hearing-aid-brand'), ['/hearing-aids/brands/']],
  [w('hearing-aid', 'hearing-machine', 'ear-machine', 'kaan', 'digital', 'ric', 'bte', 'ite', 'itc', 'types', 'ai-powered', 'technology'), ['/hearing-aids/']],
];

export function legacyRedirects(legacy, pagePaths) {
  const out = [];
  const seen = new Set();
  for (const [type, url] of legacy) {
    if (pagePaths.has(url) || seen.has(url)) continue;
    seen.add(url);
    const slug = decodeURIComponent(url).toLowerCase();
    let dest = null;
    for (const [re, targets] of RULES) {
      if (!re.test(slug)) continue;
      dest = targets.find((t) => pagePaths.has(t));
      if (dest) break;
    }
    if (!dest) dest = type === 'post' || type === 'tag' || type === 'category' ? (pagePaths.has('/blog/') ? '/blog/' : '/hearing-aids/') : '/';
    // Vercel matches the raw path; give both the encoded (as published) and an escaped regex-safe form
    const source = url.replace(/[()[\]{}*+?.\\^$|:]/g, '\\$&');
    out.push({ source, destination: dest, statusCode: 301 });
    if (/%[0-9a-f]{2}/.test(url)) out.push({ source: source.replace(/%[0-9a-f]{2}/g, (m) => m.toUpperCase()), destination: dest, statusCode: 301 });
  }
  return out;
}
