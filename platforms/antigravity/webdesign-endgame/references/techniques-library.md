# Master Library of Web Design, Motion & Interaction Techniques (300 Techniques)

Use this library alongside the **Visual Budget Rule** in `SKILL.md` (5–8 techniques for a 1–2 screen showcase, or 10–18 cohesive techniques across a full multi-section site — always keeping at most 1 focal technique + 1–2 supporting details active inside any single viewport).

## Quick Line Index (Lazy-Read Map)

Read lines `1–25` first, then load **only** the `Lines` range for the 3–5 categories relevant to the project (saves ~75–80% tokens vs. reading the full file).

| Cat | Category | Techniques | Lines |
|---|---|---|---|
| 1 | Scroll Animations & Scroll Interactions | #1–#26 | 26–54 |
| 2 | Page Transitions & Visual Transitions | #27–#50 | 55–81 |
| 3 | Cursor & Mouse Interactions | #51–#75 | 82–109 |
| 4 | 3D & Spatial Interactions | #76–#99 | 110–136 |
| 5 | Shaders, Lighting & Visual Effects | #100–#131 | 137–171 |
| 6 | Typography & Text Animations | #132–#155 | 172–198 |
| 7 | Micro Interactions & Component Animations | #156–#191 | 199–237 |
| 8 | Particles, Backgrounds & Ambient Motion | #192–#213 | 238–262 |
| 9 | Live Data, Dynamic UI & Product Experiences | #214–#236 | 263–288 |
| 10 | Sound, Immersion & Accessibility | #237–#254 | 289–309 |
| 11 | Layout, Composition & Visual Design Systems | #255–#272 | 310–330 |
| 12 | Color, Texture & Surface Design | #273–#300 | 331–360 |

---

## CATEGORY 1 — SCROLL ANIMATIONS & SCROLL INTERACTIONS

1. **Scroll-Triggered Animation** — آغاز انیمیشن هنگام رسیدن عنصر به محدوده مشخصی از صفحه.
2. **Scroll-Scrub Animation** — هماهنگ شدن پیشرفت انیمیشن با میزان اسکرول.
3. **Scroll-Driven Parallax** — حرکت لایه‌ها با سرعت‌های متفاوت برای ایجاد عمق.
4. **Pinned Sections** — ثابت ماندن یک بخش هنگام حرکت سایر محتواها.
5. **Horizontal Scroll Storytelling** — تبدیل اسکرول عمودی به حرکت افقی محتوا.
6. **Scroll-Driven Camera Movement** — حرکت دوربین سه‌بعدی براساس اسکرول.
7. **Scroll Zoom Transition** — زوم شدن تصاویر یا صحنه‌ها با اسکرول.
8. **Scroll Reveal** — آشکار شدن تدریجی عناصر هنگام اسکرول.
9. **Scroll Text Highlighting** — برجسته شدن تدریجی کلمات متن.
10. **Scroll Color Transition** — تغییر رنگ پس‌زمینه یا پالت رنگ صفحه.
11. **Scroll Image Mask Reveal** — آشکار شدن تصویر از طریق ماسک متحرک.
12. **Scroll Velocity Animation** — تغییر رفتار انیمیشن براساس سرعت اسکرول.
13. **Scroll-Driven Scene Transition** — تبدیل یک صحنه کامل به صحنه دیگر.
14. **Scroll Timeline Animation** — اجرای چند انیمیشن هماهنگ با موقعیت اسکرول.
15. **Scroll Progress Indicator** — نمایش میزان پیشرفت کاربر در صفحه.
16. **Scroll-Based 3D Object Rotation** — چرخش مدل سه‌بعدی با اسکرول.
17. **Scroll-Driven Image Sequence** — پخش فریم‌های متوالی تصاویر با اسکرول.
18. **Scroll-Synced Video** — کنترل ویدئو با موقعیت اسکرول.
19. **Scroll-Driven Text Transformation** — تغییر شکل، اندازه و موقعیت نوشته با اسکرول.
20. **Infinite Scroll Scene Loop** — ادامه پیوسته حرکت میان صحنه‌ها.
21. **4K Canvas Crop-Zoom on Scroll** — زوم عمیق روی تصویر 4K با بازترسیم فریم‌به‌فریم بخش قابل‌مشاهده روی Canvas (با مقیاس نمایی) برای وضوح کامل بدون فایل ویدئویی.
22. **Scroll-Coupled Interactive Wheel / Arc** — چرخ یا قوس تعاملی کارت‌ها که Drag افقی و کلیدهای جهت‌نما در آن، اسکرول صفحه را در پس‌زمینه هدایت می‌کنند تا اسکرول‌بار، چرخ و متن همیشه همگام بمانند.
23. **Scroll-Drawn Dynamic SVG Route with Tangent-Following Sprite** — مسیر SVG ساخته‌شده از مختصات واقعی المان‌های صفحه که با اسکرول رسم می‌شود و یک کاراکتر هم‌جهت با زاویه مماس مسیر روی نوک آن حرکت می‌کند.
24. **Seamless Circular Scroll Loop** — هم‌شکل‌سازی کامل پایان تایم‌لاین با فریم ابتدایی (`t = 0`) و بازگشت نامحسوس به ابتدای صفحه برای خلق حلقه بی‌پایان.
25. **Packed Binary Frame-Sequence Scrubbing** — بسته‌بندی فریم‌های 24fps WebP در فایل‌های باینری با Decode آنی (`createImageBitmap`)، پیش‌بارگذاری جهت‌دار و سقف حافظه GPU (LRU).
26. **Scroll-Inked Letter-by-Letter Trail** — رنگ‌آمیزی تدریجی متن با یک جبهه رنگی شاخص و دنباله‌ای چندکاراکتری (`color-mix()`) که پشت سر آن به رنگ اصلی متن می‌نشیند. *(در فارسی: کلمه‌به‌کلمه اجرا شود تا حروف جدا نشوند.)*

## CATEGORY 2 — PAGE TRANSITIONS & VISUAL TRANSITIONS

27. **Fade Transition** — محو شدن محتوای قبلی و ظاهر شدن محتوای جدید.
28. **Slide Transition** — جابه‌جایی محتوا با حرکت افقی یا عمودی.
29. **Morph Transition** — تبدیل تدریجی شکل یک عنصر به عنصر دیگر.
30. **Pixel Dissolve** — تجزیه تصویر به پیکسل‌ها و ناپدید شدن.
31. **Liquid Transition** — تبدیل بخش‌ها با حالت سیال و مایع.
32. **Mask Reveal Transition** — آشکار شدن صفحه از طریق ماسک متحرک.
33. **Circular Wipe** — باز شدن صفحه جدید به شکل دایره‌ای.
34. **Stripe Transition** — انتقال صفحه با نوارهای رنگی متحرک.
35. **Brush Stroke Transition** — جابه‌جایی محتوا با افکت قلم‌مو.
36. **Tile Flip Transition** — چرخش کاشی‌های مربعی برای انتقال بین صفحات.
37. **Zip Transition** — باز و بسته شدن صفحه با حرکت شبیه زیپ.
38. **Glitch Transition** — انتقال با اعوجاج دیجیتال.
39. **Chromatic Aberration Transition** — جداسازی کانال‌های رنگی هنگام انتقال.
40. **Zoom Through Transition** — زوم دوربین به داخل تصویر و ورود به صفحه دیگر.
41. **Page Colour Flood** — گسترش یک رنگ از نقطه‌ای مشخص تا پوشاندن صفحه.
42. **Frame Sequence Transition** — انتقال با نمایش فریم‌های متوالی.
43. **Circular Mask Expansion** — گسترش ماسک دایره‌ای و آشکارسازی محتوا.
44. **Split Screen Transition** — تقسیم صفحه به چند قسمت و حرکت مستقل آن‌ها.
45. **Perspective Flip Transition** — چرخش سه‌بعدی صفحه.
46. **Staggered Element Transition** — جابه‌جایی عناصر با تأخیرهای زمانی کوتاه.
47. **Organic FBM Noise Burn / Melt Reveal** — ذوب شدن یا باز شدن صفحه از مرکز به بیرون با نویز FBM همراه با حاشیه نورانی گرم یا سفید در لبه انتقال.
48. **Anchor-Originated Radial Clip-Path Flood** — گسترش `clip-path: circle()` دقیقاً از مختصات مرکز قاب تصویری بخش قبلی برای انتقال بی‌درز به بخش بعدی.
49. **Pixelation-to-Sharpness Logarithmic Unblur** — کاهش لگاریتمی ابعاد بلوک‌های پیکسلی (`log2` از 64px به 1px با `imageSmoothingEnabled = false`) هم‌زمان با زوم معکوس.
50. **Outward Edge-Folded Film Spill** — سرریز شدن فریم متحرک از داخل قاب به روی محیط اطراف با بازتاب نرم و محوشونده در لبه‌ها برای حذف کامل مرز مستطیلی.

## CATEGORY 3 — CURSOR & MOUSE INTERACTIONS

51. **Custom Cursor** — جایگزینی نشانگر پیش‌فرض با نشانگر اختصاصی (صرفاً در `pointer: fine`).
52. **Magnetic Cursor** — جذب نشانگر یا المان هدف به سمت یکدیگر.
53. **Magnetic Buttons** — حرکت ظریف دکمه به سمت موس با بازگشت فنری.
54. **Cursor Trail** — ایجاد رد حرکتی با نقاط و خطوط.
55. **Cursor Proximity Glow** — نورانی شدن حاشیه با نزدیک شدن موس.
56. **Cursor Spotlight** — ایجاد محدوده نوری متحرک اطراف نشانگر.
57. **Cursor-Follow Image Preview** — حرکت تصویر پیش‌نمایش همراه موس (با تأخیر نرم و کج‌شدگی متناسب با سرعت افقی).
58. **Cursor-Based 3D Tilt** — چرخش کارت در فضای سه‌بعدی براساس موقعیت موس.
59. **Cursor-Responsive Parallax** — جابه‌جایی لایه‌ها براساس حرکت نشانگر.
60. **Cursor Lens Distortion** — تغییر شکل تصویر اطراف موس.
61. **Hover Spotlight** — روشن‌تر شدن محدوده زیر نشانگر.
62. **Hover Image Reveal** — نمایان شدن تصویر هنگام Hover.
63. **Hover Text Replacement** — جایگزینی متن هنگام Hover.
64. **Two-Way Hover Interaction** — واکنش متقابل دو عنصر به Hover یکدیگر (مثلاً روشن شدن نقطه نورانی روی لایه محصول هم‌زمان با فعال شدن کارت ویژگی).
65. **Hover-to-Attract Physics** — جذب اشیا به سمت موس.
66. **Hover Magnetic Grid** — جابه‌جایی عناصر Grid هنگام نزدیک شدن موس.
67. **Cursor-Driven Shader** — تغییر Shader براساس موقعیت موس (مانند گرم کردن گاز یا انحراف لنز).
68. **Cursor-Tracked 3D Object** — دنبال کردن موس توسط مدل سه‌بعدی با فنر زیرمیرا.
69. **Cursor-Activated Particle Field** — واکنش ذرات به حرکت موس.
70. **Cursor-Responsive Typography** — تغییر شکل یا موقعیت نوشته با حرکت موس.
71. **Cursor-Painted Time-Decaying Dual-Layer Mask** — آشکارسازی لایه دوم (خزه، یخ، رنگ) روی لایه پایه با مهرهای زمان‌دار و محوشوندگی نمایی (`exp(-age/τ)`) به‌جای `destination-out` برای حذف کامل رد شبح.
72. **Depth-Map 2.5D Cursor Parallax** — جابه‌جایی عمقی پیکسل‌های تصویر یا سکانس فریم‌ها در WebGL با نقشه عمق (Depth Map) هم‌راستا با حرکت نشانگر.
73. **Split-Zone Directional Cursor** — تبدیل نشانگر به فلش جهت‌دار متناسب با قرارگیری موس در نیمه بالایی/پایینی یا چپ/راست یک پنل تعاملی.
74. **Contextual Notice / Label Cursor** — تبدیل خودکار نشانگر به برچسب متنی یا پیام محیطی هنگام عبور از روی نقاط خاص (مانند «Enter» روی دکمه یا «Please do not touch!» روی اثر هنری).
75. **Analytic Ray-Plane 3D Spring Hover** — برخورد تحلیلی پرتوی موس با صفحه اشیای سه‌بعدی (بدون Raycast سنگین مش‌ها) برای بالا آمدن فنری المان زیر موس و همسایگان آن.

## CATEGORY 4 — 3D & SPATIAL INTERACTIONS

76. **Interactive 3D Product Model** — نمایش محصول سه‌بعدی قابل تعامل.
77. **3D Exploded View** — جداسازی قطعات محصول برای نمایش ساختار داخلی.
78. **3D Camera Dolly** — حرکت دوربین به سمت جلو یا عقب.
79. **3D Camera Orbit** — چرخش دوربین اطراف یک شیء.
80. **3D Scene Fly-Through** — عبور دوربین از محیط سه‌بعدی.
81. **3D Object Morphing** — تبدیل یک مدل سه‌بعدی به مدل دیگر.
82. **3D Particle Morphing** — تبدیل ذرات به شکل‌ها و نوشته‌های مختلف.
83. **Physics-Based Object Interaction** — حرکت اشیا براساس قوانین فیزیک.
84. **Cloth Simulation** — شبیه‌سازی حرکت و کشش پارچه.
85. **Soft Body Simulation** — تغییر شکل اجسام نرم هنگام فشار و برخورد.
86. **Liquid Physics Simulation** — شبیه‌سازی رفتار مایعات.
87. **3D Product Configurator** — امکان تغییر ویژگی‌های محصول در محیط سه‌بعدی.
88. **Interactive 3D Environment** — محیط سه‌بعدی قابل کاوش.
89. **Depth-Based Layering** — استفاده از عمق برای جداسازی لایه‌ها.
90. **3D Perspective Cards** — نمایش کارت‌ها با پرسپکتیو سه‌بعدی.
91. **3D Infinite Gallery** — گالری سه‌بعدی با حرکت پیوسته.
92. **3D Object Disassembly** — جدا شدن قطعات یک مدل.
93. **3D Object Assembly** — مونتاژ متحرک قطعات (مانند بارش کلیدها با Bounce و فلش نور هنگام نشستن).
94. **3D Scroll Camera Dive** — ورود دوربین به فضای داخلی یک شیء یا صحنه با اسکرول.
95. **Procedural 3D Modeling** — تولید مدل سه‌بعدی دقیق با الگوریتم و کد (بدون وابستگی به فایل‌های حجیم GLB).
96. **3D-Projected Auto-Aligned Leader-Line Callouts** — نگاشت مختصات گوشه‌های هر لایه سه‌بعدی به صفحه، تراز کردن همه برچسب‌ها در یک ستون تمیز و تنظیم پویا طول خط راهنما (`--lead`).
97. **Felt-Speed Spline Camera Flight** — حرکت دوربین روی اسپلاین مکعبی یکنواخت (Fritsch–Carlson، بدون Overshoot) با زمان‌بندی مبتنی بر سرعت ادراکی نسبت به فاصله تا نزدیک‌ترین جسم (`∫ ds / clearance`).
98. **Off-Axis / Shift-Lens Camera Composition** — استفاده از Shift-Lens (`setViewOffset` یا Frustum نامتقارن) برای جابه‌جایی دقیق سوژه سه‌بعدی در قاب و جلوگیری از تداخل با تیترها بدون کج شدن پرسپکتیو.
99. **CSS 3D Architectural Prop Reveal** — ترکیب دکمه‌ها و فرم‌ها با چرخش سه‌بعدی اشیای محیطی (مانند باز شدن در روی `rotateY` هنگام Hover/Focus روی دکمه سفارش با قابلیت پین کردن با کلیک).

## CATEGORY 5 — SHADERS, LIGHTING & VISUAL EFFECTS

100. **WebGL Shader Effects** — جلوه‌های گرافیکی پردازش‌شده توسط GPU.
101. **GLSL Custom Shaders** — ساخت Shaderهای گرافیکی اختصاصی.
102. **Liquid Glass Effect** — شبیه‌سازی شیشه سیال و شکست نور.
103. **Glass Refraction** — انکسار تصویر پشت سطوح شیشه‌ای.
104. **Ray Marching** — تولید تصاویر سه‌بعدی با پیمایش پرتو.
105. **Gravitational Lensing** — خم شدن بصری تصویر مانند اثر گرانش.
106. **Bloom Effect** — درخشش اطراف بخش‌های روشن تصویر (Mipmap Bloom).
107. **Volumetric Lighting** — نمایش نور به‌صورت حجمی.
108. **God Rays** — پرتوهای نوری عبوری از محیط.
109. **Ambient Occlusion** — ایجاد سایه در محل تماس یا نزدیکی اجسام (مانند N8AO نیمه‌رزولوشن).
110. **Film Grain Overlay** — افزودن بافت دانه‌دار سینمایی.
111. **CRT Scanlines** — خطوط افقی شبیه نمایشگرهای قدیمی.
112. **Chromatic Aberration** — جداسازی کانال‌های رنگی (به‌ویژه در لبه‌های حرکت سریع).
113. **Vignette Effect** — تیره شدن تدریجی گوشه‌های تصویر.
114. **Lens Distortion** — خمیدگی تصویر شبیه لنز.
115. **Pixel Sorting** — جابه‌جایی پیکسل‌ها برای ایجاد جلوه دیجیتال.
116. **Displacement Mapping** — تغییر شکل تصویر براساس نقشه جابه‌جایی.
117. **Caustics Lighting** — ایجاد الگوهای نورانی شبیه انعکاس نور در آب.
118. **Dynamic Reflections** — انعکاس متغیر محیط.
119. **Environment Mapping** — استفاده از نقشه محیط برای بازتاب و نورپردازی.
120. **Procedural Texture Generation** — ساخت بافت با الگوریتم.
121. **Pixelation Effect** — تبدیل تصویر به شبکه پیکسلی.
122. **Digital Glitch Effect** — ایجاد اختلال بصری دیجیتال.
123. **Light Sweep** — حرکت نور روی سطح یک عنصر.
124. **Animated Gradient Mesh** — تغییر پویا و سیال رنگ‌ها در Gradient.
125. **Canvas-Sampled Real Frosted Glass** — نمونه‌برداری مستقیم و Blur کردن بخش زیرین از Canvas اصلی داخل Canvas محلی کارت‌ها/منوها؛ جایگزین دقیق `backdrop-filter` در لایه‌های متحرک یا نیمه‌شفاف.
126. **Top-Down Baked Emissive Light Spill** — رندر نمای بالا از منابع نور در یک RenderTarget دارای Mipmap و تزریق آن به سطوح مجاور با `onBeforeCompile` برای بازتاب نور محیطی نرم.
127. **Planar Floor Reflection with Grazing Fresnel** — رندر معکوس صحنه از زیر سطح کف و اعمال آن با منحنی Fresnel و تاری عمودی برای انعکاس واقعی پارکت یا سنگ صیقلی.
128. **Camera Reprojection Motion Blur** — تارشدگی حرکتی دوربین با بازنگاشت عمق فریم فعلی به ماتریس دوربین فریم قبلی (شاتر ۱۸۰ درجه، خاموشی خودکار هنگام توقف یا جهش).
129. **Auto-Exposure & Atmospheric Glare Shader** — شبیه‌سازی نوردهی خودکار دوربین و تابش‌های نجومی/اتمسفریک (مانند کسوف، Baily's Beads، Diamond Ring و Corona).
130. **SVG Organic Filter Roughening** — استفاده از `feTurbulence` و `feDisplacementMap` روی مسیرهای SVG برای خلق لبه‌های ارگانیک و حس چاپی/دستی.
131. **Adaptive Radial Contrast Scrim** — لایه سایه شعاعی نرم و پویا پشت متن‌ها روی تصاویر یا فریم‌های روشن (`isolation: isolate` + `--scrim`) برای تضمین کنتراست خوانا (حداقل 4.5:1).

## CATEGORY 6 — TYPOGRAPHY & TEXT ANIMATIONS

132. **Kinetic Typography** — تبدیل نوشته به عنصر متحرک اصلی طراحی.
133. **Split Text Animation** — تقسیم متن به حروف، کلمات یا خطوط برای انیمیشن. *(در فارسی: فقط کلمه یا خط)*
134. **Character-by-Character Reveal** — نمایش حرف‌به‌حرف (ویژه زبان‌های غیرمتصل مانند لاتین).
135. **Word-by-Word Reveal** — نمایش کلمه‌به‌کلمه (ایده‌آل برای هم لاتین و هم فارسی).
136. **Text Scramble** — تغییر تصادفی حروف تا رسیدن به نوشته اصلی.
137. **Text Blur Reveal** — واضح شدن تدریجی متن از حالت Blur (با پاک‌سازی نهایی `filter`).
138. **Letter Rise Animation** — بالا آمدن حروف/کلمات از پایین یا عمق.
139. **Text Mask Reveal** — نمایش متن از پشت ماسک (`overflow: hidden` + `translateY`).
140. **Variable Font Animation** — تغییر محورهای فونت به‌صورت پویا.
141. **Text Gradient Animation** — حرکت Gradient روی نوشته.
142. **Text Distortion** — تغییر شکل و اعوجاج متن.
143. **Animated Wordmark** — ساخت متحرک لوگوتایپ.
144. **Giant Typography** — استفاده از نوشته‌های بسیار بزرگ (یا بافت Ghost در پس‌زمینه).
145. **Text Rotation Transition** — چرخش و جایگزینی عبارت‌ها.
146. **Text Fill Animation** — پر شدن تدریجی حروف با تصویر یا رنگ.
147. **Outline-to-Fill Animation** — تبدیل حروف Outline به حالت توپر.
148. **Text Tracking Animation** — تغییر فاصله حروف (ویژه لاتین؛ در فارسی ممنوع).
149. **Text Wave Animation** — حرکت موجی نوشته.
150. **Circular Typography** — حرکت متن روی مسیر دایره‌ای (`<textPath>`).
151. **Scroll-Linked Typography** — اتصال تغییرات نوشته به اسکرول.
152. **Optical Metric Text Trimming (`text-box: trim-both`)** — برش فضای خالی بالا و پایین کادر خط تا Cap Height و Baseline (با Fallback مارجین منفی در `@supports not`) برای تراز هندسی دقیق تیترها.
153. **Curved SVG `<textPath>` Velocity Ribbon** — حرکت پیوسته شعارها روی یک نوار منحنی SVG که سرعت آن با سرعت اسکرول شتاب می‌گیرد.
154. **Scroll-Velocity Elastic Wordmark Stretch** — کشیدگی عمودی لوگوتایپ تمام‌عرض متناسب با پیشرفت و سرعت اسکرول، و نشستن آن با فنر `elastic.out`.
155. **Variable Width-Axis Optical Calibration** — کالیبره کردن دقیق محور عرض فونت‌های متغیر (`font-stretch` مثلاً 75%، 91% یا 125%) برای کنترل ریتم شکست خطوط و شخصیت بصری.

## CATEGORY 7 — MICRO INTERACTIONS & COMPONENT ANIMATIONS

156. **Press Ripple** — انتشار موج از نقطه کلیک.
157. **3D Press Tilt** — خم شدن سه‌بعدی المان هنگام کلیک.
158. **Proximity Border Glow** — نورانی شدن حاشیه کامپوننت با نزدیک شدن موس.
159. **Button Magnetic Pull** — حرکت مغناطیسی دکمه (با بازگشت فنری `elastic.out`).
160. **Button Compression** — فشرده شدن دکمه هنگام کلیک (`scale(0.97)`).
161. **Gooey Navigation** — اتصال عناصر منو با حالت مایع.
162. **Dock Bounce** — حرکت جهشی آیکون‌های Dock.
163. **Dock Magnification** — بزرگ شدن آیکون‌های نزدیک موس.
164. **Animated Tab Indicator** — حرکت نشانگر بین تب‌ها.
165. **Tab Content Morph** — تبدیل انیمیشنی محتوای تب‌ها.
166. **Accordion Height Animation** — باز و بسته شدن نرم آکاردئون (با `grid-template-rows: 0fr → 1fr`).
167. **Animated Toggle Switch** — کلید روشن و خاموش متحرک.
168. **Dropdown Blur Transition** — ظاهر شدن منو با Blur و Fade.
169. **Dropdown Fold Animation** — باز شدن منو مثل کاغذ.
170. **Toast Slide-In** — ورود متحرک پیام موقت.
171. **Notification Stack Animation** — چیدمان متحرک اعلان‌ها.
172. **Tooltip Follow Animation** — حرکت Tooltip همراه نشانگر.
173. **Animated Loading Skeleton** — نمایش بارگذاری با Shimmer.
174. **Circular Progress Animation** — نوار پیشرفت حلقه‌ای.
175. **Animated Counter** — شمارش تدریجی اعداد.
176. **Rolling Number Animation** — چرخش اعداد مانند شمارنده مکانیکی.
177. **Animated Slider** — اسلایدر متحرک.
178. **Draggable Carousel** — گالری قابل Drag.
179. **Inertial Drag** — ادامه حرکت پس از رها کردن موس.
180. **Before/After Image Slider** — جابه‌جایی مرز دو تصویر.
181. **Card Flip Interaction** — چرخش کارت.
182. **Card Stack Interaction** — تعامل با دسته کارت‌ها.
183. **Drag-and-Drop Configuration** — جابه‌جایی عناصر برای تنظیم محصول.
184. **Animated Form Validation** — بازخورد انیمیشنی و دوستانه اعتبارسنجی فرم.
185. **Hold-to-Confirm Interaction** — تأیید عملیات با نگه داشتن دکمه.
186. **SVG Scribble-Fill Hover** — پر شدن پس‌زمینه چیپ یا دکمه روی Hover با رسم سریع یک مسیر زیگزاگ SVG (`pathLength="1"`).
187. **FLIP Grid Filter Transitions** — ثبت مختصات قبلی کارت‌ها پیش از فیلتر و انتقال نرم کارت‌های باقی‌مانده به جایگاه جدیدشان در Grid.
188. **Mid-Flight Queued Interaction Stack** — ذخیره و اجرای فوری کلیک بعدی کاربر در حین اجرای انیمیشن کارت‌ها تا هیچ تعاملی گم نشود.
189. **Expanding Dot-to-Pill Button Fill** — رشد دایره آیکون داخل دکمه کپسولی روی Hover تا پر شدن کامل پس‌زمینه دکمه با رنگ تأکید.
190. **Odometer Mechanical Digit Reel** — ریل عمودی CSS برای ارقام ۰ تا ۹ با تأخیر پلکانی بین ستون‌ها و ثابت نگه داشتن جداکننده‌ها و واحدها.
191. **Chat-Bubble Accordion with Reactive Illustration** — طراحی سؤالات متداول به‌صورت حباب‌های گفت‌وگو که هم‌زمان با باز شدن پاسخ، یک تصویرسازی کناری واکنش ظریف نشان می‌دهد.

## CATEGORY 8 — PARTICLES, BACKGROUNDS & AMBIENT MOTION

192. **Particle Background** — پس‌زمینه ذرات متحرک.
193. **Interactive Particle Field** — میدان ذرات واکنش‌پذیر.
194. **Particle Repulsion** — دور شدن ذرات از موس.
195. **Particle Attraction** — جذب ذرات به نقطه مشخص.
196. **Particle Explosion** — انفجار ذرات.
197. **Particle Morph** — تبدیل ذرات به شکل یا نوشته.
198. **Particle Trail** — رد حرکتی ذرات.
199. **Floating Object Animation** — شناور شدن اشیا.
200. **Ambient Background Animation** — حرکت آرام پس‌زمینه.
201. **Animated Gradient Background** — تغییر متحرک رنگ پس‌زمینه.
202. **Aurora Background** — شبیه‌سازی شفق قطبی.
203. **Animated Mesh Gradient** — حرکت نقاط رنگی Mesh Gradient.
204. **Noise Field Animation** — میدان نویز متحرک.
205. **Ferrofluid Simulation** — شبیه‌سازی فلز مایع مغناطیسی.
206. **Water Ripple Simulation** — موج‌های دایره‌ای سطح آب.
207. **Fluid Dynamics Background** — پس‌زمینه مبتنی بر جریان سیال.
208. **Animated Grid Distortion** — تغییر شکل Grid.
209. **Dot Matrix Animation** — ماتریس نقاط متحرک.
210. **Shard Animation** — حرکت قطعات هندسی.
211. **Infinite Marquee** — حرکت پیوسته و بی‌پایان محتوا.
212. **Shutter-Streaked Camera-Velocity Dust & Snow** — تبدیل ذرات معلق (گردوغبار یا برف) به خط‌های کشیده متناسب با جابه‌جایی دوربین بین دو فریم، مشابه نوردهی شاتر دوربین واقعی.
213. **Seeded Procedural Star Charts & Vinyl Discs** — تولید گرافیک‌های نجومی یا هندسی تکرارپذیر با PRNG بذرپذیر (مانند Mulberry32) به‌صورت دیسک‌های چرخان یا کارت‌های منحصربه‌فرد.

## CATEGORY 9 — LIVE DATA, DYNAMIC UI & PRODUCT EXPERIENCES

214. **Live Data Dashboard** — نمایش داده‌های به‌روزشونده.
215. **Real-Time Counter** — شمارنده زنده.
216. **Live Clock Display** — نمایش ساعت واقعی در مناطق زمانی مختلف (`Intl.DateTimeFormat`).
217. **Dynamic Pricing** — قیمت‌گذاری پویا براساس انتخاب کاربر.
218. **Interactive Data Visualization** — نمایش داده‌های تعاملی.
219. **Animated Chart Drawing** — رسم متحرک نمودار.
220. **Ring Gauge Animation** — نمایش شاخص درصدی حلقه‌ای.
221. **Dynamic Progress Tracking** — پیگیری زنده پیشرفت.
222. **Interactive Filter System** — فیلتر تعاملی محتوا.
223. **Dynamic Theme Switching** — تغییر تم.
224. **Interactive Product Variant Switching** — تغییر زنده ویژگی محصول.
225. **Live Product Preview** — پیش‌نمایش زنده محصول.
226. **Interactive Quiz** — پرسش‌نامه تعاملی.
227. **Guided Product Finder** — پیشنهاد محصول از طریق پرسش.
228. **Dynamic Shopping Bag** — سبد خرید پویا.
229. **Interactive Timeline** — خط زمانی تعاملی.
230. **Command Palette** — پنل اجرای دستورات.
231. **Contextual Navigation** — ناوبری وابسته به وضعیت کاربر (همراه با لینک‌های قابل‌اشتراک‌گذاری `#section`).
232. **Multi-Step Onboarding** — ورود و راه‌اندازی چندمرحله‌ای.
233. **Empty State Interaction** — طراحی تعاملی حالت خالی.
234. **Astronomical / Synodic Real-Time Calculators** — محاسبه زنده داده‌های واقعی مانند فاز ماه و درصد روشنایی برای تاریخ‌های رویداد و رسم آنی SVG متناسب با آن.
235. **Floating Sticky Cart & Live Ticket Sync** — همگام‌سازی آنی سبد خرید شناور با رسید سفارش و اعلام خودکار تغییر ارتفاع صفحه به موتور اسکرول (`layout:change`).
236. **Scroll-Synced Countdown HUD** — شمارنده معکوس یا نشانگر مرحله چسبان (`sticky`) متصل به موقعیت کاربر در مسیر اسکرول.

## CATEGORY 10 — SOUND, IMMERSION & ACCESSIBILITY

237. **Web Audio Synthesis** — تولید صدا با Web Audio API.
238. **Interactive Sound Effects** — صداهای متناسب با تعاملات.
239. **Scroll-Synchronized Audio** — هماهنگی صدا با اسکرول.
240. **Ambient Soundscape** — صدای محیطی.
241. **Audio Reactive Visuals** — واکنش گرافیک به صدا.
242. **Sound Toggle Interaction** — کنترل روشن و خاموش کردن صدا (همراه با اکولایزر بصری).
243. **Cinematic Intro Sequence** — سکانس شروع سینمایی.
244. **Interactive Storytelling** — روایت داستان از طریق تعامل.
245. **Preloader Animation** — انیمیشن بارگذاری متصل به پیشرفت واقعی (بایت/فونت/مدیا) با سقف ۹۰–۹۹٪ پیش از آمادگی کامل و Timeout ایمن.
246. **Reduced Motion Mode** — کاهش انیمیشن براساس تنظیمات دسترسی (`prefers-reduced-motion`).
247. **Adaptive Animation Quality** — تنظیم پویای رزولوشن و کیفیت گرافیکی براساس نرخ فریم واقعی و قدرت دستگاه.
248. **WebGL Fallback** — جایگزین غیر WebGL (گرافیک CSS یا تصویر ثابت معنادار).
249. **Touch Gesture Interaction** — تعامل با ژست‌های لمسی.
250. **Keyboard Navigation Animation** — بازخورد بصری ناوبری با کیبورد (و تله فوکوس در مودال‌ها).
251. **Frame-Accurate Animation Recording** — کنترل، قفل یا ضبط انیمیشن با دقت فریم (`?t=`، `?p=`، `?capture`).
252. **Timeline-Crossfaded Multi-Atmosphere Audio** — Crossfade نرم میان چند حلقه صدای محیطی مختلف (مانند روز، طوفان، شب) دقیقاً منطبق با جایگاه کاربر روی تایم‌لاین اسکرول.
253. **Impatient-Skip & Interruptible Glides** — امکان رد کردن Preloader با اسکرول یا کیبورد پس از مکث کوتاه، و واگذاری فوری کنترل اسکرول به کاربر هنگام هر ورودی (`wheel`/`touchstart`/`keydown`) وسط حرکت‌های خودکار.
254. **Independent Input-Capability vs. Layout Adaptation** — جداسازی تشخیص نوع ورودی (`(hover: hover) and (pointer: fine)` در برابر `hover: none`) از عرض صفحه، برای پشتیبانی دقیق از پنجره‌های باریک دسکتاپ و تبلت‌های لمسی بزرگ.

## CATEGORY 11 — LAYOUT, COMPOSITION & VISUAL DESIGN SYSTEMS

255. **Bento Grid Layout** — شبکه‌ای از کارت‌های با ابعاد متنوع.
256. **Asymmetric Layout** — چیدمان نامتقارن.
257. **Split Screen Layout** — تقسیم صفحه به چند قسمت.
258. **Full-Bleed Image Layout** — تصویر بدون حاشیه در تمام صفحه.
259. **Overlapping Elements** — هم‌پوشانی عناصر.
260. **Layered Card Composition** — ترکیب کارت‌ها در لایه‌های مختلف.
261. **Sticky Sidebar Layout** — ستون ثابت هنگام اسکرول.
262. **Sticky Product Gallery** — ثابت ماندن تصویر محصول هنگام حرکت توضیحات.
263. **Editorial Grid** — ساختار شبیه مجلات حرفه‌ای.
264. **Full-Screen Hero** — بخش ابتدایی تمام‌صفحه.
265. **Floating UI Panels** — پنل‌های شناور.
266. **Bento Dashboard** — داشبورد مبتنی بر Bento Grid.
267. **Infinite Gallery** — گالری بی‌پایان.
268. **Modular Layout System** — ساختار بخش‌های مستقل و قابل ترکیب.
269. **Layered Navigation** — ناوبری چندلایه.
270. **Proportional Design-Pixel Unit System (`--u` & Tiered `rem`)** — مقیاس‌پذیری متناسب کل رابط با یک واحد CSS متغیر (`min(100vw / 1440, 100svh / 760)`) یا `rem` چندسطحی، به‌همراه Probe مخفی برای هماهنگی عددی دقیق Canvas و DOM.
271. **Mobile Browser-Bar Lift Compensation (`100lvh` / `100dvh`)** — تثبیت ارتفاع صحنه تمام‌صفحه روی `100lvh` برای جلوگیری از پرش تصویر هنگام تغییر نوار آدرس موبایل، و بالا آوردن المان‌های پایین صفحه به اندازه `calc(100lvh - 100dvh)`.
272. **Overlapping Negative-Margin Pinned Transitions** — هم‌پوشانی عمدی یک بخش چسبان روی بخش قبلی (`margin-top: -200vh`) برای اجرای انتقال‌های تمام‌صفحه بی‌درز بدون گسست.

## CATEGORY 12 — COLOR, TEXTURE & SURFACE DESIGN

273. **Dark Mode Contrast System** — سیستم کنتراست در تم تاریک.
274. **Neon Accent Palette** — رنگ‌های نئونی برای نقاط مهم.
275. **Monochromatic Color System** — طیف‌های یک رنگ اصلی.
276. **Duotone Treatment** — نمایش تصویر با دو رنگ غالب.
277. **Triadic Color Palette** — سه رنگ با فاصله مساوی در چرخه رنگ.
278. **Complementary Color Contrast** — استفاده از رنگ‌های مکمل.
279. **Analogous Color Palette** — رنگ‌های نزدیک به هم.
280. **Warm Neutral Palette** — رنگ‌های خنثی گرم.
281. **High-Contrast Editorial Palette** — پالت محدود و متضاد.
282. **Glassmorphism** — سطوح نیمه‌شفاف و Blur.
283. **Neumorphism** — سطوح برجسته و فرورفته با سایه نرم.
284. **Skeuomorphic Surface Design** — شبیه‌سازی اشیای واقعی.
285. **Metallic Surface Effect** — ظاهر فلزی با بازتاب و گرادیانت.
286. **Frosted Glass Surface** — شیشه مات با Blur.
287. **Grain Texture Treatment** — بافت دانه‌دار.
288. **Paper Texture Treatment** — بافت کاغذی.
289. **Brutalist Visual Design** — طراحی جسورانه و غیرمتعارف.
290. **Swiss Grid Design** — شبکه‌بندی دقیق و منظم.
291. **Retro-Futuristic Visual Style** — ترکیب زیبایی‌شناسی قدیمی و آینده‌نگر.
292. **High-Contrast Minimalism** — مینیمالیسم با کنتراست بالا.
293. **Color Token Switching** — تعویض یکپارچه رنگ‌ها با Theme Tokens.
294. **Dynamic Color Adaptation** — تطبیق رنگ با وضعیت یا تعامل.
295. **Color Temperature Transition** — تغییر رنگ از سرد به گرم (مانند تغییر نور سالن از روز به زمستان).
296. **Gradient Mesh Surface** — سطح چندنقطه‌ای گرادیانت.
297. **Scoped Block-Level Theme Remapping (`data-theme`)** — تغییر کامل پالت رنگ هر بخش صرفاً از طریق `data-theme` و بازتعریف متغیرهای معنایی (`--bg`، `--ink`، `--accent`) بدون تکرار کد CSS.
298. **Triplanar Procedural Material Mapping** — نگاشت سه‌جهته بافت‌های سنگ، گچ و فلز در Shader بدون UV Unwrapping برای حذف کشیدگی بافت روی سطوح معماری.
299. **Studio Softbox PMREM Environment Lighting** — ساخت یک صحنه استودیویی مشکی با Softboxهای نورانی و تبدیل آن به Environment Map (PMREM) برای ایجاد هایلایت‌های تیز و تمیز روی محصولات سه‌بعدی بدون فایل HDRI سنگین.
300. **Surgical Single-Use Accent Discipline** — استفاده حساب‌شده از یک رنگ یا گرادیان شاخص فقط در یک نقطه کلیدی (مثلاً نوار پیشرفت یا یک ردیف دکمه) برای بیشینه‌سازی اثر بصری.
