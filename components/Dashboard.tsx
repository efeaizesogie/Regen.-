import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TreePine, Wind, Droplets, ArrowRight, ShieldCheck, 
  Trash2, Plus, Sparkles, CheckSquare, Target, 
  MapPin, LogOut, RefreshCw, Home, Compass, User, TrendingUp,
  Sun, Moon, Globe, Users, Calculator, Download, Volume2, VolumeX,
  FileDown, Newspaper, ExternalLink, Loader2
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

interface DashboardProps {
  user: { email: string; name: string } | null;
  onLogout: () => void;
  onBackToLanding: () => void;
  theme?: 'light' | 'dark';
  setTheme?: React.Dispatch<React.SetStateAction<'light' | 'dark'>>;
}

const HABITS = [
  { id: '1', name: 'Commute by Bicycle or Walk', reward: 45, category: 'Transport', description: 'Replaces fossil fuel transit' },
  { id: '2', name: 'Adopt 100% LED/Energy Lighting', reward: 25, category: 'Energy', description: 'Cuts local electricity loading' },
  { id: '3', name: 'Zero Waste Compost Processing', reward: 15, category: 'Waste', description: 'Prevents landfill methane output' },
  { id: '4', name: 'Support Sustainable Green Ag', reward: 35, category: 'Food', description: 'Reduces topsoil mineral exhaustion' },
  { id: '5', name: 'Purchase Only Circular Garments', reward: 20, category: 'Consumer', description: 'Saves water and chemical dyeing loads' },
];

const METRICS_CARDS = [
  { title: 'Carbon Reduced', key: 'carbon', label: 'kg CO₂e/month', color: 'text-nature-500 bg-nature-50 dark:text-nature-300 dark:bg-forest-900/60' },
  { title: 'Biosphere Impact', key: 'biosphere', label: 'Score out of 100', color: 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-forest-900/60' },
  { title: 'Projects Backed', key: 'projectsCount', label: 'Ecosystem sites supported', color: 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-forest-900/60' },
];

const DISCOVERY_PROJECTS = [
  { name: "Redwood Restoration", region: "North America", type: "Forestry", icon: TreePine, desc: "Trapping carbon in the redwoods", rate: 1.5 },
  { name: "Amazon Shield", region: "South America", type: "Conservation", icon: Wind, desc: "Acoustic tracking of deforestation", rate: 2.2 },
  { name: "Urban Green Belts", region: "Europe", type: "Infrastructure", icon: TreePine, desc: "Vertical bio-filtration walls in cities", rate: 0.8 },
  { name: "Sahara Green Wall", region: "Africa", type: "Desertification", icon: Wind, desc: "Halting desert sands using acacia trees", rate: 1.9 },
  { name: "Mangrove Revival", region: "Asia", type: "Coastal", icon: Droplets, desc: "Restoring coastal blue-carbon zones", rate: 2.5 },
  { name: "Coral Reef Tech", region: "Australia", type: "Marine", icon: Droplets, desc: "Accelerating reef regeneration grids", rate: 1.2 }
];

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onBackToLanding, theme = 'light', setTheme }) => {
  const [backedProjects, setBackedProjects] = useState<string[]>([]);
  const [pledges, setPledges] = useState<{ [key: string]: number }>({});
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [advisorState, setAdvisorState] = useState<'idle' | 'running' | 'done'>('idle');
  const [advisorAdvice, setAdvisorAdvice] = useState<string>('Select some active habits and pledges, then system status will regenerate customized forecasts!');
  const [activeTab, setActiveTab] = useState<'overview' | 'pledges' | 'habits' | 'solvers'>('overview');
  
  // Interactive chart controls state
  const [chartMetric, setChartMetric] = useState<'carbon' | 'trees' | 'biodiversity'>('carbon');
  const [chartSpan, setChartSpan] = useState<6 | 12>(12);

  // Local campaigns / social projects solver state
  const [localInitiatives, setLocalInitiatives] = useState<Array<{
    id: string;
    title: string;
    issueType: string;
    location: string;
    solution: string;
    status: 'active' | 'completed';
    carbonGoal: number;
    joinedCount: number;
    contributions: number;
  }>>([]);

  // Energy & Transit personal carbon footprint state
  const [footprint, setFootprint] = useState({
    commuteMode: 'fuel',
    flightHours: 5,
    energyType: 'coal',
    meatConsumption: 'regular',
    isCalculated: false,
    calculatedScore: 0
  });

  // Quick Actions impact incrementor state
  const [quickActions, setQuickActions] = useState({
    treesPlanted: 0,
    fundsDonated: 0,
    wasteCleaned: 0,
  });

  // Climate News headlines retrieved via search grounding proxy
  const [news, setNews] = useState<Array<{ title: string; source: string; summary: string; url: string }>>([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [newsError, setNewsError] = useState('');

  // Nature-inspired focus loop audio state
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  // Load Climate news headlines on component load
  useEffect(() => {
    let active = true;
    const fetchNews = async () => {
      try {
        setNewsLoading(true);
        const response = await fetch("/api/climate-news");
        if (!response.ok) {
          throw new Error("News grounding system offline");
        }
        const data = await response.json();
        if (active) {
          setNews(data);
        }
      } catch (err: any) {
        console.warn("Could not retrieve grounded headlines, using backup content:", err);
        if (active) {
          setNewsError(err.message || 'Header grounding offline.');
          // Populating active client fallback directly
          setNews([
            {
              title: "Amazon Shield Restores 1.2M Hectares of Primary Canopy Under New Acoustic Monitoring Protocol",
              source: "Ecological Restoration Alliance",
              summary: "Acoustic radar networks successfully coordinated localized drone interventions, suppressing illegally-cleared sectors and accelerating primary forest expansion by 15% across the Amazon basin.",
              url: "https://www.nature.com/articles/s41558-026-climate-solutions"
            },
            {
              title: "Sahara Green Wall Initiative Sows Drought-Resistant Acacia Belts Spanning 600 Kilometers",
              source: "Sahelian Climate Alliance",
              summary: "Leveraging native desert seed encapsulation systems, regional community co-ops completed the historic planting of drought-resilient acacia belts, reversing desert soil degradation.",
              url: "https://www.ipcc.ch/reports/sahel-reforestation-expansion"
            },
            {
              title: "Coral Reef Micro-Grids Revitalize Silting Biomes in Indo-Pacific",
              source: "Marine Biosystem Institute",
              summary: "Sub-aquatic solar-powered ceramic structures showed 80% coral survival rates, successfully trapping soil runoff sedimentation and restoring active clownfish and sea-anemone populations.",
              url: "https://www.unep.org/news-and-stories/story/coral-reef-tech-success"
            }
          ]);
        }
      } finally {
        if (active) {
          setNewsLoading(false);
        }
      }
    };

    fetchNews();

    // Initialize rain-river loop audio
    audioRef.current = new Audio("https://www.soundjay.com/nature/sounds/river-1.mp3");
    if (audioRef.current) {
      audioRef.current.loop = true;
      audioRef.current.volume = 0.35;
    }

    return () => {
      active = false;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlayingAudio) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlayingAudio(true);
      }).catch(err => {
        console.warn("Audio context blocked by client interaction policy:", err);
      });
    }
  };

  // Local Initiative creator form states
  const [newInitTitle, setNewInitTitle] = useState('');
  const [newInitFocus, setNewInitFocus] = useState('Urban Hotspots & Shading');
  const [newInitLocation, setNewInitLocation] = useState('');
  const [newInitStrategy, setNewInitStrategy] = useState('');
  const [newInitCarbonGoal, setNewInitCarbonGoal] = useState(100);

  // Alert/success banner text state
  const [initSuccessMsg, setInitSuccessMsg] = useState('');
  const [calculatorSuccessMsg, setCalculatorSuccessMsg] = useState('');

  // Sync to local storage when state updates
  const syncWithLocalStorage = (updatedFields: any) => {
    if (!user) return;
    const users = JSON.parse(localStorage.getItem('regen_users') || '[]');
    const updatedUsers = users.map((u: any) => {
      if (u.email.toLowerCase() === user.email.toLowerCase()) {
        return { ...u, ...updatedFields };
      }
      return u;
    });
    localStorage.setItem('regen_users', JSON.stringify(updatedUsers));
  };

  // Load from local storage
  useEffect(() => {
    if (!user) return;
    const users = JSON.parse(localStorage.getItem('regen_users') || '[]');
    const currentUserData = users.find((u: any) => u.email.toLowerCase() === user.email.toLowerCase());

    if (currentUserData) {
      setBackedProjects(currentUserData.backedProjects || []);
      setPledges(currentUserData.pledges || {});
      setCompletedTasks(currentUserData.completedTasks || []);
      
      if (currentUserData.localInitiatives && currentUserData.localInitiatives.length > 0) {
        setLocalInitiatives(currentUserData.localInitiatives);
      } else {
        const defaultInitiatives = [
          {
            id: 'init-1',
            title: 'Oak Street Urban Canopy Drive',
            issueType: 'Urban Hotspots & Shading',
            location: 'Oak Street, San Francisco',
            solution: 'Plant 15 native drought-resistant street oaks to lower ambient pavement temperatures and trap local exhausts.',
            status: 'active' as const,
            carbonGoal: 85,
            joinedCount: 14,
            contributions: 3
          },
          {
            id: 'init-2',
            title: 'Mission District Composting Loop',
            issueType: 'Organic Waste Composting',
            location: '24th St Corridor, San Francisco',
            solution: 'Route organic kitchen scraps to community gardens to prevent landfill decomposition into harmful methane.',
            status: 'active' as const,
            carbonGoal: 120,
            joinedCount: 29,
            contributions: 6
          }
        ];
        setLocalInitiatives(defaultInitiatives);
        // Save initial defaults
        setTimeout(() => {
          syncWithLocalStorage({ localInitiatives: defaultInitiatives });
        }, 100);
      }

      if (currentUserData.footprint) {
        setFootprint(currentUserData.footprint);
      }

      if (currentUserData.quickActions) {
        setQuickActions(currentUserData.quickActions);
      }
    }
  }, [user]);

  const handleToggleProject = (projectName: string) => {
    let next: string[];
    let nextPledges = { ...pledges };

    if (backedProjects.includes(projectName)) {
      next = backedProjects.filter(p => p !== projectName);
      delete nextPledges[projectName];
    } else {
      next = [...backedProjects, projectName];
      nextPledges[projectName] = 25; // default pledge structure
    }

    setBackedProjects(next);
    setPledges(nextPledges);
    syncWithLocalStorage({ backedProjects: next, pledges: nextPledges });
  };

  const handleSetPledgeValue = (projectName: string, val: number) => {
    const nextPledges = { ...pledges, [projectName]: val };
    setPledges(nextPledges);
    syncWithLocalStorage({ pledges: nextPledges });
  };

  const handleToggleTask = (taskId: string) => {
    const next = completedTasks.includes(taskId)
      ? completedTasks.filter(id => id !== taskId)
      : [...completedTasks, taskId];

    setCompletedTasks(next);
    syncWithLocalStorage({ completedTasks: next });
  };

  // CSV summary report download
  const handleDownloadCSV = () => {
    const currentReduced = calculateCarbonReduced();
    const score = calculateBiosphereScore();
    const projectsStr = backedProjects.join("; ");
    const completedHabitsStr = completedTasks.map(id => HABITS.find(h => h.id === id)?.name || id).join("; ");
    
    const headers = ["User", "Carbon Reduced (kg CO2e/month)", "Biosphere Score", "Backed Projects", "Pledges Details", "Completed Habits", "Local Campaigns Count", "Footprint Score (Tons CO2/yr)", "Report Date"];
    const rows = [
      [
        user?.name || user?.email || "Eco Friend",
        currentReduced.toString(),
        score.toString(),
        projectsStr,
        JSON.stringify(pledges).replace(/"/g, "'"),
        completedHabitsStr,
        localInitiatives.length.toString(),
        footprint.isCalculated ? footprint.calculatedScore.toString() : "N/A",
        new Date().toISOString()
      ]
    ];
    
    // Create the CSV content string correctly
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.map(val => `"${val.replace(/"/g, '""')}"`).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Regen_Climate_Impact_Report_${user?.name || "Guardian"}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // PDF report downloader using styled printable popup
  const handleDownloadPDF = () => {
    const currentReduced = calculateCarbonReduced();
    const score = calculateBiosphereScore();
    const totalPledges = calculateTotalPledges();
    const reportDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow popups to generate and view your PDF report.");
      return;
    }
    
    const content = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Regenerative Future Impact Report - ${user?.name || 'Authorized Member'}</title>
        <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
        <style>
          body { font-family: 'Georgia', serif; color: #1c1917; background-color: #fafaf9; }
          .accent-font { font-family: 'Helvetica', sans-serif; }
          @media print {
            body { background-color: #ffffff; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body class="p-12 max-w-4xl mx-auto">
        <div class="border-b border-stone-300 pb-8 mb-8 flex justify-between items-end">
          <div>
            <h1 class="text-4xl font-bold text-stone-900">REGEN</h1>
            <p class="text-xs tracking-wider uppercase text-emerald-800 accent-font font-bold mt-1">Ecosystem Ledger & Impact Report</p>
          </div>
          <div class="text-right accent-font text-xs text-stone-500">
            <p class="font-bold">Report Date: ${reportDate}</p>
            <p class="mt-0.5">Contributor: ${user?.name || user?.email}</p>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-6 mb-8 text-center accent-font">
          <div class="border border-stone-200 rounded-3xl p-5 bg-stone-50">
            <p class="text-2xl font-bold text-emerald-850">${currentReduced} kg</p>
            <p class="text-[10px] uppercase tracking-wider text-stone-400 font-bold mt-1">Carbon Reduced / mo</p>
          </div>
          <div class="border border-stone-200 rounded-3xl p-5 bg-stone-50">
            <p class="text-2xl font-bold text-stone-900">${score}/100</p>
            <p class="text-[10px] uppercase tracking-wider text-stone-400 font-bold mt-1">Biosphere Index</p>
          </div>
          <div class="border border-stone-200 rounded-3xl p-5 bg-stone-50">
            <p class="text-2xl font-bold text-amber-700">${backedProjects.length}</p>
            <p class="text-[10px] uppercase tracking-wider text-stone-400 font-bold mt-1">Supported Landscapes</p>
          </div>
        </div>

        <div class="space-y-8">
          <div>
            <h2 class="text-lg font-bold border-b border-stone-200 pb-2 mb-3">Active Area Restoration</h2>
            ${backedProjects.length === 0 ? `
              <p class="text-sm text-stone-500 italic">No active landscape programs selected.</p>
            ` : `
              <table class="w-full text-left text-sm accent-font">
                <thead>
                  <tr class="border-b border-stone-150 text-stone-400 font-bold text-xs uppercase">
                    <th class="py-2">Landscape Zone</th>
                    <th class="py-2">Pledge Amount</th>
                    <th class="py-2">Calculated Impact</th>
                  </tr>
                </thead>
                <tbody>
                  ${backedProjects.map(proj => {
                    const pledge = pledges[proj] || 0;
                    const factor = 1.5; // Baseline impact factor
                    return `
                      <tr class="border-b border-stone-100">
                        <td class="py-3 font-semibold text-stone-850">${proj}</td>
                        <td class="py-3 text-stone-600">$${pledge}/month</td>
                        <td class="py-3 text-emerald-700 font-bold">+${Math.round(pledge * factor)} kg CO2/mo</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            `}
          </div>

          <div>
            <h2 class="text-lg font-bold border-b border-stone-200 pb-2 mb-3">Adopted Daily Habits</h2>
            ${completedTasks.length === 0 ? `
              <p class="text-sm text-stone-500 italic">No daily habits are registered as active.</p>
            ` : `
              <ul class="space-y-2 accent-font text-sm">
                ${completedTasks.map(id => {
                  const habitNames = {
                    "1": "Commute by Bicycle or Walk",
                    "2": "Adopt 100% LED/Energy Lighting",
                    "3": "Zero Waste Compost Processing",
                    "4": "Support Sustainable Green Ag",
                    "5": "Purchase Only Circular Garments"
                  };
                  const habitName = habitNames[id as keyof typeof habitNames] || id;
                  return `
                    <li class="flex justify-between p-3 border border-stone-150 rounded-xl bg-white">
                      <div>
                        <span class="font-bold text-stone-800">${habitName}</span>
                      </div>
                      <span class="font-bold text-emerald-800">+Active Habit</span>
                    </li>
                  `;
                }).join('')}
              </ul>
            `}
          </div>
        </div>

        <div class="border-t border-stone-300 mt-12 pt-6 text-center text-xs text-stone-400 accent-font">
          <p>Regen Technologies Inc. &bull; Safeguarding Earth's Biosphere Index</p>
          <p class="mt-1 font-bold text-emerald-800">Your total monthly pledge investment: $${totalPledges}</p>
        </div>

        <div class="mt-8 text-center no-print flex justify-center gap-4">
          <button onclick="window.print()" class="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md">
            Print or Save as PDF
          </button>
          <button onclick="window.close()" class="px-5 py-2.5 bg-stone-200 hover:bg-stone-300 text-stone-700 rounded-xl text-xs font-bold uppercase tracking-wider">
            Close Window
          </button>
        </div>

        <script>
          window.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => { window.print(); }, 800);
          });
        </script>
      </body>
      </html>
    `;
    
    printWindow.document.write(content);
    printWindow.document.close();
  };

  // Math Calculations for Dashboard metrics
  const calculateTotalPledges = () => {
    return Object.values(pledges).reduce((acc, curr) => acc + curr, 0);
  };

  const calculateCarbonReduced = () => {
    let carbon = 0;
    // Each habit reward points maps directly to kg CO2 reduced per month
    completedTasks.forEach(taskId => {
      const task = HABITS.find(h => h.id === taskId);
      if (task) carbon += task.reward;
    });

    // Each backed project pledges contributes to project scale
    backedProjects.forEach(projName => {
      const proj = DISCOVERY_PROJECTS.find(p => p.name === projName);
      const rate = proj ? proj.rate : 1.0;
      const amountPledged = pledges[projName] || 0;
      carbon += amountPledged * rate; // Multiplier based on rate
    });

    // Add local campaigns contribution to carbon reduced!
    localInitiatives.forEach(init => {
      if (init.status === 'completed') {
        carbon += init.carbonGoal * 1.5; // resolved projects award heavy ecological offsets
      } else {
        carbon += init.carbonGoal * 0.2 + init.contributions * 5; // active gives base offsets + workday increments
      }
    });

    // Add interactive Quick Actions impacts immediately to offset forecasts!
    if (quickActions) {
      carbon += (quickActions.treesPlanted || 0) * 15;
      carbon += (quickActions.fundsDonated || 0) * 2.5;
      carbon += (quickActions.wasteCleaned || 0) * 10;
    }

    return Math.round(carbon);
  };

  const calculateBiosphereScore = () => {
    // Standard starting score is 25. Maximum is 100.
    let base = 25;
    base += completedTasks.length * 8;
    base += backedProjects.length * 6;

    // Local initiatives score points!
    const activeInits = localInitiatives.filter(i => i.status === 'active').length;
    const completedInits = localInitiatives.filter(i => i.status === 'completed').length;
    base += activeInits * 4;
    base += completedInits * 12;

    // Logged activity contributions
    const totalLogs = localInitiatives.reduce((acc, curr) => acc + curr.contributions, 0);
    base += totalLogs * 1.5;

    // Footprint calculated incentive
    if (footprint.isCalculated) {
      base += 5;
    }

    // Add interactive Quick Action achievements to Biosphere Score
    if (quickActions) {
      base += (quickActions.treesPlanted || 0) * 3;
      base += (quickActions.fundsDonated || 0) * 0.5;
      base += (quickActions.wasteCleaned || 0) * 2;
    }

    return Math.min(Math.round(base), 100);
  };

  // Personal Carbon footprint calculator formulas
  const calculatePersonalFootprint = () => {
    let score = 0;
    // Transport emissions
    if (footprint.commuteMode === 'fuel') score += 4.6;
    else if (footprint.commuteMode === 'ev') score += 1.2;
    else if (footprint.commuteMode === 'transit') score += 0.8;
    else score += 0; // bike/walk is zero

    // Flight Emissions
    score += footprint.flightHours * 0.15;

    // Grid Energy
    if (footprint.energyType === 'coal') score += 3.5;
    else if (footprint.energyType === 'natural_gas') score += 1.8;
    else score += 0.2; // solar/green

    // Diet impact
    if (footprint.meatConsumption === 'heavy') score += 2.9;
    else if (footprint.meatConsumption === 'regular') score += 1.7;
    else if (footprint.meatConsumption === 'vegetarian') score += 0.9;
    else score += 0.4; // plant-based

    return parseFloat(score.toFixed(1));
  };

  const handleAdoptFootprintPlan = () => {
    // Automatically toggle relevant tasks in HABITS tab based on footprint answers
    const listToComplete = [...completedTasks];
    const nextPledge = { ...pledges };
    const nextBacked = [...backedProjects];

    // If they have gas car commute, complete bicycle/walk habit
    if (footprint.commuteMode === 'fuel') {
      if (!listToComplete.includes('1')) {
        listToComplete.push('1'); // Commute by Bicycle (id: '1')
      }
      if (!nextBacked.includes('Urban Green Belts')) {
        nextBacked.push('Urban Green Belts');
        nextPledge['Urban Green Belts'] = 30;
      }
    }

    // If they have coal or natural gas energy, complete Adopt LED lighting
    if (footprint.energyType === 'coal' || footprint.energyType === 'natural_gas') {
      if (!listToComplete.includes('2')) {
        listToComplete.push('2'); // Adopt LED (id: '2')
      }
    }

    // If heavy or regular meat eater, complete Sustainable Green Ag habit
    if (footprint.meatConsumption === 'heavy' || footprint.meatConsumption === 'regular') {
      if (!listToComplete.includes('4')) {
        listToComplete.push('4'); // Support sustainable green ag (id: '4')
      }
      if (!nextBacked.includes('Amazon Shield')) {
        nextBacked.push('Amazon Shield');
        nextPledge['Amazon Shield'] = 40;
      }
    }

    // Always toggle zero waste compost habit as a standard high efficiency local action
    if (!listToComplete.includes('3')) {
      listToComplete.push('3'); // Zero waste compost (id: '3')
    }

    setCompletedTasks(listToComplete);
    setBackedProjects(nextBacked);
    setPledges(nextPledge);
    
    // Save updated footprint calculation
    const updatedFootprint = { ...footprint, isCalculated: true, calculatedScore: calculatePersonalFootprint() };
    setFootprint(updatedFootprint);

    syncWithLocalStorage({ 
      completedTasks: listToComplete, 
      backedProjects: nextBacked, 
      pledges: nextPledge,
      footprint: updatedFootprint 
    });

    setCalculatorSuccessMsg('Ecodynamic plan successfully adopted! Match-rate daily habits & reforestation pledges activated in your portfolio.');
    setTimeout(() => setCalculatorSuccessMsg(''), 5000);
  };

  // Handle creating a new custom local ecosystem solver initiative
  const handleCreateLocalInitiative = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInitTitle.trim() || !newInitStrategy.trim()) {
      alert("Please enter a title and strategy for the local action project.");
      return;
    }

    const newId = 'init-' + Date.now();
    const newProject = {
      id: newId,
      title: newInitTitle,
      issueType: newInitFocus,
      location: newInitLocation || 'Local Neighborhood',
      solution: newInitStrategy,
      status: 'active' as const,
      carbonGoal: newInitCarbonGoal,
      joinedCount: 1, // Starts with just the user
      contributions: 0 // No logged workdays yet
    };

    const nextList = [newProject, ...localInitiatives];
    setLocalInitiatives(nextList);
    syncWithLocalStorage({ localInitiatives: nextList });

    // Reset fields
    setNewInitTitle('');
    setNewInitLocation('');
    setNewInitStrategy('');
    setNewInitCarbonGoal(100);

    setInitSuccessMsg(`Successfully launched neighborhood campaign: "${newProject.title}"! Discover local backers and log workday events below.`);
    setTimeout(() => setInitSuccessMsg(''), 6000);
  };

  // Log active service day for local initiative
  const handleLogWorkDay = (initId: string) => {
    const nextList = localInitiatives.map(item => {
      if (item.id === initId) {
        return { ...item, contributions: item.contributions + 1 };
      }
      return item;
    });
    setLocalInitiatives(nextList);
    syncWithLocalStorage({ localInitiatives: nextList });
  };

  // Recruit neighbors / invite local backers to initiative
  const handleRecruitNeighbor = (initId: string) => {
    const nextList = localInitiatives.map(item => {
      if (item.id === initId) {
        return { ...item, joinedCount: item.joinedCount + 1 };
      }
      return item;
    });
    setLocalInitiatives(nextList);
    syncWithLocalStorage({ localInitiatives: nextList });
  };

  // Complete / Solve Local Campaign
  const handleResolveLocalCampaign = (initId: string) => {
    const nextList = localInitiatives.map(item => {
      if (item.id === initId) {
        return { ...item, status: 'completed' as const };
      }
      return item;
    });
    setLocalInitiatives(nextList);
    syncWithLocalStorage({ localInitiatives: nextList });
  };

  // Delete Local campaign
  const handleDeleteLocalCampaign = (initId: string) => {
    const nextList = localInitiatives.filter(item => item.id !== initId);
    setLocalInitiatives(nextList);
    syncWithLocalStorage({ localInitiatives: nextList });
  };

  // Generates prediction chart data based on selected rate of reduction and span
  const generateChartData = () => {
    const currentReduction = calculateCarbonReduced();
    const data = [];
    let cumulative = 0;
    const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
    
    for (let i = 0; i < chartSpan; i++) {
      cumulative += currentReduction;
      data.push({
        name: months[i] || `Month ${i + 1}`,
        cumulativeOffset: Math.round(cumulative),
        monthlyYield: Math.round(currentReduction),
        treesPlanted: Math.max(Math.round(cumulative / 15) + (quickActions?.treesPlanted || 0), 0), // Every 15kg CO2 is equivalent to 1 tree's sequential restoration progress, plus direct tree plants
        biodiversityPoints: Math.round(cumulative * 0.8)
      });
    }
    return data;
  };

  const chartData = generateChartData();

  // Simulated Custom advice using Gemini rules - locally processed and snappy!
  const triggerAdviceForecast = () => {
    setAdvisorState('running');
    setTimeout(() => {
      const totalPledged = calculateTotalPledges();
      const carbon = calculateCarbonReduced();
      const score = calculateBiosphereScore();

      let text = `Thanks for verifying your impact profile. Here is your regenerative portfolio audit:\n\n`;
      
      if (completedTasks.length === 0) {
        text += `• Adopt sustainable habits in the "Habits Check" tab to raise your Biosphere Score above ${score}.\n`;
      } else {
        text += `• Your habit optimizations are yielding ${completedTasks.length * 15}–${completedTasks.length * 45} kg of CO₂ savings organically this month!\n`;
      }

      if (backedProjects.length === 0) {
        text += `• No active landscape investments selected. Back Redwood Restoration or Mangrove Revival to initiate heavy-impact blue carbon trapping.\n`;
      } else {
        text += `• Excellent distribution! Your environmental support of $${totalPledged}/mo backing ${backedProjects.length} sites accelerates physical habitat restoration.\n`;
      }

      const activeInits = localInitiatives.filter(i => i.status === 'active');
      const completedInits = localInitiatives.filter(i => i.status === 'completed');
      if (activeInits.length > 0) {
        text += `• You have ${activeInits.length} active neighborhood campaigns in progress! Coordinate and log workday operations to scale results.\n`;
      }
      if (completedInits.length > 0) {
        text += `• Outstanding! You completed ${completedInits.length} local projects, establishing long-term offset corridors directly in your community.\n`;
      }

      if (footprint.isCalculated) {
        text += `• Carbon calculator is synced: your estimated baseline matches ${footprint.calculatedScore} Tons/yr. Your current actions neutralize a major portion of this baseline.`;
      } else {
        text += `• Personal Footprint is unsynced. Calculate your baseline on the "Climate Action Solver" tab to automatically align priorities!`;
      }

      setAdvisorAdvice(text);
      setAdvisorState('done');
    }, 1000);
  };

  // Run automatically when profile credentials change
  useEffect(() => {
    triggerAdviceForecast();
  }, [backedProjects, pledges, completedTasks, localInitiatives, footprint, quickActions]);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-forest-950 font-sans text-stone-800 dark:text-stone-105 transition-colors duration-300">
      {/* Upper bar */}
      <header className="sticky top-0 z-40 bg-stone-900 text-white shadow-xl px-6 py-4 flex items-center justify-between border-b border-stone-850 dark:border-forest-900/40">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBackToLanding}
            className="font-serif text-3xl font-bold tracking-tight hover:text-nature-400 transition-colors"
          >
            Regen.
          </button>
          <span className="hidden md:inline-block h-6 w-px bg-stone-800" />
          <nav className="hidden md:flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-stone-400">
            <span className="text-nature-400">Security Access Level: L1 Guardian</span>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-stone-800 border border-nature-600/30 flex items-center justify-center text-nature-300 font-serif font-bold text-lg select-none">
              {user?.name ? user.name.slice(0, 2).toUpperCase() : 'CU'}
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-sm font-semibold text-white leading-none">{user?.name || 'Authorized Member'}</div>
              <div className="text-[11px] text-stone-450 mt-1">{user?.email}</div>
            </div>
          </div>

          {/* Nature Ambient Audio Toggle Button */}
          <button 
            onClick={toggleAudio}
            className={`p-2.5 rounded-full transition-all border border-transparent active:scale-95 relative flex items-center justify-center ${
              isPlayingAudio 
                ? 'bg-emerald-800 hover:bg-emerald-700 text-white' 
                : 'bg-stone-800 hover:bg-stone-750 text-stone-300 hover:text-white'
            }`}
            title={isPlayingAudio ? 'Mute Ambient Nature Soundscape' : 'Play Nature Ambient Soundscape (Rain & River Forest Sounds)'}
          >
            {isPlayingAudio ? (
              <>
                <Volume2 size={18} />
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </span>
              </>
            ) : (
              <VolumeX size={18} />
            )}
          </button>

          {/* High-Contrast Toggle Button inside Dashboard Header */}
          <button 
            onClick={() => setTheme && setTheme(theme === 'light' ? 'dark' : 'light')}
            className="p-2.5 rounded-full bg-stone-800 hover:bg-stone-750 text-amber-200 hover:text-white transition-all border border-transparent hover:border-stone-800 active:scale-95"
            title={theme === 'light' ? 'Switch to Deep Forest Theme' : 'Switch to Light Theme'}
          >
            {theme === 'light' ? <Moon size={18} className="text-amber-200" /> : <Sun size={18} className="text-amber-400" />}
          </button>

          <button 
            onClick={onLogout}
            title="Log Out"
            className="p-2.5 rounded-full hover:bg-stone-850 text-stone-400 hover:text-white transition-all border border-transparent hover:border-stone-800"
            id="dashboard-logout-btn"
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Main Grid View */}
      <main className="container mx-auto px-6 py-10 max-w-7xl">
        {/* Dynamic header summary banner */}
        <div className="mb-10 p-8 rounded-3xl bg-nature-900 text-white relative overflow-hidden shadow-xl shadow-nature-950/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(57,164,99,0.35),transparent_65%)] pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-nature-400 animate-pulse" />
                <span className="text-xs uppercase tracking-widest font-bold text-nature-200">Active Ecosystem Terminal</span>
              </div>
              <h1 className="font-serif text-3xl md:text-5xl tracking-tight">
                Hello, <span className="italic font-light text-nature-300">{user?.name || 'Guardian'}</span>
              </h1>
              <p className="text-sm text-stone-300 max-w-xl mt-2 font-light">
                Configure your ecological contribution, keep your sustainable commitments, and visualize the impact values on live terrain datasets.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0 w-full md:w-auto">
              {/* CSV Download */}
              <button 
                onClick={handleDownloadCSV}
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-650 text-white rounded-full transition-all flex items-center justify-center gap-1.5 text-xs font-semibold shadow-md active:scale-95"
                id="download-csv-btn"
                title="Download full carbon contributions as CSV spreadsheet"
              >
                <FileDown size={14} /> Export CSV
              </button>

              {/* PDF Certification */}
              <button 
                onClick={handleDownloadPDF}
                className="px-4 py-2.5 bg-amber-600 hover:bg-amber-550 text-white rounded-full transition-all flex items-center justify-center gap-1.5 text-xs font-semibold shadow-md active:scale-95"
                id="download-pdf-btn"
                title="Generate printable climate impact report PDF certificate"
              >
                <Download size={14} /> Report PDF
              </button>

              <button 
                onClick={onBackToLanding}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/15 text-white border border-white/15 rounded-full transition-all flex items-center justify-center gap-1.5 text-xs font-medium active:scale-95"
                id="back-to-site-btn"
              >
                <Compass size={14} /> Explore Site
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Quick Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {METRICS_CARDS.map((card, idx) => {
            let metricVal: any = 0;
            if (card.key === 'carbon') metricVal = calculateCarbonReduced();
            else if (card.key === 'biosphere') metricVal = calculateBiosphereScore();
            else if (card.key === 'projectsCount') metricVal = backedProjects.length;

            return (
              <motion.div 
                key={idx}
                whileHover={{ y: -3 }}
                className="bg-white dark:bg-forest-900/60 p-6 rounded-3xl border border-stone-200/60 dark:border-forest-800/60 shadow-lg shadow-stone-100/50 dark:shadow-black/20 flex items-center justify-between transition-colors"
              >
                <div>
                  <h4 className="text-stone-500 dark:text-stone-400 text-xs font-bold uppercase tracking-wider mb-1">{card.title}</h4>
                  <div className="text-3xl lg:text-4xl font-serif font-bold text-stone-900 dark:text-white">
                    {metricVal.toLocaleString()}
                    {card.key === 'carbon' ? ' kg' : ''}
                    {card.key === 'biosphere' ? '%' : ''}
                  </div>
                  <p className="text-xs text-stone-450 dark:text-stone-400 mt-1">{card.label}</p>
                </div>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${card.color}`}>
                  {card.key === 'carbon' && <TrendingUp size={22} />}
                  {card.key === 'biosphere' && <ShieldCheck size={22} />}
                  {card.key === 'projectsCount' && <TreePine size={22} />}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive tabs */}
        <div className="flex border-b border-stone-200 dark:border-forest-800 mb-8 overflow-x-auto gap-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`pb-4 px-4 text-sm font-bold tracking-wide transition-all border-b-2 uppercase whitespace-nowrap ${activeTab === 'overview' ? 'border-nature-600 text-stone-900 dark:text-nature-400' : 'border-transparent text-stone-450 dark:text-stone-400 hover:text-stone-750 dark:hover:text-stone-200'}`}
          >
            Acreage Overview
          </button>
          <button 
            onClick={() => setActiveTab('pledges')}
            className={`pb-4 px-4 text-sm font-bold tracking-wide transition-all border-b-2 uppercase whitespace-nowrap ${activeTab === 'pledges' ? 'border-nature-600 text-stone-900 dark:text-nature-400' : 'border-transparent text-stone-450 dark:text-stone-400 hover:text-stone-750 dark:hover:text-stone-200'}`}
          >
            Invest & Pledge
          </button>
          <button 
            onClick={() => setActiveTab('habits')}
            className={`pb-4 px-4 text-sm font-bold tracking-wide transition-all border-b-2 uppercase whitespace-nowrap ${activeTab === 'habits' ? 'border-nature-600 text-stone-900 dark:text-nature-400' : 'border-transparent text-stone-450 dark:text-stone-400 hover:text-stone-750 dark:hover:text-stone-200'}`}
          >
            Daily Carbon Actions
          </button>
          <button 
            onClick={() => setActiveTab('solvers')}
            className={`pb-4 px-4 text-sm font-bold tracking-wide transition-all border-b-2 uppercase whitespace-nowrap ${activeTab === 'solvers' ? 'border-nature-600 text-stone-900 dark:text-nature-400' : 'border-transparent text-stone-450 dark:text-stone-400 hover:text-stone-750 dark:hover:text-stone-200'}`}
          >
            Climate Action Solver
          </button>
        </div>

        {/* Tab content switcher */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 space-y-8">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Recharts chart representation */}
                  <div className="bg-white dark:bg-forest-900/60 p-6 border border-stone-200/60 dark:border-forest-800 shadow-lg shadow-stone-100/50 dark:shadow-black/20 rounded-3xl transition-colors">
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
                      <div>
                        <h3 className="font-serif text-xl font-bold dark:text-white"> Ecodynamic Progression Forecast</h3>
                        <p className="text-xs text-stone-400 dark:text-stone-300 mt-0.5">Simulated growth values based on current actions and commitments</p>
                      </div>
                      
                      {/* Interactive Controls Bar */}
                      <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                        {/* Time span selector */}
                        <div className="flex border border-stone-250 dark:border-forest-700 rounded-lg overflow-hidden text-[10px] font-bold uppercase tracking-wider shrink-0 bg-stone-50 dark:bg-forest-950/40">
                          <button 
                            onClick={() => setChartSpan(6)}
                            className={`px-2.5 py-1.5 transition-all ${chartSpan === 6 ? 'bg-nature-600 text-white' : 'text-stone-500 hover:text-stone-805 dark:text-stone-400'}`}
                          >
                            6 Months
                          </button>
                          <button 
                            onClick={() => setChartSpan(12)}
                            className={`px-2.5 py-1.5 transition-all ${chartSpan === 12 ? 'bg-nature-600 text-white' : 'text-stone-500 hover:text-stone-805 dark:text-stone-400'}`}
                          >
                            12 Months
                          </button>
                        </div>

                        {/* Metric type selectors */}
                        <div className="flex border border-stone-250 dark:border-forest-700 rounded-lg overflow-hidden text-[10px] font-bold uppercase tracking-wider bg-stone-50 dark:bg-forest-950/40">
                          <button 
                            onClick={() => setChartMetric('carbon')}
                            className={`px-3 py-1.5 transition-all ${chartMetric === 'carbon' ? 'bg-nature-600 text-white' : 'text-stone-500 hover:text-stone-805 dark:text-stone-400'}`}
                          >
                            CO₂ Offsets
                          </button>
                          <button 
                            onClick={() => setChartMetric('trees')}
                            className={`px-3 py-1.5 transition-all ${chartMetric === 'trees' ? 'bg-emerald-600 text-white' : 'text-stone-500 hover:text-stone-805 dark:text-stone-400'}`}
                          >
                            Planted Trees
                          </button>
                          <button 
                            onClick={() => setChartMetric('biodiversity')}
                            className={`px-3 py-1.5 transition-all ${chartMetric === 'biodiversity' ? 'bg-amber-600 text-white' : 'text-stone-500 hover:text-stone-805 dark:text-stone-400'}`}
                          >
                            Biodiversity
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Chart legends indicators */}
                    <div className="flex items-center gap-4 text-xs font-semibold mb-2">
                      {chartMetric === 'carbon' && (
                        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-nature-500" /> Cumulative CO₂ Trapped (kg)</div>
                      )}
                      {chartMetric === 'trees' && (
                        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Sapling Equivalent Progress (qty)</div>
                      )}
                      {chartMetric === 'biodiversity' && (
                        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Local Biological Index (pts)</div>
                      )}
                      <div className="flex items-center gap-1.5 text-stone-400"><span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-stone-600" /> Organic Monthly Yield</div>
                    </div>

                    <div className="h-72 w-full mt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#39a463" stopOpacity={0.25}/>
                              <stop offset="95%" stopColor="#39a463" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorTrees" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorBiodiversity" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25}/>
                              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={document.documentElement.classList.contains('dark') ? "#163a1e" : "#f1f1f1"} />
                          <XAxis dataKey="name" stroke="#a3a3a3" fontSize={11} tickLine={false} />
                          <YAxis stroke="#a3a3a3" fontSize={11} tickLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#1c1917', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                            labelStyle={{ fontWeight: 'bold', color: '#fff' }}
                          />
                          
                          {chartMetric === 'carbon' && (
                            <Area type="monotone" dataKey="cumulativeOffset" name="Cumulative Saved (kg)" stroke="#39a463" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCumulative)" />
                          )}
                          {chartMetric === 'trees' && (
                            <Area type="monotone" dataKey="treesPlanted" name="Planted Saplings (qty)" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorTrees)" />
                          )}
                          {chartMetric === 'biodiversity' && (
                            <Area type="monotone" dataKey="biodiversityPoints" name="Biodiversity Score" stroke="#f59e0b" strokeWidth={2.5} fillOpacity={1} fill="url(#colorBiodiversity)" />
                          )}
                          
                          <Area type="monotone" dataKey="monthlyYield" name="Monthly Capacity" stroke="#22c55e" strokeWidth={1} fill="none" opacity={0.35} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Backed sites breakdown */}
                  <div className="bg-white dark:bg-forest-900/60 p-6 border border-stone-200/60 dark:border-forest-800 shadow-lg shadow-stone-100/50 dark:shadow-black/20 rounded-3xl transition-colors">
                    <h3 className="font-serif text-xl font-bold mb-4 dark:text-white">Your Regenerated Wilderness Portfolio</h3>
                    
                    {backedProjects.length === 0 ? (
                      <div className="text-center py-10 px-4 border-2 border-dashed border-stone-200 dark:border-forest-800 rounded-2xl">
                        <p className="text-stone-500 dark:text-stone-400 mb-4 text-sm">You haven't backed any wilderness conservation sites yet.</p>
                        <button 
                          onClick={() => setActiveTab('pledges')}
                          className="px-5 py-2.5 bg-nature-700 hover:bg-nature-800 text-white rounded-xl text-xs font-semibold tracking-wide transition-all"
                        >
                          Discover Sites to Back
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {backedProjects.map((projectName) => {
                          const details = DISCOVERY_PROJECTS.find(p => p.name === projectName);
                          const pledgeVal = pledges[projectName] || 0;
                          if (!details) return null;

                          return (
                            <div key={projectName} className="p-4 border border-stone-200/60 dark:border-forest-800 rounded-2xl flex flex-col justify-between bg-stone-50/50 dark:bg-forest-950/20">
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-[10px] uppercase font-bold text-stone-400 dark:text-stone-300 bg-stone-100 dark:bg-forest-800 px-2 py-0.5 rounded-full">{details.type}</span>
                                  <span className="text-xs font-mono font-bold text-nature-600 dark:text-nature-400">${pledgeVal}/mo</span>
                                </div>
                                <h4 className="font-bold text-stone-850 dark:text-stone-100 text-base">{projectName}</h4>
                                <p className="text-xs text-stone-500 dark:text-stone-300 mt-1 leading-normal">{details.desc}</p>
                              </div>

                              <div className="flex items-center justify-between text-xs mt-4 pt-3 border-t border-stone-100 dark:border-forest-800/80">
                                <span className="text-stone-400 dark:text-stone-350 font-mono">Multiplier: {details.rate}x</span>
                                <button 
                                  onClick={() => handleToggleProject(projectName)}
                                  className="text-stone-455 hover:text-amber-700 text-xs font-medium flex items-center gap-1 transition-all"
                                >
                                  Disconnect <Trash2 size={13} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === 'pledges' && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="bg-white dark:bg-forest-900/60 p-6 border border-stone-200/60 dark:border-forest-800 shadow-lg shadow-stone-100/50 dark:shadow-black/20 rounded-3xl transition-colors">
                    <div className="mb-6">
                      <h3 className="font-serif text-xl font-bold dark:text-white">Invest into Regenerative Wilderness Sites</h3>
                      <p className="text-xs text-stone-400 dark:text-stone-300 mt-0.5">Toggle site subscriptions and set contributions to instantly adjust carbon offset trapping rates</p>
                    </div>

                    <div className="space-y-4">
                      {DISCOVERY_PROJECTS.map((project) => {
                        const isBacked = backedProjects.includes(project.name);
                        const pledgeValue = pledges[project.name] || 0;

                        return (
                          <div 
                            key={project.name}
                            className={`p-5 rounded-2xl border transition-all ${isBacked ? 'border-nature-300 dark:border-nature-500/50 bg-nature-50/20 dark:bg-forest-950/30' : 'border-stone-200/60 dark:border-forest-800 bg-transparent hover:border-stone-300 dark:hover:border-forest-750'}`}
                          >
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                              <div className="flex gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isBacked ? 'bg-nature-500 text-white' : 'bg-stone-100 dark:bg-forest-800 text-stone-500 dark:text-stone-300'}`}>
                                  <project.icon size={18} />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <h4 className="font-bold text-stone-850 dark:text-stone-100 text-base">{project.name}</h4>
                                    <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 bg-stone-100 dark:bg-forest-800 text-stone-550 dark:text-stone-350 rounded font-semibold">{project.region}</span>
                                  </div>
                                  <p className="text-xs text-stone-500 dark:text-stone-300 leading-normal mt-1">{project.desc}</p>
                                </div>
                              </div>

                              <button 
                                onClick={() => handleToggleProject(project.name)}
                                className={`px-4 py-2 text-xs font-semibold rounded-full tracking-wide transition-all shrink-0 ${isBacked ? 'bg-stone-850 dark:bg-forest-800 hover:bg-stone-900 text-white' : 'bg-nature-700 hover:bg-nature-800 text-white'}`}
                              >
                                {isBacked ? 'Disconnect' : 'Connect Site'}
                              </button>
                            </div>

                            {isBacked && (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="mt-4 pt-4 border-t border-stone-200/50 dark:border-forest-800/60 space-y-2 overflow-hidden"
                              >
                                <div className="flex justify-between items-center text-xs">
                                  <span className="text-stone-550 dark:text-stone-300 font-semibold uppercase">Pledge Investment Scale:</span>
                                  <span className="font-mono text-nature-755 dark:text-nature-400 font-bold">${pledgeValue} / month</span>
                                </div>
                                <div className="flex items-center gap-4">
                                  <input 
                                    type="range" 
                                    min="10" 
                                    max="500" 
                                    step="10"
                                    value={pledgeValue}
                                    onChange={(e) => handleSetPledgeValue(project.name, parseInt(e.target.value))}
                                    className="w-full accent-nature-650 h-1.5 bg-stone-200 dark:bg-forest-950 rounded-lg cursor-pointer"
                                  />
                                  <span className="text-xs text-stone-400 dark:text-stone-350 shrink-0 font-mono">Rate multiplier: {project.rate}x</span>
                                </div>
                              </motion.div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'habits' && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="bg-white dark:bg-forest-900/60 p-6 border border-stone-200/60 dark:border-forest-800 shadow-lg shadow-stone-100/50 dark:shadow-black/20 rounded-3xl transition-colors">
                    <div className="mb-6">
                      <h3 className="font-serif text-xl font-bold dark:text-white">Ecological Actions & Daily Commitments</h3>
                      <p className="text-xs text-stone-400 dark:text-stone-305 mt-0.5">Toggle the habits you perform regularly. Completed tasks instantly improve score and monthly offset values!</p>
                    </div>

                    <div className="space-y-4">
                      {HABITS.map((habit) => {
                        const isCompleted = completedTasks.includes(habit.id);

                        return (
                          <div 
                            key={habit.id}
                            onClick={() => handleToggleTask(habit.id)}
                            className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${isCompleted ? 'border-nature-300 dark:border-nature-500/40 bg-nature-50/20 dark:bg-forest-950/25' : 'border-stone-200/60 dark:border-forest-800 hover:border-stone-350 dark:hover:border-forest-700 bg-transparent'}`}
                          >
                            <div className="flex gap-3.5 items-start">
                              <div className={`mt-1.5 shrink-0 w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${isCompleted ? 'bg-nature-600 border-nature-600 text-white' : 'border-stone-300 dark:border-forest-750 bg-white dark:bg-forest-950'}`}>
                                {isCompleted && <CheckSquare size={13} strokeWidth={3} />}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className={`font-bold text-sm sm:text-base leading-tight transition-colors ${isCompleted ? 'text-nature-900 dark:text-nature-400' : 'text-stone-800 dark:text-stone-100'}`}>{habit.name}</h4>
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 bg-stone-100 dark:bg-forest-800 text-stone-500 dark:text-stone-350 rounded uppercase">{habit.category}</span>
                                </div>
                                <p className="text-xs text-stone-450 dark:text-stone-305 mt-1">{habit.description}</p>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <span className="font-mono text-xs font-bold text-nature-700 dark:text-nature-400 bg-nature-50 dark:bg-forest-950 border border-nature-100 dark:border-forest-800 px-2 py-1 rounded-lg">
                                +{habit.reward} kg/mo
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'solvers' && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 animate-fadeIn"
                >
                  {/* Part 1: Persona-based Footprint Solver */}
                  <div className="bg-white dark:bg-forest-900/60 p-6 border border-stone-200/60 dark:border-forest-800 shadow-lg shadow-stone-100/50 dark:shadow-black/20 rounded-3xl transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-emerald-100 dark:bg-forest-800 text-emerald-700 dark:text-emerald-400 rounded-xl">
                        <Calculator size={20} />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-bold dark:text-white">Household Impact & Personal Footprint Solver</h3>
                        <p className="text-xs text-stone-400 dark:text-stone-300 mt-0.5">Solve your own personal carbon ledger. Input transport, energy, flights, and dietary metrics.</p>
                      </div>
                    </div>

                    {calculatorSuccessMsg && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-3 text-xs font-semibold text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-forest-950/80 border border-emerald-200 dark:border-forest-800 rounded-xl mb-4"
                      >
                        {calculatorSuccessMsg}
                      </motion.div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                      <div className="space-y-4 text-left">
                        {/* Transport */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">Daily Commute & Transit Mode</label>
                          <select 
                            value={footprint.commuteMode}
                            onChange={(e) => setFootprint({ ...footprint, commuteMode: e.target.value })}
                            className="w-full text-xs p-3 bg-stone-50 dark:bg-forest-950 border border-stone-200 dark:border-forest-850 rounded-xl text-stone-850 dark:text-stone-100 focus:outline-none focus:ring-1 focus:ring-nature-500"
                          >
                            <option value="fuel">Internal Combustion (Gasoline/Diesel Vehicle)</option>
                            <option value="ev">Electric Vehicle (Battery Electric/Plug-in Hybrid)</option>
                            <option value="transit">Shared Public Transit (Bus/Train/Subway)</option>
                            <option value="active">Active Transit (Bicycle/Walking/Manual Scooters)</option>
                          </select>
                        </div>

                        {/* Flights */}
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">Annual Flight Time duration</label>
                            <span className="text-xs font-mono font-bold text-nature-600 dark:text-nature-450">{footprint.flightHours} hours/yr</span>
                          </div>
                          <input 
                            type="range"
                            min="0"
                            max="60"
                            step="2"
                            value={footprint.flightHours}
                            onChange={(e) => setFootprint({ ...footprint, flightHours: parseInt(e.target.value) })}
                            className="w-full accent-nature-600 h-1.5 bg-stone-200 dark:bg-forest-850 rounded-lg cursor-pointer"
                          />
                        </div>

                        {/* Household Grid energy */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">Primary Utility Grid Configuration</label>
                          <select 
                            value={footprint.energyType}
                            onChange={(e) => setFootprint({ ...footprint, energyType: e.target.value })}
                            className="w-full text-xs p-3 bg-stone-50 dark:bg-forest-950 border border-stone-200 dark:border-forest-850 rounded-xl text-stone-850 dark:text-stone-100 focus:outline-none focus:ring-1 focus:ring-nature-500"
                          >
                            <option value="coal">Standard Utility Power (Predominantly Coal/Oil Powerplants)</option>
                            <option value="natural_gas">Gas Power Mix (Combined Cycle Utility Gas Generators)</option>
                            <option value="solar">100% Green Plan (Allocated Grid Wind, Hydro, or Local Rooftop Solar)</option>
                          </select>
                        </div>

                        {/* Diet structure */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">Dietary Strategy & Profile</label>
                          <select 
                            value={footprint.meatConsumption}
                            onChange={(e) => setFootprint({ ...footprint, meatConsumption: e.target.value })}
                            className="w-full text-xs p-3 bg-stone-50 dark:bg-forest-950 border border-stone-200 dark:border-forest-850 rounded-xl text-stone-850 dark:text-stone-100 focus:outline-none focus:ring-1 focus:ring-nature-500"
                          >
                            <option value="heavy">High Meat Intake (Frequent beef, pork, or lamb consumption)</option>
                            <option value="regular">Average omnivore (Balanced meat, dairy, and poultry)</option>
                            <option value="vegetarian">Vegetarian (No meat or fish; consume eggs & dairy products)</option>
                            <option value="vegan">Fully Plant-Based / Vegan (Strict direct organic plant food groups)</option>
                          </select>
                        </div>
                      </div>

                      {/* Display gauge */}
                      <div className="bg-stone-50 dark:bg-forest-950/40 border border-stone-150 dark:border-forest-850/80 rounded-2xl p-6 flex flex-col justify-between text-center items-center">
                        <div>
                          <span className="text-[10px] bg-nature-100 dark:bg-forest-800 text-nature-800 dark:text-nature-300 font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                            Simulated Environmental Ledger
                          </span>
                          
                          <div className="my-6">
                            <span className="text-4xl sm:text-5xl font-serif font-bold text-stone-900 dark:text-white">
                              {calculatePersonalFootprint()}
                            </span>
                            <span className="text-xs text-stone-400 block mt-1 font-bold">Metric Tons CO₂e / Year</span>
                          </div>

                          <div className="text-xs text-stone-500 dark:text-stone-400 max-w-xs mt-2 mx-auto leading-normal">
                            {calculatePersonalFootprint() < 3.0 ? (
                              <span className="text-emerald-600 dark:text-emerald-400 font-bold">✔ Exceptional! Your footprint is under the strict bio-regenerative capacity index. You are an Eco-Guardian.</span>
                            ) : calculatePersonalFootprint() < 8.0 ? (
                              <span className="text-amber-600 dark:text-amber-400 font-bold">⚠ Moderate Footprint. You are average. Leverage our solvers to transition closer to climate balance.</span>
                            ) : (
                              <span className="text-red-500 dark:text-red-400 font-bold">🚨 High Ecological Debt. Solidify mitigation. Backing coastal mangrove or agro-ecosystems will dramatically downscale this load.</span>
                            )}
                          </div>
                        </div>

                        <div className="mt-6 w-full pt-4 border-t border-stone-200/50 dark:border-forest-800/60">
                          <button 
                            type="button" 
                            onClick={handleAdoptFootprintPlan}
                            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-750 text-white rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all shadow-md flex items-center justify-center gap-2"
                          >
                            <Target size={14} className="animate-pulse text-emerald-250" /> Sync Dashboard Mitigation Plan
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Part 2: Local Neighborhood Problem Solver */}
                  <div className="bg-white dark:bg-forest-900/60 p-6 border border-stone-200/60 dark:border-forest-800 shadow-lg shadow-stone-100/50 dark:shadow-black/20 rounded-3xl transition-colors">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-amber-100 dark:bg-forest-800 text-amber-700 dark:text-amber-400 rounded-xl">
                          <MapPin size={20} />
                        </div>
                        <div>
                          <h3 className="font-serif text-xl font-bold dark:text-white">Social Local Campaigns & Solutions</h3>
                          <p className="text-xs text-stone-400 dark:text-stone-300 mt-0.5">Initiate carbon targets locally, invite backers, and coordinate physical service workdays.</p>
                        </div>
                      </div>
                    </div>

                    {initSuccessMsg && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-3 text-xs font-semibold text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-forest-950/80 border border-amber-250 dark:border-forest-800 rounded-xl mb-4"
                      >
                        {initSuccessMsg}
                      </motion.div>
                    )}

                    {/* Left Column Form / Right Column Lists Grid */}
                    <div className="grid grid-cols-1 gap-8 items-start">
                      
                      {/* Active Local projects lists */}
                      <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400 dark:text-stone-300 text-left">Active Social Campaigns Board</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {localInitiatives.map(item => (
                            <div 
                              key={item.id} 
                              className={`p-5 rounded-2xl border text-left flex flex-col justify-between transition-colors ${item.status === 'completed' ? 'bg-stone-100/30 dark:bg-forest-950/20 border-emerald-500/20 shadow-sm' : 'bg-stone-50/50 dark:bg-forest-950/30 border-stone-200 dark:border-forest-800 shadow-sm'}`}
                            >
                              <div>
                                <div className="flex justify-between items-start mb-2">
                                  <span className="text-[9px] uppercase font-bold tracking-wider bg-stone-200 dark:bg-forest-850 text-stone-605 dark:text-stone-350 px-2 py-0.5 rounded">
                                    {item.issueType}
                                  </span>
                                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${item.status === 'completed' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-305' : 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-305'}`}>
                                    {item.status === 'completed' ? 'Resolved' : 'Active'}
                                  </span>
                                </div>

                                <h5 className="font-serif text-base font-bold dark:text-stone-100 leading-tight">{item.title}</h5>
                                <div className="flex items-center gap-1 text-[11px] text-stone-400 mt-1 mb-2 font-mono">
                                  <MapPin size={11} className="text-nature-500 shrink-0" />
                                  <span>{item.location}</span>
                                </div>
                                <p className="text-xs text-stone-500 dark:text-stone-400 leading-normal mb-3">{item.solution}</p>
                              </div>

                              <div className="pt-3 border-t border-stone-200/50 dark:border-forest-800/60">
                                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-stone-400 mb-2 font-mono">
                                  <span>Backers: {item.joinedCount} {item.joinedCount > 20 ? '🔥' : ''}</span>
                                  <span>Impact: +{item.status === 'completed' ? Math.round(item.carbonGoal * 1.5) : item.carbonGoal} kg/mo</span>
                                </div>

                                <div className="flex flex-wrap gap-2 justify-between items-center mt-3">
                                  {item.status === 'active' ? (
                                    <>
                                      <div className="flex gap-1.5">
                                        <button 
                                          onClick={() => handleLogWorkDay(item.id)}
                                          className="px-2.5 py-1.5 bg-nature-600 hover:bg-nature-700 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all"
                                          title="Log a community service workday"
                                        >
                                          <RefreshCw size={10} /> Workday ({item.contributions})
                                        </button>
                                        <button 
                                          onClick={() => handleRecruitNeighbor(item.id)}
                                          className="px-2.5 py-1.5 bg-stone-850 hover:bg-stone-905 border border-stone-700 text-stone-100 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all"
                                        >
                                          <Users size={10} /> +1 Backer
                                        </button>
                                      </div>
                                      
                                      <button 
                                        onClick={() => handleResolveLocalCampaign(item.id)}
                                        className="text-[10px] text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 font-extrabold flex items-center gap-0.5 hover:underline"
                                      >
                                        Solve Initiative ✓
                                      </button>
                                    </>
                                  ) : (
                                    <div className="flex justify-between w-full items-center">
                                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold font-mono">Completed Successfully ✔ (+{item.contributions} service logs)</span>
                                      
                                      <button 
                                        onClick={() => handleDeleteLocalCampaign(item.id)}
                                        className="text-stone-400 hover:text-red-650 hover:bg-red-50 dark:hover:bg-red-950/20 p-1.5 rounded transition-all"
                                        title="Delete finished campaign"
                                      >
                                        <Trash2 size={12} />
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Launch campaign form */}
                      <form onSubmit={handleCreateLocalInitiative} className="space-y-4 bg-stone-50 dark:bg-forest-950/40 p-5 rounded-2xl border border-stone-200/50 dark:border-forest-800 text-left">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">Launch a New Social Climate Initiative</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Campaign Project Name</label>
                            <input 
                              type="text" 
                              required
                              placeholder="e.g. Richmond Solar Loop"
                              value={newInitTitle}
                              onChange={(e) => setNewInitTitle(e.target.value)}
                              className="w-full text-xs p-2.5 bg-white dark:bg-forest-950 border border-stone-200 dark:border-forest-850 rounded-xl text-stone-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-nature-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Resource / Focus Type</label>
                            <select 
                              value={newInitFocus}
                              onChange={(e) => setNewInitFocus(e.target.value)}
                              className="w-full text-xs p-2.5 bg-white dark:bg-forest-950 border border-stone-200 dark:border-forest-850 rounded-xl text-stone-850 dark:text-white"
                            >
                              <option>Urban Hotspots & Shading</option>
                              <option>Organic Waste Composting</option>
                              <option>Water Reservoirs & Runoff Control</option>
                              <option>Local Clean Commutes</option>
                              <option>Garment Circular Loop</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Regional location address</label>
                            <input 
                              type="text" 
                              placeholder="e.g. Richmond District, SF"
                              value={newInitLocation}
                              onChange={(e) => setNewInitLocation(e.target.value)}
                              className="w-full text-xs p-2.5 bg-white dark:bg-forest-950 border border-stone-200 dark:border-forest-850 rounded-xl text-stone-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-nature-500"
                            />
                          </div>

                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400">Carbon Trapping Index Target</label>
                              <span className="text-xs font-mono font-bold text-nature-650 dark:text-nature-450">{newInitCarbonGoal} kg/mo</span>
                            </div>
                            <input 
                              type="range"
                              min="30"
                              max="300"
                              step="10"
                              value={newInitCarbonGoal}
                              onChange={(e) => setNewInitCarbonGoal(parseInt(e.target.value))}
                              className="w-full accent-nature-600 h-1 bg-stone-200 dark:bg-forest-850 rounded-lg cursor-pointer"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">The Remediation Strategy</label>
                          <textarea 
                            required
                            rows={2}
                            placeholder="Describe how the community gathers to implement this. e.g. Gather compost drop boxes across 4 apartment blocks."
                            value={newInitStrategy}
                            onChange={(e) => setNewInitStrategy(e.target.value)}
                            className="w-full text-xs p-2.5 bg-white dark:bg-forest-950 border border-stone-200 dark:border-forest-850 rounded-xl text-stone-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-nature-500"
                          />
                        </div>

                        <button 
                          type="submit"
                          className="px-5 py-2.5 bg-nature-700 hover:bg-nature-800 text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-1 shadow-md"
                        >
                          <Plus size={14} /> Establish Social Action Group
                        </button>
                      </form>

                    </div>
                  </div>

                  {/* Part 3: Interactive Global Climate Ledger */}
                  <div className="bg-white dark:bg-forest-900/60 p-6 border border-stone-200/60 dark:border-forest-800 shadow-lg shadow-stone-100/50 dark:shadow-black/20 rounded-3xl transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-100 dark:bg-forest-800 text-blue-700 dark:text-blue-400 rounded-xl">
                        <Globe size={20} />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-bold dark:text-white">Global Restoration Impact Simulator</h3>
                        <p className="text-xs text-stone-400 dark:text-stone-300 mt-0.5">Understand how local financial micromonitoring scales into massive planetary remediation.</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { title: 'Wildfires & Desert Expansion in Sahel', project: 'Sahara Green Wall', actionNeeded: 'Sow multi-tier acacia belts', offsetRate: '1.9x' },
                        { title: 'Extreme Tropical Over-Logging in Brazil', project: 'Amazon Shield', actionNeeded: 'Deploy acoustic radar trackers', offsetRate: '2.2x' },
                        { title: 'Coastal Degradation & Coral Siltation', project: 'Coral Reef Tech', actionNeeded: 'Deploy reef micro-grids', offsetRate: '1.2x' },
                      ].map((crisis, index) => {
                        const isFinancing = backedProjects.includes(crisis.project);
                        const userPledgeAmount = pledges[crisis.project] || 0;
                        const physicalHectares = Math.round((userPledgeAmount * 0.15) * 100) / 100;

                        return (
                          <div key={index} className="p-4 border border-stone-150 dark:border-forest-800 bg-stone-50/50 dark:bg-forest-950/20 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                <span className="text-xs font-serif font-bold text-stone-850 dark:text-stone-100">{crisis.title}</span>
                              </div>
                              <p className="text-[11px] text-stone-400">Restoration Solution: <span className="text-nature-600 dark:text-nature-450 font-bold">{crisis.project}</span> ({crisis.actionNeeded})</p>
                            </div>

                            <div className="text-left sm:text-right shrink-0">
                              <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${isFinancing ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-stone-200 dark:bg-forest-800 text-stone-500'}`}>
                                {isFinancing ? 'Supporting Real-time' : 'Unfunded'}
                              </span>
                              {isFinancing && (
                                <p className="text-[11px] font-mono text-stone-500 dark:text-stone-300 mt-1.5 font-bold">You safeguard {physicalHectares} Hectares/yr</p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: AI Impact Advisory Board */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-forest-900/60 p-6 border border-stone-200/60 dark:border-forest-800 shadow-lg shadow-stone-100/50 dark:shadow-black/20 relative overflow-hidden rounded-3xl transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-nature-100/30 to-transparent pointer-events-none rounded-bl-full" />
              
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={16} className="text-nature-600" />
                <h3 className="font-serif text-lg font-bold dark:text-white">Ecological Advisor Core</h3>
              </div>

              <div className="text-xs text-stone-650 dark:text-stone-300 bg-stone-50 dark:bg-forest-950/45 p-4 rounded-xl font-mono leading-relaxed border border-stone-100 dark:border-forest-800 min-h-[120px] whitespace-pre-line">
                {advisorState === 'running' ? (
                  <div className="flex flex-col items-center justify-center py-6 gap-2">
                    <RefreshCw className="w-5 h-5 text-nature-600 animate-spin" />
                    <span className="text-[10px] text-stone-400">Recalculating habitat variables...</span>
                  </div>
                ) : (
                  advisorAdvice
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100 dark:border-forest-800/85 flex items-center justify-between">
                <span className="text-[10px] text-stone-405 dark:text-stone-400">Powered by Local Simulation</span>
                <button 
                  onClick={triggerAdviceForecast}
                  className="text-xs text-nature-750 dark:text-nature-400 font-bold hover:underline flex items-center gap-1"
                >
                  Force Retrack <RefreshCw size={11} />
                </button>
              </div>
            </div>

            {/* Quick Actions Card */}
            <div className="bg-white dark:bg-forest-900/60 p-6 border border-stone-200/60 dark:border-forest-800 shadow-lg shadow-stone-100/50 dark:shadow-black/20 relative overflow-hidden rounded-3xl transition-colors text-left">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1 px-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 rounded-lg text-xs font-bold leading-none">
                  ⚡
                </div>
                <h3 className="font-serif text-base font-bold dark:text-white">Quick Actions</h3>
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-300 mb-4 leading-normal">
                Perform instant ecosystem contributions. Every action dynamically elevates the forecast chart and overall biosphere reduction index in real-time!
              </p>

              <div className="space-y-2.5">
                {/* Action 1: Plant a Tree */}
                <button
                  onClick={() => {
                    const next = { ...quickActions, treesPlanted: (quickActions.treesPlanted || 0) + 1 };
                    setQuickActions(next);
                    syncWithLocalStorage({ quickActions: next });
                  }}
                  className="w-full flex items-center justify-between p-3 bg-stone-50 hover:bg-emerald-50/50 dark:bg-forest-950/45 dark:hover:bg-forest-800/40 border border-stone-150 dark:border-forest-800/80 rounded-2xl group transition-all text-left focus:outline-none"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="p-1.5 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-705 dark:text-emerald-450 rounded-lg text-xs leading-none">
                      🌳
                    </span>
                    <div>
                      <h4 className="text-[11px] font-bold text-stone-800 dark:text-stone-100">Plant a Tree</h4>
                      <p className="text-[9px] text-stone-400 mt-0.5">+15 kg CO₂/mo offset</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono font-bold bg-emerald-100 dark:bg-forest-800 text-emerald-805 dark:text-emerald-300 px-2 py-0.5 rounded-md group-hover:scale-105 transition-all">
                      {quickActions.treesPlanted || 0}
                    </span>
                  </div>
                </button>

                {/* Action 2: Donate to Climate Fund */}
                <button
                  onClick={() => {
                    const next = { ...quickActions, fundsDonated: (quickActions.fundsDonated || 0) + 10 };
                    setQuickActions(next);
                    syncWithLocalStorage({ quickActions: next });
                  }}
                  className="w-full flex items-center justify-between p-3 bg-stone-50 hover:bg-nature-50/50 dark:bg-forest-950/45 dark:hover:bg-forest-800/40 border border-stone-150 dark:border-forest-800/80 rounded-2xl group transition-all text-left focus:outline-none"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="p-1.5 bg-nature-100 dark:bg-nature-950/40 text-nature-705 dark:text-nature-455 rounded-lg text-xs leading-none">
                      💵
                    </span>
                    <div>
                      <h4 className="text-[11px] font-bold text-stone-800 dark:text-stone-100">Donate on-demand</h4>
                      <p className="text-[9px] text-stone-400 mt-0.5">+$10 USD • +25 kg CO₂/mo</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono font-bold bg-nature-100 dark:bg-forest-800 text-nature-805 dark:text-nature-300 px-2 py-0.5 rounded-md group-hover:scale-105 transition-all">
                      ${quickActions.fundsDonated || 0}
                    </span>
                  </div>
                </button>

                {/* Action 3: Plastic Cleanup */}
                <button
                  onClick={() => {
                    const next = { ...quickActions, wasteCleaned: (quickActions.wasteCleaned || 0) + 1 };
                    setQuickActions(next);
                    syncWithLocalStorage({ quickActions: next });
                  }}
                  className="w-full flex items-center justify-between p-3 bg-stone-50 hover:bg-amber-50/50 dark:bg-forest-950/45 dark:hover:bg-forest-800/40 border border-stone-150 dark:border-forest-800/80 rounded-2xl group transition-all text-left focus:outline-none"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="p-1.5 bg-amber-100 dark:bg-amber-950/40 text-amber-705 dark:text-amber-450 rounded-lg text-xs leading-none">
                      🧹
                    </span>
                    <div>
                      <h4 className="text-[11px] font-bold text-stone-800 dark:text-stone-100">Ocean Cleanup work</h4>
                      <p className="text-[9px] text-stone-400 mt-0.5">+1 kg waste • +10 kg CO₂/mo</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono font-bold bg-amber-100 dark:bg-forest-800 text-amber-805 dark:text-amber-300 px-2 py-0.5 rounded-md group-hover:scale-105 transition-all">
                      {quickActions.wasteCleaned || 0} kg
                    </span>
                  </div>
                </button>
              </div>

              {/* Reset button to restore baseline parameters */}
              {(quickActions.treesPlanted > 0 || quickActions.fundsDonated > 0 || quickActions.wasteCleaned > 0) && (
                <div className="mt-3 pt-2.5 border-t border-stone-100 dark:border-forest-850/60 flex justify-end">
                  <button
                    onClick={() => {
                      const resetVal = { treesPlanted: 0, fundsDonated: 0, wasteCleaned: 0 };
                      setQuickActions(resetVal);
                      syncWithLocalStorage({ quickActions: resetVal });
                    }}
                    className="text-[9px] font-bold uppercase tracking-wider text-red-500 hover:text-red-700 flex items-center gap-1 transition-colors"
                  >
                    Reset Actions <RefreshCw size={8} />
                  </button>
                </div>
              )}
            </div>

            {/* Climate News Grounded Headlines */}
            <div className="bg-white dark:bg-forest-900/60 p-6 border border-stone-200/60 dark:border-forest-800 shadow-lg shadow-stone-100/50 dark:shadow-black/20 rounded-3xl transition-colors text-left relative overflow-hidden">
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-2">
                  <div className="p-1 px-1.5 bg-sky-100 dark:bg-emerald-950/45 text-sky-850 dark:text-sky-305 rounded-lg text-xs leading-none">
                    <Newspaper size={13} />
                  </div>
                  <h3 className="font-serif text-base font-bold dark:text-white">Climate & Restoration News</h3>
                </div>
                {newsLoading && (
                  <Loader2 size={13} className="text-emerald-600 dark:text-emerald-400 animate-spin shrink-0" />
                )}
              </div>

              {newsLoading ? (
                <div className="space-y-4 py-2">
                  {[1, 2, 3].map(n => (
                    <div key={n} className="animate-pulse space-y-2">
                      <div className="h-3 bg-stone-200 dark:bg-forest-800 rounded w-5/6" />
                      <div className="h-2 bg-stone-150 dark:bg-forest-850 rounded w-1/2" />
                      <div className="h-1.5 bg-stone-100 dark:bg-forest-850 rounded w-3/4" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {news.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="group border-b border-stone-100 dark:border-forest-850/40 pb-3.5 last:border-0 last:pb-0">
                      <div className="flex items-start justify-between gap-1.5">
                        <h4 className="text-[11px] font-bold text-stone-850 dark:text-stone-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-tight">
                          {item.title}
                        </h4>
                        <a 
                          href={item.url} 
                          target="_blank" 
                          referrerPolicy="no-referrer"
                          rel="noopener noreferrer" 
                          className="text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400 shrink-0 mt-0.5"
                          title="Read full article"
                        >
                          <ExternalLink size={10} />
                        </a>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[9px] uppercase font-bold text-emerald-700 dark:text-emerald-450 tracking-wider">
                          {item.source}
                        </span>
                      </div>
                      <p className="text-[10px] text-stone-500 dark:text-stone-300 leading-relaxed mt-1.5 font-light">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Action Badge */}
            <div className="p-6 rounded-3xl bg-amber-500/10 dark:bg-amber-550/5 border border-amber-500/20 dark:border-amber-500/30 shadow-sm flex gap-3.5">
              <Target className="text-amber-700 dark:text-amber-450 shrink-0 mt-1" size={20} />
              <div>
                <h4 className="font-bold text-amber-900 dark:text-amber-200 text-sm">Next Ecological Target</h4>
                <p className="text-xs text-amber-800 dark:text-amber-300 leading-normal mt-1">
                  Connect {DISCOVERY_PROJECTS.length - backedProjects.length >= 1 ? 'at least 1 more' : 'all'} restoration wilderness site to unleash a Biosphere Network optimization yield multiplier!
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};
