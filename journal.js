document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('main');
  if (!main) return;

  const progress = document.createElement('div');
  progress.className = 'journal-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);

  function updateProgress() {
    const total = document.documentElement.scrollHeight
      - window.innerHeight;

    progress.style.width = total > 0
      ? `${window.scrollY / total * 100}%`
      : '0%';
  }

  window.addEventListener('scroll', updateProgress, {
    passive: true
  });

  updateProgress();

  const hero = document.querySelector('.personal-hero')
    || main.firstElementChild;

  if (hero) {
    hero.style.position = 'relative';

    const orbit = document.createElement('button');
    orbit.className = 'journal-orbit';
    orbit.setAttribute('aria-label', 'Change graphic colors');

    orbit.innerHTML = `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="orbit-text"
            d="M50,50 m-36,0 a36,36 0 1,1 72,0
            a36,36 0 1,1 -72,0"/>
        </defs>
        <text fill="currentColor" font-size="9"
          font-weight="bold" letter-spacing="1.5">
          <textPath href="#orbit-text">
            STAY CURIOUS / STAY CURIOUS /
          </textPath>
        </text>
        <path d="M50 25V75 M25 50H75
          M32 32L68 68 M68 32L32 68"
          stroke="currentColor" stroke-width="7"/>
      </svg>`;

    hero.append(orbit);

    const palettes = [
      ['#f5dc52', '#253bc5'],
      ['#f4b8ce', '#c51d36'],
      ['#253bc5', '#f5dc52'],
      ['#c51d36', '#fff8e9']
    ];

    let color = 0;

    orbit.addEventListener('click', () => {
      color = (color + 1) % palettes.length;
      orbit.style.background = palettes[color][0];
      orbit.style.color = palettes[color][1];
    });

    const marquee = document.createElement('div');
    marquee.className = 'journal-marquee';

    const words = 'DESIGN FOR PEOPLE / QUESTION EVERYTHING / MAKE IT HUMAN / ';

    marquee.innerHTML = `
      <div class="journal-marquee-track" aria-hidden="true">
        <span>${words}</span>
        <span>${words}</span>
      </div>`;

    hero.after(marquee);
  }

  const motion = document.createElement('button');
  motion.className = 'journal-motion';
  motion.textContent = 'Pause motion';
  motion.setAttribute('aria-pressed', 'false');
  document.body.append(motion);

  motion.addEventListener('click', () => {
    const paused = document.body.classList.toggle('journal-paused');

    motion.textContent = paused
      ? 'Resume motion'
      : 'Pause motion';

    motion.setAttribute('aria-pressed', String(paused));
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('journal-reveal');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll(
      'main h2, main article, .process-grid'
    ).forEach(element => observer.observe(element));
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('main');
  if (!main) return;

  const home = Boolean(document.querySelector('#work'));
  const reduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  const motionAllowed = () =>
    !reduced.matches &&
    !document.body.classList.contains('journal-paused');

  // Cursor-reactive indicator
  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.createElement('div');
    cursor.className = 'journal-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.style.visibility = 'hidden';
    document.body.append(cursor);

    document.addEventListener('pointermove', e => {
      cursor.style.visibility = motionAllowed()
        ? 'visible' : 'hidden';

      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';

      cursor.classList.toggle(
        'active',
        Boolean(e.target.closest('a, button, summary'))
      );
    });

    document.addEventListener('pointerleave', () => {
      cursor.style.visibility = 'hidden';
    });
  }

  // Floating original geometric graphics
  const hero = document.querySelector('.personal-hero')
    || main.firstElementChild;

  if (hero) {
    hero.style.position = 'relative';

    ['one', 'two', 'three'].forEach(name => {
      const shape = document.createElement('div');
      shape.className = 'journal-floating ' + name;
      shape.setAttribute('aria-hidden', 'true');
      hero.append(shape);
    });
  }

  // Magnetic buttons
  document.querySelectorAll('.personal-button')
    .forEach(button => {
      button.addEventListener('pointermove', e => {
        if (!motionAllowed() || e.pointerType !== 'mouse') return;

        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        button.style.transform =
          `translate(${x * .12}px, ${y * .18}px)`;
      });

      button.addEventListener('pointerleave', () => {
        button.style.transform = '';
      });

      button.addEventListener('blur', () => {
        button.style.transform = '';
      });
    });

  // Color surprise on every portfolio page
  const surprise = document.createElement('section');
  surprise.className = 'journal-surprise';

  surprise.innerHTML = `
    <p class="eyebrow">A LITTLE EXPERIMENT</p>
    <button type="button" aria-pressed="false">
      What happens if you click this?
    </button>
    <p aria-live="polite">Go on. Be curious.</p>
  `;

  const surpriseButton = surprise.querySelector('button');

  surpriseButton.addEventListener('click', () => {
    const active = document.body.classList.toggle(
      'journal-remix'
    );

    surpriseButton.setAttribute(
      'aria-pressed', String(active)
    );

    surpriseButton.textContent = active
      ? 'Everything looks different.'
      : 'What happens if you click this?';

    surprise.querySelector('p:last-child').textContent =
      active
        ? 'Same content. Different visual experience. Click again to restore.'
        : 'Go on. Be curious.';
  });

  main.append(surprise);

  if (!home) return;

  // Interactive BeatCheck preview
  const beat = document.createElement('div');
  beat.className = 'journal-preview';
  beat.style.background = '#19261e';
  beat.style.color = '#baf38d';

  beat.innerHTML = `
    <strong>BEATCHECK / INTERACTIVE PREVIEW</strong>
    <div class="journal-wave" aria-hidden="true">
      ${Array.from({length: 20}, (_, i) =>
        `<span style="animation-delay:-${i * .13}s"></span>`
      ).join('')}
    </div>
    <button type="button">Switch to Arcade</button>
    <p aria-live="polite">Classic experience</p>
  `;

  let arcade = false;

  beat.querySelector('button').onclick = () => {
    arcade = !arcade;
    beat.style.background = arcade ? '#30144b' : '#19261e';
    beat.style.color = arcade ? '#e2b9ff' : '#baf38d';

    beat.querySelector('button').textContent =
      arcade ? 'Switch to Classic' : 'Switch to Arcade';

    beat.querySelector('p').textContent =
      arcade
        ? 'Arcade experience / Timer and lives'
        : 'Classic experience';
  };

  // Interactive repair workflow preview
  const repair = document.createElement('div');
  repair.className = 'journal-preview';
  repair.style.background = '#f5dc52';
  repair.style.color = '#24211f';

  repair.innerHTML = `
    <strong>BENCH & BOLT / INTERACTIVE PREVIEW</strong>
    <p>BB-001 / City bike / Brake adjustment</p>
    <div class="journal-status" aria-live="polite">
      Pending review
    </div>
    <button type="button">Accept request</button>
  `;

  let status = 0;

  repair.querySelector('button').onclick = () => {
    status = (status + 1) % 3;

    repair.querySelector('.journal-status').textContent =
      ['Pending review', 'Accepted', 'Completed'][status];

    repair.querySelector('button').textContent =
      ['Accept request', 'Complete request', 'Reset demo'][status];
  };

  const work = document.querySelector('#work');
  work.append(beat, repair);

  // Draggable creative playground
  const lab = document.createElement('section');
  lab.className = 'journal-lab';
  lab.id = 'playground';

  lab.innerHTML = `
    <p class="eyebrow">THE INTERACTION LAB</p>
    <h2>Go ahead.<br>Touch things.</h2>
    <p>Design is not just something you look at.
       It is something you experience.</p>
    <p>Drag the shapes to create your own composition.
       You can also focus them and use the arrow keys.</p>

    <div class="journal-playfield">
      <button class="journal-piece"
        style="left:8%;top:12%;background:#c51d36;
        color:white;border-radius:50%">HUMAN</button>

      <button class="journal-piece"
        style="left:40%;top:45%;background:#f5dc52;
        color:#24211f;transform:rotate(-12deg)">DESIGN</button>

      <button class="journal-piece"
        style="left:68%;top:12%;background:#253bc5;
        color:white;transform:rotate(12deg)">TECH</button>
    </div>

    <div class="journal-lab-controls">
      <button class="journal-action" id="reset-composition">
        Reset composition
      </button>

      <button class="journal-action" id="random-composition">
        Surprise me
      </button>
    </div>
  `;

  work.after(lab);

  const field = lab.querySelector('.journal-playfield');
  const pieces = [...lab.querySelectorAll('.journal-piece')];

  const initial = pieces.map(piece => [
    piece.style.left, piece.style.top
  ]);

  function move(piece, x, y) {
    piece.style.left = Math.max(
      0, Math.min(field.clientWidth - piece.offsetWidth, x)
    ) + 'px';

    piece.style.top = Math.max(
      0, Math.min(field.clientHeight - piece.offsetHeight, y)
    ) + 'px';
  }

  pieces.forEach(piece => {
    let drag = null;

    piece.addEventListener('pointerdown', e => {
      drag = [
        e.clientX - piece.offsetLeft,
        e.clientY - piece.offsetTop
      ];

      piece.setPointerCapture(e.pointerId);
    });

    piece.addEventListener('pointermove', e => {
      if (drag) {
        move(
          piece,
          e.clientX - drag[0],
          e.clientY - drag[1]
        );
      }
    });

    ['pointerup', 'pointercancel', 'lostpointercapture']
      .forEach(event => {
        piece.addEventListener(event, () => drag = null);
      });

    piece.addEventListener('keydown', e => {
      const directions = {
        ArrowLeft: [-10, 0],
        ArrowRight: [10, 0],
        ArrowUp: [0, -10],
        ArrowDown: [0, 10]
      };

      const d = directions[e.key];

      if (d) {
        e.preventDefault();

        move(
          piece,
          piece.offsetLeft + d[0],
          piece.offsetTop + d[1]
        );
      }
    });
  });

  lab.querySelector('#reset-composition').onclick = () => {
    pieces.forEach((piece, i) => {
      piece.style.left = initial[i][0];
      piece.style.top = initial[i][1];
    });
  };

  lab.querySelector('#random-composition').onclick = () => {
    pieces.forEach(piece => {
      move(
        piece,
        Math.random() * (field.clientWidth - piece.offsetWidth),
        Math.random() * (field.clientHeight - piece.offsetHeight)
      );
    });
  };

  // Expandable design journal
  const notebook = document.createElement('section');
  notebook.className = 'journal-notebook';

  notebook.innerHTML = `
    <p class="eyebrow">THE DESIGN NOTEBOOK</p>
    <h2>Inside my head.</h2>

    <details>
      <summary>01 / Designing for people</summary>
      <p>Human-computer interaction explores how people
      understand and interact with technology. I am interested
      in making those experiences clearer and more intuitive.</p>
    </details>

    <details>
      <summary>02 / Making interaction meaningful</summary>
      <p>BeatCheck explores how feedback, game mechanics
      and different visual experiences can shape interaction.</p>
      <a href="projects/beatcheck.html">Explore BeatCheck</a>
    </details>

    <details>
      <summary>03 / Designing for fewer mistakes</summary>
      <p>Bench & Bolt explores clear workflows, input
      validation and meaningful status feedback.</p>
      <a href="projects/group.html">Explore Bench & Bolt</a>
    </details>

    <details>
      <summary>04 / Learning through iteration</summary>
      <p>This portfolio brings together design alternatives,
      implementation, testing and reflection.</p>
      <a href="alternatives/concept-b.html">
        Explore the alternative design
      </a>
    </details>
  `;

  lab.after(notebook);
});

document.addEventListener('DOMContentLoaded', () => {

  // Remove interactions that feel too game-like.
  document.querySelectorAll(
    '.journal-surprise, .journal-lab'
  ).forEach(element => element.remove());

  const work = document.querySelector('#work');

  if (!work) return;

  // Replace the playground with an interactive skills section.
  const expertise = document.createElement('section');
  expertise.className = 'journal-expertise';
  expertise.id = 'expertise';

  expertise.innerHTML = `
    <p class="eyebrow">MY DISCIPLINES</p>
    <h2>Where design<br>meets technology.</h2>

    <p>My interests sit at the intersection of human behavior,
    creative problem-solving and software development.</p>

    <div class="expertise-layout">
      <div class="expertise-menu">
        <button aria-pressed="true">01 / Human-Computer Interaction</button>
        <button aria-pressed="false">02 / Interaction Design</button>
        <button aria-pressed="false">03 / Creative Technology</button>
        <button aria-pressed="false">04 / Software Development</button>
        <button aria-pressed="false">05 / Testing & Usability</button>
      </div>

      <div class="expertise-content" aria-live="polite">
        <p class="eyebrow">01 / UNDERSTANDING PEOPLE</p>
        <h3>Human-Computer Interaction</h3>
        <p>Exploring how people interact with technology
        and how thoughtful design can improve their experience.</p>
        <a href="projects/group.html">Explore project evidence</a>
      </div>
    </div>
  `;

  work.after(expertise);

  const disciplines = [
    {
      label: '01 / UNDERSTANDING PEOPLE',
      title: 'Human-Computer Interaction',
      description: 'Exploring how people interact with technology and how thoughtful design can improve their experience.',
      link: 'projects/group.html'
    },
    {
      label: '02 / DESIGNING EXPERIENCES',
      title: 'Interaction Design',
      description: 'Exploring visual feedback, navigation, game mechanics and interface behavior through BeatCheck.',
      link: 'projects/beatcheck.html'
    },
    {
      label: '03 / CONNECTING IDEAS',
      title: 'Creative Technology',
      description: 'Combining visual design, programming and interactive elements to create engaging digital experiences.',
      link: 'projects/beatcheck.html'
    },
    {
      label: '04 / BUILDING SOLUTIONS',
      title: 'Software Development',
      description: 'Working with Python, JavaScript, HTML, CSS, Flask, SQLite and GitHub to turn ideas into functional applications.',
      link: 'projects/beatcheck.html'
    },
    {
      label: '05 / EVALUATING EXPERIENCES',
      title: 'Testing & Usability',
      description: 'Using automated checks, interface testing and design iteration to evaluate functionality and improve the experience.',
      link: 'projects/group.html'
    }
  ];

  const menu = [...expertise.querySelectorAll('button')];
  const content = expertise.querySelector('.expertise-content');

  menu.forEach((button, i) => {
    button.addEventListener('click', () => {
      menu.forEach(b =>
        b.setAttribute('aria-pressed', String(b === button))
      );

      const item = disciplines[i];

      content.innerHTML = `
        <p class="eyebrow">${item.label}</p>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <a href="${item.link}">Explore project evidence</a>
      `;

      content.classList.remove('expertise-enter');
      void content.offsetWidth;
      content.classList.add('expertise-enter');
    });
  });

  // Add a meaningful interactive design process.
  const methodology = document.createElement('section');
  methodology.className = 'journal-methodology';

  methodology.innerHTML = `
    <p class="eyebrow">MY METHODOLOGY</p>
    <h2>From curiosity<br>to creation.</h2>

    <div class="methodology-steps">
      <button aria-pressed="true"><span>01</span>Discover</button>
      <button aria-pressed="false"><span>02</span>Define</button>
      <button aria-pressed="false"><span>03</span>Design</button>
      <button aria-pressed="false"><span>04</span>Develop</button>
      <button aria-pressed="false"><span>05</span>Evaluate</button>
    </div>

    <div class="methodology-detail" aria-live="polite">
      <h3>Start with understanding.</h3>
      <p>Explore the problem, the context and the needs of the people using the experience.</p>
    </div>
  `;

  expertise.after(methodology);

  const stages = [
    ['Start with understanding.',
     'Explore the problem, the context and the needs of the people using the experience.'],
    ['Identify what matters.',
     'Translate user needs into requirements, user stories and clear project goals.'],
    ['Explore different possibilities.',
     'Compare visual directions, interface layouts and interaction patterns before choosing an approach.'],
    ['Make the idea tangible.',
     'Develop functional interfaces using programming, databases and interactive browser components.'],
    ['Learn through iteration.',
     'Test functionality, examine design decisions and identify opportunities for improvement.']
  ];

  const steps = [...methodology.querySelectorAll('button')];

  steps.forEach((button, i) => {
    button.onclick = () => {
      steps.forEach(b =>
        b.setAttribute('aria-pressed', String(b === button))
      );

      methodology.querySelector('.methodology-detail').innerHTML = `
        <h3>${stages[i][0]}</h3>
        <p>${stages[i][1]}</p>
      `;
    };
  });

  // Reframe the project previews as design evidence.
  const previews = document.querySelectorAll('.journal-preview');

  if (previews[0]) {
    const preview = previews[0];

    preview.querySelector('strong').textContent =
      'BEATCHECK / DESIGN COMPARISON';

    const explanation = document.createElement('p');

    explanation.textContent =
      'Compare two approaches to music trivia: a straightforward classic interface and a time-based arcade experience.';

    preview.append(explanation);
  }

  if (previews[1]) {
    const preview = previews[1];

    preview.querySelector('strong').textContent =
      'BENCH & BOLT / CUSTOMER JOURNEY';

    const explanation = document.createElement('p');

    explanation.textContent =
      'Explore how clear status feedback communicates progress throughout a repair request.';

    preview.append(explanation);
  }

  // Refine the design journal heading.
  const notebook = document.querySelector('.journal-notebook');

  if (notebook) {
    notebook.querySelector('h2').textContent =
      'Design decisions & reflections.';
  }

});

document.addEventListener('DOMContentLoaded', () => {

  // Remove repetitive homepage sections.
  document.querySelectorAll(
    '.journal-methodology, .journal-notebook'
  ).forEach(section => section.remove());

  const work = document.querySelector('#work');

  if (!work) return;

  // Remove the original interests section only when
  // the new interactive disciplines section exists.
  if (document.querySelector('.journal-expertise')) {
    document.querySelectorAll('main > section')
      .forEach(section => {
        const headings = [...section.querySelectorAll('h3')]
          .map(h => h.textContent.trim().toLowerCase());

        if (
          headings.includes('interaction design') &&
          headings.includes('creative technology') &&
          !section.classList.contains('journal-expertise') &&
          section.id !== 'work' &&
          section.id !== 'process'
        ) {
          // Preserve any existing navigation anchor.
          if (section.id) {
            const anchor = document.createElement('div');
            anchor.id = section.id;
            section.replaceWith(anchor);

            const expertise = document.querySelector(
              '.journal-expertise'
            );

            expertise.before(anchor);
          } else {
            section.remove();
          }
        }
      });
  }

  // Make the process section more concise.
  const process = document.querySelector('#process');

  if (process) {
    const heading = process.querySelector('h2');

    if (heading) {
      heading.textContent = 'Behind the work.';
    }

    const intro = process.querySelector(':scope > p:not(.eyebrow)');

    if (intro) {
      intro.textContent =
        'Explore my design iterations, decisions and testing evidence.';
    }
  }

});

// Replace the outdated BeatCheck comparison preview.
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".journal-preview").forEach(el => {
        const heading = el.querySelector("strong");
        if (heading && heading.textContent.includes("BEATCHECK")) {
            el.remove();
        }
    });
});
