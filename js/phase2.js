const required = selector => {
  const element = document.querySelector(selector);
  if (!element) throw new Error(`Missing Phase 2 element: ${selector}`);
  return element;
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const skillTools = {
  security: ['Suricata', 'Splunk', 'FortiGate', 'Shuffle SOAR', 'Cowrie', 'Kali Linux', 'Nmap', 'Burp Suite', 'Wireshark'],
  practice: ['MITRE ATT&CK', 'Detection engineering', 'Penetration testing', 'Incident response', 'Vulnerability scanning', 'Threat hunting', 'Digital forensics'],
  programming: ['Python', 'Bash', 'C/C++', 'Java', 'SQL'],
  platforms: ['Ubuntu / Linux', 'Git', 'Docker', 'scikit-learn', 'pandas', 'PyTorch']
};

const toolUsage = {
  'Suricata': 'Purple Team SOC Lab · Information Security',
  'Splunk': 'Purple Team SOC Lab · SIEM Hands-On Guide',
  'FortiGate': 'Purple Team SOC Lab · Information Security',
  'Shuffle SOAR': 'Purple Team SOC Lab · Incident Response',
  'Cowrie': 'Purple Team SOC Lab · Honeypot lab',
  'Kali Linux': 'Purple Team SOC Lab · Ethical Hacking with Kali Linux',
  'Nmap': 'Ethical Hacking · Network Security',
  'Burp Suite': 'Web App Pentesting · Ethical Hacking',
  'Wireshark': 'Information Security · Network Security',
  'MITRE ATT&CK': 'Threat Hunting · Incident Response',
  'Detection engineering': 'Purple Team SOC Lab · Information Security',
  'Penetration testing': 'Ethical Hacking · Penetration Testing',
  'Incident response': 'Purple Team SOC Lab · Incident Response',
  'Vulnerability scanning': 'Information Security · Ethical Hacking',
  'Threat hunting': 'Threat Hunting · MITRE ATT&CK',
  'Digital forensics': 'Digital Forensics · Information Security',
  'Python': 'Python for Cybersecurity · Machine Learning',
  'Bash': 'Kali Linux labs · Linux security labs',
  'C/C++': 'Computer Science programming courses',
  'Java': 'Object-Oriented Programming · Computer Science teaching',
  'SQL': 'Computer Science teaching · Data workflows',
  'Ubuntu / Linux': 'Purple Team SOC Lab · Kali Linux labs',
  'Git': 'Coursework · Research projects',
  'Docker': 'SOC lab · Security tooling',
  'scikit-learn': 'Machine Learning teaching',
  'pandas': 'Machine Learning teaching · Research data',
  'PyTorch': 'Machine Learning teaching'
};

const simpleIconSlugs = {
  'Splunk': 'splunk',
  'FortiGate': 'fortinet',
  'Kali Linux': 'kalilinux',
  'Burp Suite': 'burpsuite',
  'Wireshark': 'wireshark',
  'Python': 'python',
  'Bash': 'gnubash',
  'C/C++': 'cplusplus',
  'Ubuntu / Linux': 'ubuntu',
  'Git': 'git',
  'Docker': 'docker',
  'scikit-learn': 'scikitlearn',
  'pandas': 'pandas',
  'PyTorch': 'pytorch'
};

const monogramFor = name => name
  .split(/[\s/+-]+/)
  .filter(Boolean)
  .slice(0, 2)
  .map(part => part[0])
  .join('')
  .toUpperCase();

const idFor = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const renderSkill = (name, container) => {
  const usage = toolUsage[name];
  if (!usage) throw new Error(`Missing usage details for skill: ${name}`);

  const item = document.createElement('div');
  item.setAttribute('role', 'listitem');

  const tile = document.createElement('div');
  tile.className = 'skill-tool';
  tile.tabIndex = 0;
  tile.setAttribute('role', 'group');
  tile.setAttribute('aria-label', name);
  tile.setAttribute('aria-describedby', `skill-usage-${idFor(name)}`);

  const mark = document.createElement('span');
  mark.className = 'skill-mark';
  mark.setAttribute('aria-hidden', 'true');
  mark.textContent = monogramFor(name);
  tile.append(mark);

  const slug = simpleIconSlugs[name];
  if (slug) {
    const icon = document.createElement('img');
    icon.className = 'skill-icon';
    icon.alt = '';
    icon.loading = 'lazy';
    icon.decoding = 'async';
    icon.addEventListener('load', () => {
      icon.classList.add('is-loaded');
      mark.classList.add('has-icon');
    }, {once: true});
    tile.append(icon);
    icon.src = `https://cdn.jsdelivr.net/npm/simple-icons@14.15.0/icons/${slug}.svg`;
  }

  const label = document.createElement('span');
  label.className = 'skill-name';
  label.textContent = name;
  tile.append(label);

  const tooltip = document.createElement('span');
  tooltip.className = 'skill-tooltip';
  tooltip.id = `skill-usage-${idFor(name)}`;
  tooltip.setAttribute('role', 'tooltip');
  tooltip.textContent = `Used in: ${usage}`;
  tile.append(tooltip);

  item.append(tile);
  container.append(item);
};

document.querySelectorAll('[data-skill-category]').forEach(container => {
  const category = container.dataset.skillCategory;
  const names = skillTools[category];
  if (!names) throw new Error(`Unknown skill category: ${category}`);
  names.forEach(name => renderSkill(name, container));
});

const positionSkillTooltips = () => {
  document.querySelectorAll('.skill-tooltip').forEach(tooltip => {
    const tile = tooltip.parentElement;
    const tileRect = tile.getBoundingClientRect();
    const tooltipWidth = tooltip.getBoundingClientRect().width;
    const viewportWidth = document.documentElement.clientWidth;
    const left = Math.max(8, Math.min(
      tileRect.left + tileRect.width / 2 - tooltipWidth / 2,
      viewportWidth - tooltipWidth - 8
    ));
    tooltip.style.setProperty('--tooltip-shift-x', `${left - (tileRect.left + tileRect.width / 2)}px`);
  });
};

positionSkillTooltips();
window.addEventListener('resize', positionSkillTooltips, {passive: true});

const simulateButton = required('#simulate-attack');
const pipeline = required('.pipeline');
const stages = [...pipeline.querySelectorAll('[data-stage]')];
const simulationDot = required('.simulation-dot');
const simulationConsole = required('#simulation-console');
const simulationLines = required('#simulation-console-lines');

if (stages.length !== 5) throw new Error(`Expected five simulation stages; found ${stages.length}.`);

const simulationEvents = [
  {at: 400, stage: 0, line: '[00:00.4] kali: nmap -sS 10.0.0.0/24'},
  {at: 1100, stage: 1, line: '[00:01.1] FortiGate: suspicious scan from 10.0.0.66'},
  {at: 1800, stage: 2, line: '[00:01.8] Suricata ALERT ET SCAN Nmap SYN'},
  {at: 2600, stage: 3, line: '[00:02.6] Splunk: correlated 3 events → severity HIGH'},
  {at: 3300, stage: 4, line: '[00:03.3] Shuffle SOAR: firewall rule added — 10.0.0.66 BLOCKED ✔'}
];

const wait = milliseconds => new Promise(resolve => window.setTimeout(resolve, milliseconds));

const moveSimulationDot = stage => {
  const pipelineRect = pipeline.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  const top = stageRect.top - pipelineRect.top - pipeline.clientTop + stageRect.height / 2;
  simulationDot.hidden = false;
  pipeline.classList.add('is-running');
  simulationDot.style.top = `${top}px`;
};

simulateButton.addEventListener('click', async () => {
  simulateButton.disabled = true;
  simulateButton.textContent = 'Simulation running…';
  simulateButton.setAttribute('aria-label', 'Simulated attack sequence in progress');

  pipeline.classList.remove('is-running', 'is-complete');
  stages.forEach(stage => stage.classList.remove('is-active'));
  simulationDot.hidden = true;
  simulationDot.style.removeProperty('top');
  simulationLines.replaceChildren();
  simulationConsole.hidden = false;

  const startedAt = performance.now();
  for (const event of simulationEvents) {
    await wait(Math.max(0, event.at - (performance.now() - startedAt)));

    const stage = stages[event.stage];
    stage.classList.add('is-active');
    if (!reducedMotion) moveSimulationDot(stage);

    const line = document.createElement('div');
    line.textContent = event.line;
    simulationLines.append(line);
    simulationConsole.scrollTop = simulationConsole.scrollHeight;
  }

  pipeline.classList.remove('is-running');
  pipeline.classList.add('is-complete');
  simulateButton.disabled = false;
  simulateButton.textContent = '↻ Replay';
  simulateButton.setAttribute('aria-label', 'Replay simulated attack sequence; no network traffic will be generated');
});
