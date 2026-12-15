// 《反伊底帕斯》各節頁面左側的目錄（所有節共用這一份）。
//
// 新增一節：把那一節的 file 填上（例如 file: 'ch1_sec5.html'），所有頁面的側邊欄就會一起更新。
// 新增一章：在 BOOK_TOC 裡照第一章的格式再加一組 { id, title, sections }。
// 沒有 file 的節會顯示「待補完」。
(function () {
    var BOOK_TOC = [
        {
            id: 'ch1',
            title: '第一章　慾望機器',
            sections: [
                { title: '1. 慾望生產', fr: 'La production désirante', file: 'ch1_sec1.html' },
                { title: '2. 無器官身體', fr: 'Le corps sans organes', file: 'ch1_sec2.html' },
                { title: '3. 主體與享樂', fr: 'Le sujet et la jouissance', file: 'ch1_sec3.html' },
                { title: '4. 唯物主義精神醫學', fr: 'La psychiatrie matérialiste', file: 'ch1_sec4.html' },
                { title: '5. 機器', fr: 'Les machines', file: 'ch1_sec5.html' },
                { title: '6. 整體與部分', fr: 'Le tout et les parties', file: 'ch1_sec6.html' }
            ]
        }
    ];

    var nav = document.getElementById('book-toc');
    if (!nav) return;

    var current = decodeURIComponent(location.pathname.split('/').pop() || '');

    function esc(text) {
        return String(text).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    var DONE_TAG = '<span class="text-[11px] px-1.5 py-0.5 rounded bg-card border border-theme text-secondary">完整</span>';
    var PENDING_TAG = '<span class="text-[11px] text-muted">待補完</span>';
    var CHEVRON = '<svg class="toc-chevron w-3.5 h-3.5 shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>';

    function sectionItem(sec) {
        var label = '<span>' + esc(sec.title) + '</span>';
        if (sec.file && sec.file === current) {
            var anchor = sec.file.replace(/\.html$/, '').replace('_', '-');
            return '<a href="#' + anchor + '" data-toc-current aria-current="page" class="nav-link flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium bg-accent-soft text-accent transition-colors">' + label + DONE_TAG + '</a>';
        }
        if (sec.file) {
            return '<a href="' + esc(sec.file) + '" class="nav-link flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-primary hover-bg transition-colors">' + label + DONE_TAG + '</a>';
        }
        return '<button type="button" data-coming-soon="' + esc(sec.title + ' (' + sec.fr + ')') + '" class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-secondary hover-bg transition-colors text-left">' + label + PENDING_TAG + '</button>';
    }

    var hasCurrent = BOOK_TOC.some(function (ch) {
        return ch.sections.some(function (s) { return s.file === current; });
    });

    nav.innerHTML = BOOK_TOC.map(function (ch) {
        // 目前所在的章預設展開，其他章收合；找不到目前頁面時全部展開
        var open = !hasCurrent || ch.sections.some(function (s) { return s.file === current; });
        return '<div class="toc-chapter">' +
            '<button type="button" class="toc-chapter-toggle w-full flex items-center justify-between gap-2 px-3 py-1.5 mb-1 rounded-lg text-xs font-semibold tracking-wider text-muted hover-bg transition-colors text-left" aria-expanded="' + open + '" aria-controls="toc-' + ch.id + '">' +
                '<span>' + esc(ch.title) + '</span>' + CHEVRON +
            '</button>' +
            '<ul id="toc-' + ch.id + '" class="space-y-1' + (open ? '' : ' hidden') + '">' +
                ch.sections.map(function (s) { return '<li>' + sectionItem(s) + '</li>'; }).join('') +
            '</ul>' +
        '</div>';
    }).join('');

    function setChevron(btn, open) {
        btn.querySelector('.toc-chevron').style.transform = open ? '' : 'rotate(-90deg)';
    }

    nav.querySelectorAll('.toc-chapter-toggle').forEach(function (btn) {
        setChevron(btn, btn.getAttribute('aria-expanded') === 'true');
        btn.addEventListener('click', function () {
            var open = btn.getAttribute('aria-expanded') !== 'true';
            btn.setAttribute('aria-expanded', String(open));
            document.getElementById(btn.getAttribute('aria-controls')).classList.toggle('hidden', !open);
            setChevron(btn, open);
        });
    });

    var currentLink = nav.querySelector('[data-toc-current]');
    if (currentLink) {
        currentLink.addEventListener('click', function () {
            if (typeof handleNavClick === 'function') handleNavClick(currentLink.getAttribute('href').slice(1));
        });
    }

    nav.querySelectorAll('[data-coming-soon]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            if (typeof showComingSoon === 'function') showComingSoon(btn.getAttribute('data-coming-soon'));
        });
    });
})();
