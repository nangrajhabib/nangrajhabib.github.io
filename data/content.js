/* ==========================================================================
   SITE CONTENT — edit this file to update Datasets, Teaching and Scholarships.
   Leave a link as "" and the site shows "Coming soon" for that item.
   ========================================================================== */
window.SITE = {

  /* ---------------- DATASETS ----------------
     IEEE Xplore paper counts supplied with the 2020–2026 dataset review.
     "papers" counts papers naming the dataset in the title, abstract or keywords. */
  datasets: [
    { rank: 1, dataset: "CICIDS2017", category: "Network Intrusion", papers: 918, conference: 795, journal: 123, papers2025: 281, papers2026: 329, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/ids-2017.html" },
    { rank: 2, dataset: "NSL-KDD", category: "Network Intrusion", papers: 861, conference: 763, journal: 98, papers2025: 216, papers2026: 190, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/nsl.html" },
    { rank: 3, dataset: "UNSW-NB15", category: "Network Intrusion", papers: 734, conference: 640, journal: 94, papers2025: 221, papers2026: 218, access: "Free download", url: "https://research.unsw.edu.au/projects/unsw-nb15-dataset" },
    { rank: 4, dataset: "CSE-CIC-IDS2018", category: "Network Intrusion", papers: 297, conference: 243, journal: 54, papers2025: 77, papers2026: 94, access: "Free; registration/form first (files on AWS)", url: "https://www.unb.ca/cic/datasets/ids-2018.html" },
    { rank: 5, dataset: "TON_IoT", category: "IoT / IIoT / Vehicles", papers: 267, conference: 210, journal: 57, papers2025: 87, papers2026: 103, access: "Free download", url: "https://research.unsw.edu.au/projects/toniot-datasets" },
    { rank: 6, dataset: "CIC-DDoS2019", category: "DDoS", papers: 239, conference: 200, journal: 39, papers2025: 58, papers2026: 62, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/ddos-2019.html" },
    { rank: 7, dataset: "KDD Cup 99", category: "Network Intrusion", papers: 237, conference: 212, journal: 25, papers2025: 47, papers2026: 24, access: "Free download", url: "http://kdd.ics.uci.edu/databases/kddcup99/kddcup99.html" },
    { rank: 8, dataset: "CICIoT2023", category: "IoT / IIoT / Vehicles", papers: 201, conference: 167, journal: 34, papers2025: 72, papers2026: 88, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/iotdataset-2023.html" },
    { rank: 9, dataset: "Bot-IoT", category: "IoT / IIoT / Vehicles", papers: 191, conference: 159, journal: 32, papers2025: 52, papers2026: 55, access: "Free download", url: "https://research.unsw.edu.au/projects/bot-iot-dataset" },
    { rank: 10, dataset: "Edge-IIoTset", category: "IoT / IIoT / Vehicles", papers: 134, conference: 105, journal: 29, papers2025: 41, papers2026: 53, access: "Free Kaggle account (also IEEE DataPort)", url: "https://www.kaggle.com/datasets/mohamedamineferrag/edgeiiotset-cyber-security-dataset-of-iot-iiot" },
    { rank: 11, dataset: "IoT-23", category: "IoT / IIoT / Vehicles", papers: 109, conference: 92, journal: 17, papers2025: 34, papers2026: 30, access: "Free download", url: "https://www.stratosphereips.org/datasets-iot23" },
    { rank: 12, dataset: "Drebin", category: "Malware", papers: 83, conference: 63, journal: 20, papers2025: 24, papers2026: 15, access: "On request (form or e-mail to owners)", url: "https://drebin.mlsec.org/" },
    { rank: 13, dataset: "MalImg", category: "Malware", papers: 69, conference: 57, journal: 12, papers2025: 21, papers2026: 16, access: "Original page; copies also on Kaggle and Hugging Face", url: "https://vision.ece.ucsb.edu/research/signal-processing-malware-analysis" },
    { rank: 14, dataset: "N-BaIoT", category: "IoT / IIoT / Vehicles", papers: 68, conference: 53, journal: 15, papers2025: 19, papers2026: 24, access: "Free download (UCI repository)", url: "https://archive.ics.uci.edu/ml/datasets/detection_of_IoT_botnet_attacks_N_BaIoT" },
    { rank: 15, dataset: "CIC-MalMem-2022", category: "Malware", papers: 64, conference: 60, journal: 4, papers2025: 24, papers2026: 22, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/malmem-2022.html" },
    { rank: 16, dataset: "PhishTank", category: "Phishing / URL / Email", papers: 58, conference: 53, journal: 5, papers2025: 17, papers2026: 21, access: "Free download (free account for API)", url: "https://phishtank.org/developer_info.php" },
    { rank: 17, dataset: "CIC-MalDroid2020", category: "Malware", papers: 53, conference: 45, journal: 8, papers2025: 20, papers2026: 11, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/maldroid-2020.html" },
    { rank: 18, dataset: "WSN-DS", category: "IoT / IIoT / Vehicles", papers: 50, conference: 42, journal: 8, papers2025: 23, papers2026: 12, access: "Free download (also on Kaggle)", url: "https://service.tib.eu/ldmservice/dataset/wsn-ds" },
    { rank: 19, dataset: "Car-Hacking (HCRL)", category: "IoT / IIoT / Vehicles", papers: 46, conference: 27, journal: 19, papers2025: 14, papers2026: 14, access: "Free; registration/form first", url: "https://sites.google.com/hksecurity.net/hcrl/Datasets/car-hacking-dataset" },
    { rank: 20, dataset: "Microsoft Malware (BIG 2015)", category: "Malware", papers: 45, conference: 35, journal: 10, papers2025: 8, papers2026: 8, access: "Free Kaggle account (accept competition rules)", url: "https://www.kaggle.com/c/malware-classification" },
    { rank: 21, dataset: "EMBER", category: "Malware", papers: 44, conference: 40, journal: 4, papers2025: 13, papers2026: 20, access: "Free download", url: "https://github.com/elastic/ember" },
    { rank: 22, dataset: "CIC-IoMT2024", category: "IoT / IIoT / Vehicles", papers: 40, conference: 34, journal: 6, papers2025: 19, papers2026: 14, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/iomt-dataset-2024.html" },
    { rank: 23, dataset: "CICIoV2024", category: "IoT / IIoT / Vehicles", papers: 33, conference: 23, journal: 10, papers2025: 13, papers2026: 18, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/iov-dataset-2024.html" },
    { rank: 24, dataset: "AndroZoo", category: "Malware", papers: 30, conference: 24, journal: 6, papers2025: 9, papers2026: 9, access: "On request (form or e-mail to owners) (API key)", url: "https://androzoo.uni.lu/" },
    { rank: 25, dataset: "CTU-13", category: "Network Intrusion", papers: 27, conference: 25, journal: 2, papers2025: 7, papers2026: 6, access: "Free download", url: "https://www.stratosphereips.org/datasets-ctu13" },
    { rank: 26, dataset: "X-IIoTID", category: "IoT / IIoT / Vehicles", papers: 26, conference: 20, journal: 6, papers2025: 8, papers2026: 12, access: "IEEE DataPort (free IEEE account; some files need subscription)", url: "https://ieee-dataport.org/documents/x-iiotid-connectivity-and-device-agnostic-intrusion-dataset-industrial-internet-things" },
    { rank: 27, dataset: "CICAndMal2017", category: "Malware", papers: 25, conference: 22, journal: 3, papers2025: 5, papers2026: 6, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/andmal2017.html" },
    { rank: 28, dataset: "WUSTL-IIoT", category: "IoT / IIoT / Vehicles", papers: 24, conference: 19, journal: 5, papers2025: 12, papers2026: 7, access: "IEEE DataPort (free IEEE account; some files need subscription)", url: "https://doi.org/10.21227/yftq-n229" },
    { rank: 29, dataset: "MNIST", category: "General ML Benchmarks", papers: 23, conference: 15, journal: 8, papers2025: 7, papers2026: 5, access: "Free download (also via torchvision / Keras)", url: "https://yann.lecun.com/exdb/mnist/" },
    { rank: 30, dataset: "Mendeley phishing", category: "Phishing / URL / Email", papers: 22, conference: 21, journal: 1, papers2025: 9, papers2026: 2, access: "Free download (several Mendeley phishing sets exist; this is the most cited)", url: "https://data.mendeley.com/datasets/72ptz43s9v/1" },
    { rank: 31, dataset: "5G-NIDD", category: "Network Intrusion", papers: 21, conference: 16, journal: 5, papers2025: 3, papers2026: 13, access: "Open access; mirror: etsin.fairdata.fi/dataset/9d13ef28-2ca7-44b0-9950-225359afac65", url: "https://ieee-dataport.org/node/10203" },
    { rank: 32, dataset: "UCI phishing websites", category: "Phishing / URL / Email", papers: 20, conference: 20, journal: 0, papers2025: 4, papers2026: 10, access: "Free download", url: "https://archive.ics.uci.edu/dataset/327/phishing+websites" },
    { rank: 33, dataset: "CIDDS-001/002", category: "Network Intrusion", papers: 19, conference: 16, journal: 3, papers2025: 3, papers2026: 4, access: "Free download", url: "https://www.hs-coburg.de/forschen/cidds-coburg-intrusion-detection-data-sets/" },
    { rank: 34, dataset: "VirusShare", category: "Malware", papers: 17, conference: 15, journal: 2, papers2025: 11, papers2026: 1, access: "On request (form or e-mail to owners) (account)", url: "https://virusshare.com/" },
    { rank: 35, dataset: "BODMAS", category: "Malware", papers: 17, conference: 13, journal: 4, papers2025: 1, papers2026: 8, access: "Free download (features); binaries on request", url: "https://whyisyoung.github.io/BODMAS/" },
    { rank: 36, dataset: "Enron email", category: "Phishing / URL / Email", papers: 16, conference: 16, journal: 0, papers2025: 5, papers2026: 6, access: "Free download", url: "https://www.cs.cmu.edu/~enron/" },
    { rank: 37, dataset: "ADFA-LD / ADFA-WD", category: "Host Logs / Insider Threat", papers: 15, conference: 11, journal: 4, papers2025: 1, papers2026: 2, access: "Free download", url: "https://research.unsw.edu.au/projects/adfa-ids-datasets" },
    { rank: 38, dataset: "SWaT", category: "Industrial Control (ICS)", papers: 15, conference: 12, journal: 3, papers2025: 6, papers2026: 5, access: "On request (form or e-mail to owners); may not be shared onward", url: "https://www.sutd.edu.sg/itrust/itrust-labs/datasets/" },
    { rank: 39, dataset: "WUSTL-EHMS", category: "IoT / IIoT / Vehicles", papers: 15, conference: 12, journal: 3, papers2025: 6, papers2026: 5, access: "Free download", url: "https://classes.engineering.wustl.edu/~jain/ehms/index.html" },
    { rank: 40, dataset: "ISCX-IDS2012", category: "Network Intrusion", papers: 13, conference: 8, journal: 5, papers2025: 2, papers2026: 3, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/ids.html" },
    { rank: 41, dataset: "ISCX-URL2016", category: "Phishing / URL / Email", papers: 13, conference: 11, journal: 2, papers2025: 5, papers2026: 4, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/url-2016.html" },
    { rank: 42, dataset: "CIC-AndMal2020", category: "Malware", papers: 12, conference: 11, journal: 1, papers2025: 2, papers2026: 3, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/andmal2020.html" },
    { rank: 43, dataset: "MQTT-IoT-IDS2020", category: "IoT / IIoT / Vehicles", papers: 12, conference: 9, journal: 3, papers2025: 4, papers2026: 5, access: "Open access (free IEEE account)", url: "https://ieee-dataport.org/open-access/mqtt-iot-ids2020-mqtt-internet-things-intrusion-detection-dataset" },
    { rank: 44, dataset: "CIFAR-10/100", category: "General ML Benchmarks", papers: 11, conference: 7, journal: 4, papers2025: 3, papers2026: 2, access: "Free download", url: "https://www.cs.toronto.edu/~kriz/cifar.html" },
    { rank: 45, dataset: "MQTTset", category: "IoT / IIoT / Vehicles", papers: 11, conference: 6, journal: 5, papers2025: 2, papers2026: 3, access: "Free Kaggle account", url: "https://www.kaggle.com/datasets/cnrieiit/mqttset" },
    { rank: 46, dataset: "SpamAssassin", category: "Phishing / URL / Email", papers: 11, conference: 9, journal: 2, papers2025: 5, papers2026: 3, access: "Free download", url: "https://spamassassin.apache.org/old/publiccorpus/" },
    { rank: 47, dataset: "Nazario phishing corpus", category: "Phishing / URL / Email", papers: 10, conference: 7, journal: 3, papers2025: 4, papers2026: 3, access: "Free download", url: "https://monkey.org/~jose/phishing/" },
    { rank: 48, dataset: "ImageNet", category: "General ML Benchmarks", papers: 10, conference: 10, journal: 0, papers2025: 2, papers2026: 2, access: "Free; registration/form first", url: "https://www.image-net.org/" },
    { rank: 49, dataset: "CERT insider threat", category: "Host Logs / Insider Threat", papers: 8, conference: 7, journal: 1, papers2025: 1, papers2026: 4, access: "Free download", url: "https://kilthub.cmu.edu/articles/dataset/Insider_Threat_Test_Dataset/12841247" },
    { rank: 50, dataset: "Morris gas pipeline / power system", category: "Industrial Control (ICS)", papers: 8, conference: 7, journal: 1, papers2025: 2, papers2026: 1, access: "Free download", url: "https://sites.google.com/a/uah.edu/tommy-morris-uah/ics-data-sets" },
    { rank: 51, dataset: "CIC-Darknet2020", category: "Network Intrusion", papers: 8, conference: 7, journal: 1, papers2025: 2, papers2026: 4, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/darknet2020.html" },
    { rank: 52, dataset: "Kyoto 2006+", category: "Network Intrusion", papers: 6, conference: 6, journal: 0, papers2025: 0, papers2026: 0, access: "Free download", url: "https://www.takakura.com/Kyoto_data/" },
    { rank: 53, dataset: "WADI", category: "Industrial Control (ICS)", papers: 6, conference: 5, journal: 1, papers2025: 2, papers2026: 1, access: "On request (form or e-mail to owners); may not be shared onward", url: "https://www.sutd.edu.sg/itrust/itrust-labs/datasets/" },
    { rank: 54, dataset: "CAIDA", category: "DDoS", papers: 6, conference: 6, journal: 0, papers2025: 2, papers2026: 1, access: "On request (form or e-mail to owners) for most DDoS traces", url: "https://www.caida.org/catalog/datasets/" },
    { rank: 55, dataset: "HAI", category: "Industrial Control (ICS)", papers: 5, conference: 5, journal: 0, papers2025: 1, papers2026: 3, access: "Free download (GitHub; also Kaggle)", url: "https://github.com/icsdataset/hai" },
    { rank: 56, dataset: "SOREL-20M", category: "Malware", papers: 5, conference: 5, journal: 0, papers2025: 2, papers2026: 3, access: "Free download (AWS S3)", url: "https://github.com/sophos/SOREL-20M" },
    { rank: 57, dataset: "DARPA 1998/1999", category: "Network Intrusion", papers: 5, conference: 4, journal: 1, papers2025: 2, papers2026: 1, access: "Free download", url: "https://www.ll.mit.edu/r-d/datasets/1999-darpa-intrusion-detection-evaluation-dataset" },
    { rank: 58, dataset: "LANL", category: "Host Logs / Insider Threat", papers: 4, conference: 4, journal: 0, papers2025: 1, papers2026: 2, access: "Free download (some sets need a short form)", url: "https://csr.lanl.gov/data/" },
    { rank: 59, dataset: "BATADAL", category: "Industrial Control (ICS)", papers: 3, conference: 3, journal: 0, papers2025: 1, papers2026: 1, access: "Free download", url: "https://www.batadal.net/data.html" },
    { rank: 60, dataset: "MAWI", category: "Network Intrusion", papers: 2, conference: 2, journal: 0, papers2025: 0, papers2026: 1, access: "Free download (labels: MAWILab, fukuda-lab.org/mawilab)", url: "https://mawi.wide.ad.jp/mawi/" },
    { rank: 61, dataset: "ISCX VPN-nonVPN", category: "Network Intrusion", papers: 2, conference: 1, journal: 1, papers2025: 0, papers2026: 0, access: "Free; registration/form first", url: "https://www.unb.ca/cic/datasets/vpn.html" },
    { rank: 62, dataset: "UGR'16", category: "Network Intrusion", papers: 2, conference: 1, journal: 1, papers2025: 0, papers2026: 1, access: "Free download", url: "https://nesg.ugr.es/nesg-ugr16/" }
  ],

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
