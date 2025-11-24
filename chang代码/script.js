// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSwiper();
    initAIChat();
    initScrollEffects();
});

// 导航栏功能
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('mainNav');
    
    // 平滑滚动
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 70;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // 更新活动状态
                    navLinks.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
    });
    
    // 滚动时更新导航栏样式和活动状态
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        // 更新活动导航项
        updateActiveNav();
    });
    
    // 根据滚动位置更新活动导航
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// 初始化Swiper轮播
function initSwiper() {
    const swiper = new Swiper('.gallery-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });
}

// AI对话功能
function initAIChat() {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');
    const quickReplies = document.querySelectorAll('.quick-reply-btn');
    const knowledgeBase = [
        {
            keywords: ['核心', '服务', '业务', '做什么'],
            answer: '嘉兴卓艺提供四大板块服务：<br>① 品牌活动策划与整合执行<br>② 文化IP共创与展览运营<br>③ 视觉设计与内容制作（含短视频与宣传片）<br>④ 媒体传播及数字化互动。我们会根据项目阶段组建跨部门团队，保证创意与落地一致。'
        },
        {
            keywords: ['案例', '活动集', '成功'],
            answer: '近期代表项目：<br>- 2024 “江南色”沉浸式光影展：12,000+观众，获文旅示范项目<br>- 舞台艺术季《潮声》：4场品牌包场演出，联合南湖文旅<br>- “织造记”艺术展陈：嘉兴美术馆展期3周，3.5万人次<br>还可向您发送完整案例册。'
        },
        {
            keywords: ['流程', '怎么', '活动', '策划'],
            answer: '标准流程包含：洞察梳理 → 创意策略工作坊 → 场地勘查与预算 → 设计与排期 → 落地执行与多方协同 → 数据复盘与传播报告。一般5-7天即可完成方案输出，紧急项目可开启快启模式。'
        },
        {
            keywords: ['合作', '联系', '电话', '邮箱'],
            answer: '您可通过以下方式联系项目团队：<br>📞 400-XXX-XXXX（工作日 09:00-20:00）<br>✉️ contact@zhuoyi.com<br>📍 浙江省嘉兴市南湖区文化创意园A座<br>也欢迎发送项目BRIEF，我们会在24小时内响应。'
        },
        {
            keywords: ['ai', '助手', '咨询'],
            answer: 'AI助手可帮您：<br>• 了解公司服务与案例<br>• 初步匹配合适的合作模式<br>• 收集需求并生成项目要点<br>• 在正式对接前提供资料。若需人工顾问，只需留下联系方式，我们会安排客户成功经理跟进。'
        }
    ];
    
    // 发送消息
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // 添加用户消息
        addMessage(message, 'user');
        chatInput.value = '';
        
        // 模拟AI回复（可以替换为真实的API调用）
        setTimeout(() => {
            const aiResponse = getAIResponse(message);
            addMessage(aiResponse, 'bot');
        }, 500);
    }
    
    // 添加消息到聊天界面
    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = type === 'bot' 
            ? '<i class="fas fa-robot"></i>' 
            : '<i class="fas fa-user"></i>';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        content.innerHTML = `<p>${type === 'bot' ? text : escapeHTML(text)}</p>`;
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        chatMessages.appendChild(messageDiv);
        
        // 滚动到底部
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // 获取AI回复（模拟）
    function getAIResponse(userMessage) {
        const normalized = userMessage.toLowerCase();
        const hit = knowledgeBase.find(item =>
            item.keywords.some(keyword => normalized.includes(keyword))
        );
        if (hit) {
            return hit.answer;
        }
        if (normalized.includes('价格') || normalized.includes('报价') || normalized.includes('预算')) {
            return '预算将结合项目规模、场地及执行内容综合评估。一般来说，企业发布会/巡展项目的基础预算建议 ≥ ¥20w；城市级公共文化活动建议 ≥ ¥50w。我们可以在了解需求后，24小时内发出报价与排期。';
        }
        if (normalized.includes('时间') || normalized.includes('周期')) {
            return '常规策划周期为10-15个工作日，如需快启可在72小时内完成方案初稿。执行周期会根据场地及搭建复杂度协同安排。';
        }
        if (normalized.includes('谢谢') || normalized.includes('感谢')) {
            return '不客气！如果需要我把资料发送到您的邮箱或微信，请告诉我联系方式，我会为您记录。';
        }
        return `感谢您的咨询！关于“${escapeHTML(userMessage)}”的问题，我可以为您整理资料并交给人工顾问继续跟进。也欢迎告诉我更多需求背景，例如活动类型、时间、预算范围。`;
    }
    
    function escapeHTML(str) {
        return str.replace(/[&<>"']/g, function(match) {
            const map = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                '\'': '&#39;'
            };
            return map[match];
        });
    }
    
    // 绑定事件
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    quickReplies.forEach(btn => {
        btn.addEventListener('click', function() {
            chatInput.value = this.dataset.message;
            sendMessage();
        });
    });
}

// 滚动动画效果
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 观察所有卡片
    const cards = document.querySelectorAll('.content-card, .gallery-card, .ai-chat-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// 添加一些额外的交互效果
window.addEventListener('load', function() {
    // 为社交媒体链接添加点击效果
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 这里可以添加实际的链接跳转
            // 目前只是演示，实际使用时需要替换为真实的社交媒体链接
            console.log('点击了社交媒体链接:', this.getAttribute('title'));
        });
    });
    
    // 添加页面加载动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

