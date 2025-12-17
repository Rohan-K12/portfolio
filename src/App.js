import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Code,
  Briefcase,
  GraduationCap,
  Award,
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  CheckCircle,
  Trophy,
  Zap,
  Cpu
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  // ---------- CODING / PROFILE DATA ----------

  const verifiedPlatforms = [
    {
      name: 'LeetCode',
      username: 'rohan_k12',
      url: 'https://leetcode.com/u/rohan_k12/',
      icon: '💻',
      color: 'from-amber-500 to-orange-600'
    },
    {
      name: 'Codolio',
      username: 'rohan_k',
      url: 'https://codolio.com/profile/rohan_k',
      icon: '📊',
      color: 'from-emerald-500 to-teal-600'
    },
    {
      name: 'GitHub',
      username: 'Rohan-K12',
      url: 'https://github.com/Rohan-K12',
      icon: '🐙',
      color: 'from-slate-400 to-slate-100'
    }
  ];

  const codingStats = [
    { label: 'Total Questions', value: '329', icon: '📝' },
    { label: 'Total Active Days', value: '226', icon: '🔥' },
    { label: 'Total Contests', value: '27', icon: '🏁' },
    { label: 'Global Rank', value: '11879', icon: '🌍' }
  ];

  const problemStats = [
    { difficulty: 'Easy', count: 28, color: 'bg-emerald-500' },
    { difficulty: 'Medium', count: 38, color: 'bg-amber-500' },
    { difficulty: 'Hard', count: 6, color: 'bg-rose-500' }
  ];

  const competitivePlatforms = [
    { name: 'LeetCode Rating', score: 1630, color: 'from-amber-500 to-orange-600' },
    { name: 'CodeChef Rating', score: 1148, color: 'from-emerald-500 to-teal-600' },
    { name: 'CodeChef CP Score', score: 255, color: 'from-blue-500 to-indigo-600' }
  ];

  const totalProblems = problemStats.reduce((a, b) => a + b.count, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-slate-900/95 backdrop-blur-md shadow-xl border-b border-slate-800'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Rohan K</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-1">
              {['home', 'about', 'skills', 'coding', 'experience', 'projects', 'contact'].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`capitalize px-4 py-2 rounded-lg transition-all ${
                      activeSection === item
                        ? 'bg-cyan-500/20 text-cyan-400'
                        : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-slate-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {['home', 'about', 'skills', 'coding', 'experience', 'projects', 'contact'].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left py-2 px-4 capitalize rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50 transition-all"
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - added top padding (pt-24) */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-4 pt-24 relative overflow-hidden"
      >
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

        {/* Gradient Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl" />
        </div>

        <div className="text-center space-y-8 relative z-10 max-w-5xl">
          {/* Avatar */}
          <div className="relative w-48 h-48 mx-auto mb-8">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 animate-pulse" />
            <div className="absolute inset-1 rounded-2xl bg-slate-900 flex items-center justify-center overflow-hidden">
              <div className="text-5xl font-bold bg-gradient-to-br from-cyan-400 to-blue-500 bg-clip-text text-transparent transition-transform duration-300 hover:scale-110 cursor-pointer">
                <img
                    src={process.env.PUBLIC_URL + "/assets/rohan.png"}
                    alt="Rohan K"
                    className="w-44 h-44 rounded-2xl object-cover"
                  />

              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full border-4 border-slate-900 animate-pulse" />
          </div>

          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-4">
              Rohan K
            </h1>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-cyan-500/20">
              <Zap className="w-5 h-5 text-cyan-400" />
              <p className="text-lg text-cyan-300 font-medium">
                Robotics &amp; Mechatronics Developer
              </p>
            </div>
          </div>

          <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
            Mechatronics student at{' '}
            <span className="text-cyan-400 font-semibold">
              Sathyabama Institute of Science and Technology, Chennai
            </span>
            . I work with Python, C, basic web technologies and MySQL, and I enjoy building
            robotics and software systems such as SCARA arms, image processing pipelines and ROS
            simulations.
          </p>

          {/* Updated Skill Badges */}
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <span className="px-4 py-2 bg-slate-800/50 rounded-lg text-sm border border-slate-700 hover:border-cyan-500/50 transition-all">
              ⚙️ Mechatronics &amp; Embedded Systems
            </span>
            <span className="px-4 py-2 bg-slate-800/50 rounded-lg text-sm border border-slate-700 hover:border-emerald-500/50 transition-all">
              💻 Software Development (Python, C)
            </span>
            <span className="px-4 py-2 bg-slate-800/50 rounded-lg text-sm border border-slate-700 hover:border-blue-500/50 transition-all">
              🤖 Robotics, ROS &amp; Vision
            </span>
            <span className="px-4 py-2 bg-slate-800/50 rounded-lg text-sm border border-slate-700 hover:border-indigo-500/50 transition-all">
              🛠️ 3D CAD: SolidWorks &amp; AutoCAD
            </span>
          </div>

          {/* CTA */}
          <div className="flex flex-wrap justify-center gap-4 pt-6">
            <a
              href="mailto:rohan12.official@gmail.com"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg transition-all hover:scale-105 shadow-lg shadow-cyan-500/20 font-medium"
            >
              <Mail size={20} />
              <span>Get in Touch</span>
            </a>
            <a
              href="tel:6380645667"
              className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all hover:scale-105 border border-slate-700 font-medium"
            >
              <Phone size={20} />
              <span>Call Me</span>
            </a>
          </div>

          {/* Hero Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto pt-8">
            <div className="text-center p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
              <div className="text-3xl font-bold text-cyan-400">7.03</div>
              <div className="text-sm text-slate-400 mt-1">CGPA (B.E Mechatronics)</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
              <div className="text-3xl font-bold text-blue-400">329</div>
              <div className="text-sm text-slate-400 mt-1">Problems Solved</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
              <div className="text-3xl font-bold text-indigo-400">27</div>
              <div className="text-sm text-slate-400 mt-1">Contests</div>
            </div>
          </div>

          <button onClick={() => scrollToSection('about')} className="animate-bounce mt-8">
            <ChevronDown size={32} className="text-cyan-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center px-4 py-20 bg-slate-900/30"
      >
        <div className="max-w-5xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 shadow-2xl">
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              I&apos;m Rohan, a Mechatronics student with a strong interest in Software Development
              Engineering. I enjoy combining robotics and control concepts with programming –
              building systems such as a robotic SCARA arm with image processing and simulating
              robots in ROS. Alongside this, I practice DSA on platforms like LeetCode and track my
              growth via Codolio.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                <MapPin className="mx-auto mb-3 text-cyan-400" size={32} />
                <p className="font-semibold text-white">Location</p>
                <p className="text-slate-400 mt-1">Chennai, Tamil Nadu</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-all">
                <Phone className="mx-auto mb-3 text-blue-400" size={32} />
                <p className="font-semibold text-white">Phone</p>
                <p className="text-slate-400 mt-1">6380645667</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl border border-indigo-500/20 hover:border-indigo-500/40 transition-all">
                <Mail className="mx-auto mb-3 text-indigo-400" size={32} />
                <p className="font-semibold text-white">Email</p>
                <p className="text-slate-400 mt-1 text-sm">rohan12.official@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise - REPLACED with 4 cards as requested */}
      <section
        id="skills"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Skills &amp; Expertise
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1: Programming & Software Development */}
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg mr-4">
                  <Code className="text-cyan-400" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white">Programming &amp; Software Development</h3>
              </div>

              <div className="space-y-4">
                {[
                  { name: 'Python', level: 80 },
                  { name: 'C', level: 75 },
                  { name: 'HTML & CSS', level: 60 },
                  { name: 'MySQL', level: 65 },
                  { name: 'MATLAB / Simulink', level: 35, note: 'Basic' }
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300 font-medium">{skill.name}{skill.note ? ` • ${skill.note}` : ''}</span>
                      <span className="text-cyan-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-3 rounded-full transition-all duration-1000 shadow-lg shadow-cyan-500/50"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Mechanical Design & Robotics Tools */}
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-lg mr-4">
                  <Award className="text-blue-400" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white">Mechanical Design &amp; Robotics Tools</h3>
              </div>

              <ul className="space-y-4 text-slate-300">
                <li>
                  <span className="font-semibold text-white">SolidWorks</span> – 3D modelling, assemblies &amp; motion analysis
                </li>
                <li>
                  <span className="font-semibold text-white">AutoCAD</span> – engineering drawings &amp; drafting
                </li>
                <li>
                  <span className="font-semibold text-white">Robotics Concepts</span> – SCARA arm basics, kinematics &amp; control
                </li>
                <li>
                  <span className="font-semibold text-white">ROS (Basic)</span> – simulation, nodes &amp; Gazebo
                </li>
                <li>
                  <span className="font-semibold text-white">Sensors &amp; Actuators</span> – integration, calibration &amp; testing
                </li>
              </ul>
            </div>

            {/* Card 3: Control Systems & Embedded Engineering */}
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 hover:border-emerald-500/50 transition-all">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg mr-4">
                  <Cpu className="text-emerald-400" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white">Control Systems &amp; Embedded Engineering</h3>
              </div>

              <ul className="space-y-4 text-slate-300">
                <li>
                  <span className="font-semibold text-white">Arduino / ESP32</span> – microcontroller development
                </li>
                <li>
                  <span className="font-semibold text-white">Motor Control</span> – DC, Servo, Stepper interfacing
                </li>
                <li>
                  <span className="font-semibold text-white">Embedded Systems</span> – communication protocols &amp; signal conditioning
                </li>
                <li>
                  <span className="font-semibold text-white">Basic Circuit Design</span> – breadboarding, testing &amp; troubleshooting
                </li>
              </ul>
            </div>

            {/* Card 4: Soft Skills & Professional Attributes */}
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 hover:border-indigo-500/50 transition-all">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-lg mr-4">
                  <Briefcase className="text-indigo-400" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white">Soft Skills &amp; Professional Attributes</h3>
              </div>

              <ul className="space-y-3 text-slate-300">
                <li>Analytical problem-solving</li>
                <li>Teamwork &amp; collaboration in engineering teams</li>
                <li>Technical communication &amp; documentation</li>
                <li>Adaptability &amp; fast learning</li>
                <li>Time management &amp; task prioritization</li>
                <li>Attention to detail in coding, modelling &amp; testing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Coding */}
      <section
        id="coding"
        className="min-h-screen flex items-center justify-center px-4 py-20 bg-slate-900/30"
      >
        <div className="max-w-7xl w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Competitive Programming
            </span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {codingStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-slate-800/50 rounded-xl p-6 text-center border border-slate-700/50 hover:border-cyan-500/50 transition-all"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-cyan-400 mb-1">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 mb-12">
            <h3 className="text-2xl font-bold mb-8 text-center text-white">
              Problem Difficulty Distribution (DSA)
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {problemStats.map((stat) => (
                <div key={stat.difficulty} className="text-center">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="transform -rotate-90 w-32 h-32">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-slate-700"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={`${
                          totalProblems === 0 ? 0 : (stat.count / totalProblems) * 351.86
                        } 351.86`}
                        className={stat.color.replace('bg-', 'text-')}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-bold text-white">{stat.count}</span>
                    </div>
                  </div>
                  <div
                    className={`inline-block px-4 py-2 rounded-lg ${stat.color} text-white font-semibold`}
                  >
                    {stat.difficulty}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 mb-12">
            <h3 className="text-2xl font-bold mb-8 flex items-center justify-center text-white">
              <Trophy className="mr-3 text-amber-400" size={32} />
              Ratings &amp; Scores
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {competitivePlatforms.map((platform) => (
                <div
                  key={platform.name}
                  className="text-center p-6 bg-slate-900/50 rounded-xl border border-slate-700 hover:border-slate-600 transition-all"
                >
                  <div
                    className={`text-5xl font-bold mb-2 bg-gradient-to-r ${platform.color} bg-clip-text text-transparent`}
                  >
                    {platform.score}
                  </div>
                  <div className="text-slate-300 font-semibold">{platform.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-8 text-center flex items-center justify-center text-white">
              <CheckCircle className="mr-3 text-emerald-400" size={32} />
              Verified Profiles
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {verifiedPlatforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-cyan-500/50 transition-all hover:scale-105 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <span className="text-3xl mr-3">{platform.icon}</span>
                      <div>
                        <h4 className="font-bold text-lg text-white">{platform.name}</h4>
                        <p className="text-sm text-slate-400">@{platform.username}</p>
                      </div>
                    </div>
                    <CheckCircle className="text-emerald-400" size={24} />
                  </div>
                  <div className={`h-1 w-full bg-gradient-to-r ${platform.color} rounded-full`} />
                  <div className="mt-4 flex items-center justify-end text-cyan-400 group-hover:text-cyan-300">
                    <span className="text-sm mr-2">View Profile</span>
                    <ExternalLink size={16} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience */}
      <section
        id="experience"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Education &amp; Experience
            </span>
          </h2>

          {/* Education */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg mr-4">
                <GraduationCap className="text-cyan-400" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-cyan-500/50 transition-all">
                <h4 className="text-xl font-bold text-cyan-400">
                  B.E Mechatronics Engineering
                </h4>
                <p className="text-slate-300 mt-2">
                  Sathyabama Institute of Science and Technology, Chennai
                </p>
                <p className="text-slate-400 mt-1">2024 – Present | CGPA: 7.03 / 10</p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all">
                <h4 className="text-xl font-bold text-blue-400">SSCE (HSC)</h4>
                <p className="text-slate-300 mt-2">Velammal Vidhyashram Padappai</p>
                <p className="text-slate-400 mt-1">2022 – 2023 | Percentage: 76%</p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-indigo-500/50 transition-all">
                <h4 className="text-xl font-bold text-indigo-400">SSE</h4>
                <p className="text-slate-300 mt-2">Velammal Vidhyashram Padappai</p>
                <p className="text-slate-400 mt-1">2020 – 2021 | Percentage: 65.4%</p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <div className="flex items-center mb-6">
              <div className="p-3 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-lg mr-4">
                <Briefcase className="text-blue-400" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white">Internship &amp; Experience</h3>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all">
                <h4 className="text-xl font-bold text-blue-400">Delphi-TVS Technologies</h4>
                <p className="text-slate-300 mt-2">Intern – Mechatronics</p>
                <p className="text-slate-400 mt-1">28 May 2025 – 12 June 2025</p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all">
                <h4 className="text-xl font-bold text-blue-400">
                  Khivraj Motors (Maruti Suzuki)
                </h4>
                <p className="text-slate-300 mt-2">Service Intern</p>
                <p className="text-slate-400 mt-1">24 December 2024 – 8 January 2025</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex items-center justify-center px-4 py-20 bg-slate-900/30"
      >
        <div className="max-w-4xl w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          {/* Project 1 */}
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all mb-8">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              Robotic SCARA Arm with Image Processing
            </h3>
            <p className="text-slate-300 mb-4 font-medium">Mechatronics &amp; Software Project</p>
            <p className="text-slate-400 leading-relaxed">
              Designed and implemented a robotic SCARA arm capable of performing pick-and-place
              operations using image processing. Worked on the mechanical design, kinematics and
              the control logic using Python and C, integrating camera input to detect objects and
              control the arm movement.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-lg text-sm text-cyan-300">
                Mechatronics
              </span>
              <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg text-sm text-blue-300">
                Image Processing
              </span>
              <span className="px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-lg text-sm text-emerald-300">
                Python &amp; C
              </span>
            </div>
          </div>

          {/* Project 2 */}
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              ROS Simulation of Robotic Arm
            </h3>
            <p className="text-slate-300 mb-4 font-medium">Simulation &amp; Robotics Project</p>
            <p className="text-slate-400 leading-relaxed">
              Built a ROS-based simulation for a robotic arm to test motion, control strategies and
              task planning in a virtual environment. Used simulation to validate design decisions
              before physical implementation and to experiment with different control algorithms.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="px-4 py-2 bg-indigo-500/20 border border-indigo-500/30 rounded-lg text-sm text-indigo-300">
                ROS
              </span>
              <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg text-sm text-blue-300">
                Robotics Simulation
              </span>
              <span className="px-4 py-2 bg-slate-500/20 border border-slate-500/30 rounded-lg text-sm text-slate-200">
                Mechatronics
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-2xl w-full text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Let&apos;s Connect
            </span>
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Interested in SDE roles, robotics projects, or internships combining software and
            mechatronics.
          </p>
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 shadow-2xl">
            <div className="space-y-4">
              <a
                href="mailto:rohan12.official@gmail.com"
                className="flex items-center justify-center p-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg transition-all shadow-lg shadow-cyan-500/20 font-medium"
              >
                <Mail className="mr-3" size={24} />
                <span>rohan12.official@gmail.com</span>
              </a>
              <a
                href="tel:6380645667"
                className="flex items-center justify-center p-4 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all border border-slate-600 font-medium"
              >
                <Phone className="mr-3" size={24} />
                <span>6380645667</span>
              </a>
              <div className="flex items-center justify-center p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                <MapPin className="mr-3" size={24} />
                <span className="text-slate-300">Chennai, Tamil Nadu</span>
              </div>
            </div>
          </div>
          <p className="mt-8 text-slate-400">Languages: English, Tamil</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 text-center text-slate-400">
        <p>&copy; 2025 Rohan K. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
