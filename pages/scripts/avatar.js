(() => {
  const src = new URL('../../assets/avatar.png', document.currentScript.src);
  const buddy = document.createElement('div');
  buddy.className = 'buddy';
  buddy.innerHTML = `<span class="buddy-bubble">Hi there!</span><img src="${src}" alt="">`;

  const toggle = document.createElement('button');
  toggle.className = 'buddy-toggle';
  toggle.textContent = 'Hide avatar';
  toggle.onclick = () => {
    buddy.hidden = !buddy.hidden;
    toggle.textContent = buddy.hidden ? 'Show avatar' : 'Hide avatar';
  };
  document.body.append(buddy, toggle);

  // Follow the mouse; on phones, stay in the corner
  const corner = () => ({ x: innerWidth - 100, y: innerHeight - 150 });
  let target = corner();
  let { x, y } = target;

  if (matchMedia('(pointer: fine)').matches) {
    addEventListener('mousemove', e => {
      target = {
        x: Math.min(e.clientX + 20, innerWidth - 100),
        y: Math.min(e.clientY + 20, innerHeight - 100)
      };
    });
  }
  addEventListener('resize', () => target = corner());

  (function move() {
    x += (target.x - x) * 0.08;
    y += (target.y - y) * 0.08;
    buddy.style.transform = `translate(${x}px, ${y}px)`;
    buddy.classList.toggle('flip', x < 180);
    requestAnimationFrame(move);
  })();

  // Say something different in each section
  const lines = {
    home: 'Hi there!',
    about: 'A bit about me',
    projects: 'Things I have built',
    experience: 'Check the full timeline!',
    resume: 'Grab my resume here',
    contact: "Let's talk!",
    timeline: 'My journey so far'
  };
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        buddy.querySelector('.buddy-bubble').textContent = lines[entry.target.id || 'timeline'];
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  document.querySelectorAll('section').forEach(s => watcher.observe(s));
})();