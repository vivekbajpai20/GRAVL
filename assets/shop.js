(() => {
  const { P, CATS, card, positionCardActions, addButton, emiAmounts, inr, rollLabel, shopFilters, featuredCollections, productSets, add, done, openCart, ARROW } = gravlStorefront;
  const root = document.querySelector('.shop-page');
  const params = new URLSearchParams(location.search);
  const local = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const mobilePdp = matchMedia('(max-width:760px)');
  const products = Object.values(P);
  const categoryFor = id => CATS.find(category => category.id === id);
  const breadcrumb = items => `<nav class="shop-crumb" aria-label="Breadcrumb"><a href="index.html">Home</a>${items.map(([name, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${href}">${name}</a>` : `<span aria-current="page">${name}</span>`}`).join('')}</nav>`;
  const benefitIcons = {
    shipping: '<path d="M1 4h9v8H1zM10 7h3l2 2v3h-5"/><circle cx="4" cy="13" r="1.5" fill="white"/><circle cx="12.5" cy="13" r="1.5" fill="white"/>',
    warranty: '<path d="M8 1.5 14 4v3.5c0 3-2.2 5.4-6 7-3.8-1.6-6-4-6-7V4zM5.5 8l1.7 1.7 3.4-3.4"/>',
    certified: '<circle cx="8" cy="6" r="4.5"/><path d="m6 6 1.3 1.3L10 4.7M4.7 9.1 3 14.5l3-1.4 2 1.4 2-1.4 3 1.4-1.7-5.4"/>'
  };

  function ratingStars(score) {
    const starPath = 'M8 1.5 10 5.8l4.7.5-3.5 3.2 1 4.6L8 11.8l-4.2 2.3 1-4.6-3.5-3.2L6 5.8z';
    const stars = Array.from({length:5}, (_, index) => {
      const empty = Math.max(0, Math.min(100, Math.round((index + 1 - score) * 100)));
      return `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${starPath}" fill="none" stroke="currentColor" stroke-linejoin="round"/><path d="${starPath}" fill="currentColor" style="clip-path:inset(0 ${empty}% 0 0)"/></svg>`;
    }).join('');
    return `<span class="pdp-stars" role="img" aria-label="${score.toFixed(1)} out of 5 stars">${stars}</span>`;
  }

  function buyBoxMarkup(product, details) {
    const rating = product.r ? `<p class="pdp-rating">${details ? ratingStars(product.r) : `<span class="rating-star" aria-hidden="true">★</span><strong>${product.r.toFixed(1)} / 5</strong><span aria-hidden="true">·</span>`}<span>${product.rc} review${product.rc === 1 ? '' : 's'}</span></p>` : '';
    const saving = product.was > product.price ? `<del>${inr(product.was)}</del><small>Save ${inr(product.was - product.price)}</small>` : '';
    const offer = local ? details?.emiPreview : null;
    const estimate = details && !offer ? emiAmounts(product.price) : null;
    const stockRemaining = product.stockRemaining ?? (local ? details?.stockPreview : null);
    const stockCallout = Number.isSafeInteger(stockRemaining) && stockRemaining > 0 ? `
      <div class="pdp-stock">
        <span>Only <strong>${stockRemaining} left</strong> in stock</span>
        ${product.stockRemaining == null ? '<span class="pdp-stock-preview">Sample count</span>' : ''}
      </div>` : '';
    return `<section class="pdp-buy${details ? ' pdp-buy--featured' : ''}" aria-labelledby="product-title">
      ${rating}
      <h1 class="h2" id="product-title">${product.n}</h1>
      <p class="pdp-spec">${details?.description ?? product.spec}</p>
      <div class="pdp-price"><strong>${inr(product.price)}</strong>${saving}${details ? '<span class="pdp-tax">Includes GST</span>' : ''}</div>
      ${offer ? `<div class="pdp-emi">
          <span class="pdp-emi-badge">NEW</span>
          <div class="pdp-emi-copy">
            <div class="pdp-emi-summary"><strong>${inr(offer.monthly)}/month</strong><span>${offer.options} EMI options</span></div>
            <div class="pdp-emi-brands">
              <span>No Cost EMI on</span>
              <span class="pdp-emi-logos"><img class="pdp-emi-upi" src="https://upload.wikimedia.org/wikipedia/commons/6/6f/UPI_logo.svg" width="37" height="13" alt="UPI"><span aria-hidden="true">•</span><img class="pdp-emi-snapmint" src="assets/snapmint-wordmark.svg" width="69" height="14" alt="Snapmint"></span>
            </div>
          </div>
          <button type="button" class="pdp-emi-action" aria-haspopup="dialog" aria-controls="pdp-emi-preview">Unlock Limit</button>
        </div>` : estimate ? `<div class="pdp-emi">
          <div class="pdp-emi-copy">
            <div class="pdp-emi-summary"><strong>${inr(estimate[0])}/mo</strong><span>${estimate.length} instalments</span></div>
            <div class="pdp-emi-note" id="pdp-emi-note">Estimate before interest and fees</div>
          </div>
          <button type="button" class="pdp-emi-action" data-emi="${product.id}" aria-haspopup="dialog" aria-controls="emi-dialog" aria-describedby="pdp-emi-note" aria-label="View EMI plan for ${product.n}">View EMI plan</button>
        </div>` : ''}
      ${details ? `${details.finish ? `<div class="pdp-finish"><span>Colour</span><span class="pdp-swatch"><i style="--swatch:${details.finish.colour}" aria-hidden="true"></i>${details.finish.label}</span></div>
        <fieldset class="pdp-finish-picker">
          <legend>Color: <strong>${details.finish.label}</strong></legend>
          <label>
            <input class="sr-only" type="radio" name="pdp-finish" value="${details.finish.label}" checked>
            <img src="assets/products/${product.id}.webp" width="52" height="52" alt="">
            <span>${details.finish.label}</span>
          </label>
        </fieldset>` : ''}
        <ul class="pdp-facts" aria-label="Key specifications">${details.facts.map(text => `<li><svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="m2.5 8 3.5 3.5L13.5 4"/></svg><span>${text}</span></li>`).join('')}</ul>
        ${stockCallout}
        <div class="pdp-order"><div class="qty" role="group" aria-label="Quantity"><button type="button" data-step="-1" aria-label="Decrease quantity" disabled>−</button><output aria-live="polite">1</output><button type="button" data-step="1" aria-label="Increase quantity">+</button></div>${addButton(product, '', {showTotal: true})}</div>
        <ul class="pdp-benefits">${details.benefits.map(([icon, text]) => `<li><svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">${benefitIcons[icon]}</svg>${text}</li>`).join('')}</ul>` : addButton(product)}
    </section>`;
  }

  function setupRecommendationRail(section) {
    const rail = section.querySelector('.launch-rail');
    const previous = section.querySelector('[data-dir="-1"]');
    const next = section.querySelector('[data-dir="1"]');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      previous.disabled = rail.scrollLeft <= 1;
      next.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 1;
    };
    section.querySelector('.panel-nav').addEventListener('click', event => {
      const button = event.target.closest('[data-dir]');
      if (!button) return;
      const [first, second] = rail.children;
      rail.scrollBy({left:(second.offsetLeft - first.offsetLeft) * Number(button.dataset.dir), behavior:reducedMotion.matches ? 'auto' : 'smooth'});
    });
    rail.addEventListener('scroll', update, {passive:true});
    new ResizeObserver(update).observe(rail);
    update();
  }

  function showProduct(product) {
    if (!product) {
      document.title = 'Product unavailable | GRAVL';
      root.innerHTML = '<section class="sec"><h1 class="h2">Product unavailable</h1><a class="link" href="shop.html">Browse all products</a></section>';
      return;
    }
    const isEngine = product.id === 'engine';
    const purchaseDetails = isEngine ? engine240.buyBox : null;
    root.classList.add('product-page');
    const category = categoryFor(product.cat);
    const images = isEngine ? engine240.listingImages : [
      ['Product view', `assets/products/${product.id}.webp`],
      ['Studio view', `assets/launch-studio/${product.id}-2k.webp`],
      ...(product.specImage === false ? [] : [['Specifications', `assets/products/second/${product.id}.webp`]])
    ];
    const related = products.filter(other => other !== product)
      .sort((a,b) => Number(b.cat === product.cat) - Number(a.cat === product.cat)).slice(0,isEngine ? 6 : 3);
    const shopAll = `<a class="link" href="shop.html">${rollLabel('Shop all')}</a>`;
    const recommendationControls = isEngine ? `<div class="panel-nav">
      ${shopAll}
      <button class="arrow prev" type="button" data-dir="-1" aria-label="Previous recommendations" aria-controls="recommendation-rail" disabled>${ARROW}</button>
      <button class="arrow" type="button" data-dir="1" aria-label="Next recommendations" aria-controls="recommendation-rail">${ARROW}</button>
    </div>` : shopAll;
    const recommendations = `<section class="sec" id="recommendations" aria-labelledby="recommendations-title">
      <div class="sec-head"><h2 class="h2" id="recommendations-title">You may also like.</h2>${recommendationControls}</div>
      <div ${isEngine ? 'class="launch-rail" id="recommendation-rail" role="region" aria-label="Recommended products" tabindex="0"' : 'class="catalog-grid"'}>${related.map(card).join('')}</div>
    </section>`;
    document.title = product.n + ' | GRAVL';
    document.querySelector('meta[name="description"]').content = product.n + ' — ' + product.spec;
    const [initialLabel, initialSrc] = images[0];
    const packshot = `<img class="pdp-image contained${isEngine ? '' : ' packshot-view'}" src="${initialSrc}" alt="${product.n}, ${initialLabel.toLowerCase()}" fetchpriority="high">`;
    root.innerHTML = breadcrumb([['Shop all','shop.html'],[category.n,'shop.html?category='+category.id],[product.n]]) + `
      <div class="pdp-layout">
        <section class="pdp-gallery" aria-label="Product gallery">
          ${purchaseDetails ? `<div class="pdp-stage">${packshot}${product.tag ? `<span class="pdp-product-tag">${product.tag}</span>` : ''}
            <span class="sr-only" role="status" data-gallery-status></span>
          </div>
            <div class="pdp-gallery-controls">
              <button type="button" class="arrow prev" data-gallery-step="-1" aria-label="Previous product image">${ARROW}</button>
              <span class="pdp-gallery-count" aria-hidden="true">1 / ${images.length}</span>
              <button type="button" class="arrow" data-gallery-step="1" aria-label="Next product image">${ARROW}</button>
            </div>` : packshot}
          <div class="pdp-thumbs" role="group" aria-label="Product images">${images.map(([label, src], i) => `<button type="button" data-image="${i}" aria-label="${label}" aria-pressed="${i === 0}"><img src="${src}" alt=""></button>`).join('')}</div>
        </section>
        <div class="pdp-purchase">
          ${buyBoxMarkup(product, purchaseDetails)}
          ${isEngine ? engine240.buyingInfo() : ''}
        </div>
      </div>
      ${isEngine ? engine240.sections() : ''}
      ${recommendations}`;
    const recommendationSection = root.querySelector('#recommendations');
    const positionRecommendations = () => positionCardActions(recommendationSection, mobilePdp.matches);
    positionRecommendations();
    mobilePdp.addEventListener('change', positionRecommendations);
    if (isEngine) {
      engine240.mount(root);
      setupRecommendationRail(recommendationSection);
    }

    const gallery = root.querySelector('.pdp-gallery');
    const image = gallery.querySelector('.pdp-image');
    const thumbs = [...gallery.querySelectorAll('[data-image]')];
    const imageCount = gallery.querySelector('.pdp-gallery-count');
    const imageStatus = gallery.querySelector('[data-gallery-status]');
    let activeImage = 0;
    function revealSelectedThumb() {
      const selected = thumbs[activeImage];
      const rail = selected.parentElement;
      const thumbBounds = selected.getBoundingClientRect();
      const railBounds = rail.getBoundingClientRect();
      rail.scrollLeft += Math.min(0, thumbBounds.left - railBounds.left) + Math.max(0, thumbBounds.right - railBounds.right);
      rail.scrollTop += Math.min(0, thumbBounds.top - railBounds.top) + Math.max(0, thumbBounds.bottom - railBounds.bottom);
    }
    if (isEngine) mobilePdp.addEventListener('change', revealSelectedThumb);
    gallery.addEventListener('click', event => {
      const button = event.target.closest('[data-image], [data-gallery-step]');
      if (!button) return;
      activeImage = button.hasAttribute('data-image') ? Number(button.dataset.image)
        : (activeImage + Number(button.dataset.galleryStep) + images.length) % images.length;
      const [label, src] = images[activeImage];
      image.src = src;
      image.alt = product.n + ', ' + label.toLowerCase();
      image.classList.toggle('contained', isEngine || activeImage === 0 || label === 'Specifications');
      image.classList.toggle('packshot-view', !isEngine && activeImage === 0);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        image.getAnimations().forEach(animation=>animation.cancel());
        image.animate([{opacity:.65},{opacity:1}],{duration:220,easing:'ease-out'});
      }
      thumbs.forEach((thumb, index) => thumb.setAttribute('aria-pressed', index === activeImage));
      if (isEngine) revealSelectedThumb();
      if (imageCount) imageCount.textContent = `${activeImage + 1} / ${images.length}`;
      if (imageStatus) imageStatus.textContent = `${label}, image ${activeImage + 1} of ${images.length}`;
    });

    const order = root.querySelector('.pdp-order');
    const orderDock = document.getElementById('pdp-order-dock');
    if (order && orderDock) {
      const orderAnchor = document.createComment('Purchase controls');
      order.before(orderAnchor);
      const positionOrder = () => {
        const focused = order.contains(document.activeElement) ? document.activeElement : null;
        if (mobilePdp.matches) orderDock.append(order);
        else orderAnchor.after(order);
        focused?.focus({preventScroll:true});
      };
      mobilePdp.addEventListener('change', positionOrder);
      positionOrder();
    }
    order?.addEventListener('click', event => {
      const step = event.target.closest('[data-step]');
      if (!step) return;
      const output = order.querySelector('output');
      const quantity = Math.max(1, Number(output.value) + Number(step.dataset.step));
      output.value = quantity;
      order.querySelector('[data-step="-1"]').disabled = quantity === 1;
      order.querySelector('[data-add]').dataset.quantity = quantity;
      order.querySelector('.pdp-order-total').textContent = inr(product.price * quantity);
    });
  }

  function showCollection() {
    const priceLimit = Math.max(1000, Math.ceil(Math.max(...products.map(p => p.price)) / 1000) * 1000);
    const priceBands = [
      ['under3k','Under ₹3,000',0,3000],
      ['3to5k','₹3,000 – ₹4,999',3000,5000],
      ['5to8k','₹5,000 – ₹7,999',5000,8000],
      ['over8k','₹8,000 and above',8000,Infinity]
    ];
    const facets = Object.fromEntries(Object.entries(shopFilters).map(([key,[name,ids]]) =>
      [key,{name:key === 'offers' ? 'On sale' : name, matches:p => ids.includes(p.id)}]));
    for (const [key,name,min,max] of priceBands) facets[key] = {name,matches:p => p.price >= min && p.price < max};
    const groups = [
      ['Capacity',['10k','20k','27k']], ['Use',['laptops','phones','travel']],
      ['Features',['fast','multi','pd']],
      ['Price',priceBands.map(([key]) => key)], ['Offers & arrivals',['offers','new']]
    ];
    const categoryUrl = id => 'shop.html' + (id ? '?category=' + id : '');
    const sortChoices = [
      ['', 'Featured'], ['low', 'Price: low to high'],
      ['high', 'Price: high to low'], ['name', 'Name: A to Z']
    ];
    const searchIcon = '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 4.5 4.5"/>';
    const tools = {
      search: ['Search products', searchIcon],
      filters: ['Filters', '<path d="M4 6h7m4 0h5M4 12h3m4 0h9M4 18h9m4 0h3"/><circle cx="13" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="18" r="2"/>'],
      sort: ['Sort by', '<path d="M8 4v16m-4-4 4 4 4-4M16 20V4m-4 4 4-4 4 4"/>']
    };
    const toolIcon = path => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
    root.innerHTML = `<div class="collection-crumb"></div>
      <section class="collection-cover on-dark"><img alt="" fetchpriority="high"><div class="collection-cover-copy"></div></section>
      <nav class="collection-tabs" aria-label="Product categories">
        ${[['','All products'],...CATS.map(c=>[c.id,c.n])].map(([id,name]) =>
          `<a class="tab" href="${categoryUrl(id)}" data-collection="${id}">${rollLabel(name)}</a>`).join('')}
      </nav>
      <section class="collection-bundles" aria-label="Product bundles" hidden></section>
      <div class="collection-layout">
        <aside class="catalog-sidebar" aria-label="Collection filters">
          <div class="filter-head"><h2>Filters</h2><button class="filter-clear" hidden>Clear filters</button></div>
          <div class="filter-groups"></div>
        </aside>
        <section class="catalog-results" aria-label="Collection products">
          <div class="catalog-toolbar">
            <label class="search-field"><span class="sr-only">Find a product</span>${toolIcon(searchIcon)}<input id="catalog-search" type="search" placeholder="Search products" enterkeyhint="search"></label>
            <div class="catalog-summary" role="status"></div>
            <div class="sort-field">
              <span id="sort-label">Sort by</span>
              <button type="button" class="sort-trigger" aria-labelledby="sort-label sort-value" aria-haspopup="menu" aria-expanded="false" aria-controls="sort-menu">
                <span id="sort-value">Featured</span>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
              <div id="sort-menu" role="menu" aria-labelledby="sort-label" hidden>
                ${sortChoices.map(([value,label]) => `<button type="button" role="menuitemradio" value="${value}" tabindex="-1" aria-checked="false">${label}</button>`).join('')}
              </div>
            </div>
            <div class="catalog-actions" role="group" aria-label="Collection controls">
              ${Object.entries(tools).map(([key, [label, icon]]) =>
                `<button type="button" class="icon-btn" data-catalog-tool="${key}" aria-label="${label}" title="${label}" aria-haspopup="dialog" aria-controls="catalog-tools-dialog">${toolIcon(icon)}</button>`).join('')}
            </div>
          </div>
          <div class="catalog-chips" role="group" aria-label="Applied filters" hidden></div>
          <div class="catalog-grid"></div><div class="category-soon"></div>
        </section>
      </div>
      <dialog class="catalog-tools-dialog" id="catalog-tools-dialog" aria-labelledby="catalog-tools-title">
        <header class="catalog-tools-head">
          <h2 id="catalog-tools-title"></h2>
          <form method="dialog"><button type="submit" class="icon-btn" aria-label="Close" autofocus>${toolIcon('<path d="m6 6 12 12M18 6 6 18"/>')}</button></form>
        </header>
        <div class="catalog-tools-body">
          <div data-catalog-panel="search" hidden></div>
          <div data-catalog-panel="filters" hidden></div>
          <fieldset class="catalog-sort-options" data-catalog-panel="sort" hidden>
            <legend class="sr-only">Sort by</legend>
            ${sortChoices.map(([value, label]) => `<label><input type="radio" name="catalog-sort" value="${value}"><span>${label}</span></label>`).join('')}
          </fieldset>
        </div>
        <form method="dialog" class="catalog-tools-footer">
          <button type="submit" class="btn btn--text catalog-tools-done"></button>
        </form>
      </dialog>`;
    const find = selector => root.querySelector(selector);
    const search = find('#catalog-search');
    const sort = find('.sort-trigger');
    const sortMenu = find('#sort-menu');
    const sortOptions = Array.from(sortMenu.children);
    const mobileSortOptions = find('.catalog-sort-options');
    function setSort(value) {
      const selected = sortOptions.find(option => option.value === value) || sortOptions[0];
      sort.value = selected.value;
      find('#sort-value').textContent = selected.textContent;
      for (const option of sortOptions) option.setAttribute('aria-checked', String(option === selected));
      for (const input of mobileSortOptions.querySelectorAll('input')) input.checked = input.value === selected.value;
    }
    function closeSort() {
      sortMenu.hidden = true;
      sort.setAttribute('aria-expanded', 'false');
    }
    function openSort() {
      sortMenu.hidden = false;
      sort.setAttribute('aria-expanded', 'true');
      sortOptions.find(option => option.value === sort.value).focus();
    }
    const sidebar = find('.catalog-sidebar');
    const clear = find('.filter-clear');
    const grid = find('.catalog-grid');
    const bundles = find('.collection-bundles');
    const collectionLayout = find('.collection-layout');
    const categories = find('.collection-tabs');
    const toolbar = find('.catalog-toolbar');
    const summary = find('.catalog-summary');
    const appliedFilters = find('.catalog-chips');
    const actions = find('.catalog-actions');
    const toolButtons = Object.fromEntries(Array.from(actions.children, button => [button.dataset.catalogTool, button]));
    const toolsDialog = find('#catalog-tools-dialog');
    const toolsBody = find('.catalog-tools-body');
    const toolsDone = find('.catalog-tools-done');
    const toolsViewport = window.visualViewport;
    const panels = Object.fromEntries(Array.from(toolsBody.children, panel => [panel.dataset.catalogPanel, panel]));
    const searchField = search.closest('.search-field');
    function positionTools() {
      if (mobilePdp.matches) {
        closeSort();
        panels.search.append(searchField);
        panels.filters.append(sidebar);
      } else {
        if (toolsDialog.open) toolsDialog.close();
        toolbar.prepend(searchField);
        collectionLayout.prepend(sidebar);
      }
      positionCardActions(grid, mobilePdp.matches);
    }
    function openTool(key) {
      find('#catalog-tools-title').textContent = tools[key][0];
      for (const [name, panel] of Object.entries(panels)) panel.hidden = name !== key;
      toolsBody.scrollTop = 0;
      toolButtons[key].focus({preventScroll:true});
      toolsDialog.showModal();
      positionToolsSheet();
      if (key === 'search') search.focus();
      if (key === 'sort') mobileSortOptions.querySelector(':checked').focus();
    }
    function positionToolsSheet() {
      if (!toolsDialog.open || !toolsViewport) return;
      const bottom = Math.max(0, document.documentElement.clientHeight - toolsViewport.height - toolsViewport.offsetTop);
      toolsDialog.style.setProperty('--sheet-bottom', bottom + 'px');
      toolsDialog.style.setProperty('--sheet-viewport-height', toolsViewport.height + 'px');
    }
    toolsViewport?.addEventListener('resize', positionToolsSheet);
    toolsViewport?.addEventListener('scroll', positionToolsSheet);
    let category, featuredKey, items, availableGroups;
    let minPrice = 0, maxPrice = priceLimit, savedBands = [];
    function priceFilter() {
      return `<fieldset class="filter-group price-filter"><legend>Price</legend>
        <div class="price-values"><span data-price-label="min"></span><span data-price-label="max"></span></div>
        <div class="price-slider"><div class="price-track" aria-hidden="true"></div>
          <input type="range" data-price="min" aria-label="Minimum price" min="0" max="${priceLimit}">
          <input type="range" data-price="max" aria-label="Maximum price" min="0" max="${priceLimit}">
        </div>
        <small class="saved-price-bands" hidden></small></fieldset>`;
    }
    function syncPrice() {
      const slider = find('.price-slider');
      if (!slider) return;
      for (const [key, value] of [['min', minPrice], ['max', maxPrice]]) {
        const input = slider.querySelector(`[data-price="${key}"]`);
        input.value = value;
        input.setAttribute('aria-valuetext', inr(value));
        find(`[data-price-label="${key}"]`).textContent = inr(value);
        slider.style.setProperty('--' + key, (value / priceLimit * 100) + '%');
      }
      slider.querySelector('[data-price="min"]').style.zIndex = maxPrice === priceLimit ? 2 : 1;
      const note = find('.saved-price-bands');
      note.hidden = !savedBands.length;
      note.textContent = savedBands.map(band => band[1]).join(' · ');
    }
    const local = location.protocol === 'file:';
    function readRoute() {
      return new URLSearchParams(local && location.hash.startsWith('#collection:') ? location.hash.slice(12) : location.search);
    }
    function saveRoute(settings, method) {
      const url = new URL(location.href);
      if (local) url.hash = 'collection:' + settings.toString();
      else { url.search = settings.toString(); url.hash = ''; }
      if (url.href !== location.href) history[method](null,'',url);
    }
    function renderFilterChips(selected, priceActive) {
      const chips = selected.map(key => [key, facets[key].name]);
      if (priceActive) {
        const range = savedBands.length ? savedBands.map(band => band[1]).join(' · ') : inr(minPrice) + ' – ' + inr(maxPrice);
        chips.push(['price', 'Price: ' + range]);
      }
      if (search.value.trim()) chips.push(['query', 'Search: ' + search.value.trim()]);
      appliedFilters.hidden = !items.length || !chips.length;
      appliedFilters.replaceChildren(...chips.map(([key, label]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'catalog-chip';
        button.dataset.filter = key;
        button.setAttribute('aria-label', 'Remove ' + label);
        button.innerHTML = '<span></span>' + toolIcon('<path d="m7 7 10 10M17 7 7 17"/>');
        button.firstElementChild.textContent = label;
        return button;
      }));
    }
    function updateResults(write = true) {
      const selected = Array.from(sidebar.querySelectorAll('input:checked'), input => input.value);
      const term = search.value.trim().toLowerCase();
      const matches = items.filter(product => {
        if (product.price < minPrice || product.price > maxPrice) return false;
        if (savedBands.length && !savedBands.some(([key]) => facets[key].matches(product))) return false;
        if (!(product.n+' '+product.spec).toLowerCase().includes(term)) return false;
        return availableGroups.every(([,keys]) => {
          const checked = keys.filter(key => selected.includes(key));
          return !checked.length || checked.some(key => facets[key].matches(product));
        });
      });
      if (sort.value === 'low') matches.sort((a,b)=>a.price-b.price);
      if (sort.value === 'high') matches.sort((a,b)=>b.price-a.price);
      if (sort.value === 'name') matches.sort((a,b)=>a.n.localeCompare(b.n));
      grid.innerHTML = matches.map((p,i)=>card(p,i,{emi:true})).join('');
      positionCardActions(grid, mobilePdp.matches);
      if (items.length && !matches.length) grid.innerHTML = '<div class="no-matches"><h2>No matching products</h2><button class="link" data-reset>Clear filters</button></div>';
      const count = matches.length + ' product' + (matches.length === 1 ? '' : 's');
      const priceActive = minPrice > 0 || maxPrice < priceLimit || savedBands.length > 0;
      const hasFilters = selected.length > 0 || priceActive;
      summary.textContent = count;
      toolsDone.textContent = 'Show ' + count;
      clear.hidden = !(hasFilters || search.value);
      toolButtons.filters.toggleAttribute('data-active', hasFilters);
      toolButtons.search.toggleAttribute('data-active', Boolean(term));
      toolButtons.sort.toggleAttribute('data-active', Boolean(sort.value));
      renderFilterChips(selected, priceActive);
      if (!write) return;
      const settings = new URLSearchParams();
      if (featuredKey) settings.set('collection',featuredKey);
      if (category) settings.set('category',category.id);
      for (const key of selected) settings.append('filter',key);
      for (const [key] of savedBands) settings.append('filter', key);
      if (minPrice) settings.set('minPrice', minPrice);
      if (maxPrice < priceLimit) settings.set('maxPrice', maxPrice);
      if (search.value) settings.set('q',search.value);
      if (sort.value) settings.set('sort',sort.value);
      saveRoute(settings,'replaceState');
    }
    function selectCollection(settings) {
      if (toolsDialog.open) toolsDialog.close();
      const requestedCollection = settings.get('collection');
      featuredKey = Object.hasOwn(featuredCollections,requestedCollection) ? requestedCollection : '';
      const featured = featuredCollections[featuredKey];
      category = featured ? undefined : categoryFor(settings.get('category'));
      const title = featured?.title || category?.n || 'Shop all';
      items = featured ? (featured.ids || []).map(id => P[id]) : products.filter(p => !category || p.cat === category.id);
      availableGroups = groups.map(([name,keys]) => [name,keys.filter(key => items.some(facets[key].matches))]).filter(([,keys])=>keys.length);
      document.title = title+' | GRAVL';
      find('.collection-crumb').innerHTML = breadcrumb(featured || category ? [['Shop all','shop.html'],[title]] : [[title]]);
      const cover = find('.collection-cover');
      const categoryId = category?.id || 'all';
      const coverKey = featuredKey || categoryId;
      if (cover.dataset.category !== categoryId) {
        cover.dataset.category = categoryId;
        cover.querySelector('img').src = 'assets/collection-banners/'+categoryId+'.webp';
      }
      if (cover.dataset.collection !== coverKey) {
        cover.dataset.collection = coverKey;
        cover.querySelector('.collection-cover-copy').innerHTML = `<h1 class="h2">${title}.</h1><p>${featured?.line || category?.line || 'Power banks and everyday tech essentials.'}</p>`;
      }
      const showBundles = featuredKey === 'bundles';
      bundles.hidden = !showBundles;
      collectionLayout.hidden = showBundles;
      if (showBundles && !bundles.childElementCount) {
        bundles.innerHTML = Object.entries(productSets).map(([id, set]) => {
          const setProducts = set.items.map(item => P[item.id]);
          const total = setProducts.reduce((sum, product) => sum + product.price, 0);
          return `<article class="bundle-card">
            <img src="assets/product-sets/${id}.webp" alt="${set.alt}" width="1200" height="800" loading="lazy">
            <div class="bundle-card-copy">
              <h2 class="h2">${set.title}</h2>
              <ul>${setProducts.map(product => `<li>${product.n}</li>`).join('')}</ul>
              <p class="bundle-price">${inr(total)}</p>
              <button type="button" class="btn" data-add-bundle="${id}">${rollLabel('Add set to cart')}<svg class="btn-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><use href="#button-arrow"/></svg></button>
            </div>
          </article>`;
        }).join('');
      }
      sidebar.hidden = !items.length;
      for (const link of root.querySelectorAll('[data-collection]')) {
        if (!featured && link.dataset.collection === (category?.id || '')) link.setAttribute('aria-current','page');
        else link.removeAttribute('aria-current');
      }
      const selected = settings.getAll('filter');
      const bands = priceBands.filter(([key]) => selected.includes(key));
      const readPrice = (key, fallback) => {
        const raw = settings.get(key);
        return raw && /^\d+$/.test(raw) ? Math.min(priceLimit, Number(raw)) : fallback;
      };
      minPrice = readPrice('minPrice', bands[0]?.[2] ?? 0);
      maxPrice = readPrice('maxPrice', bands.length ? Math.min(priceLimit, bands[bands.length - 1][3] - 1) : priceLimit);
      minPrice = Math.min(minPrice, maxPrice);
      savedBands = bands.some((band, i) => i && bands[i - 1][3] !== band[2]) ? bands : [];
      find('.filter-groups').innerHTML = availableGroups.map(([name,keys]) => name === 'Price' ? priceFilter() : `<fieldset class="filter-group"><legend>${name}</legend>${keys.map(key =>
        `<label><input type="checkbox" value="${key}" ${selected.includes(key) ? 'checked' : ''}><span>${facets[key].name}</span></label>`).join('')}</fieldset>`).join('');
      toolbar.hidden = !items.length;
      find('.category-soon').innerHTML = items.length ? '' : `<h2 class="h2">Coming soon.</h2><p>Get notified when ${title.toLowerCase()} arrive.</p><form class="notify" data-notify="${title}"><input type="email" required placeholder="Email address" aria-label="Email address"><button class="btn">Notify me</button></form>`;
      search.value = settings.get('q') || '';
      syncPrice();
      closeSort();
      setSort(settings.get('sort'));
      updateResults(false);
    }
    function resetPrice() {
      minPrice = 0;
      maxPrice = priceLimit;
      savedBands = [];
      syncPrice();
    }
    function resetFilters() {
      for (const input of sidebar.querySelectorAll('input:checked')) input.checked = false;
      search.value = '';
      resetPrice();
      updateResults();
      const focusTarget = toolsDialog.open ? toolsDone : mobilePdp.matches ? toolButtons.search : search;
      focusTarget.focus({preventScroll:true});
    }
    appliedFilters.addEventListener('click', event => {
      const button = event.target.closest('.catalog-chip');
      if (!button) return;
      const index = Array.from(appliedFilters.children).indexOf(button);
      const key = button.dataset.filter;
      if (key === 'price') resetPrice();
      else if (key === 'query') search.value = '';
      else sidebar.querySelector('input[value="' + key + '"]').checked = false;
      updateResults();
      const nextChip = appliedFilters.children[Math.min(index, appliedFilters.childElementCount - 1)];
      const fallback = mobilePdp.matches ? toolButtons[key === 'query' ? 'search' : 'filters'] : search;
      (nextChip || fallback).focus({preventScroll:true});
    });
    actions.addEventListener('click', event => {
      const button = event.target.closest('[data-catalog-tool]');
      if (button) openTool(button.dataset.catalogTool);
    });
    toolsDialog.addEventListener('click', event => {
      if (event.target !== toolsDialog) return;
      const rect = toolsDialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) toolsDialog.close();
    });
    mobileSortOptions.addEventListener('change', event => {
      setSort(event.target.value);
      updateResults();
    });
    search.addEventListener('keydown', event => {
      if (event.key !== 'Enter' || event.isComposing || !toolsDialog.open) return;
      toolsDialog.close();
    });
    clear.addEventListener('click',resetFilters);
    bundles.addEventListener('click',event => {
      const button = event.target.closest('[data-add-bundle]');
      if (!button) return;
      for (const {id} of productSets[button.dataset.addBundle].items) add(id);
      done(button);
      openCart(button);
    });
    grid.addEventListener('click',e=>{ if (e.target.closest('[data-reset]')) resetFilters(); });
    sidebar.addEventListener('change',event => {
      if (event.target.type === 'checkbox') updateResults();
    });
    sidebar.addEventListener('input', event => {
      const bound = event.target.dataset.price;
      if (!bound) return;
      if (bound === 'min') minPrice = Math.min(event.target.valueAsNumber, maxPrice);
      else maxPrice = Math.max(event.target.valueAsNumber, minPrice);
      savedBands = [];
      syncPrice();
      updateResults();
    });
    sidebar.addEventListener('click', event => {
      if (!event.target.matches('.price-slider')) return;
      const track = event.target.querySelector('.price-track').getBoundingClientRect();
      const fraction = Math.max(0, Math.min(1, (event.clientX - track.left) / track.width));
      const value = Math.round(fraction * priceLimit);
      const bound = Math.abs(value - minPrice) < Math.abs(value - maxPrice) || value < minPrice ? 'min' : 'max';
      const input = event.target.querySelector(`[data-price="${bound}"]`);
      input.value = value;
      input.focus({preventScroll:true});
      input.dispatchEvent(new Event('input', {bubbles:true}));
    });
    search.addEventListener('input',()=>updateResults());
    sort.addEventListener('click', () => sortMenu.hidden ? openSort() : closeSort());
    sort.addEventListener('keydown', event => {
      if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
      event.preventDefault();
      openSort();
    });
    sortMenu.addEventListener('click', event => {
      const option = event.target.closest('[role="menuitemradio"]');
      if (!option) return;
      setSort(option.value);
      closeSort();
      sort.focus();
      updateResults();
    });
    sortMenu.addEventListener('keydown', event => {
      const index = sortOptions.indexOf(document.activeElement);
      const count = sortOptions.length;
      switch (event.key) {
        case 'ArrowDown': sortOptions[(index + 1) % count].focus(); break;
        case 'ArrowUp': sortOptions[(index + count - 1) % count].focus(); break;
        case 'Home': sortOptions[0].focus(); break;
        case 'End': sortOptions[count - 1].focus(); break;
        case 'Escape': closeSort(); sort.focus(); break;
        case 'Tab': closeSort(); sort.focus(); return;
        default: return;
      }
      event.preventDefault();
    });
    document.addEventListener('pointerdown', event => {
      if (!event.target.closest('.sort-field')) closeSort();
    });
    find('.sort-field').addEventListener('focusout', event => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeSort();
    });
    mobilePdp.addEventListener('change', positionTools);
    document.addEventListener('click',event => {
      const link = event.target.closest('a[href]');
      if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target) return;
      const url = new URL(link.href);
      const menuRoute = link.closest('#header,#mmenu') && url.pathname.endsWith('/index.html') && url.hash.match(/^#shop\/([a-z]+)(?:\/([\w-]+))?$/);
      if (url.origin !== location.origin) return;
      if (!menuRoute && (url.pathname !== location.pathname || url.searchParams.has('product') || url.hash)) return;
      event.preventDefault();
      const settings = menuRoute ? new URLSearchParams({category:menuRoute[1]}) : url.searchParams;
      if (menuRoute?.[2]) settings.set('filter',menuRoute[2]);
      if (sort.value) settings.set('sort',sort.value);
      const clickedTab = link.hasAttribute('data-collection');
      const pastControls = collectionLayout.getBoundingClientRect().top < categories.getBoundingClientRect().bottom;
      saveRoute(settings,'pushState');
      selectCollection(settings);
      if (!clickedTab) find('.collection-cover').scrollIntoView({block:'start'});
      else if (pastControls) collectionLayout.scrollIntoView({block:'start'});
    });
    window.addEventListener('popstate',()=>selectCollection(readRoute()));
    positionTools();
    selectCollection(readRoute());
    if (location.hash === '#catalog-search' && !toolbar.hidden) {
      if (mobilePdp.matches) openTool('search');
      else search.focus();
    }
  }
    const emiDialog = document.getElementById('emi-dialog');
    root.addEventListener('click',event => {
      const trigger = event.target.closest('[data-emi]');
      if (!trigger) return;
      const product = P[trigger.dataset.emi];
      const amounts = emiAmounts(product.price);
      const dates = ['Today','In 1 month','In 2 months'];
      emiDialog.querySelector('#emi-product').textContent = product.n;
      emiDialog.querySelector('#emi-now').textContent = inr(amounts[0])+' now';
      emiDialog.querySelector('#emi-total').textContent = inr(product.price);
      emiDialog.querySelector('#emi-payments').innerHTML = amounts.map((amount,i) =>
        `<li><i aria-hidden="true"></i><b>${inr(amount)}</b><span>${dates[i]}</span></li>`).join('');
      trigger.focus({preventScroll:true});
      emiDialog.showModal();
    });
    emiDialog.addEventListener('click',event => {
      if (event.target !== emiDialog) return;
      const rect = emiDialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) emiDialog.close();
    });
  if (root.hasAttribute('data-engine-page')) showProduct(P.engine);
  else if (params.get('product') === 'engine') location.replace('engine-240.html' + location.hash);
  else if (params.has('product')) {
    const id = params.get('product');
    showProduct(Object.hasOwn(P, id) ? P[id] : null);
  }
  else showCollection();
})();

