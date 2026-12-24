# خطة ظهور EPIC في Google وأدوات الذكاء الاصطناعي وMeta

## اللي اتعمل في الموقع نفسه (الكود)

- الروابط اتغيرت من `#/services` لروابط حقيقية زي `/services/curtain-walls`. اللينكات القديمة اللي فيها `#/` بتتحول للجديدة لوحدها.
- 49 صفحة بقت HTML جاهز (prerender): الرئيسية، و12 صفحة خدمة بالعربي والإنجليزي، و32 صفحة مشروع، والعملاء، والتواصل. دي الصيغة اللي ChatGPT وClaude وPerplexity وبوت معاينة الروابط بتاع Facebook وWhatsApp يقدروا يقروها.
- كل صفحة ليها عنوان ووصف ورابط canonical، ومعاينة لينك (Open Graph) لـ Facebook وWhatsApp وLinkedIn.
- بيانات منظمة (Schema / JSON-LD) في كل صفحة: بيانات الشركة والعنوان والإحداثيات ومواعيد العمل وحسابات السوشيال والخدمات، وأسئلة شائعة (FAQ)، ومسار الصفحة (Breadcrumb)، وتفاصيل كل خدمة وكل مشروع.
- `sitemap.xml` فيه 49 رابط و282 صورة مشاريع لـ Google Images.
- `robots.txt` بيسمح صراحةً لبوتات الذكاء الاصطناعي (GPTBot وClaudeBot وPerplexityBot وGoogle-Extended وMeta) ولـ Bing.
- `llms.txt`: ملخص للشركة مخصوص لأدوات الذكاء الاصطناعي.
- محتوى عربي على الرئيسية وفي الخدمات والفوتر (واجهات زجاج، كرتن وول، شيش حصيرة…).
- رقم الموبايل في صفحة Contact كان رقم وهمي (+201012345678)، واتغيّر للرقم الرسمي 01066776950 (والرقم 01099068561 اللي كان في الفوتر اتشال).
- أسماء البراندات اتظبطت (Krispy Kreme مكان "Krespe Kreme").
- صورة مشاركة (og-image) ولوجو بهوية 2026 مكان لوجو React الافتراضي.
- ملف CNAME بقى فيه `epic-egypt.com`، عشان الدومين مايقعش وقت الرفع.

## مطلوب منك (برّه الموقع): ده اللي بيفرق فعلاً

### 1. Google Business Profile (الأهم للبحث المحلي والخرائط)
- business.google.com ← أضف أو استلم "EPIC Glass & Aluminum".
- الفئة: Glass & Mirror Contractor، والفئات الإضافية: Aluminium Supplier وWindow Installation Service وCurtain Wall Contractor.
- نفس الاسم والعنوان والتليفون بالحرف زي الموقع: Building 19, El Narges Buildings, 4th floor, Fifth Settlement, New Cairo — 01066776950.
- ارفع 30 صورة أو أكتر من المشاريع، واكتب الخدمات الـ 12، واطلب تقييمات من العملاء (الهدف 20 تقييم أو أكتر).
- انزل بوست كل أسبوع (مشروع جديد).

### 2. Google Search Console
- search.google.com/search-console ← أضف `epic-egypt.com` (Domain property).
- ابعت `https://epic-egypt.com/sitemap.xml`.
- لو اخترت طريقة التحقق بالـ HTML tag: حط الكود في `public/index.html` (فيه مكان جاهز عليه تعليق)، وبعدها نعيد البناء والرفع.

### 3. Bing Webmaster Tools (ده اللي بيغذي ChatGPT وCopilot)
- bing.com/webmasters ← "Import from Google Search Console" وابعت الـ sitemap.

### 4. Meta (Facebook وInstagram)
- صفحة Facebook: الفئة Contractor، ونفس العنوان والتليفون، والموقع `https://epic-egypt.com`، والمواعيد.
- Instagram bio: حط لينك الموقع.
- Meta Business Suite ← Brand safety ← Domains ← أضف epic-egypt.com (فيه مكان لكود التحقق في index.html).
- اختبر معاينة اللينك من developers.facebook.com/tools/debug (اضغط Scrape Again بعد الرفع).
- اختياري: Meta Pixel لقياس الإعلانات (محتاج Pixel ID).

### 5. أدوات الذكاء الاصطناعي بتعتمد على "ذِكرك في أماكن تانية"
- سجّل في الأدلة: Yellow Pages Egypt وAlmaaal وLinkedIn (صفحة الشركة كاملة).
- خلّي العملاء والمعماريين يكتبوا عنكم، واطلب منهم يحطوا لينك للموقع.
- خلّي الاسم والعنوان والتليفون متطابقين بالحرف في كل مكان.

### 6. محتوى بيكبّر الترتيب مع الوقت
- صفحة لكل مشروع جديد: حط الصور (webp) في `public/photos/<category>/<project>/`، ومساراتها في `src/data.json`، وابني الموقع تاني، وهيدخل الـ sitemap لوحده. خلّي الـ thumb عرضه 800px والصور لحد 1600px.
- لوجو عميل جديد: ضيفه في `src/pages/Clients/Clients.tsx` باسم البراند الحقيقي.
- فورم التواصل بيفتح واتساب (`BUSINESS.whatsapp` في `src/seo/site.ts`، دلوقتي 01515023718) أو إيميل الزائر على info@epic-egypt.com والرسالة مكتوبة جاهزة، والزائر هو اللي بيدوس إرسال.

## Google Analytics 4
- الحساب: epic.contracting.eg@gmail.com. الـ Property: epic-egypt.com، والـ Measurement ID: `G-Q557Q15EZK`.
- الكود في `public/index.html`. بيشتغل على epic-egypt.com بس، ومش بيشتغل على localhost ولا وقت الـ prerender.
- الأحداث: `click_call` و`click_email` و`click_whatsapp` و`click_directions` و`click_social`. زيارات الصفحات بتتسجّل لوحدها (Enhanced measurement).
- مربوط بـ Search Console، فكلمات البحث هتظهر جوه Analytics.
- `click_call` و`click_email` و`click_whatsapp` متسجلين Key events (من غير قيمة فلوس). لو ضفت حدث تواصل جديد في الكود، سجّله من Admin ← Events ← Create event ← Create with code وفعّل Mark as key event.
- لسه: تحديث معاينة اللينك على Facebook من Sharing Debugger (محتاج تسجيل دخول Facebook): developers.facebook.com/tools/debug ← حط https://epic-egypt.com/ ← Scrape Again.

## إزاي تبني وترفع
```
npm ci
npm run build     # بيبني ويعمل prerender و sitemap (محتاج Chrome أو Edge على الجهاز)
npm run deploy    # بيرفع على GitHub Pages (فرع gh-pages)
```

لو `npm run deploy` وقف على Windows برسالة `Filename too long`، حدّد فولدر مؤقت بمسار قصير قبل الأمر:
```
$env:CACHE_DIR = "C:\ghp-cache"; npm run deploy
```
