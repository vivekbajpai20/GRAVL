/* Engine 240 editorial template. Published model data: gravlspace.com/products/gravl-engine-240 */
const engine240 = (() => {
  const {ARROW, P, addButton, inr, productUrl, setupFAQ} = gravlStorefront;
  const features = [
    ['Combined output','240W','Connect two compatible devices for up to 140W through the built-in cable and 100W through the USB-C port.'],
    ['Cell capacity','27,000mAh','A lithium-polymer battery stores power for your laptop, tablet and phone between sockets.'],
    ['Battery energy','97.2Wh','This is the battery’s stored energy in watt-hours. Check your airline’s power-bank policy before travelling.'],
    ['Built-in USB-C','140W','The attached cable can supply up to 140W to a compatible laptop and also recharge the Engine.']
  ];
  const specs = [
    ['Model','Engine 240 · GPB005'],['Combined output','240W (140W + 100W)'],['Battery','27,000mAh lithium-polymer · 97.2Wh'],
    ['Built-in cable','USB-C · up to 140W input and output'],['USB-C port','Up to 100W input and output'],['USB-A port','Up to 22.5W output'],
    ['Display','Battery percentage and live output'],['Dimensions','162 × 56 × 50mm'],['Weight','730g']
  ];
  const parts = [
    {name:'Built-in USB-C cable',image:'cable',x:67,y:15,description:'The attached cable handles up to 140W in either direction. Use it to charge a compatible laptop or refill the Engine.'},
    {name:'Smart display',image:'display',x:58,y:37,description:'See the battery percentage and live output together, so you can check what your devices are drawing.'},
    {name:'Battery housing',image:'battery',x:43,y:66,description:'Inside the grey housing is a 27,000mAh lithium-polymer battery with 97.2Wh of stored energy.'}
  ];
  const featureCards = [
    {
      title:'Dual-device charging',
      description:'Charge two compatible devices at once with up to <strong>140W</strong> through the built-in USB-C cable and <strong>100W</strong> through the USB-C port.',
      image:'output', value:'240W', unit:'Combined output'
    },
    {
      title:'High-capacity battery',
      description:'The lithium-polymer battery stores <strong>97.2Wh</strong> for laptops, tablets and phones.',
      image:'battery', value:'27,000', unit:'mAh cell capacity'
    },
    {
      title:'Smart power display',
      description:'Read the remaining battery percentage and see the <strong>live power draw</strong> from connected devices.',
      image:'display', value:'Live', unit:'Power readouts'
    },
    {
      title:'Built-in USB-C cable',
      description:'The attached cable delivers up to <strong>140W in either direction.</strong> Use it to charge a compatible laptop or recharge the Engine 240.',
      image:'cable', value:'140W', unit:'USB-C input and output'
    }
  ];
  const useCases = [
    ['Remote work','work','Keep a compatible laptop and phone charging when your next desk is away from an outlet.'],
    ['Airport layovers','airport','Top up your phone and earbuds while you wait to board.'],
    ['Train journeys','train','Keep your tablet charged for reading or working from the window seat.'],
    ['Studio sessions','studio','Use the built-in USB-C cable to keep a compatible laptop powered through an edit.'],
    ['Café study','cafe','Give your tablet a top-up while you review notes or work through a reading list.'],
    ['Location shoots','shoot','Keep your phone charged for shot lists, calls and directions between setups.']
  ];
  const heading = (id,text) => `<div class="sec-head"><h2 class="h2" id="${id}">${text}</h2></div>`;
  const buyLink = (label,href) => `<a href="${href}">${label}</a>`;
  const listingImages = [
    ['Product view','GravlEngine2401.webp?v=1792132927'],
    ['Listing image 2','ENGINE2.png?v=1786089295'],
    ['Listing image 3','ENGINE3.png?v=1786089295'],
    ['Listing image 4','ENGINE4.png?v=1786089296'],
    ['Listing image 5','ENGINE5.png?v=1786089296'],
    ['Listing image 6','ENGINE6.png?v=1786089295'],
    ['Listing image 7','ENGINE7.png?v=1786089296'],
    ['Listing image 8','ENGINE8.png?v=1786089296'],
    ['Listing image 9','ENGINE10.png?v=1786089296'],
  ].map(([label, file]) => [label, 'https://www.gravlspace.com/cdn/shop/files/' + file + '&width=1400']);
  const buyBox = {
    description: 'Power for laptops and phones.<br>Up to 240W across two devices.',
    emiPreview: {monthly:623, options:2},
    stockPreview: 8,
    finish: {label:'Grey', colour:'#646975'},
    facts: ['27,000mAh capacity','240W total output','140W built-in USB-C','97.2Wh battery'],
    benefits: [['shipping','Free shipping'],['warranty','4-year warranty'],['certified','BIS certified']]
  };
  const buyingDetails = [
    ['Description &amp; compatibility',`Charge two devices at once with up to 140W through the built-in USB-C cable and 100W through the USB-C port. Output depends on the device and charging protocol.<br>${buyLink('Full specifications','#technical')}`],
    ['What’s in the box','Engine 240 power bank, welcome kit and user manual.'],
    ['Shipping &amp; replacements',`Free shipping to serviceable pin codes in India. Report damaged, defective or incorrect items within 48 hours of delivery.<br>${buyLink('Shipping and Return Policy','shipping-policy.html')}`],
    ['4-year warranty',`The full product is covered for one year. Register within 30 days for three additional years of battery coverage.<br>${buyLink('Register your warranty','https://www.gravlspace.com/pages/register-warranty')}`],
  ];
  const productQuestions = [
    ['Can the Engine 240 charge a laptop?', 'Yes. The built-in USB-C cable delivers up to 140W to compatible laptops. The charging speed depends on the device and its supported charging protocol.'],
    ['Can I charge two devices at once?', 'Yes. Use the built-in USB-C cable for up to 140W and the separate USB-C port for up to 100W, with up to 240W combined output.'],
    ['How do I recharge the Engine 240?', 'Connect the built-in USB-C cable to a compatible USB-C charger. The Engine supports charging input of up to 140W.'],
    ['What does the display show?', 'It shows the remaining battery percentage and live output, so you can see how much power your connected devices are drawing.'],
    ['Can I use my own charging cable?', 'Yes. The separate USB-C port delivers up to 100W and the USB-A port delivers up to 22.5W. Use a cable suited to your device and its charging power.'],
    ['How does the 4-year warranty work?', `The full product is covered for one year. ${buyLink('Register within 30 days','https://www.gravlspace.com/pages/register-warranty')} for three additional years of battery coverage.`]
  ];
  function buyingInfo() {
    return `<section class="pdp-buying-info" aria-label="Product details, recommendations, and support">
      <div class="faq-questions" role="group" aria-label="Product details"></div>
      <aside class="pdp-pairings" aria-labelledby="pdp-pairings-title">
        <h2 id="pdp-pairings-title">Pairs well with</h2>
        <ul class="pdp-pairings-list">
          ${[P.arc, P.qi].map(product => `<li class="pdp-pairing" aria-labelledby="pairing-${product.id}">
            <img src="assets/products/${product.id}.webp" alt="" loading="lazy">
            <div class="pdp-pairing-body">
              <div class="pdp-pairing-meta">
                <h3 id="pairing-${product.id}"><a href="${productUrl(product)}">${product.n}</a></h3>
                <span>${inr(product.price)}</span>
              </div>
              <p>${product.spec}</p>
              ${addButton(product, 'pdp-pairing-add')}
            </div>
          </li>`).join('')}
        </ul>
      </aside>
      <aside class="pdp-contact" aria-labelledby="pdp-contact-title">
        <h2 id="pdp-contact-title">Need help choosing?</h2>
        <p>We can help you find the right power bank for your devices.</p>
        <a class="link" href="mailto:care@gravlspace.com">Contact GRAVL <span aria-hidden="true">${ARROW}</span></a>
      </aside>
    </section>`;
  }
  function flipTile({id, classes, title, value, detail, href, link}) {
    const label = value ? `${title}, ${value}` : title;
    return `<article class="bento-flip ${classes}">
      <button class="flip-toggle" type="button" aria-label="${label}" aria-expanded="false" aria-controls="${id}"></button>
      <div class="flip-surface">
        <div class="flip-face flip-front" aria-hidden="true">
          ${value ? `<span class="flip-label">${title}</span><strong class="flip-value">${value}</strong>` : `<span class="flip-title">${title}</span>`}
        </div>
        <div class="flip-face flip-back" id="${id}" inert>
          <strong class="flip-label">${title}</strong>
          <p>${detail}</p>
          ${href ? `<a class="link" href="${href}">${link} <span aria-hidden="true">${ARROW}</span></a>` : ''}
        </div>
      </div>
    </article>`;
  }
  function sections() {
    return `<div class="pdp-chapters" id="highlights">
      <section class="sec pdp-highlights" aria-labelledby="highlight-title">${heading('highlight-title','Engine 240 at a glance.')}
        <div class="pdp-bento">
          ${features.map(([title,value,detail],index)=>flipTile({id:`engine-highlight-${index}`,classes:'metric-tile',title,value,detail})).join('')}
          <a class="bento-photo scene-wide" href="#showreel" aria-label="Watch the Engine 240 showreel"><img src="assets/engine-highlight-workspace.jpg" alt="" width="1440" height="720" loading="lazy"></a>
          ${flipTile({id:'engine-highlight-cable',classes:'bento-note note-left',title:'The cable comes with it.',detail:'Take the 140W lead straight from your bag to your laptop.',href:'#look-closer',link:'Look closer'})}
          <div class="bento-photo scene-tall"><img src="assets/engine-highlight-travel.jpg" alt="Engine 240 beside a travel bag in an airport lounge" width="1254" height="1254" loading="lazy"></div>
          ${flipTile({id:'engine-highlight-display',classes:'bento-note note-right',title:'Power, on display.',detail:'Read your charge level and live output with a glance.',href:'#technical',link:'Specifications'})}
          <div class="bento-photo scene-detail"><img src="assets/engine-highlight-display.jpg" alt="Close-up of the Engine 240 display and braided cable beside a laptop" width="1440" height="720" loading="lazy"></div>
        </div>
      </section>
      <div class="pdp-dark on-dark">
      <section class="sec engine-features" id="in-use" aria-labelledby="feature-title">${heading('feature-title','Engine 240 <em>features.</em>')}
        <div class="engine-feature-cards">
          ${featureCards.map(({title,description,image,value,unit}) => `<article class="engine-feature-card">
            <div class="engine-feature-photo"><img src="assets/engine-features/${image}.jpg" alt="${image === 'output' ? 'The Engine 240 charges a laptop and a phone at the same time, with a separate USB-C connection for each device.' : ''}" width="960" height="960" loading="lazy"></div>
            <div class="engine-feature-copy">
              <h3>${title}</h3>
              <p>${description}</p>
            </div>
            <div class="engine-feature-stat"><strong>${value}</strong><span>${unit}</span></div>
          </article>`).join('')}
        </div>
      </section>
      <section class="sec" id="look-closer" aria-labelledby="closer-title">
        <div class="sec-head"><h2 class="h2" id="closer-title">Look <em>closer.</em></h2><p>Select a feature to explore the Engine 240.</p></div>
        <div class="engine-explorer"><div class="engine-overview"><div class="part-plane"><img src="assets/engine-features/explorer.jpg" alt="Engine 240 with selectable component markers" loading="lazy">
          ${parts.map((part,i)=>`<button class="set-marker" type="button" data-part="${i}" aria-label="${part.name}" aria-controls="part-detail-${i}" style="left:${part.x}%;top:${part.y}%">+</button>`).join('')}</div></div>
          <div class="engine-explain"><div class="part-lens" aria-hidden="true"><img src="assets/engine-features/cable.jpg" alt="" loading="lazy"></div>
            <div class="part-list">${parts.map((part,i)=>`<div class="part-row"><button data-part="${i}" type="button" aria-controls="part-detail-${i}"><span aria-hidden="true">${String.fromCharCode(65+i)}</span>${part.name}</button><div id="part-detail-${i}" class="part-answer"><div><p>${part.description}</p></div></div></div>`).join('')}</div>
          </div></div>
      </section>
      <section class="sec engine-use-cases" id="lifestyle" aria-labelledby="lifestyle-title">
        <div class="sec-head">
          <h2 class="h2" id="lifestyle-title">Engine 240 <em>in use.</em></h2>
          <div class="panel-nav engine-use-nav">
            <button class="arrow prev" type="button" data-dir="-1" aria-label="Previous use cases" aria-controls="engine-use-rail" disabled><span aria-hidden="true">${ARROW}</span></button>
            <button class="arrow" type="button" data-dir="1" aria-label="Next use cases" aria-controls="engine-use-rail"><span aria-hidden="true">${ARROW}</span></button>
          </div>
        </div>
        <ul class="engine-use-rail" id="engine-use-rail" role="list" aria-label="Engine 240 lifestyle use cases" tabindex="0">
            ${useCases.map(([title,image,copy],index) => `<li class="engine-use-slot"${index > 3 ? ' hidden' : ''}><article class="engine-use-card">
              <img src="assets/engine-lifestyle/${image}.jpg" alt="" loading="lazy">
              <div class="engine-use-caption">
                <button class="engine-use-toggle" type="button" aria-pressed="false">${title}</button>
                <p>${copy}</p>
              </div>
            </article></li>`).join('')}
        </ul>
      </section>
      <section class="sec engine-showreel" id="showreel" aria-label="Engine 240 showreel">
        <div class="engine-reel-stage">
          <div class="video-review engine-film">
            <video playsinline muted preload="none"
              src="https://www.gravlspace.com/cdn/shop/videos/c/vp/a4830d38f7ee419fb0474332993b10cc/a4830d38f7ee419fb0474332993b10cc.HD-1080p-7.2Mbps-89081831.mp4?v=0"
              poster="assets/engine-studio.webp"
              aria-label="GRAVL Engine 240 product video"></video>
            <button class="video-review-play" type="button" aria-label="Play Engine 240 showreel">
              <span class="video-play-disc" aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </section>
      <section class="sec pdp-technical" id="technical" aria-labelledby="tech-title">${heading('tech-title','Technical <em>specifications.</em>')}
        <table aria-labelledby="tech-title"><tbody>${specs.map(([label,value])=>`<tr><th scope="row">${label}</th><td>${value}</td></tr>`).join('')}</tbody></table>
      </section>
      <section class="sec engine-faq" id="engine-faq" aria-labelledby="engine-faq-title">
        <div class="sec-head engine-faq-heading">
          <h2 class="h2" id="engine-faq-title">Your questions, <em>answered.</em></h2>
          <p>Answers about charging, ports, and warranty coverage.</p>
        </div>
        <div class="faq-questions" role="group" aria-label="Engine 240 questions"></div>
      </section>
      </div>
      </div>`;
  }
  function setupUseCases(section) {
    const rail = section.querySelector('.engine-use-rail');
    const slots = Array.from(rail.children);
    const cards = slots.map(slot => slot.querySelector('.engine-use-card'));
    const singleCard = matchMedia('(max-width: 760px)');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const previous = section.querySelector('[data-dir="-1"]');
    const next = section.querySelector('[data-dir="1"]');
    let start = 0;
    let active = null;
    let touchStart;
    let slideAnimations = [];

    function expand(card) {
      if (active === card) return;
      active?.classList.remove('is-expanded');
      active?.querySelector('button').setAttribute('aria-pressed','false');
      card.classList.add('is-expanded');
      card.querySelector('button').setAttribute('aria-pressed','true');
      active = card;
    }
    function stopSlide() {
      slideAnimations.forEach(animation => animation.cancel());
      slideAnimations = [];
      rail.querySelectorAll('.engine-use-exit').forEach(slot => slot.remove());
      rail.classList.remove('is-sliding');
    }
    function animateSlide(before, direction) {
      const bounds = rail.getBoundingClientRect();
      const timing = {duration:440,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'};
      const animations = [];
      slots.forEach((slot,i) => {
        const card = cards[i];
        const from = before.get(card);
        if (slot.hidden) {
          if (!from) return;
          const exit = slot.cloneNode(true);
          exit.hidden = false;
          exit.inert = true;
          exit.classList.add('engine-use-exit');
          exit.style.left = `${from.left - bounds.left}px`;
          exit.style.width = `${from.width}px`;
          rail.append(exit);
          const distance = direction > 0 ? bounds.left - from.right : bounds.right - from.left;
          animations.push(exit.animate([{transform:'none',opacity:1},{transform:`translateX(${distance}px)`,opacity:0}],timing));
          return;
        }

        // Start retained cards at their current positions, even if an arrow is clicked mid-slide.
        const to = card.getBoundingClientRect();
        const origin = direction > 0 ? bounds.right : bounds.left - to.width;
        animations.push(card.animate([
          {transform:`translateX(${(from?.left ?? origin) - to.left}px)`,width:`${from?.width ?? to.width}px`,opacity:from ? 1 : .6},
          {transform:'none',width:`${to.width}px`,opacity:1}
        ],timing));
      });
      slideAnimations = animations;
      Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
        if (slideAnimations === animations) stopSlide();
      });
    }
    function showSlide(index, animate = false) {
      const mobile = singleCard.matches;
      const visibleCount = mobile ? 2 : 4;
      const limit = slots.length - (mobile ? 1 : visibleCount);
      const target = Math.max(0, Math.min(index, limit));
      const direction = Math.sign(target - start);
      if (animate && !direction) return;
      const moving = animate && motion.matches;
      const before = moving ? new Map(cards.filter(card => !card.parentElement.hidden)
        .map(card => [card,card.getBoundingClientRect()])) : null;
      if (slideAnimations.length) stopSlide();
      rail.classList.toggle('is-sliding',moving);
      start = target;
      slots.forEach((slot,i) => {
        const preview = mobile && i === start + 1;
        slot.hidden = i < start || i >= start + visibleCount;
        slot.inert = preview;
        slot.toggleAttribute('data-preview', preview);
      });
      if (mobile || !active || active.parentElement.hidden) expand(cards[start]);
      previous.disabled = start === 0;
      next.disabled = start === limit;
      if (before) animateSlide(before,direction);
    }
    section.querySelector('.engine-use-nav').addEventListener('click', event => {
      const button = event.target.closest('[data-dir]');
      if (button) showSlide(start + Number(button.dataset.dir),true);
    });
    rail.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || slideAnimations.length) return;
      const card = event.target.closest('.engine-use-card');
      if (card) expand(card);
    });
    rail.addEventListener('click', event => {
      const card = event.target.closest('.engine-use-card');
      if (!card) return;
      if (slideAnimations.length) stopSlide();
      expand(card);
    });
    rail.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const cardWasFocused = event.target !== rail;
      event.preventDefault();
      showSlide(start + (event.key === 'ArrowRight' ? 1 : -1),true);
      const focused = document.activeElement;
      if (cardWasFocused && (!rail.contains(focused) || focused.closest('[inert]'))) rail.focus({preventScroll:true});
    });
    rail.addEventListener('touchstart', event => {
      touchStart = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive:true});
    rail.addEventListener('touchend', event => {
      if (!touchStart) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.clientX;
      const dy = touch.clientY - touchStart.clientY;
      touchStart = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) showSlide(start - Math.sign(dx),true);
    }, {passive:true});
    rail.addEventListener('touchcancel', () => { touchStart = null; }, {passive:true});
    singleCard.addEventListener('change', () => showSlide(start));
    motion.addEventListener('change', stopSlide);
    showSlide(0);
  }
  function setupShowreel(film) {
    const video = film.querySelector('video');
    const playButton = film.querySelector('.video-review-play');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    let resumeOnView = true;
    let pausedForVisibility = false;

    const play = () => video.play().catch(() => {});
    function syncPlayback() {
      if (inView && !document.hidden) {
        if (resumeOnView && !reducedMotion.matches && video.paused && !video.ended) {
          video.muted = true;
          play();
        }
      } else if (!video.paused) {
        pausedForVisibility = true;
        video.pause();
      }
    }
    function showThumbnail() {
      const restoreFocus = document.activeElement === video;
      film.classList.remove('is-playing');
      video.controls = false;
      playButton.hidden = false;
      if (restoreFocus) playButton.focus({preventScroll:true});
    }

    playButton.addEventListener('click', () => {
      resumeOnView = true;
      play();
    });
    video.addEventListener('playing', () => {
      const restoreFocus = document.activeElement === playButton;
      film.classList.add('is-playing');
      video.controls = true;
      playButton.hidden = true;
      if (restoreFocus) video.focus({preventScroll:true});
    });
    video.addEventListener('pause', () => {
      if (!pausedForVisibility) resumeOnView = false;
      pausedForVisibility = false;
      if (video.paused) showThumbnail();
    });
    video.addEventListener('ended', showThumbnail);
    video.addEventListener('error', showThumbnail);
    new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .5;
      syncPlayback();
    }, {threshold:.5}).observe(film);
    document.addEventListener('visibilitychange', syncPlayback);
  }
  function setupSectionMotion(root) {
    const highlights = root.querySelector('.pdp-highlights');
    const showreel = root.querySelector('#showreel');
    const stage = showreel.querySelector('.engine-reel-stage');
    const film = stage.querySelector('.engine-film');
    const motion = matchMedia('(min-width: 1051px) and (prefers-reduced-motion: no-preference)');
    const syncHighlights = () => highlights.style.setProperty('--highlights-height', `${highlights.offsetHeight}px`);
    syncHighlights();
    const observer = new ResizeObserver(syncHighlights);
    observer.observe(highlights);

    let frame = 0;
    let previousProgress;
    function updateShowreel() {
      frame = 0;
      if (!motion.matches) return;
      const {top} = showreel.getBoundingClientRect();
      const start = parseFloat(getComputedStyle(showreel).paddingBlockStart);
      const expansionDistance = Math.max(1, (showreel.clientHeight - start * 2 - stage.offsetHeight) * .78);
      const progress = Math.min(1, Math.max(0, (-top - start) / expansionDistance));
      if (progress !== previousProgress) film.style.setProperty('--reel-progress', progress);
      previousProgress = progress;
    }
    function scheduleShowreel() {
      if (!frame && motion.matches) frame = requestAnimationFrame(updateShowreel);
    }
    addEventListener('scroll', scheduleShowreel, {passive:true});
    addEventListener('resize', scheduleShowreel, {passive:true});
    motion.addEventListener('change', scheduleShowreel);
    scheduleShowreel();
  }
  function mount(root) {
    const emiPreview = document.getElementById('pdp-emi-preview');
    root.querySelector('[aria-controls="pdp-emi-preview"]')?.addEventListener('click', () => emiPreview.showModal());
    const stage = root.querySelector('.pdp-stage');
    const galleryImage = stage.querySelector('.pdp-image');
    galleryImage.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !galleryImage.naturalWidth) return;
      const {left, top, width, height} = stage.getBoundingClientRect();
      const x = (event.clientX - left) / width * 100;
      const y = (event.clientY - top) / height * 100;
      galleryImage.style.transformOrigin = `${x}% ${y}%`;
      galleryImage.classList.add('is-zoomed');
    });
    galleryImage.addEventListener('pointerleave', () => galleryImage.classList.remove('is-zoomed'));
    setupFAQ(root.querySelector('.pdp-buying-info .faq-questions'),buyingDetails,'engine-detail');
    setupFAQ(root.querySelector('.engine-faq .faq-questions'),productQuestions,'engine-faq',0);
    root.querySelector('.pdp-bento').addEventListener('click', event => {
      const tile = event.target.closest('.bento-flip');
      if (!tile || event.target.closest('a')) return;
      const expanded = tile.classList.toggle('is-flipped');
      tile.querySelector('.flip-toggle').setAttribute('aria-expanded', String(expanded));
      tile.querySelector('.flip-back').inert = !expanded;
    });
    const explorer = root.querySelector('.engine-explorer');
    const lens = explorer.querySelector('.part-lens img');
    function selectPart(index) {
      const part = parts[index];
      lens.src = `assets/engine-features/${part.image}.jpg`;
      for (const button of explorer.querySelectorAll('[data-part]')) {
        const selected = Number(button.dataset.part) === index;
        if (button.classList.contains('set-marker')) {
          button.classList.toggle('is-highlighted',selected);
          button.setAttribute('aria-pressed',String(selected));
          button.textContent = selected ? '×' : '+';
        } else {
          button.setAttribute('aria-expanded',String(selected));
          button.parentElement.classList.toggle('selected',selected);
          const answer = button.nextElementSibling;
          answer.setAttribute('aria-hidden',String(!selected));
        }
      }
    }
    explorer.addEventListener('click',event=>{const button=event.target.closest('[data-part]');if(button) selectPart(Number(button.dataset.part));});
    selectPart(0);
    setupUseCases(root.querySelector('.engine-use-cases'));
    setupShowreel(root.querySelector('.engine-film'));
    setupSectionMotion(root);
  }
  return {buyBox,buyingInfo,listingImages,sections,mount};
})();
