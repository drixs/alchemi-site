# Alchemi Site Refresh 2026 - QA Testing

- Document ID: 1G88yh7tYZn_op16DnhCPyfi3xL51X2XNhpDMvHe5bS0
- Revision ID: AIroW36gY__aKPQwQp6ZaysQgfXaD4cPrZ2tvcEBksG5AravwPcubFJMnoTFP5aer46Z9dd8LSuU-Pv5nraDDcFDxS7-0NChu91V5OfcCvs
- Selected tab: all
- Protected controls: 0
- Opaque controls: 0
- Authoritative dropdowns: 0

Protected-control annotations are preservation instructions. Do not insert their displayed placeholder text to recreate a native control.

## Tab 1 (t.0)

[P00001 | 1:2 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00002 | 2:3 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00003 | 3:50 | NORMAL_TEXT]
Alchemi Site Refresh 2026 QA Testing Document

[P00004 | 50:51 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00005 | 51:52 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00006 | 52:89 | NORMAL_TEXT]
Frontend Quality Assurance Checklist

[P00007 | 89:90 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00008 | 90:91 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00009 | 91:92 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00010 | 92:93 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00011 | 93:94 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00012 | 94:95 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00013 | 95:96 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00014 | 96:97 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00015 | 97:98 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00016 | 98:99 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00017 | 99:100 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00018 | 100:140 | NORMAL_TEXT]
Project Name: Alchemi Site Refresh 2026

[P00019 | 140:148 | NORMAL_TEXT]
Date: Jul 27, 2026

[P00020 | 148:166 | NORMAL_TEXT]
QA Tester Name: @Drix Ponteres <ponteresdrix@gmail.com>

[P00021 | 166:167 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00022 | 167:168 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00023 | 168:169 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00024 | 169:170 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00025 | 170:171 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00026 | 171:172 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00027 | 172:173 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00028 | 173:174 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00029 | 174:175 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00030 | 175:176 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00031 | 176:177 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00032 | 177:208 | NORMAL_TEXT]
Overview of Website QA Testing

[P00033 | 208:606 | NORMAL_TEXT]
This document is the reusable Quality Assurance (QA) checklist for the Alchemi Site Refresh 2026. It covers the refreshed Home and About experiences, shared navigation and footer behavior, responsive design, content, interactions, assets, accessibility, and performance before release. Record each result as ⬜ Not Run, ✅ Pass, ❌ Fail, ⚠️ Blocked, or N/A, and add issue links or notes where needed.

[P00034 | 606:607 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00035 | 607:621 | NORMAL_TEXT]
Testing Scope

[P00036 | 621:798 | NORMAL_TEXT]
The scope covers the refreshed Home (/) and About (/about) pages, their shared components, and every responsive, interactive, content, and motion state included in the release:

[P00037 | 798:799 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00038 | 799:872 | NORMAL_TEXT | LIST id=kix.tqegwfjv70ge level=0]
Home and About responsive layout, visual fidelity, and content hierarchy

[P00039 | 872:947 | NORMAL_TEXT | LIST id=kix.gfqsh7wcrh4j level=0]
Navigation, anchors, mobile menus, FAQ accordions, CTAs, and email actions

[P00040 | 947:1022 | NORMAL_TEXT | LIST id=kix.s8ozk5b6hcbc level=0]
Brand copy, logos, leadership, venture imagery, and globe/world-map assets

[P00041 | 1022:1109 | NORMAL_TEXT | LIST id=kix.80vhw4olxb5y level=0]
Core Web Vitals, responsive performance, interaction latency, and animation smoothness

[P00042 | 1109:1186 | NORMAL_TEXT | LIST id=kix.ugxl7lxau49d level=0]
HTTPS, safe link behavior, privacy destinations, and placeholder-link review

[P00043 | 1186:1278 | NORMAL_TEXT | LIST id=kix.pqtvn2ij766y level=0]
Keyboard, focus, contrast, semantic states, screen-reader, and reduced-motion accessibility

[P00044 | 1278:1279 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00045 | 1279:1297 | NORMAL_TEXT]
Key Areas Covered

[P00046 | 1297:1395 | NORMAL_TEXT]
Use the sections below for repeatable pre-release and regression testing of the following areas:

[P00047 | 1395:1485 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Browser Compatibility: Consistent appearance and behavior in Chrome, Safari, and Firefox.

[P00048 | 1485:1579 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Device Testing: Desktop, tablet, and mobile coverage at 320, 375, 768, 1024, and 1440 pixels.

[P00049 | 1579:1681 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Functionality: Home and About navigation, menus, accordions, CTAs, email links, footers, and routing.

[P00050 | 1681:1788 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Content Verification: Brand copy, headings, logos, imagery, contact details, and placeholder-link removal.

[P00051 | 1788:1888 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Performance: Core Web Vitals, page load, interaction latency, scroll, and animation responsiveness.

[P00052 | 1888:1981 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Security: HTTPS, safe external and email destinations, and no exposed sensitive information.

[P00053 | 1981:2082 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Accessibility: WCAG AA review, keyboard and screen-reader use, focus visibility, and reduced motion.

[P00054 | 2082:2083 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00055 | 2083:2084 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00056 | 2084:2085 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00057 | 2085:2110 | NORMAL_TEXT]
Visual & Layout Testing

[P00058 | 2110:2111 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00059 | 2114:2129 | NORMAL_TEXT | TABLE row=0 col=0]
Test Case Name

[P00060 | 2130:2142 | NORMAL_TEXT | TABLE row=0 col=1]
Description

[P00061 | 2143:2158 | NORMAL_TEXT | TABLE row=0 col=2]
Pre-conditions

[P00062 | 2159:2171 | NORMAL_TEXT | TABLE row=0 col=3]
Steps Taken

[P00063 | 2172:2188 | NORMAL_TEXT | TABLE row=0 col=4]
Expected Output

[P00064 | 2189:2196 | NORMAL_TEXT | TABLE row=0 col=5]
Status

[P00065 | 2198:2237 | NORMAL_TEXT | TABLE row=1 col=0]
Responsive Design – Home & About Pages

[P00066 | 2238:2346 | NORMAL_TEXT | TABLE row=1 col=1]
Home and About layouts, imagery, typography, navigation, and CTAs adapt across mobile, tablet, and desktop.

[P00067 | 2347:2404 | NORMAL_TEXT | TABLE row=1 col=2]
Staging build and approved responsive designs available.

[P00068 | 2405:2448 | NORMAL_TEXT | TABLE row=1 col=3]
1. Open Home and About in responsive mode.

[P00069 | 2448:2494 | NORMAL_TEXT | TABLE row=1 col=3]
2. Test 320, 375, 768, 1024, and 1440 widths.

[P00070 | 2494:2535 | NORMAL_TEXT | TABLE row=1 col=3]
3. Inspect every section, menu, and CTA.

[P00071 | 2536:2655 | NORMAL_TEXT | TABLE row=1 col=4]
Both pages reflow without clipping, overlap, horizontal scroll, or hidden controls; navigation and CTAs remain usable.

[P00072 | 2656:2666 | NORMAL_TEXT | TABLE row=1 col=5]
⬜ Not Run

[P00073 | 2668:2703 | NORMAL_TEXT | TABLE row=2 col=0]
Responsive Design – Images & Globe

[P00074 | 2704:2808 | NORMAL_TEXT | TABLE row=2 col=1]
Logos, team and venture imagery, maps, and the hero globe retain correct proportions and crop behavior.

[P00075 | 2809:2869 | NORMAL_TEXT | TABLE row=2 col=2]
Staging build available; final Alchemi media assets loaded.

[P00076 | 2870:2923 | NORMAL_TEXT | TABLE row=2 col=3]
1. Inspect logos, people, ventures, maps, and globe.

[P00077 | 2923:2956 | NORMAL_TEXT | TABLE row=2 col=3]
2. Resize and reload both pages.

[P00078 | 2956:3002 | NORMAL_TEXT | TABLE row=2 col=3]
3. Check crops, aspect ratios, and sharpness.

[P00079 | 3003:3125 | NORMAL_TEXT | TABLE row=2 col=4]
Assets remain sharp and correctly cropped; the globe and world-map layers stay positioned with no distortion or overflow.

[P00080 | 3126:3136 | NORMAL_TEXT | TABLE row=2 col=5]
⬜ Not Run

[P00081 | 3138:3161 | NORMAL_TEXT | TABLE row=3 col=0]
Typography Consistency

[P00082 | 3162:3247 | NORMAL_TEXT | TABLE row=3 col=1]
Validate that text elements match font families, sizes, and weights per style guide.

[P00083 | 3248:3300 | NORMAL_TEXT | TABLE row=3 col=2]
Approved Figma typography and both pages available.

[P00084 | 3301:3363 | NORMAL_TEXT | TABLE row=3 col=3]
1. Compare headings, labels, body copy, and links with Figma.

[P00085 | 3363:3429 | NORMAL_TEXT | TABLE row=3 col=3]
2. Check line height, tracking, wrapping, and responsive scaling.

[P00086 | 3430:3515 | NORMAL_TEXT | TABLE row=3 col=4]
Fonts match design spec; spacing consistent; headings and paragraph hierarchy clear.

[P00087 | 3516:3526 | NORMAL_TEXT | TABLE row=3 col=5]
⬜ Not Run

[P00088 | 3528:3554 | NORMAL_TEXT | TABLE row=4 col=0]
Color Accuracy & Branding

[P00089 | 3555:3652 | NORMAL_TEXT | TABLE row=4 col=1]
Verify Alchemi teal, aqua, lime, mist, gray, and gradient treatments across sections and states.

[P00090 | 3653:3707 | NORMAL_TEXT | TABLE row=4 col=2]
Approved Alchemi palette and Figma screens available.

[P00091 | 3708:3762 | NORMAL_TEXT | TABLE row=4 col=3]
1. Compare both pages in Chrome, Safari, and Firefox.

[P00092 | 3762:3793 | NORMAL_TEXT | TABLE row=4 col=3]
2. Check sampled color values.

[P00093 | 3793:3846 | NORMAL_TEXT | TABLE row=4 col=3]
3. Review hover, active, focus, and gradient states.

[P00094 | 3847:3959 | NORMAL_TEXT | TABLE row=4 col=4]
Colors match Figma (no deviation); no color shifts or inconsistencies; hover/active states apply correct tones.

[P00095 | 3960:3970 | NORMAL_TEXT | TABLE row=4 col=5]
⬜ Not Run

[P00096 | 3972:3991 | NORMAL_TEXT | TABLE row=5 col=0]
Image Optimization

[P00097 | 3992:4087 | NORMAL_TEXT | TABLE row=5 col=1]
Confirm Next.js-served and static media assets are optimized, cached, and displayed correctly.

[P00098 | 4088:4141 | NORMAL_TEXT | TABLE row=5 col=2]
Production-like build available; Network panel open.

[P00099 | 4142:4198 | NORMAL_TEXT | TABLE row=5 col=3]
1. Inspect image and SVG requests in the Network panel.

[P00100 | 4198:4266 | NORMAL_TEXT | TABLE row=5 col=3]
2. Verify dimensions, formats, caching, and lazy/priority behavior.

[P00101 | 4267:4404 | NORMAL_TEXT | TABLE row=5 col=4]
No broken or duplicate asset requests; appropriate formats and responsive dimensions are used; below-the-fold imagery loads efficiently.

[P00102 | 4405:4415 | NORMAL_TEXT | TABLE row=5 col=5]
⬜ Not Run

[P00103 | 4417:4439 | NORMAL_TEXT | TABLE row=6 col=0]
Spacing and Alignment

[P00104 | 4440:4543 | NORMAL_TEXT | TABLE row=6 col=1]
Verify section rhythm, grids, card alignment, navigation spacing, and footer layout on Home and About.

[P00105 | 4544:4593 | NORMAL_TEXT | TABLE row=6 col=2]
Approved Home and About Figma layouts available.

[P00106 | 4594:4633 | NORMAL_TEXT | TABLE row=6 col=3]
1. Compare each section against Figma.

[P00107 | 4633:4706 | NORMAL_TEXT | TABLE row=6 col=3]
2. Check container widths, gutters, vertical rhythm, and card alignment.

[P00108 | 4707:4832 | NORMAL_TEXT | TABLE row=6 col=4]
Sections align to the intended grids and containers with consistent spacing and no overlaps, stray gaps, or clipped content.

[P00109 | 4833:4843 | NORMAL_TEXT | TABLE row=6 col=5]
⬜ Not Run

[P00110 | 4845:4869 | NORMAL_TEXT | TABLE row=7 col=0]
Cross-Browser Rendering

[P00111 | 4870:4932 | NORMAL_TEXT | TABLE row=7 col=1]
Validate layout and visual consistency across major browsers.

[P00112 | 4933:4980 | NORMAL_TEXT | TABLE row=7 col=2]
Current Chrome, Safari, and Firefox available.

[P00113 | 4981:5021 | NORMAL_TEXT | TABLE row=7 col=3]
1. Load Home and About in each browser.

[P00114 | 5021:5078 | NORMAL_TEXT | TABLE row=7 col=3]
2. Compare layout, menus, accordions, media, and motion.

[P00115 | 5079:5163 | NORMAL_TEXT | TABLE row=7 col=4]
Pages render consistently; no broken layouts or animation glitches across browsers.

[P00116 | 5164:5174 | NORMAL_TEXT | TABLE row=7 col=5]
⬜ Not Run

[P00117 | 5176:5208 | NORMAL_TEXT | TABLE row=8 col=0]
Accessibility – Visual Elements

[P00118 | 5209:5309 | NORMAL_TEXT | TABLE row=8 col=1]
Verify contrast, focus visibility, zoom behavior, semantic states, and reduced-motion presentation.

[P00119 | 5310:5391 | NORMAL_TEXT | TABLE row=8 col=2]
Contrast checker, keyboard, screen reader, and reduced-motion setting available.

[P00120 | 5392:5428 | NORMAL_TEXT | TABLE row=8 col=3]
1. Check text and control contrast.

[P00121 | 5428:5473 | NORMAL_TEXT | TABLE row=8 col=3]
2. Tab through both pages and inspect focus.

[P00122 | 5473:5511 | NORMAL_TEXT | TABLE row=8 col=3]
3. Test 200% zoom and reduced motion.

[P00123 | 5512:5638 | NORMAL_TEXT | TABLE row=8 col=4]
Text and controls meet applicable AA contrast; focus remains visible; content is usable at 200% zoom and with reduced motion.

[P00124 | 5639:5649 | NORMAL_TEXT | TABLE row=8 col=5]
⬜ Not Run

[P00125 | 5650:5651 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00126 | 5651:5652 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00127 | 5652:5674 | NORMAL_TEXT]
Functionality Testing

[P00128 | 5674:5675 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00129 | 5678:5693 | NORMAL_TEXT | TABLE row=0 col=0]
Test Case Name

[P00130 | 5694:5706 | NORMAL_TEXT | TABLE row=0 col=1]
Description

[P00131 | 5707:5722 | NORMAL_TEXT | TABLE row=0 col=2]
Pre-conditions

[P00132 | 5723:5735 | NORMAL_TEXT | TABLE row=0 col=3]
Steps Taken

[P00133 | 5736:5752 | NORMAL_TEXT | TABLE row=0 col=4]
Expected Output

[P00134 | 5753:5760 | NORMAL_TEXT | TABLE row=0 col=5]
Status

[P00135 | 5762:5794 | NORMAL_TEXT | TABLE row=1 col=0]
Navigation Links – Home & About

[P00136 | 5795:5874 | NORMAL_TEXT | TABLE row=1 col=1]
Verify Home anchors, About targets, and hover, focus, and current-page states.

[P00137 | 5875:5935 | NORMAL_TEXT | TABLE row=1 col=2]
Staging build available; Home and About navigation visible.

[P00138 | 5936:5984 | NORMAL_TEXT | TABLE row=1 col=3]
1. Follow every Home and About navigation item.

[P00139 | 5984:6018 | NORMAL_TEXT | TABLE row=1 col=3]
2. Verify path or section target.

[P00140 | 6018:6066 | NORMAL_TEXT | TABLE row=1 col=3]
3. Check hover, focus, and aria-current states.

[P00141 | 6067:6183 | NORMAL_TEXT | TABLE row=1 col=4]
Each implemented item reaches the intended page or section; current-page, hover, and focus states match the design.

[P00142 | 6184:6194 | NORMAL_TEXT | TABLE row=1 col=5]
⬜ Not Run

[P00143 | 6196:6220 | NORMAL_TEXT | TABLE row=2 col=0]
Mobile Navigation Menus

[P00144 | 6221:6307 | NORMAL_TEXT | TABLE row=2 col=1]
Verify Home and About mobile menus, link targets, and accessible open/current states.

[P00145 | 6308:6352 | NORMAL_TEXT | TABLE row=2 col=2]
Mobile viewport enabled; both pages loaded.

[P00146 | 6353:6382 | NORMAL_TEXT | TABLE row=2 col=3]
1. Open and close each menu.

[P00147 | 6382:6410 | NORMAL_TEXT | TABLE row=2 col=3]
2. Test touch and keyboard.

[P00148 | 6410:6432 | NORMAL_TEXT | TABLE row=2 col=3]
3. Follow every item.

[P00149 | 6433:6546 | NORMAL_TEXT | TABLE row=2 col=4]
Menus open and close cleanly; every item is reachable; labels, expanded states, and current states are accurate.

[P00150 | 6547:6557 | NORMAL_TEXT | TABLE row=2 col=5]
⬜ Not Run

[P00151 | 6559:6572 | NORMAL_TEXT | TABLE row=3 col=0]
Footer Links

[P00152 | 6573:6642 | NORMAL_TEXT | TABLE row=3 col=1]
Verify Home and About footer, contact, legal, and placeholder links.

[P00153 | 6643:6671 | NORMAL_TEXT | TABLE row=3 col=2]
Staging environment loaded.

[P00154 | 6672:6709 | NORMAL_TEXT | TABLE row=3 col=3]
1. Follow every footer/contact link.

[P00155 | 6709:6749 | NORMAL_TEXT | TABLE row=3 col=3]
2. Record destination and tab behavior.

[P00156 | 6749:6779 | NORMAL_TEXT | TABLE row=3 col=3]
3. Flag # or missing targets.

[P00157 | 6780:6882 | NORMAL_TEXT | TABLE row=3 col=4]
Valid links reach intended destinations; contact actions work; placeholders are logged before launch.

[P00158 | 6883:6893 | NORMAL_TEXT | TABLE row=3 col=5]
⬜ Not Run

[P00159 | 6895:6921 | NORMAL_TEXT | TABLE row=4 col=0]
FAQ Accordion – Home Page

[P00160 | 6922:7012 | NORMAL_TEXT | TABLE row=4 col=1]
Verify Home FAQ answers, expand/collapse behavior, chevron state, and keyboard operation.

[P00161 | 7013:7052 | NORMAL_TEXT | TABLE row=4 col=2]
Home page loaded; FAQ section visible.

[P00162 | 7053:7082 | NORMAL_TEXT | TABLE row=4 col=3]
1. Open every Home FAQ item.

[P00163 | 7082:7111 | NORMAL_TEXT | TABLE row=4 col=3]
2. Collapse the active item.

[P00164 | 7111:7156 | NORMAL_TEXT | TABLE row=4 col=3]
3. Repeat with Enter, Space, and arrow keys.

[P00165 | 7157:7283 | NORMAL_TEXT | TABLE row=4 col=4]
Each Home FAQ opens and closes correctly, displays the matching answer, rotates the chevron, and supports keyboard operation.

[P00166 | 7284:7294 | NORMAL_TEXT | TABLE row=4 col=5]
⬜ Not Run

[P00167 | 7296:7323 | NORMAL_TEXT | TABLE row=5 col=0]
FAQ Accordion – About Page

[P00168 | 7324:7414 | NORMAL_TEXT | TABLE row=5 col=1]
Verify the six About FAQ items, single-open behavior, icon state, and keyboard operation.

[P00169 | 7415:7455 | NORMAL_TEXT | TABLE row=5 col=2]
About page loaded; FAQ section visible.

[P00170 | 7456:7486 | NORMAL_TEXT | TABLE row=5 col=3]
1. Open every About FAQ item.

[P00171 | 7486:7515 | NORMAL_TEXT | TABLE row=5 col=3]
2. Collapse the active item.

[P00172 | 7515:7549 | NORMAL_TEXT | TABLE row=5 col=3]
3. Repeat with keyboard controls.

[P00173 | 7550:7666 | NORMAL_TEXT | TABLE row=5 col=4]
Each About FAQ opens one item at a time, supports collapse, updates its plus icon, and remains keyboard accessible.

[P00174 | 7667:7677 | NORMAL_TEXT | TABLE row=5 col=5]
⬜ Not Run

[P00175 | 7679:7699 | NORMAL_TEXT | TABLE row=6 col=0]
Interactive Buttons

[P00176 | 7700:7781 | NORMAL_TEXT | TABLE row=6 col=1]
Verify Home and About button, link, hover, active, focus, and disabled behavior.

[P00177 | 7782:7816 | NORMAL_TEXT | TABLE row=6 col=2]
Website loaded with final styles.

[P00178 | 7817:7875 | NORMAL_TEXT | TABLE row=6 col=3]
1. Hover, focus, and activate each button or styled link.

[P00179 | 7875:7924 | NORMAL_TEXT | TABLE row=6 col=3]
2. Confirm visual feedback and resulting action.

[P00180 | 7925:8029 | NORMAL_TEXT | TABLE row=6 col=4]
Controls provide the intended visual states, trigger once, and keep a visible keyboard focus indicator.

[P00181 | 8030:8040 | NORMAL_TEXT | TABLE row=6 col=5]
⬜ Not Run

[P00182 | 8042:8069 | NORMAL_TEXT | TABLE row=7 col=0]
Home Anchors & CTA Routing

[P00183 | 8070:8162 | NORMAL_TEXT | TABLE row=7 col=1]
Verify Home section anchors, Partner with Us actions, and internal/external route behavior.

[P00184 | 8163:8222 | NORMAL_TEXT | TABLE row=7 col=2]
Home page loaded; target sections and contact email known.

[P00185 | 8223:8262 | NORMAL_TEXT | TABLE row=7 col=3]
1. Activate every Home anchor and CTA.

[P00186 | 8262:8332 | NORMAL_TEXT | TABLE row=7 col=3]
2. Verify scroll target, URL, email client action, and open behavior.

[P00187 | 8333:8449 | NORMAL_TEXT | TABLE row=7 col=4]
Anchors land correctly; Partner with Us opens mailto:hello@alchemiventures.ai; route and open behavior are correct.

[P00188 | 8450:8460 | NORMAL_TEXT | TABLE row=7 col=5]
⬜ Not Run

[P00189 | 8462:8488 | NORMAL_TEXT | TABLE row=8 col=0]
Error Handling – 404 Page

[P00190 | 8489:8550 | NORMAL_TEXT | TABLE row=8 col=1]
Verify 404 page display when navigating to non-existent URL.

[P00191 | 8551:8567 | NORMAL_TEXT | TABLE row=8 col=2]
Website online.

[P00192 | 8568:8597 | NORMAL_TEXT | TABLE row=8 col=3]
1. Enter random invalid URL.

[P00193 | 8597:8618 | NORMAL_TEXT | TABLE row=8 col=3]
2. Observe response.

[P00194 | 8619:8739 | NORMAL_TEXT | TABLE row=8 col=4]
A usable 404 or framework fallback appears without exposing internals, and the user can return to a valid Alchemi page.

[P00195 | 8740:8750 | NORMAL_TEXT | TABLE row=8 col=5]
⬜ Not Run

[P00196 | 8752:8786 | NORMAL_TEXT | TABLE row=9 col=0]
About Page Routing & Active State

[P00197 | 8787:8862 | NORMAL_TEXT | TABLE row=9 col=1]
Verify /about loads directly and indicates Who We Are as the current page.

[P00198 | 8863:8906 | NORMAL_TEXT | TABLE row=9 col=2]
Staging deployment with direct URL access.

[P00199 | 8907:8944 | NORMAL_TEXT | TABLE row=9 col=3]
1. Open /about directly and refresh.

[P00200 | 8944:8971 | NORMAL_TEXT | TABLE row=9 col=3]
2. Navigate away and back.

[P00201 | 8971:9006 | NORMAL_TEXT | TABLE row=9 col=3]
3. Inspect the current-page state.

[P00202 | 9007:9128 | NORMAL_TEXT | TABLE row=9 col=4]
The About page loads on direct access and refresh; Who We Are is marked current; no broken asset or client error occurs.

[P00203 | 9129:9139 | NORMAL_TEXT | TABLE row=9 col=5]
⬜ Not Run

[P00204 | 9141:9174 | NORMAL_TEXT | TABLE row=10 col=0]
Reduced-Motion & Reveal Behavior

[P00205 | 9175:9271 | NORMAL_TEXT | TABLE row=10 col=1]
Verify reveal, tilt, accordion, and smooth-scroll behavior respects reduced-motion preferences.

[P00206 | 9272:9320 | NORMAL_TEXT | TABLE row=10 col=2]
OS/browser reduced-motion preference available.

[P00207 | 9321:9347 | NORMAL_TEXT | TABLE row=10 col=3]
1. Enable reduced motion.

[P00208 | 9347:9380 | NORMAL_TEXT | TABLE row=10 col=3]
2. Reload and scroll both pages.

[P00209 | 9380:9417 | NORMAL_TEXT | TABLE row=10 col=3]
3. Use menus, accordions, and cards.

[P00210 | 9418:9546 | NORMAL_TEXT | TABLE row=10 col=4]
Content remains visible and usable; nonessential motion is removed or reduced; no element stays hidden or becomes inaccessible.

[P00211 | 9547:9557 | NORMAL_TEXT | TABLE row=10 col=5]
⬜ Not Run

[P00212 | 9558:9559 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00213 | 9559:9560 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00214 | 9560:9561 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00215 | 9561:9562 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00216 | 9562:9563 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00217 | 9563:9564 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00218 | 9564:9565 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00219 | 9565:9566 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00220 | 9566:9567 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00221 | 9567:9568 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00222 | 9568:9569 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00223 | 9569:9589 | NORMAL_TEXT]
Performance Testing

[P00224 | 9589:9590 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00225 | 9593:9608 | NORMAL_TEXT | TABLE row=0 col=0]
Test Case Name

[P00226 | 9609:9621 | NORMAL_TEXT | TABLE row=0 col=1]
Description

[P00227 | 9622:9637 | NORMAL_TEXT | TABLE row=0 col=2]
Pre-conditions

[P00228 | 9638:9650 | NORMAL_TEXT | TABLE row=0 col=3]
Steps Taken

[P00229 | 9651:9667 | NORMAL_TEXT | TABLE row=0 col=4]
Expected Output

[P00230 | 9668:9675 | NORMAL_TEXT | TABLE row=0 col=5]
Status

[P00231 | 9677:9707 | NORMAL_TEXT | TABLE row=1 col=0]
Page Load Time – Home & About

[P00232 | 9708:9813 | NORMAL_TEXT | TABLE row=1 col=1]
Measure initial and repeat load performance for the Home and About pages on desktop and mobile profiles.

[P00233 | 9814:9891 | NORMAL_TEXT | TABLE row=1 col=2]
Website deployed to staging/production; Lighthouse or WebPageTest available.

[P00234 | 9892:9945 | NORMAL_TEXT | TABLE row=1 col=3]
1. Audit Home and About with Lighthouse/Performance.

[P00235 | 9945:9984 | NORMAL_TEXT | TABLE row=1 col=3]
2. Test desktop and mobile throttling.

[P00236 | 9984:10023 | NORMAL_TEXT | TABLE row=1 col=3]
3. Record LCP, INP, CLS, and failures.

[P00237 | 10024:10145 | NORMAL_TEXT | TABLE row=1 col=4]
Both pages target LCP ≤2.5s, INP ≤200ms, and CLS ≤0.1, with no critical errors or avoidable render-blocking regressions.

[P00238 | 10146:10156 | NORMAL_TEXT | TABLE row=1 col=5]
⬜ Not Run

[P00239 | 10158:10187 | NORMAL_TEXT | TABLE row=2 col=0]
Mobile Performance – General

[P00240 | 10188:10293 | NORMAL_TEXT | TABLE row=2 col=1]
Validate mobile load, scrolling, navigation, accordion, and image behavior under a throttled connection.

[P00241 | 10294:10352 | NORMAL_TEXT | TABLE row=2 col=2]
Real mobile device or representative emulation available.

[P00242 | 10353:10400 | NORMAL_TEXT | TABLE row=2 col=3]
1. Use Chrome DevTools “Throttling” → Fast 3G.

[P00243 | 10400:10450 | NORMAL_TEXT | TABLE row=2 col=3]
2. Observe scroll, tap, animation responsiveness.

[P00244 | 10451:10572 | NORMAL_TEXT | TABLE row=2 col=4]
Both pages remain responsive, readable, and stable; key content appears promptly; navigation and accordions stay usable.

[P00245 | 10573:10583 | NORMAL_TEXT | TABLE row=2 col=5]
⬜ Not Run

[P00246 | 10585:10612 | NORMAL_TEXT | TABLE row=3 col=0]
Mobile Interaction Latency

[P00247 | 10613:10712 | NORMAL_TEXT | TABLE row=3 col=1]
Evaluate input responsiveness for menus, accordions, anchors, CTA links, hover states, and scroll.

[P00248 | 10713:10747 | NORMAL_TEXT | TABLE row=3 col=2]
Staging site accessible on mobile

[P00249 | 10748:10815 | NORMAL_TEXT | TABLE row=3 col=3]
1. Activate menus, accordions, links, and CTA controls repeatedly.

[P00250 | 10815:10877 | NORMAL_TEXT | TABLE row=3 col=3]
2. Observe response, duplicate triggers, and visual feedback.

[P00251 | 10878:10987 | NORMAL_TEXT | TABLE row=3 col=4]
Controls respond promptly with no lag, duplicate activation, stuck state, or delayed focus/expanded updates.

[P00252 | 10988:10998 | NORMAL_TEXT | TABLE row=3 col=5]
⬜ Not Run

[P00253 | 11000:11031 | NORMAL_TEXT | TABLE row=4 col=0]
Animation & Scroll Performance

[P00254 | 11032:11101 | NORMAL_TEXT | TABLE row=4 col=1]
Evaluate scroll, reveal, accordion, and hover animation performance.

[P00255 | 11102:11158 | NORMAL_TEXT | TABLE row=4 col=2]
Performance panel and reduced-motion setting available.

[P00256 | 11159:11189 | NORMAL_TEXT | TABLE row=4 col=3]
1. Scroll through both pages.

[P00257 | 11189:11233 | NORMAL_TEXT | TABLE row=4 col=3]
2. Open accordions and hover cards/buttons.

[P00258 | 11233:11272 | NORMAL_TEXT | TABLE row=4 col=3]
3. Repeat with reduced motion enabled.

[P00259 | 11273:11408 | NORMAL_TEXT | TABLE row=4 col=4]
Scroll, reveal, accordion, and hover motion stays smooth with no dropped frames or layout shifts; reduced-motion content stays stable.

[P00260 | 11409:11419 | NORMAL_TEXT | TABLE row=4 col=5]
⬜ Not Run

[P00261 | 11421:11456 | NORMAL_TEXT | TABLE row=5 col=0]
Image, Logo & Globe Asset Delivery

[P00262 | 11457:11512 | NORMAL_TEXT | TABLE row=5 col=1]
Verify Alchemi logos, imagery, maps, and globe assets.

[P00263 | 11513:11556 | NORMAL_TEXT | TABLE row=5 col=2]
Staging build and Network panel available.

[P00264 | 11557:11584 | NORMAL_TEXT | TABLE row=5 col=3]
1. Inspect asset requests.

[P00265 | 11584:11615 | NORMAL_TEXT | TABLE row=5 col=3]
2. Reload with cache disabled.

[P00266 | 11615:11644 | NORMAL_TEXT | TABLE row=5 col=3]
3. Check desktop and mobile.

[P00267 | 11645:11740 | NORMAL_TEXT | TABLE row=5 col=4]
All logos, images, maps, and globe assets load without broken requests or visible degradation.

[P00268 | 11741:11751 | NORMAL_TEXT | TABLE row=5 col=5]
⬜ Not Run

[P00269 | 11752:11753 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00270 | 11753:11754 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00271 | 11754:11755 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00272 | 11755:11756 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00273 | 11756:11757 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00274 | 11757:11758 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00275 | 11758:11759 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00276 | 11759:11760 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00277 | 11760:11791 | NORMAL_TEXT]
Browser & Device Compatibility

[P00278 | 11791:11792 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00279 | 11795:11796 | NORMAL_TEXT | TABLE row=0 col=0]
⟦EMPTY PARAGRAPH⟧

[P00280 | 11797:11804 | NORMAL_TEXT | TABLE row=0 col=1]
Chrome

[P00281 | 11805:11812 | NORMAL_TEXT | TABLE row=0 col=2]
Safari

[P00282 | 11813:11821 | NORMAL_TEXT | TABLE row=0 col=3]
Firefox

[P00283 | 11823:11831 | NORMAL_TEXT | TABLE row=1 col=0]
Desktop

[P00284 | 11832:11842 | NORMAL_TEXT | TABLE row=1 col=1]
⬜ Not Run

[P00285 | 11843:11853 | NORMAL_TEXT | TABLE row=1 col=2]
⬜ Not Run

[P00286 | 11854:11864 | NORMAL_TEXT | TABLE row=1 col=3]
⬜ Not Run

[P00287 | 11866:11873 | NORMAL_TEXT | TABLE row=2 col=0]
Tablet

[P00288 | 11874:11884 | NORMAL_TEXT | TABLE row=2 col=1]
⬜ Not Run

[P00289 | 11885:11895 | NORMAL_TEXT | TABLE row=2 col=2]
⬜ Not Run

[P00290 | 11896:11906 | NORMAL_TEXT | TABLE row=2 col=3]
⬜ Not Run

[P00291 | 11908:11915 | NORMAL_TEXT | TABLE row=3 col=0]
Mobile

[P00292 | 11916:11926 | NORMAL_TEXT | TABLE row=3 col=1]
⬜ Not Run

[P00293 | 11927:11937 | NORMAL_TEXT | TABLE row=3 col=2]
⬜ Not Run

[P00294 | 11938:11948 | NORMAL_TEXT | TABLE row=3 col=3]
⬜ Not Run

[P00295 | 11949:11950 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00296 | 11950:11951 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00297 | 11951:11952 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00298 | 11952:11985 | NORMAL_TEXT]
Security & Accessibility Testing

[P00299 | 11985:11986 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00300 | 11986:11987 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00301 | 11990:12003 | NORMAL_TEXT | TABLE row=0 col=0]
Testing Area

[P00302 | 12004:12011 | NORMAL_TEXT | TABLE row=0 col=1]
Status

[P00303 | 12013:12034 | NORMAL_TEXT | TABLE row=1 col=0]
HTTPS Implementation

[P00304 | 12035:12045 | NORMAL_TEXT | TABLE row=1 col=1]
⬜ Not Run

[P00305 | 12047:12089 | NORMAL_TEXT | TABLE row=2 col=0]
External, Email & Placeholder Link Safety

[P00306 | 12090:12100 | NORMAL_TEXT | TABLE row=2 col=1]
⬜ Not Run

[P00307 | 12102:12143 | NORMAL_TEXT | TABLE row=3 col=0]
Accessibility Standards (WCAG AA review)

[P00308 | 12144:12154 | NORMAL_TEXT | TABLE row=3 col=1]
⬜ Not Run

[P00309 | 12156:12214 | NORMAL_TEXT | TABLE row=4 col=0]
Keyboard Navigation (all interactive elements accessible)

[P00310 | 12215:12225 | NORMAL_TEXT | TABLE row=4 col=1]
⬜ Not Run

[P00311 | 12227:12255 | NORMAL_TEXT | TABLE row=5 col=0]
Screen Reader Compatibility

[P00312 | 12256:12266 | NORMAL_TEXT | TABLE row=5 col=1]
⬜ Not Run

[P00313 | 12268:12310 | NORMAL_TEXT | TABLE row=6 col=0]
Privacy, Cookie & Third-Party Link Review

[P00314 | 12311:12321 | NORMAL_TEXT | TABLE row=6 col=1]
⬜ Not Run

[P00315 | 12322:12323 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00316 | 12323:12324 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00317 | 12324:12325 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00318 | 12325:12326 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00319 | 12326:12327 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00320 | 12327:12328 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00321 | 12328:12329 | HEADING_1]
⟦EMPTY PARAGRAPH⟧

