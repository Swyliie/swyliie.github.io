/**
 * Portfolio Camille Monier — Script principal
 * - Cascade de fleurs au premier plan pilotée en direct par le scroll
 * - Scintillements étoilés fluides sur la page d'accueil et en arrière-plan de la galerie
 * - Galerie à sphères givrées flottantes alignées horizontalement à hauteurs décalées
 *   avec défilement horizontal au clic gauche maintenu + ouverture fiable au clic
 * - Dossier projet avec barre interactive de processus (Rendu final → Rendering → Sketch)
 */

document.addEventListener('DOMContentLoaded', function () {
  var header = document.getElementById('site-header');
  var headerBrand = document.getElementById('header-brand');
  var menuToggle = document.getElementById('menu-toggle');
  var primaryNav = document.getElementById('primary-nav');
  var langToggle = document.getElementById('lang-toggle');
  var navLinks = document.querySelectorAll('.nav-link');
  var sections = Array.prototype.slice.call(document.querySelectorAll('.page-section'));
  var transitionStage = document.getElementById('transition-stage');
  var heroSparkles = document.getElementById('hero-sparkles');
  var gallerySparkles = document.getElementById('gallery-sparkles');
  var contactSparkles = document.getElementById('contact-sparkles');

  var galleryFilters = document.getElementById('gallery-filters');
  var showcaseCounter = document.getElementById('showcase-counter');
  var frostArena = document.getElementById('frost-arena');
  var frostTrack = document.getElementById('frost-track');

  var dossierModal = document.getElementById('dossier-modal');
  var dossierCloseBtn = document.getElementById('dossier-close-btn');
  var dossierCounter = document.getElementById('dossier-counter');
  var dossierCat = document.getElementById('dossier-cat');
  var dossierTitle = document.getElementById('dossier-title');
  var dossierDesc = document.getElementById('dossier-desc');
  var dossierSpecCat = document.getElementById('dossier-spec-cat');
  var dossierSpecYear = document.getElementById('dossier-spec-year');
  var dossierSpecTools = document.getElementById('dossier-spec-tools');
  var dossierStream = document.getElementById('dossier-stream');
  var dossierPlates = document.getElementById('dossier-plates-anchor');
  var dossierNextBtn = document.getElementById('dossier-next-btn');
  var dossierNextTitle = document.getElementById('dossier-next-title');

  var processLightbox = document.getElementById('process-lightbox');
  var processLightboxImg = document.getElementById('process-lightbox-img');
  var processLightboxCaption = document.getElementById('process-lightbox-caption');
  var processLightboxClose = document.getElementById('process-lightbox-close');

  /* ========================================================================
     1. CATALOGUE DE TES 7 PROJETS
        - Utilise "processStages" sur n'importe quelle œuvre pour activer
          la barre interactive (Rendu final -> Rendering -> Sketch) !
     ======================================================================== */
  var artworksData = [
    {
      id: 'illus-1',
      category: 'Illustration',
      square: true,
      image: 'media/illustration-1.jpg',
      processStages: [
        { src: 'media/illustration-1-croquis-1.jpg', label: { fr: 'Croquis 1', en: 'Sketch 1' } },
        { src: 'media/illustration-1-croquis-2.jpg', label: { fr: 'Croquis 2', en: 'Sketch 2' } },
        { src: 'media/illustration-1-croquis-3.jpg', label: { fr: 'Croquis 3', en: 'Sketch 3' } },
        { src: 'media/illustration-1-lineart.jpg', label: { fr: 'Lineart', en: 'Lineart' } },
        { src: 'media/illustration-1-BaseColor.jpg', label: { fr: 'Base Color', en: 'Base Color' } },
        { src: 'media/illustration-1-render.jpg', label: { fr: 'Render', en: 'Render' } },
        { src: 'media/illustration-1.jpg', label: { fr: 'Illustration 1', en: 'Illustration 1' } }
      ],
      gallery: [
        {
          type: 'video',
          square: true,
          src: 'media/illustration-1-process.mp4',
          poster: 'media/illustration-1.jpg'
        }
      ],
      year: '2026',
      software: 'Photoshop / After Effects',
      title: {
        fr: 'The Girl and the Ghost kitty',
        en: 'The Girl and the Ghost kitty'
      },
      description: {
        fr: 'Illustration mettant en scène mon Persona / Avatar de Vtubing avec son chat fantôme qui représente les viewers/abonnés.',
        en: 'Illustration featuring my VTubing Persona / Avatar alongside her ghost cat representing my viewers and subscribers.'
      }
    },
    {
      id: 'illus-2',
      category: 'Illustration',
      wide: true,
      image: 'media/illustration-2.jpg',
      processStages: [
        { src: 'media/illustration-2-croquis-1.jpg', label: { fr: 'Croquis 1', en: 'Sketch 1' } },
        { src: 'media/illustration-2-croquis-2.jpg', label: { fr: 'Croquis 2', en: 'Sketch 2' } },
        { src: 'media/illustration-2-croquis-3.jpg', label: { fr: 'Croquis 3', en: 'Sketch 3' } },
        { src: 'media/illustration-2-lineart.jpg', label: { fr: 'Lineart', en: 'Lineart' } },
        { src: 'media/illustration-2-BaseColor.jpg', label: { fr: 'Base Color', en: 'Base Color' } },
        { src: 'media/illustration-2-render.jpg', label: { fr: 'Render', en: 'Render' } },
        { src: 'media/illustration-2.jpg', label: { fr: 'Illustration 2', en: 'Illustration 2' } }
      ],
      gallery: [
        {
          type: 'video',
          wide: true,
          src: 'media/illustration-2-process.mp4',
          poster: 'media/illustration-2.jpg'
        }
      ],
      year: '2026',
      software: 'Photoshop / After Effects',
      title: {
        fr: 'Lingyang FanArt - Lion Dance',
        en: 'Lingyang FanArt - Lion Dance'
      },
      description: {
        fr: 'FanArt du personnage Lingyang issu du jeu Wuthering Waves pour le Nouvel An chinois.',
        en: 'FanArt of the character Lingyang from the game Wuthering Waves created for Chinese New Year.'
      }
    },
    {
      id: 'illus-3',
      category: 'Illustration',
      aspectClass: 'is-ratio-5-3',
      image: 'media/illustration-3.jpg',
      processStages: [
        { src: 'media/illustration-3-croquis-1.jpg', label: { fr: 'Croquis 1', en: 'Sketch 1' } },
        { src: 'media/illustration-3-lineart.jpg', label: { fr: 'Lineart', en: 'Lineart' } },
        { src: 'media/illustration-3-BaseColor.jpg', label: { fr: 'Base Color', en: 'Base Color' } },
        { src: 'media/illustration-3-render.jpg', label: { fr: 'Render', en: 'Render' } },
        { src: 'media/illustration-3.jpg', label: { fr: 'Illustration 3', en: 'Illustration 3' } }
      ],
      gallery: [
        {
          type: 'video',
          aspectClass: 'is-ratio-5-3',
          src: 'media/illustration-3-process.mp4',
          poster: 'media/illustration-3.jpg'
        }
      ],
      year: '2026',
      software: 'Photoshop / After Effects',
      title: {
        fr: 'Adrien - HeadShot',
        en: 'Adrien - HeadShot'
      },
      description: {
        fr: 'Quelques expérimentations autour du rendu des cheveux.',
        en: 'Was doing some experiments for the rendering of the hair.'
      }
    },
    {
      id: 'illus-4',
      category: 'Illustration',
      aspectClass: 'is-ratio-a4',
      image: 'media/illustration-4.jpg',
      processStages: [
        { src: 'media/illustration-4-croquis-1.jpg', label: { fr: 'Croquis 1', en: 'Sketch 1' } },
        { src: 'media/illustration-4-lineart.jpg', label: { fr: 'Lineart', en: 'Lineart' } },
        { src: 'media/illustration-4-BaseColor.jpg', label: { fr: 'Base Color', en: 'Base Color' } },
        { src: 'media/illustration-4-render.jpg', label: { fr: 'Render', en: 'Render' } },
        { src: 'media/illustration-4-VFX.jpg', label: { fr: 'VFX', en: 'VFX' } },
        { src: 'media/illustration-4.jpg', label: { fr: 'Illustration 4', en: 'Illustration 4' } }
      ],
      gallery: [
        {
          type: 'video',
          aspectClass: 'is-ratio-a4',
          src: 'media/illustration-4-process.mp4',
          poster: 'media/illustration-4.jpg'
        }
      ],
      year: '2026',
      software: 'Photoshop',
      title: {
        fr: 'Last Attack',
        en: 'Last Attack'
      },
      description: {
        fr: 'Illustration mettant en scène une statue, un boss de donjon. Se retrouvant acculée, elle lance une dernière attaque qui utilise toute l’énergie qu’elle possède en elle. Il s’agissait surtout d’un entraînement pour le VFX.',
        en: 'Illustration featuring a dungeon boss statue. Cornered, she unleashes a final attack draining all the energy she holds within. This piece was primarily a VFX training exercise.'
      }
    },
    {
      id: 'illus-5',
      category: 'Illustration',
      square: true,
      image: 'media/illustration-5.jpg',
      processStages: [
        { src: 'media/illustration-5-croquis-1.jpg', label: { fr: 'Croquis 1', en: 'Sketch 1' } },
        { src: 'media/illustration-5-lineart.jpg', label: { fr: 'Lineart', en: 'Lineart' } },
        { src: 'media/illustration-5-BaseColor.jpg', label: { fr: 'Base Color', en: 'Base Color' } },
        { src: 'media/illustration-5.jpg', label: { fr: 'Illustration 5', en: 'Illustration 5' } }
      ],
      gallery: [
        {
          type: 'video',
          square: true,
          src: 'media/illustration-5-process.mp4',
          poster: 'media/illustration-5.jpg'
        }
      ],
      year: '2026',
      software: 'Photoshop',
      title: {
        fr: 'Aria - HeadShot',
        en: 'Aria - HeadShot'
      },
      description: {
        fr: 'Première Illustration de ce personnage. Avant même la phase du Chara-Design.',
        en: 'First illustration of this character, created even before the character design phase.'
      }
    },
    {
      id: 'illus-6',
      category: 'Illustration',
      image: 'media/illustration-6.jpg',
      processStages: [
        { src: 'media/illustration-6-croquis-1.jpg', label: { fr: 'Croquis 1', en: 'Sketch 1' } },
        { src: 'media/illustration-6-lineart.jpg', label: { fr: 'Lineart', en: 'Lineart' } },
        { src: 'media/illustration-6-BaseColor.jpg', label: { fr: 'Base Color', en: 'Base Color' } },
        { src: 'media/illustration-6.jpg', label: { fr: 'Illustration 6', en: 'Illustration 6' } }
      ],
      gallery: [
        {
          type: 'video',
          src: 'media/illustration-6-process.mp4',
          poster: 'media/illustration-6.jpg'
        }
      ],
      year: '2026',
      software: 'Photoshop',
      title: {
        fr: 'Adrien - Manga Cover',
        en: 'Adrien - Manga Cover'
      },
      description: {
        fr: 'Illustration réalisée dans le but de l’utiliser en tant que première de couverture pour le manga que je crée avec ma meilleure amie.',
        en: 'Illustration created to serve as the front cover for the manga I am developing with my best friend.'
      }
    },
    {
      id: 'comm-1',
      category: 'Commissions',
      topFocus: true,
      image: 'media/commission-1.jpg',
      // À décommenter quand tu ajouteras le processus de cette commission (du croquis à gauche au rendu final à droite) :
      // processStages: [
      //   { src: 'media/commission-1-croquis-1.jpg', label: { fr: 'Croquis 1', en: 'Sketch 1' } },
      //   { src: 'media/commission-1-lineart.jpg', label: { fr: 'Lineart', en: 'Lineart' } },
      //   { src: 'media/commission-1-BaseColor.jpg', label: { fr: 'Base Color', en: 'Base Color' } },
      //   { src: 'media/commission-1.jpg', label: { fr: 'Commission 1', en: 'Commission 1' } }
      // ],
      year: '2026',
      software: 'Clip Studio Paint',
      title: {
        fr: 'Commission 01',
        en: 'Commission 01'
      },
      description: {
        fr: 'Illustration réalisée sur commande privée. Clique sur l’image pour l’afficher en plein écran.',
        en: 'Private commissioned illustration. Click the artwork to view it in fullscreen.'
      }
    }
  ];

  var activeCategory = 'Illustration';
  var openDossierArtwork = null;

  /* ========================================================================
     2. SCINTILLEMENTS ÉTOILÉS (ACCUEIL + ARRIÈRE-PLAN GALERIE)
     ======================================================================== */
  var heroSparkleSpecs = [
    { x: 11, y: 20, size: 12, dur: 5.6, delay: -0.8, peak: 0.86 },
    { x: 24, y: 14, size: 8,  dur: 6.8, delay: -2.4, peak: 0.68 },
    { x: 43, y: 17, size: 11, dur: 6.1, delay: -4.1, peak: 0.82 },
    { x: 63, y: 15, size: 9,  dur: 5.4, delay: -1.3, peak: 0.74 },
    { x: 87, y: 18, size: 13, dur: 6.5, delay: -3.2, peak: 0.88 },
    { x: 8,  y: 47, size: 9,  dur: 7.1, delay: -3.7, peak: 0.70 },
    { x: 48, y: 38, size: 13, dur: 5.8, delay: -1.9, peak: 0.86 },
    { x: 60, y: 54, size: 8,  dur: 6.6, delay: -4.8, peak: 0.68 },
    { x: 92, y: 44, size: 10, dur: 5.3, delay: -0.6, peak: 0.80 },
    { x: 14, y: 82, size: 12, dur: 6.3, delay: -1.5, peak: 0.84 },
    { x: 38, y: 78, size: 9,  dur: 6.9, delay: -3.9, peak: 0.72 },
    { x: 56, y: 86, size: 11, dur: 5.7, delay: -0.4, peak: 0.80 },
    { x: 74, y: 76, size: 8,  dur: 6.4, delay: -4.5, peak: 0.68 },
    { x: 90, y: 84, size: 13, dur: 6.7, delay: -2.1, peak: 0.86 }
  ];

  var gallerySparkleSpecs = [
    { x: 6,  y: 25, size: 11, dur: 6.0, delay: -1.1, peak: 0.80 },
    { x: 18, y: 34, size: 9,  dur: 5.5, delay: -3.4, peak: 0.72 },
    { x: 31, y: 27, size: 13, dur: 6.7, delay: -2.0, peak: 0.86 },
    { x: 47, y: 24, size: 8,  dur: 5.9, delay: -4.2, peak: 0.68 },
    { x: 68, y: 29, size: 12, dur: 6.4, delay: -0.7, peak: 0.84 },
    { x: 82, y: 26, size: 9,  dur: 7.0, delay: -2.9, peak: 0.74 },
    { x: 94, y: 33, size: 11, dur: 5.6, delay: -1.6, peak: 0.80 },
    { x: 12, y: 61, size: 10, dur: 6.2, delay: -4.6, peak: 0.76 },
    { x: 27, y: 52, size: 13, dur: 5.8, delay: -1.4, peak: 0.86 },
    { x: 39, y: 67, size: 8,  dur: 6.9, delay: -3.1, peak: 0.66 },
    { x: 54, y: 46, size: 12, dur: 6.1, delay: -2.5, peak: 0.82 },
    { x: 71, y: 58, size: 9,  dur: 5.4, delay: -0.9, peak: 0.74 },
    { x: 85, y: 64, size: 12, dur: 6.5, delay: -3.8, peak: 0.84 },
    { x: 19, y: 89, size: 11, dur: 6.3, delay: -2.2, peak: 0.78 },
    { x: 49, y: 91, size: 9,  dur: 5.7, delay: -4.0, peak: 0.72 },
    { x: 78, y: 88, size: 13, dur: 6.8, delay: -1.7, peak: 0.86 }
  ];

  function buildSparkles(container, specs) {
    if (!container) return;
    container.innerHTML = '';

    var starPath = 'M12 1.5L14.65 9.35L22.5 12L14.65 14.65L12 22.5L9.35 14.65L1.5 12L9.35 9.35L12 1.5Z';

    specs.forEach(function (cfg) {
      var star = document.createElement('span');
      star.className = 'hero-star';
      star.style.setProperty('--x', cfg.x + '%');
      star.style.setProperty('--y', cfg.y + '%');
      star.style.setProperty('--size', cfg.size + 'px');
      star.style.setProperty('--dur', cfg.dur + 's');
      star.style.setProperty('--delay', cfg.delay + 's');
      star.style.setProperty('--peak', String(cfg.peak));

      star.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path fill="currentColor" d="' + starPath + '"/>' +
        '</svg>';

      container.appendChild(star);
    });
  }

  buildSparkles(heroSparkles, heroSparkleSpecs);
  buildSparkles(gallerySparkles, gallerySparkleSpecs);
  buildSparkles(contactSparkles, heroSparkleSpecs);

  /* ========================================================================
     3. TES DESSINS DE FLEURS (À DÉPOSER DANS LE DOSSIER media/)
     ======================================================================== */
  var flowerArtworks = [
    'media/transition-1.png',
    'media/transition-2.png',
    'media/transition-3.png',
    'media/transition-4.png'
  ];

  var flowerSpecs = [
    { midX: 76, midY: 18, size: 14, t0: 0.00, t1: 0.54, rot: -28, sway: 6,  z: 4 },
    { midX: 52, midY: 42, size: 19, t0: 0.04, t1: 0.60, rot: 34,  sway: -7, z: 4 },
    { midX: 28, midY: 68, size: 13, t0: 0.08, t1: 0.65, rot: -20, sway: 6,  z: 4 },
    { midX: 12, midY: 14, size: 54, t0: 0.11, t1: 0.85, rot: 22,  sway: 4,  z: 1 },
    { midX: 52, midY: 10, size: 58, t0: 0.09, t1: 0.83, rot: -18, sway: -4, z: 1 },
    { midX: 88, midY: 18, size: 52, t0: 0.08, t1: 0.81, rot: 31,  sway: 4,  z: 1 },
    { midX: 14, midY: 52, size: 56, t0: 0.14, t1: 0.88, rot: -26, sway: -5, z: 1 },
    { midX: 50, midY: 48, size: 62, t0: 0.12, t1: 0.86, rot: 14,  sway: 4,  z: 1 },
    { midX: 86, midY: 54, size: 54, t0: 0.10, t1: 0.84, rot: -33, sway: -4, z: 1 },
    { midX: 18, midY: 88, size: 54, t0: 0.17, t1: 0.91, rot: 28,  sway: 5,  z: 1 },
    { midX: 54, midY: 86, size: 58, t0: 0.15, t1: 0.89, rot: -15, sway: -4, z: 1 },
    { midX: 88, midY: 86, size: 50, t0: 0.13, t1: 0.87, rot: 37,  sway: 4,  z: 1 },
    { midX: 32, midY: 12, size: 34, t0: 0.15, t1: 0.87, rot: -38, sway: 6,  z: 2 },
    { midX: 70, midY: 14, size: 30, t0: 0.07, t1: 0.79, rot: 42,  sway: -5, z: 2 },
    { midX: 6,  midY: 34, size: 36, t0: 0.19, t1: 0.91, rot: 19,  sway: 5,  z: 2 },
    { midX: 34, midY: 34, size: 32, t0: 0.10, t1: 0.82, rot: -24, sway: -6, z: 2 },
    { midX: 68, midY: 32, size: 38, t0: 0.16, t1: 0.88, rot: 27,  sway: 5,  z: 2 },
    { midX: 95, midY: 36, size: 31, t0: 0.09, t1: 0.81, rot: -41, sway: -5, z: 2 },
    { midX: 32, midY: 66, size: 37, t0: 0.21, t1: 0.93, rot: 33,  sway: -6, z: 2 },
    { midX: 68, midY: 68, size: 33, t0: 0.11, t1: 0.83, rot: -29, sway: 5,  z: 2 },
    { midX: 8,  midY: 72, size: 34, t0: 0.14, t1: 0.86, rot: -17, sway: 6,  z: 2 },
    { midX: 94, midY: 72, size: 32, t0: 0.18, t1: 0.90, rot: 24,  sway: -5, z: 2 },
    { midX: 36, midY: 94, size: 35, t0: 0.12, t1: 0.84, rot: -35, sway: 5,  z: 2 },
    { midX: 72, midY: 94, size: 31, t0: 0.20, t1: 0.92, rot: 21,  sway: -6, z: 2 },
    { midX: 22, midY: 22, size: 17, t0: 0.08, t1: 0.76, rot: 48,  sway: -8, z: 3 },
    { midX: 58, midY: 24, size: 15, t0: 0.22, t1: 0.90, rot: -44, sway: 7,  z: 3 },
    { midX: 44, midY: 42, size: 20, t0: 0.09, t1: 0.78, rot: 39,  sway: -7, z: 3 },
    { midX: 80, midY: 44, size: 16, t0: 0.23, t1: 0.92, rot: -52, sway: 8,  z: 3 },
    { midX: 20, midY: 58, size: 18, t0: 0.24, t1: 0.93, rot: 45,  sway: -7, z: 3 },
    { midX: 60, midY: 60, size: 15, t0: 0.10, t1: 0.79, rot: -37, sway: 8,  z: 3 },
    { midX: 46, midY: 78, size: 19, t0: 0.25, t1: 0.94, rot: 51,  sway: -8, z: 3 },
    { midX: 82, midY: 80, size: 14, t0: 0.12, t1: 0.81, rot: -46, sway: 7,  z: 3 },
    { midX: 66, midY: 30, size: 18, t0: 0.35, t1: 0.92, rot: 46,  sway: -7, z: 4 },
    { midX: 44, midY: 56, size: 21, t0: 0.39, t1: 0.96, rot: -42, sway: 7,  z: 4 },
    { midX: 74, midY: 64, size: 14, t0: 0.43, t1: 0.98, rot: 38,  sway: -6, z: 4 },
    { midX: 24, midY: 82, size: 16, t0: 0.46, t1: 1.00, rot: -34, sway: 6,  z: 4 }
  ];

  var DIAG_SHIFT_X = 128;
  var DIAG_SHIFT_Y = 128;
  var flowerNodes = [];

  function buildFlowerCascade() {
    if (!transitionStage) return;
    transitionStage.innerHTML = '';
    flowerNodes = [];

    flowerSpecs.forEach(function (cfg, index) {
      var el = document.createElement('div');
      el.className = 'transition-flower';
      el.style.zIndex = String(cfg.z);
      el.style.setProperty('--size', cfg.size + 'vmax');

      var img = document.createElement('img');
      img.src = flowerArtworks[index % flowerArtworks.length];
      img.alt = '';
      img.decoding = 'async';
      img.onerror = function () {
        this.remove();
        el.classList.add('is-fallback');
      };

      el.appendChild(img);
      transitionStage.appendChild(el);

      flowerNodes.push({
        el: el,
        cfg: cfg,
        spin: (index % 2 === 0 ? 1 : -1) * (58 + (index % 4) * 15),
        phase: index * 0.72
      });
    });
  }

  buildFlowerCascade();

  /* ========================================================================
     4. DICTIONNAIRE DE TRADUCTION FR / EN
     ======================================================================== */
  var translations = {
    fr: {
      page_title: 'Camille Monier — Illustratrice 2D & Game Art',
      aria_home: 'Retour à l’accueil',
      aria_nav: 'Navigation principale',
      aria_menu_open: 'Ouvrir le menu',
      aria_menu_close: 'Fermer le menu',
      aria_gallery_filters: 'Catégories de la galerie',
      aria_frost_arena: 'Sphères givrées défilantes horizontalement',
      aria_process_slider: 'Curseur d’évolution du processus',
      aria_next_project: 'Projet suivant',
      menu_label: 'Menu',
      nav_home: 'Accueil',
      nav_gallery: 'Galerie',
      nav_contact: 'Contact',
      hero_role: 'Illustratrice 2D & Game Art',
      gallery_eyebrow: 'Exposition',
      sec_gallery: 'Galerie',
      cat_illustration: 'Illustration',
      cat_chardesign: 'Character Design',
      cat_concept: 'Concept Art',
      cat_animation: 'Animation',
      cat_commissions: 'Commissions',
      badge_process: 'Processus',
      badge_media_count: 'planches',
      dossier_close: 'Fermer',
      spec_category: 'Catégorie',
      spec_year: 'Année',
      spec_tools: 'Outils',
      dossier_next: 'Projet suivant →→',
      empty_title: 'Bientôt disponible',
      empty_text: 'De nouvelles créations pour cette catégorie sont en cours de préparation.',
      sec_contact: 'Contact',
      contact_eyebrow: 'Collaboration',
      contact_subtitle: 'À la recherche d’un stage et d’une alternance.',
      contact_reveal_mail: 'Afficher l’adresse e-mail',
      contact_send_mail: 'Envoyer un mail',
      contact_copy: 'Copier l’adresse',
      contact_copied: 'Copié !',
      contact_cv_title: 'Curriculum Vitae',
      contact_cv_cta: 'Ouvrir / Télécharger',
      contact_linkedin_desc: 'Réseau professionnel & opportunités studio',
      contact_artstation_desc: 'Portfolio complet',
      contact_kofi_badge: 'Freelance',
      contact_kofi_desc: 'Commandes d’illustrations & soutien freelance'
    },
    en: {
      page_title: 'Camille Monier — 2D Illustrator & Game Artist',
      aria_home: 'Back to home',
      aria_nav: 'Main navigation',
      aria_menu_open: 'Open menu',
      aria_menu_close: 'Close menu',
      aria_gallery_filters: 'Gallery categories',
      aria_frost_arena: 'Horizontally scrollable frosted spheres',
      aria_process_slider: 'Creation process slider',
      aria_next_project: 'Next project',
      menu_label: 'Menu',
      nav_home: 'Home',
      nav_gallery: 'Gallery',
      nav_contact: 'Contact',
      hero_role: '2D Illustrator & Game Artist',
      gallery_eyebrow: 'Exhibition',
      sec_gallery: 'Gallery',
      cat_illustration: 'Illustration',
      cat_chardesign: 'Character Design',
      cat_concept: 'Concept Art',
      cat_animation: 'Animation',
      cat_commissions: 'Commissions',
      badge_process: 'Process',
      badge_media_count: 'plates',
      dossier_close: 'Close',
      spec_category: 'Category',
      spec_year: 'Year',
      spec_tools: 'Tools',
      dossier_next: 'Next project →→',
      empty_title: 'Coming soon',
      empty_text: 'New artworks for this category are currently in the works.',
      sec_contact: 'Contact',
      contact_eyebrow: 'Collaboration',
      contact_subtitle: 'Looking for an internship and a work-study program.',
      contact_reveal_mail: 'Reveal e-mail address',
      contact_send_mail: 'Send an email',
      contact_copy: 'Copy address',
      contact_copied: 'Copied!',
      contact_cv_title: 'Curriculum Vitae',
      contact_cv_cta: 'Open / Download',
      contact_linkedin_desc: 'Professional network & studio opportunities',
      contact_artstation_desc: 'Full portfolio',
      contact_kofi_badge: 'Freelance',
      contact_kofi_desc: 'Illustration commissions & freelance support'
    }
  };

  var currentLang = 'fr';

  function getCategoryLabel(categoryKey) {
    var dict = translations[currentLang];
    if (categoryKey === 'Illustration') return dict.cat_illustration;
    if (categoryKey === 'Character Design') return dict.cat_chardesign;
    if (categoryKey === 'Concept Art') return dict.cat_concept;
    if (categoryKey === 'Animation') return dict.cat_animation;
    if (categoryKey === 'Commissions') return dict.cat_commissions;
    return categoryKey;
  }

  function hasProcessStages(art) {
    return Array.isArray(art.processStages) && art.processStages.length >= 2;
  }

  function getArtworkMediaList(art) {
    if (Array.isArray(art.gallery) && art.gallery.length > 0) {
      return art.gallery;
    }
    if (hasProcessStages(art)) {
      return [];
    }
    return [{ type: 'image', src: art.image }];
  }

  function formatTwoDigits(num) {
    return String(num).padStart(2, '0');
  }

  /* ========================================================================
     5. CARROUSEL ORBITAL 3D (1 DEVANT, 1 DE CHAQUE CÔTÉ, 1 DERRIÈRE AU FOND)
     ======================================================================== */
  var orbitAngle = 0; // Angle en radians (0 = sphère 0 tout devant)
  var orbitVelocity = 0;
  var isPointerDown = false;
  var didDragMove = false;
  var dragStartX = 0;
  var dragStartAngle = 0;
  var lastPointerX = 0;
  var lastPointerTime = 0;
  var inertiaRaf = null;
  var orbitNodes = [];

  function updateCategoryCounts() {
    if (!galleryFilters) return;
    var counts = {
      'Illustration': 0,
      'Character Design': 0,
      'Concept Art': 0,
      'Animation': 0,
      'Commissions': 0
    };

    artworksData.forEach(function (art) {
      if (Object.prototype.hasOwnProperty.call(counts, art.category)) {
        counts[art.category] += 1;
      }
    });

    galleryFilters.querySelectorAll('[data-count-for]').forEach(function (badge) {
      var cat = badge.getAttribute('data-count-for');
      if (Object.prototype.hasOwnProperty.call(counts, cat)) {
        badge.textContent = String(counts[cat]);
      }
    });
  }

  function layoutOrbitNodes() {
    if (!frostArena || !frostTrack || !showcaseCounter) return;
    var count = orbitNodes.length;
    if (count === 0) {
      showcaseCounter.textContent = '00 / 00';
      return;
    }

    if (count === 1) {
      var singleNode = orbitNodes[0];
      singleNode.style.setProperty('--orbit-x', '0px');
      singleNode.style.setProperty('--orbit-y', '0px');
      singleNode.style.setProperty('--orbit-scale', '1.08');
      singleNode.style.setProperty('--orbit-opacity', '1');
      singleNode.style.setProperty('--orbit-bright', '1');
      singleNode.style.setProperty('--orbit-z', '60');
      singleNode.classList.add('is-active');
      showcaseCounter.textContent = '01 / 01';
      return;
    }

    var arenaRect = frostArena.getBoundingClientRect();
    var arenaW = Math.max(300, arenaRect.width);
    var arenaH = Math.max(300, arenaRect.height);

    // Rayon horizontal et vertical de l'ellipse adaptés du mobile jusqu'au 4K
    var maxRx = arenaW >= 2000 ? arenaW * 0.34 : (arenaW <= 640 ? arenaW * 0.36 : 460);
    var maxRy = arenaH >= 1100 ? arenaH * 0.16 : (arenaH <= 560 ? arenaH * 0.12 : 84);
    var rx = Math.min(arenaW * 0.35, maxRx);
    var ry = Math.min(arenaH * 0.16, maxRy);

    var stepAngle = (Math.PI * 2) / count;
    var frontIdx = 0;
    var maxDepth = -Infinity;

    for (var i = 0; i < count; i++) {
      // theta = 0 -> tout devant ; theta = +/- PI/2 -> sur les côtés ; theta = PI -> derrière celle de devant
      var theta = i * stepAngle + orbitAngle;
      var sinT = Math.sin(theta);
      var cosT = Math.cos(theta); // +1 devant, 0 côtés, -1 tout derrière

      if (cosT > maxDepth) {
        maxDepth = cosT;
        frontIdx = i;
      }

      // Position sur l'ellipse : cosT > 0 descend vers l'avant, cosT < 0 remonte derrière
      var x = sinT * rx;
      var y = cosT * ry - (arenaH <= 560 ? 4 : 8);

      // Normalisation de profondeur : 1 = premier plan devant, 0 = tout derrière au fond
      var depth01 = (cosT + 1) * 0.5;

      // Échelle : plus compacte sur mobile pour éviter que les sphères se chevauchent trop
      var minScale = arenaW <= 640 ? 0.46 : 0.54;
      var scaleSpan = arenaW <= 640 ? 0.56 : 0.58;
      var scale = minScale + Math.pow(depth01, 1.15) * scaleSpan;

      // Opacité & luminosité pour laisser deviner celle du fond derrière la principale
      var opacity = 0.56 + depth01 * 0.44;
      var brightness = 0.68 + depth01 * 0.32;

      // Z-index : devant (100) > côtés (50) > arrière (10)
      var zIndex = Math.round(10 + depth01 * 90);

      var node = orbitNodes[i];
      node.style.setProperty('--orbit-x', x.toFixed(1) + 'px');
      node.style.setProperty('--orbit-y', y.toFixed(1) + 'px');
      node.style.setProperty('--orbit-scale', scale.toFixed(3));
      node.style.setProperty('--orbit-opacity', opacity.toFixed(3));
      node.style.setProperty('--orbit-bright', brightness.toFixed(3));
      node.style.setProperty('--orbit-z', String(zIndex));
    }

    for (var j = 0; j < count; j++) {
      orbitNodes[j].classList.toggle('is-active', j === frontIdx);
    }

    showcaseCounter.textContent = formatTwoDigits(frontIdx + 1) + ' / ' + formatTwoDigits(count);
  }

  function updateCenteredCounter() {
    layoutOrbitNodes();
  }

  function renderFrostOrbs() {
    if (!frostTrack) return;
    var dict = translations[currentLang];

    var filtered = artworksData.filter(function (art) {
      return art.category === activeCategory;
    });

    frostTrack.innerHTML = '';
    orbitNodes = [];

    if (filtered.length === 0) {
      if (showcaseCounter) showcaseCounter.textContent = '00 / 00';
      var emptyDiv = document.createElement('div');
      emptyDiv.className = 'gallery-empty';
      emptyDiv.innerHTML =
        '<span class="gallery-empty-star" aria-hidden="true">✦</span>' +
        '<h3 class="gallery-empty-title">' + dict.empty_title + '</h3>' +
        '<p class="gallery-empty-text">' + dict.empty_text + '</p>';
      frostTrack.appendChild(emptyDiv);
      return;
    }

    filtered.forEach(function (art, idx) {
      var titleText = art.title[currentLang] || art.title.fr;
      var hasProcess = hasProcessStages(art);
      var mediaList = getArtworkMediaList(art);

      var floatDur = (4.8 + (idx % 4) * 0.55).toFixed(2) + 's';
      var floatDelay = (-idx * 0.85).toFixed(2) + 's';

      var node = document.createElement('article');
      node.className = 'frost-node';

      var bobber = document.createElement('div');
      bobber.className = 'frost-bobber';
      bobber.style.setProperty('--float-dur', floatDur);
      bobber.style.setProperty('--float-delay', floatDelay);

      var orbBtn = document.createElement('button');
      orbBtn.type = 'button';
      orbBtn.className = 'frost-orb';
      orbBtn.setAttribute('aria-label', titleText);

      var core = document.createElement('div');
      core.className = 'frost-core';

      var fallback = document.createElement('div');
      fallback.className = 'frost-core-fallback';
      fallback.innerHTML =
        '<span class="frost-fallback-star" aria-hidden="true">✦</span>' +
        '<code class="frost-fallback-path">' + art.image + '</code>';

      var img = document.createElement('img');
      img.alt = titleText;
      if (art.topFocus) {
        img.className = 'is-top-focus';
      }
      img.draggable = false;
      img.decoding = 'async';
      img.onload = function () {
        fallback.style.display = 'none';
      };
      img.onerror = function () {
        img.style.display = 'none';
        fallback.style.display = 'flex';
      };
      img.src = art.image;

      core.appendChild(fallback);
      core.appendChild(img);
      orbBtn.appendChild(core);

      if (hasProcess) {
        var pill = document.createElement('span');
        pill.className = 'frost-media-pill';
        pill.textContent = '◈ ' + dict.badge_process;
        orbBtn.appendChild(pill);
      } else if (mediaList.length > 1) {
        var countPill = document.createElement('span');
        countPill.className = 'frost-media-pill';
        countPill.textContent = '❖ ' + mediaList.length + ' ' + dict.badge_media_count;
        orbBtn.appendChild(countPill);
      }

      orbBtn.addEventListener('click', function () {
        if (didDragMove) return;
        // Si on clique sur une sphère sur le côté ou derrière, on la fait tourner devant ; si elle est déjà devant, on ouvre le dossier
        if (!node.classList.contains('is-active') && orbitNodes.length > 1) {
          rotateToNodeIndex(idx);
          return;
        }
        openDossierModal(art);
      });

      var label = document.createElement('div');
      label.className = 'frost-label';
      label.innerHTML =
        '<div class="frost-label-top">' +
          '<span class="frost-index">' + formatTwoDigits(idx + 1) + '</span>' +
          '<h3 class="frost-title">' + titleText + '</h3>' +
        '</div>' +
        '<span class="frost-meta">' + art.year + ' • ' + art.software + '</span>';

      bobber.appendChild(orbBtn);
      bobber.appendChild(label);
      node.appendChild(bobber);
      frostTrack.appendChild(node);
      orbitNodes.push(node);
    });

    layoutOrbitNodes();
  }

  /* ========================================================================
     6. ROTATION DU MANÈGE EN MAINTENANT LE CLIC GAUCHE ENFONCÉ (+ AIMANTATION)
     ======================================================================== */
  function stopDragInertia() {
    if (inertiaRaf !== null) {
      window.cancelAnimationFrame(inertiaRaf);
      inertiaRaf = null;
    }
  }

  function animateOrbitTo(targetAngle) {
    stopDragInertia();
    function step() {
      var diff = targetAngle - orbitAngle;
      if (Math.abs(diff) < 0.0015) {
        orbitAngle = targetAngle;
        layoutOrbitNodes();
        inertiaRaf = null;
        return;
      }
      orbitAngle += diff * 0.14;
      layoutOrbitNodes();
      inertiaRaf = window.requestAnimationFrame(step);
    }
    inertiaRaf = window.requestAnimationFrame(step);
  }

  function rotateToNodeIndex(idx) {
    var count = orbitNodes.length;
    if (count <= 1) return;
    var stepAngle = (Math.PI * 2) / count;
    var desired = -idx * stepAngle;
    // Choisir le chemin de rotation le plus court (gauche ou droite)
    var twoPi = Math.PI * 2;
    var delta = ((desired - orbitAngle + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
    animateOrbitTo(orbitAngle + delta);
  }

  function snapToNearestOrb() {
    var count = orbitNodes.length;
    if (count <= 1) return;
    var stepAngle = (Math.PI * 2) / count;
    var nearestStep = Math.round(orbitAngle / stepAngle);
    animateOrbitTo(nearestStep * stepAngle);
  }

  function startDragInertia() {
    stopDragInertia();
    function step() {
      if (Math.abs(orbitVelocity) < 0.0025) {
        orbitVelocity = 0;
        snapToNearestOrb();
        return;
      }
      orbitAngle += orbitVelocity;
      orbitVelocity *= 0.92;
      layoutOrbitNodes();
      inertiaRaf = window.requestAnimationFrame(step);
    }
    inertiaRaf = window.requestAnimationFrame(step);
  }

  if (frostArena) {
    function beginOrbitDrag(clientX) {
      stopDragInertia();
      isPointerDown = true;
      didDragMove = false;
      dragStartX = clientX;
      dragStartAngle = orbitAngle;
      lastPointerX = clientX;
      lastPointerTime = performance.now();
      orbitVelocity = 0;
    }

    function moveOrbitDrag(clientX) {
      if (!isPointerDown || !frostArena) return false;
      var dx = clientX - dragStartX;
      if (Math.abs(dx) > 6) {
        didDragMove = true;
        frostArena.classList.add('is-dragging');
      }
      if (!didDragMove) return false;

      var arenaW = Math.max(260, frostArena.getBoundingClientRect().width);
      var sensitivity = (Math.PI * 1.45) / arenaW;

      var now = performance.now();
      var dt = Math.max(8, now - lastPointerTime);
      orbitVelocity = ((clientX - lastPointerX) * sensitivity / dt) * 16;
      lastPointerX = clientX;
      lastPointerTime = now;

      orbitAngle = dragStartAngle + dx * sensitivity;
      layoutOrbitNodes();
      return true;
    }

    function endOrbitDrag() {
      if (!isPointerDown || !frostArena) return;
      isPointerDown = false;
      frostArena.classList.remove('is-dragging');
      if (didDragMove) {
        startDragInertia();
        window.setTimeout(function () {
          didDragMove = false;
        }, 50);
      }
    }

    frostArena.addEventListener('mousedown', function (event) {
      if (event.button !== 0) return;
      beginOrbitDrag(event.clientX);
    });

    window.addEventListener('mousemove', function (event) {
      moveOrbitDrag(event.clientX);
    });

    window.addEventListener('mouseup', endOrbitDrag);

    // Support tactile sur téléphone & tablette pour faire tourner le manège au doigt
    frostArena.addEventListener('touchstart', function (event) {
      if (event.touches.length !== 1) return;
      beginOrbitDrag(event.touches[0].clientX);
    }, { passive: true });

    frostArena.addEventListener('touchmove', function (event) {
      if (!isPointerDown || event.touches.length !== 1) return;
      var moved = moveOrbitDrag(event.touches[0].clientX);
      if (moved && event.cancelable) {
        event.preventDefault();
      }
    }, { passive: false });

    frostArena.addEventListener('touchend', endOrbitDrag);
    frostArena.addEventListener('touchcancel', endOrbitDrag);
  }

  /* ========================================================================
     7. CURSEUR INTERACTIF DE PROCESSUS (BARRE + CERCLE DÉPLAÇABLE)
     ======================================================================== */
  function getPlateAspectClass(obj, fallbackArt) {
    if (obj && obj.aspectClass) return ' ' + obj.aspectClass;
    if (obj && obj.square) return ' is-square';
    if (obj && obj.wide) return ' is-wide';
    if (fallbackArt) {
      if (fallbackArt.aspectClass) return ' ' + fallbackArt.aspectClass;
      if (fallbackArt.square) return ' is-square';
      if (fallbackArt.wide) return ' is-wide';
    }
    return '';
  }

  function openProcessLightbox(src, captionText) {
    if (!processLightbox || !processLightboxImg) return;
    processLightboxImg.src = src;
    processLightboxImg.alt = captionText || '';
    if (processLightboxCaption) {
      processLightboxCaption.textContent = captionText || '';
    }
    processLightbox.classList.add('is-open');
    processLightbox.setAttribute('aria-hidden', 'false');
    if (processLightboxClose) {
      processLightboxClose.focus();
    }
  }

  function closeProcessLightbox() {
    if (!processLightbox || !processLightbox.classList.contains('is-open')) return;
    processLightbox.classList.remove('is-open');
    processLightbox.setAttribute('aria-hidden', 'true');
    if (processLightboxImg) {
      processLightboxImg.removeAttribute('src');
    }
  }

  if (processLightbox) {
    processLightbox.addEventListener('click', function (event) {
      if (event.target.closest('[data-lightbox-close]') || event.target === processLightboxImg) {
        closeProcessLightbox();
      }
    });
  }

  function createProcessScrubberPlate(art, titleText) {
    var stages = art.processStages;
    var numStages = stages.length;
    var dict = translations[currentLang];

    var figure = document.createElement('figure');
    figure.className = 'dossier-plate';

    var aspectClass = getPlateAspectClass(art);
    var frame = document.createElement('div');
    frame.className = 'dossier-plate-frame' + aspectClass;

    var stageWrapper = document.createElement('div');
    stageWrapper.className = 'process-stage-wrapper';

    var layerImgs = [];
    stages.forEach(function (st, idx) {
      var img = document.createElement('img');
      img.src = st.src;
      img.alt = titleText + ' — ' + (st.label[currentLang] || st.label.fr);
      img.className = idx === 0 ? 'process-layer' : 'process-layer process-layer-overlay';
      img.draggable = false;
      img.decoding = 'async';
      img.style.opacity = idx === 0 ? '1' : '0';
      stageWrapper.appendChild(img);
      layerImgs.push(img);
    });

    stageWrapper.addEventListener('click', function () {
      var scaled = currentRatio * (numStages - 1);
      var activeIdx = Math.min(numStages - 1, Math.max(0, Math.round(scaled)));
      var activeStage = stages[activeIdx] || stages[0];
      var stageLabel = activeStage.label[currentLang] || activeStage.label.fr;
      openProcessLightbox(activeStage.src, titleText + ' — ' + stageLabel);
    });

    frame.appendChild(stageWrapper);
    figure.appendChild(frame);

    // Barre + cercle déplaçable uniquement (sans cadre ni texte)
    var scrubber = document.createElement('div');
    scrubber.className = 'process-scrubber' + aspectClass;

    var trackArea = document.createElement('div');
    trackArea.className = 'process-track-area';
    trackArea.setAttribute('role', 'slider');
    trackArea.setAttribute('tabindex', '0');
    trackArea.setAttribute('aria-label', dict.aria_process_slider);
    trackArea.setAttribute('aria-valuemin', '0');
    trackArea.setAttribute('aria-valuemax', '100');
    trackArea.setAttribute('aria-valuenow', '0');

    var rail = document.createElement('div');
    rail.className = 'process-rail';

    var railFill = document.createElement('div');
    railFill.className = 'process-rail-fill';
    rail.appendChild(railFill);

    var ticks = [];
    stages.forEach(function (_, idx) {
      var pct = numStages > 1 ? (idx / (numStages - 1)) * 100 : 0;
      var tick = document.createElement('span');
      tick.className = 'process-tick' + (idx === 0 ? ' is-passed' : '');
      tick.style.left = pct + '%';
      rail.appendChild(tick);
      ticks.push(tick);
    });

    var thumb = document.createElement('div');
    thumb.className = 'process-thumb';
    rail.appendChild(thumb);
    trackArea.appendChild(rail);
    scrubber.appendChild(trackArea);
    figure.appendChild(scrubber);

    var currentRatio = 1;

    function setScrubProgress(ratio) {
      currentRatio = Math.min(1, Math.max(0, ratio));
      var pct = currentRatio * 100;

      thumb.style.left = pct.toFixed(2) + '%';
      railFill.style.width = pct.toFixed(2) + '%';
      trackArea.setAttribute('aria-valuenow', String(Math.round(pct)));

      var scaled = currentRatio * (numStages - 1);
      var lowerIdx = Math.floor(scaled);
      var upperIdx = Math.min(numStages - 1, lowerIdx + 1);
      var blend = scaled - lowerIdx;

      for (var i = 0; i < numStages; i++) {
        if (i === 0) {
          layerImgs[i].style.opacity = '1';
        } else if (i < lowerIdx) {
          layerImgs[i].style.opacity = '1';
        } else if (i === lowerIdx) {
          layerImgs[i].style.opacity = '1';
        } else if (i === upperIdx) {
          layerImgs[i].style.opacity = blend.toFixed(3);
        } else {
          layerImgs[i].style.opacity = '0';
        }
      }

      var closestIdx = Math.round(scaled);
      var activeStage = stages[closestIdx] || stages[0];
      var activeLabel = activeStage.label[currentLang] || activeStage.label.fr;
      trackArea.setAttribute('aria-valuetext', activeLabel);

      ticks.forEach(function (tick, idx) {
        var tickRatio = numStages > 1 ? idx / (numStages - 1) : 0;
        tick.classList.toggle('is-passed', currentRatio >= tickRatio - 0.01);
      });
    }

    function updateFromClientX(clientX) {
      var rect = rail.getBoundingClientRect();
      if (rect.width <= 0) return;
      var ratio = (clientX - rect.left) / rect.width;
      setScrubProgress(ratio);
    }

    var isScrubbing = false;

    trackArea.addEventListener('pointerdown', function (event) {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      isScrubbing = true;
      trackArea.classList.add('is-scrubbing');
      if (trackArea.setPointerCapture) {
        trackArea.setPointerCapture(event.pointerId);
      }
      updateFromClientX(event.clientX);
    });

    trackArea.addEventListener('pointermove', function (event) {
      if (!isScrubbing) return;
      updateFromClientX(event.clientX);
    });

    function endScrub(event) {
      if (!isScrubbing) return;
      isScrubbing = false;
      trackArea.classList.remove('is-scrubbing');
      if (trackArea.releasePointerCapture && event && event.pointerId !== undefined) {
        try {
          trackArea.releasePointerCapture(event.pointerId);
        } catch (e) {
          // Ignore
        }
      }
    }

    trackArea.addEventListener('pointerup', endScrub);
    trackArea.addEventListener('pointercancel', endScrub);

    // Contrôle clavier (flèches gauche/droite) pour l'accessibilité
    trackArea.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setScrubProgress(currentRatio + 0.08);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setScrubProgress(currentRatio - 0.08);
      }
    });

    // Positionner le cercle tout à droite (sur l'illustration finale) dès l'arrivée sur la page
    setScrubProgress(1);

    return figure;
  }

  /* ========================================================================
     8. DOSSIER PROJET (FICHE TECHNIQUE + CURSEUR PROCESSUS + NEXT PROJECT →→)
     ======================================================================== */
  function stopAllDossierVideos() {
    if (!dossierPlates) return;
    dossierPlates.querySelectorAll('video').forEach(function (vid) {
      try {
        vid.pause();
        vid.removeAttribute('src');
        vid.load();
      } catch (e) {
        // Ignore
      }
    });
  }

  function getCategoryPool(art) {
    var sameCat = artworksData.filter(function (item) {
      return item.category === art.category;
    });
    return sameCat.length > 0 ? sameCat : artworksData;
  }

  function renderDossierModal(art) {
    if (!art || !dossierModal) return;
    var titleText = art.title[currentLang] || art.title.fr;
    var descText = art.description[currentLang] || art.description.fr;
    var mediaList = getArtworkMediaList(art);

    var pool = getCategoryPool(art);
    var idxInPool = pool.findIndex(function (item) { return item.id === art.id; });
    if (idxInPool === -1) idxInPool = 0;
    var nextProject = pool[(idxInPool + 1) % pool.length];

    stopAllDossierVideos();

    if (dossierCounter) {
      dossierCounter.textContent = formatTwoDigits(idxInPool + 1) + ' / ' + formatTwoDigits(pool.length);
    }
    if (dossierCat) dossierCat.textContent = getCategoryLabel(art.category);
    if (dossierTitle) dossierTitle.textContent = titleText;
    if (dossierDesc) dossierDesc.textContent = descText;
    if (dossierSpecCat) dossierSpecCat.textContent = getCategoryLabel(art.category);
    if (dossierSpecYear) dossierSpecYear.textContent = art.year;
    if (dossierSpecTools) dossierSpecTools.textContent = art.software;

    if (dossierPlates) {
      dossierPlates.innerHTML = '';

      // 1. Si l'œuvre possède des étapes de processus, afficher la barre interactive en premier
      if (hasProcessStages(art)) {
        var scrubberPlate = createProcessScrubberPlate(art, titleText);
        dossierPlates.appendChild(scrubberPlate);
      }

      // 2. Afficher les planches ou vidéos complémentaires
      mediaList.forEach(function (item, idx) {
        var plate = document.createElement('figure');
        plate.className = 'dossier-plate';
        plate.style.animationDelay = ((idx + 1) * 0.07) + 's';

        var itemAspectClass = getPlateAspectClass(item, art);
        var frame = document.createElement('div');
        frame.className = 'dossier-plate-frame' + itemAspectClass;

        var fallback = document.createElement('div');
        fallback.className = 'dossier-plate-fallback';
        fallback.style.display = 'none';
        fallback.innerHTML =
          '<span aria-hidden="true">✦</span>' +
          '<code>' + item.src + '</code>';

        if (item.type === 'video') {
          var video = document.createElement('video');
          video.controls = true;
          video.loop = true;
          video.playsInline = true;
          video.preload = 'metadata';
          if (item.poster) video.poster = item.poster;
          video.onerror = function () {
            video.style.display = 'none';
            fallback.style.display = 'flex';
          };
          video.src = item.src;
          frame.appendChild(video);
        } else {
          var img = document.createElement('img');
          img.src = item.src;
          img.alt = titleText + ' — ' + (idx + 1);
          img.loading = idx === 0 ? 'eager' : 'lazy';
          img.decoding = 'async';
          img.style.cursor = 'zoom-in';
          img.addEventListener('click', function () {
            openProcessLightbox(item.src, titleText);
          });
          img.onerror = function () {
            img.style.display = 'none';
            fallback.style.display = 'flex';
          };
          frame.appendChild(img);
        }

        frame.appendChild(fallback);
        plate.appendChild(frame);

        var captionText = item.caption ? (item.caption[currentLang] || item.caption.fr || '') : '';
        if (captionText || mediaList.length > 1) {
          var figcaption = document.createElement('figcaption');
          figcaption.className = 'dossier-plate-caption';
          var numStr = mediaList.length > 1
            ? '<span class="dossier-plate-num">' + formatTwoDigits(idx + 1) + ' / ' + formatTwoDigits(mediaList.length) + '</span>'
            : '';
          figcaption.innerHTML = numStr + (captionText ? '<span>' + captionText + '</span>' : '');
          plate.appendChild(figcaption);
        }

        dossierPlates.appendChild(plate);
      });
    }

    if (dossierNextBtn && nextProject) {
      dossierNextBtn.style.display = pool.length > 1 ? 'flex' : 'none';
      var nextName = nextProject.title[currentLang] || nextProject.title.fr;
      dossierNextBtn.setAttribute('title', nextName);
      dossierNextBtn.setAttribute('aria-label', nextName);
    }

    if (dossierStream) {
      dossierStream.scrollTop = 0;
    }
  }

  function openDossierModal(art) {
    if (!dossierModal) return;
    openDossierArtwork = art;
    renderDossierModal(art);
    dossierModal.classList.add('is-open');
    dossierModal.setAttribute('aria-hidden', 'false');
    if (dossierCloseBtn) {
      dossierCloseBtn.focus();
    }
  }

  function closeDossierModal() {
    if (!dossierModal || !dossierModal.classList.contains('is-open')) return;
    stopAllDossierVideos();
    dossierModal.classList.remove('is-open');
    dossierModal.setAttribute('aria-hidden', 'true');
    openDossierArtwork = null;
  }

  if (dossierNextBtn) {
    dossierNextBtn.addEventListener('click', function () {
      if (!openDossierArtwork) return;
      var pool = getCategoryPool(openDossierArtwork);
      var idx = pool.findIndex(function (item) { return item.id === openDossierArtwork.id; });
      var nextArt = pool[(idx + 1) % pool.length];
      if (nextArt) {
        openDossierArtwork = nextArt;
        renderDossierModal(nextArt);
      }
    });
  }

  if (dossierModal) {
    dossierModal.addEventListener('click', function (event) {
      if (event.target.closest('[data-dossier-close]')) {
        closeDossierModal();
      }
    });
  }

  if (galleryFilters) {
    galleryFilters.addEventListener('click', function (event) {
      var btn = event.target.closest('.filter-chip');
      if (!btn) return;
      var selectedCat = btn.getAttribute('data-category');
      if (!selectedCat || selectedCat === activeCategory) return;

      activeCategory = selectedCat;
      galleryFilters.querySelectorAll('.filter-chip').forEach(function (chip) {
        var isSel = chip === btn;
        chip.classList.toggle('is-active', isSel);
        chip.setAttribute('aria-selected', String(isSel));
      });

      stopDragInertia();
      orbitAngle = 0;
      orbitVelocity = 0;
      renderFrostOrbs();
    });
  }

  function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : 'fr';
    var dict = translations[currentLang];

    document.documentElement.lang = currentLang;
    document.title = dict.page_title;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key]) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    if (langToggle) {
      langToggle.setAttribute(
        'aria-label',
        currentLang === 'fr' ? 'Switch language to English' : 'Passer le site en français'
      );
      langToggle.querySelectorAll('[data-lang-label]').forEach(function (pill) {
        var isCurrent = pill.getAttribute('data-lang-label') === currentLang;
        pill.classList.toggle('is-current', isCurrent);
      });
    }

    var cvCardEl = document.getElementById('cv-tilt-card');
    var cvPreviewImg = document.getElementById('cv-preview-img');
    var cvPreviewFallback = document.getElementById('cv-preview-fallback');
    var cvFallbackHint = document.getElementById('cv-fallback-hint');
    var pdfSrc = currentLang === 'en' ? 'media/cv-camille-monier-en.pdf' : 'media/cv-camille-monier.pdf';
    var imgSrc = currentLang === 'en' ? 'media/cv-camille-monier-en.jpg' : 'media/cv-camille-monier.jpg';

    if (cvCardEl) {
      cvCardEl.setAttribute('href', pdfSrc);
    }
    if (cvFallbackHint) {
      cvFallbackHint.textContent = imgSrc;
    }
    if (cvPreviewImg) {
      cvPreviewImg.style.display = 'block';
      if (cvPreviewFallback) cvPreviewFallback.classList.remove('is-visible');
      cvPreviewImg.src = imgSrc;
    }

    renderFrostOrbs();
    if (openDossierArtwork) {
      renderDossierModal(openDossierArtwork);
    }

    try {
      window.localStorage.setItem('cm_portfolio_lang', currentLang);
    } catch (e) {
      // Ignore
    }
  }

  try {
    var savedLang = window.localStorage.getItem('cm_portfolio_lang');
    if (savedLang === 'en' || savedLang === 'fr') {
      currentLang = savedLang;
    }
  } catch (e) {
    // Ignore
  }

  updateCategoryCounts();
  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var nextLang = currentLang === 'fr' ? 'en' : 'fr';
      applyLanguage(nextLang);
    });
  }

  /* ========================================================================
     9. MENU MOBILE & NAVIGATION CLAVIER (ÉCHAP)
     ======================================================================== */
  function toggleMobileMenu(forceClose) {
    if (!menuToggle || !primaryNav) return;
    var isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    var nextState = forceClose === true ? false : !isExpanded;
    var dict = translations[currentLang];

    menuToggle.setAttribute('aria-expanded', String(nextState));
    menuToggle.setAttribute('aria-label', nextState ? dict.aria_menu_close : dict.aria_menu_open);
    primaryNav.classList.toggle('is-open', nextState);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', function () {
      toggleMobileMenu();
    });
  }

  document.addEventListener('keydown', function (event) {
    if (processLightbox && processLightbox.classList.contains('is-open')) {
      if (event.key === 'Escape') {
        closeProcessLightbox();
        return;
      }
    }

    if (dossierModal && dossierModal.classList.contains('is-open')) {
      if (event.key === 'Escape') {
        closeDossierModal();
        return;
      }
    }

    if (event.key === 'Escape' && menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
      toggleMobileMenu(true);
      menuToggle.focus();
    }
  });

  document.addEventListener('click', function (event) {
    if (header && !header.contains(event.target)) {
      toggleMobileMenu(true);
    }
  });

  /* ========================================================================
     10. PILOTAGE EN DIRECT PAR LE SCROLL AVEC INERTIE SOYEUSE
     ======================================================================== */
  var targetProgress = 0;
  var smoothProgress = 0;
  var activeSectionId = 'accueil';

  function getMaxScroll() {
    var docHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );
    return Math.max(1, docHeight - window.innerHeight);
  }

  function updateTargetFromScroll() {
    var scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    targetProgress = Math.min(1, Math.max(0, scrollY / getMaxScroll()));
  }

  function easeInOutSine(t) {
    return -(Math.cos(Math.PI * t) - 1) / 2;
  }

  function setActiveNav(sectionId) {
    if (activeSectionId === sectionId) return;
    activeSectionId = sectionId;

    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute('data-section') === sectionId;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    var isHome = sectionId === 'accueil';
    if (headerBrand) {
      headerBrand.classList.toggle('is-visible', !isHome);
    }
    if (header) {
      header.classList.toggle('is-scrolled', !isHome);
    }
  }

  function renderFlowerWave(localP) {
    if (localP <= 0.001 || localP >= 0.999) {
      for (var i = 0; i < flowerNodes.length; i++) {
        if (flowerNodes[i].el.style.opacity !== '0') {
          flowerNodes[i].el.style.opacity = '0';
        }
      }
      return;
    }

    for (var j = 0; j < flowerNodes.length; j++) {
      var item = flowerNodes[j];
      var cfg = item.cfg;

      if (localP <= cfg.t0 || localP >= cfg.t1) {
        if (item.el.style.opacity !== '0') {
          item.el.style.opacity = '0';
        }
        continue;
      }

      var t = (localP - cfg.t0) / (cfg.t1 - cfg.t0);
      var eased = easeInOutSine(t);

      var travel = 1 - 2 * eased;
      var flutter = Math.sin(t * Math.PI * 2 + item.phase) * cfg.sway * Math.sin(t * Math.PI);

      var curX = cfg.midX + travel * DIAG_SHIFT_X + flutter;
      var curY = cfg.midY - travel * DIAG_SHIFT_Y + flutter * 0.65;
      var curRot = cfg.rot - travel * item.spin;

      var centerBell = Math.sin(t * Math.PI);
      var curScale = 0.80 + centerBell * 0.30;

      var alpha = 1;
      if (t < 0.14) {
        alpha = t / 0.14;
      } else if (t > 0.86) {
        alpha = (1 - t) / 0.14;
      }

      item.el.style.opacity = alpha.toFixed(3);
      item.el.style.transform =
        'translate3d(' + curX.toFixed(2) + 'vw, ' + curY.toFixed(2) + 'vh, 0) ' +
        'translate(-50%, -50%) ' +
        'rotate(' + curRot.toFixed(1) + 'deg) ' +
        'scale(' + curScale.toFixed(3) + ')';
    }
  }

  function renderScene(p) {
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var currentSecIdx = 0;
    var waveProgress = 0;
    var galleryToContactT = 0;

    if (p < 0.25) {
      currentSecIdx = 0;
      waveProgress = p / 0.50;
    } else if (p < 0.50) {
      currentSecIdx = 1;
      waveProgress = p / 0.50;
    } else {
      // Défilement vertical fluide piloté par le scroll entre Galerie (p = 0.50) et Contact (p = 1.00)
      galleryToContactT = Math.min(1, Math.max(0, (p - 0.50) / 0.50));
      currentSecIdx = galleryToContactT < 0.5 ? 1 : 2;
      waveProgress = 0;
    }

    var coverIntensity = Math.sin(waveProgress * Math.PI);
    var sectionScale = prefersReduced ? 1 : 1 - coverIntensity * 0.035;

    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s];

      if (p < 0.50) {
        var isVis = s === currentSecIdx;
        sec.classList.toggle('is-visible', isVis);
        sec.setAttribute('aria-hidden', String(!isVis));
        sec.style.opacity = isVis ? '1' : '0';
        sec.style.pointerEvents = isVis ? 'auto' : 'none';
        sec.style.transform = isVis
          ? 'translate3d(0, 0, 0) scale(' + sectionScale.toFixed(4) + ')'
          : 'translate3d(0, 0, 0) scale(1)';
      } else {
        // Transition par défilement vertical continu entre Galerie (s === 1) et Contact (s === 2)
        if (s === 0) {
          sec.classList.remove('is-visible');
          sec.setAttribute('aria-hidden', 'true');
          sec.style.opacity = '0';
          sec.style.pointerEvents = 'none';
          sec.style.transform = 'translate3d(0, -100vh, 0) scale(1)';
        } else if (s === 1) {
          var galVisible = galleryToContactT < 0.999;
          var galOffsetY = prefersReduced ? 0 : -galleryToContactT * 100;
          var galOpacity = prefersReduced ? (galleryToContactT < 0.5 ? 1 : 0) : Math.max(0, 1 - galleryToContactT * 1.15);
          sec.classList.toggle('is-visible', galVisible);
          sec.setAttribute('aria-hidden', String(galleryToContactT >= 0.5));
          sec.style.opacity = galOpacity.toFixed(3);
          sec.style.pointerEvents = galleryToContactT < 0.5 ? 'auto' : 'none';
          sec.style.transform = 'translate3d(0, ' + galOffsetY.toFixed(2) + 'vh, 0) scale(1)';
        } else if (s === 2) {
          var conVisible = galleryToContactT > 0.001;
          var conOffsetY = prefersReduced ? 0 : (1 - galleryToContactT) * 100;
          var conOpacity = prefersReduced ? (galleryToContactT >= 0.5 ? 1 : 0) : Math.min(1, galleryToContactT * 1.15);
          sec.classList.toggle('is-visible', conVisible);
          sec.setAttribute('aria-hidden', String(galleryToContactT < 0.5));
          sec.style.opacity = conOpacity.toFixed(3);
          sec.style.pointerEvents = galleryToContactT >= 0.5 ? 'auto' : 'none';
          sec.style.transform = 'translate3d(0, ' + conOffsetY.toFixed(2) + 'vh, 0) scale(1)';
        }
      }
    }

    if (sections[currentSecIdx]) {
      setActiveNav(sections[currentSecIdx].getAttribute('data-section-id'));
    }

    if (!prefersReduced) {
      renderFlowerWave(waveProgress);
    }
  }

  function animationLoop() {
    updateTargetFromScroll();

    var diff = targetProgress - smoothProgress;
    if (Math.abs(diff) > 0.00015) {
      smoothProgress += diff * 0.11;
    } else {
      smoothProgress = targetProgress;
    }

    renderScene(smoothProgress);
    window.requestAnimationFrame(animationLoop);
  }

  /* ========================================================================
     11. DÉFILEMENT FLUIDE AU CLIC SUR LE MENU
     ======================================================================== */
  var clickAnimId = null;

  function smoothScrollToY(targetY) {
    if (clickAnimId !== null) {
      window.cancelAnimationFrame(clickAnimId);
      clickAnimId = null;
    }

    var startY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    var distance = targetY - startY;
    if (Math.abs(distance) < 2) return;

    var duration = Math.min(1500, Math.max(950, Math.abs(distance) * 0.45));
    var startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(now) {
      if (startTime === null) startTime = now;
      var elapsed = now - startTime;
      var progress = Math.min(1, elapsed / duration);
      var nextY = startY + distance * easeInOutCubic(progress);

      window.scrollTo(0, nextY);

      if (progress < 1) {
        clickAnimId = window.requestAnimationFrame(step);
      } else {
        window.scrollTo(0, targetY);
        clickAnimId = null;
      }
    }

    clickAnimId = window.requestAnimationFrame(step);
  }

  ['wheel', 'touchstart'].forEach(function (evt) {
    window.addEventListener(evt, function () {
      if (clickAnimId !== null) {
        window.cancelAnimationFrame(clickAnimId);
        clickAnimId = null;
      }
    }, { passive: true });
  });

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;

    var hash = link.getAttribute('href');
    var targetId = hash ? hash.slice(1) : '';
    var targetIndex = sections.findIndex(function (sec) {
      return sec.getAttribute('data-section-id') === targetId;
    });

    if (targetIndex === -1) return;

    event.preventDefault();
    event.stopPropagation();
    toggleMobileMenu(true);

    var targetRatio = targetIndex / (sections.length - 1);
    var targetY = Math.round(targetRatio * getMaxScroll());
    smoothScrollToY(targetY);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      toggleMobileMenu(true);
    }
    updateCenteredCounter();
  });

  // Protection anti-bots silencieuse (adresse assemblée uniquement lors du clic)
  function getDecodedContactAddress() {
    var u = [99, 97, 109, 105, 108, 108, 101, 46, 109, 111, 110, 105, 101, 114];
    var d = [111, 117, 116, 108, 111, 111, 107, 46, 102, 114];
    return String.fromCharCode.apply(null, u) + String.fromCharCode(64) + String.fromCharCode.apply(null, d);
  }

  var protectedMailDisplay = document.getElementById('protected-mail-display');
  var revealEmailBtn = document.getElementById('reveal-email-btn');
  var composeEmailBtn = document.getElementById('compose-email-btn');
  var copyEmailBtn = document.getElementById('copy-email-btn');
  var copyEmailLabel = document.getElementById('copy-email-label');
  var copyResetTimer = null;

  function revealEmailInDom() {
    if (!protectedMailDisplay) return;
    var span = document.createElement('span');
    span.className = 'contact-revealed-text';
    span.textContent = getDecodedContactAddress();
    protectedMailDisplay.innerHTML = '';
    protectedMailDisplay.appendChild(span);
  }

  if (revealEmailBtn) {
    revealEmailBtn.addEventListener('click', revealEmailInDom);
  }

  if (composeEmailBtn) {
    composeEmailBtn.addEventListener('click', function () {
      revealEmailInDom();
      window.location.href = 'mai' + 'lto:' + getDecodedContactAddress();
    });
  }

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener('click', function () {
      var emailStr = getDecodedContactAddress();
      var dict = translations[currentLang];
      revealEmailInDom();

      function showCopiedFeedback() {
        copyEmailBtn.classList.add('is-copied');
        copyEmailLabel.textContent = dict.contact_copied;
        if (copyResetTimer) window.clearTimeout(copyResetTimer);
        copyResetTimer = window.setTimeout(function () {
          copyEmailBtn.classList.remove('is-copied');
          copyEmailLabel.textContent = translations[currentLang].contact_copy;
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailStr).then(showCopiedFeedback).catch(showCopiedFeedback);
      } else {
        showCopiedFeedback();
      }
    });
  }

  // Effet 3D au survol sur la carte du CV
  var cvTiltCard = document.getElementById('cv-tilt-card');

  if (cvTiltCard) {
    cvTiltCard.addEventListener('pointerenter', function () {
      cvTiltCard.classList.add('is-tilting');
    });

    cvTiltCard.addEventListener('pointermove', function (event) {
      var rect = cvTiltCard.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      var normX = (event.clientX - rect.left) / rect.width;
      var normY = (event.clientY - rect.top) / rect.height;

      var rotateY = (normX - 0.5) * 16;
      var rotateX = (0.5 - normY) * 16;
      var moveX = (normX - 0.5) * 10;
      var moveY = (normY - 0.5) * 10;

      cvTiltCard.style.setProperty('--glare-x', (normX * 100).toFixed(1) + '%');
      cvTiltCard.style.setProperty('--glare-y', (normY * 100).toFixed(1) + '%');
      cvTiltCard.style.transform =
        'translate3d(' + moveX.toFixed(1) + 'px, ' + moveY.toFixed(1) + 'px, 0) ' +
        'rotateX(' + rotateX.toFixed(2) + 'deg) ' +
        'rotateY(' + rotateY.toFixed(2) + 'deg) ' +
        'scale(1.02)';
    });

    cvTiltCard.addEventListener('pointerleave', function () {
      cvTiltCard.classList.remove('is-tilting');
      cvTiltCard.style.transform = 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }

  updateTargetFromScroll();
  smoothProgress = targetProgress;
  renderScene(smoothProgress);
  window.requestAnimationFrame(animationLoop);
});
