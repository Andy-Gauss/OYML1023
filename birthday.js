// 页面切换函数
function showPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.container').forEach(page => {
        page.classList.add('hidden');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
        
        // 滚动到顶部
        window.scrollTo(0, 0);
        
        // 根据页面ID改变背景色
        if (pageId === 'page2') {
            document.body.style.backgroundColor = '#fff0f9';
        } else if (pageId === 'page3') {
            document.body.style.backgroundColor = '#f9f0ff';
        } else if (pageId === 'page4') {
            document.body.style.backgroundColor = '#f0fff9';
        } else {
            document.body.style.backgroundColor = '#fff0f6';
        }
        
        // 如果是最后一页，显示彩带效果
        if (pageId === 'page4') {
            createConfetti();
        }
    }
}

// 返回功能
function goBack() {
    const currentPage = document.querySelector('.container:not(.hidden)').id;
    if (currentPage === 'page2') {
        showPage('page1');
    } else if (currentPage === 'page3') {
        showPage('page2');
    } else if (currentPage === 'page4') {
        showPage('page3');
    }
}

// 彩带效果
function createConfetti() {
    const colors = ['#ff6b9d', '#ff4d8d', '#ffd166', '#7afcff', '#ff7eb9'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.animationDuration = Math.random() * 2 + 2 + 's';
            document.body.appendChild(confetti);
            
            // 动画结束后移除元素
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 100);
    }
}

// 初始化：确保只显示第一页
document.addEventListener('DOMContentLoaded', () => {
    showPage('page1');
});
