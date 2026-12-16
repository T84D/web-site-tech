(function () {
    var path = (window.location.pathname || '').replace(/\\/g, '/');
    var inEn = /\/en(\/|$)/i.test(path);
    var inFr = /\/fr(\/|$)/i.test(path);
    var inRoot = !inEn && !inFr;

    var segments = path.split('/');
    var last = segments[segments.length - 1];
    var fileName = (last && last.indexOf('.') !== -1) ? last : 'index.html';

    var search = window.location.search || '';
    var hash = window.location.hash || '';

    var THEME_KEY = 'tt-theme';

    var readStoredTheme = function () {
        try {
            var saved = window.localStorage.getItem(THEME_KEY);
            if (saved === 'dark' || saved === 'light') return saved;
        } catch (err) {
        }
        return 'light';
    };

    var applyTheme = function (theme, button) {
        if (!document.body) return;
        var isDark = theme === 'dark';
        document.body.classList.toggle('theme-dark', isDark);

        if (button) {
            button.textContent = isDark ? '☀️ Light' : '🌙 Dark';
            button.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
            button.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
        }
    };

    var initLanguageLink = function () {
        var menu = document.querySelector('.menu-links');
        var translatedPages = /^(index|about|posts|blog-post-0[1-9])\.html$/;
        if (!menu || !translatedPages.test(fileName)) return;

        var translatedFile = fileName === 'index.html' ? 'index.html' : fileName;
        var linkPath;
        if (inRoot) {
            linkPath = 'pages/en/' + translatedFile;
        } else {
            linkPath = inEn ? '../fr/' + translatedFile : '../en/' + translatedFile;
        }

        var item = document.createElement('li');
        var link = document.createElement('a');
        link.className = 'language-switch';
        link.href = linkPath + search + hash;
        link.textContent = inEn ? 'Français' : 'English';
        link.setAttribute('lang', inEn ? 'fr' : 'en');
        item.appendChild(link);
        menu.appendChild(item);
    };

    var initMobileMenu = function () {
        var nav = document.querySelector('.main-nav');
        var menu = nav && nav.querySelector('.menu-links');
        if (!nav || !menu) return;

        if (!menu.id) menu.id = 'menu-links';
        if (nav.querySelector('.hamburger')) return;

        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'hamburger';
        button.id = 'hamburger';
        button.setAttribute('aria-label', inEn ? 'Toggle menu' : 'Ouvrir le menu');
        button.setAttribute('aria-controls', menu.id);
        button.setAttribute('aria-expanded', 'false');

        for (var i = 0; i < 3; i++) {
            button.appendChild(document.createElement('span'));
        }

        button.addEventListener('click', function () {
            var isOpen = menu.classList.toggle('active');
            button.classList.toggle('active', isOpen);
            button.setAttribute('aria-expanded', String(isOpen));
        });

        menu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                menu.classList.remove('active');
                button.classList.remove('active');
                button.setAttribute('aria-expanded', 'false');
            });
        });

        nav.insertBefore(button, menu);
    };

    var initThemeToggle = function () {
        if (!document.body || document.querySelector('.theme-toggle')) return;

        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-toggle';

        var currentTheme = readStoredTheme();
        applyTheme(currentTheme, button);

        button.addEventListener('click', function () {
            var next = document.body.classList.contains('theme-dark') ? 'light' : 'dark';
            applyTheme(next, button);
            try {
                window.localStorage.setItem(THEME_KEY, next);
            } catch (err) {
            }
        });

        document.body.appendChild(button);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            initLanguageLink();
            initMobileMenu();
            initThemeToggle();
        });
    } else {
        initLanguageLink();
        initMobileMenu();
        initThemeToggle();
    }
})();
