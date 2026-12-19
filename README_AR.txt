KARKARA — نسخة الموقع مع أداة البحث عن زيت المحرك وسائل التبريد

محتويات المجلد:
- index.html : الصفحة الرئيسية والأداة.
- app.js : منطق الأسئلة والبحث وعرض النتيجة.
- data/vehicles.json : قاعدة بيانات السيارات القابلة للتوسعة.

مهم:
1) النسخة تحتوي على 17 ماركة في قائمة الاختيار.
2) قاعدة البيانات تحتوي حاليًا على سجل تجريبي واحد لكورولا 2020 بمحرك 1ZR-FE وحالته needs_review.
3) لم نضع لزوجة أو مواصفة تبريد تخمينية. ستظهر رسالة أن السجل قيد المراجعة حتى تضاف مواصفات مؤكدة.
4) لا تضف أي توصية إلا بعد مراجعة كتالوج المالك المطابق للسوق والسنة والمحرك. غيّر status إلى verified بعد التحقق فقط.
5) روابط الأفلييت تظل فارغة حتى تضيف روابط منتجات تطابق المواصفات المعتمدة.
6) ارفع الملفات الثلاثة/المجلدات كما هي إلى جذر مستودع GitHub، ولا ترفع index-original.html.

طريقة التحديث على GitHub من الموبايل:
1) افتح https://github.com/karakara-eg/karkara
2) اضغط Add file ثم Upload files.
3) ارفع index.html و app.js و README_AR.txt ومجلد data كاملًا بما فيه vehicles.json.
4) اضغط Commit changes.
5) انتظر تحديث GitHub Pages ثم افتح https://karakara-eg.github.io/karkara/

لإضافة سجل سيارة جديد:
افتح data/vehicles.json وأضف عنصرًا جديدًا داخل مصفوفة vehicles بنفس بنية السجل الموجود. استخدم make بالاسم الإنجليزي كما في القائمة، وmodel وyear وengine أو engineCode. أضف الزيت والتبريد والمصدر والصفحة وتاريخ التحقق. اترك status = needs_review حتى تكتمل المراجعة. بعد التأكد من كل البيانات غيّرها إلى verified.

حقول الزيت:
viscosity, specification, capacityWithFilterLitres, capacityWithoutFilterLitres
حقول التبريد:
specification, type, capacityLitres
حقول المصدر:
title, url, page, checkedOn, notes
حقول الأفلييت:
oilProductUrl, coolantProductUrl
