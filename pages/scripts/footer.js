(() => {
  const root = new URL('../../', document.currentScript.src);
  const to = path => new URL(path, root).href;

  // Put your real profile links here
  const linkedin = 'https://www.linkedin.com/in/YOUR_ID';
  const github = 'https://github.com/YOUR_USERNAME';

  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <nav>
      <a href="${to('index.html')}">Home</a>
      <a href="${to('pages/project.html')}">Projects</a>
      <a href="${to('pages/experience.html')}">Experience</a>
      <a href="${to('pages/resume.html')}">Resume</a>
    </nav>
    <div class="footer-social">
      <a href="${linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class='bx bxl-linkedin'></i></a>
      <a href="${github}" target="_blank" rel="noopener" aria-label="GitHub"><i class='bx bxl-github'></i></a>
    </div>
    <p>© ${new Date().getFullYear()} B Chandan Reddy</p>`;
  document.body.append(footer);
})();