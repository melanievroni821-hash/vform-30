# VFORM 5 · 第三方数据与图形许可

## 动作文字索引

选用 [hasaneyldrm/exercises-dataset 的历史文字档案](https://github.com/hasaneyldrm/exercises-dataset/tree/main/legacy)，仅使用 MIT 许可的 legacy/exercises.json。来源文件 SHA-256 为 6aa7ce4464c567cc2ac26f5863b5b105a2eac07518469676dac7253ca8a34693。使用原条目编号、名称、主要肌肉和器械，VFORM 补充中文检索名及另行编写的练习要点，未引入档案的自动翻译步骤。没有引入该库的新媒体、图片、动画、索引模板或其他非 MIT 内容。[上游许可](https://github.com/hasaneyldrm/exercises-dataset/blob/main/LICENSE)

```
MIT License

Scope: Applies solely to scripts/, index.html, setup.html, legacy/exercises.json,
legacy/README.md, README.md, NOTICE.md, .gitattributes, and .gitignore. Does
not cover data/, legacy/crosswalk.json, videos/, images/, or previews/.

Copyright (c) 2026 Hasan Emir Yıldırım
Copyright (c) 2026 MoveKit (adapted browser and setup templates in index.html and setup.html)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation and data files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 人体肌肉分区

从 [MuscleMap](https://github.com/melihcolpan/MuscleMap/tree/d53ddf4d480b65979f1008b203e6b6eda0e67e54/Sources/MuscleMap/Data) 的 MaleFrontPaths.swift 与 MaleBackPaths.swift 转换矢量轮廓。配色、过滤、交互和组数统计由 VFORM 实现。

```
MIT License

Copyright (c) 2026 Melih Colpan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 项目参考

参考 [openGym](https://github.com/DuarteSantos8/openGym) 的动作检索、器械筛选与组间记录思路。已核对[分项许可](https://github.com/DuarteSantos8/openGym/blob/main/NOTICE.md)。VFORM 未收录 openGym 的 AGPL 程序、社区说明、翻译或 Gym visual 受限素材。训练封面为 VFORM 原创 AI 视觉，仅用于界面。教学视频与示意素材来源另见 README。
