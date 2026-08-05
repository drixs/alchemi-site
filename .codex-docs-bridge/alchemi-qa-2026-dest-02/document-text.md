# Alchemi Site Refresh 2026 - QA Testing

- Document ID: 1G88yh7tYZn_op16DnhCPyfi3xL51X2XNhpDMvHe5bS0
- Revision ID: AIroW34Dqxjj6y6h_McWpua5rDp6X93JFxHVpSt23hkGguroJJcsXi7a0yig0_JDSoW-qHVqGHqB3iieVIGynO3BK2N7bbVLPLKsiFG7A1w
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

[P00136 | 5795:5896 | NORMAL_TEXT | TABLE row=1 col=1]
Verify Home anchors and About navigation targets, plus hover, focus, and active/current-page states.

[P00137 | 5897:5957 | NORMAL_TEXT | TABLE row=1 col=2]
Staging build available; Home and About navigation visible.

[P00138 | 5958:6006 | NORMAL_TEXT | TABLE row=1 col=3]
1. Follow every Home and About navigation item.

[P00139 | 6006:6040 | NORMAL_TEXT | TABLE row=1 col=3]
2. Verify path or section target.

[P00140 | 6040:6088 | NORMAL_TEXT | TABLE row=1 col=3]
3. Check hover, focus, and aria-current states.

[P00141 | 6089:6205 | NORMAL_TEXT | TABLE row=1 col=4]
Each implemented item reaches the intended page or section; current-page, hover, and focus states match the design.

[P00142 | 6206:6216 | NORMAL_TEXT | TABLE row=1 col=5]
⬜ Not Run

[P00143 | 6218:6242 | NORMAL_TEXT | TABLE row=2 col=0]
Mobile Navigation Menus

[P00144 | 6243:6361 | NORMAL_TEXT | TABLE row=2 col=1]
Verify the Home toggle and About disclosure menu open, close, expose the correct links, and report accessible states.

[P00145 | 6362:6410 | NORMAL_TEXT | TABLE row=2 col=2]
Mobile viewport enabled; Home and About loaded.

[P00146 | 6411:6447 | NORMAL_TEXT | TABLE row=2 col=3]
1. Open and close each mobile menu.

[P00147 | 6447:6484 | NORMAL_TEXT | TABLE row=2 col=3]
2. Test touch and keyboard controls.

[P00148 | 6484:6511 | NORMAL_TEXT | TABLE row=2 col=3]
3. Follow every menu item.

[P00149 | 6512:6629 | NORMAL_TEXT | TABLE row=2 col=4]
Menus open and close without layout issues; items are reachable; labels and expanded/current states remain accurate.

[P00150 | 6630:6640 | NORMAL_TEXT | TABLE row=2 col=5]
⬜ Not Run

[P00151 | 6642:6655 | NORMAL_TEXT | TABLE row=3 col=0]
Footer Links

[P00152 | 6656:6752 | NORMAL_TEXT | TABLE row=3 col=1]
Verify Home and About footer links, contact actions, legal destinations, and placeholder links.

[P00153 | 6753:6781 | NORMAL_TEXT | TABLE row=3 col=2]
Staging environment loaded.

[P00154 | 6782:6823 | NORMAL_TEXT | TABLE row=3 col=3]
1. Follow every footer and contact link.

[P00155 | 6823:6863 | NORMAL_TEXT | TABLE row=3 col=3]
2. Record destination and tab behavior.

[P00156 | 6863:6905 | NORMAL_TEXT | TABLE row=3 col=3]
3. Flag href="#" or missing destinations.

[P00157 | 6906:7030 | NORMAL_TEXT | TABLE row=3 col=4]
Valid links reach intended destinations; contact actions work; every placeholder or missing target is logged before launch.

[P00158 | 7031:7041 | NORMAL_TEXT | TABLE row=3 col=5]
⬜ Not Run

[P00159 | 7043:7069 | NORMAL_TEXT | TABLE row=4 col=0]
FAQ Accordion – Home Page

[P00160 | 7070:7160 | NORMAL_TEXT | TABLE row=4 col=1]
Verify Home FAQ answers, expand/collapse behavior, chevron state, and keyboard operation.

[P00161 | 7161:7200 | NORMAL_TEXT | TABLE row=4 col=2]
Home page loaded; FAQ section visible.

[P00162 | 7201:7230 | NORMAL_TEXT | TABLE row=4 col=3]
1. Open every Home FAQ item.

[P00163 | 7230:7259 | NORMAL_TEXT | TABLE row=4 col=3]
2. Collapse the active item.

[P00164 | 7259:7304 | NORMAL_TEXT | TABLE row=4 col=3]
3. Repeat with Enter, Space, and arrow keys.

[P00165 | 7305:7431 | NORMAL_TEXT | TABLE row=4 col=4]
Each Home FAQ opens and closes correctly, displays the matching answer, rotates the chevron, and supports keyboard operation.

[P00166 | 7432:7442 | NORMAL_TEXT | TABLE row=4 col=5]
⬜ Not Run

[P00167 | 7444:7471 | NORMAL_TEXT | TABLE row=5 col=0]
FAQ Accordion – About Page

[P00168 | 7472:7562 | NORMAL_TEXT | TABLE row=5 col=1]
Verify the six About FAQ items, single-open behavior, icon state, and keyboard operation.

[P00169 | 7563:7603 | NORMAL_TEXT | TABLE row=5 col=2]
About page loaded; FAQ section visible.

[P00170 | 7604:7634 | NORMAL_TEXT | TABLE row=5 col=3]
1. Open every About FAQ item.

[P00171 | 7634:7663 | NORMAL_TEXT | TABLE row=5 col=3]
2. Collapse the active item.

[P00172 | 7663:7697 | NORMAL_TEXT | TABLE row=5 col=3]
3. Repeat with keyboard controls.

[P00173 | 7698:7814 | NORMAL_TEXT | TABLE row=5 col=4]
Each About FAQ opens one item at a time, supports collapse, updates its plus icon, and remains keyboard accessible.

[P00174 | 7815:7825 | NORMAL_TEXT | TABLE row=5 col=5]
⬜ Not Run

[P00175 | 7827:7847 | NORMAL_TEXT | TABLE row=6 col=0]
Interactive Buttons

[P00176 | 7848:7929 | NORMAL_TEXT | TABLE row=6 col=1]
Verify Home and About button, link, hover, active, focus, and disabled behavior.

[P00177 | 7930:7964 | NORMAL_TEXT | TABLE row=6 col=2]
Website loaded with final styles.

[P00178 | 7965:8023 | NORMAL_TEXT | TABLE row=6 col=3]
1. Hover, focus, and activate each button or styled link.

[P00179 | 8023:8072 | NORMAL_TEXT | TABLE row=6 col=3]
2. Confirm visual feedback and resulting action.

[P00180 | 8073:8177 | NORMAL_TEXT | TABLE row=6 col=4]
Controls provide the intended visual states, trigger once, and keep a visible keyboard focus indicator.

[P00181 | 8178:8188 | NORMAL_TEXT | TABLE row=6 col=5]
⬜ Not Run

[P00182 | 8190:8217 | NORMAL_TEXT | TABLE row=7 col=0]
Home Anchors & CTA Routing

[P00183 | 8218:8310 | NORMAL_TEXT | TABLE row=7 col=1]
Verify Home section anchors, Partner with Us actions, and internal/external route behavior.

[P00184 | 8311:8370 | NORMAL_TEXT | TABLE row=7 col=2]
Home page loaded; target sections and contact email known.

[P00185 | 8371:8410 | NORMAL_TEXT | TABLE row=7 col=3]
1. Activate every Home anchor and CTA.

[P00186 | 8410:8480 | NORMAL_TEXT | TABLE row=7 col=3]
2. Verify scroll target, URL, email client action, and open behavior.

[P00187 | 8481:8607 | NORMAL_TEXT | TABLE row=7 col=4]
Anchors land on the intended section; mailto uses hello@alchemiventures.ai; implemented routes and open behavior are correct.

[P00188 | 8608:8618 | NORMAL_TEXT | TABLE row=7 col=5]
⬜ Not Run

[P00189 | 8620:8646 | NORMAL_TEXT | TABLE row=8 col=0]
Error Handling – 404 Page

[P00190 | 8647:8708 | NORMAL_TEXT | TABLE row=8 col=1]
Verify 404 page display when navigating to non-existent URL.

[P00191 | 8709:8725 | NORMAL_TEXT | TABLE row=8 col=2]
Website online.

[P00192 | 8726:8755 | NORMAL_TEXT | TABLE row=8 col=3]
1. Enter random invalid URL.

[P00193 | 8755:8776 | NORMAL_TEXT | TABLE row=8 col=3]
2. Observe response.

[P00194 | 8777:8897 | NORMAL_TEXT | TABLE row=8 col=4]
A usable 404 or framework fallback appears without exposing internals, and the user can return to a valid Alchemi page.

[P00195 | 8898:8908 | NORMAL_TEXT | TABLE row=8 col=5]
⬜ Not Run

[P00196 | 8910:8944 | NORMAL_TEXT | TABLE row=9 col=0]
About Page Routing & Active State

[P00197 | 8945:9020 | NORMAL_TEXT | TABLE row=9 col=1]
Verify /about loads directly and indicates Who We Are as the current page.

[P00198 | 9021:9064 | NORMAL_TEXT | TABLE row=9 col=2]
Staging deployment with direct URL access.

[P00199 | 9065:9102 | NORMAL_TEXT | TABLE row=9 col=3]
1. Open /about directly and refresh.

[P00200 | 9102:9129 | NORMAL_TEXT | TABLE row=9 col=3]
2. Navigate away and back.

[P00201 | 9129:9164 | NORMAL_TEXT | TABLE row=9 col=3]
3. Inspect the current-page state.

[P00202 | 9165:9286 | NORMAL_TEXT | TABLE row=9 col=4]
The About page loads on direct access and refresh; Who We Are is marked current; no broken asset or client error occurs.

[P00203 | 9287:9297 | NORMAL_TEXT | TABLE row=9 col=5]
⬜ Not Run

[P00204 | 9299:9332 | NORMAL_TEXT | TABLE row=10 col=0]
Reduced-Motion & Reveal Behavior

[P00205 | 9333:9429 | NORMAL_TEXT | TABLE row=10 col=1]
Verify reveal, tilt, accordion, and smooth-scroll behavior respects reduced-motion preferences.

[P00206 | 9430:9478 | NORMAL_TEXT | TABLE row=10 col=2]
OS/browser reduced-motion preference available.

[P00207 | 9479:9505 | NORMAL_TEXT | TABLE row=10 col=3]
1. Enable reduced motion.

[P00208 | 9505:9538 | NORMAL_TEXT | TABLE row=10 col=3]
2. Reload and scroll both pages.

[P00209 | 9538:9575 | NORMAL_TEXT | TABLE row=10 col=3]
3. Use menus, accordions, and cards.

[P00210 | 9576:9704 | NORMAL_TEXT | TABLE row=10 col=4]
Content remains visible and usable; nonessential motion is removed or reduced; no element stays hidden or becomes inaccessible.

[P00211 | 9705:9715 | NORMAL_TEXT | TABLE row=10 col=5]
⬜ Not Run

[P00212 | 9716:9717 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00213 | 9717:9718 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00214 | 9718:9719 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00215 | 9719:9720 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00216 | 9720:9721 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00217 | 9721:9722 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00218 | 9722:9723 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00219 | 9723:9724 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00220 | 9724:9725 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00221 | 9725:9726 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00222 | 9726:9727 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00223 | 9727:9747 | NORMAL_TEXT]
Performance Testing

[P00224 | 9747:9748 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00225 | 9751:9766 | NORMAL_TEXT | TABLE row=0 col=0]
Test Case Name

[P00226 | 9767:9779 | NORMAL_TEXT | TABLE row=0 col=1]
Description

[P00227 | 9780:9795 | NORMAL_TEXT | TABLE row=0 col=2]
Pre-conditions

[P00228 | 9796:9808 | NORMAL_TEXT | TABLE row=0 col=3]
Steps Taken

[P00229 | 9809:9825 | NORMAL_TEXT | TABLE row=0 col=4]
Expected Output

[P00230 | 9826:9833 | NORMAL_TEXT | TABLE row=0 col=5]
Status

[P00231 | 9835:9865 | NORMAL_TEXT | TABLE row=1 col=0]
Page Load Time – Home & About

[P00232 | 9866:9971 | NORMAL_TEXT | TABLE row=1 col=1]
Measure initial and repeat load performance for the Home and About pages on desktop and mobile profiles.

[P00233 | 9972:10049 | NORMAL_TEXT | TABLE row=1 col=2]
Website deployed to staging/production; Lighthouse or WebPageTest available.

[P00234 | 10050:10103 | NORMAL_TEXT | TABLE row=1 col=3]
1. Audit Home and About with Lighthouse/Performance.

[P00235 | 10103:10142 | NORMAL_TEXT | TABLE row=1 col=3]
2. Test desktop and mobile throttling.

[P00236 | 10142:10181 | NORMAL_TEXT | TABLE row=1 col=3]
3. Record LCP, INP, CLS, and failures.

[P00237 | 10182:10303 | NORMAL_TEXT | TABLE row=1 col=4]
Both pages target LCP ≤2.5s, INP ≤200ms, and CLS ≤0.1, with no critical errors or avoidable render-blocking regressions.

[P00238 | 10304:10314 | NORMAL_TEXT | TABLE row=1 col=5]
⬜ Not Run

[P00239 | 10316:10345 | NORMAL_TEXT | TABLE row=2 col=0]
Mobile Performance – General

[P00240 | 10346:10451 | NORMAL_TEXT | TABLE row=2 col=1]
Validate mobile load, scrolling, navigation, accordion, and image behavior under a throttled connection.

[P00241 | 10452:10510 | NORMAL_TEXT | TABLE row=2 col=2]
Real mobile device or representative emulation available.

[P00242 | 10511:10558 | NORMAL_TEXT | TABLE row=2 col=3]
1. Use Chrome DevTools “Throttling” → Fast 3G.

[P00243 | 10558:10608 | NORMAL_TEXT | TABLE row=2 col=3]
2. Observe scroll, tap, animation responsiveness.

[P00244 | 10609:10730 | NORMAL_TEXT | TABLE row=2 col=4]
Both pages remain responsive, readable, and stable; key content appears promptly; navigation and accordions stay usable.

[P00245 | 10731:10741 | NORMAL_TEXT | TABLE row=2 col=5]
⬜ Not Run

[P00246 | 10743:10770 | NORMAL_TEXT | TABLE row=3 col=0]
Mobile Interaction Latency

[P00247 | 10771:10870 | NORMAL_TEXT | TABLE row=3 col=1]
Evaluate input responsiveness for menus, accordions, anchors, CTA links, hover states, and scroll.

[P00248 | 10871:10905 | NORMAL_TEXT | TABLE row=3 col=2]
Staging site accessible on mobile

[P00249 | 10906:10973 | NORMAL_TEXT | TABLE row=3 col=3]
1. Activate menus, accordions, links, and CTA controls repeatedly.

[P00250 | 10973:11035 | NORMAL_TEXT | TABLE row=3 col=3]
2. Observe response, duplicate triggers, and visual feedback.

[P00251 | 11036:11162 | NORMAL_TEXT | TABLE row=3 col=4]
Interactions respond promptly with no visible lag, duplicate activation, stuck state, or delayed focus/expanded-state update.

[P00252 | 11163:11173 | NORMAL_TEXT | TABLE row=3 col=5]
⬜ Not Run

[P00253 | 11175:11206 | NORMAL_TEXT | TABLE row=4 col=0]
Animation & Scroll Performance

[P00254 | 11207:11276 | NORMAL_TEXT | TABLE row=4 col=1]
Evaluate scroll, reveal, accordion, and hover animation performance.

[P00255 | 11277:11348 | NORMAL_TEXT | TABLE row=4 col=2]
Performance panel available; reduced-motion preference can be enabled.

[P00256 | 11349:11379 | NORMAL_TEXT | TABLE row=4 col=3]
1. Scroll through both pages.

[P00257 | 11379:11423 | NORMAL_TEXT | TABLE row=4 col=3]
2. Open accordions and hover cards/buttons.

[P00258 | 11423:11462 | NORMAL_TEXT | TABLE row=4 col=3]
3. Repeat with reduced motion enabled.

[P00259 | 11463:11604 | NORMAL_TEXT | TABLE row=4 col=4]
Reveal, accordion, hover, and scroll behavior stays smooth; no dropped frames or layout shifts; reduced-motion users receive stable content.

[P00260 | 11605:11615 | NORMAL_TEXT | TABLE row=4 col=5]
⬜ Not Run

[P00261 | 11617:11652 | NORMAL_TEXT | TABLE row=5 col=0]
Image, Logo & Globe Asset Delivery

[P00262 | 11653:11740 | NORMAL_TEXT | TABLE row=5 col=1]
Verify delivery and rendering of Alchemi logos, imagery, world maps, and globe assets.

[P00263 | 11741:11792 | NORMAL_TEXT | TABLE row=5 col=2]
Staging build and browser Network panel available.

[P00264 | 11793:11830 | NORMAL_TEXT | TABLE row=5 col=3]
1. Inspect image and asset requests.

[P00265 | 11830:11861 | NORMAL_TEXT | TABLE row=5 col=3]
2. Reload with cache disabled.

[P00266 | 11861:11900 | NORMAL_TEXT | TABLE row=5 col=3]
3. Check desktop and mobile rendering.

[P00267 | 11901:12036 | NORMAL_TEXT | TABLE row=5 col=4]
Logos, team and venture images, world-map textures, and globe assets load successfully with no broken requests or visible degradation.

[P00268 | 12037:12047 | NORMAL_TEXT | TABLE row=5 col=5]
⬜ Not Run

[P00269 | 12048:12049 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00270 | 12049:12050 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00271 | 12050:12051 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00272 | 12051:12052 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00273 | 12052:12053 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00274 | 12053:12054 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00275 | 12054:12055 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00276 | 12055:12056 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00277 | 12056:12087 | NORMAL_TEXT]
Browser & Device Compatibility

[P00278 | 12087:12088 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00279 | 12091:12092 | NORMAL_TEXT | TABLE row=0 col=0]
⟦EMPTY PARAGRAPH⟧

[P00280 | 12093:12100 | NORMAL_TEXT | TABLE row=0 col=1]
Chrome

[P00281 | 12101:12108 | NORMAL_TEXT | TABLE row=0 col=2]
Safari

[P00282 | 12109:12117 | NORMAL_TEXT | TABLE row=0 col=3]
Firefox

[P00283 | 12119:12127 | NORMAL_TEXT | TABLE row=1 col=0]
Desktop

[P00284 | 12128:12138 | NORMAL_TEXT | TABLE row=1 col=1]
⬜ Not Run

[P00285 | 12139:12149 | NORMAL_TEXT | TABLE row=1 col=2]
⬜ Not Run

[P00286 | 12150:12160 | NORMAL_TEXT | TABLE row=1 col=3]
⬜ Not Run

[P00287 | 12162:12169 | NORMAL_TEXT | TABLE row=2 col=0]
Tablet

[P00288 | 12170:12180 | NORMAL_TEXT | TABLE row=2 col=1]
⬜ Not Run

[P00289 | 12181:12191 | NORMAL_TEXT | TABLE row=2 col=2]
⬜ Not Run

[P00290 | 12192:12202 | NORMAL_TEXT | TABLE row=2 col=3]
⬜ Not Run

[P00291 | 12204:12211 | NORMAL_TEXT | TABLE row=3 col=0]
Mobile

[P00292 | 12212:12222 | NORMAL_TEXT | TABLE row=3 col=1]
⬜ Not Run

[P00293 | 12223:12233 | NORMAL_TEXT | TABLE row=3 col=2]
⬜ Not Run

[P00294 | 12234:12244 | NORMAL_TEXT | TABLE row=3 col=3]
⬜ Not Run

[P00295 | 12245:12246 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00296 | 12246:12247 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00297 | 12247:12248 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00298 | 12248:12281 | NORMAL_TEXT]
Security & Accessibility Testing

[P00299 | 12281:12282 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00300 | 12282:12283 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00301 | 12286:12299 | NORMAL_TEXT | TABLE row=0 col=0]
Testing Area

[P00302 | 12300:12307 | NORMAL_TEXT | TABLE row=0 col=1]
Status

[P00303 | 12309:12330 | NORMAL_TEXT | TABLE row=1 col=0]
HTTPS Implementation

[P00304 | 12331:12341 | NORMAL_TEXT | TABLE row=1 col=1]
⬜ Not Run

[P00305 | 12343:12385 | NORMAL_TEXT | TABLE row=2 col=0]
External, Email & Placeholder Link Safety

[P00306 | 12386:12396 | NORMAL_TEXT | TABLE row=2 col=1]
⬜ Not Run

[P00307 | 12398:12439 | NORMAL_TEXT | TABLE row=3 col=0]
Accessibility Standards (WCAG AA review)

[P00308 | 12440:12450 | NORMAL_TEXT | TABLE row=3 col=1]
⬜ Not Run

[P00309 | 12452:12510 | NORMAL_TEXT | TABLE row=4 col=0]
Keyboard Navigation (all interactive elements accessible)

[P00310 | 12511:12521 | NORMAL_TEXT | TABLE row=4 col=1]
⬜ Not Run

[P00311 | 12523:12551 | NORMAL_TEXT | TABLE row=5 col=0]
Screen Reader Compatibility

[P00312 | 12552:12562 | NORMAL_TEXT | TABLE row=5 col=1]
⬜ Not Run

[P00313 | 12564:12606 | NORMAL_TEXT | TABLE row=6 col=0]
Privacy, Cookie & Third-Party Link Review

[P00314 | 12607:12617 | NORMAL_TEXT | TABLE row=6 col=1]
⬜ Not Run

[P00315 | 12618:12619 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00316 | 12619:12620 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00317 | 12620:12621 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00318 | 12621:12622 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00319 | 12622:12623 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00320 | 12623:12624 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00321 | 12624:12625 | HEADING_1]
⟦EMPTY PARAGRAPH⟧

