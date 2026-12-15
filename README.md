# حِتّة (Hitta)

![حِتّة — لعبة بناء القرية بالرسم على الأرض](assets/screenshot.jpg)


[English below ↓](#english)

لعبة صغيرة على المتصفّح: بتلوّن أرضك، والقرية بتكبر لوحدها.

الحتّة هي القطعة اللي هتلعب عليها: مية ونيل، رمل، تراب، زرع، طريق، بيوت ونخل. إنت مش بتبني بيت بيت، إنت بتلوّن، وكل بلاطة بتبص على اللي حواليها وتقرّر تبقى إيه:

| اللي بتعمله | اللي بيطلع |
| --- | --- |
| بيت حواليه ٦ بيوت أو أكتر | جامع بقبة ومأذنة |
| بيت وسط ٤ حقول | طاحونة بمراوح بتلف |
| بيت على طريقين | دكان بمظلة وصناديق |
| بيت على حافة المية | مرسى بمركب |
| زرع جنب المية | نخل |
| نخل جنب نخل | عِزبة |
| رمل على حافة المية | قصب |

مفيش وقت، مفيش خسارة، ومفيش عدو. أوسخ حاجة ممكن تعملها إنك تحط مية تحت ناس، ويرجعوا يسبحوا، وبزرار التراجع ترجّع أي حاجة.

**اللعب:** افتح `index.html` أو اللينك المباشر. دوس على الأرض بالفأرة أو بالإصبع، اختار فرشاة من تحت، واسحب عشان تلوّن كذا بلاطة. دبل تاتش يقرّب، والضغط بإصبعين يزوّم.

**حاجات صغيرة في اللعبة:**

- أربع أوقات: فجر، نهار، عصر، ليل (باللمبات بتولّع بالليل).
- ناس بتمشي على الطرق، دخان من المداخن، مراكب بتتمرجح، عصفور بيعبر.
- مرات الضبابة بتعدّي على الأرض وتسيب وراها نخل أو بيت من عندها.
- كل حتّة ليها كود قصير تقدر تبعته لحد يفتح بيه نفس الأرض، والأرض بتتحفظ لوحدها في المتصفّح.
- فرشاة المية ليها سلايدرين: لون المية وكثافتها (موج ولمعة ورغاوي). السلايدرين بيبنوا على نفس السائل الأصلي (نهر، حمم، عسل، زيت) من غير أي كود جديد.

**من غير أي مكتبة:** HTML وCSS وJavaScript عادي، حوالي ١٦٩ كيلوبايت بالملفات كلها، مفيش صور (كل الرسم بالكود)، فبتفتح بسرعة على موبايل قديم زي Realme C33.

محرّك القواعد نفسه منفصل في مكتبة صغيرة اسمها [جوار](https://github.com/gamal215/jiwar)، ونسخة منه متضمنة هنا في `js/jiwar.js`.

الترخيص: جميع الحقوق محفوظة (All rights reserved). © جمال أيمن ٢٠٢٦

---

## English

A small browser game: you paint your plot of land, and the village builds itself.

You paint water, sand, soil, fields, roads, houses and palms. Each tile looks at its neighbours and decides what it becomes: a house ringed by six houses turns into a mosque with a dome and a minaret, a house among four fields becomes a windmill, a house on two roads becomes a shop with an awning, a house at the water's edge gets a jetty and a felucca.

No clock, no failure, no enemies. Undo takes anything back. The water brush has two sliders, one for colour and one for density (waves, glints, foam); both build on the same fluid table that gives you river, lava, honey and oil. Four times of day, villagers walking the roads, chimney smoke, rocking boats, and a fog bank that occasionally drifts across and leaves a palm or a house behind it.

Vanilla HTML/CSS/JS, about 169 KB in total, no images (all art is drawn in code), no dependencies, works offline once loaded. The rule engine is the standalone [jiwar](https://github.com/gamal215/jiwar) library, vendored in `js/jiwar.js`.

Run it by opening `index.html`, or play it at <https://gamal215.github.io/hitta/>.

All rights reserved © Gamal Ayman 2026
