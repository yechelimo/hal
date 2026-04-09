// 简单的交互功能

// 移动设备导航菜单切换
const menuButton = document.querySelector('div.md\\:hidden button');
if (menuButton) {
    menuButton.addEventListener('click', function() {
        const navContainer = menuButton.closest('div');
        const navLinks = navContainer.nextElementSibling;
        if (navLinks) {
            navLinks.classList.toggle('hidden');
            navLinks.classList.toggle('flex');
            navLinks.classList.toggle('flex-col');
            navLinks.classList.toggle('absolute');
            navLinks.classList.toggle('top-full');
            navLinks.classList.toggle('left-0');
            navLinks.classList.toggle('w-full');
            navLinks.classList.toggle('bg-blue-800');
            navLinks.classList.toggle('p-4');
            navLinks.classList.toggle('shadow-md');
        }
    });
}

// 平滑滚动到课程列表
const courseLink = document.querySelector('a[href="#courses"]');
if (courseLink) {
    courseLink.addEventListener('click', function(e) {
        e.preventDefault();
        const coursesSection = document.getElementById('courses');
        if (coursesSection) {
            coursesSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// 课程卡片悬停效果增强
const courseCards = document.querySelectorAll('.course-card');
courseCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});