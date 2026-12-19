---
layout: homepage
---

<!-- 导航标签页 -->
<nav class="page-tabs">
  <button class="tab-button active" data-tab="about">About Me</button>
  <button class="tab-button" data-tab="research">Research</button>
  <button class="tab-button" data-tab="professional">Academic Services</button>
</nav>

<!-- About Me 内容 -->
<div id="about-tab" class="tab-content active">

<div class="two-column-layout">
<div class="left-column" markdown="1">
  
I am a **Ph.D. candidate** in the School of Computer Science at the University of Birmingham, UK. I am fortunate to be advised by [Prof. Eyal Ofek @ UoB](https://eyalofek.org/), [Prof. Aleš Leonardis @ UoB](https://www.birmingham.ac.uk/staff/profiles/computer-science/academic-staff/leonardis-ales), and [Prof. Jianbo Jiao @ UoB](https://jianbojiao.com/).

I completed my master's degree under the supervision of [Prof. Qingmin Liao](https://dl.acm.org/do/10.1145/contrib-81331498323/full/). 

<div class="experience-section">
  
  <h3>Experience</h3>
  <div class="experience-grid">
     <div class="experience-item">
      <img src="./assets/logo/Beijing_Jiaotong_University.png" alt="BJTU logo">
      <div class="experience-role">B.Eng. in Electronic Engineering</div>
      <div class="experience-org">Beijing Jiaotong University</div>
      <div class="experience-time">2014 - 2018</div>
    </div>
    <div class="experience-item">
      <img src="./assets/logo/Tsinghua_University_Logo.png" alt="Tsinghua logo">
      <div class="experience-role">M.Eng. in Electronic Engineering</div>
      <div class="experience-org">Tsinghua University</div>
      <div class="experience-time">2018 - 2021</div>
    </div>
    <div class="experience-item">
      <img src="./assets/logo/Hong_Kong_University_of_Science_and_Technology_symbol.svg" alt="HKUSTGZ logo">
      <div class="experience-role">Ph.D. in Artificial Intelligence Trust</div>
      <div class="experience-org">HKUST(GZ)</div>
      <div class="experience-time">2022 - 2024</div>
    </div>
    <div class="experience-item">
      <img src="./assets/logo/University_of_Birmingham.svg" alt="UoB logo">
      <div class="experience-role">Ph.D. in Computer Science</div>
      <div class="experience-org">University of Birmingham</div>
      <div class="experience-time">2024.09 - Present</div>
    </div>
  </div>
</div>

<div class="experience-section">
  
  <h3>Industry</h3>
  <div class="experience-grid">
     <div class="experience-item">
      <img src="./assets/logo/pingan.jpg" alt="PINGAN logo">
      <div class="experience-role">Research Intern</div>
      <div class="experience-org">PING AN Technology</div>
      <div class="experience-time">2020.03 - 2021.01</div>
    </div>
    <div class="experience-item">
      <img src="./assets/logo/huawei.png" alt="HUAWEI logo">
      <div class="experience-role">Software Engineer</div>
      <div class="experience-org">Huawei Technology</div>
      <div class="experience-time">2021.07 - 2022.03</div>
    </div>
    <div class="experience-item">
      <img src="./assets/logo/tencent.png" alt="Tencent logo">
      <div class="experience-role">Research Intern</div>
      <div class="experience-org">Tencent</div>
      <div class="experience-time">2022.05 - 2023.02</div>
    </div>
  </div>
</div>

<div class="scholar-banner">
  <a href="https://scholar.google.com/citations?user=QNlF0DsAAAAJ&hl=en" target="_blank">
    <i class="ai ai-google-scholar" style="font-size:1.2em; color:#4285F4;"></i>
    <span class="scholar-text">Google Scholar</span>
    <span class="scholar-divider">|</span>
    <span id="scholar-citations">Citations</span>
  </a>
</div>
<script type="application/json" id="scholar-at-build">{% include_relative assets/scholar.json %}</script>
<script>
  {
    const badge = document.getElementById('scholar-citations');
    function showCitations(data) {
      if (typeof data.message === 'string' && /^[0-9]+$/.test(data.message)) {
        badge.textContent = data.message + ' citations';
      }
    }
    showCitations(JSON.parse(document.getElementById('scholar-at-build').textContent));
    fetch('https://raw.githubusercontent.com/haoai-1997/haoai-1997.github.io/main/assets/scholar.json', { cache: 'no-cache' })
      .then(response => {
        if (!response.ok) throw new Error('Citation data unavailable');
        return response.json();
      })
      .then(showCitations)
      .catch(() => { /* Keep the citation count from the last site build. */ });
  }
</script>

<div class="featured-projects">
<h3>Featured Open-Source Projects</h3>
<div class="gh-cards-grid">

<div class="gh-repo-card">
  <div class="gh-repo-name">
    <svg class="gh-repo-icon" viewBox="0 0 16 16" width="16" height="16"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" fill="currentColor"></path></svg>
    <a href="https://github.com/haoai-1997/AiM" target="_blank">haoai-1997 / <strong> AiM </strong></a>
  </div>
  <p class="gh-repo-desc">Articulation in Motion: Prior-free Part Mobility Analysis for Articulated Objects By Dynamic-Static Disentanglement</p>
  <div class="gh-repo-meta">
    <span class="gh-repo-lang"><span class="gh-lang-dot" style="background-color: #3572A5;"></span>Python</span>
  </div>
</div>

<div class="gh-repo-card">
  <div class="gh-repo-name">
    <svg class="gh-repo-icon" viewBox="0 0 16 16" width="16" height="16"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" fill="currentColor"></path></svg>
    <a href="https://github.com/haoai-1997/Elite360D" target="_blank">haoai-1997 / <strong> Elite360D </strong></a>
  </div>
  <p class="gh-repo-desc"> Elite360D: Towards Efficient 360 Depth Estimation via Semantic- and Distance-Aware Bi-Projection Fusion.</p>
  <div class="gh-repo-meta">
    <span class="gh-repo-lang"><span class="gh-lang-dot" style="background-color: #3572A5;"></span>Python</span>
  </div>
</div>

<div class="gh-repo-card">
  <div class="gh-repo-name">
    <svg class="gh-repo-icon" viewBox="0 0 16 16" width="16" height="16"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" fill="currentColor"></path></svg>
    <a href="https://github.com/haoai-1997/Deep-learning-Survey-for-Omnidirectional-vision" target="_blank">haoai-1997 / <strong>Awesome-Omnidirectional-Vision</strong></a>
  </div>
  <p class="gh-repo-desc">A Survey of Representation Learning, Optimization Strategies, and Applications for Omnidirectional Vision.</p>
  <div class="gh-repo-meta">
    <span class="gh-repo-lang"><span class="gh-lang-dot" style="background-color: #e34c26;"></span>Markdown</span>
    <span class="gh-repo-stat"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" fill="currentColor"></path></svg><img src="https://img.shields.io/github/stars/haoai-1997/Deep-learning-Survey-for-Omnidirectional-vision?style=flat&label=stars&color=brightgreen" alt="stars"></span>
  </div>
</div>

<div class="gh-repo-card">
  <div class="gh-repo-name">
    <svg class="gh-repo-icon" viewBox="0 0 16 16" width="16" height="16"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" fill="currentColor"></path></svg>
    <a href="https://github.com/haoai-1997/HRDFuse" target="_blank">haoai-1997 / <strong>HRDFuse</strong></a>
  </div>
  <p class="gh-repo-desc">HRDFuse: Monocular 360deg depth estimation by collaboratively learning holistic-with-regional depth distributions.</p>
  <div class="gh-repo-meta">
        <span class="gh-repo-lang"><span class="gh-lang-dot" style="background-color: #3572A5;"></span>Python</span>
  </div>
</div>

</div>
</div>

</div>

<div class="right-column" markdown="1">

## News

<div class="news-container">
{% capture news_content %}{% include_relative _includes/news.md %}{% endcapture %}
{{ news_content | markdownify }}
</div>

</div>
</div>

</div>

<!-- Research 内容 -->
<div id="research-tab" class="tab-content" markdown="1">

I previously spent two years pursuing a PhD at HKUST(GZ), where my research centered on 360 image-based scene understanding and image processing:

<details class="research-direction">
  <summary><strong>360 Vision</strong> <span class="expand-hint">(click to expand)</span></summary>
  <div class="research-timeline-container">
    <div class="research-timeline-item">
      <a href="https://openaccess.thecvf.com/content/CVPR2023/papers/Ai_HRDFuse_Monocular_360deg_Depth_Estimation_by_Collaboratively_Learning_Holistic-With-Regional_Depth_CVPR_2023_paper.pdf"><strong>HRDFuse</strong></a>
      <span class="research-venue">CVPR 2023</span>
    </div>
    <span class="timeline-arrow">→</span>
    <div class="research-timeline-item">
      <a href="https://openaccess.thecvf.com/content/ICCV2023/papers/Cao_OmniZoomer_Learning_to_Move_and_Zoom_in_on_Sphere_at_ICCV_2023_paper.pdf"><strong>OmniZoomer</strong></a>
      <span class="research-venue">ICCV 2023</span>
    </div>
    <span class="timeline-arrow">→</span>
    <div class="research-timeline-item">
      <a href="https://openaccess.thecvf.com/content/CVPR2024/papers/Ai_Elite360D_Towards_Efficient_360_Depth_Estimation_via_Semantic-_and_Distance-Aware_CVPR_2024_paper.pdf"><strong>Elite360D</strong></a>
      <span class="research-venue">CVPR 2024</span>
    </div>
    <!-- <span class="timeline-arrow">→</span>
    <div class="research-timeline-item">
      <a href="https://ieeexplore.ieee.org/abstract/document/10458312"><strong>Dream360</strong></a>
      <span class="research-venue">IEEE TVCG</span>
    </div> -->
    <span class="timeline-arrow">→</span>
    <div class="research-timeline-item">
      <a href="https://openaccess.thecvf.com/content/CVPR2025/papers/Cao_PanDA_Towards_Panoramic_Depth_Anything_with_Unlabeled_Panoramas_and_Mobius_CVPR_2025_paper.pdf"><strong>PANDA</strong></a>
      <span class="research-venue">CVPR 2025</span>
    </div>
    <span class="timeline-arrow">→</span>
    <div class="research-timeline-item">
      <a href="https://ieeexplore.ieee.org/abstract/document/10974579"><strong>CUBE360</strong></a>
      <span class="research-venue">RAL 2025</span>
    </div>
    <span class="timeline-arrow">→</span>
    <div class="research-timeline-item">
      <a href="https://link.springer.com/article/10.1007/s11263-025-02391-w"><strong>Survey of 360 vision</strong></a>
      <span class="research-venue">IJCV 2025</span>
    </div>
    <span class="timeline-arrow">→</span>
    <div class="research-timeline-item">
      <a href="https://proceedings.neurips.cc/paper_files/paper/2025/file/45c361d4117d598d4bb6568b407e9ac9-Paper-Conference.pdf"><strong>ST2360D</strong></a>
      <span class="research-venue">NeurIPS 2025</span>
    </div>
  </div>
</details>

During my current PhD study at the University of Birmingham, I focus more on human-centered interactive reconstruction of the physical world.

<details class="research-direction">
  <summary><strong>Interactive Physical World Reconstruction</strong> <span class="expand-hint">(click to expand)</span></summary>
  <div class="research-timeline-container">
    <div class="research-timeline-item">
      <a href="https://openreview.net/pdf?id=mvKM40zDyn"><strong>AiM</strong></a>
      <span class="research-venue">ICLR 2026</span>
    </div>
    <span class="timeline-arrow">→</span>
    <div class="research-timeline-item">
      <a href="https://haoai-1997.github.io/GaU-SLAM/"><strong>GaU-SLAM</strong></a>
      <span class="research-venue">3DV 2027</span>
    </div>
  </div>
</details>
</div>

 
<!-- Professional & Academic Services 内容 -->
<div id="professional-tab" class="tab-content" markdown="1">

<div class="service-card" markdown="1">

If you are interested at my research field, please feel free to contact me. **Any discussion and collaboration are welcome.**
</div>

### Academic Services

<div class="service-card" markdown="1">

{% include_relative _includes/services.md %}

</div>

</div>

<!-- 标签页切换JavaScript -->
<script>
document.addEventListener('DOMContentLoaded', function() {
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');
      
      // 移除所有active类
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      // 添加active类到当前标签
      this.classList.add('active');
      document.getElementById(targetTab + '-tab').classList.add('active');
    });
  });
});
</script>
