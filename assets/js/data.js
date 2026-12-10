/* კონტენტი. ყველა ტექსტური მასივი: [ქართული, English, Русский] */
window.WINNGER = {

  /* ---------- ფრთის ბუმბულები (შრეები) ---------- */
  wing: [
    { color: '#FF6A45', name: ['ინტერფეისი', 'Interface', 'Интерфейс'], note: ['ის, რასაც ყველა აქებს', 'the part everyone compliments', 'то, что все хвалят'] },
    { color: '#FF8660', name: ['API და ინტეგრაციები', 'APIs and integrations', 'API и интеграции'], note: ['ბანკებს, რუკებსა და SMS-ებს ერთმანეთში ვალაპარაკებ', 'getting banks, maps and SMS to talk to each other', 'учу банки, карты и SMS разговаривать друг с другом'] },
    { color: '#F7A58C', name: ['ბიზნესლოგიკა', 'Business logic', 'Бизнес-логика'], note: ['თქვენი „ოღონდ ერთი გამონაკლისია“ აქ ცხოვრობს', 'where your “except in one case” lives', 'здесь живёт ваше «но есть одно исключение»'] },
    { color: '#E6BFC6', name: ['ბექენდი', 'Backend', 'Бэкенд'], note: ['ჩუმად მუშაობს, სანამ ყველას სძინავს', 'works quietly while everyone sleeps', 'тихо работает, пока все спят'] },
    { color: '#C9C4D8', name: ['მონაცემთა ბაზა', 'Database', 'База данных'], note: ['ახსოვს ყველაფერი, რაც თქვენ დაგავიწყდათ', 'remembers everything, even what you forgot', 'помнит всё, даже то, что вы забыли'] },
    { color: '#A8C5DA', name: ['უსაფრთხოება', 'Security', 'Безопасность'], note: ['სტაჟიორი ხელფასების ცხრილს ვერ ნახავს', 'so the intern can’t see the salary sheet', 'чтобы стажёр не увидел зарплатную ведомость'] },
    { color: '#82A8CC', name: ['გაშვება და მხარდაჭერა', 'Delivery and support', 'Запуск и поддержка'], note: ['პარასკევ საღამოს დეპლოი? მხოლოდ მტერს', 'Friday evening deploys? I wish them on nobody', 'деплой в пятницу вечером? врагу не пожелаю'] }
  ],

  /* ---------- პორტფოლიო ----------
     სურათის შესაცვლელად ჩაანაცვლეთ ფაილი assets/shots/ საქაღალდეში */
  projects: [
    {
      name: 'Sonic Express',
      quote: {
        who: ['შპს ტექნოლაინი', 'Technoline LLC', 'ООО «Технолайн»'],
        text: ['პატარა სისტემა არ ყოფილა და ყველაფერი პირველივე ცდაზე არც გამოსულა. მაგრამ ლევანს ვუხსნიდით, რეალურად როგორ ვმუშაობთ, და მან სისტემა ჩვენ მოგვარგო და არა პირიქით', 'It wasn’t a small system, and not everything worked on the first try. But we explained to Levan how we actually work, and he adapted the system to us, not the other way around', 'Система была немаленькая, и не всё получилось с первого раза. Но мы объясняли Левану, как реально работаем, и он подстроил систему под нас, а не наоборот']
      },
      url: 'https://www.sonicexpress.ge',
      site: 'sonicexpress.ge',
      image: 'assets/shots/sonic.webp',
      bg: '#240B18',
      fg: '#F2E9EE',
      kind: ['ლოგისტიკის პლატფორმა', 'Logistics platform', 'Логистическая платформа'],
      summary: ['მთელი საკურიერო კომპანია ერთ სისტემაში. ამანათმაც იცის, სად არის, და ბუღალტერმაც — სად არის ფული', 'A whole courier company in one system. The parcel knows where it is, and the accountant knows where the money is', 'Целая курьерская компания в одной системе. Посылка знает, где она, а бухгалтер — где деньги'],
      tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
      metrics: [
        [
          '~34 000',
          ['კოდის ხაზი', 'lines of code', 'строк кода']
        ],
        [
          '50+',
          ['API მარშრუტი', 'API routes', 'API-маршрутов']
        ],
        [
          '29',
          ['ბაზის მიგრაცია', 'database migrations', 'миграций базы']
        ],
        [
          '94–99',
          ['Lighthouse-ის სისწრაფე', 'Lighthouse performance', 'Lighthouse: скорость']
        ],
        [
          '95',
          ['ხელმისაწვდომობა', 'accessibility', 'доступность']
        ],
        [
          '100',
          ['SEO', 'SEO', 'SEO']
        ]
      ],
      points: [
        ['ხუთი ცალკე გარემო: ადმინისტრატორი, ოპერატორი, კომპანია, კურიერი, მომხმარებელი', 'Five separate environments: admin, operator, company, courier, customer', 'Пять отдельных кабинетов: администратор, оператор, компания, курьер, клиент'],
        ['ფასის სერვერული გამოთვლა და ინდივიდუალური ტარიფები კომპანიებისთვის', 'Server-side pricing with custom rates for business clients', 'Серверный расчёт цен и индивидуальные тарифы для компаний'],
        ['კურიერის ავტომატური მინიჭება მიწოდების ზონების მიხედვით', 'Automatic courier assignment by delivery zone', 'Автоназначение курьера по зонам доставки'],
        ['QR-ეტიკეტები, საწყობის სკანირება, დაბრუნების პროცესი', 'QR labels, warehouse scanning, return workflow', 'QR-этикетки, сканирование на складе, возвраты'],
        ['REST API და webhooks, PDF/Excel ინვოისები, ავტომატური SMS', 'REST API and webhooks, PDF/Excel invoices, automated SMS', 'REST API и вебхуки, счета PDF/Excel, автоматические SMS']
      ]
    },
    {
      name: 'DOMEX',
      quote: {
        who: ['DOMEX Group', 'DOMEX Group', 'DOMEX Group'],
        text: ['თავიდან მხოლოდ მთავარ საიტზე ვლაპარაკობდით, მერე პროექტებიც მიჰყვა. რაღაცეებს პროცესში ვცვლიდით, როგორც ხდება ხოლმე, და ამისგან ტრაგედიას არავინ ქმნიდა', 'At first, we were only talking about the main site, and then the projects followed. We adjusted things along the way, as usual, and nobody made a big deal out of it', 'Сначала речь шла только об основном сайте, потом подтянулись и проекты. Что-то меняли по ходу дела, как это обычно бывает, и никто не делал из этого проблемы']
      },
      hasFamily: true,
      url: 'https://domex.ge',
      site: 'domex.ge',
      image: 'assets/shots/domex.webp',
      bg: '#D9D3DD',
      fg: '#240B18',
      kind: ['უძრავი ქონება · ხუთი საიტი', 'Real estate · five sites', 'Недвижимость · пять сайтов'],
      summary: ['უძრავი ქონების კომპანიის მთავარი საიტი და ოთხი პროექტის ცალკე გვერდი. ბინებს არ ვაშენებ — მხოლოდ იმას, რაც მათ ყიდის', 'A real estate company’s main site plus four project pages. I don’t build apartments, only the thing that sells them', 'Главный сайт компании по недвижимости и четыре страницы проектов. Квартиры не строю — только то, что их продаёт'],
      tags: ['RU / GE / EN', 'SEO', 'Support'],
      points: [
        ['სამ ენაზე: ქართული, რუსული, ინგლისური', 'Three languages: Georgian, Russian, English', 'Три языка: грузинский, русский, английский'],
        ['საინვესტიციო კალკულატორი', 'Investment calculator', 'Инвестиционный калькулятор'],
        ['საკონსულტაციო განაცხადის ფორმა', 'Consultation request form', 'Форма заявки на консультацию'],
        ['პარტნიორული პროგრამის სექცია', 'Partner programme section', 'Раздел партнёрской программы'],
        ['მუდმივი ტექნიკური მხარდაჭერა', 'Ongoing technical support', 'Постоянная техподдержка']
      ]
    },
    {
      name: 'Sokany',
      quote: {
        who: ['შპს ტექნოლაინი', 'Technoline LLC', 'ООО «Технолайн»'],
        text: ['ტექნიკურ მხარეში ბევრი არაფერი გამეგება და არც დამჭირვებია. ვწერ, რა არ მომწონს ან რა მინდა რომ დაემატოს, და სრულდება', 'I don’t know much about the technical side, and I haven’t needed to. I write down what I don’t like or what I want added, and it gets done', 'В технической части я мало что понимаю, да и не пришлось. Пишу, что не нравится или что хочу добавить, — и всё делают']
      },
      url: 'https://sokany.ge',
      site: 'sokany.ge',
      image: 'assets/shots/sokany.webp',
      bg: '#FF6A45',
      fg: '#240B18',
      kind: ['ონლაინმაღაზია', 'Online store', 'Интернет-магазин'],
      summary: ['კატალოგი, კალათა, ბანკის გადახდა და განვადება. ჩაიდანს ახლა ღამის ორ საათზეც იყიდით', 'Catalogue, cart, bank payment and instalments. You can now buy a kettle at 2 a.m.', 'Каталог, корзина, оплата и рассрочка. Теперь чайник можно купить и в два часа ночи'],
      tags: ['PHP', 'OkayCMS', 'BOG Payment'],
      points: [
        ['საქართველოს ბანკის გადახდა და განვადება', 'Bank of Georgia payment and instalment integration', 'Оплата и рассрочка Bank of Georgia'],
        ['კატალოგი და შეკვეთის გაფორმება OkayCMS-ზე', 'Catalogue and checkout on OkayCMS', 'Каталог и оформление заказа на OkayCMS'],
        ['SEO და სისწრაფე მობილურზე', 'SEO and mobile performance', 'SEO и скорость на мобильных'],
        ['მუდმივი ტექნიკური მხარდაჭერა', 'Ongoing technical support', 'Постоянная техподдержка']
      ]
    },
    {
      name: 'Nital.app',
      long: true,
      url: 'https://www.nital.app',
      site: 'nital.app',
      image: 'assets/shots/nital.webp',
      bg: '#A8C5DA',
      fg: '#240B18',
      kind: ['Print-on-demand ცნობარი და ხელსაწყოები', 'Print-on-demand reference and tools', 'Справочник и инструменты для print-on-demand'],
      summary: ['ერთსა და იმავე მაისურს სხვადასხვა პლატფორმაზე ბეჭდვის განსხვავებული ზომები აქვს. აქ ყველა ზუსტი მონაცემი თავისი წყაროთი და თარიღითაა თავმოყრილი, ასე რომ, ზეპირად ვარაუდი აღარ მოგიწევთ', 'The same T-shirt has a different print area at every provider. Here the exact size sits next to its source and date, so guessing is retired', 'У одной и той же футболки у каждого провайдера своя область печати. Здесь точный размер лежит рядом с источником и датой, так что гадать не придётся'],
      tags: ['Astro', 'TypeScript', 'Canvas', 'SEO'],
      metrics: [
        ['55', ['გვერდი', 'pages', 'страниц']],
        ['6', ['უფასო ხელსაწყო', 'free tools', 'бесплатных инструментов']],
        ['5', ['პლატფორმა', 'providers', 'провайдеров']]
      ],
      points: [
        ['10 პროდუქტი და 5 პლატფორმა: ყველა ციფრს თან ახლავს წყაროს ბმული და განახლების თარიღი', '10 products and 5 providers: every number has a source link and a date', '10 продуктов и 5 провайдеров: у каждой цифры есть ссылка на источник и дата'],
        ['6 უფასო ინსტრუმენტი პირდაპირ ბრაუზერში: DPI კალკულატორი, ფოტოს ზომის შესაცვლელი, მაისურზე დიზაინის მოსარგები (Mockup), ფონის მოსაშორებელი და სოციალური ქსელებისთვის უსაფრთხო ზონების შესამოწმებელი', 'Six free tools in the browser: DPI calculator, resizer, T-shirt mockup, background remover and a social safe zone checker', 'Шесть бесплатных инструментов в браузере: DPI-калькулятор, изменение размера, мокап футболки, удаление фона и безопасная зона для соцсетей'],
        ['სრული კონფიდენციალურობა: თქვენი ფაილები ბრაუზერს არ სცდება — არაფერი იტვირთება სერვერზე', 'Files never leave your browser: no backend, no uploads', 'Файлы никуда не загружаются: всё работает в браузере'],
        ['ფონის მოცილება ნაპირის დამუშავებით, რომ გამჭვირვალე PNG-ზე ღია „ჰალო“ არ დარჩეს', 'Background removal with edge matting, so no light halo is left on transparent PNGs', 'Удаление фона с обработкой краёв, чтобы на прозрачном PNG не оставалось светлого ореола'],
        ['PNG შაბლონები ჩამოსატვირთად, სტატიკური გვერდები და SEO: title, canonical, JSON-LD, sitemap', 'Downloadable PNG templates, static pages and SEO: titles, canonical, JSON-LD, sitemap', 'PNG-шаблоны для скачивания, статические страницы и SEO: title, canonical, JSON-LD, sitemap']
      ]
    }
  ],

  /* ---------- DOMEX-ის პროექტების საიტები ---------- */
  family: [
    {
      name: 'Tbilisi Boulevard',
      tab: 'Boulevard',
      url: 'https://domex.ge/boulevard/index.html',
      site: 'domex.ge/boulevard',
      image: 'assets/shots/boulevard.webp',
      text: ['1 100 ბინა და აკვაპარკი თბილისის ზღვასთან. სამსახურში ხალათით წასვლას მაინც არ გირჩევთ', '1,100 flats and a water park by the Tbilisi Sea. I still wouldn’t wear a bathrobe to work', '1 100 квартир и аквапарк у Тбилисского моря. На работу в халате всё же не советую']
    },
    {
      name: 'Krtsanisi Resort Residence',
      tab: 'Krtsanisi',
      url: 'https://domex.ge/krtsanisi/en/index.html',
      site: 'domex.ge/krtsanisi',
      image: 'assets/shots/krtsanisi.webp',
      text: ['კურორტი ქალაქში: აუზი, სპა და 20 ჰექტარი პარკი. ჩემოდნის ჩალაგება საჭირო არ არის', 'A resort inside the city: pool, spa, and a 20-hectare park. No suitcase required', 'Курорт прямо в городе: бассейн, спа и 20 гектаров парка. Чемодан собирать не надо']
    },
    {
      name: 'Haven Fields',
      tab: 'Haven',
      url: 'https://domex.ge/havencap/',
      site: 'domex.ge/havencap',
      image: 'assets/shots/havencap.webp',
      text: ['16 კერძო სახლი ტაბახმელაში, საკუთარი ეზოთი. მეზობლის პერფორატორი ჭერიდან აღარ მოგესალმებათ', '16 private houses in Tabakhmela, each with a yard. No neighbour’s drill greeting you through the ceiling', '16 частных домов в Табахмеле, каждый с двором. Соседский перфоратор больше не здоровается через потолок']
    },
    {
      name: 'Binaco',
      tab: 'Binaco',
      url: 'https://domex.ge/binaco/',
      site: 'domex.ge/binaco',
      image: 'assets/shots/binaco.webp',
      text: ['სულ 20 ბინა მირიან მეფის ქუჩაზე. ოცდამეერთეს ნუ მთხოვთ', 'Only 20 flats on Mirian Mepe Street. Please don’t ask me for a twenty-first', 'Всего 20 квартир на улице Мириан Мепе. Двадцать первую не просите']
    }
  ],

  /* ---------- სერვისები ---------- */
  services: [
    {
      title: ['ბიზნესპლატფორმები და CRM', 'Business platforms and CRM', 'Бизнес-платформы и CRM'],
      text: ['თუ ბიზნესი ერთ Excel-ის ფაილსა და „ფინალური_ახალი_2.xlsx“-ზე დგას, დროა. ყველა თანამშრომელი თავის ეკრანს მიიღებს', 'If the business runs on one spreadsheet called “final_new_2.xlsx”, it is time. Everyone gets their own screen', 'Если бизнес держится на файле «финал_новый_2.xlsx», пора. У каждого будет свой экран'],
      list: [['როლები და უფლებები', 'Roles and permissions', 'Роли и права'], ['დეშბორდები და ანგარიშები', 'Dashboards and reports', 'Дашборды и отчёты'], ['ინვოისები და ექსპორტი', 'Invoices and exports', 'Счета и экспорт']]
    },
    {
      title: ['ონლაინმაღაზიები', 'Online stores', 'Интернет-магазины'],
      text: ['მაღაზია, სადაც ყიდვა უფრო ადვილია, ვიდრე გადაფიქრება: სწრაფი კატალოგი, მოკლე შეკვეთა, გამართული გადახდა', 'A store where buying is easier than changing your mind: fast catalogue, short checkout, payments that work', 'Магазин, где купить проще, чем передумать: быстрый каталог, короткий заказ, рабочая оплата'],
      list: [['საბანკო გადახდები და განვადება', 'Bank payments and instalments', 'Банковская оплата и рассрочка'], ['მარაგი და შეკვეთები', 'Stock and orders', 'Склад и заказы'], ['SEO-ს საფუძვლები', 'SEO foundations', 'Базовое SEO']]
    },
    {
      title: ['ვებაპლიკაციები და SaaS', 'Web apps and SaaS', 'Веб-приложения и SaaS'],
      text: ['„ერთი იდეა მაქვს...“ — მშვენიერი დასაწყისია. პირველი ვერსიიდან ფასიან გამოწერამდე მივიყვანთ', '“So I have this idea…” is a great opening line. We take it from first version to paid subscriptions', '«Есть у меня одна идея…» — отличное начало. Доведём от первой версии до платной подписки'],
      list: [['ავტორიზაცია და ანგარიშები', 'Authentication and accounts', 'Авторизация и аккаунты'], ['რეალურ დროში მუშაობა', 'Real-time features', 'Работа в реальном времени'], ['გამოწერები', 'Subscriptions', 'Подписки']]
    },
    {
      title: ['API და ავტომატიზაცია', 'APIs and automation', 'API и автоматизация'],
      text: ['თუ ვიღაც ყოველ დილით ერთსა და იმავეს ხელით აკოპირებს, ეს ადამიანი უკეთესს იმსახურებს', 'If somebody copies and pastes the same thing every morning, that person deserves better', 'Если кто-то каждое утро копирует одно и то же руками, этот человек заслуживает лучшего'],
      list: [['გარე სერვისების ინტეგრაცია', 'Third-party integrations', 'Интеграции со сторонними сервисами'], ['SMS და ელფოსტის შეტყობინებები', 'SMS and email notifications', 'SMS и email-уведомления'], ['დაგეგმილი ამოცანები', 'Scheduled jobs', 'Задачи по расписанию']]
    },
    {
      title: ['საიტები და landing-გვერდები', 'Websites and landing pages', 'Сайты и лендинги'],
      text: ['საიტი, რომელიც სწრაფად იხსნება და პირველივე ეკრანზე ამბობს, რას ყიდით. სამი აბზაცი „ჩვენ ვართ ლიდერები“-ს გარეშე', 'A site that loads fast and says what you sell on the first screen. Minus three paragraphs of “we are market leaders”', 'Сайт, который быстро грузится и на первом экране говорит, что вы продаёте. Без трёх абзацев про «лидеров рынка»'],
      list: [['ადაპტური დიზაინი', 'Responsive design', 'Адаптивный дизайн'], ['რამდენიმე ენა', 'Multiple languages', 'Несколько языков'], ['ანალიტიკა', 'Analytics', 'Аналитика']]
    },
    {
      title: ['მხარდაჭერა და გაუმჯობესება', 'Support and rescue', 'Поддержка и доработка'],
      text: ['სისტემა ნელია, ფუჭდება და ავტორი აღარ პასუხობს? მომიტანეთ. სხვისი კოდის კითხვა არ მაშინებს', 'Slow system, keeps breaking, and the author stopped replying? Bring it over. Other people’s code doesn’t scare me', 'Система тормозит, ломается, а автор не отвечает? Несите. Чужой код меня не пугает'],
      list: [['კოდის აუდიტი', 'Code audit', 'Аудит кода'], ['სისწრაფის ოპტიმიზაცია', 'Performance work', 'Оптимизация скорости'], ['ახალი ფუნქციები', 'New features', 'Новые функции']]
    }
    ,
    {
      title: ['ციფრული მარკეტინგი', 'Digital marketing', 'Цифровой маркетинг'],
      text: ['საუკეთესო საიტიც კი უსარგებლოა, თუ მის შესახებ მხოლოდ თქვენმა ნათესავებმა იციან. ხალხსაც მოვიყვან', 'Even a great site is useless if only your relatives know about it. I can bring the people too', 'Даже отличный сайт бесполезен, если о нём знают только родственники. Людей тоже приведу'],
      list: [['Google-ისა და Meta-ს რეკლამა', 'Google and Meta ads', 'Реклама в Google и Meta'], ['SEO', 'SEO', 'SEO'], ['ანალიტიკა და კონვერსია', 'Analytics and conversion', 'Аналитика и конверсия']]
    }
  ],

  /* ---------- პროცესი ---------- */
  steps: [
    { title: ['ვლაპარაკობთ', 'We talk', 'Говорим'], text: ['თქვენ ყვებით, რა გაწუხებთ. მე ბევრს გეკითხებით „რატომ?“-ს. ოდნავ გამაღიზიანებლად ბევრს', 'You tell me what hurts. I ask “why?” a lot. Slightly annoyingly a lot', 'Вы рассказываете, что болит. Я много спрашиваю «зачем?». Чуть раздражающе много'] },
    { title: ['ვწერთ', 'We write it down', 'Записываем'], text: ['რა კეთდება, რა რიგითობით, რა ვადაში და რა ღირს. წერილობით, რომ მერე „მე სხვანაირად მახსოვს“ არ გვქონდეს', 'What, in what order, by when and for how much. In writing, so nobody “remembers it differently”', 'Что, в каком порядке, к какому сроку и за сколько. Письменно, чтобы потом никто не «помнил по-другому»'] },
    { title: ['ვაწყობ', 'I build', 'Строю'], text: ['მუშა ნაწილებს გზადაგზა გაჩვენებთ. აზრის შეცვლა აქ ჯერ კიდევ იაფია', 'You see working pieces as they land. Changing your mind is still cheap here', 'Показываю рабочие части по ходу. Передумать здесь ещё дёшево'] },
    { title: ['ვუშვებთ', 'We launch', 'Запускаем'], text: ['ვუშვებ, ვამოწმებ და არ ვქრები. ტელეფონს ისევ ვპასუხობ', 'I ship it, check it and don’t disappear. I still answer the phone', 'Выкатываю, проверяю и не пропадаю. На звонки всё ещё отвечаю'] }
  ],

  /* ---------- ტექნოლოგიები ---------- */
  stack: [
    { color: '#FF6A45', title: ['Frontend', 'Frontend', 'Frontend'], items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Framer Motion'] },
    { color: '#F7A58C', title: ['Backend', 'Backend', 'Backend'], items: ['Node.js', 'PHP', 'REST API', 'Webhooks', 'WebSockets'] },
    { color: '#E6BFC6', title: ['მონაცემები', 'Data', 'Данные'], items: ['PostgreSQL', 'MySQL', 'Redis', 'Supabase'] },
    { color: '#C9C4D8', title: ['ინფრასტრუქტურა', 'Infrastructure', 'Инфраструктура'], items: ['Docker', 'Linux', 'Nginx', 'GitHub Actions (CI/CD)', 'AWS', 'Vercel'] },
    { color: '#A8C5DA', title: ['ხარისხი', 'Quality', 'Качество'], items: ['Git', 'Vitest', 'Playwright', 'Sentry', 'OWASP'] }
  ],

  /* ---------- გასაყიდი სისტემები ----------
     ახალი სისტემის დასამატებლად შეავსეთ:
     image: 'assets/shots/x.webp', price: '$49', demo: 'https://...', buy: 'https://www.codester.com/...'
     ფასის, დემოს და ყიდვის ბმულის შევსების შემდეგ "მზადდება" ავტომატურად ქრება. */
  systems: [
    {
      color: '#240B18', image: '', price: '', demo: '', buy: '',
      name: ['საკურიერო სისტემა', 'Courier management', 'Курьерская система'],
      text: ['შეკვეთები, კურიერები, ზონები და ანგარიშსწორება', 'Orders, couriers, zones and settlements', 'Заказы, курьеры, зоны и расчёты']
    },
    {
      color: '#A8C5DA', image: '', price: '', demo: '', buy: '',
      name: ['რეალურ დროში ჩატი', 'Real-time chat', 'Чат в реальном времени'],
      text: ['შეტყობინებები, მოდერაცია და გამოწერები', 'Messaging, moderation and subscriptions', 'Сообщения, модерация и подписки']
    },
    {
      color: '#FF6A45', image: '', price: '', demo: '', buy: '',
      name: ['ონლაინმაღაზია', 'Online store', 'Интернет-магазин'],
      text: ['კატალოგი, კალათა, გადახდა და მართვის პანელი', 'Catalogue, cart, payments and an admin panel', 'Каталог, корзина, оплата и админ-панель']
    }
  ],

  /* ---------- ფორმის ვარიანტები ---------- */
  needs: [
    ['ვებაპლიკაცია', 'a web app', 'веб-приложение'],
    ['ბიზნესპლატფორმა', 'a business platform', 'бизнес-платформу'],
    ['ონლაინმაღაზია', 'an online store', 'интернет-магазин'],
    ['საიტი', 'a website', 'сайт'],
    ['ავტომატიზაცია', 'automation', 'автоматизацию'],
    ['მზა სისტემა', 'a ready-made system', 'готовую систему'],
    ['რაღაც უცნაური', 'something weird', 'что-то странное']
  ],
  when: [
    ['გუშინ მჭირდებოდა', 'yesterday', 'нужно было вчера'],
    ['1–3 თვეში', 'in 1–3 months', 'через 1–3 месяца'],
    ['არ იწვის', 'no fire', 'не горит']
  ]
};
