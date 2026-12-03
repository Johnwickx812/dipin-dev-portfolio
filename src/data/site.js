import medinutriImg from '../assets/projects/medinutri.png';
import buildifyImg from '../assets/projects/buildify.png';
import spDashboardImg from '../assets/projects/systempulse/dashboard-overview.png';
import spResourceImg from '../assets/projects/systempulse/resource-monitoring.png';
import spProcessImg from '../assets/projects/systempulse/process-monitoring.png';
import spServiceImg from '../assets/projects/systempulse/service-monitoring.png';
import spAlertImg from '../assets/projects/systempulse/alert-history.png';
import spRemoteImg from '../assets/projects/systempulse/remote-devices-and-reports.png';
import csOverviewImg from '../assets/projects/cybersoc/investigation-overview.png';
import csHistoryImg from '../assets/projects/cybersoc/investigation-history.png';
import csHttpImg from '../assets/projects/cybersoc/http-payload-forensics.png';
import csHostsImg from '../assets/projects/cybersoc/host-inventory.png';
import csConnectionsImg from '../assets/projects/cybersoc/network-connections.png';
import csMitreImg from '../assets/projects/cybersoc/mitre-attack-mapping.png';

export const profile = {
  name: 'Dipin Dev',
  headline:
    'Cloud Support | Technical Support | Application Support | AI-Assisted Full-Stack Developer',
  navSubtitle: 'Cloud · Support · Full-Stack',
  heroIntro:
    'BCA graduate with practical experience in full-stack application development, troubleshooting, REST APIs, databases and technical support workflows. Building hands-on skills in AWS, Linux, networking and cloud infrastructure while developing practical software solutions using AI-assisted development tools.',
  supportingTech: [
    'Python',
    'Linux',
    'AWS',
    'Networking',
    'FastAPI',
    'PostgreSQL',
    'React',
    'REST APIs',
  ],
  email: 'dipinibl@gmail.com',
  github: 'https://github.com/Johnwickx812',
  githubLabel: 'Johnwickx812',
  linkedin:
    'https://www.linkedin.com/in/dipin-dev-824761345/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  linkedinLabel: 'dipin-dev',
};

export const navItems = [
  { name: 'About', href: '#about', num: '01' },
  { name: 'Skills', href: '#skills', num: '02' },
  { name: 'Projects', href: '#projects', num: '03' },
  { name: 'Cases', href: '#cases', num: '04' },
  { name: 'Labs', href: '#labs', num: '05' },
  { name: 'Docs', href: '#docs', num: '06' },
  { name: 'Penalty', href: '#penalty-game', num: '07' },
  { name: 'Experience', href: '#experience', num: '08' },
  { name: 'Career', href: '#career-profile', num: '09' },
  { name: 'Contact', href: '#contact', num: '10' },
];

export const socialLinks = [
  { name: 'GitHub', href: profile.github },
  { name: 'LinkedIn', href: profile.linkedin },
  { name: 'Email', href: `mailto:${profile.email}` },
];

export const aboutParagraphs = [
  'I am a BCA graduate interested in Cloud Support, Technical Support and Application Support, with a background in full-stack application development.',
  'I completed a six-month Full-Stack Development internship at Softronics, where I worked with web applications, REST APIs, debugging and database-related tasks.',
  'I also worked on freelance web application projects, handling application issues, API testing, debugging and deployment-related tasks.',
  'My technical interests include Linux administration, networking fundamentals, AWS cloud services, Python scripting and application troubleshooting.',
  'I enjoy investigating technical problems, understanding their root causes and finding practical solutions. I also use AI-assisted development tools to improve my software development workflow.',
];

export const supportWorkflow = [
  {
    step: '01',
    label: 'Identify',
    note: 'Understand the reported issue and collect symptoms.',
  },
  {
    step: '02',
    label: 'Reproduce',
    note: 'Recreate the problem and identify the affected environment.',
  },
  {
    step: '03',
    label: 'Investigate',
    note: 'Check logs, API responses, network connectivity and system behaviour.',
  },
  {
    step: '04',
    label: 'Resolve',
    note: 'Apply an appropriate fix or escalate with useful technical evidence.',
  },
  {
    step: '05',
    label: 'Verify',
    note: 'Confirm service recovery and document the resolution.',
  },
];

export const aboutFacts = [
  {
    label: 'Education',
    title: 'Bachelor of Computer Applications (BCA)',
    note: 'Akshaya College of Arts and Science · Bharathiar University · May 2023 – May 2026 · CGPA: 7.6/10',
  },
  {
    label: 'Internship',
    title: 'Full-Stack Development Intern — Softronics',
    note: 'June 2024 – November 2024 (6 months)',
  },
  {
    label: 'Freelance',
    title: 'Freelance Web Application Developer',
    note: 'Independent Projects · January 2025 – June 2025',
  },
  {
    label: 'Competition',
    title: 'Debugging competition finalist',
    note: 'Nehru College of Arts & Science',
  },
];

export const skillCategories = [
  {
    category: 'Cloud Computing',
    skills: [
      { name: 'AWS EC2', level: 'Learning / fundamentals' },
      { name: 'AWS S3', level: 'Learning / fundamentals' },
      { name: 'AWS IAM', level: 'Learning / fundamentals' },
      { name: 'AWS VPC', level: 'Learning / fundamentals' },
      { name: 'Security Groups', level: 'Learning / fundamentals' },
      { name: 'Cloud infrastructure fundamentals', level: 'Learning / fundamentals' },
      { name: 'AWS deployment fundamentals', level: 'Learning / fundamentals' },
    ],
  },
  {
    category: 'Operating Systems',
    skills: [
      { name: 'Linux', level: 'Hands-on experience' },
      { name: 'Ubuntu', level: 'Hands-on experience' },
      { name: 'Filesystem management', level: 'Hands-on experience' },
      { name: 'File permissions', level: 'Hands-on experience' },
      { name: 'Users and groups', level: 'Learning / fundamentals' },
      { name: 'systemd services', level: 'Project experience' },
      { name: 'journalctl', level: 'Hands-on experience' },
      { name: 'Basic shell commands', level: 'Hands-on experience' },
      { name: 'Windows troubleshooting fundamentals', level: 'Learning / fundamentals' },
    ],
  },
  {
    category: 'Networking',
    skills: [
      { name: 'TCP/IP', level: 'Learning / fundamentals' },
      { name: 'DNS', level: 'Learning / fundamentals' },
      { name: 'HTTP/HTTPS', level: 'Hands-on experience' },
      { name: 'IP addressing', level: 'Learning / fundamentals' },
      { name: 'Ports', level: 'Hands-on experience' },
      { name: 'Routing fundamentals', level: 'Learning / fundamentals' },
      { name: 'Connectivity troubleshooting', level: 'Learning / fundamentals' },
      { name: 'Wireshark', level: 'Project experience' },
      { name: 'TShark', level: 'Project experience' },
      { name: 'PCAP analysis', level: 'Project experience' },
    ],
  },
  {
    category: 'Programming and Scripting',
    skills: [
      { name: 'Python', level: 'Project experience' },
      { name: 'JavaScript', level: 'Hands-on experience' },
      { name: 'Linux Shell', level: 'Hands-on experience' },
    ],
  },
  {
    category: 'Application Support',
    skills: [
      { name: 'REST API troubleshooting', level: 'Hands-on experience' },
      { name: 'HTTP status codes', level: 'Hands-on experience' },
      { name: 'Postman', level: 'Hands-on experience' },
      { name: 'Log analysis', level: 'Hands-on experience' },
      { name: 'SQL queries', level: 'Project experience' },
      { name: 'PostgreSQL', level: 'Project experience' },
      { name: 'Debugging', level: 'Hands-on experience' },
      { name: 'Issue reproduction', level: 'Hands-on experience' },
      { name: 'Root-cause investigation', level: 'Hands-on experience' },
    ],
  },
  {
    category: 'Full-Stack and AI-Assisted Development',
    skills: [
      { name: 'React', level: 'Hands-on experience' },
      { name: 'FastAPI', level: 'Project experience' },
      { name: 'TypeScript', level: 'Project experience' },
      { name: 'HTML', level: 'Hands-on experience' },
      { name: 'CSS', level: 'Hands-on experience' },
      { name: 'PostgreSQL', level: 'Project experience' },
      { name: 'REST APIs', level: 'Hands-on experience' },
      { name: 'AI-assisted development workflows', level: 'Hands-on experience' },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', level: 'Hands-on experience' },
      { name: 'GitHub', level: 'Hands-on experience' },
      { name: 'Jira', level: 'Hands-on experience' },
      { name: 'Postman', level: 'Hands-on experience' },
      { name: 'Wireshark', level: 'Project experience' },
      { name: 'AWS Console', level: 'Learning / fundamentals' },
    ],
  },
];

export const projects = [
  {
    id: 'systempulse',
    number: '01',
    title: 'SystemPulse — Linux System Monitoring and Remote Telemetry Platform',
    focus: 'Linux Administration & Remote Telemetry',
    tagline: 'Python Linux agent · FastAPI telemetry API · PostgreSQL · Streamlit dashboard',
    description: [
      'SystemPulse is a Linux system monitoring platform that collects system telemetry, including CPU usage, memory, disk partitions, network activity, CPU temperature, running processes and systemd services.',
      'It uses a Python-based Linux agent to collect system metrics and send telemetry to a FastAPI backend. The dashboard provides monitoring information, alert history and CSV exports.',
      'The project demonstrates Linux administration, Python scripting, REST API integration, database management, remote monitoring and troubleshooting.',
    ],
    tech: [
      'Python',
      'FastAPI',
      'Streamlit',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'Linux',
      'systemd',
      'psutil',
    ],
    github: 'https://github.com/Johnwickx812/systempulse-system-monitor',
    live: 'https://systempulse.streamlit.app/',
    backendUrl: 'https://systempulse-system-monitor.onrender.com',
    image: spDashboardImg,
    gallery: [
      { src: spDashboardImg, label: 'Dashboard Overview' },
      { src: spResourceImg, label: 'Resource Monitoring' },
      { src: spProcessImg, label: 'Process Monitoring' },
      { src: spServiceImg, label: 'Service Monitoring' },
      { src: spAlertImg, label: 'Alert History' },
      { src: spRemoteImg, label: 'Remote Devices & Reports' },
    ],
    highlights: [
      'Non-root systemd user service agent collecting CPU, RAM, disk, network, temperature, and process metrics via psutil',
      'Authenticated FastAPI REST ingestion backend storing historical metrics and threshold alerts in PostgreSQL / SQLite',
      'Schema versioning handled with SQLAlchemy and Alembic migrations plus downloadable CSV reports',
    ],
  },
  {
    id: 'cybersoc',
    number: '02',
    title: 'CyberSoc — Network Traffic Analysis Tool',
    focus: 'Networking & Packet Investigation',
    tagline: 'PCAP inspection, protocol analysis & SOC investigation reporting',
    description: [
      'A network traffic analysis project designed to inspect captured network traffic and understand communication patterns using packet analysis.',
      'The project demonstrates practical networking concepts, packet inspection, protocol analysis and technical investigation using captured traffic.',
    ],
    tech: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Wireshark',
      'TShark',
      'Scapy',
      'PCAP',
      'SQLAlchemy',
      'PostgreSQL',
    ],
    github: 'https://github.com/Johnwickx812/CyberSoc-Network-Traffic-Analysis-Tool',
    live: null,
    image: csOverviewImg,
    gallery: [
      { src: csOverviewImg, label: 'Investigation Overview' },
      { src: csHistoryImg, label: 'Investigation History' },
      { src: csHttpImg, label: 'HTTP Payload Forensics' },
      { src: csHostsImg, label: 'Host Inventory' },
      { src: csConnectionsImg, label: 'Connections Flow' },
      { src: csMitreImg, label: 'MITRE ATT&CK Mapping' },
    ],
    highlights: [
      'Packet capture (PCAP) ingestion and protocol inspection with TShark and Scapy',
      'FastAPI backend with SQLAlchemy persistence and React + TypeScript investigation UI',
      'Structured PDF, CSV, and JSON report exports for investigation findings and IOCs',
    ],
  },
  {
    id: 'medinutri',
    number: '03',
    title: 'MediNutri — AI Food-Drug Interaction and Smart Diet Safety Platform',
    focus: 'Application Support & Full-Stack API',
    tagline: 'FastAPI REST backend · PostgreSQL · React · JWT authentication',
    description: [
      'A full-stack application designed to provide food-drug interaction information and dietary safety assistance.',
      'The application combines a Python FastAPI backend, PostgreSQL database and React-based frontend. It demonstrates backend API development, authentication, database integration and AI-assisted application development.',
    ],
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'REST APIs', 'JWT'],
    github: 'https://github.com/Johnwickx812/MediNutri',
    live: 'https://medinutri.vercel.app',
    image: medinutriImg,
    gallery: [{ src: medinutriImg, label: 'MediNutri Application Preview' }],
    highlights: [
      'Python FastAPI REST endpoints connected to PostgreSQL and a React TypeScript interface',
      'JWT-based authentication flows and structured request/response validation',
      'Built using AI-assisted development workflows with deployment environment configuration',
    ],
  },
  {
    id: 'buildify',
    number: '04',
    title: 'Buildify — Guided Multi-Step Web Application',
    focus: 'Frontend State & Backend Integration',
    tagline: 'Multi-step guided workflow · React · TypeScript · Supabase',
    description: [
      'A web application built around a guided multi-step workflow, using React, TypeScript and Supabase.',
      'The project demonstrates frontend development, application state management and backend data integration.',
    ],
    tech: ['React', 'TypeScript', 'Supabase', 'Vite'],
    github: 'https://github.com/Johnwickx812/Buildify',
    live: 'https://buildify-rust.vercel.app/',
    image: buildifyImg,
    gallery: [{ src: buildifyImg, label: 'Buildify Guided Workflow' }],
    highlights: [
      'Multi-step client workflow managing step state and validation across views',
      'Supabase backend data integration and live Vercel deployment',
    ],
  },
];

export const caseSteps = [
  'Problem',
  'Symptoms',
  'Investigation',
  'Tools',
  'Root Cause',
  'Resolution',
  'Verification',
];

export const cases = [
  {
    number: '01',
    title: 'DNS Resolution Troubleshooting',
    tag: 'Networking · Practice Exercise',
    summary: 'Name lookup fails while IP connectivity may still work.',
    detail: {
      Problem: 'A hostname does not resolve; the user cannot open a site or service by name.',
      Symptoms:
        'Browser “server not found”, nslookup/dig timeouts or NXDOMAIN; other names may still work.',
      Investigation:
        'Confirm IP vs name: ping by IP, then by hostname. Check configured DNS resolver, hosts file, and whether the failure is client-side, resolver, or authoritative.',
      Tools: 'nslookup, dig, ipconfig / ip, ping, browser network errors.',
      'Root Cause':
        'Document the cause observed in the exercise (wrong DNS server, stale cache, hosts entry, or missing record) based on command output.',
      Resolution: 'Correct the DNS setting or record, flush DNS cache, and retry name resolution.',
      Verification: 'Hostname resolves cleanly, the service loads by name, and the finding is documented.',
    },
  },
  {
    number: '02',
    title: 'HTTP 500 and REST API Troubleshooting',
    tag: 'Application · Practice Exercise',
    summary: 'An API call returns HTTP 500 while the client request looks valid.',
    detail: {
      Problem: 'A web application action fails and the REST API returns HTTP 500.',
      Symptoms: 'User-facing error message, status 500 in browser DevTools Network tab, and reproducible failure in Postman.',
      Investigation:
        'Capture request method, endpoint URL, headers, and JSON body. Compare with a working request and inspect backend logs for the matching timestamp.',
      Tools: 'Postman, browser DevTools, FastAPI / application logs, Git commit history.',
      'Root Cause':
        'Identify the unhandled backend exception, missing environment variable, or query failure shown in server logs.',
      Resolution:
        'Fix the failing backend handler or configuration, restart or redeploy the service, and re-test the failing request.',
      Verification: 'The same payload returns an expected 2xx response and the user workflow completes.',
    },
  },
  {
    number: '03',
    title: 'Network Connectivity Investigation',
    tag: 'Networking · Practice Exercise',
    summary: 'Layered checks from the local interface to the remote host.',
    detail: {
      Problem: 'A host or user cannot reach an internal service or external endpoint.',
      Symptoms:
        'Connection timeouts, host unreachable messages, or intermittent packet loss.',
      Investigation:
        'Test layer by layer: local IP/link state, default gateway, DNS lookup, traceroute path, and target TCP port reachability.',
      Tools: 'ping, traceroute / tracert, ip addr / ipconfig, ss / netstat, Wireshark.',
      'Root Cause':
        'Isolate the failing hop or layer (local addressing, gateway, firewall / security group rule, or remote port not listening).',
      Resolution: 'Correct routing, interface configuration, firewall/security group rule, or remote service state.',
      Verification: 'End-to-end connectivity succeeds and packets reach the expected destination port.',
    },
  },
  {
    number: '04',
    title: 'Linux Service and Log Troubleshooting',
    tag: 'Linux · Practice Exercise',
    summary: 'A systemd unit fails to start or stops unexpectedly; logs reveal why.',
    detail: {
      Problem: 'A Linux background service does not start or stops responding.',
      Symptoms: 'Connection refused on service port, inactive/failed systemd unit, or errors in journalctl.',
      Investigation:
        'Inspect unit status, review time-aligned logs, verify configuration syntax, file permissions, and port availability.',
      Tools: 'systemctl, journalctl, /var/log files, ss, ls -l.',
      'Root Cause': 'Pinpoint the exact error line, permission mismatch, or port conflict recorded in journalctl.',
      Resolution: 'Fix configuration syntax or file permissions, reload/restart the unit, and check status.',
      Verification: 'systemctl reports active (running) and the service responds on the expected port.',
    },
  },
  {
    number: '05',
    title: 'Windows Basic Troubleshooting',
    tag: 'Windows · Practice Exercise',
    summary: 'Investigating desktop service, account, or network task failures.',
    detail: {
      Problem: 'A Windows user reports a failed network connection, service error, or sign-in issue.',
      Symptoms: 'Error dialogs, Event Viewer warning/error entries, or failing local network checks.',
      Investigation:
        'Collect exact error text, inspect time-matched Event Viewer logs, check network/DNS configuration, and review Services and user account status.',
      Tools: 'Event Viewer, Services console, ipconfig, ping, Windows account settings.',
      'Root Cause':
        'Record the verified Event Viewer or network/service finding rather than guessing.',
      Resolution: 'Apply the targeted configuration, service restart, or account adjustment.',
      Verification: 'The user task completes normally and the error does not recur on retry.',
    },
  },
  {
    number: '06',
    title: 'Database Connection Troubleshooting',
    tag: 'Database · Practice Exercise',
    summary: 'Application fails to connect or query PostgreSQL in local or cloud environments.',
    detail: {
      Problem: 'A backend service fails on startup or returns errors when attempting to connect to PostgreSQL.',
      Symptoms: 'Connection refused, authentication failed, or timeout errors in application logs.',
      Investigation:
        'Check DATABASE_URL environment variable, verify PostgreSQL service/port 5432 reachability, inspect pg_hba/credentials, and test direct client connectivity.',
      Tools: 'pg_isready, psql, ss / netstat, application logs, environment variable inspection.',
      'Root Cause':
        'Identify whether the failure is due to a stopped database service, wrong host/port/credentials, SSL mode requirement, or firewall/security group block.',
      Resolution: 'Start the database or correct connection string, credentials, SSL parameters, or network access rules.',
      Verification: 'Database connection succeeds, migrations/queries run cleanly, and health checks pass.',
    },
  },
];

export const labs = [
  {
    number: 'LAB 01',
    title: 'Linux Administration',
    status: 'Practice / Project-applied',
    topics: ['Users and groups', 'Permissions', 'systemctl', 'journalctl', 'Service troubleshooting'],
    note: 'Applied systemd user services, permissions, and journalctl diagnostics in SystemPulse on Ubuntu.',
  },
  {
    number: 'LAB 02',
    title: 'AWS Fundamentals',
    status: 'Practice / Ongoing Learning',
    topics: ['EC2', 'S3', 'IAM', 'VPC', 'Security Groups', 'Cloud deployment practice'],
    note: 'Hands-on learning of core AWS compute, storage, access control, and network security concepts.',
  },
  {
    number: 'LAB 03',
    title: 'Networking Fundamentals',
    status: 'Practice / Project-applied',
    topics: ['IP addressing', 'DNS', 'Gateway', 'ping', 'traceroute', 'Wireshark'],
    note: 'Applied packet inspection and protocol troubleshooting concepts in CyberSoc and diagnostic labs.',
  },
  {
    number: 'LAB 04',
    title: 'Application Troubleshooting',
    status: 'Hands-on Practice',
    topics: ['REST APIs', 'Postman', 'HTTP status codes', 'PostgreSQL', 'Logs'],
    note: 'Practiced across FastAPI, PostgreSQL, and React applications built during internship and projects.',
  },
  {
    number: 'LAB 05',
    title: 'Windows Support Fundamentals',
    status: 'Practice / Ongoing Learning',
    topics: ['Event Viewer', 'Services', 'Network troubleshooting', 'User account basics'],
    note: 'Foundational support workflow practice for desktop diagnostics and service checks.',
  },
];

export const guides = [
  {
    title: 'Linux service troubleshooting',
    category: 'Linux',
    outline: 'Inspect unit state, recent journalctl logs, config files, and listening sockets.',
    command: 'systemctl status <service> && journalctl -u <service> -n 50 --no-pager && ss -tulpn',
  },
  {
    title: 'DNS troubleshooting',
    category: 'Networking',
    outline: 'Compare IP vs hostname reachability, query DNS records, and check resolver responses.',
    command: 'nslookup example.com && dig example.com +short',
  },
  {
    title: 'AWS EC2 basic troubleshooting',
    category: 'Cloud / AWS',
    outline: 'Verify SSH/service listening ports, disk space, and system logs inside an Ubuntu instance.',
    command: 'sudo systemctl status ssh && ss -tulpn && df -h',
  },
  {
    title: 'Network connectivity investigation',
    category: 'Networking',
    outline: 'Check local IP configuration, gateway/external ICMP reachability, and hop path.',
    command: 'ip addr && ping -c 4 8.8.8.8 && traceroute 1.1.1.1',
  },
  {
    title: 'REST API troubleshooting',
    category: 'Application',
    outline: 'Verify HTTP method, endpoint URL, headers, status codes, and JSON payload with Postman or curl.',
    command: 'curl -i -X GET https://api.example.com/v1/health -H "Accept: application/json"',
  },
  {
    title: 'PostgreSQL connection troubleshooting',
    category: 'Database',
    outline: 'Check server readiness on port 5432, validate credentials, and test a lightweight query.',
    command: 'pg_isready -h localhost -p 5432 && psql -U postgres -c "SELECT version();"',
  },
  {
    title: 'Windows network troubleshooting',
    category: 'Windows',
    outline: 'Review adapter IP/DNS configuration, flush cache if needed, and trace route to target.',
    command: 'ipconfig /all && ping 8.8.8.8 && tracert 1.1.1.1',
  },
];

export const experiences = [
  {
    type: 'Experience',
    title: 'Freelance Web Application Developer',
    company: 'Independent Projects',
    period: 'January 2025 – June 2025',
    description: [
      'Worked on freelance web application projects, handling application issues, API testing, debugging, and deployment-related tasks.',
      'Reproduced user-reported bugs, inspected REST API requests/responses in Postman, and checked application logs.',
      'Used Git for version control and tracked fixes through deployment verification.',
    ],
  },
  {
    type: 'Internship',
    title: 'Full-Stack Development Intern',
    company: 'Softronics',
    period: 'June 2024 – November 2024',
    description: [
      'Completed a six-month Full-Stack Development internship working with web applications, REST APIs, debugging, and database-related tasks.',
      'Debugged React frontend components, verified API request/response behaviour, and applied fixes.',
      'Integrated APIs with databases and inspected logs when endpoints behaved unexpectedly.',
      'Collaborated with Git branching and pull request workflows.',
    ],
  },
  {
    type: 'Education',
    title: 'Bachelor of Computer Applications (BCA)',
    company: 'Akshaya College of Arts and Science · Bharathiar University',
    period: 'May 2023 – May 2026',
    meta: 'CGPA: 7.6/10',
    description: [
      'Undergraduate computer applications degree covering programming, databases, operating systems, and computer networking.',
      'Debugging competition finalist — Nehru College of Arts & Science.',
    ],
  },
];

export const targetRoles = [
  {
    title: 'Cloud Support Engineer',
    focus: 'AWS EC2, S3, IAM, VPC, Security Groups, Linux diagnostics, and cloud deployment support.',
  },
  {
    title: 'Technical Support Engineer — L1',
    focus: 'Structured issue reproduction, ticket investigation, OS/network checks, and user resolution.',
  },
  {
    title: 'Application Support Engineer',
    focus: 'REST API troubleshooting, log analysis, PostgreSQL queries, and FastAPI/React debugging.',
  },
  {
    title: 'Junior Linux Administrator',
    focus: 'Ubuntu administration, systemd services, journalctl logs, permissions, and shell scripting.',
  },
  {
    title: 'AI-Assisted Full-Stack Developer',
    focus: 'Building practical Python, FastAPI, React, TypeScript, and PostgreSQL applications using AI-assisted workflows.',
  },
];
