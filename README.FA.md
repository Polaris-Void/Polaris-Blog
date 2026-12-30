<div align="center">

<img src="Polaris-Blog/logo.svg" width="92" alt="لوگوی Polaris Blog">

# Polaris Blog

**مقاله‌های مستقل و دقیق‌پژوهش‌شده به انگلیسی و فارسی؛ آنلاین یا آفلاین.**

[خواندن نشریه](https://polaris-void.github.io/Polaris-Blog/) · [English version](README.md)

<img src="Polaris-Blog/PREVIEW.FA.png" alt="پیش‌نمایش Polaris Blog" width="100%">

<img src="Polaris-Blog/PREVIEW-COMBINED.FA.png" alt="تم تیره و روشن Polaris Blog" width="100%">

</div>

<div dir="rtl">

## دربارهٔ نشریه

Polaris Blog یک نشریهٔ مستقل دوزبانه است. هر مقاله در هر دو زبان انگلیسی و فارسی منتشر می‌شود، با ساختار، تصاویر و منابع یکسان در هر زبان. موضوع‌ها علم، فرهنگ، تاریخ و فناوری را در بر می‌گیرند. تجربهٔ خواندن برای تمرکز ساخته شده است: چیدمان تحریری تمیز، تایپوگرافی فارسی راست‌به‌چپ سالم با فونت وزیرمتن، تم تیره و روشن، جست‌وجو و فیلتر دسته‌بندی، فهرست بخش‌ها با نوار پیشرفت مطالعه و نگارخانهٔ تمام‌صفحهٔ تصاویر.

## روش کار

سایت یک نشریهٔ ایستای سریع است که با GitHub Pages منتشر می‌شود. فایل `index.html` در ریشه، رابط کاربری را از پوشهٔ `Polaris-Blog/` بارگذاری می‌کند و محتوای همهٔ مقاله‌ها به‌صورت خودکار از مارک‌داون ساخته می‌شود:

- هر مقاله پوشهٔ خودش را زیر `Articles/` دارد، با `article.en.md` و `article.fa.md` و `sources.md` و پوشهٔ `images/`.
- یک گردش‌کار GitHub Actions پوشهٔ `Articles/` را زیر نظر دارد. هر وقت مارک‌داون یا تصویری افزوده یا ویرایش شود، فایل `Polaris-Blog/data.js` را دوباره می‌سازد و خودش کامیت می‌کند؛ مقالهٔ تازه یا به‌روزشده بدون هیچ گام دستی دیگری روی سایت ظاهر می‌شود.
- همین ساخت را می‌توان محلی هم اجرا کرد: `python3 Polaris-Blog/tools/build.py`

## افزودن مقاله

1. زیر `Articles/` یک پوشه با نام انگلیسی بسازید، مثلاً `Articles/My-Topic/`.
2. فایل‌های `article.en.md` و `article.fa.md` را اضافه کنید (از قالب‌های `Polaris-Blog/templates/` شروع کنید) و `sources.md` را هم بگذارید.
3. تصاویر را با نام انگلیسی در `Articles/My-Topic/images/` بگذارید و در مارک‌داون به آن‌ها ارجاع دهید.
4. کامیت و پوش کنید؛ گردش‌کار به‌صورت خودکار می‌سازد و منتشر می‌کند.

## ساختار ریپو

<table dir="rtl" width="100%">
<tr><th align="right">مسیر</th><th align="right">کاربرد</th></tr>
<tr><td align="right"><code>index.html</code></td><td align="right">نقطهٔ ورود سایت برای GitHub Pages</td></tr>
<tr><td align="right"><code>Polaris-Blog/</code></td><td align="right">رابط کاربری: استایل، اسکریپت، دادهٔ ساخته‌شده، لوگو، فونت، پیش‌نمایش‌ها، قالب‌ها و ابزار ساخت</td></tr>
<tr><td align="right"><code>Articles/</code></td><td align="right">برای هر مقاله یک پوشه: مارک‌داون دوزبانه، منابع و تصاویر</td></tr>
<tr><td align="right"><code>.github/workflows/</code></td><td align="right">ساخت خودکار با هر تغییر مقاله</td></tr>
</table>

## مجوز و حقوق تصاویر

کد و متن اصلی با [مجوز آپاچی 2.0](LICENSE) منتشر شده‌اند. تصاویر متعلق به صاحبان حقوق خودشان‌اند؛ در `sources.md` هر مقاله اعتبار و مجوز یا مبنای استفادهٔ تحریری هر تصویر ثبت شده و هرجا مجوزی داده نشده، مجوزی ادعا نمی‌شود.

</div>
