window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

var gaParams = {};

// Enable GA4 DebugView only when explicitly requested.
if (window.location.search.indexOf('ga_debug=1') !== -1) {
	gaParams.debug_mode = true;
}

gtag('config', 'G-WHX3JNSENE', gaParams);

function isExternalLink(anchor) {
	try {
		var url = new URL(anchor.href, window.location.href);
		return url.origin !== window.location.origin;
	} catch (e) {
		return false;
	}
}

function getNavArea(anchor) {
	if (anchor.closest('.hero-nav') || anchor.closest('.site-top-nav')) {
		return 'global_nav';
	}
	return '';
}

document.addEventListener('click', function (event) {
	var anchor = event.target.closest('a');
	if (!anchor || !anchor.href) {
		return;
	}

	var href = anchor.getAttribute('href') || '';
	var linkText = (anchor.textContent || '').trim();
	var navArea = getNavArea(anchor);

	if (navArea) {
		gtag('event', 'nav_click', {
			link_text: linkText,
			link_url: href,
			nav_area: navArea
		});
	}

	if (anchor.classList.contains('btn')) {
		gtag('event', 'cta_click', {
			link_text: linkText,
			link_url: href,
			page_path: window.location.pathname
		});
	}

	if (href.indexOf('contact/toiawase.html') !== -1 || href.indexOf('forms.office.com') !== -1) {
		gtag('event', 'contact_click', {
			link_text: linkText,
			link_url: href,
			page_path: window.location.pathname
		});
	}

	if (isExternalLink(anchor)) {
		gtag('event', 'outbound_click', {
			link_text: linkText,
			link_url: anchor.href,
			page_path: window.location.pathname
		});
	}
});
