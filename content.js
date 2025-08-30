// content.js - 绝对无闪烁版本
console.log('🚀 Bilibili Edited is loaded');

// 在最早时机拦截placeholder设置
function interceptPlaceholderEarly() {
    // 保存原始方法
    const originalSetAttribute = Element.prototype.setAttribute;
    const originalSetProperty = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'placeholder')?.set;
    
    // 重写setAttribute
    Element.prototype.setAttribute = function(name, value) {
        if (name === 'placeholder' && this.tagName === 'INPUT' && 
            (this.className.includes('nav-search-input') || this.id.includes('search'))) {
            console.log('拦截setAttribute placeholder:', value);
            return; // 直接阻止设置
        }
        return originalSetAttribute.apply(this, arguments);
    };
    
    // 重写placeholder setter
    if (originalSetProperty) {
        Object.defineProperty(HTMLInputElement.prototype, 'placeholder', {
            set: function(value) {
                if (this.className.includes('nav-search-input') || this.id.includes('search')) {
                    console.log('拦截placeholder setter:', value);
                    return; // 直接阻止
                }
                return originalSetProperty.call(this, value);
            },
            get: function() {
                return ''; // 永远返回空字符串
            },
            configurable: true
        });
    }
}

// 立即执行拦截
interceptPlaceholderEarly();
console.log('Placeholder已拦截');




// 移除热搜部分的功能
function removeTrendingSection() {
    // 使用MutationObserver监听DOM变化
    const observer = new MutationObserver((mutations) => {
        // 查找热搜元素
        const trendingItems = document.querySelectorAll('div.trending-item');
        if (trendingItems.length > 0) {
            const trendingContainer = document.querySelector('.trending-container, .search-trending, [class*="trending"]');
            if (trendingContainer) {
                trendingContainer.remove();
                console.log('已移除热搜容器');
            }
        }
    });
    
    // 开始观察整个文档
    observer.observe(document, {
        childList: true,
        subtree: true
    });
    
    // 初始检查
    setTimeout(() => {
        const initialItems = document.querySelectorAll('div.trending-item');
        if (initialItems.length > 0) {
            initialItems.forEach(item => item.remove());
            console.log('初始检查：已移除热搜项');
        }
    }, 1000);
}


removeTrendingSection();

console.log('热搜移除功能已加载');




function removeRecommendedSwipe () {
    // 使用MutationObserver监听DOM变化
    const observer = new MutationObserver((mutations) => {
        // 移除轮播图
        const recommendedSwipe = document.querySelector('div.recommended-swipe');
        if (recommendedSwipe) {
            recommendedSwipe.remove();
            console.log('已移除轮播图');
        }
    });
    
    // 开始观察整个文档
    observer.observe(document, {
        childList: true,
        subtree: true
    });
    
    setTimeout(() => {
        const initialSwipe = document.querySelector('div.recommended-swipe');
        if (initialSwipe) {
            initialSwipe.remove();
            console.log('初始检查：已移除轮播图');
        }
    }, 0);
}

removeRecommendedSwipe();

console.log('轮播图移除功能已加载');