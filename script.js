(function() {
    const root = document.getElementById('tp-map-instance'); const points = [{"id":1776426574901,"name":"Кемпинг на базе отдыха «Осетрово»","type":"eco","desc":"Просторная территория базы «Осетрово» охватывает около 6 гектаров, включает собственную береговую линию протяженностью более 300 метров. На территории – песчаный пляж, волейбольная и детская площадки, кемпинг, беседки. Есть собственный небольшой зарыбленный пруд, прокат палаток и туристического снаряжения. В непосредственной близости расположен большой лесной массив – Осетровский государственный заказник.","img":"https://cdn5.vedomosti.ru/image/2022/4y/148n5u/original-1g5f.png","site":"https://osetrovo-resort.ru/","phone":"+79207616770","contacts":"📍 Ясногорский район, д. Бураково","left":"61.8%","top":"25.3%"},{"id":1776426652714,"name":"Малиновая засека","type":"eco","desc":"«Малиновая засека» – это первая оборудованная экотропа Тульской области, которая не первый год привлекает любителей велосипедных поездок, лыжных пробежек и простых пеших прогулок на природе. Маршрут проходит по старинным засечным лесам, которые в XVI веке являлись неприступной стеной, воздвигнутой, как препятствие от нападения степняков на Москву","img":"","site":"","phone":"","contacts":"📍 Можно доехать из Тулы на автобусе №28. Следует выйти на ост. «Лесная улица» и спуститься к лыжероллерному центру «Веденино».\n\n🎧 на маршруте есть аудиогид\n🗺️ наличие указателей и табличек","left":"52.6%","top":"39.1%"},{"id":1776426958244,"name":"Спа-глэмпинг «Аномалия»","type":"family","desc":"Глэмпинг расположен в окружении серых холмов неподалеку от знаменитых Кондуков, или Романцевских гор. Территория площадью 36 га — это марсианские пейзажи: графитовые холмы, поросшие березами, пять цветных озер с водой цвета охры и марсала. Всего семь гостевых сфер, ресторан и sky spa биологической формы – все здесь сделано так, чтобы гости получили максимальное удовлетворение от подлинного контакта с природой.","img":"https://s.101hotelscdn.ru/uploads/image/hotel_image/672353/5649768.jpg","site":"https://аномалия.онлайн/","phone":"8 (4872) 51-58-24","contacts":"📍 Кимовский район, МО Новольвовское, д.Ренево\n\n🍃 Есть экомаршрут","left":"76.5%","top":"52.6%"},{"id":1776427241654,"name":"Лукино — фермерское хозяйство","type":"village","desc":"Популярное агротуристическое хозяйство (эко-ферма) с гостевыми домами, расположенное в 150 км от МКАД. Это место предлагает отдых в деревне с комфортом: собственное производство продуктов, экскурсии на ферму к животным (коровы, овцы), баню и рыбалку.","img":"https://lukino.travel/wp-content/uploads/2024/05/WhatsApp-Image-2024-05-30-at-08.23.51.jpeg","site":"https://lukino.travel/","phone":"+7 (495) 565-3093","contacts":"📍 Тульская область, Алексинский район, деревня Лукино, ферма Лукино\n\n🐮 Можно кормить животных\n🥨 Мастер-классы с дегустацией","left":"43.7%","top":"19.3%"}];
    const layer = root.querySelector('.tp-dots-layer'); const panel = root.querySelector('.tp-info-panel'); const filters = root.querySelectorAll('.tp-filter');
    function render() {
        layer.innerHTML = ''; const activeTypes = Array.from(filters).filter(f => f.checked).map(f => f.value);
        points.forEach(p => {
            if (!activeTypes.includes(p.type)) return;
            const d = document.createElement('div'); d.className = 'tp-map-dot tp-dot-' + p.type;
            d.style.left = p.left; d.style.top = p.top; d.title = p.name;
            d.onclick = () => {
                root.querySelectorAll('.tp-map-dot').forEach(el => el.classList.remove('active')); d.classList.add('active');
                root.querySelector('.tp-res-title').innerText = p.name;
                root.querySelector('.tp-res-desc').innerText = p.desc;
                root.querySelector('.tp-res-contacts').innerText = p.contacts || '';
                const linksBox = root.querySelector('#tp-links-box'); linksBox.innerHTML = '';
                if(p.site) {
                    const siteLabel = p.site.replace(/^https?:\/\//, '').replace(/\/$/, '');
                    linksBox.innerHTML += '<a href="'+p.site+'" target="_blank" class="tp-contact-link">🌐 '+siteLabel+'</a>';
                }
                if(p.phone) {
                    const phoneNum = p.phone.replace(/[^\d+]/g, '');
                    linksBox.innerHTML += '<a href="tel:'+phoneNum+'" class="tp-contact-link">📞 '+p.phone+'</a>';
                }
                const img = root.querySelector('.tp-res-img');
                if(p.img) { img.src = p.img; img.style.display = 'block'; } else { img.style.display = 'none'; }
                panel.style.display = 'block'; panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            layer.appendChild(d);
        });
    }
    filters.forEach(f => f.onchange = render); render();
})();
