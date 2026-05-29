# آزمایشگاه کدنویس‌های آینده

نسخه آماده بارگذاری در GitHub برای بستر تعاملی کتاب‌های «کدنویس‌های آینده».

## ویژگی‌ها

- هر تمرین یک صفحه HTML مستقل دارد.
- اجرای Python در مرورگر با Pyodide انجام می‌شود.
- نیازی به Jupyter، نصب Python، هاست یا دامنه نیست.
- روی GitHub Pages رایگان اجرا می‌شود.
- برای هر تمرین QR واقعی تولید شده است.
- ساختار برای ۲۰ جلد آماده شده است.

## لینک اصلی پس از انتشار

```text
https://mojtaba-jahanian.github.io/future-coders-lab/
```

## انتشار سریع

### روش پیشنهادی: GitHub Actions

در این بسته فایل زیر وجود دارد:

```text
.github/workflows/deploy.yml
```

اگر این پوشه را هم آپلود کنید، GitHub Actions سایت را منتشر می‌کند.

در Settings → Pages، Source را روی این بگذارید:

```text
GitHub Actions
```

### روش ساده جایگزین

Settings → Pages → Source: Deploy from a branch  
Branch: main  
Folder: /root

## افزودن تمرین جدید

1. یک فایل HTML در مسیر مناسب بسازید:
   `books/book00/lessons/l08-new-topic.html`
2. اطلاعات آن را به `data/site-map.json` اضافه کنید.
3. با ابزار `tools/generate_qr_codes.py` برایش QR بسازید.
4. لینک QR را در کتاب چاپی قرار دهید.

## نویسنده

دکتر مجتبی جهانیان
