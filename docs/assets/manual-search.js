(function () {
  var SEARCH_SCRIPT_SELECTOR = 'script[data-manual-search]';
  var SEARCH_BOX_ID = 'manual-search-box';
  var SEARCH_FORM_ID = 'manual-search-form';
  var SEARCH_INPUT_ID = 'manual-search-input';
  var SEARCH_TOGGLE_ID = 'manual-search-toggle';
  var SEARCH_RESULTS_ID = 'manual-search-results';
  var SEARCH_RESULT_LIMIT = 10;
  var translatedUi = {};
  try { translatedUi = JSON.parse(document.body.getAttribute('data-manual-i18n')) || {}; } catch (error) {}
  function t(key, fallback) { return translatedUi[key] || fallback; }
  function getLanguage() { return document.body.getAttribute('data-manual-language') || 'en'; }
  var MOBILE_SEARCH_MEDIA_QUERY = '(max-width: 600px)';

  function getSearchVersion() {
    var configuredVersion = document.body && document.body.getAttribute('data-manual-search-version');
    if (configuredVersion === 'v3' || configuredVersion === 'v4') {
      return configuredVersion;
    }

    var match = window.location.pathname.match(/\/(v3|v4)(?:\/|$)/);
    return match ? match[1] : null;
  }

  function getAssetUrl(fileName) {
    var script = document.querySelector(SEARCH_SCRIPT_SELECTOR);
    if (!script || !script.src) {
      return '/assets/' + fileName;
    }

    return new URL(fileName, script.src).toString();
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.getAttribute('data-loaded') === 'true') {
          resolve();
          return;
        }

        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', reject, { once: true });
        return;
      }

      var script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.addEventListener('load', function () {
        script.setAttribute('data-loaded', 'true');
        resolve();
      }, { once: true });
      script.addEventListener('error', reject, { once: true });
      document.head.appendChild(script);
    });
  }

  function loadLunr() {
    if (window.lunr) {
      return Promise.resolve();
    }

    return loadScript(getAssetUrl('lunr.min.js'));
  }

  function loadIndex(version) {
    if (version === 'v4') {
      var language = getLanguage();
      function selectedIndex() {
        var payload = window.MANUAL_INDEXES_V4 && window.MANUAL_INDEXES_V4[language];
        if (!payload || payload.language !== language || payload.version !== 'v4') {
          throw new Error('Search index language/version mismatch');
        }
        return payload;
      }
      if (window.MANUAL_INDEXES_V4 && window.MANUAL_INDEXES_V4[language]) {
        return Promise.resolve().then(selectedIndex);
      }
      return loadScript(getAssetUrl('manual-index-v4-' + language + '.js')).then(selectedIndex);
    }
    var globalName = version === 'v3' ? 'LUNR_INDEX_V3' : 'LUNR_INDEX_V4';
    if (window[globalName]) {
      return Promise.resolve(window[globalName]);
    }

    return loadScript(getAssetUrl('lunr-index-' + version + '.js')).then(function () {
      return window[globalName] || null;
    });
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function createSearchUi() {
    if (document.getElementById(SEARCH_BOX_ID)) {
      return;
    }

    var searchContainer = document.createElement('div');
    searchContainer.id = SEARCH_BOX_ID;
    searchContainer.className = 'manual-search-container';
    searchContainer.innerHTML = [
      '<button id="' + SEARCH_TOGGLE_ID + '" class="manual-search-toggle" type="button" aria-label="Open search" aria-controls="' + SEARCH_FORM_ID + '" aria-expanded="false">',
      '  <i class="bi bi-search" aria-hidden="true"></i>',
      '</button>',
      '<form id="' + SEARCH_FORM_ID + '" autocomplete="off" role="search">',
      '  <input id="' + SEARCH_INPUT_ID + '" type="search" placeholder="Search this manual..." aria-label="Search this manual">',
      '  <button type="submit" aria-label="Search">',
      '    <i class="bi bi-search" aria-hidden="true"></i>',
      '  </button>',
      '</form>',
      '<div id="' + SEARCH_RESULTS_ID + '" hidden tabindex="-1" aria-live="polite"></div>'
    ].join('');

    var toggle = searchContainer.querySelector('#' + SEARCH_TOGGLE_ID);
    toggle.setAttribute('aria-label', t('openSearch', 'Open search'));
    var input = searchContainer.querySelector('#' + SEARCH_INPUT_ID);
    input.placeholder = t('searchPlaceholder', 'Search this manual...');
    input.setAttribute('aria-label', t('searchLabel', 'Search this manual'));
    searchContainer.querySelector('button[type="submit"]').setAttribute('aria-label', t('search', 'Search'));
    var navbar = document.querySelector('.chapter-search') || document.querySelector('.manual-navbar-actions') || document.querySelector('.manual-navbar-inner');
    if (navbar) {
      navbar.appendChild(searchContainer);
    }
  }

  function setupResponsiveSearchUi() {
    createSearchUi();

    var container = document.getElementById(SEARCH_BOX_ID);
    var form = document.getElementById(SEARCH_FORM_ID);
    var input = document.getElementById(SEARCH_INPUT_ID);
    var toggleButton = document.getElementById(SEARCH_TOGGLE_ID);
    var resultsNode = document.getElementById(SEARCH_RESULTS_ID);

    if (!container || !form || !input || !toggleButton || !resultsNode) {
      return null;
    }

    if (container.getAttribute('data-manual-search-shell') === 'ready') {
      return {
        container: container,
        form: form,
        input: input,
        toggleButton: toggleButton,
        resultsNode: resultsNode
      };
    }

    container.setAttribute('data-manual-search-shell', 'ready');

    var mediaQuery = window.matchMedia ? window.matchMedia(MOBILE_SEARCH_MEDIA_QUERY) : null;
    var mobileExpanded = false;
    var wasMobile = usesMobileToggle();

    function usesMobileToggle() {
      return !!(mediaQuery && mediaQuery.matches);
    }

    function setExpanded(expanded) {
      var isMobile = usesMobileToggle();
      if (isMobile) {
        mobileExpanded = !!expanded;
      }

      container.classList.toggle('is-expanded', isMobile && mobileExpanded);
      form.hidden = isMobile ? !mobileExpanded : false;
      toggleButton.setAttribute('aria-expanded', String(isMobile && mobileExpanded));
      toggleButton.setAttribute('aria-label', isMobile && mobileExpanded ? t('closeSearch', 'Close search') : t('openSearch', 'Open search'));
    }

    function syncForViewport() {
      var isMobile = usesMobileToggle();

      if (isMobile && !wasMobile) {
        mobileExpanded = false;
        clearResults(resultsNode);
      }

      if (!isMobile) {
        mobileExpanded = false;
      }

      wasMobile = isMobile;
      setExpanded(mobileExpanded);
    }

    toggleButton.addEventListener('click', function () {
      if (!usesMobileToggle()) {
        input.focus();
        return;
      }

      var shouldExpand = !container.classList.contains('is-expanded');
      setExpanded(shouldExpand);

      if (shouldExpand) {
        input.focus();
      } else {
        clearResults(resultsNode);
      }
    });

    input.addEventListener('focus', function () {
      if (usesMobileToggle()) {
        setExpanded(true);
      }
    });

    document.addEventListener('click', function (event) {
      if (container.contains(event.target)) {
        return;
      }

      clearResults(resultsNode);

      if (usesMobileToggle()) {
        setExpanded(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === '/' && !event.ctrlKey && !event.altKey && !event.metaKey &&
          !event.target.closest('input, textarea, select, [contenteditable]') && container.closest('.chapter-search')) {
        event.preventDefault();
        setExpanded(true);
        input.focus();
        return;
      }
      if (event.key !== 'Escape') {
        return;
      }

      clearResults(resultsNode);

      if (usesMobileToggle() && container.classList.contains('is-expanded')) {
        setExpanded(false);
        toggleButton.focus();
      }
    });

    if (mediaQuery) {
      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', syncForViewport);
      } else if (typeof mediaQuery.addListener === 'function') {
        mediaQuery.addListener(syncForViewport);
      }
    }

    syncForViewport();

    return {
      container: container,
      form: form,
      input: input,
      toggleButton: toggleButton,
      resultsNode: resultsNode
    };
  }

  function setStatus(resultsNode, message, className) {
    resultsNode.innerHTML = '<div class="' + className + '">' + escapeHtml(message) + '</div>';
    resultsNode.hidden = false;
  }

  function clearResults(resultsNode) {
    resultsNode.innerHTML = '';
    resultsNode.hidden = true;
  }

  function getNormalizedTerms(index, queryText) {
    if (!window.lunr || !index || !index.searchPipeline) {
      return queryText
        .trim()
        .split(/\s+/)
        .map(function (term) { return term.trim(); })
        .filter(Boolean);
    }

    return index.searchPipeline.run(lunr.tokenizer(queryText))
      .map(function (token) { return token.toString(); })
      .filter(Boolean);
  }

  function buildQuery(index, queryText) {
    var searchText = queryText.trim();
    var directMatches = [];

    if (!searchText) {
      return [];
    }

    try {
      directMatches = index.search(searchText);
    } catch (error) {
      directMatches = [];
    }

    if (directMatches.length) {
      return directMatches;
    }

    var terms = getNormalizedTerms(index, searchText);

    if (!terms.length) {
      return [];
    }

    return index.query(function (query) {
      terms.forEach(function (term) {
        query.term(term, {
          boost: 20
        });

        query.term(term, {
          wildcard: lunr.Query.wildcard.TRAILING,
          boost: 10,
          presence: lunr.Query.presence.REQUIRED
        });
      });
    });
  }

  function renderResults(resultsNode, matches, indexPayload) {
    if (!matches.length) {
      setStatus(resultsNode, t('noResults', 'No results found.'), 'manual-search-no-results');
      return;
    }

    var docsById = Object.create(null);
    indexPayload.docs.forEach(function (doc) {
      docsById[String(doc.id)] = doc;
    });

    resultsNode.innerHTML = matches.slice(0, SEARCH_RESULT_LIMIT).map(function (match) {
      var doc = docsById[String(match.ref)];
      if (!doc) {
        return '';
      }

      return [
        '<div class="manual-search-result">',
        '  <a href="' + escapeHtml(doc.url) + '">' + escapeHtml(doc.title) + '</a>',
        '  <div class="manual-search-snippet">' + escapeHtml(doc.snippet || '') + '</div>',
        '</div>'
      ].join('');
    }).join('');
    resultsNode.hidden = false;
  }

  function translatedMatches(query, payload) {
    var normalized = query.normalize('NFKC').toLocaleLowerCase(payload.language).trim();
    var terms = normalized.split(/\s+/).filter(Boolean);
    return payload.docs.map(function (doc) {
      var title = doc.title.normalize('NFKC').toLocaleLowerCase(payload.language);
      var text = (doc.title + ' ' + doc.content).normalize('NFKC').toLocaleLowerCase(payload.language);
      return { ref: doc.id, score: terms.every(function (term) { return text.indexOf(term) !== -1; }) ? (title.indexOf(normalized) !== -1 ? 2 : 1) : 0 };
    }).filter(function (match) { return match.score > 0; }).sort(function (a, b) { return b.score - a.score; });
  }

  function setupSearch(version, indexPayload) {
    if (!indexPayload || !Array.isArray(indexPayload.docs) ||
        (indexPayload.indexData ? !window.lunr : indexPayload.engine !== 'unicode-substring')) {
      throw new Error('Invalid search index');
    }

    var ui = setupResponsiveSearchUi();
    if (!ui) {
      return;
    }

    var form = ui.form;
    var input = ui.input;
    var resultsNode = ui.resultsNode;
    var index = indexPayload.indexData ? lunr.Index.load(indexPayload.indexData) : null;
    var lastQuery = '';

    if (!form || !input || !resultsNode) {
      return;
    }

    function runSearch(queryText) {
      var query = queryText.trim();
      if (!query) {
        clearResults(resultsNode);
        return;
      }

      if (query === lastQuery && !resultsNode.hidden) {
        return;
      }

      lastQuery = query;

      try {
        renderResults(resultsNode, index ? buildQuery(index, query) : translatedMatches(query, indexPayload), indexPayload);
      } catch (error) {
        setStatus(resultsNode, t('searchError', 'Search could not parse that query.'), 'manual-search-status');
      }
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      runSearch(input.value);
      if (!resultsNode.hidden) {
        resultsNode.focus();
      }
    });

    input.addEventListener('input', function () {
      if (!input.value.trim()) {
        lastQuery = '';
      }
      runSearch(input.value);
    });

    input.setAttribute('data-manual-search-ready', version);
  }

  function init() {
    var version = getSearchVersion();
    if (!version) {
      return;
    }

    (version === 'v4' && getLanguage() !== 'en' ? Promise.resolve() : loadLunr())
      .then(function () { return loadIndex(version); })
      .then(function (indexPayload) { setupSearch(version, indexPayload); })
      .catch(function () {
        var ui = setupResponsiveSearchUi();
        if (ui && ui.resultsNode) {
          setStatus(ui.resultsNode, t('searchUnavailable', 'Search is temporarily unavailable.'), 'manual-search-status');
        }
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
