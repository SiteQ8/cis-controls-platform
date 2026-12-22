<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="CIS Controls Platform">
  </picture>
</p>
<!-- /logo -->

# CIS Controls Platform

A reference for the 18 CIS Controls of version 8.1, in English and Arabic. For each control it says what is asked, lists the first five safeguards, sets free tools beside them and gives four pieces of advice.

Read it at https://siteq8.github.io/cis-controls-platform/

![The first control, with its safeguards and the group that asks for each](docs/about/shot-en.webp)

## What it holds

- The 18 controls, with what each one asks for in the words of CIS, and an Arabic wording of it.
- 90 of the 153 safeguards: the first five of every control, each with the first implementation group (IG1, IG2 or IG3) that asks for it.
- 64 tools to begin with, two to four for each control. They are open source unless the note beside one says otherwise, and the note also says when a project has stopped. Licenses and links were last checked in December 2026.
- Search by a word, a safeguard number or the name of a tool, and a filter by implementation group.
- An address for every control that you can send to a colleague: `#8` at the end of the link opens control 8, and `#ar/8` opens it in Arabic.

It is the place to start when you know the control and want to know what it means and what to try. To record the state of all 153 safeguards use the [CIS Audit Tool](https://siteq8.github.io/CIS-Audit-Tool/), and to put them on a timeline use the [CIS Controls Roadmap Tool](https://siteq8.github.io/cis-controls-tool/).

The complete list in Arabic is the [official worksheet of the controls](https://www.cisecurity.org/insights/white-papers/cis-controls-v8-1-2-worksheet-arabic), which Ali AlEnezi made with the support of CIS.

## Run it locally

```bash
git clone https://github.com/SiteQ8/cis-controls-platform.git
cd cis-controls-platform
python3 -m http.server --directory docs 8000
```

Then open http://localhost:8000. There is no build step and nothing to install.

## Change the content

Everything on the page comes from [docs/controls.js](docs/controls.js): one entry for each control, with the English and the Arabic of every line side by side. See [CONTRIBUTING.md](CONTRIBUTING.md) for what a new tool needs.

## Limits

- The Arabic wording of the safeguards is there to help the reader. The reference for the text is what CIS publishes.
- A tool is listed because it is a reasonable first try, not because it was assessed. Read its license and test it before you rely on it.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

CIS Controls Platform is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). When a tool is abandoned or turns commercial the page changes, and so does every exercise in the book that needs it. It adds:

- Practical advice on putting the 18 controls in place (chapter 5, Principles of Security Engineering and Risk)
- Tools for logs, intrusion detection and network monitoring (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- Free tools for a learner’s own laboratory, arranged by control (chapter 21, People, Culture and Workforce)

The [About page](https://siteq8.github.io/cis-controls-platform/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

مرجع بالعربية والإنجليزية يشرح ما يطلبه كل ضابط من ضوابط CIS، ويضع أمامه أدوات مجانية تبدأ بها ونصائح للتطبيق.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

إذا توقف تطوير أداة أو صارت تجارية تغيرت الصفحة، وتغير معها كل تمرين في الكتاب يحتاج إلى تلك الأداة.

- نصائح قصيرة لتطبيق كل ضابط من الضوابط الثمانية عشر (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- أدوات السجلات وكشف التسلل ومراقبة الشبكة (الفصل 14، مراقبة الأمن والعمليات الأمنية)
- أدوات مجانية يبني بها المتعلم مختبره المنزلي، مرتبة بحسب الضوابط (الفصل 19، المسيرة المهنية في أمن المعلومات)

في [صفحة عن الأداة](https://siteq8.github.io/cis-controls-platform/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

The code is under the MIT License, see [LICENSE](LICENSE). The names and texts of the controls are the work of the Center for Internet Security, published under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). This project is independent and is not affiliated with CIS or endorsed by it.
