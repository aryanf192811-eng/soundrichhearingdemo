# Soundrich Hearing: off-site checklist

The things only the business owner can do, in order. Each one helps people find Soundrich Hearing on Google, Bing, Apple Maps and in AI answers. Tick them off as you go.

---

## 0. Use the same details everywhere

Google trusts a business more when its name, address, phone number and hours match everywhere. Copy these exactly, letter for letter:

| Field | Use exactly this |
|---|---|
| Name | Soundrich Hearing |
| Phone and WhatsApp | +91 98112 24051 |
| Email | info@soundrichhearing.com |
| Website | https://soundrichhearing.com/ |
| Hours (all centres) | Monday–Saturday 10:00 AM – 6:00 PM, Sunday closed |
| Dwarka centre | Flat No. 63, Ground Floor, Sunview Apartment, Pocket-4, Sector-11, Dwarka, New Delhi 110075 |
| Uttam Nagar centre | E-9, Flat No. 101, Om Vihar Extension, Uttam Nagar, Delhi 110059 |

If any of these is wrong, tell the web team first. The website has to change at the same time as the listings.

---

## 1. Google Business Profile (most important)

- [ ] Claim or verify one profile per centre at https://business.google.com: **Dwarka** and **Uttam Nagar**.
- [ ] Primary category: **Hearing aid store**. Add the secondary categories **Audiologist** and **Hearing aid repair service**.
- [ ] Website link for each profile: that centre's own page:
  - Dwarka → https://soundrichhearing.com/clinics/dwarka/
  - Uttam Nagar → https://soundrichhearing.com/clinics/uttam-nagar/
- [ ] Add the services, with the same prices as the website:
  - free hearing test
  - hearing aid trial
  - fitting
  - home visit
  - repair
  - hearing aids from ₹20,990 per ear
- [ ] Upload real photos of each centre: outside, reception, test room and staff. Aim for at least 10 per centre.
- [ ] Add booking links: "Call" and the WhatsApp number.
- [ ] Post an update twice a month, such as an offer, a tip or a new hearing aid model.
- [ ] Answer the "Questions and answers" section yourself. Use the FAQs on the website.
- [ ] **Tie-up centres (Noida, Varanasi, Ahmedabad, Patna):** Google allows a profile only for a place where Soundrich Hearing staff serve customers in person during its hours. If the partner already has a profile, ask them to mention Soundrich Hearing in their own listing; don't create a second one.
- [ ] Once a profile is verified, send the web team its link (Share → Copy link). It is added to the website's schema (`sameAs`), so Google and the AI assistants connect the website and the listing.

## 2. Bing Places

- [ ] Go to https://www.bingplaces.com and choose **Import from Google Business Profile**. Your verified Google listings carry over in a few minutes.
- [ ] Check that the hours and categories came across correctly.

## 3. Apple Business Connect (Apple Maps, Siri)

- [ ] Go to https://businessconnect.apple.com, sign in with an Apple ID for the business, and add each main centre.
- [ ] Use the same details as above. Apple verifies by phone call or document.

## 4. Directories that AI assistants read

Update each listing to the exact details in section 0, then send the listing links to the web team for the website's `sameAs`:

- [ ] Justdial
- [ ] Practo (each audiologist's profile, if they are listed)
- [ ] Sulekha
- [ ] IndiaMART (only if you sell to businesses)
- [ ] Facebook page: fix the address, hours and website link
- [ ] Instagram bio
- [ ] LinkedIn page

## 5. Asking patients for reviews

Reviews are the strongest local ranking signal after distance, and they persuade new patients.

- [x] Review links (copied 2026-12-07):
  - Dwarka: https://g.page/r/CWLm5NSuL1H4EBM/review
  - Uttam Nagar: https://g.page/r/CRa5iM_63-eUEBM/review
- [ ] For the printable QR code, use **Get QR code** on each Business Profile (Google's own code, free), or any QR maker with the link above.
- [ ] Print a small card or standee with a QR code for that link, for each reception desk.
- [ ] Send this WhatsApp message one or two days after a fitting or test (replace the link):

  > Namaste {name} ji, thank you for visiting Soundrich Hearing. If you were happy with our care, would you share a short Google review? It helps other families find us: {review link}. Thank you! – Team Soundrich

- [ ] Reply to every review within two days, good or bad, politely and without mentioning any health details.
- **Do not:**
  - offer gifts, discounts or money for reviews
  - ask only happy patients
  - write reviews yourself or have staff write them

  Google removes such reviews and can suspend the profile.

---

## 6. Google Search Console (web team, needs the domain)

- [ ] Once the domain points at the new website (Vercel), add a **Domain property** for `soundrichhearing.com` at https://search.google.com/search-console. Google gives a DNS **TXT record**; add it at the domain registrar. This is the most reliable method.
  - If DNS access is difficult, choose **URL prefix** → **HTML tag**, and send the code to the web team. It goes in `src/data/site.json` → `verification.google`.
- [ ] Submit the sitemap: `https://soundrichhearing.com/sitemap.xml`.
- [ ] After launch, check **Pages** and **Redirects** weekly for the first month. The old WordPress addresses redirect to the new pages automatically.

## 7. Bing Webmaster Tools

- [ ] At https://www.bing.com/webmasters, choose **Import from Google Search Console**. This needs no extra verification.
  - Otherwise use the meta-tag method and send the code (`verification.bing` in `site.json`).
- [ ] Submit the sitemap.
- [ ] Instant indexing (IndexNow) is already built in. After each deploy, the web team runs `npm run indexnow -- --since <date>` and Bing recrawls the changed pages within hours.

## 8. Ads and tracking (send these IDs to the web team)

- [ ] **Google Tag Manager** container ID (`GTM-XXXXXXX`). When it is added, the website switches on its cookie banner and Consent Mode v2 automatically.
- [ ] **Google Ads**: the conversion ID and labels for these actions, which the website already sends:
  - `call_click`: tap on a phone number
  - `whatsapp_click`: tap on a WhatsApp button
  - `generate_lead`: booking form sent
  - `quiz_complete`: online hearing self-check finished
- [ ] **GA4** measurement ID (`G-XXXXXXX`).
- [ ] Optional: the **Meta Pixel** ID.
- Campaign landing pages are ready. They are hidden from Google search and made for ads:
  - https://soundrichhearing.com/lp/hearing-aids/
  - https://soundrichhearing.com/lp/free-hearing-test/
  - https://soundrichhearing.com/lp/home-visit/
- **Google's healthcare ad rules:**
  - Don't build remarketing audiences from visitors to health pages. The website keeps ad personalisation switched off for this reason.
  - Ad text must not suggest you know the reader has hearing loss. For example, write "Free hearing test in Delhi", not "Struggling with your hearing loss?".
