# ساخت APK اندروید

این پروژه با Expo ساخته شده و پروفایل `preview` برای تولید APK شخصی تنظیم شده است.

## یک‌بار برای راه‌اندازی

1. در [expo.dev](https://expo.dev) وارد حساب شوید.
2. از تنظیمات حساب، یک Personal Access Token بسازید.
3. در GitHub به مسیر `Settings → Secrets and variables → Actions` بروید.
4. یک Secret با نام `EXPO_TOKEN` بسازید و توکن Expo را در آن قرار دهید.

توکن را داخل کد یا فایل‌های پروژه قرار ندهید.

## اجرای ساخت

به بخش `Actions` مخزن بروید، workflow با نام `Build Android APK` را انتخاب کنید و روی `Run workflow` بزنید. لینک ساخت Expo در گزارش workflow نمایش داده می‌شود. پس از پایان ساخت، APK را از صفحه build در Expo دانلود کنید.

هر push به شاخه `main` نیز این workflow را اجرا می‌کند.
