import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Cpu,
  Eye,
  Lock,
  Activity,
  FileText,
  Terminal,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Server,
  Search,
  Menu,
  X
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// --- Types ---

interface Reference {
  id: number;
  text: string;
}

interface SectionProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

// --- Data ---

const memoryData = [
  { name: 'Task Manager (Affiché)', value: 24, fill: '#10b981' }, // Emerald-500
  { name: 'Processus Masqués', value: 18, fill: '#ef4444' },    // Red-500
];

const references: Reference[] = [
  { id: 1, text: "windows - Task Manager and Resource Monitor Network Monitoring Disagree - Super User" },
  { id: 2, text: "Troubleshoot issues using Performance Monitor - Windows Server | Microsoft Learn" },
  { id: 3, text: "Microsoft's September 2022 Patch Tuesday Addresses 62 CVEs (CVE-2022-37969) - Blog | Tenable" },
  { id: 4, text: "Known Exploited Vulnerabilities Catalog | CISA" },
  { id: 5, text: "L'analyse forensique de la mémoire dans le cadre ..." },
  { id: 6, text: "Liste d'outils pour l'analyse Forensique" },
  { id: 7, text: "Volatilisons Linux : partie 2 | Connect - Editions Diamond" },
  { id: 8, text: "SANS Digital Forensics and Incident Response Blog | Investigating WMI Attacks | SANS Institute" },
  { id: 9, text: "WMI Forensics | Network Security Ninja" },
  { id: 10, text: "Dette technique et Entropie des Systèmes - Onepoint" },
  { id: 11, text: "Entropie du logiciel : dette technique et complexité accidentelle (Agile France 2017) · GitHub" },
  { id: 12, text: "L'entropie logicielle, pourquoi la dette technique ne fait qu'augmenter ? | Arnaud LEMAIRE" },
  { id: 13, text: "Microsoft corrige une grave faille de Windows suite aux informations de la NSA" },
  { id: 14, text: "BlackLotus contourne le Secure Boot sur un Windows à jour !" },
  { id: 15, text: "Le bootkit BlackLotus contourne le secure boot UEFI de Windows - Le Monde Informatique" },
  { id: 16, text: "BlackLotus, la faille « magique » impossible à patcher qui attaque l'UEFI et Windows" },
  { id: 17, text: "Kaspersky découvre des attaques QakBot exploitant une nouvelle vulnérabilité Windows de type “zero-day”" },
  { id: 18, text: "Qakbot : un coup considérable porté à ce composant majeur de l'arsenal cybercriminel | LeMagIT" },
  { id: 19, text: "Microsoft reconnaît que Windows 11 souffre d'un problème de confiance" },
  { id: 20, text: "Une faille Windows d'avril 2025 réactivée par un ransomware" },
  { id: 21, text: "Qu'est-ce que l'IA pour la cybersécurité ? | Sécurité Microsoft" },
  { id: 24, text: "AI in cybersecurity: enhancing threat detection and defense - Sekoia.io" },
  { id: 25, text: "Détection d'anomalies Détection d'anomalies Résumé" },
  { id: 33, text: "Windows Downdate : une attaque rétrograde la sécurité des PC - Le Monde Informatique" },
  { id: 37, text: "entropie et informatique" },
];

const vulnTableData = [
  {
    element: "Écart RAM",
    desc: "24% affichés vs. 42% réels",
    impact: "Masquage de processus malveillants",
    ref: "Captures, logs [1]",
    severity: "High"
  },
  {
    element: "CVE-2022-37969",
    desc: "Falsification des compteurs de performance",
    impact: "Contournement de la détection",
    ref: "Rapports MS [3]",
    severity: "Critical"
  },
  {
    element: "CVE-2025-64328",
    desc: "Injection commande via CLI React Native",
    impact: "Exécution arbitraire",
    ref: "CVE, Sec. Reports [4]",
    severity: "Critical"
  },
  {
    element: "BlackLotus",
    desc: "Contournement Secure Boot",
    impact: "Persistance Kernel, Anti-BitLocker",
    ref: "ESET, Kaspersky [14-16]",
    severity: "Critical"
  },
  {
    element: "QakBot",
    desc: "Exploitation zero-day",
    impact: "Distribution ransomware",
    ref: "Kaspersky, FBI [17-18]",
    severity: "High"
  }
];

// --- Components ---

const Section: React.FC<SectionProps> = ({ id, title, icon, children }) => (
  <section id={id} className="mb-12 scroll-mt-24">
    <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-2">
      <div className="p-2 bg-slate-800 rounded-lg text-cyan-400">
        {icon}
      </div>
      <h2 className="text-2xl font-bold text-slate-100 tracking-tight">{title}</h2>
    </div>
    <div className="bg-slate-900/50 rounded-xl border border-slate-800/60 p-1">
      {children}
    </div>
  </section>
);

const AlertBox: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-red-500/10 border-l-4 border-red-500 p-4 rounded-r my-4">
    <div className="flex items-center gap-2 text-red-400 font-bold mb-1">
      <AlertTriangle className="w-4 h-4" />
      <span>{title}</span>
    </div>
    <p className="text-slate-300 text-sm leading-relaxed">{children}</p>
  </div>
);

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-cyan-500/50 transition-colors shadow-lg">
    <h3 className="text-lg font-semibold text-cyan-50 mb-3">{title}</h3>
    <div className="text-slate-400 text-sm leading-relaxed space-y-2">
      {children}
    </div>
  </div>
);

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('intro');

  // Simulation of "scanning" effect on load
  const [scanned, setScanned] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setScanned((prev) => (prev < 100 ? prev + 5 : 100));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'intro', label: 'Introduction' },
    { id: 'evidence', label: 'Preuves Techniques' },
    { id: 'patterns', label: 'Dissimulation' },
    { id: 'geo', label: 'Géopolitique' },
    { id: 'mitigation', label: 'Mitigation & IA' },
    { id: 'data', label: 'Données' },
    { id: 'refs', label: 'Références' },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveTab(id);
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full bg-slate-900/90 backdrop-blur-md z-50 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-cyan-500" />
          <span className="font-bold text-slate-100">ForensicReport</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-400 hover:text-white">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-950 rounded text-cyan-400">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-slate-100 text-lg leading-tight">Windows Analysis</h1>
              <p className="text-xs text-slate-500 font-mono">CONFIDENTIAL // TLP:AMBER</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === item.id 
                  ? 'bg-cyan-900/20 text-cyan-400 border-l-2 border-cyan-400' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-slate-800">
           <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
             <span>System Scan</span>
             <span>{scanned}%</span>
           </div>
           <div className="w-full bg-slate-800 rounded-full h-1.5">
             <div 
               className="bg-cyan-500 h-1.5 rounded-full transition-all duration-300" 
               style={{ width: `${scanned}%` }}
             ></div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-6 lg:p-12 pt-20 lg:pt-12 max-w-7xl mx-auto">
        
        {/* Header Hero */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-mono mb-4 border border-red-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            VULNÉRABILITÉS CRITIQUES DÉTECTÉES
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
            Incohérences Systémiques des Outils de Surveillance Windows
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
            Une investigation technique sur les anomalies mathématiques du Task Manager, 
            la corrélation avec les CVEs majeures et l'hypothèse d'une infrastructure de dissimulation délibérée.
          </p>
        </div>

        {/* Intro */}
        <Section id="intro" title="Introduction" icon={<FileText />}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
            <div className="md:col-span-2 text-slate-300 space-y-4">
              <p>
                Les systèmes Windows, fondement des infrastructures mondiales, sont au cœur d'un débat sur la transparence. 
                Des observations techniques révèlent que les outils comme le <strong>Task Manager</strong> et <strong>Resource Monitor</strong> 
                présentent des anomalies récurrentes impossibles à attribuer au hasard.
              </p>
              <p>
                Ce rapport explore l'hypothèse que ces dysfonctionnements sont des caractéristiques délibérées ("features") 
                conçues pour masquer des activités malveillantes ou de surveillance étatique, exploitées par des malwares comme <strong>BlackLotus</strong>.
              </p>
            </div>
            <div className="bg-slate-800 rounded-xl p-6 flex flex-col justify-center border border-slate-700">
               <div className="text-center">
                 <h3 className="text-sm uppercase tracking-wider text-slate-500 font-bold mb-2">Statut de Confiance</h3>
                 <div className="text-4xl font-bold text-red-500 mb-2">COMPROMIS</div>
                 <p className="text-xs text-slate-400">Entropie logicielle critique détectée</p>
               </div>
            </div>
          </div>
        </Section>

        {/* Technical Evidence */}
        <Section id="evidence" title="Preuves Techniques" icon={<Cpu />}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
            
            {/* Chart */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Anomalie Mémoire (Exemple)
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={memoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      label={({name, value}) => `${name}: ${value}%`}
                    >
                      {memoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} stroke="rgba(0,0,0,0)" />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                    />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-center text-slate-400 mt-4 italic">
                Figure 1: Le total réel (42%) dépasse significativement la valeur affichée (24%), un écart mathématiquement injustifiable [1].
              </p>
            </div>

            {/* Text Content */}
            <div className="space-y-4">
              <InfoCard title="Processus Fantômes & Clones">
                <p>
                  Des outils forensiques comme <strong>Volatility</strong> et <strong>Rekall</strong> révèlent des processus invisibles dans le Task Manager mais présents en mémoire.
                </p>
                <p className="mt-2">
                  <span className="text-cyan-400 font-mono">svchost.exe</span> est souvent cloné avec des PID identiques pour masquer l'exfiltration de données ou les communications C&C [5, 6, 7].
                </p>
              </InfoCard>

              <InfoCard title="Corruption des Compteurs">
                <p>
                  Le Performance Monitor ne journalise pas les informations du noyau, limitant la visibilité.
                  La vulnérabilité <strong>CVE-2022-37969</strong> démontre que ces compteurs peuvent être falsifiés par des acteurs malveillants [3].
                </p>
              </InfoCard>
            </div>
          </div>
        </Section>

        {/* Patterns & Dissimulation */}
        <Section id="patterns" title="Mécanismes de Dissimulation" icon={<Lock />}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
            <div className="bg-slate-800 p-6 rounded-lg border-t-4 border-cyan-500">
              <h3 className="font-bold text-lg mb-2 text-white">Opacité WMI</h3>
              <p className="text-slate-400 text-sm">
                WMI est utilisé dans toutes les phases post-exploitation pour exécuter des commandes avec un minimum de journalisation ("Fileless attacks") [8, 9].
              </p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg border-t-4 border-purple-500">
              <h3 className="font-bold text-lg mb-2 text-white">Limites SMBIOS</h3>
              <p className="text-slate-400 text-sm">
                Utilisé pour collecter des infos matérielles et identifier des cibles tout en contournant les logs standards de sécurité.
              </p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg border-t-4 border-orange-500">
              <h3 className="font-bold text-lg mb-2 text-white">Entropie Logicielle</h3>
              <p className="text-slate-400 text-sm">
                L'accumulation de dette technique et de correctifs incomplets crée un environnement complexe favorable à la dissimulation [10, 11].
              </p>
            </div>
          </div>
        </Section>

        {/* Geopolitics */}
        <Section id="geo" title="Implications Géopolitiques" icon={<Server />}>
          <div className="p-6">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-6">
                <h3 className="text-xl font-bold text-white">Surveillance Étatique & Cybercriminalité</h3>
                <p className="text-slate-300">
                  Les anomalies observées sont compatibles avec les techniques documentées de la NSA (PRISM, Tempora) [13]. 
                  L'exploitation de failles comme celles du <strong>Secure Boot</strong> par <strong>BlackLotus</strong> permet une persistance invisible au niveau UEFI [14].
                </p>
                <AlertBox title="Confiance Brisée">
                   Microsoft a reconnu des problèmes de confiance avec Windows 11. La gestion des vulnérabilités manque de réactivité, laissant des acteurs comme QakBot exploiter des failles connues [19, 20].
                </AlertBox>
              </div>
              <div className="flex-1 bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h4 className="text-sm font-bold text-slate-500 uppercase mb-4">Chronologie des Menaces</h4>
                <ul className="space-y-4 border-l-2 border-slate-700 pl-4">
                  <li className="relative">
                    <span className="absolute -left-[21px] top-1 w-3 h-3 bg-red-500 rounded-full"></span>
                    <div className="text-cyan-400 font-mono text-xs">2022</div>
                    <div className="text-white font-bold text-sm">CVE-2022-37969</div>
                    <div className="text-slate-400 text-xs">Manipulation des logs de performance.</div>
                  </li>
                  <li className="relative">
                    <span className="absolute -left-[21px] top-1 w-3 h-3 bg-orange-500 rounded-full"></span>
                    <div className="text-cyan-400 font-mono text-xs">Continu</div>
                    <div className="text-white font-bold text-sm">BlackLotus Bootkit</div>
                    <div className="text-slate-400 text-xs">Contournement Secure Boot.</div>
                  </li>
                  <li className="relative">
                    <span className="absolute -left-[21px] top-1 w-3 h-3 bg-yellow-500 rounded-full"></span>
                    <div className="text-cyan-400 font-mono text-xs">2025</div>
                    <div className="text-white font-bold text-sm">CVE-2025-64328</div>
                    <div className="text-slate-400 text-xs">Injection React Native CLI.</div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* Mitigation */}
        <Section id="mitigation" title="Détection & Mitigation" icon={<Search />}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700">
              <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
                <Terminal className="w-5 h-5" />
                Outils Forensiques
              </h3>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span> 
                  <span><strong>Process Hacker</strong> : Alternative open-source au Task Manager.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span> 
                  <span><strong>Sysmon</strong> : Journalisation avancée des événements système.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span> 
                  <span><strong>Volatility / Rekall</strong> : Analyse de la mémoire vive (RAM) pour trouver les processus cachés.</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700">
              <h3 className="text-lg font-bold text-purple-400 mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Intelligence Artificielle
              </h3>
              <p className="text-slate-300 text-sm mb-4">
                L'IA offre des capacités avancées pour détecter les patterns subtils que les humains manquent.
              </p>
              <div className="bg-slate-950 p-3 rounded font-mono text-xs text-green-400 border border-slate-800">
                {`> Initiating Heuristic Analysis...\n> Detecting Abnormal System Calls...\n> Symbiotic Kernel Monitoring: ACTIVE`}
              </div>
            </div>
          </div>
        </Section>

        {/* Data Table */}
        <Section id="data" title="Tableau Comparatif" icon={<Activity />}>
          <div className="overflow-x-auto p-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-800 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="p-4 border-b border-slate-700">Élément / Vulnérabilité</th>
                  <th className="p-4 border-b border-slate-700">Description</th>
                  <th className="p-4 border-b border-slate-700">Impact</th>
                  <th className="p-4 border-b border-slate-700">Sévérité</th>
                </tr>
              </thead>
              <tbody className="text-sm text-slate-300">
                {vulnTableData.map((row, idx) => (
                  <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-mono font-bold text-cyan-400">{row.element}</td>
                    <td className="p-4">{row.desc}</td>
                    <td className="p-4 text-slate-400">{row.impact}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        row.severity === 'Critical' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                      }`}>
                        {row.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Conclusion */}
        <div className="bg-slate-900 rounded-xl p-8 border border-cyan-900/30 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-cyan-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <h2 className="text-2xl font-bold text-white mb-4 z-10 relative">Conclusion</h2>
          <p className="text-slate-300 leading-relaxed z-10 relative">
            L'analyse symbiotique des incohérences de Windows suggère fortement une architecture conçue pour la dissimulation ("Security through Obscurity" dévoyée). 
            Face à l'entropie croissante et aux menaces persistantes, une vigilance continue utilisant des outils tiers et l'IA est indispensable pour garantir une véritable sécurité.
          </p>
        </div>

        {/* References */}
        <Section id="refs" title="Références & Sources" icon={<Search />}>
          <div className="p-4 h-64 overflow-y-auto bg-slate-950 rounded-lg border border-slate-800 custom-scrollbar">
            <ul className="space-y-2">
              {references.map((ref) => (
                <li key={ref.id} className="text-xs text-slate-500 hover:text-cyan-400 transition-colors flex gap-2">
                  <span className="font-mono text-slate-600">[{ref.id}]</span>
                  <span>{ref.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

      </main>
    </div>
  );
}