// --- User Data ---
const userData = {
    name: "Shikha Kumari",
    role: "Sr. Research Analyst (Team Lead)",
    objective: "To succeed in an environment of growth and excellence and earn a role that provides professional satisfaction and personal development.",
    skills: ["Lead Generation", "Market Research", "Team Management", "Web Scraping", "CRM Management", "Data Analysis"],
    tools: ["Apollo.io", "ZoomInfo", "LinkedIn SalesNav", "Hunter.io", "Salesforce", "HubSpot"]
};

// --- Page Templates ---
const routes = {
   home: `
    <div class="flex flex-col md:flex-row items-center justify-between py-12 md:py-24 px-6 md:px-0" data-aos="fade-up">
        <style>
            @keyframes float {
                0%, 100% { transform: translateY(0px) rotate(2deg); }
                50% { transform: translateY(-20px) rotate(-1deg); }
            }
            @keyframes spark-out {
                0% { transform: translate(0, 0) scale(1); opacity: 1; }
                100% { transform: translate(var(--tw-translate-x), var(--tw-translate-y)) scale(0); opacity: 0; }
            }
            @keyframes blink {
                0%, 100% { opacity: 1; }
                50% { opacity: 0; }
            }
            @keyframes sub-float {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
            
            .animate-float { animation: float 6s ease-in-out infinite; }
            
            /* Blinking Cursor Logic */
            #typewriter::after {
                content: "";
                display: inline-block;
                width: 3px;
                height: 1em;
                background-color: #3b82f6;
                margin-left: 4px;
                vertical-align: middle;
                animation: blink 1s infinite;
            }

            .spark {
                position: absolute;
                width: 6px;
                height: 6px;
                background: #3b82f6;
                border-radius: 50%;
                opacity: 0;
                pointer-events: none;
            }
            .group:hover .spark {
                animation: spark-out 0.8s ease-out forwards;
            }

            .tool-node { animation: sub-float 4s ease-in-out infinite; }
        </style>

        <div class="md:w-3/5 relative z-10">
            <h2 class="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 flex items-center gap-2">
                <span class="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                Available for New Projects
            </h2>

            <h1 class="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight text-slate-900 dark:text-white">
                I am <span id="typewriter" class="text-blue-600 dark:text-blue-400"></span>
            </h1>

            <div class="relative p-8 mb-10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl shadow-blue-500/5">
                <div class="absolute left-0 top-1/4 bottom-1/4 w-1.5 bg-blue-600 rounded-r-full"></div>
                
                <h3 class="text-blue-600 font-bold uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
                    <i data-lucide="target" class="w-4 h-4"></i> Career Mission
                </h3>
                
                <p class="text-xl md:text-2xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                    To leverage my expertise in <span class="text-blue-600 dark:text-blue-400 font-bold underline decoration-blue-500/30 decoration-4 underline-offset-4">Strategic Research</span> and Technographic Analysis, driving excellence through <span class="italic font-serif">data-driven insights</span>.
                </p>
            </div>

            <div class="flex flex-wrap gap-4">
                <button onclick="navigate('projects')" class="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-500/25 hover:scale-105 active:scale-95 transition-all">
                    View My Work
                </button>
                <button onclick="navigate('resume')" class="group flex items-center gap-2 border border-slate-200 dark:border-slate-800 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-900 transition-all text-slate-900 dark:text-white">
                    View Resume
                    <i data-lucide="arrow-right" class="w-4 h-4 group-hover:translate-x-1 transition-transform"></i>
                </button>
            </div>
        </div>

        <div class="md:w-1/3 mt-16 md:mt-0 relative group">
            <div class="spark" style="--tw-translate-x: -110px; --tw-translate-y: -90px; top: 50%; left: 50%;"></div>
            <div class="spark" style="--tw-translate-x: 130px; --tw-translate-y: -50px; top: 50%; left: 50%;"></div>
            <div class="spark" style="--tw-translate-x: -20px; --tw-translate-y: -140px; top: 50%; left: 50%;"></div>
            <div class="spark" style="--tw-translate-x: 90px; --tw-translate-y: 110px; top: 50%; left: 50%;"></div>

            <div class="absolute -inset-4 bg-blue-400/20 dark:bg-blue-600/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div class="relative z-10 animate-float transition-transform duration-500 group-hover:scale-110">
                <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto drop-shadow-2xl">
                    <defs>
                        <linearGradient id="isoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#1e40af;stop-opacity:1" />
                        </linearGradient>
                    </defs>
                    
                    <path d="M250 400 L450 300 L250 200 L50 300 Z" fill="url(#isoGrad)" opacity="0.9" />
                    <path d="M50 300 L50 320 L250 420 L450 320 L450 300 L250 400 Z" fill="#1e3a8a" />
                    
                    <g class="tool-node" style="animation-delay: 0s;">
                        <path d="M210 240 L290 200 L290 280 L210 320 Z" fill="#60a5fa" stroke="white" stroke-width="2"/>
                        <rect x="235" y="240" width="10" height="30" fill="white" opacity="0.8" />
                        <rect x="250" y="230" width="10" height="40" fill="white" />
                        <rect x="265" y="245" width="10" height="25" fill="white" opacity="0.6" />
                    </g>
                    
                    <g class="tool-node" style="animation-delay: -1.5s;">
                        <circle cx="150" cy="220" r="30" fill="#2563eb" stroke="white" stroke-width="2" />
                        <circle cx="145" cy="215" r="8" stroke="white" stroke-width="3" fill="none"/>
                        <line x1="152" y1="222" x2="162" y2="232" stroke="white" stroke-width="4" stroke-linecap="round"/>
                    </g>

                    <g class="tool-node" style="animation-delay: -3s;">
                        <path d="M350 220 Q400 200 400 240 Q400 280 350 260 Q300 280 300 240 Q300 200 350 220" fill="#1d4ed8" stroke="white" stroke-width="2"/>
                        <path d="M310 235 C330 225 370 225 390 235" stroke="white" stroke-width="2" fill="none" opacity="0.5"/>
                    </g>
                </svg>
            </div>

            <div class="w-full aspect-square bg-white/80 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[3rem] shadow-sm absolute inset-0 -rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
        </div>
    </div>
`,
  about: `
    <div class="py-10" data-aos="fade-up">
        <div class="max-w-4xl mb-16">
           <div class="grid lg:grid-cols-2 gap-16 items-center">
            <div class="space-y-6">
                <h2 class="text-blue-600 font-bold tracking-widest uppercase text-sm">About Me</h2>
                <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                    Architecting the data that drives <span class="text-blue-600">global revenue.</span>
                </h1>
                <p class="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                    I am a Senior Research Analyst specializing in high-fidelity lead generation and technographic market intelligence. Currently at <b>Cloudkeeper</b>, I bridge the gap between raw data and strategic growth for B2B organizations in the US and UK.
                </p>
                <div class="p-6 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-600 rounded-r-2xl italic text-slate-700 dark:text-slate-300">
                    "In the age of AI, the highest value lies in human-verified, high-intent data. I ensure sales teams never waste time on a lead that wasn't destined to convert."
                </div>
                <div class="flex flex-wrap gap-4 pt-4">
                    <div class="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-bold">
                        <i data-lucide="globe" class="w-4 h-4 text-blue-600"></i> US Market Specialist
                    </div>
                    <div class="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-bold">
                        <i data-lucide="users" class="w-4 h-4 text-blue-600"></i> Team Lead Experience
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
                <div class="p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] shadow-xl shadow-slate-200/50 dark:shadow-none text-center">
                    <h3 class="text-4xl font-bold text-blue-600 mb-2">5+</h3>
                    <p class="text-sm font-bold text-slate-500 uppercase tracking-wide">Years Experience</p>
                </div>
                <div class="p-8 bg-slate-900 dark:bg-blue-600 border border-slate-800 rounded-[2rem] shadow-xl text-center text-white">
                    <h3 class="text-4xl font-bold mb-2">98%</h3>
                    <p class="text-sm font-bold opacity-80 uppercase tracking-wide">Data Accuracy</p>
                </div>
                <div class="col-span-2 p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] shadow-sm">
                    <h4 class="font-bold mb-4 flex items-center gap-2"><i data-lucide="check-circle" class="text-green-500"></i> Core Mission</h4>
                    <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        To transform complex technographic data into actionable sales pipelines, specializing in AWS/Azure/GCP cloud stack identification and C-suite mapping.
                    </p>
                </div>
            </div>
        </div>
        </div>

        <div class="mb-20">
            <h3 class="text-2xl font-bold mb-8 flex items-center gap-2 text-slate-900 dark:text-white">
                <i data-lucide="award" class="text-blue-600"></i> Core Competencies
            </h3>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div class="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl hover:shadow-lg transition-all">
                    <div class="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                        <i data-lucide="target"></i>
                    </div>
                    <h4 class="font-bold text-lg mb-2 text-slate-900 dark:text-white">Technographic Research</h4>
                    <p class="text-sm text-slate-500">Mapping enterprise accounts based on cloud stacks including AWS, Azure, and GCP.</p>
                </div>

                <div class="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl hover:shadow-lg transition-all">
                    <div class="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                        <i data-lucide="users"></i>
                    </div>
                    <h4 class="font-bold text-lg mb-2 text-slate-900 dark:text-white">Team Leadership</h4>
                    <p class="text-sm text-slate-500">Managing research workflows to deliver high-fidelity datasets with 98%+ accuracy.</p>
                </div>

                <div class="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl hover:shadow-lg transition-all">
                    <div class="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                        <i data-lucide="database"></i>
                    </div>
                    <h4 class="font-bold text-lg mb-2 text-slate-900 dark:text-white">B2B Lead Intelligence</h4>
                    <p class="text-sm text-slate-500">Expertise in C-Level prospecting and mapping organizational hierarchies in the US/UK.</p>
                </div>
            </div>
        </div>

        <div class="mb-20">
            <h3 class="text-2xl font-bold mb-8 flex items-center gap-2 text-slate-900 dark:text-white">
                <i data-lucide="check-circle" class="text-blue-600"></i> Expertise & Skills
            </h3>
            <div class="flex flex-wrap gap-3">
                ${userData.skills.map(skill => `
                    <span class="px-5 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-full text-sm font-bold border border-blue-100 dark:border-blue-800/50">
                        ${skill}
                    </span>
                `).join('')}
            </div>
        </div>

        <div class="mb-20 p-8 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-[2rem]">
            <div class="flex flex-col lg:flex-row gap-12 items-center">
                <div class="lg:w-1/2">
                    <h3 class="text-2xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-white">
                        <i data-lucide="cloud" class="text-blue-600"></i> Cloud Tech Intelligence
                    </h3>
                    <p class="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                        I specialize in <b>Technographic Profiling</b>—identifying accounts based on their underlying technology stack. This allows for highly targeted outreach to companies utilizing specific cloud ecosystems.
                    </p>
                    <div class="grid grid-cols-1 gap-4">
                        <div class="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                            <span class="w-10 h-10 flex items-center justify-center bg-orange-100 text-orange-600 rounded-lg font-bold shrink-0">A</span>
                            <div>
                                <p class="font-bold text-sm text-slate-900 dark:text-white">AWS (Amazon Web Services)</p>
                                <p class="text-xs text-slate-500">Infrastructure & S3 Bucket Mapping</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                            <span class="w-10 h-10 flex items-center justify-center bg-blue-100 text-blue-600 rounded-lg font-bold shrink-0">M</span>
                            <div>
                                <p class="font-bold text-sm text-slate-900 dark:text-white">Microsoft Azure</p>
                                <p class="text-xs text-slate-500">Enterprise Cloud Environment Detection</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                            <span class="w-10 h-10 flex items-center justify-center bg-red-100 text-red-600 rounded-lg font-bold shrink-0">G</span>
                            <div>
                                <p class="font-bold text-sm text-slate-900 dark:text-white">Google Cloud Platform (GCP)</p>
                                <p class="text-xs text-slate-500">SaaS & Data Analytics Profiling</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="lg:w-1/2 w-full">
                    <div class="p-8 bg-blue-600 rounded-3xl text-white shadow-2xl shadow-blue-500/20">
                        <h4 class="text-xl font-bold mb-4">Research Methodology</h4>
                        <ul class="space-y-4">
                            <li class="flex items-start gap-3">
                                <i data-lucide="search" class="w-5 h-5 mt-1"></i>
                                <p class="text-sm opacity-90 font-medium">Deep technographic data mining across global cloud regions.</p>
                            </li>
                            <li class="flex items-start gap-3">
                                <i data-lucide="filter" class="w-5 h-5 mt-1"></i>
                                <p class="text-sm opacity-90 font-medium">Multi-stage verification to ensure lead quality and deliverability.</p>
                            </li>
                            <li class="flex items-start gap-3">
                                <i data-lucide="trending-up" class="w-5 h-5 mt-1"></i>
                                <p class="text-sm opacity-90 font-medium">Executive-level contact mapping for strategic sales alignment.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

        <h3 class="text-2xl font-bold mb-8 flex items-center gap-2 text-slate-900 dark:text-white">
            <i data-lucide="wrench" class="text-blue-600"></i> Tech Stack & Research Tools
        </h3>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            ${userData.tools.map(tool => `
                <div class="px-4 py-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-center hover:border-blue-500 transition shadow-sm group">
                    <p class="font-bold text-sm text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition">${tool}</p>
                </div>
            `).join('')}
        </div>
    </div>
`,
    projects: `
    <div class="py-10" data-aos="fade-up">
        <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div class="max-w-2xl">
                <h2 class="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">Portfolio</h2>
                <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">Strategic Market Intelligence & Lead Acquisition</h1>
                <p class="text-lg text-slate-600 dark:text-slate-400">
                    A selection of high-impact research projects focused on technographic profiling, enterprise-scale data mining, and high-fidelity pipeline growth.
                </p>
            </div>
            <div class="hidden md:block">
                <div class="flex -space-x-3">
                    <div class="w-12 h-12 rounded-full border-4 border-white dark:border-slate-950 bg-blue-100 flex items-center justify-center text-blue-600"><i data-lucide="database" class="w-5 h-5"></i></div>
                    <div class="w-12 h-12 rounded-full border-4 border-white dark:border-slate-950 bg-purple-100 flex items-center justify-center text-purple-600"><i data-lucide="cloud" class="w-5 h-5"></i></div>
                    <div class="w-12 h-12 rounded-full border-4 border-white dark:border-slate-950 bg-green-100 flex items-center justify-center text-green-600"><i data-lucide="shield-check" class="w-5 h-5"></i></div>
                </div>
            </div>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
            <div class="md:col-span-2 group relative overflow-hidden rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
                <div class="p-8 md:p-12 flex flex-col lg:flex-row gap-10 items-center">
                    <div class="flex-1">
                        <div class="flex items-center gap-3 mb-6">
                            <span class="px-4 py-1.5 bg-orange-100 dark:bg-orange-900/30 text-orange-600 text-[10px] font-black uppercase tracking-widest rounded-full">Primary Focus: Cloud Infrastructure</span>
                        </div>
                        <h3 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">AWS/Azure Ecosystem Intelligence</h3>
                        <p class="text-slate-600 dark:text-slate-400 mt-6 text-lg leading-relaxed">
                            Driving growth at <b>Cloudkeeper</b> by identifying High-Spend ISVs across North America. I utilize advanced technographic filters to map decision-makers within organizations migrating from legacy on-premise to cloud-native architectures.
                        </p>
                        <div class="mt-8 flex flex-wrap gap-3">
                            <span class="px-5 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-bold border border-slate-100 dark:border-slate-700">AWS Technographics</span>
                            <span class="px-5 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-bold border border-slate-100 dark:border-slate-700">Account Mapping</span>
                            <span class="px-5 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-bold border border-slate-100 dark:border-slate-700">Intent Analysis</span>
                        </div>
                    </div>
                    <div class="w-full lg:w-1/3 p-8 bg-blue-600 rounded-[2rem] text-white relative overflow-hidden shadow-xl shadow-blue-500/20">
                        <div class="relative z-10">
                            <h4 class="font-bold text-xl mb-2">Impact Card</h4>
                            <p class="text-sm opacity-90 mb-6">Targeting high-intent cloud spenders for enterprise account-based marketing.</p>
                            <div class="space-y-4">
                                <div class="flex justify-between text-xs font-bold"><span>Coverage</span><span>US Market</span></div>
                                <div class="w-full h-1.5 bg-white/20 rounded-full"><div class="w-full h-full bg-white rounded-full"></div></div>
                                <div class="flex justify-between text-xs font-bold"><span>Verified Leads</span><span>10k+ Monthly</span></div>
                                <div class="w-full h-1.5 bg-white/20 rounded-full"><div class="w-4/5 h-full bg-white rounded-full"></div></div>
                            </div>
                        </div>
                        <i data-lucide="zap" class="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 rotate-12"></i>
                    </div>
                </div>
            </div>

            <div class="group relative overflow-hidden rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
                <div class="p-8 md:p-10">
                    <div class="flex justify-between items-start mb-6">
                        <div class="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600">
                            <i data-lucide="database"></i>
                        </div>
                        <span class="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 text-[10px] font-black uppercase tracking-tighter rounded-full">98% Accuracy Achieved</span>
                    </div>
                    <span class="text-blue-600 text-xs font-bold uppercase tracking-widest">Data Mining • Healthcare</span>
                    <h3 class="text-2xl font-bold mt-2 text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">US Healthcare Lead Gen</h3>
                    <p class="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
                        Extracted 5,000+ C-level contacts using Apollo.io and ZoomInfo. Developed a custom verification workflow to eliminate bounce rates.
                    </p>
                    <div class="mt-8 flex flex-wrap gap-2">
                        <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">Apollo.io</span>
                        <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">ZoomInfo</span>
                        <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">Email QA</span>
                    </div>
                </div>
            </div>

            <div class="group relative overflow-hidden rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
                <div class="p-8 md:p-10">
                    <div class="flex justify-between items-start mb-6">
                        <div class="w-12 h-12 bg-purple-50 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center text-purple-600">
                            <i data-lucide="binary"></i>
                        </div>
                        <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-[10px] font-black uppercase tracking-tighter rounded-full">UK Sector Specialist</span>
                    </div>
                    <span class="text-purple-600 text-xs font-bold uppercase tracking-widest">Research • Professional Services</span>
                    <h3 class="text-2xl font-bold mt-2 text-slate-900 dark:text-white group-hover:text-purple-600 transition-colors">IT Infrastructure Profiling</h3>
                    <p class="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
                        Comprehensive company profiling for Law firms and Accounting sectors across the UK, identifying legacy vs. cloud-native infrastructures.
                    </p>
                    <div class="mt-8 flex flex-wrap gap-2">
                        <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">SalesNav</span>
                        <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">Technographics</span>
                        <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">Lead Enrichment</span>
                    </div>
                </div>
            </div>
             
            <div class="group relative overflow-hidden rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500">
    <div class="p-8 md:p-10">
        <div class="flex justify-between items-start mb-6">
            <div class="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-emerald-600">
                <i data-lucide="users"></i>
            </div>
            <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-[10px] font-black uppercase tracking-tighter rounded-full">US and UK Sector Specialist</span>
        </div>
        <span class="text-emerald-600 text-xs font-bold uppercase tracking-widest">Prospecting • Finance</span>
        <h3 class="text-2xl font-bold mt-2 text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">Accounting Firm Mapping</h3>
        <p class="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Targeted identification of high-growth UK accounting firms and the <strong>C-Suite stakeholders</strong> (CFO, Managing Partner) driving tech adoption.
        </p>
        <div class="mt-8 flex flex-wrap gap-2">
            <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">Decision Makers</span>
            <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">SalesNav Apollo</span>
            <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">Intent Data</span>
        </div>
    </div>
</div>
<div class="group relative overflow-hidden rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500">
    <div class="p-8 md:p-10">
        <div class="flex justify-between items-start mb-6">
            <div class="w-12 h-12 bg-amber-50 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-amber-600">
                <i data-lucide="user-check"></i>
            </div>
            <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-[10px] font-black uppercase tracking-tighter rounded-full">Global Operations</span>
        </div>
        <span class="text-amber-600 text-xs font-bold uppercase tracking-widest">Strategic Sourcing • Legal</span>
        <h3 class="text-2xl font-bold mt-2 text-slate-900 dark:text-white group-hover:text-amber-600 transition-colors">LPO Executive Search</h3>
        <p class="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Granular lead generation across LPO providers, locating <strong>Heads of Legal Ops</strong> and <strong>VPs of Transformation</strong> across global hubs.
        </p>
        <div class="mt-8 flex flex-wrap gap-2">
            <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">Org Mapping</span>
            <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">Direct Dials</span>
            <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">B2B Lead Gen</span>
        </div>
    </div>
</div>
<div class="group relative overflow-hidden rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-rose-500/10 transition-all duration-500">
    <div class="p-8 md:p-10">
        <div class="flex justify-between items-start mb-6">
            <div class="w-12 h-12 bg-rose-50 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center text-rose-600">
                <i data-lucide="target"></i>
            </div>
            <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-[10px] font-black uppercase tracking-tighter rounded-full">Growth Specialist</span>
        </div>
        <span class="text-rose-600 text-xs font-bold uppercase tracking-widest">Outreach • Marketing</span>
        <h3 class="text-2xl font-bold mt-2 text-slate-900 dark:text-white group-hover:text-rose-600 transition-colors">MarTech Lead Discovery</h3>
        <p class="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Extracting <strong>CMO and Agency Founder</strong> contacts from firms investing heavily in paid media and enterprise marketing stacks.
        </p>
        <div class="mt-8 flex flex-wrap gap-2">
            <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">C-Level Leads</span>
            <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">Verified Emails</span>
            <span class="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px] font-bold">ICP Alignment</span>
        </div>
        </div>
    </div>
`,
   experience: `
    <div class="py-10 max-w-4xl mx-auto" data-aos="fade-up">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
            <div>
                <h2 class="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2">Professional Journey</h2>
                <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Experience & Education</h1>
            </div>
            <a href="Shikha_Resume.pdf" download="Shikha_Resume.pdf" class="group flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition shadow-xl shadow-blue-500/10">
            <i data-lucide="download-cloud" class="w-5 h-5 group-hover:animate-bounce"></i> Download Full CV
            </a>
        </div>
        
        <div class="space-y-16 relative border-l-2 border-slate-100 dark:border-slate-800 pl-8 ml-4">
            
            <div class="relative">
                <div class="absolute -left-[41px] top-1 w-5 h-5 bg-blue-600 rounded-full border-4 border-white dark:border-slate-950 shadow-[0_0_15px_rgba(37,99,235,0.4)]"></div>
                <span class="inline-block px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 text-xs font-bold tracking-widest mb-4">August 2025 — PRESENT</span>
                
                <div class="flex flex-col md:flex-row md:items-center gap-2 mb-4">
                    <h3 class="text-3xl font-bold text-slate-900 dark:text-white">Sr. Research Analyst</h3>
                    <span class="hidden md:block text-slate-300">|</span>
                    <p class="text-xl text-slate-500 font-semibold italic">Cloudkeeper</p>
                </div>

                <div class="space-y-4 text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                    <p class="font-medium text-slate-800 dark:text-slate-200 text-lg">Leading strategic market intelligence for the US cloud ecosystem:</p>
                    <ul class="list-none space-y-4">
                        <li class="flex gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-transparent hover:border-blue-200 dark:hover:border-blue-900 transition-colors">
                            <i data-lucide="cloud-lightning" class="w-6 h-6 text-blue-500 shrink-0"></i>
                            <span><b class="text-slate-900 dark:text-white">Technographic Profiling:</b> Identifying ISVs and Enterprise accounts on <span class="text-blue-600 font-bold">AWS, Azure, and GCP</span> to drive high-intent cloud optimization campaigns.</span>
                        </li>
                        <li class="flex gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-transparent hover:border-blue-200 dark:hover:border-blue-900 transition-colors">
                            <i data-lucide="target" class="w-6 h-6 text-blue-500 shrink-0"></i>
                            <span><b class="text-slate-900 dark:text-white">Insight Extraction:</b> Leveraging SalesNav, Apollo, and Lusha to architect C-level hierarchies and decision-maker maps.</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="relative">
                <div class="absolute -left-[41px] top-1 w-5 h-5 bg-slate-200 dark:bg-slate-700 rounded-full border-4 border-white dark:border-slate-950"></div>
                <span class="text-slate-400 font-bold text-sm uppercase tracking-wider mb-4 block">March 2021 — July 2025</span>
                
                <h3 class="text-2xl font-bold text-slate-900 dark:text-white">Sr. Research Analyst (Team Lead)</h3>
                <p class="text-lg text-slate-500 font-medium mb-4">Head Field Solutions Pvt. Ltd.</p>
                
                <div class="grid md:grid-cols-2 gap-4">
                    <div class="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl">
                        <i data-lucide="users" class="w-5 h-5 text-slate-400"></i>
                        <span>Managed 20+ researchers delivering UK/US lead generation.</span>
                    </div>
                    <div class="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl">
                        <i data-lucide="check-square" class="w-5 h-5 text-slate-400"></i>
                        <span>Owned QA workflows for 98% data accuracy standards.</span>
                    </div>
                </div>
            </div>

            <div class="relative">
                <div class="absolute -left-[41px] top-1 w-5 h-5 bg-slate-200 dark:bg-slate-700 rounded-full border-4 border-white dark:border-slate-950"></div>
                <span class="text-slate-400 font-bold text-sm uppercase tracking-wider mb-4 block">2016 — 2019</span>
                
                <div class="flex items-center gap-4">
                    <div class="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                        <i data-lucide="graduation-cap" class="w-6 h-6 text-blue-600"></i>
                    </div>
                    <div>
                        <h3 class="text-xl font-bold text-slate-900 dark:text-white">Bachelor in Commerce</h3>
                        <p class="text-slate-500">Ranchi University</p>
                    </div>
                </div>
            </div>
            <div class="relative">
                <div class="absolute -left-[41px] top-1 w-5 h-5 bg-slate-200 dark:bg-slate-700 rounded-full border-4 border-white dark:border-slate-950"></div>
                <span class="text-slate-400 font-bold text-sm uppercase tracking-wider mb-4 block">2016</span>
                
                <div class="flex items-center gap-4">
                    <div class="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                        <i data-lucide="graduation-cap" class="w-6 h-6 text-blue-600"></i>
                    </div>
                    <div>
                        <h3 class="text-xl font-bold text-slate-900 dark:text-white">12th</h3>
                        <p class="text-slate-500">Ranchi University</p>
                    </div>
                </div>
            </div>
            <div class="relative">
                <div class="absolute -left-[41px] top-1 w-5 h-5 bg-slate-200 dark:bg-slate-700 rounded-full border-4 border-white dark:border-slate-950"></div>
                <span class="text-slate-400 font-bold text-sm uppercase tracking-wider mb-4 block">2014</span>
                
                <div class="flex items-center gap-4">
                    <div class="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                        <i data-lucide="graduation-cap" class="w-6 h-6 text-blue-600"></i>
                    </div>
                    <div>
                        <h3 class="text-xl font-bold text-slate-900 dark:text-white">10th</h3>
                        <p class="text-slate-500"> JAC Board</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
`,
contact: `
    <div class="py-10" data-aos="fade-up">
        <div class="max-w-4xl mb-16">
            <h2 class="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">Get In Touch</h2>
            <h1 class="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">Let’s build your next high-fidelity pipeline.</h1>
            <p class="text-lg text-slate-600 dark:text-slate-400">
                Whether you're looking for enterprise technographic research or a team lead to scale your lead generation efforts, I’m open to discussing new opportunities.
            </p>
        </div>

        <div class="grid lg:grid-cols-3 gap-12">
            <div class="lg:col-span-1 space-y-6">
                <a href="mailto:shikhapriya85979@gmail.com" class="block group">
                    <div class="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm group-hover:border-blue-500 transition-all duration-300">
                        <div class="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                            <i data-lucide="mail"></i>
                        </div>
                        <h4 class="font-bold text-slate-900 dark:text-white">Email Me</h4>
                        <p class="text-sm text-slate-500 mt-1 break-all">shikhapriya85979@gmail.com</p>
                    </div>
                </a>

                <a href="https://www.linkedin.com/in/shikha-sharma-8a02a6209/" target="_blank" rel="noopener noreferrer" class="block group">
                    <div class="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm group-hover:border-blue-500 transition-all duration-300">
                        <div class="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                            <i data-lucide="linkedin"></i>
                        </div>
                        <h4 class="font-bold text-slate-900 dark:text-white">LinkedIn</h4>
                        <p class="text-sm text-slate-500 mt-1">Connect on Professional Network</p>
                    </div>
                </a>

                <div class="p-6 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-500/20">
                    <h4 class="font-bold flex items-center gap-2">
                        <i data-lucide="clock" class="w-4 h-4"></i> Availability
                    </h4>
                    <p class="text-sm mt-2 opacity-90">Open for full-time roles and strategic consulting. Specialized in US/UK market hours.</p>
                </div>
            </div>

            <div class="lg:col-span-2">
                <form action="https://formspree.io/f/mwvnkzzo" method="POST" class="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-[2rem]">
                    <div class="space-y-2">
                        <label class="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Full Name</label>
                        <input type="text" name="name" placeholder="John Doe" required class="w-full px-5 py-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition">
                    </div>
                    <div class="space-y-2">
                        <label class="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Work Email</label>
                        <input type="email" name="email" placeholder="john@company.com" required class="w-full px-5 py-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition">
                    </div>
                    <div class="md:col-span-2 space-y-2">
                        <label class="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">How can I help?</label>
                        <select name="subject" class="w-full px-5 py-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition appearance-none">
                            <option value="Lead Gen">Lead Generation Project</option>
                            <option value="Market Research">Market Research Intelligence</option>
                            <option value="Hiring">Hiring / Recruitment</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div class="md:col-span-2 space-y-2">
                        <label class="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Message</label>
                        <textarea name="message" rows="4" placeholder="Tell me about your target market..." required class="w-full px-5 py-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition"></textarea>
                    </div>
                    <div class="md:col-span-2">
                        <button type="submit" class="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
`,
resume: `
    <div class="py-10" data-aos="fade-up">
        <style>
            @keyframes glint {
                0% { left: -150%; }
                100% { left: 150%; }
            }
            .animate-glint {
                position: absolute;
                top: 0;
                width: 50%;
                height: 100%;
                background: linear-gradient(
                    to right,
                    transparent,
                    rgba(255, 255, 255, 0.4),
                    transparent
                );
                transform: skewX(-25deg);
                animation: glint 5s infinite;
            }
            .dark .animate-glint {
                background: linear-gradient(
                    to right,
                    transparent,
                    rgba(59, 130, 246, 0.1),
                    transparent
                );
            }
        </style>

        <div class="max-w-4xl mb-12">
            <h2 class="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2">Resource Center</h2>
            <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Credentials & Assets</h1>
        </div>

        <div class="grid lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2 space-y-6">
                
                <div class="p-8 bg-blue-50/30 dark:bg-slate-900/80 backdrop-blur-xl border border-white dark:border-slate-800 rounded-[2.5rem] relative overflow-hidden group transition-all duration-500 hover:border-blue-400/50 hover:shadow-[0_0_50px_-10px_rgba(59,130,246,0.3)]">
                    
                    <div class="animate-glint"></div>
                    
                    <div class="absolute -right-10 -top-10 w-40 h-40 bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-3xl group-hover:scale-150 transition-all duration-700"></div>
                    
                    <div class="relative z-10">
                        <div class="flex items-center gap-5 mb-8">
                            <div class="w-16 h-16 bg-blue-600 dark:bg-blue-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:rotate-6 transition-transform">
                                <i data-lucide="file-text" class="text-white w-8 h-8"></i>
                            </div>
                            <div>
                                <h3 class="text-2xl font-bold text-slate-900 dark:text-white">Latest Resume / CV</h3>
                                <div class="flex items-center gap-2 mt-1">
                                    <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                    <p class="text-slate-500 dark:text-slate-400 text-sm font-medium">Updated Jan 2026 • PDF</p>
                                </div>
                            </div>
                        </div>

                        <p class="text-slate-600 dark:text-slate-300 mb-10 max-w-md leading-relaxed text-lg">
                            Download the comprehensive overview of my professional journey, technical expertise, and leadership impact.
                        </p>

                        <div class="flex flex-wrap gap-4">
                            <a href="Shikha_Resume.pdf" class="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/25">
                                <i data-lucide="eye" class="w-5 h-5"></i> View Online
                            </a>
                            <a href="Shikha_Resume" download="Shikha_Resume.pdf" class="group flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition shadow-xl shadow-blue-500/10">
                              <i data-lucide="download-cloud" class="w-5 h-5 group-hover:animate-bounce"></i> Download Full CV
                            </a>
                        </div>
                    </div>
                </div>

                <div class="grid md:grid-cols-2 gap-4">
                    <div class="p-6 bg-white/50 dark:bg-slate-900/50 border border-white dark:border-slate-800 rounded-3xl hover:border-blue-200 transition-colors group">
                        <div class="flex items-center gap-3 mb-2">
                            <div class="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <i data-lucide="award" class="w-5 h-5"></i>
                            </div>
                            <h4 class="font-bold text-slate-900 dark:text-white">98% Accuracy</h4>
                        </div>
                        <p class="text-sm text-slate-500 dark:text-slate-400">Consistent quality in technographic data delivery.</p>
                    </div>
                    <div class="p-6 bg-white/50 dark:bg-slate-900/50 border border-white dark:border-slate-800 rounded-3xl hover:border-blue-200 transition-colors group">
                        <div class="flex items-center gap-3 mb-2">
                            <div class="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <i data-lucide="users" class="w-5 h-5"></i>
                            </div>
                            <h4 class="font-bold text-slate-900 dark:text-white">20+ Analysts</h4>
                        </div>
                        <p class="text-sm text-slate-500 dark:text-slate-400">Proven experience in scaling and leading research teams.</p>
                    </div>
                </div>
            </div>

            <div class="space-y-6">
                <div class="p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] shadow-sm">
                    <h3 class="text-xl font-bold mb-8 flex items-center gap-2 text-slate-900 dark:text-white">
                        <i data-lucide="zap" class="text-blue-600"></i> Power Stack
                    </h3>
                    <div class="space-y-6">
                        <div>
                            <div class="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-3 text-slate-400">
                                <span>Technographic Research</span>
                                <span class="text-blue-600">Expert</span>
                            </div>
                            <div class="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div class="w-full h-full bg-blue-600 rounded-full"></div>
                            </div>
                        </div>
                        <div>
                            <div class="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-3 text-slate-400">
                                <span>Salesforce / CRM</span>
                                <span class="text-blue-600">90%</span>
                            </div>
                            <div class="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div class="w-[90%] h-full bg-blue-600 rounded-full"></div>
                            </div>
                        </div>
                        <div>
                            <div class="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-3 text-slate-400">
                                <span>Team Leadership</span>
                                <span class="text-blue-600">95%</span>
                            </div>
                            <div class="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div class="w-[95%] h-full bg-blue-600 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="p-8 bg-blue-600 text-white rounded-[2.5rem] shadow-xl shadow-blue-500/20 group relative overflow-hidden">
                    <div class="absolute -right-5 -bottom-5 opacity-10 group-hover:scale-110 transition-transform duration-700">
                        <i data-lucide="graduation-cap" class="w-32 h-32"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-4 flex items-center gap-2">
                        <i data-lucide="graduation-cap" class="text-blue-200"></i> Education
                    </h3>
                    <h4 class="font-bold text-lg leading-tight">Bachelor in Commerce</h4>
                    <p class="text-blue-100/80 text-sm mt-1">Ranchi University</p>
                    <div class="inline-block bg-white/20 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest mt-6">
                        Class of 2019
                    </div>
                </div>
            </div>
        </div>
    </div>
`
};

// --- Core Logic ---
/*function navigate(page) {
    const content = document.getElementById('app-content');
    const menu = document.getElementById('mobile-menu');
    
    // Close mobile menu if open
    menu.classList.add('hidden');
    
    // Transition effect
    content.style.opacity = '0';
    
    setTimeout(() => {
        content.innerHTML = routes[page] || routes.home;
        
        // Reset/Update Active Links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active-link', link.dataset.page === page);
        });

        // Initialize Lucide Icons
        lucide.createIcons();

        // Typewriter Effect for Home
        if (page === 'home' || !page) {
            new Typewriter('#typewriter', {
                strings: [userData.name, userData.role, 'a Lead Gen Pro'],
                autoStart: true,
                loop: true,
            });
        }

        content.style.opacity = '1';
        AOS.refresh();
        window.scrollTo(0, 0);
    }, 300);
}
*/
function navigate(page) {
    const content = document.getElementById('app-content');
    const menu = document.getElementById('mobile-menu');
    
    // Smoothly hide mobile menu when a link is clicked
    if (!menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
    }
    
    content.style.opacity = '0';
    
    setTimeout(() => {
        content.innerHTML = routes[page] || routes.home;
        
        // Update active state for BOTH desktop and mobile links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active-link', link.dataset.page === page);
        });

        lucide.createIcons();

        if (page === 'home' || !page) {
            new Typewriter('#typewriter', {
                strings: [userData.name, userData.role, 'a Lead Gen Pro'],
                autoStart: true,
                loop: true,
            });
        }

        content.style.opacity = '1';
        AOS.refresh();
        window.scrollTo(0, 0);
    }, 300);
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
}

// --- Theme Management ---
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const themeBtnMob = document.getElementById('theme-toggle-mob');
    
    const toggle = () => {
        document.documentElement.classList.toggle('dark');
        const isDark = document.documentElement.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };

    themeBtn.addEventListener('click', toggle);
    themeBtnMob.addEventListener('click', toggle);

    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    }
}

// --- Initialization ---
window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    AOS.init({ duration: 800, once: true });
    navigate('home');
});