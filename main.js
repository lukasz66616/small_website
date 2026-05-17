const data = {
  pages: ['welcome', 'road', 'mtb'],
  roadBikes: [
    {
      id: 'willier-izoard',
      name: 'Willier Triestina Izoard',
      desc: `Wilier Triestina Izoard to szosowy rower stworzony przez włoską markę Wilier Triestina, łączący sportowy charakter z komfortem podczas długich tras.
            Model wyróżnia się lekką i sztywną ramą, aerodynamiczną sylwetką oraz klasycznym włoskim designem, który przyciąga uwagę eleganckim wykończeniem i dynamicznymi liniami.
            Izoard został zaprojektowany z myślą o rowerzystach szukających uniwersalnej maszyny zarówno do szybkiej jazdy po asfalcie, treningów, jak i amatorskich wyścigów. Geometria roweru zapewnia dobrą równowagę pomiędzy agresywną pozycją sportową a wygodą podczas wielogodzinnej jazdy.
            Dzięki precyzyjnemu prowadzeniu i efektywnemu przenoszeniu mocy rower świetnie sprawdza się na podjazdach, szybkich prostych oraz technicznych zjazdach.`,
      images: [
        'images/willier-1.jpg',
        'images/willier-2.jpg',
        'images/willier-3.jpg'
      ]
    },
    {
      id: 'trek-emonda',
      name: 'Trek Émonda SLR',
      desc: `Trek Émonda SLR to ultralekki rower szosowy klasy premium stworzony przez amerykańską markę Trek Bicycle Corporation.
            Model Émonda SLR został zaprojektowany z myślą o maksymalnej wydajności podczas podjazdów i dynamicznej jazdy wyścigowej.
            Rama wykonana z najwyższej jakości włókna węglowego OCLV Carbon zapewnia wyjątkową sztywność przy bardzo niskiej masie, co przekłada się na błyskawiczne przyspieszenie i świetne prowadzenie.
            Geometria roweru ma wyraźnie sportowy charakter, dzięki czemu Émonda SLR doskonale sprawdza się podczas agresywnej jazdy, sprintów oraz pokonywania górskich tras.
            Nowoczesna konstrukcja ramy poprawia aerodynamikę, dzięki czemu rower jest szybki nie tylko na podjazdach, ale również na płaskich odcinkach.
            Wysokiej klasy osprzęt Shimano Dura-Ace lub SRAM RED oraz karbonowe komponenty podkreślają wyścigowy charakter tego modelu.
            Trek Émonda SLR to rower dla wymagających kolarzy szukających maksymalnych osiągów, niskiej wagi i precyzyjnego prowadzenia.`,
      images: [
        'images/trek-emonda-1.jpg',
        'images/trek-emonda-2.jpg',
        'images/trek-emonda-3.jpg'
      ]
    },
    {
      id: 'specialized-tarmac',
      name: 'Specialized S-Works Tarmac',
      desc: `Specialized S-Works Tarmac to jeden z najbardziej rozpoznawalnych i zaawansowanych technologicznie rowerów szosowych na świecie, produkowany przez Specialized Bicycle Components.
            Model S-Works Tarmac został stworzony z myślą o profesjonalnym ściganiu i oferuje połączenie aerodynamiki, lekkości oraz doskonałej sztywności ramy.
            Karbonowa rama FACT Carbon została zoptymalizowana tak, aby zapewniać maksymalną efektywność pedałowania przy zachowaniu bardzo niskiej masy.
            Tarmac słynie z niezwykle precyzyjnego prowadzenia, stabilności przy dużych prędkościach oraz błyskawicznej reakcji na ruchy kolarza.
            Dzięki aerodynamicznym rozwiązaniom inspirowanym modelami aero rower zachowuje wysoką prędkość zarówno na płaskim terenie, jak i podczas wspinaczki.
            Rower jest często wyposażany w topowy osprzęt Shimano Dura-Ace Di2 lub SRAM RED eTap AXS, karbonowe koła klasy wyścigowej oraz zintegrowane komponenty poprawiające aerodynamikę i komfort jazdy.`,
      images: [
        'images/specialized-tarmac-1.jpg',
        'images/specialized-tarmac-2.jpg',
        'images/specialized-tarmac-3.jpg'
      ]
    }
  ],
  mtbBikes: [
    {
      id: 'canyon-roadlite',
      name: 'Canyon Roadlite',
      desc: `Canyon Roadlite to lekki i wszechstronny rower fitness stworzony przez niemiecką markę Canyon Bicycles.
            Model łączy szybkość roweru szosowego z wygodą i kontrolą charakterystyczną dla rowerów miejskich oraz trekkingowych.
            Dzięki lekkiej aluminiowej lub karbonowej ramie oraz sportowej geometrii Roadlite świetnie sprawdza się podczas codziennych dojazdów, treningów fitness i szybkiej jazdy po asfaltowych trasach.
            Rower oferuje dynamiczne przyspieszenie, wygodną pozycję za kierownicą oraz precyzyjne prowadzenie.
            Szerokie opony poprawiają komfort jazdy i stabilność, a nowoczesny design podkreśla sportowy charakter modelu.
            Canyon Roadlite to idealny wybór dla osób szukających szybkiego, lekkiego i uniwersalnego roweru do miasta i rekreacyjnej jazdy.`,
      images: [
        'images/canyon-roadlite-1.jpg',
        'images/canyon-roadlite-2.jpg',
        'images/canyon-roadlite-3.jpg'
      ]
    },
    {
      id: 'santa-cruz-nomad',
      name: 'Santa Cruz Nomad',
      desc: `Santa Cruz Nomad to zaawansowany rower enduro produkowany przez Santa Cruz Bicycles, zaprojektowany z myślą o agresywnej jeździe w trudnym terenie.
            Model Nomad słynie z dużego skoku zawieszenia, wyjątkowej stabilności oraz możliwości pokonywania stromych zjazdów, technicznych tras i bike parków.
            Karbonowa rama zapewnia wysoką sztywność i wytrzymałość, a nowoczesna geometria gwarantuje kontrolę nawet przy bardzo dużych prędkościach.
            System zawieszenia VPP skutecznie tłumi nierówności, jednocześnie zachowując efektywność pedałowania na podjazdach.
            Santa Cruz Nomad to rower dla riderów szukających maksymalnej zabawy, pewności prowadzenia i wysokich osiągów w ekstremalnym terenie.`,
      images: [
        'images/santa-cruz-nomad-1.jpg',
        'images/santa-cruz-nomad-2.jpg',
        'images/santa-cruz-nomad-3.jpg'
      ]
    },
    {
      id: 'trek-slash',
      name: 'Trek Slash',
      desc: `Trek Slash to rower enduro klasy premium stworzony przez Trek Bicycle Corporation z myślą o szybkiej i agresywnej jeździe po górskich szlakach.
            Model Slash wyróżnia się nowoczesną geometrią, dużym skokiem zawieszenia oraz doskonałą stabilnością podczas stromych zjazdów i technicznych sekcji.
            Rama wykonana z aluminium lub włókna węglowego oferuje wysoką wytrzymałość i świetne właściwości jezdne.
            Dzięki zaawansowanemu zawieszeniu rower skutecznie pochłania nierówności, zapewniając przyczepność i kontrolę nawet w bardzo wymagającym terenie.
            Trek Slash jest ceniony za swoją wszechstronność — dobrze radzi sobie zarówno podczas długich wypraw enduro, jak i jazdy w bike parkach czy na trasach downhillowych.`,
      images: [
        'images/trek-slash-1.jpg',
        'images/trek-slash-2.jpg',
        'images/trek-slash-3.jpg'
      ]
    }
  ]
};

function showPage(page) {
  document.querySelectorAll('.page').forEach(s => {
    s.style.display = s.id === page ? '' : 'none';
  });
  document.querySelectorAll('nav a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });

  if (page === 'road') {
    selectRoadBike(currentRoadBikeIndex);
  } else if (page === 'mtb') {
    selectMTBBike(currentMTBBikeIndex);
  }
}

function populateBikeList(sectionId, bikes, selectBikeFn) {
  const list = document.querySelector(`${sectionId} .bike-list`);
  list.innerHTML = '';

  if (!bikes.length) {
    list.innerHTML = '<p>Brak rowerów na razie — wkrótce dodam więcej.</p>';
    return;
  }

  bikes.forEach((bike, idx) => {
    const item = document.createElement('div');
    item.className = 'bike-item';
    item.tabIndex = 0;
    item.textContent = bike.name;
    item.dataset.index = idx;
    item.addEventListener('click', () => selectBikeFn(idx));
    item.addEventListener('keydown', (e) => { if (e.key === 'Enter') selectBikeFn(idx); });
    list.appendChild(item);
  });
  selectBikeFn(0);
}

function renderDescription(element, desc) {
  const lines = String(desc)
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);

  element.innerHTML = lines.map(line => `<p>${line}</p>`).join('');
}

let currentBike = null;
let currentImageIndex = 0;
let currentRoadBikeIndex = 0;
let currentMTBBikeIndex = 0;
let currentSectionId = 'welcome';

function selectRoadBike(index) {
  currentSectionId = 'road';
  currentRoadBikeIndex = index;
  const bike = data.roadBikes[index];
  currentBike = bike;
  currentImageIndex = 0;

  document.querySelectorAll('#road .bike-item').forEach((el, i) => el.classList.toggle('active', i === index));
  document.querySelector('#road .bike-name').textContent = bike.name;
  renderDescription(document.querySelector('#road .bike-desc'), bike.desc);
  updateGallery('#road');
}

function selectMTBBike(index) {
  currentMTBBikeIndex = index;
  currentSectionId = 'mtb';
  const bike = data.mtbBikes[index];
  currentBike = bike;
  currentImageIndex = 0;

  document.querySelectorAll('#mtb .bike-item').forEach((el, i) => el.classList.toggle('active', i === index));
  document.querySelector('#mtb .bike-name').textContent = bike.name;
  renderDescription(document.querySelector('#mtb .bike-desc'), bike.desc);
  updateGallery('#mtb');
}

function updateGallery(sectionId) {
  if (!currentBike) return;
  const img = document.querySelector(`${sectionId} .gallery-img`);
  const src = currentBike.images[currentImageIndex];
  img.src = src;
  img.alt = `${currentBike.name} zdjęcie ${currentImageIndex + 1}`;
  img.onerror = () => { img.src = 'https://via.placeholder.com/600x400?text=Brak+obrazu'; };
}

function nextImage(delta) {
  if (!currentBike) return;
  currentImageIndex = (currentImageIndex + delta + currentBike.images.length) % currentBike.images.length;
  if (currentSectionId === 'road' || currentSectionId === 'mtb') {
    updateGallery(`#${currentSectionId}`);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('nav a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const page = a.dataset.page || 'welcome';
      showPage(page);
    });
  });

  document.querySelectorAll('.gallery .prev').forEach(button => {
    button.addEventListener('click', () => nextImage(-1));
  });
  document.querySelectorAll('.gallery .next').forEach(button => {
    button.addEventListener('click', () => nextImage(1));
  });

  const modal = document.querySelector('.image-modal');
  const modalImg = modal.querySelector('.image-modal__img');
  const modalCaption = modal.querySelector('.image-modal__caption');
  const modalClose = modal.querySelector('.image-modal__close');

  document.querySelectorAll('.gallery-img').forEach(img => {
    img.addEventListener('click', () => {
      modalImg.src = img.src;
      modalImg.alt = currentBike ? currentBike.name : img.alt;
      modalCaption.textContent = currentBike ? currentBike.name : img.alt;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });

  showPage('welcome');
  populateBikeList('#road', data.roadBikes, selectRoadBike);
  populateBikeList('#mtb', data.mtbBikes, selectMTBBike);
});

function closeModal() {
  const modal = document.querySelector('.image-modal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}
