(() => {
  const base = new URL('../../assets/poses/', document.currentScript.src);
  const pose = name => new URL(name + '.png', base).href;
  ['wave', 'laptop', 'point'].forEach(name => new Image().src = pose(name));

  const sections = {
    home: ['wave', 'Hi there!'],
    about: ['wave', 'A bit about me'],
    projects: ['laptop', 'Things I have built'],
    experience: ['point', 'Check the full timeline!'],
    resume: ['wave', 'Grab my resume here'],
    contact: ['wave', "Let's talk!"],
    timeline: ['wave', 'My journey so far']
  };

  const buddy = document.createElement('div');
  buddy.className = 'buddy';
  buddy.innerHTML = `<span class="buddy-bubble">Hi there!</span><img src="${pose('wave')}" alt="">`;

  const toggle = document.createElement('button');
  toggle.className = 'buddy-toggle';
  toggle.textContent = 'Hide avatar';
  toggle.onclick = () => {
    buddy.hidden = !buddy.hidden;
    toggle.textContent = buddy.hidden ? 'Show avatar' : 'Hide avatar';
  };
  document.body.append(buddy, toggle);

  let current = 'home';
  let x = innerWidth, y = 100;

  (function move() {
    const section = document.getElementById(current) || document.querySelector('section');
    const heading = section.querySelector('.heading, h1');

    // Measure the heading's text, not its full-width box
    const text = document.createRange();
    text.selectNodeContents(heading);
    const r = text.getBoundingClientRect();

    let tx = r.right + 15;
    let ty = r.top + r.height / 2 - buddy.offsetHeight / 2;

    // No room on the right (phones): stand above the heading
    if (tx + buddy.offsetWidth > innerWidth - 10) {
      tx = innerWidth - buddy.offsetWidth - 10;
      ty = r.top - buddy.offsetHeight;
    }
    ty = Math.max(80, Math.min(ty, innerHeight - buddy.offsetHeight - 10));

    x += (tx - x) * 0.12;
    y += (ty - y) * 0.12;
    buddy.style.transform = `translate(${x}px, ${y}px)`;
    buddy.classList.toggle('flip', x + 220 < innerWidth);
    requestAnimationFrame(move);
  })();

  const watcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      current = entry.target.id || 'timeline';
      const [name, line] = sections[current];
      buddy.querySelector('img').src = pose(name);
      buddy.querySelector('.buddy-bubble').textContent = line;
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  document.querySelectorAll('section').forEach(s => watcher.observe(s));
})();