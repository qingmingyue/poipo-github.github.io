// 1. 导航悬浮高亮（匹配官网交互）
window.onload = function() {
    // 轮播图自动切换（官网TOPCARES轮播，3秒切换）
    const dots = document.querySelectorAll('.dot');
    let currentDot = 0;
    setInterval(() => {
        dots[currentDot].classList.remove('active');
        currentDot = (currentDot + 1) % dots.length;
        dots[currentDot].classList.add('active');
    }, 3000);

    // 轮播点点击切换
    dots.forEach((dot, index) => {
        dot.onclick = function() {
            dots[currentDot].classList.remove('active');
            currentDot = index;
            dots[currentDot].classList.add('active');
        };
    });

    // 校园新闻列表鼠标悬浮效果（官网同款，文字变色+背景浅灰）
    const newsItems = document.querySelectorAll('.news-item');
    newsItems.forEach(item => {
        item.onmouseenter = function() {
            this.style.backgroundColor = '#f9f9f9';
            this.style.padding: '5px';
            this.style.borderRadius: '4px';
        };
        item.onmouseleave = function() {
            this.style.backgroundColor = '';
            this.style.padding = '';
            this.style.borderRadius = '';
        };
    });

    // 通知公告/媒体聚焦列表悬浮下划线
    const noticeLinks = document.querySelectorAll('.notice-list li a, .media-list li a');
    noticeLinks.forEach(link => {
        link.onmouseenter = function() {
            this.style.textDecoration = 'underline';
        };
        link.onmouseleave = function() {
            this.style.textDecoration = 'none';
        };
    });
};