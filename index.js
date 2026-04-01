(() => {
    'use strict';

    const locale = navigator.language || navigator.userLanguage;
    const isRussian = locale === 'ru-RU';

    const STRINGS = {
        openInTelegram: isRussian ? 'Открыть в Telegram' : 'Open in Telegram'
    };

    const elements = {
        buttons: document.getElementById('buttons'),
        tgOpen: document.getElementById('tgopen'),
        target: document.getElementById('target'),
        tgLabel: document.getElementById('tglabel'),
        targetLabel: document.getElementById('tlabel'),
        instr: document.getElementById('instr')
    };

    const hashUrl = window.location.hash.slice(1).replace(/^https?:\/\//i, '');

    function buildTelegramLink(rawUrl) {
        const url = new URL(rawUrl);
        const pathParts = url.pathname.split('/').filter(Boolean);
        const [section, item] = pathParts;
        let tgUrl = '';

        switch (section) {
            case 'socks':
                tgUrl = `tg://socks${url.search}`;
                break;
            case 'share':
                tgUrl = `tg://msg_${item}${url.search}`;
                break;
            case 'joinchat':
                tgUrl = `tg://join?invite=${item}`;
                break;
            case 'addstickers':
                tgUrl = `tg://addstickers?set=${item}`;
                break;
            case 'proxy':
                tgUrl = `tg://proxy${url.search}`;
                break;
            default:
                tgUrl = `tg://resolve?domain=${section}${url.search.replace('?start=', '&start=')}`;
                if (item) {
                    tgUrl += `&post=${item}`;
                }
                break;
        }

        return tgUrl;
    }

    function showRedirectState(rawUrl) {
        elements.buttons.style.display = 'inline-block';
        elements.tgLabel.textContent = STRINGS.openInTelegram;

        elements.tgOpen.href = rawUrl;

        const telegramUrl = buildTelegramLink(rawUrl);
        elements.tgOpen.href = telegramUrl || '#';

        elements.target.href = rawUrl;
        elements.targetLabel.textContent = hashUrl;
        elements.target.style.display = 'inline-block';

        if (telegramUrl) {
            window.location.href = telegramUrl;
        }
    }

    function showInstructionState() {
        const currentUrl = window.location.toString();

        if (!currentUrl.endsWith('#')) {
            window.location.href = `${currentUrl}#`;
        }

        elements.instr.style.display = 'inline-block';
    }

    if (hashUrl) {
        showRedirectState(window.location.hash.slice(1));
    } else {
        showInstructionState();
    }

    elements.tgOpen.style.display = 'inline-block';
})();
