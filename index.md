---
layout: default
title: Tang Zhi · 唐直
---

<link rel="stylesheet" href="{{ '/assets/css/portfolio.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/portfolio-media.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/portfolio-fullbleed.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/home.css' | relative_url }}">

<div class="home-shell">
  <section class="home-hero">
    <div class="home-hero-copy">
      <p class="home-kicker">PERSONAL WEBSITE · 个人网站</p>
      <h1>Tang Zhi <span>唐直</span></h1>
      <p class="home-lead">Biomedical Informatics undergraduate. I work on TCR sequence analysis, build small tools, and take a lot of photographs.</p>
      <p class="zh-secondary">生物医学信息学本科生。平时做 TCR 序列分析，也写工具、拍照，顺手把值得留下的东西放在这里。</p>
      <div class="home-actions">
        <a class="button primary" href="/projects/">Selected work · 作品选</a>
        <a class="button secondary" href="#rooms">Explore the site</a>
        <a class="button secondary" href="{{ '/notes' | relative_url }}">Notes · 随笔</a>
      </div>
    </div>
    <figure class="home-hero-photo">
      <a href="{{ '/assets/photography/hero-rock-silhouette.webp?v=20260806-hq' | relative_url }}" target="_blank" rel="noopener">
        <img src="{{ '/assets/photography/gallery/photo-861ac5912ac5d4f9-1600.webp' | relative_url }}" alt="A figure standing between rock formations in Xinjiang" width="2048" height="944" fetchpriority="high" decoding="async">
      </a>
    </figure>
  </section>

  <section class="home-intro">
    <div>
      <p class="home-kicker">ABOUT</p>
      <h2>What I am working on</h2>
      <p class="zh-secondary">目前在做什么</p>
    </div>
    <div class="home-intro-copy">
      <p>Most of my research time is going into TCR alpha–beta pairing. I spend a lot of it cleaning data, setting up fair comparisons, and checking whether a model is learning pairing information or something easier.</p>
      <p class="zh-secondary">现在主要做 TCR α–β 链配对。很多时间其实花在清数据、做对照和排查泄漏上，而不只是训练模型。</p>
    </div>
  </section>

  <section class="home-section" id="current-build">
    <div class="home-section-head">
      <div><p class="home-kicker">PROJECTS · 项目</p><h2>Selected work</h2></div>
      <a class="text-link" href="/projects/">All projects · 全部项目 →</a>
    </div>
    <div class="room-grid">
      <a class="room-card" href="/paper-reading-kit/">
        <span>01</span><div><small>BROWSER · READING</small><h3>读页 · Paper Reading Kit</h3><p>A spam filter gets 91 out of 100 decisions right and still misses eight of the ten spam messages. Move the threshold to see why.</p><p class="zh-secondary">准确率有 91%，为什么还漏掉八成垃圾邮件？试着拖动阈值，看一百封邮件如何重新分组。</p></div><b>Read the note ↗</b>
      </a>
      <a class="room-card" href="/light-between-gallery/">
        <span>02</span><div><small>BROWSER · PHOTOGRAPHY</small><h3>光隙 · Light Between</h3><p>I wanted to see what a portrait, a skyline and an aerial photograph would look like hanging in the same room.</p><p class="zh-secondary">我想看看，把一张人像、一幅城市全景和一张航拍挂在同一个房间里，会是什么样子。</p></div><b>Enter the gallery ↗</b>
      </a>
      <a class="room-card" href="{{ '/ai-lightroom/' | relative_url }}">
        <span>03</span><div><small>WINDOWS · PHOTOGRAPHY</small><h3>AI Lightroom</h3><p>I built a Windows editor for working through a shoot. Save a colour recipe once, then adjust exposure and masks for each frame.</p><p class="zh-secondary">我写的 Windows 照片编辑器。先把一组照片的色调存成配方，再逐张看曝光、调蒙版。</p></div><b>Open project page ↗</b>
      </a>
      <a class="room-card" href="/battlefield-web-fps-prototype/sortie/">
        <span>04</span><div><small>BROWSER · GAME</small><h3>群岛前线 · Archipelago Frontline</h3><p>A single-player game with AI teams. Start 42 metres above a power station, or take a catamaran up the west channel. Play with a mouse and keyboard.</p><p class="zh-secondary">单人键鼠游戏。可以从电站上方 42 米处跳伞，也可以开双体艇走西航道。先挑一种开局，再到电脑上玩。</p></div><b>Choose a start ↗</b>
      </a>
      <a class="room-card" href="https://github.com/Garry-Tang-274/FieldSQL-Android/releases/latest">
        <span>05</span><div><small>ANDROID · DATABASES</small><h3>FieldSQL</h3><p>A SQL workbench for a phone or tablet. Start with six coffee orders and work out why the city that sold more cups took in less money.</p><p class="zh-secondary">手机和平板上的 SQL 工作台。内置示例库只有六笔咖啡订单：上海多卖了三杯，销售额为什么反而低了？</p></div><b>Get the Android app ↗</b>
      </a>
      <a class="room-card" href="/today-task-board/">
        <span>06</span><div><small>OFFLINE · SINGLE FILE</small><h3>一页 · Today Task Board</h3><p>One HTML file for my daily list. Search notes as well as titles, and see which tasks an old backup would change before merging it.</p><p class="zh-secondary">用一个 HTML 文件记下每天的事。标题和备注都能搜，合并旧备份前，还能看见哪些任务会被改动。</p></div><b>Open the board ↗</b>
      </a>
    </div>
  </section>

  <section class="home-section">
    <div class="home-section-head">
      <div><p class="home-kicker">TOOLS &amp; NOTES</p><h2>Tools and working notes · 工具和笔记</h2></div>
    </div>
    <div class="room-grid">
      <a class="room-card" href="https://github.com/Garry-Tang-274/Blackboard-AutoSync">
        <span>01</span><div><small>WINDOWS</small><h3>Blackboard AutoSync</h3><p>Download course files with version history and an optional three-day study queue.</p><p class="zh-secondary">保留课件旧版，按需整理今天及后两天的资料。</p></div><b>GitHub ↗</b>
      </a>
      <a class="room-card" href="/toybox/">
        <span>02</span><div><small>BROWSER</small><h3>怪玩具盒 · Toybox</h3><p>Eighteen small games, drawing tools, puzzles and simulations in one page.</p><p class="zh-secondary">十八个网页小实验。</p></div><b>Open Toybox ↗</b>
      </a>
      <a class="room-card" href="https://github.com/Garry-Tang-274/bioinformatics-paper-reading-workflow">
        <span>03</span><div><small>RESEARCH</small><h3>Paper Reading Workflow</h3><p>See two models trade places on the same fourteen predictions.</p><p class="zh-secondary">用十四条固定预测比较两种平均方法。</p></div><b>GitHub ↗</b>
      </a>
      <a class="room-card" href="https://github.com/Garry-Tang-274/windows-remote-research-playbook">
        <span>04</span><div><small>WINDOWS</small><h3>Remote Research Playbook</h3><p>Troubleshooting notes on SSH, routing and a browser test that trapped the cursor.</p><p class="zh-secondary">整理远程连接、路由和一次鼠标受限的排查记录。</p></div><b>GitHub ↗</b>
      </a>
      <a class="room-card" href="https://github.com/Garry-Tang-274/student-calendar-coordinator">
        <span>05</span><div><small>COURSEWORK</small><h3>Calendar Coordinator</h3><p>Which single occurrence changes when a weekly class moves?</p><p class="zh-secondary">用一周的例子核对改期、取消和重复提醒。</p></div><b>GitHub ↗</b>
      </a>
      <a class="room-card" href="/projects/#notes">
        <span>06</span><div><small>MORE</small><h3>OneDrive &amp; WeChat</h3><p>A OneDrive setup card and a local reader for Windows.</p><p class="zh-secondary">OneDrive 接入指令卡和 Windows 微信本地阅读工具。</p></div><b>See tools ↗</b>
      </a>
    </div>
  </section>

  <section id="rooms" class="home-section">
    <div class="home-section-head">
      <div><p class="home-kicker">EXPLORE</p><h2>On this site · 网站内容</h2></div>
    </div>
    <div class="room-grid">
      <a class="room-card room-photo" href="{{ '/photography' | relative_url }}">
        <span>01</span><div><small>PHOTOGRAPHY</small><h3>Photography · 摄影</h3><p>Street scenes, people, landscapes, architecture, and aerial work.</p></div><b>Open gallery ↗</b>
      </a>
      <a class="room-card" href="{{ '/music' | relative_url }}">
        <span>02</span><div><small>MUSIC</small><h3>Music · 音乐</h3><p>Rock, folk, country, and Chinese indie.</p></div><b>Open music page ↗</b>
      </a>
      <a class="room-card" href="{{ '/games' | relative_url }}">
        <span>03</span><div><small>GAMES</small><h3>Games · 游戏</h3><p>Steam library and game reviews.</p></div><b>Open game library ↗</b>
      </a>
      <a class="room-card" href="{{ '/cv' | relative_url }}">
        <span>04</span><div><small>RESEARCH</small><h3>Research & CV · 科研</h3><p>Computational immunology, TCR analysis, public projects, and academic experience.</p></div><b>Open CV ↗</b>
      </a>
      <a class="room-card" href="{{ '/notes' | relative_url }}">
        <span>05</span><div><small>NOTES</small><h3>Notes & Journal · 随笔</h3><p>Photography, travel, games, films, and everyday life.</p></div><b>Open notes ↗</b>
      </a>
    </div>
  </section>

  <section class="home-section home-panorama-section">
    <a class="home-panorama" href="{{ '/assets/photography/featured/hangzhou-qianjiang-panorama-2026-original.jpg?v=20260812-original' | relative_url }}" target="_blank" rel="noopener">
      <img src="{{ '/assets/photography/gallery/photo-3953d6e4858d3e71-1600.webp' | relative_url }}" alt="Qianjiang Century City panorama in Hangzhou" width="21494" height="3663" loading="lazy" decoding="async">
    </a>
  </section>

  <section class="home-section">
    <div class="home-section-head">
      <div><p class="home-kicker">SELECTED PHOTOGRAPHY</p><h2>Selected photographs · 摄影精选</h2></div>
    </div>
    <div class="home-gallery">
      {% for photo in site.data.home_gallery %}
        {% unless photo.visible == false %}
        <figure class="home-gallery-item {{ photo.size | default: 'standard' }}">
          <a href="{{ photo.original | default: photo.image | relative_url }}" target="_blank" rel="noopener">
            <img src="{{ photo.image | relative_url }}" alt="{{ photo.alt | escape }}" width="{{ photo.width }}" height="{{ photo.height }}" loading="lazy" decoding="async">
          </a>
        </figure>
        {% endunless %}
      {% endfor %}
    </div>
    <div class="home-gallery-actions">
      <a class="button secondary" href="{{ '/photography' | relative_url }}">Full photography page</a>
      <a class="button secondary" href="{{ '/manage' | relative_url }}">Manage photos · 图片管理</a>
    </div>
  </section>

  <section class="home-section latest-notes">
    <div class="home-section-head">
      <div><p class="home-kicker">RECENT NOTES</p><h2>Recent notes · 最近记录</h2></div>
    </div>
    <div class="note-preview-grid">
      {% for post in site.posts limit:3 %}
      <a class="note-preview" href="{{ post.url | relative_url }}">
        <div><span>{{ post.category | default: 'Note' }}</span></div>
        <h3>{{ post.title }}</h3>
        <p>{{ post.excerpt | strip_html | truncate: 120 }}</p>
      </a>
      {% endfor %}
    </div>
    <a class="text-link" href="{{ '/notes' | relative_url }}">View all notes →</a>
  </section>

</div>
