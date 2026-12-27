---
title: "Logic 两个 comp 重叠可以直接 Join 合并"
date: "2026-12-27"
slug: "2026-12-27-Logic-两个-comp-重叠可以直接-Join-合并"
images: []
---
在 Logic 里分段录音或补录时，经常会遇到一个情况：前一个 comp（Take Folder）里有几条 take 录长了，伸进了后一个 comp 的范围里。两个 comp 叠在一起后，不仅交界处衔接不自然，Quick Swipe Comping 也没法跨着操作。

之前遇到类似情况一直没回过弯来，今天试了一下，其实选中这两个 Take Folder 直接执行 **Join**（`Command + J`）就行。

Logic 会把它们直接合并成一个更大的 Take Folder，里面原本的 takes 都会保留。合成一个大 Folder 之后，就可以直接跨原来的交界处用 Quick Swipe Comping 划选了，切换点也会自动带上交叉淡化。

顺带记两个相关的细节：

- 如果合并后接缝处听起来还是有点生硬，可以在 `Settings → Audio → Editing` 里微调一下 **Crossfades for Merge and Take Comping** 的时长。
- 如果前后两段需要**真正重叠发声**（比如前一句尾音或吉他延音直接叠进下一句开头），同一个 Take Folder 内部做不到，还是得 `Command + D` 复制一条同设置的轨道，按住 `Shift` 把后一段垂直拖到新轨上各自处理。
