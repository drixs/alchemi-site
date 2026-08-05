# Alchemi Site Refresh 2026 - QA Testing

- Document ID: 13ECjHzpC1friuyGf6lMIyZkRKYuKL6TTCKl-G2tbzIY
- Revision ID: AIroW36ZkI8ihPJ7zwnMHh2JajenLnzcBVrZiOAk9iq7JSvY3st4f-yWh-RjSyw-rnBJLlbFlAXPJk5y6w4eUU9K10mrMXddqoUH8NEooD4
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

[P00003 | 3:4 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00004 | 4:5 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00005 | 5:31 | NORMAL_TEXT]
Alchemi Site Refresh 2026

[P00006 | 31:51 | NORMAL_TEXT]
QA Testing Document

[P00007 | 51:53 | NORMAL_TEXT]
[HORIZONTAL_RULE]

[P00008 | 53:75 | NORMAL_TEXT]
Frontend QA Checklist

[P00009 | 75:76 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00010 | 76:77 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00011 | 77:78 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00012 | 78:79 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00013 | 79:80 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00014 | 80:81 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00015 | 81:82 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00016 | 82:83 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00017 | 83:84 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00018 | 84:85 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00019 | 85:86 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00020 | 86:87 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00021 | 87:88 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00022 | 88:89 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00023 | 89:90 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00024 | 93:109 | NORMAL_TEXT | TABLE row=0 col=0]
Date of Testing

[P00025 | 110:112 | NORMAL_TEXT | TABLE row=0 col=1]
Jul 28, 2026

[P00026 | 114:153 | NORMAL_TEXT | TABLE row=1 col=0]
Designer, Webflow Developer, QA Tester

[P00027 | 154:156 | NORMAL_TEXT | TABLE row=1 col=1]
@Drix Ponteres <dponteres@nmblr.ai>

[P00028 | 157:188 | HEADING_2]
Overview of Website QA Testing

[P00029 | 188:556 | NORMAL_TEXT]
This document is the reusable Quality Assurance (QA) checklist for the Alchemi Site Refresh 2026. It covers the refreshed pages, shared navigation and footer behavior, responsive design, content, interactions, assets, accessibility, and performance before release. Record each result as Not Run, Pass, Fail, Blocked, or N/A, and add issue links or notes where needed.

[P00030 | 556:557 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00031 | 557:571 | HEADING_2]
Testing Scope

[P00032 | 571:768 | NORMAL_TEXT]
The scope covers the refreshed Home (/), About (/about, and Connect (/connect) pages, their shared components, and every responsive, interactive, content, and motion state included in the release:

[P00033 | 768:851 | NORMAL_TEXT | LIST id=kix.tqegwfjv70ge level=0]
Home, About, and Connect responsive layout, visual fidelity, and content hierarchy

[P00034 | 851:926 | NORMAL_TEXT | LIST id=kix.tqegwfjv70ge level=0]
Navigation, anchors, mobile menus, FAQ accordions, CTAs, and email actions

[P00035 | 926:1001 | NORMAL_TEXT | LIST id=kix.tqegwfjv70ge level=0]
Brand copy, logos, leadership, venture imagery, and globe/world-map assets

[P00036 | 1001:1088 | NORMAL_TEXT | LIST id=kix.tqegwfjv70ge level=0]
Core Web Vitals, responsive performance, interaction latency, and animation smoothness

[P00037 | 1088:1165 | NORMAL_TEXT | LIST id=kix.tqegwfjv70ge level=0]
HTTPS, safe link behavior, privacy destinations, and placeholder-link review

[P00038 | 1165:1257 | NORMAL_TEXT | LIST id=kix.tqegwfjv70ge level=0]
Keyboard, focus, contrast, semantic states, screen-reader, and reduced-motion accessibility

[P00039 | 1257:1258 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00040 | 1258:1276 | HEADING_2]
Key Areas Covered

[P00041 | 1276:1373 | NORMAL_TEXT]
Use the sections below for repeatable pre-release and regression testing of the following areas:

[P00042 | 1373:1463 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Browser Compatibility: Consistent appearance and behavior in Chrome, Safari, and Firefox.

[P00043 | 1463:1557 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Device Testing: Desktop, tablet, and mobile coverage at 320, 375, 768, 1024, and 1440 pixels.

[P00044 | 1557:1659 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Functionality: Home and About navigation, menus, accordions, CTAs, email links, footers, and routing.

[P00045 | 1659:1766 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Content Verification: Brand copy, headings, logos, imagery, contact details, and placeholder-link removal.

[P00046 | 1766:1866 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Performance: Core Web Vitals, page load, interaction latency, scroll, and animation responsiveness.

[P00047 | 1866:1959 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Security: HTTPS, safe external and email destinations, and no exposed sensitive information.

[P00048 | 1959:2060 | NORMAL_TEXT | LIST id=kix.fjf3717ut2h6 level=0]
Accessibility: WCAG AA review, keyboard and screen-reader use, focus visibility, and reduced motion.

[P00049 | 2060:2061 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00050 | 2061:2062 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00051 | 2062:2063 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00052 | 2063:2065 | NORMAL_TEXT]


[P00053 | 2065:2066 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00054 | 2066:2067 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00055 | 2067:2068 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00056 | 2068:2092 | HEADING_2]
Visual & Layout Testing

[P00057 | 2095:2110 | NORMAL_TEXT | TABLE row=0 col=0]
Test Case Name

[P00058 | 2111:2123 | NORMAL_TEXT | TABLE row=0 col=1]
Description

[P00059 | 2124:2139 | NORMAL_TEXT | TABLE row=0 col=2]
Pre-conditions

[P00060 | 2140:2152 | NORMAL_TEXT | TABLE row=0 col=3]
Steps Taken

[P00061 | 2153:2169 | NORMAL_TEXT | TABLE row=0 col=4]
Expected Output

[P00062 | 2170:2177 | NORMAL_TEXT | TABLE row=0 col=5]
Status

[P00063 | 2179:2218 | NORMAL_TEXT | TABLE row=1 col=0]
Responsive Design – Home & About Pages

[P00064 | 2219:2327 | NORMAL_TEXT | TABLE row=1 col=1]
Home and About layouts, imagery, typography, navigation, and CTAs adapt across mobile, tablet, and desktop.

[P00065 | 2328:2385 | NORMAL_TEXT | TABLE row=1 col=2]
Staging build and approved responsive designs available.

[P00066 | 2386:2429 | NORMAL_TEXT | TABLE row=1 col=3]
1. Open Home and About in responsive mode.

[P00067 | 2429:2475 | NORMAL_TEXT | TABLE row=1 col=3]
2. Test 320, 375, 768, 1024, and 1440 widths.

[P00068 | 2475:2516 | NORMAL_TEXT | TABLE row=1 col=3]
3. Inspect every section, menu, and CTA.

[P00069 | 2517:2636 | NORMAL_TEXT | TABLE row=1 col=4]
Both pages reflow without clipping, overlap, horizontal scroll, or hidden controls; navigation and CTAs remain usable.

[P00070 | 2637:2640 | NORMAL_TEXT | TABLE row=1 col=5]
 

[P00071 | 2642:2677 | NORMAL_TEXT | TABLE row=2 col=0]
Responsive Design – Images & Globe

[P00072 | 2678:2782 | NORMAL_TEXT | TABLE row=2 col=1]
Logos, team and venture imagery, maps, and the hero globe retain correct proportions and crop behavior.

[P00073 | 2783:2843 | NORMAL_TEXT | TABLE row=2 col=2]
Staging build available; final Alchemi media assets loaded.

[P00074 | 2844:2897 | NORMAL_TEXT | TABLE row=2 col=3]
1. Inspect logos, people, ventures, maps, and globe.

[P00075 | 2897:2930 | NORMAL_TEXT | TABLE row=2 col=3]
2. Resize and reload both pages.

[P00076 | 2930:2976 | NORMAL_TEXT | TABLE row=2 col=3]
3. Check crops, aspect ratios, and sharpness.

[P00077 | 2977:3099 | NORMAL_TEXT | TABLE row=2 col=4]
Assets remain sharp and correctly cropped; the globe and world-map layers stay positioned with no distortion or overflow.

[P00078 | 3100:3103 | NORMAL_TEXT | TABLE row=2 col=5]
 

[P00079 | 3105:3128 | NORMAL_TEXT | TABLE row=3 col=0]
Typography Consistency

[P00080 | 3129:3214 | NORMAL_TEXT | TABLE row=3 col=1]
Validate that text elements match font families, sizes, and weights per style guide.

[P00081 | 3215:3267 | NORMAL_TEXT | TABLE row=3 col=2]
Approved Figma typography and both pages available.

[P00082 | 3268:3330 | NORMAL_TEXT | TABLE row=3 col=3]
1. Compare headings, labels, body copy, and links with Figma.

[P00083 | 3330:3396 | NORMAL_TEXT | TABLE row=3 col=3]
2. Check line height, tracking, wrapping, and responsive scaling.

[P00084 | 3397:3482 | NORMAL_TEXT | TABLE row=3 col=4]
Fonts match design spec; spacing consistent; headings and paragraph hierarchy clear.

[P00085 | 3483:3486 | NORMAL_TEXT | TABLE row=3 col=5]
 

[P00086 | 3488:3514 | NORMAL_TEXT | TABLE row=4 col=0]
Color Accuracy & Branding

[P00087 | 3515:3612 | NORMAL_TEXT | TABLE row=4 col=1]
Verify Alchemi teal, aqua, lime, mist, gray, and gradient treatments across sections and states.

[P00088 | 3613:3667 | NORMAL_TEXT | TABLE row=4 col=2]
Approved Alchemi palette and Figma screens available.

[P00089 | 3668:3722 | NORMAL_TEXT | TABLE row=4 col=3]
1. Compare both pages in Chrome, Safari, and Firefox.

[P00090 | 3722:3753 | NORMAL_TEXT | TABLE row=4 col=3]
2. Check sampled color values.

[P00091 | 3753:3806 | NORMAL_TEXT | TABLE row=4 col=3]
3. Review hover, active, focus, and gradient states.

[P00092 | 3807:3919 | NORMAL_TEXT | TABLE row=4 col=4]
Colors match Figma (no deviation); no color shifts or inconsistencies; hover/active states apply correct tones.

[P00093 | 3920:3923 | NORMAL_TEXT | TABLE row=4 col=5]
 

[P00094 | 3925:3944 | NORMAL_TEXT | TABLE row=5 col=0]
Image Optimization

[P00095 | 3945:4040 | NORMAL_TEXT | TABLE row=5 col=1]
Confirm Next.js-served and static media assets are optimized, cached, and displayed correctly.

[P00096 | 4041:4094 | NORMAL_TEXT | TABLE row=5 col=2]
Production-like build available; Network panel open.

[P00097 | 4095:4151 | NORMAL_TEXT | TABLE row=5 col=3]
1. Inspect image and SVG requests in the Network panel.

[P00098 | 4151:4219 | NORMAL_TEXT | TABLE row=5 col=3]
2. Verify dimensions, formats, caching, and lazy/priority behavior.

[P00099 | 4220:4357 | NORMAL_TEXT | TABLE row=5 col=4]
No broken or duplicate asset requests; appropriate formats and responsive dimensions are used; below-the-fold imagery loads efficiently.

[P00100 | 4358:4361 | NORMAL_TEXT | TABLE row=5 col=5]
 

[P00101 | 4363:4385 | NORMAL_TEXT | TABLE row=6 col=0]
Spacing and Alignment

[P00102 | 4386:4489 | NORMAL_TEXT | TABLE row=6 col=1]
Verify section rhythm, grids, card alignment, navigation spacing, and footer layout on Home and About.

[P00103 | 4490:4539 | NORMAL_TEXT | TABLE row=6 col=2]
Approved Home and About Figma layouts available.

[P00104 | 4540:4579 | NORMAL_TEXT | TABLE row=6 col=3]
1. Compare each section against Figma.

[P00105 | 4579:4652 | NORMAL_TEXT | TABLE row=6 col=3]
2. Check container widths, gutters, vertical rhythm, and card alignment.

[P00106 | 4653:4778 | NORMAL_TEXT | TABLE row=6 col=4]
Sections align to the intended grids and containers with consistent spacing and no overlaps, stray gaps, or clipped content.

[P00107 | 4779:4782 | NORMAL_TEXT | TABLE row=6 col=5]
 

[P00108 | 4784:4808 | NORMAL_TEXT | TABLE row=7 col=0]
Cross-Browser Rendering

[P00109 | 4809:4871 | NORMAL_TEXT | TABLE row=7 col=1]
Validate layout and visual consistency across major browsers.

[P00110 | 4872:4919 | NORMAL_TEXT | TABLE row=7 col=2]
Current Chrome, Safari, and Firefox available.

[P00111 | 4920:4960 | NORMAL_TEXT | TABLE row=7 col=3]
1. Load Home and About in each browser.

[P00112 | 4960:5017 | NORMAL_TEXT | TABLE row=7 col=3]
2. Compare layout, menus, accordions, media, and motion.

[P00113 | 5018:5102 | NORMAL_TEXT | TABLE row=7 col=4]
Pages render consistently; no broken layouts or animation glitches across browsers.

[P00114 | 5103:5106 | NORMAL_TEXT | TABLE row=7 col=5]
 

[P00115 | 5108:5140 | NORMAL_TEXT | TABLE row=8 col=0]
Accessibility – Visual Elements

[P00116 | 5141:5241 | NORMAL_TEXT | TABLE row=8 col=1]
Verify contrast, focus visibility, zoom behavior, semantic states, and reduced-motion presentation.

[P00117 | 5242:5323 | NORMAL_TEXT | TABLE row=8 col=2]
Contrast checker, keyboard, screen reader, and reduced-motion setting available.

[P00118 | 5324:5360 | NORMAL_TEXT | TABLE row=8 col=3]
1. Check text and control contrast.

[P00119 | 5360:5405 | NORMAL_TEXT | TABLE row=8 col=3]
2. Tab through both pages and inspect focus.

[P00120 | 5405:5443 | NORMAL_TEXT | TABLE row=8 col=3]
3. Test 200% zoom and reduced motion.

[P00121 | 5444:5570 | NORMAL_TEXT | TABLE row=8 col=4]
Text and controls meet applicable AA contrast; focus remains visible; content is usable at 200% zoom and with reduced motion.

[P00122 | 5571:5574 | NORMAL_TEXT | TABLE row=8 col=5]
 

[P00123 | 5575:5576 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00124 | 5576:5598 | HEADING_2]
Functionality Testing

[P00125 | 5601:5616 | NORMAL_TEXT | TABLE row=0 col=0]
Test Case Name

[P00126 | 5617:5629 | NORMAL_TEXT | TABLE row=0 col=1]
Description

[P00127 | 5630:5645 | NORMAL_TEXT | TABLE row=0 col=2]
Pre-conditions

[P00128 | 5646:5658 | NORMAL_TEXT | TABLE row=0 col=3]
Steps Taken

[P00129 | 5659:5675 | NORMAL_TEXT | TABLE row=0 col=4]
Expected Output

[P00130 | 5676:5683 | NORMAL_TEXT | TABLE row=0 col=5]
Status

[P00131 | 5685:5717 | NORMAL_TEXT | TABLE row=1 col=0]
Navigation Links – Home & About

[P00132 | 5718:5797 | NORMAL_TEXT | TABLE row=1 col=1]
Verify Home anchors, About targets, and hover, focus, and current-page states.

[P00133 | 5798:5858 | NORMAL_TEXT | TABLE row=1 col=2]
Staging build available; Home and About navigation visible.

[P00134 | 5859:5907 | NORMAL_TEXT | TABLE row=1 col=3]
1. Follow every Home and About navigation item.

[P00135 | 5907:5941 | NORMAL_TEXT | TABLE row=1 col=3]
2. Verify path or section target.

[P00136 | 5941:5989 | NORMAL_TEXT | TABLE row=1 col=3]
3. Check hover, focus, and aria-current states.

[P00137 | 5990:6106 | NORMAL_TEXT | TABLE row=1 col=4]
Each implemented item reaches the intended page or section; current-page, hover, and focus states match the design.

[P00138 | 6107:6110 | NORMAL_TEXT | TABLE row=1 col=5]
 

[P00139 | 6112:6136 | NORMAL_TEXT | TABLE row=2 col=0]
Mobile Navigation Menus

[P00140 | 6137:6223 | NORMAL_TEXT | TABLE row=2 col=1]
Verify Home and About mobile menus, link targets, and accessible open/current states.

[P00141 | 6224:6268 | NORMAL_TEXT | TABLE row=2 col=2]
Mobile viewport enabled; both pages loaded.

[P00142 | 6269:6298 | NORMAL_TEXT | TABLE row=2 col=3]
1. Open and close each menu.

[P00143 | 6298:6326 | NORMAL_TEXT | TABLE row=2 col=3]
2. Test touch and keyboard.

[P00144 | 6326:6348 | NORMAL_TEXT | TABLE row=2 col=3]
3. Follow every item.

[P00145 | 6349:6462 | NORMAL_TEXT | TABLE row=2 col=4]
Menus open and close cleanly; every item is reachable; labels, expanded states, and current states are accurate.

[P00146 | 6463:6466 | NORMAL_TEXT | TABLE row=2 col=5]
 

[P00147 | 6468:6481 | NORMAL_TEXT | TABLE row=3 col=0]
Footer Links

[P00148 | 6482:6551 | NORMAL_TEXT | TABLE row=3 col=1]
Verify Home and About footer, contact, legal, and placeholder links.

[P00149 | 6552:6580 | NORMAL_TEXT | TABLE row=3 col=2]
Staging environment loaded.

[P00150 | 6581:6618 | NORMAL_TEXT | TABLE row=3 col=3]
1. Follow every footer/contact link.

[P00151 | 6618:6658 | NORMAL_TEXT | TABLE row=3 col=3]
2. Record destination and tab behavior.

[P00152 | 6658:6688 | NORMAL_TEXT | TABLE row=3 col=3]
3. Flag # or missing targets.

[P00153 | 6689:6791 | NORMAL_TEXT | TABLE row=3 col=4]
Valid links reach intended destinations; contact actions work; placeholders are logged before launch.

[P00154 | 6792:6795 | NORMAL_TEXT | TABLE row=3 col=5]
 

[P00155 | 6797:6824 | NORMAL_TEXT | TABLE row=4 col=0]
FAQ Accordion – About Page

[P00156 | 6825:6915 | NORMAL_TEXT | TABLE row=4 col=1]
Verify the six About FAQ items, single-open behavior, icon state, and keyboard operation.

[P00157 | 6916:6956 | NORMAL_TEXT | TABLE row=4 col=2]
About page loaded; FAQ section visible.

[P00158 | 6957:6987 | NORMAL_TEXT | TABLE row=4 col=3]
1. Open every About FAQ item.

[P00159 | 6987:7016 | NORMAL_TEXT | TABLE row=4 col=3]
2. Collapse the active item.

[P00160 | 7016:7050 | NORMAL_TEXT | TABLE row=4 col=3]
3. Repeat with keyboard controls.

[P00161 | 7051:7167 | NORMAL_TEXT | TABLE row=4 col=4]
Each About FAQ opens one item at a time, supports collapse, updates its plus icon, and remains keyboard accessible.

[P00162 | 7168:7171 | NORMAL_TEXT | TABLE row=4 col=5]
 

[P00163 | 7173:7193 | NORMAL_TEXT | TABLE row=5 col=0]
Interactive Buttons

[P00164 | 7194:7275 | NORMAL_TEXT | TABLE row=5 col=1]
Verify Home and About button, link, hover, active, focus, and disabled behavior.

[P00165 | 7276:7310 | NORMAL_TEXT | TABLE row=5 col=2]
Website loaded with final styles.

[P00166 | 7311:7369 | NORMAL_TEXT | TABLE row=5 col=3]
1. Hover, focus, and activate each button or styled link.

[P00167 | 7369:7418 | NORMAL_TEXT | TABLE row=5 col=3]
2. Confirm visual feedback and resulting action.

[P00168 | 7419:7523 | NORMAL_TEXT | TABLE row=5 col=4]
Controls provide the intended visual states, trigger once, and keep a visible keyboard focus indicator.

[P00169 | 7524:7527 | NORMAL_TEXT | TABLE row=5 col=5]
 

[P00170 | 7529:7556 | NORMAL_TEXT | TABLE row=6 col=0]
Home Anchors & CTA Routing

[P00171 | 7557:7649 | NORMAL_TEXT | TABLE row=6 col=1]
Verify Home section anchors, Partner with Us actions, and internal/external route behavior.

[P00172 | 7650:7709 | NORMAL_TEXT | TABLE row=6 col=2]
Home page loaded; target sections and contact email known.

[P00173 | 7710:7749 | NORMAL_TEXT | TABLE row=6 col=3]
1. Activate every Home anchor and CTA.

[P00174 | 7749:7819 | NORMAL_TEXT | TABLE row=6 col=3]
2. Verify scroll target, URL, email client action, and open behavior.

[P00175 | 7820:7936 | NORMAL_TEXT | TABLE row=6 col=4]
Anchors land correctly; Partner with Us opens mailto:hello@alchemiventures.ai; route and open behavior are correct.

[P00176 | 7937:7940 | NORMAL_TEXT | TABLE row=6 col=5]
 

[P00177 | 7942:7968 | NORMAL_TEXT | TABLE row=7 col=0]
Error Handling – 404 Page

[P00178 | 7969:8030 | NORMAL_TEXT | TABLE row=7 col=1]
Verify 404 page display when navigating to non-existent URL.

[P00179 | 8031:8047 | NORMAL_TEXT | TABLE row=7 col=2]
Website online.

[P00180 | 8048:8077 | NORMAL_TEXT | TABLE row=7 col=3]
1. Enter random invalid URL.

[P00181 | 8077:8098 | NORMAL_TEXT | TABLE row=7 col=3]
2. Observe response.

[P00182 | 8099:8219 | NORMAL_TEXT | TABLE row=7 col=4]
A usable 404 or framework fallback appears without exposing internals, and the user can return to a valid Alchemi page.

[P00183 | 8220:8223 | NORMAL_TEXT | TABLE row=7 col=5]
 

[P00184 | 8224:8226 | HEADING_2]
⟦EMPTY PARAGRAPH⟧

[P00185 | 8226:8246 | HEADING_2]
Performance Testing

[P00186 | 8249:8264 | NORMAL_TEXT | TABLE row=0 col=0]
Test Case Name

[P00187 | 8265:8277 | NORMAL_TEXT | TABLE row=0 col=1]
Description

[P00188 | 8278:8293 | NORMAL_TEXT | TABLE row=0 col=2]
Pre-conditions

[P00189 | 8294:8306 | NORMAL_TEXT | TABLE row=0 col=3]
Steps Taken

[P00190 | 8307:8323 | NORMAL_TEXT | TABLE row=0 col=4]
Expected Output

[P00191 | 8324:8331 | NORMAL_TEXT | TABLE row=0 col=5]
Status

[P00192 | 8333:8363 | NORMAL_TEXT | TABLE row=1 col=0]
Page Load Time – Home & About

[P00193 | 8364:8469 | NORMAL_TEXT | TABLE row=1 col=1]
Measure initial and repeat load performance for the Home and About pages on desktop and mobile profiles.

[P00194 | 8470:8547 | NORMAL_TEXT | TABLE row=1 col=2]
Website deployed to staging/production; Lighthouse or WebPageTest available.

[P00195 | 8548:8601 | NORMAL_TEXT | TABLE row=1 col=3]
1. Audit Home and About with Lighthouse/Performance.

[P00196 | 8601:8640 | NORMAL_TEXT | TABLE row=1 col=3]
2. Test desktop and mobile throttling.

[P00197 | 8640:8679 | NORMAL_TEXT | TABLE row=1 col=3]
3. Record LCP, INP, CLS, and failures.

[P00198 | 8680:8801 | NORMAL_TEXT | TABLE row=1 col=4]
Both pages target LCP ≤2.5s, INP ≤200ms, and CLS ≤0.1, with no critical errors or avoidable render-blocking regressions.

[P00199 | 8802:8805 | NORMAL_TEXT | TABLE row=1 col=5]
 

[P00200 | 8807:8836 | NORMAL_TEXT | TABLE row=2 col=0]
Mobile Performance – General

[P00201 | 8837:8942 | NORMAL_TEXT | TABLE row=2 col=1]
Validate mobile load, scrolling, navigation, accordion, and image behavior under a throttled connection.

[P00202 | 8943:9001 | NORMAL_TEXT | TABLE row=2 col=2]
Real mobile device or representative emulation available.

[P00203 | 9002:9049 | NORMAL_TEXT | TABLE row=2 col=3]
1. Use Chrome DevTools “Throttling” → Fast 3G.

[P00204 | 9049:9099 | NORMAL_TEXT | TABLE row=2 col=3]
2. Observe scroll, tap, animation responsiveness.

[P00205 | 9100:9221 | NORMAL_TEXT | TABLE row=2 col=4]
Both pages remain responsive, readable, and stable; key content appears promptly; navigation and accordions stay usable.

[P00206 | 9222:9225 | NORMAL_TEXT | TABLE row=2 col=5]
 

[P00207 | 9227:9254 | NORMAL_TEXT | TABLE row=3 col=0]
Mobile Interaction Latency

[P00208 | 9255:9354 | NORMAL_TEXT | TABLE row=3 col=1]
Evaluate input responsiveness for menus, accordions, anchors, CTA links, hover states, and scroll.

[P00209 | 9355:9389 | NORMAL_TEXT | TABLE row=3 col=2]
Staging site accessible on mobile

[P00210 | 9390:9457 | NORMAL_TEXT | TABLE row=3 col=3]
1. Activate menus, accordions, links, and CTA controls repeatedly.

[P00211 | 9457:9519 | NORMAL_TEXT | TABLE row=3 col=3]
2. Observe response, duplicate triggers, and visual feedback.

[P00212 | 9520:9629 | NORMAL_TEXT | TABLE row=3 col=4]
Controls respond promptly with no lag, duplicate activation, stuck state, or delayed focus/expanded updates.

[P00213 | 9630:9633 | NORMAL_TEXT | TABLE row=3 col=5]
 

[P00214 | 9635:9666 | NORMAL_TEXT | TABLE row=4 col=0]
Animation & Scroll Performance

[P00215 | 9667:9736 | NORMAL_TEXT | TABLE row=4 col=1]
Evaluate scroll, reveal, accordion, and hover animation performance.

[P00216 | 9737:9793 | NORMAL_TEXT | TABLE row=4 col=2]
Performance panel and reduced-motion setting available.

[P00217 | 9794:9824 | NORMAL_TEXT | TABLE row=4 col=3]
1. Scroll through both pages.

[P00218 | 9824:9868 | NORMAL_TEXT | TABLE row=4 col=3]
2. Open accordions and hover cards/buttons.

[P00219 | 9868:9907 | NORMAL_TEXT | TABLE row=4 col=3]
3. Repeat with reduced motion enabled.

[P00220 | 9908:10043 | NORMAL_TEXT | TABLE row=4 col=4]
Scroll, reveal, accordion, and hover motion stays smooth with no dropped frames or layout shifts; reduced-motion content stays stable.

[P00221 | 10044:10047 | NORMAL_TEXT | TABLE row=4 col=5]
 

[P00222 | 10049:10084 | NORMAL_TEXT | TABLE row=5 col=0]
Image, Logo & Globe Asset Delivery

[P00223 | 10085:10140 | NORMAL_TEXT | TABLE row=5 col=1]
Verify Alchemi logos, imagery, maps, and globe assets.

[P00224 | 10141:10184 | NORMAL_TEXT | TABLE row=5 col=2]
Staging build and Network panel available.

[P00225 | 10185:10212 | NORMAL_TEXT | TABLE row=5 col=3]
1. Inspect asset requests.

[P00226 | 10212:10243 | NORMAL_TEXT | TABLE row=5 col=3]
2. Reload with cache disabled.

[P00227 | 10243:10272 | NORMAL_TEXT | TABLE row=5 col=3]
3. Check desktop and mobile.

[P00228 | 10273:10368 | NORMAL_TEXT | TABLE row=5 col=4]
All logos, images, maps, and globe assets load without broken requests or visible degradation.

[P00229 | 10369:10372 | NORMAL_TEXT | TABLE row=5 col=5]
 

[P00230 | 10373:10375 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00231 | 10375:10406 | HEADING_2]
Browser & Device Compatibility

[P00232 | 10409:10410 | NORMAL_TEXT | TABLE row=0 col=0]
⟦EMPTY PARAGRAPH⟧

[P00233 | 10411:10418 | NORMAL_TEXT | TABLE row=0 col=1]
Chrome

[P00234 | 10419:10426 | NORMAL_TEXT | TABLE row=0 col=2]
Safari

[P00235 | 10427:10435 | NORMAL_TEXT | TABLE row=0 col=3]
Firefox

[P00236 | 10437:10445 | NORMAL_TEXT | TABLE row=1 col=0]
Desktop

[P00237 | 10446:10448 | NORMAL_TEXT | TABLE row=1 col=1]
⟦EMPTY PARAGRAPH⟧

[P00238 | 10449:10451 | NORMAL_TEXT | TABLE row=1 col=2]
⟦EMPTY PARAGRAPH⟧

[P00239 | 10452:10454 | NORMAL_TEXT | TABLE row=1 col=3]
⟦EMPTY PARAGRAPH⟧

[P00240 | 10456:10463 | NORMAL_TEXT | TABLE row=2 col=0]
Tablet

[P00241 | 10464:10466 | NORMAL_TEXT | TABLE row=2 col=1]
⟦EMPTY PARAGRAPH⟧

[P00242 | 10467:10469 | NORMAL_TEXT | TABLE row=2 col=2]
⟦EMPTY PARAGRAPH⟧

[P00243 | 10470:10472 | NORMAL_TEXT | TABLE row=2 col=3]
⟦EMPTY PARAGRAPH⟧

[P00244 | 10474:10481 | NORMAL_TEXT | TABLE row=3 col=0]
Mobile

[P00245 | 10482:10484 | NORMAL_TEXT | TABLE row=3 col=1]
⟦EMPTY PARAGRAPH⟧

[P00246 | 10485:10487 | NORMAL_TEXT | TABLE row=3 col=2]
⟦EMPTY PARAGRAPH⟧

[P00247 | 10488:10490 | NORMAL_TEXT | TABLE row=3 col=3]
⟦EMPTY PARAGRAPH⟧

[P00248 | 10491:10492 | NORMAL_TEXT]
⟦EMPTY PARAGRAPH⟧

[P00249 | 10492:10525 | HEADING_2]
Security & Accessibility Testing

[P00250 | 10528:10541 | NORMAL_TEXT | TABLE row=0 col=0]
Testing Area

[P00251 | 10542:10549 | NORMAL_TEXT | TABLE row=0 col=1]
Status

[P00252 | 10551:10572 | NORMAL_TEXT | TABLE row=1 col=0]
HTTPS Implementation

[P00253 | 10573:10575 | NORMAL_TEXT | TABLE row=1 col=1]
⟦EMPTY PARAGRAPH⟧

[P00254 | 10577:10619 | NORMAL_TEXT | TABLE row=2 col=0]
External, Email & Placeholder Link Safety

[P00255 | 10620:10622 | NORMAL_TEXT | TABLE row=2 col=1]
⟦EMPTY PARAGRAPH⟧

[P00256 | 10624:10665 | NORMAL_TEXT | TABLE row=3 col=0]
Accessibility Standards (WCAG AA review)

[P00257 | 10666:10668 | NORMAL_TEXT | TABLE row=3 col=1]
⟦EMPTY PARAGRAPH⟧

[P00258 | 10670:10728 | NORMAL_TEXT | TABLE row=4 col=0]
Keyboard Navigation (all interactive elements accessible)

[P00259 | 10729:10731 | NORMAL_TEXT | TABLE row=4 col=1]
⟦EMPTY PARAGRAPH⟧

[P00260 | 10733:10761 | NORMAL_TEXT | TABLE row=5 col=0]
Screen Reader Compatibility

[P00261 | 10762:10764 | NORMAL_TEXT | TABLE row=5 col=1]
⟦EMPTY PARAGRAPH⟧

[P00262 | 10766:10793 | NORMAL_TEXT | TABLE row=6 col=0]
Data Protection Compliance

[P00263 | 10794:10796 | NORMAL_TEXT | TABLE row=6 col=1]
⟦EMPTY PARAGRAPH⟧

[P00264 | 10797:10798 | HEADING_1]
⟦EMPTY PARAGRAPH⟧

