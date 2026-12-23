# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> CIS Controls Platform

<!-- film -->
![Ten seconds of the platform: a word in the search leaves three controls, and the seventh opens on its tools with a note beside each](docs/about/flow.gif)

What each CIS Control asks for, and the free tools to start with.

**[Open it](https://siteq8.github.io/cis-controls-platform/)** | [How it works](https://siteq8.github.io/cis-controls-platform/about/) | [بالعربية](#بالعربية)
<!-- /film -->

A reference for the 18 CIS Controls of version 8.1, in English and Arabic. For each control it says what is asked, lists the first five safeguards, sets free tools beside them and gives four pieces of advice.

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
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Chapter 4 of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), sends an organization that needs to know what to do first to the CIS Controls. This platform carries on from there.

CIS Controls Platform is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من المنصة: كلمة في البحث تبقي خمسة ضوابط، ثم ينفتح السابع على أدواته وملاحظة أمام كل أداة](docs/about/flow-ar.gif)

ما يطلبه كل ضابط من ضوابط CIS، والأدوات المجانية التي تبدأ بها.

**[افتحها](https://siteq8.github.io/cis-controls-platform/)** | [شرحها](https://siteq8.github.io/cis-controls-platform/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

يشرح الفصل التاسع عشر من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) كيف يبني الطالب مختبرا في بيته بحاسوب واحد وبرمجيات مجانية، ومن هذه المنصة يختار ما يجربه فيه.

&rlm;CIS Controls Platform من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

The code is under the MIT License, see [LICENSE](LICENSE). The names and texts of the controls are the work of the Center for Internet Security, published under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). This project is independent and is not affiliated with CIS or endorsed by it.
