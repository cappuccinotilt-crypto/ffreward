# ملاحظات تكامل Trovewall (المصدر الرسمي)

تمت قراءة الوثائق العامة المنشورة من Trovewall بتاريخ بناء المشروع:

- Postbacks: https://trovewall.com/docs/postbacks
- Offer API: https://trovewall.com/docs/api
- Offerwall embed: https://trovewall.com/docs/offerwall

Offer API: `GET https://trovewall.com/api/v1/offers`؛ الطلب يوقّع بـHMAC-SHA256 على معاملات query المرتبة حسب المفتاح، باستثناء `sig`، ومفتاح التطبيق السري. يلزم `app_key`, `user_id`, `ts`, `sig`، ويمرّر User-Agent للمستخدم اختيارياً. صلاحية الوقت ±300 ثانية ومعدل الخدمة المنشور 120 طلبًا/دقيقة/مفتاح. `currency_amount` هو رصيد العملة الافتراضية بعد معدل التحويل المضبوط عند التطبيق المزود، و`payout_micros` قيمة إيراد مزود بالميكرو. `click_url` فقط ينشئ click منسوبًا؛ لا يُركب الرابط يدويًا. المستخدم يحمل معرفًا opaque ثابتًا، ولا يرسل البريد/الاسم.

Postback للخارج من المزود يكون GET مع `user_id`, `amount`, `trans_id`, `offer_id`, `status`, `sig`؛ المستند يحدد HMAC على `user_id + amount + trans_id`. حالات `approved` و`reversed`، مع إعادة الإرسال للمعرف نفسه عند التراجع. يوصي المزود بتخزين `trans_id` لإيقاف التكرار، ويطلب ردّ 2xx وإلا يعيد الإرسال بتأخير أسي.

تدقيق أمني لهذا العقد: `status` غير داخل HMAC الموثق في المستند، لذلك لا يُعالج `reversed` هنا عن طريق هذا التوقيع وحده؛ يُرفض مؤقتًا إلى أن يؤكد المزود وسيلة مصادقة إضافية موثقة (مثل توقيع يشمل الحالة أو allowlist شبكة رسمية). لا نغير هذا العقد بالتخمين.

أسرار التشغيل المطلوبة من لوحة حساب مزود فعلية: `TROVEWALL_APP_KEY`, `TROVEWALL_APP_SECRET`, `TROVEWALL_POSTBACK_SECRET`. عدم وجودها يبقي صفحة العرض فارغة ويمنع منح النقاط، ولا يستخدم بيانات مزيفة.