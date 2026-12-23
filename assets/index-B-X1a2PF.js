(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={name:`Чистая форма`,demo:!0,contacts:{phone:``,email:``},accent:`#58664b`,hero:{widths:[560,900,1536],file:`interior`,alt:`Льняной диван в светлой гостиной с деревянным столиком`},processPhoto:`extraction.webp`},t=[{id:`sofa`,name:`Диван`,service:`Диваны`,price:1250,unit:`за место`,image:`sofa.webp`,alt:`Подлокотник и подушки светлого дивана`,description:`Сиденья, спинка и подлокотники. Для углового дивана считаем посадочные места.`},{id:`chair`,name:`Кресло`,service:`Кресла`,price:1800,unit:`за кресло`,image:`chair.webp`,alt:`Оливковое кресло с тканевой обивкой`,description:`Сиденье, спинка и обитые тканью подлокотники.`},{id:`mattress`,name:`Матрас`,service:`Матрасы`,price:2400,unit:`за матрас`,image:`mattress.webp`,alt:`Светлый стёганый матрас на деревянном основании`,description:`Одна сторона матраса. Вторую сторону и размер уточняем по фото.`},{id:`dining`,name:`Стул`,service:`Стулья`,price:650,unit:`за стул`,image:`dining.webp`,alt:`Стулья с графитовой обивкой у деревянного стола`,description:`Тканевые сиденья и спинки обеденных и рабочих стульев.`}],n=[{id:`regular`,label:`Обычное загрязнение`,extra:0},{id:`spots`,label:`Есть пятна`,extra:350},{id:`heavy`,label:`Сложное загрязнение`,extra:700}],r={seats:{default:3,min:2,max:8},quantity:{default:1,min:1,max:20},photoBytes:8388608},i=[`Не выбран`,`Звонок`,`Сообщение`],a=[{name:`Подготовка ткани`,x:24,y:35,copy:`Осматриваем обивку и пробуем состав на скрытом участке. Пятна разбираем отдельно с учётом ткани и происхождения.`},{name:`Экстракция`,x:58,y:56,copy:`Насадка подаёт раствор на поверхность и сразу собирает его вместе с размягчённым загрязнением.`},{name:`Сушка`,x:80,y:72,copy:`После чистки ткань остаётся влажной. Оставьте мебель открытой, обеспечьте движение воздуха и дождитесь высыхания.`}],o=[[`Оценка по фото`,`Достаточно общего вида предмета и крупного плана пятна, если оно есть.`],[`Согласование`,`Уточняем материал, объём работ, сумму и время визита.`],[`Выезд`,`Мастер привозит оборудование и осматривает обивку на месте.`],[`Чистка`,`Подбираем подходящий для ткани способ и обрабатываем согласованные участки.`],[`Сушка`,`Поясняем, как проветрить комнату и когда можно пользоваться мебелью.`]],s=[[`Сколько сохнет мебель?`,`Это зависит от толщины обивки, влажности и проветривания. После осмотра мастер подскажет ориентир. Пользоваться мебелью стоит после полного высыхания.`],[`Любую ли ткань можно почистить экстрактором?`,`Способ зависит от состава ткани и рекомендаций на ярлыке. Для деликатной обивки сначала проверяют, как она реагирует на влагу и средство.`],[`Уйдут ли старые пятна?`,`Результат зависит от происхождения пятна, давности и предыдущих попыток его убрать. Фото помогает оценить сложность, а проба на ткани — выбрать способ обработки.`],[`Нужно ли куда-то вывозить мебель?`,`Услуга выездная. Для работы на дому заранее освобождают подход к мебели и согласуют доступ к воде и розетке.`],[`Меняется ли цена после расчёта?`,`Да, предварительная сумма основана на количестве и состоянии мебели. Размер, материал и объём работ уточняются по фото или на осмотре до начала чистки.`]],c=e=>new Intl.NumberFormat(`ru-RU`,{maximumFractionDigits:0}).format(e)+` ₽`,l=e=>`./images/`+e;function u(e){let t=document.querySelector(e);if(!t)throw Error(`Missing element: ${e}`);return t}var d=`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 12h16m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.5"/></svg>`,f=`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" stroke="currentColor" stroke-width="1.5"/></svg>`,p=`<svg viewBox="0 0 34 34" fill="none" aria-hidden="true"><circle cx="17" cy="17" r="16" stroke="currentColor"/><path d="M8 15v-4h18v4M8 19v4h18v-4M17 8v18" stroke="currentColor" stroke-width="1.25"/></svg>`,m=e=>`href="#estimate" data-furniture="${e}"`,h=t[0],g=document.querySelector(`#app`);document.documentElement.style.setProperty(`--accent`,e.accent),g.innerHTML=`
  <a class="skip-link" href="#content">К содержанию</a>
  <header id="top" class="site-head">
    <div class="shell head-inner">
      <a class="brand" href="#top">${p}<span>${e.name}</span></a>
      <button class="menu-toggle" id="menu-toggle" type="button" aria-controls="nav" aria-expanded="false">Меню <span aria-hidden="true"></span></button>
      <nav id="nav" aria-label="Основная навигация">
        <a href="#services">Услуги</a><a href="#process">Как чистим</a><a href="#faq">Вопросы</a>
      </nav>
      <a class="head-cta" href="#estimate">Рассчитать ${f}</a>
    </div>
  </header>
  <main id="content">
    <section class="hero shell" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">Выездная химчистка мебели</p>
        <h1 id="hero-title">Чистая мебель.<br>У вас дома.</h1>
        <p class="hero-intro">Химчистка диванов, кресел, матрасов и стульев с выездом. Узнайте цену по типу мебели и количеству мест.</p>
        <a class="button button-primary hero-cta" href="#estimate">Рассчитать стоимость ${d}</a>
      </div>
      <figure class="hero-figure">
        <img src="${l(e.hero.file+`-900.webp`)}"
          srcset="${e.hero.widths.map(t=>`${l(e.hero.file+`-`+t+`.webp`)} ${t}w`).join(`, `)}"
          sizes="(max-width: 800px) 94vw, (max-width: 1530px) 56vw, 854px"
          alt="${e.hero.alt}" width="1536" height="1024" fetchpriority="high">
      </figure>
      <div class="quick-picks" aria-label="Быстрый выбор мебели">
        <p>Что почистим?</p>
        ${t.map(e=>`<a ${m(e.id)}>${e.service} ${f}</a>`).join(``)}
      </div>
      ${e.demo?`<p class="demo-note">Демонстрационный сайт · иллюстрации созданы для проекта</p>`:``}
    </section>

    <section class="shell section services" id="services" aria-labelledby="services-title">
      <div class="section-head split-head">
        <h2 id="services-title">Что мы чистим</h2>
        <p>В прайсе — стартовые цены за предмет или посадочное место. Материал и состояние уточняем по фото.</p>
      </div>
      <ul class="price-list">
        ${t.map(e=>`
          <li class="price-row">
            <img src="${l(e.image)}" alt="${e.alt}" width="136" height="104" loading="lazy" decoding="async">
            <div class="price-copy"><h3>${e.service}</h3><p>${e.description}</p></div>
            <div class="price-meta"><strong>от ${c(e.price)}</strong><span>${e.unit}</span></div>
            <a ${m(e.id)} class="row-link" aria-label="Рассчитать стоимость: ${e.service}">${f}</a>
          </li>
        `).join(``)}
      </ul>
      ${e.demo?`<p class="fine-print">Цены приведены для демонстрации расчёта.</p>`:``}
    </section>

    <section class="process" id="process" aria-labelledby="process-title">
      <div class="shell process-grid">
        <div class="process-copy">
          <p class="eyebrow">Как чистим</p>
          <h2 id="process-title">Обивка<br> крупным планом</h2>
          <p class="process-intro">Три момента, которые определяют, как пройдёт чистка. Нажмите на точку на фото или выберите шаг ниже.</p>
          <div class="process-options" aria-label="Этапы чистки">
            ${a.map((e,t)=>`
              <button type="button" data-step="${t}" aria-pressed="${t===1}" aria-controls="step-description">
                <span>0${t+1}</span>${e.name}
              </button>
            `).join(``)}
          </div>
          <p class="step-description" id="step-description" aria-live="polite">${a[1].copy}</p>
        </div>
        <figure class="process-figure">
          <div class="process-image">
            <img src="${l(e.processPhoto)}" width="1152" height="864" loading="lazy" decoding="async" alt="Мастер прижимает прозрачную насадку экстрактора к тканевой обивке">
            ${a.map((e,t)=>`
              <button class="hotspot" type="button" style="--x:${e.x}%;--y:${e.y}%"
                data-step="${t}" aria-label="${e.name}" aria-controls="step-description" aria-pressed="${t===1}">0${t+1}</button>
            `).join(``)}
          </div>
          <figcaption>Иллюстрация процесса экстракционной чистки</figcaption>
        </figure>
      </div>
    </section>

    <section class="shell section estimate" id="estimate" aria-labelledby="estimate-title">
      <div class="section-head split-head">
        <h2 id="estimate-title">Сколько стоит чистка</h2>
        <p>Выберите предмет, количество и состояние обивки. Сумма обновится сразу.</p>
      </div>
      <form class="estimate-grid" id="estimate-form">
        <div class="estimate-controls">
          <fieldset>
            <legend>Мебель</legend>
            <div class="object-options">
              ${t.map((e,t)=>`
                <label class="choice"><input name="furniture" type="radio" value="${e.id}" ${t===0?`checked`:``}><span>${e.name}</span></label>
              `).join(``)}
            </div>
          </fieldset>
          <div class="form-columns numbers">
            <div class="form-field" id="seats-field">
              <label for="seats">Мест в одном диване</label>
              <select name="seats" id="seats">
                ${Array.from({length:r.seats.max-r.seats.min+1},(e,t)=>t+r.seats.min).map(e=>`<option ${e===r.seats.default?`selected`:``}>${e}</option>`).join(``)}
              </select>
            </div>
            <div class="form-field">
              <label for="quantity">Количество предметов</label>
              <div class="number-control">
                <button type="button" data-quantity="-1" aria-label="Уменьшить количество">−</button>
                <input type="number" name="quantity" id="quantity" min="${r.quantity.min}" max="${r.quantity.max}" value="${r.quantity.default}" inputmode="numeric" required>
                <button type="button" data-quantity="1" aria-label="Увеличить количество">+</button>
              </div>
            </div>
          </div>
          <div class="form-field">
            <label for="condition">Состояние обивки</label>
            <select name="condition" id="condition">
              ${n.map(e=>`<option value="${e.id}">${e.label}${e.extra?` (+`+c(e.extra)+` за предмет)`:``}</option>`).join(``)}
            </select>
          </div>
        </div>
        <aside class="estimate-summary" aria-labelledby="summary-title">
          <p class="eyebrow" id="summary-title">Предварительная стоимость</p>
          <output class="estimate-total" id="estimate-total" for="quantity seats condition" aria-live="polite">от ${c(h.price*r.seats.default)}</output>
          <dl class="formula">
            <div><dt id="base-label">Диван</dt><dd id="base-price"></dd></div>
            <div id="extra-row" hidden><dt>Обработка загрязнений</dt><dd id="extra-price"></dd></div>
          </dl>
          <p class="estimate-note">Точную сумму согласуют по фото и после осмотра обивки.${e.demo?` В расчёте используются демо-цены.`:``}</p>
        </aside>
        <div class="estimate-request">
          <div class="form-field">
            <label for="area">Город или район <span>для примера заявки</span></label>
            <input name="area" id="area" type="text" minlength="2" maxlength="60" spellcheck="false"
              placeholder="Например, Сокол" aria-describedby="area-hint" required>
            <small id="area-hint">Обязательное поле. Адрес для расчёта не нужен.</small>
          </div>
          <details class="form-extras" id="form-extras">
            <summary>Фото, дата и способ связи <small>необязательно</small></summary>
            <div class="extras-body">
              <div class="form-field">
                <label for="photo">Фото мебели</label>
                <input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="photo-hint photo-error">
                <small id="photo-hint">JPG, PNG или WebP, до 8 МБ. Фото остаётся на устройстве.</small>
                <p id="photo-error" class="field-error" aria-live="polite"></p>
                <div class="preview" id="photo-preview" hidden>
                  <img alt="Предпросмотр выбранного фото мебели">
                  <button type="button" class="text-link" id="remove-photo">Убрать фото</button>
                </div>
              </div>
              <div class="form-columns">
                <div class="form-field">
                  <label for="visit-date">Желаемая дата</label>
                  <input type="date" id="visit-date" name="date">
                </div>
                <div class="form-field">
                  <label for="method">Способ связи</label>
                  <select id="method" name="method">${i.map(e=>`<option>${e}</option>`).join(``)}</select>
                </div>
              </div>
            </div>
          </details>
          <div class="form-actions">
            <button class="button button-primary" type="submit">Посмотреть заявку ${d}</button>
            <button class="text-link" type="reset">Сбросить</button>
          </div>
        </div>
      </form>
    </section>

    <section class="shell section visit" aria-labelledby="visit-title">
      <h2 id="visit-title">Как проходит выезд</h2>
      <ol class="visit-steps">${o.map(([e,t],n)=>`<li><span aria-hidden="true">0${n+1}</span><h3>${e}</h3><p>${t}</p></li>`).join(``)}</ol>
    </section>

    <section class="shell section faq" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Частые вопросы</h2>
      <div>${s.map(([e,t])=>`<details><summary>${e}</summary><p>${t}</p></details>`).join(``)}</div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell footer-inner">
      <div><a class="brand" href="#top">${p}<span>${e.name}</span></a>
        <p>${e.demo?`Демонстрационный сайт выездной химчистки мебели.`:`Выездная химчистка мебели.`}</p>
        ${e.contacts.phone?`<a href="tel:${e.contacts.phone}">${e.contacts.phone}</a>`:``}
        ${e.contacts.email?`<a href="mailto:${e.contacts.email}">${e.contacts.email}</a>`:``}
      </div>
      <a class="button button-outline" href="#estimate">Рассчитать стоимость ${d}</a>
    </div>
  </footer>

  <dialog id="request-dialog" aria-labelledby="request-title" aria-describedby="request-note">
    <form method="dialog" class="dialog-close">
      <button type="submit" aria-label="Закрыть окно" autofocus>×</button>
    </form>
    <p class="eyebrow">Пример для мастера</p>
    <h2 id="request-title">Ваша заявка</h2>
    <p id="request-note">Это демо, заявка не отправлена.</p>
    <dl id="request-summary"></dl>
    <form method="dialog"><button class="button button-primary" type="submit">Вернуться к расчёту ${d}</button></form>
  </dialog>
`,function(){let e=u(`#menu-toggle`),i=u(`#nav`),o=t=>{e.setAttribute(`aria-expanded`,String(t)),i.classList.toggle(`open`,t)};e.addEventListener(`click`,()=>o(e.getAttribute(`aria-expanded`)===`false`)),i.addEventListener(`click`,e=>{e.target instanceof HTMLAnchorElement&&o(!1)}),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&e.getAttribute(`aria-expanded`)===`true`&&(o(!1),e.focus())}),window.matchMedia(`(min-width: 801px)`).addEventListener(`change`,()=>o(!1));let s=document.querySelectorAll(`[data-step]`),l=u(`#step-description`);s.forEach(e=>{e.addEventListener(`click`,()=>{let t=a[Number(e.dataset.step)];t&&(s.forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.step===e.dataset.step))),l.textContent=t.copy)})});let d=u(`#estimate-form`),f=u(`#quantity`),p=u(`#seats-field`),m=u(`#seats`),h=u(`#condition`),g=u(`#area`),_=u(`#visit-date`),v=u(`#method`),y=u(`#form-extras`),b=u(`#photo`),x=u(`#photo-preview`),S=u(`#photo-preview img`),C=u(`#photo-error`),w=u(`#estimate-total`),T=u(`#base-label`),E=u(`#base-price`),D=u(`#extra-row`),O=u(`#extra-price`),k=document.querySelectorAll(`[data-quantity]`),A=u(`#request-dialog`),j=u(`#request-summary`),M=new Date;_.min=[M.getFullYear(),String(M.getMonth()+1).padStart(2,`0`),String(M.getDate()).padStart(2,`0`)].join(`-`);function N(){let e=u(`input[name="furniture"]:checked`),r=t.find(t=>t.id===e.value)??t[0],i=f.valueAsNumber,a=i*(r.id===`sofa`?Number(m.value):1),o=n.find(e=>e.id===h.value)??n[0],s=r.price*a,c=o.extra*i;return{item:r,count:i,units:a,base:s,surcharge:c,selectedCondition:o,total:s+c}}function P(){let{item:e,count:t,units:n,base:i,surcharge:a,selectedCondition:o,total:s}=N();p.hidden=e.id!==`sofa`,m.disabled=p.hidden,k.forEach(e=>{e.disabled=Number(e.dataset.quantity)<0?t<=r.quantity.min:t>=r.quantity.max});let l=f.validity.valid;w.value=l?`от ${c(s)}`:`—`,T.textContent=`${e.name} · ${e.unit}`,E.textContent=l?`${c(e.price)} × ${n} = ${c(i)}`:`—`,D.hidden=!l||!a,O.textContent=l&&a?`${c(o.extra)} × ${t} = ${c(a)}`:``}d.addEventListener(`input`,P),d.addEventListener(`change`,P),k.forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.quantity),n=Number.isFinite(f.valueAsNumber)?Math.trunc(f.valueAsNumber):r.quantity.default;f.value=String(Math.max(r.quantity.min,Math.min(r.quantity.max,n+t))),P()})}),document.querySelectorAll(`[data-furniture]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=t.find(t=>t.id===e.dataset.furniture);n&&(u(`input[name="furniture"][value="${n.id}"]`).checked=!0,P())})});let F=``;function I(){F&&URL.revokeObjectURL(F),F=``,S.removeAttribute(`src`),x.hidden=!0}function L(){I(),b.value=``,b.setCustomValidity(``),C.textContent=``}function R(e){I(),b.setCustomValidity(e),C.textContent=e}b.addEventListener(`change`,()=>{I(),b.setCustomValidity(``),C.textContent=``;let e=b.files?.[0];e&&(![`image/jpeg`,`image/png`,`image/webp`].includes(e.type)||e.size>r.photoBytes?R(`Выберите файл JPG, PNG или WebP размером до 8 МБ.`):(F=URL.createObjectURL(e),S.src=F,x.hidden=!1))}),S.addEventListener(`error`,()=>{F&&R(`Не удалось открыть фото. Выберите другой файл.`)}),u(`#remove-photo`).addEventListener(`click`,()=>{L(),b.focus()});function z(){let e=g.value.trim(),t=/^[\p{L}][\p{L}\p{M} .’'-]{1,59}$/u.test(e);g.setCustomValidity(e&&!t?`Укажите только название города или района, без улицы и номера дома.`:``),g.value&&!e&&g.setCustomValidity(`Укажите город или район.`)}g.addEventListener(`input`,z),d.addEventListener(`invalid`,e=>{e.target instanceof HTMLElement&&y.contains(e.target)&&(y.open=!0)},!0),d.addEventListener(`reset`,()=>{queueMicrotask(()=>{L(),g.setCustomValidity(``),y.open=!1,P()})}),d.addEventListener(`submit`,e=>{if(e.preventDefault(),z(),!d.reportValidity())return;let{item:t,count:n,units:r,selectedCondition:i,total:a}=N(),o=[[`Мебель`,`${t.name} × ${n}${t.id===`sofa`?` · всего мест: ${r}`:``}`],[`Состояние`,i.label],[`Город или район`,g.value.trim()],[`Желаемая дата`,_.value?new Date(_.value+`T12:00:00`).toLocaleDateString(`ru-RU`):`Не выбрана`],[`Способ связи`,v.value],[`Фото`,F?`Добавлено к предпросмотру`:`Не добавлено`],[`Предварительная стоимость`,`от ${c(a)}`]];j.replaceChildren(...o.map(([e,t])=>{let n=document.createElement(`div`),r=document.createElement(`dt`),i=document.createElement(`dd`);return r.textContent=e??``,i.textContent=t??``,n.append(r,i),n})),A.showModal()}),P()}();