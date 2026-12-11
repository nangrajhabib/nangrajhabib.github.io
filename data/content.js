/* ==========================================================================
   SITE CONTENT — edit this file to update Datasets, Teaching and Scholarships.
   Leave a link as "" and the site shows "Coming soon" for that item.
   ========================================================================== */
window.SITE = {

  /* ---------------- DATASETS ----------------
     Add one object per dataset. "host" sets the logo: kaggle, github, zenodo, hf, or "".
     Example:
     { name: "Network Intrusion Logs 2026", host: "kaggle",
       description: "Labelled Suricata alerts and Zeek logs captured in the purple-team lab.",
       page: "https://www.kaggle.com/datasets/...", download: "https://.../file.zip",
       format: "CSV", size: "120 MB", records: "1.2M rows", license: "CC BY 4.0",
       tags: ["Cybersecurity", "IDS"], year: 2026, cite: "" }                        */
  datasets: [],

  /* ---------------- COURSES ---------------- */
  courses: [
    {
      id: "infosec", name: "Information Security", level: "BS Computer Science",
      icon: "shield",
      about: "Principles and practice of protecting information systems — from cryptography and access control to network defence, security operations and incident response.",
      topics: ["Security principles & the CIA triad", "Cryptography & PKI", "Authentication & access control", "Network security & firewalls", "Web application security (OWASP Top 10)", "Malware & threat landscape", "IDS/IPS, SIEM & SOC operations", "Incident response & digital forensics", "Risk management & compliance"],
      resources: [
        { label: "Lecture slides", type: "slides", url: "" },
        { label: "Lab manual", type: "lab", url: "" },
        { label: "Course outline", type: "outline", url: "" },
        { label: "Assignments", type: "assignment", url: "" }
      ]
    },
    {
      id: "ml", name: "Machine Learning", level: "BS Computer Science",
      icon: "brain",
      about: "Core supervised and unsupervised learning methods, model evaluation and practical machine learning with Python, scikit-learn and PyTorch.",
      topics: ["Data preparation & feature engineering", "Linear & logistic regression", "Decision trees & ensembles", "Support vector machines", "Clustering & dimensionality reduction", "Model evaluation & validation", "Neural networks & deep learning", "ML for cybersecurity"],
      resources: [
        { label: "Lecture slides", type: "slides", url: "" },
        { label: "Lab manual", type: "lab", url: "" },
        { label: "Course outline", type: "outline", url: "" },
        { label: "Notebooks", type: "code", url: "" }
      ]
    },
    {
      id: "oop", name: "Object-Oriented Programming (Java)", level: "BS Computer Science",
      icon: "code",
      about: "Object-oriented design and programming in Java: classes, inheritance, polymorphism, interfaces, exceptions, collections and GUI development.",
      topics: ["Classes, objects & constructors", "Encapsulation & access modifiers", "Inheritance & polymorphism", "Abstract classes & interfaces", "Exception handling", "Collections & generics", "File I/O", "GUI programming (JavaFX / Swing)", "UML & design basics"],
      resources: [
        { label: "Lecture slides", type: "slides", url: "" },
        { label: "Lab manual", type: "lab", url: "" },
        { label: "Course outline", type: "outline", url: "" },
        { label: "Code examples", type: "code", url: "" }
      ]
    },
    {
      id: "mad", name: "Mobile App Development", level: "BS Computer Science",
      icon: "phone",
      about: "Designing and building mobile applications — UI layouts, activities and navigation, data storage, networking and publishing, with attention to secure coding.",
      topics: ["Mobile platforms & tooling", "UI layouts & components", "Activities, intents & navigation", "Lists & adapters", "Local storage & databases", "REST APIs & networking", "Permissions & mobile security", "Testing & publishing"],
      resources: [
        { label: "Lecture slides", type: "slides", url: "" },
        { label: "Lab manual", type: "lab", url: "" },
        { label: "Course outline", type: "outline", url: "" },
        { label: "Project template", type: "code", url: "" }
      ]
    }
  ],

  /* ---------------- FINAL YEAR PROJECT IDEAS ----------------
     sdg: UN Sustainable Development Goal numbers (1–17). [] = general idea. */
  fyp: [
    { t: "AI crop-disease detector for Sindh farmers", sdg: [2, 15], area: "AI / ML", lvl: "Intermediate",
      d: "Mobile app that identifies wheat, rice and cotton leaf diseases from photos and suggests treatment in Sindhi and Urdu.", stack: "TensorFlow Lite, Android" },
    { t: "Smart irrigation with soil-moisture IoT", sdg: [2, 6, 13], area: "IoT", lvl: "Intermediate",
      d: "Low-cost sensors and weather data decide when to irrigate, cutting water use on small farms.", stack: "ESP32, MQTT, Python" },
    { t: "Telehealth triage chatbot for rural clinics", sdg: [3], area: "AI / ML", lvl: "Advanced",
      d: "Symptom-intake assistant that prioritises patients and books follow-ups for community health workers.", stack: "NLP, Flutter, Firebase" },
    { t: "Maternal health reminder & tracking system", sdg: [3, 5], area: "Mobile", lvl: "Beginner",
      d: "SMS/app reminders for antenatal visits and vaccinations, with a dashboard for Lady Health Workers.", stack: "Android, SMS gateway" },
    { t: "Adaptive learning platform for school students", sdg: [4], area: "AI / ML", lvl: "Intermediate",
      d: "Recommends practice questions based on each learner's mistakes; works offline in low-connectivity areas.", stack: "Django, React, scikit-learn" },
    { t: "Cyber-hygiene awareness game", sdg: [4, 16], area: "Cybersecurity", lvl: "Beginner",
      d: "Gamified training that teaches phishing recognition, password hygiene and safe social-media use.", stack: "Unity or Web" },
    { t: "Women's online-harassment reporting & safety app", sdg: [5, 16], area: "Cybersecurity", lvl: "Intermediate",
      d: "Secure, anonymous reporting with evidence capture and links to FIA cybercrime and support services.", stack: "Android, encryption" },
    { t: "Water-quality monitoring with IoT and ML", sdg: [6, 3], area: "IoT", lvl: "Advanced",
      d: "pH, turbidity and TDS sensors with anomaly detection to flag unsafe drinking water.", stack: "Arduino, Python, ML" },
    { t: "Solar energy forecasting for microgrids", sdg: [7, 13], area: "Data Science", lvl: "Advanced",
      d: "Predict solar generation from weather data to schedule loads and storage in off-grid communities.", stack: "Python, LSTM" },
    { t: "Smart-meter energy usage advisor", sdg: [7, 12], area: "Data Science", lvl: "Intermediate",
      d: "Analyses household consumption and suggests savings, with tariff-aware alerts.", stack: "Python, Dash" },
    { t: "Freelancer skills marketplace with fraud detection", sdg: [8], area: "Web + ML", lvl: "Advanced",
      d: "Connects local freelancers with clients and detects fake profiles and payment fraud.", stack: "Node.js, ML" },
    { t: "SME security operations starter kit", sdg: [8, 9], area: "Cybersecurity", lvl: "Advanced",
      d: "Open-source SIEM + IDS bundle with ready dashboards so small businesses can monitor attacks affordably.", stack: "Suricata, Wazuh/Splunk, Docker" },
    { t: "Phishing URL detection browser extension", sdg: [9, 16], area: "Cybersecurity", lvl: "Intermediate",
      d: "Machine-learning classifier warns users about malicious links in real time.", stack: "JavaScript, scikit-learn" },
    { t: "Accessible app for visually impaired users", sdg: [10], area: "Mobile", lvl: "Intermediate",
      d: "Camera-based object, currency and text recognition with voice output in local languages.", stack: "Android, ML Kit" },
    { t: "Smart traffic and air-quality dashboard", sdg: [11, 3], area: "Data Science", lvl: "Advanced",
      d: "Combines traffic counts and AQI sensors to visualise pollution hotspots for city planners.", stack: "Python, GIS, Leaflet" },
    { t: "Flood early-warning and evacuation system", sdg: [11, 13], area: "IoT", lvl: "Advanced",
      d: "River-level sensors and rainfall forecasts trigger SMS alerts and safe-route maps.", stack: "IoT, Maps API, SMS" },
    { t: "Food-waste sharing platform", sdg: [2, 12], area: "Web", lvl: "Beginner",
      d: "Restaurants and households list surplus food; NGOs and volunteers claim and collect it.", stack: "Flutter, Firebase" },
    { t: "E-waste collection & recycling tracker", sdg: [12], area: "Web", lvl: "Beginner",
      d: "Schedules pickups, tracks recycled devices and certifies secure data wiping.", stack: "Laravel or Django" },
    { t: "Carbon-footprint calculator for campuses", sdg: [13], area: "Web", lvl: "Beginner",
      d: "Estimates emissions from travel, electricity and waste, with reduction targets per department.", stack: "React, Chart.js" },
    { t: "Coastal & mangrove change detection (Indus Delta)", sdg: [14, 15], area: "AI / ML", lvl: "Advanced",
      d: "Satellite-image segmentation to track mangrove loss and coastal erosion over time.", stack: "Python, U-Net, Sentinel-2" },
    { t: "Wildlife sound classifier", sdg: [15], area: "AI / ML", lvl: "Intermediate",
      d: "Identifies bird and animal species from audio recordings to support biodiversity surveys.", stack: "PyTorch, audio spectrograms" },
    { t: "Misinformation and deepfake detector", sdg: [16], area: "AI / ML", lvl: "Advanced",
      d: "Detects manipulated images and misleading news in Urdu and English.", stack: "Transformers, CNNs" },
    { t: "Transparent e-procurement with blockchain", sdg: [16], area: "Blockchain", lvl: "Advanced",
      d: "Tamper-evident tender records and audit trails for public procurement.", stack: "Hyperledger / Ethereum" },
    { t: "Open-data portal for research collaboration", sdg: [17, 9], area: "Web", lvl: "Intermediate",
      d: "Universities share datasets, publications and calls for collaboration with DOIs and metadata.", stack: "CKAN or Django" },
    { t: "Purple-team lab with automated response", sdg: [], area: "Cybersecurity", lvl: "Advanced",
      d: "Build an attack-and-defend lab: IDS alerts flow to a SIEM and SOAR playbooks block attackers automatically.", stack: "Suricata, Splunk, Shuffle, pfSense" },
    { t: "Honeypot threat-intelligence dashboard", sdg: [], area: "Cybersecurity", lvl: "Intermediate",
      d: "Deploy Cowrie honeypots, enrich attacker IPs and map attacks to MITRE ATT&CK.", stack: "Cowrie, ELK, Python" },
    { t: "Network intrusion detection with deep learning", sdg: [], area: "Cybersecurity", lvl: "Advanced",
      d: "Train and compare models on public IDS datasets and deploy the best one alongside Suricata.", stack: "PyTorch, CIC-IDS datasets" },
    { t: "Malware family classification from binaries", sdg: [], area: "Cybersecurity", lvl: "Advanced",
      d: "Convert binaries to images or opcode sequences and classify malware families.", stack: "Python, CNN" },
    { t: "Automated mutation testing tool for Java", sdg: [], area: "Software Eng.", lvl: "Advanced",
      d: "Generate mutants, detect equivalent ones and report test-suite quality for student projects.", stack: "Java, ASM, JUnit" },
    { t: "University FYP management portal", sdg: [], area: "Web", lvl: "Beginner",
      d: "Proposal submission, supervisor allocation, milestones and plagiarism checks in one place.", stack: "Django / Laravel" },
    { t: "Smart attendance with face recognition", sdg: [], area: "AI / ML", lvl: "Intermediate",
      d: "Classroom attendance using face recognition, with privacy-preserving storage.", stack: "OpenCV, Flask" },
    { t: "Secure password manager", sdg: [], area: "Cybersecurity", lvl: "Intermediate",
      d: "End-to-end encrypted vault with breach monitoring and two-factor authentication.", stack: "Kotlin, AES-GCM" }
  ],

  /* ---------------- SCHOLARSHIP & POSITION PORTALS ----------------
     Sites without a public data feed are linked here instead of scraped. */
  portals: [
    { name: "FindAPhD — Computer Science", url: "https://www.findaphd.com/phds/phd.aspx?DID=8", note: "PhD projects, programmes and funded studentships worldwide." },
    { name: "AcademicPositions", url: "https://academicpositions.com/", note: "PhD, postdoc and faculty jobs, mainly across Europe." },
    { name: "jobs.ac.uk — Computer Science", url: "https://www.jobs.ac.uk/categories/computer-science", note: "UK and international academic jobs and studentships." },
    { name: "EURAXESS", url: "https://euraxess.ec.europa.eu/", note: "European Commission portal for research jobs and fellowships." },
    { name: "HEC Pakistan Scholarships", url: "https://www.hec.gov.pk/", note: "Overseas and indigenous PhD scholarships for Pakistani scholars." },
    { name: "Commonwealth Scholarships (UK)", url: "https://cscuk.fcdo.gov.uk/", note: "Fully funded Master's and PhD scholarships in the UK." },
    { name: "Chevening", url: "https://www.chevening.org/", note: "UK government Master's scholarships." },
    { name: "DAAD", url: "https://www.daad.de/en/", note: "German scholarships for doctoral and research stays." },
    { name: "Fulbright Pakistan (USEFP)", url: "https://www.usefpakistan.org/", note: "Master's and PhD study in the United States." },
    { name: "Erasmus Mundus", url: "https://www.eacea.ec.europa.eu/", note: "Joint Master's and doctoral programmes in Europe." }
  ]
};
