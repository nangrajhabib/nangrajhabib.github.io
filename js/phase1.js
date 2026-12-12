const required = selector => {
  const element = document.querySelector(selector);
  if (!element) throw new Error(`Missing Phase 1 element: ${selector}`);
  return element;
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const terminalForm = required('#terminal-form');
const terminalInput = required('#terminal-input');
const terminalOutput = required('#terminal-output');
const terminalAnnouncer = required('#terminal-announcer');
const terminalHistory = [];
let historyIndex = 0;
let terminalBusy = false;

const sectionAliases = {
  about: 'about',
  career: 'experience',
  careers: 'experience',
  experience: 'experience',
  research: 'research-interests',
  'research interests': 'research-interests',
  project: 'projects',
  projects: 'projects',
  skills: 'skills',
  certs: 'certifications',
  certifications: 'certifications',
  credentials: 'certifications',
  education: 'education',
  publication: 'publications',
  publications: 'publications',
  languages: 'languages',
  datasets: 'datasets',
  teaching: 'teaching',
  opportunities: 'opportunities',
  contact: 'contact'
};

const commandOutput = rawCommand => {
  const [command, ...args] = rawCommand.trim().toLowerCase().split(/\s+/);
  if (command === 'help') {
    return {
      lines: [
        'help       show this command list',
        'whoami     view profile summary',
        'skills     view areas of expertise',
        'projects   view selected work',
        'certs      view credentials',
        'contact    show email address',
        'goto <section>   jump to a section',
        'clear      clear terminal output'
      ]
    };
  }
  if (command === 'whoami') {
    return {lines: ['Habibullah Nangraj — Lecturer in Computer Science at the University of Sindh.']};
  }
  if (command === 'skills') {
    return {lines: ['Cybersecurity · Detection engineering · Machine learning · CS education']};
  }
  if (command === 'projects') {
    return {lines: ['Featured: purple-team SOC lab. Research: efficient mutation testing.']};
  }
  if (command === 'certs') {
    return {lines: ['IBM Cybersecurity · EC-Council · ISC2 · Packt · CCEP']};
  }
  if (command === 'contact') {
    return {lines: ['Habibullah.nangraj@usindh.edu.pk']};
  }
  if (command === 'goto') {
    const section = args.join(' ');
    const sectionId = sectionAliases[section] || section.replace(/\s+/g, '-');
    const target = document.getElementById(sectionId);
    return target
      ? {lines: [`Navigating to ${sectionId}.`], target}
      : {lines: [`Section not found: ${section || '(missing)'}. Try: about, experience, projects, skills, credentials, education, publications, datasets, teaching, opportunities, contact.`]};
  }
  return {lines: [`Command not found: ${rawCommand}. Type help to see available commands.`]};
};

const addTerminalLine = (text, className) => {
  const line = document.createElement('div');
  line.className = className;
  line.textContent = text;
  terminalOutput.append(line);
  while (terminalOutput.children.length > 40) terminalOutput.firstElementChild.remove();
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
  return line;
};

terminalForm.addEventListener('submit', async event => {
  event.preventDefault();
  const rawCommand = terminalInput.value.trim();
  if (!rawCommand || terminalBusy) return;

  terminalInput.value = '';
  terminalHistory.push(rawCommand);
  historyIndex = terminalHistory.length;

  if (rawCommand.toLowerCase() === 'clear') {
    const hint = document.createElement('div');
    hint.className = 'terminal-hint';
    hint.append('Enter a command — try ');
    const code = document.createElement('code');
    code.textContent = 'help';
    hint.append(code, '.');
    terminalOutput.replaceChildren(hint);
    terminalOutput.scrollTop = 0;
    terminalAnnouncer.textContent = 'Terminal cleared.';
    return;
  }

  terminalOutput.querySelector('.terminal-hint')?.remove();
  addTerminalLine(`> ${rawCommand}`, 'terminal-command');
  const result = commandOutput(rawCommand);
  const response = result.lines.join('\n');
  const responseLine = addTerminalLine('', 'terminal-response');
  terminalBusy = true;
  terminalForm.setAttribute('aria-busy', 'true');

  if (reducedMotion) {
    responseLine.textContent = response;
  } else {
    for (const character of response) {
      responseLine.textContent += character;
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
      await new Promise(resolve => window.setTimeout(resolve, 14));
    }
  }

  terminalBusy = false;
  terminalForm.removeAttribute('aria-busy');
  terminalAnnouncer.textContent = response.replace(/\n/g, ' ');
  if (result.target) result.target.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth', block: 'start'});
  terminalInput.focus();
});

terminalInput.addEventListener('keydown', event => {
  if (event.key === 'ArrowUp' && terminalHistory.length) {
    event.preventDefault();
    historyIndex = Math.max(0, historyIndex - 1);
    terminalInput.value = terminalHistory[historyIndex];
  } else if (event.key === 'ArrowDown' && terminalHistory.length) {
    event.preventDefault();
    historyIndex = Math.min(terminalHistory.length, historyIndex + 1);
    terminalInput.value = terminalHistory[historyIndex] || '';
  }
});

const aboutTabs = [...required('.about-tabs').querySelectorAll('[role="tab"]')];
const activateAboutTab = (tab, moveFocus = false) => {
  aboutTabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
  if (moveFocus) tab.focus();
};

aboutTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateAboutTab(tab));
  tab.addEventListener('keydown', event => {
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % aboutTabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index + aboutTabs.length - 1) % aboutTabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = aboutTabs.length - 1;
    else return;
    event.preventDefault();
    activateAboutTab(aboutTabs[nextIndex], true);
  });
});

document.querySelectorAll('[data-career-item]').forEach(item => {
  const card = item.querySelector('.t-card');
  const detail = item.querySelector('.t-detail');
  const toggles = [...item.querySelectorAll('[data-career-toggle]')];

  const setExpanded = expanded => {
    detail.classList.toggle('is-open', expanded);
    detail.setAttribute('aria-hidden', String(!expanded));
    detail.toggleAttribute('inert', !expanded);
    toggles.forEach(toggle => toggle.setAttribute('aria-expanded', String(expanded)));
  };

  toggles.forEach(toggle => toggle.addEventListener('click', () => {
    setExpanded(!detail.classList.contains('is-open'));
  }));
  card.addEventListener('click', event => {
    if (event.target.closest('button, a')) return;
    setExpanded(!detail.classList.contains('is-open'));
  });
});

const stats = document.querySelector('.stats');
const counters = [...document.querySelectorAll('.stat b[data-count]')].map(element => {
  const textNode = [...element.childNodes].find(node => node.nodeType === Node.TEXT_NODE);
  if (!textNode) throw new Error('A stat counter is missing its numeric text node.');
  return {element, textNode, target: Number(element.dataset.count)};
});

const finishCounters = () => counters.forEach(({textNode, target}) => { textNode.nodeValue = String(target); });
const animateCounters = () => {
  const duration = 1100;
  const startedAt = performance.now();
  counters.forEach(({textNode}) => { textNode.nodeValue = '0'; });

  const step = now => {
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    counters.forEach(({textNode, target}) => { textNode.nodeValue = String(Math.floor(target * eased)); });
    if (progress < 1) requestAnimationFrame(step);
    else finishCounters();
  };
  requestAnimationFrame(step);
};

if (reducedMotion || !('IntersectionObserver' in window)) {
  finishCounters();
} else {
  const statsObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      statsObserver.disconnect();
      animateCounters();
    }
  }, {threshold: 0.2});
  statsObserver.observe(stats);
}
