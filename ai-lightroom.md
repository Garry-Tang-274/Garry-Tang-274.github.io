---
layout: default
title: AI Lightroom | Tang Zhi
permalink: /ai-lightroom/
description: A Windows photo editor with manual controls and optional AI editing suggestions.
---

<link rel="stylesheet" href="{{ '/assets/css/portfolio.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/portfolio-media.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/home.css' | relative_url }}">

<div class="page-shell">
  <section class="page-hero">
    <p class="page-kicker">WINDOWS · 1.3.0</p>
    <h1>AI Lightroom</h1>
    <p class="lead-cn">Compare four local looks on the same frame. Drag Amount to see how much of the original colour you want to keep, then save the settings as a recipe.</p>
    <p class="zh-secondary">同一张照片试四种本地调色。拖动「力度」，决定保留多少原来的色彩，再把参数存成配方。</p>
    <div class="page-actions">
      <a class="button primary" href="https://github.com/Garry-Tang-274/AI-Lightroom/releases/latest">Windows download · 下载 ↗</a>
      <a class="button secondary" href="https://github.com/Garry-Tang-274/AI-Lightroom" target="_blank" rel="noopener">GitHub repository ↗</a>
      <a class="button secondary" href="{{ '/' | relative_url }}">Home</a>
      <a class="button secondary" href="{{ '/photography' | relative_url }}">Photography</a>
    </div>
  </section>

  <section class="cv-section">
    <h2>Before the next edit · 动手微调之前</h2>
    <p>Try Amount at 0% and 100% before moving another control. Press C to compare both sides and J to check clipping. Editing by hand or switching frames ends the temporary slider.</p>
    <p class="zh-secondary">先把力度拖到 0% 和 100% 比较。按 C 看左右对比，按 J 检查溢出。继续手动修改或换片后，这次的力度条会收起。</p>
  </section>

  <section class="cv-section">
    <h2>One evening, three frames · 同一场日落，三张照片</h2>
    <p>A grading recipe replaces exposure but leaves the destination photo’s geometry, masks and watermark in place. Apply the recipe first, then adjust each image. <a href="https://github.com/Garry-Tang-274/AI-Lightroom/blob/main/docs/EDITING_WORKFLOWS.md">Follow the sunset example ↗</a></p>
    <p class="zh-secondary">配方会覆盖曝光值，保留目标照片的几何校正、蒙版和水印。先套配方，再逐张调光。<a href="https://github.com/Garry-Tang-274/AI-Lightroom/blob/main/docs/EDITING_WORKFLOWS.md">查看组图示例 ↗</a></p>
    <p>Exports keep photographic EXIF by default. To omit GPS data, disable this option before exporting a new copy.</p>
    <p class="zh-secondary">导出默认保留拍摄信息。分享前如果不想保留 GPS 定位，请关闭导出 EXIF 选项，重新导出。</p>
  </section>

  <section class="cv-section">
    <h2>Manual and text-guided edits · 手动与文字调色</h2>
    <p>AI suggestions use the same settings as the manual controls. You can adjust or undo them, compare the result with the original, and export a new file. The original photograph stays unchanged.</p>
    <p class="zh-secondary">AI 建议的参数和手动操作使用同一套控件，可以继续调整、撤销，或与原图对比。编辑完成后导出新文件，原始照片保留。</p>
  </section>

  <section class="cv-section">
    <h2>Features · 功能</h2>
    <ul>
      <li>Non-destructive Basic adjustments, HSL, RGB/channel curves, colour grading, masks, brush masks, and watermark layers.</li>
      <li>Before/after, undo/redo, histogram, zoom, full-resolution JPG/PNG export, and crash-recovery sessions.</li>
      <li>Optional AI connections: JarvisArt Local GGUF, Gemini, OpenAI, Qwen / DashScope, DeepSeek text adjustments, and custom OpenAI-compatible APIs.</li>
      <li>Local manual editing works without an AI account or API key.</li>
    </ul>
    <p class="zh-secondary">支持基础调色、HSL、曲线、蒙版、水印、历史记录和全分辨率导出。AI 可连接本地或云端模型；手动编辑不需要 AI 账号或 API 密钥。</p>
  </section>

  <p class="privacy-note">An independent project, not affiliated with or endorsed by Adobe. · 独立开发项目，与 Adobe 无隶属或背书关系。</p>
</div>
