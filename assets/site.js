// 首頁與各書目錄頁共用：沿用讀者在閱讀頁選過的主題（白／紙／暗）。
(function () {
    var theme = 'light';
    try {
        theme = localStorage.getItem('anti_oedipus_theme') || 'light';
    } catch (e) {}
    document.documentElement.setAttribute('data-theme', theme);
})();
