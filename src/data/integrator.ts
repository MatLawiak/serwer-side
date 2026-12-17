// Jedno źródło treści o Integratorze dla strony głównej i /integrator.
// Język ma być zrozumiały dla właściciela agencji, który nie jest techniczny:
// korzyść zamiast parametru. Opis musi przy tym odpowiadać temu, co aplikacja
// robi dziś, bo /integrator jest stroną główną aplikacji w weryfikacji Google.
// Stąd dopiski przy funkcjach, które jeszcze nie działają dla klientów.

export const PANEL_URL = 'https://integrator.serwer-side.pl';
export const TRIAL_URL = '/kontakt?usluga=integrator';

// Dokąd prowadzi „Załóż konto” (hero, cennik, CTA). Od 26.11.2026 nie ma próby
// dla każdego: dni bez opłaty daje tylko kod promocyjny (regulamin § 5 ust. 1).
// Sekcję „Połącz z Claude” (link instalacyjny konektora) zdjęliśmy 2026-11-16
// do czasu wpisu w katalogu konektorów Anthropic: link z zewnątrz pokazuje
// czerwone ostrzeżenie i po kliknięciu z innej strony każe się logować.
// Komponent został w src/components/integrator/ConnectClaude.astro.
export const SIGNUP_URL = PANEL_URL;

// Konektor Claude. Link otwiera w claude.ai okno „Add custom connector”
// z wpisaną nazwą i adresem (dokumentacja Claude, custom connector install
// link). Aplikacja na telefonie go nie obsługuje: tam trzeba zalogować się
// do Claude w przeglądarce. Te same wartości są w integratorze w
// core/claude_link.py i w mailu powitalnym; zmiana tu = zmiana tam.
export const CONNECTOR_NAME = 'Integrator serwer-side.pl';
export const MCP_URL = 'https://integrator-api.serwer-side.pl/mcp';
export const CLAUDE_INSTALL_URL =
  'https://claude.ai/customize/connectors?modal=add-custom-connector' +
  `&connectorName=${encodeURIComponent(CONNECTOR_NAME)}` +
  `&connectorUrl=${encodeURIComponent(MCP_URL)}`;

// Film w oknie „Sprawdź, jak to wygląda” (YouTube: watch?v=, youtu.be/,
// shorts/). Pusty = okno pokazuje informację, że film jest w przygotowaniu.
export const DEMO_VIDEO_URL = '';

// Rolka w hero /integrator/ (2026-11-26). Bunny Stream, biblioteka
// „serwer-side-publiczne” (822008): bez tokenów, odtwarzanie tylko ze stron
// serwer-side.pl i www.serwer-side.pl, strumień bez strony zablokowany.
// Lekcje Akademii są w osobnej bibliotece z tokenem, w panelu. Okładka leży
// w public/img/integrator/ (WebP 360 i 540 px z okładki z Remotion).
export const HERO_REEL = {
  embedUrl:
    'https://player.mediadelivery.net/embed/822008/f930059f-dedd-4805-a21d-1e5443a08d58' +
    '?autoplay=true&preload=true&responsive=true',
  poster: '/img/integrator/rolka-kampania-od-zera',
  label: 'Odtwórz film: kampania od zera, 54 sekundy',
  caption: 'Kampania od zera w 54 sekundy',
};
export const PREMIUM_URL = '/uslugi/infrastruktura-premium/';
// Widoczna nazwa oferty pod PREMIUM_URL (adres bez zmian). VPS to sposób
// realizacji usługi, nie osobny produkt.
export const SERVER_SIDE_LABEL = 'Rozwiązania server-side';

export type Plan = {
  id: string;
  name: string;
  price: string;
  unit: string;
  lead: string;
  cta: string;
  href: string;
  featured?: boolean;
  badge?: string;
  // Cztery najważniejsze punkty na karcie planu, wypisane wprost (bez
  // „wszystko ze Startera”); pełna lista jest w porównaniu pod kartami.
  points: string[];
};

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '49 zł',
    unit: 'netto / miesiąc',
    lead: 'Dla jednej firmy albo własnych kampanii.',
    cta: 'Załóż konto',
    href: SIGNUP_URL,
    points: [
      '1 klient, 1 osoba',
      'Meta Ads i Google Ads w jednym panelu',
      'Raport co rano i podpowiedzi',
      'Claude i ChatGPT, Akademia w cenie',
    ],
  },
  {
    id: 'agencja',
    name: 'Agencja / Pro',
    price: '99 zł',
    unit: 'netto / miesiąc',
    lead: 'Odkryj, które kreacje przynoszą zakwalifikowanego leada.',
    cta: 'Załóż konto',
    href: SIGNUP_URL,
    featured: true,
    badge: 'Najczęściej wybierany',
    points: [
      'Do 10 klientów i 3 osób w zespole',
      'Raport co rano dla każdego klienta',
      'Kampanie z Claude i ChatGPT',
      'Ocena leadów w arkuszu, oceny wracają do Mety',
    ],
  },
  {
    id: 'scale',
    name: 'Scale / No Limit',
    price: '199 zł',
    unit: 'netto / miesiąc',
    lead: 'Dla agencji z dużą liczbą klientów.',
    cta: 'Załóż konto',
    href: SIGNUP_URL,
    points: [
      'Do 50 klientów i 10 osób w zespole',
      'Ocena leadów także z CRM',
      'Kampanie z Claude i ChatGPT',
      'Raport co rano dla każdego klienta',
    ],
  },
  {
    id: 'custom',
    name: 'Custom / Rozwiązania server-side',
    price: 'Wycena',
    unit: 'indywidualna',
    lead: 'Własne środowisko danych: pomiar, integracje i automatyzacje.',
    cta: 'Dowiedz się więcej',
    href: PREMIUM_URL,
    points: [
      'Twój własny serwer w UE',
      'Pomiar konwersji po stronie serwera',
      'Automatyzacje i dodatkowe źródła danych',
      'Integrator w pełnym zakresie',
    ],
  },
];

// Zapis z AI działa na produkcji od 23.10.2026 (App Review Meta i weryfikacja
// Google przeszły); nowa kampania powstaje wstrzymana, włącza ją człowiek.
const SZKIC = 'nowa kampania czeka wstrzymana, o starcie decydujesz Ty';
const W_PRZYGOTOWANIU = 'w przygotowaniu';

// Wiersz tabeli cennika. `values` idzie w kolejności `plans`: true = jest,
// false = nie ma, tekst = wartość (np. limit klientów). Każda funkcja jest
// wypisana przy każdym planie, żeby nie trzeba było zgadywać, czy wyższy
// plan zawiera to, co niższy. `note` to dopisek o stanie funkcji.
export type FeatureRow = {
  // Kategoria w porównaniu pod kartami planów; wiersze tej samej grupy stoją razem.
  group: string;
  text: string;
  note?: string;
  values: (boolean | string)[];
};

export const featureRows: FeatureRow[] = [
  // Limity i funkcje według core/billing/plans.py w integratorze (2026-11-26):
  // arkusz ocen i Conversions API w każdym planie, CRM tylko w Scale.
  { group: 'Panel i raporty', text: 'Liczba klientów', values: ['1', 'do 10', 'do 50', 'według ustaleń'] },
  { group: 'Panel i raporty', text: 'Liczba osób w zespole', values: ['1', 'do 3', 'do 10', 'według ustaleń'] },
  { group: 'Panel i raporty', text: 'Meta Ads i Google Ads w jednym panelu', values: [true, true, true, true] },
  { group: 'Panel i raporty', text: 'Codzienny raport na e-mail i Slacka', values: [true, true, true, true] },
  { group: 'Panel i raporty', text: 'Podpowiedzi, co zmienić w kampaniach', values: [true, true, true, true] },
  { group: 'Panel i raporty', text: 'Panel kontroli ustawień kont (Health Check)', note: W_PRZYGOTOWANIU, values: [false, true, true, true] },
  { group: 'Panel i raporty', text: 'Priorytetowe odświeżanie danych', note: W_PRZYGOTOWANIU, values: [false, false, true, true] },
  { group: 'AI i kampanie', text: 'Rozmowa z AI o kampaniach (Claude i ChatGPT)', values: [true, true, true, true] },
  { group: 'AI i kampanie', text: 'Edycja i tworzenie kampanii przez AI', note: SZKIC, values: [true, true, true, true] },
  { group: 'AI i kampanie', text: 'Akademia Integratora: lekcje o API w kampaniach, GTM i pracy z AI', values: [true, true, true, true] },
  { group: 'AI i kampanie', text: 'Osobny dostęp AI dla każdego klienta', values: [false, false, true, true] },
  { group: 'Jakość leadów', text: 'Ocena leadów w arkuszu Google przy każdej reklamie', values: [true, true, true, true] },
  { group: 'Jakość leadów', text: 'Oceny leadów wracają do Meta (Conversions API)', values: [true, true, true, true] },
  { group: 'Jakość leadów', text: 'Ocena leadów z CRM', values: [false, false, true, true] },
  { group: 'Jakość leadów', text: 'Przesyłanie nowych leadów do CRM', note: W_PRZYGOTOWANIU, values: [false, true, true, true] },
  { group: 'Twój serwer', text: 'Twój własny serwer w UE', values: [false, false, false, true] },
  { group: 'Twój serwer', text: 'Pomiar konwersji po stronie serwera', values: [false, false, false, true] },
  { group: 'Twój serwer', text: 'Automatyzacje na Twoim serwerze', values: [false, false, false, true] },
  { group: 'Twój serwer', text: 'Dodatkowe źródła: TikTok Ads, Microsoft Ads i inne', values: [false, false, false, true] },
];

// Klauzula VAT pod cennikiem, ta sama co w Regulaminie (§ 5 ust. 6) i w panelu
// (`core/billing/plans.VAT_NOTE` w integratorze). Ceny są netto, a sprzedawca
// jest zwolniony z VAT, więc dziś cena netto jest kwotą do zapłaty.
export const VAT_NOTE =
  'Ceny netto (sprzedawca zwolniony z VAT na podstawie art. 113 ust. 1 ustawy o VAT). W przypadku powstania obowiązku podatkowego do ceny zostanie doliczony podatek VAT w obowiązującej stawce. Plan opłacany kartą odnawia się co miesiąc; odnowienie wyłączysz w panelu jednym kliknięciem.';

// Jeden klient w rozumieniu limitu planu. Zdanie stoi pod tabelą na obu stronach.
export const CLIENT_DEFINITION =
  'Jeden klient to jedno konto Meta Ads albo wybrany zestaw kampanii, jego konto Google Ads i jego CRM. W planie Scale obowiązuje zasada uczciwego korzystania.';
