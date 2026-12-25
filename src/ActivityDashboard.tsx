import { useEffect, useState, useRef } from 'react';
import { ArrowLeft, GitBranch, Flame, Award, Code, ExternalLink } from 'lucide-react';

interface GitHubStats {
  public_repos: number;
  followers: number;
  following: number;
  public_gists: number;
  avatar_url: string;
  updated_at: string;
}

const GITHUB_USERNAME = 'srinivasJ29';
const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

export function StreakDashboard({
  total,
  currentStreak,
  longestStreak,
  currentRange,
  longestRange,
  activeRange,
  themeColor
}: {
  total: number;
  currentStreak: number;
  longestStreak: number;
  currentRange: string;
  longestRange: string;
  activeRange: string;
  themeColor: string;
}) {
  const isAccent = themeColor === 'cyan';
  const ringColor = isAccent ? 'stroke-[#8B5CF6]' : 'stroke-[#F59E0B]';
  const labelColor = isAccent ? 'text-[#A78BFA]' : 'text-[#FCD34D]';

  return (
    <div className="glass-panel p-5 sm:p-6 rounded-3xl grid grid-cols-3 gap-3 items-center w-full">
      <div className="text-center pr-2 border-r border-white/[0.08]">
        <span className="block font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">{total.toLocaleString()}</span>
        <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-widest text-[#9CA3AF] mt-1 block">Contributions</span>
        <span className="font-mono text-[9px] text-[#6B7280] mt-1 hidden sm:block truncate">{activeRange}</span>
      </div>

      <div className="flex flex-col items-center justify-center px-1">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.08)" strokeWidth="5.5" fill="transparent" />
            <circle
              cx="50"
              cy="50"
              r="40"
              strokeWidth="5.5"
              fill="transparent"
              className={`transition-all duration-1000 ease-out ${ringColor}`}
              strokeDasharray={2 * Math.PI * 40}
              strokeDashoffset={currentStreak > 0 ? 0 : 2 * Math.PI * 40}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <Flame size={13} className={`${labelColor} mb-0.5`} fill="currentColor" />
            <span className="font-display text-xl sm:text-2xl font-bold text-white leading-none">{currentStreak}</span>
          </div>
        </div>
        <span className={`font-mono text-[9.5px] sm:text-[10px] uppercase tracking-widest font-semibold mt-2 ${labelColor}`}>Current</span>
        <span className="font-mono text-[9px] text-[#6B7280] mt-0.5 hidden sm:block truncate">{currentRange}</span>
      </div>

      <div className="text-center pl-2 border-l border-white/[0.08]">
        <span className="block font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">{longestStreak}</span>
        <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-widest text-[#9CA3AF] mt-1 block">Longest</span>
        <span className="font-mono text-[9px] text-[#6B7280] mt-1 hidden sm:block truncate">{longestRange}</span>
      </div>
    </div>
  );
}

export function ContributionGraphCard({
  type,
  grid
}: {
  type: 'github' | 'leetcode';
  grid: Array<{ date: string; count: number; dateKey: string }>;
}) {
  const [hoveredCell, setHoveredCell] = useState<{ date: string; count: number } | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(1);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
      setTimeout(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
          handleScroll();
        }
      }, 100);
    }
  }, [grid]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll > 0) setScrollProgress(scrollLeft / maxScroll);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!scrollRef.current) return;
    const val = parseFloat(e.target.value);
    setScrollProgress(val);
    const { scrollWidth, clientWidth } = scrollRef.current;
    scrollRef.current.scrollLeft = val * (scrollWidth - clientWidth);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: Math.min(rect.width - 170, Math.max(8, e.clientX - rect.left + 12)),
      y: Math.max(8, e.clientY - rect.top - 36)
    });
  };

  const getCellColor = (count: number) => {
    if (type === 'github') {
      if (count === 0) return 'bg-white/[0.05]';
      if (count <= 2) return 'bg-[#0E4429]';
      if (count <= 4) return 'bg-[#006D32]';
      if (count <= 7) return 'bg-[#26A641]';
      return 'bg-[#34D399]';
    }
    if (count === 0) return 'bg-white/[0.05]';
    if (count <= 2) return 'bg-[#451A03]';
    if (count <= 5) return 'bg-[#92400E]';
    if (count <= 10) return 'bg-[#D97706]';
    return 'bg-[#FBBF24]';
  };

  // Compute accurate chronological month labels from actual grid data
  const monthLabels: string[] = [];
  let lastMonth = '';
  for (let i = 0; i < grid.length; i += 28) {
    const m = new Date(grid[i].dateKey).toLocaleDateString(undefined, { month: 'short' });
    if (m !== lastMonth) {
      monthLabels.push(m);
      lastMonth = m;
    }
  }

  return (
    <div className="glass-panel p-5 sm:p-6 rounded-3xl relative flex flex-col gap-5">
      <div className="flex justify-between items-center font-mono text-xs text-[#9CA3AF]">
        <span className="font-semibold text-white uppercase tracking-wider text-[11px]">
          {type === 'github' ? 'GitHub Contribution Heatmap' : 'Submissions'}
        </span>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="text-[#A78BFA] hover:text-white transition-colors inline-flex items-center gap-1">
          @{GITHUB_USERNAME} <ExternalLink size={11} />
        </a>
      </div>

      <div className="relative bg-[#06070A] p-4 sm:p-5 rounded-2xl border border-white/[0.06] flex flex-col gap-3">
        <div className="flex justify-between pl-8 font-mono text-[9.5px] text-[#6B7280] select-none overflow-hidden">
          {monthLabels.map((m, i) => <span key={i}>{m}</span>)}
        </div>

        <div className="flex relative">
          <div className="flex flex-col justify-between font-mono text-[9px] text-[#6B7280] pr-2 w-8 py-1 select-none text-right h-24">
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
          </div>

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex-1 overflow-x-auto scrollbar-none select-none"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredCell(null)}
          >
            <div className="grid grid-flow-col grid-rows-7 gap-[3px] min-w-[660px] h-24">
              {grid.map((cell, idx) => (
                <div
                  key={idx}
                  className={`w-[10px] h-[10px] rounded-[2px] cursor-pointer transition-transform hover:scale-125 ${getCellColor(cell.count)}`}
                  onMouseEnter={() => setHoveredCell({ date: cell.date, count: cell.count })}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-1 flex flex-col gap-1.5">
          <input
            type="range"
            min="0"
            max="1"
            step="0.005"
            value={scrollProgress}
            onChange={handleSliderChange}
            className="w-full accent-[#8B5CF6] bg-white/[0.1] h-1 rounded-full appearance-none cursor-pointer"
          />
          <div className="flex justify-between font-mono text-[9px] uppercase tracking-widest text-[#6B7280]">
            <span>1 year ago</span>
            <span className="text-[#A78BFA]">Today</span>
          </div>
        </div>

        <div className="flex justify-between items-center font-mono text-[10px] text-[#6B7280] pt-1">
          <span>Public activity</span>
          <div className="flex gap-[3px] items-center">
            <span>Less</span>
            <span className="w-[9px] h-[9px] rounded-[2px] bg-white/[0.05]" />
            <span className="w-[9px] h-[9px] rounded-[2px] bg-[#0E4429]" />
            <span className="w-[9px] h-[9px] rounded-[2px] bg-[#006D32]" />
            <span className="w-[9px] h-[9px] rounded-[2px] bg-[#26A641]" />
            <span className="w-[9px] h-[9px] rounded-[2px] bg-[#34D399]" />
            <span>More</span>
          </div>
        </div>

        {hoveredCell && (
          <div
            className="absolute z-30 pointer-events-none bg-[#0C0E14] border border-white/[0.15] px-3 py-1.5 rounded-lg font-mono text-[11px] shadow-xl text-white whitespace-nowrap"
            style={{ left: `${tooltipPos.x}px`, top: `${tooltipPos.y}px` }}
          >
            <strong>{hoveredCell.count === 0 ? 'No' : hoveredCell.count}</strong> contributions · {hoveredCell.date}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ActivityDashboard({ onBack }: { onBack: () => void }) {
  const [github, setGithub] = useState<GitHubStats | null>(null);
  const [gitContributions, setGitContributions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchData = async () => {
      try {
        const [gitRes, gitContribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`)
        ]);

        if (gitRes.ok) setGithub(await gitRes.json());
        if (gitContribRes.ok) {
          const data = await gitContribRes.json();
          setGitContributions(data.contributions || []);
        }
        if (!gitRes.ok && !gitContribRes.ok) setFetchError(true);
      } catch (err) {
        console.error('Error fetching GitHub dashboard stats:', err);
        setFetchError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const calculateStreakStats = (contributions: Array<{ count: number; date: string }>) => {
    const total = contributions.reduce((acc, curr) => acc + curr.count, 0);
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    let currentStart = '';
    let currentEnd = '';
    let longestStart = '';
    let longestEnd = '';
    let tempStart = '';

    const sorted = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
    for (const day of sorted) {
      if (day.count > 0) {
        if (tempStreak === 0) tempStart = day.date;
        tempStreak++;
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
          longestStart = tempStart;
          longestEnd = day.date;
        }
      } else {
        tempStreak = 0;
      }
    }

    let checkIdx = sorted.length - 1;
    if (checkIdx >= 0) {
      if (sorted[checkIdx].count === 0 && checkIdx > 0 && sorted[checkIdx - 1].count > 0) checkIdx--;
      if (sorted[checkIdx].count > 0) {
        currentEnd = sorted[checkIdx].date;
        while (checkIdx >= 0 && sorted[checkIdx].count > 0) {
          currentStreak++;
          currentStart = sorted[checkIdx].date;
          checkIdx--;
        }
      }
    }

    const fmt = (s: string, e: string) => {
      if (!s || !e) return '—';
      const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
      return `${new Date(s).toLocaleDateString(undefined, opts)} – ${new Date(e).toLocaleDateString(undefined, opts)}`;
    };

    return {
      total,
      currentStreak,
      longestStreak,
      currentRange: fmt(currentStart, currentEnd),
      longestRange: fmt(longestStart, longestEnd),
      activeRange: sorted.length > 0 ? `${new Date(sorted[0].date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} – Present` : '—'
    };
  };

  const generateGitGrid = () => {
    const dates = [];
    const today = new Date();
    for (let i = 364; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const match = gitContributions.find(c => c.date === dateStr);
      dates.push({
        date: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
        count: match ? match.count : 0,
        dateKey: dateStr
      });
    }
    return dates;
  };

  const gitGrid = generateGitGrid();
  const gitStreak = calculateStreakStats(gitGrid.map(cell => ({ count: cell.count, date: cell.dateKey })));

  return (
    <div className="min-h-screen bg-[#06070A] text-[#F4F5F7] architectural-grid py-10 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">

        {/* Top Bar */}
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-white/[0.08] pb-5">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D1D5DB] hover:text-white border border-white/[0.12] hover:border-white/30 bg-white/[0.03] rounded-full px-4 py-2 transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> Back
          </button>
          <span className="eyebrow-label text-[#A78BFA]">Developer Activity Console</span>
        </div>

        {loading ? (
          <div className="glass-panel rounded-3xl p-20 flex flex-col items-center justify-center gap-4">
            <div className="w-10 h-10 rounded-full border-2 border-[#8B5CF6] border-t-transparent animate-spin" />
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#9CA3AF]">Fetching live GitHub analytics...</p>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {fetchError && (
              <div className="rounded-2xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-5 py-3 font-mono text-xs text-[#FCD34D]">
                Live GitHub stats could not be loaded right now. Showing profile highlights below.
              </div>
            )}

            {/* Profile Summary */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                {github?.avatar_url ? (
                  <img
                    src={github.avatar_url}
                    alt="Srinivas J GitHub Avatar"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-white/[0.15] object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#F59E0B] p-[1.5px]">
                    <div className="w-full h-full rounded-[14px] bg-[#0B0D14] flex items-center justify-center font-display text-2xl font-bold text-white">
                      SJ
                    </div>
                  </div>
                )}
                <div>
                  <h2 className="font-display text-2xl font-bold text-white tracking-tight">Srinivas J</h2>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF] mt-1">
                    Madurai, Tamil Nadu · @{GITHUB_USERNAME}
                  </p>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A78BFA] hover:text-white mt-2 transition-colors"
                  >
                    Open GitHub <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 sm:gap-8 border-t sm:border-t-0 sm:border-l border-white/[0.08] pt-5 sm:pt-0 sm:pl-8 w-full sm:w-auto text-center sm:text-left">
                <div>
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-white">{github?.public_repos ?? '—'}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">Repos</span>
                </div>
                <div>
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-white">{gitStreak.total.toLocaleString()}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">Contributions</span>
                </div>
                <div>
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-white">{github?.followers ?? '—'}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">Followers</span>
                </div>
              </div>
            </div>

            {/* Heatmap & Streak */}
            <StreakDashboard
              total={gitStreak.total}
              currentStreak={gitStreak.currentStreak}
              longestStreak={gitStreak.longestStreak}
              currentRange={gitStreak.currentRange}
              longestRange={gitStreak.longestRange}
              activeRange={gitStreak.activeRange}
              themeColor="cyan"
            />
            <ContributionGraphCard type="github" grid={gitGrid} />

            {/* Profile Highlights */}
            <div className="glass-panel rounded-3xl p-7 sm:p-9">
              <p className="eyebrow-label text-[#A78BFA] mb-2">— Overview</p>
              <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-6">
                Engineering Highlights
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    icon: Code,
                    accent: '#A78BFA',
                    title: 'AI-Integrated Full-Stack Builds',
                    body: <>Delivered <strong>four AI-integrated full-stack applications</strong> as a CSE undergraduate, including EarthAI, Hand Sign Recognition, and NatureKart.</>
                  },
                  {
                    icon: GitBranch,
                    accent: '#F59E0B',
                    title: 'Industry Internship Experience',
                    body: <>Completed internships as a <strong>Software Developer Intern at SSM Groups Private Limited</strong> (Jul–Aug 2026) and <strong>Data Analytics Intern at Osiz Technologies, Madurai</strong> (2025).</>
                  },
                  {
                    icon: Award,
                    accent: '#38BDF8',
                    title: 'NPTEL & AI Certifications',
                    body: <>Earned <strong>NPTEL Gold in Human Computer Interaction</strong> and <strong>Silver in Internet of Things</strong>, plus Anthropic AI, Google Gemini Certified Student, Microsoft Generative AI, and MongoDB certifications.</>
                  },
                  {
                    icon: Flame,
                    accent: '#34D399',
                    title: 'Modern Full-Stack & ML Stack',
                    body: <>Hands-on with <strong>React.js, Node.js, Express.js, MongoDB, MySQL</strong>, Python, TensorFlow, PyTorch, OpenCV, Prompt Engineering, and Generative AI workflows.</>
                  }
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div key={card.title} className="rounded-2xl bg-[#06070A]/80 border border-white/[0.07] p-5 flex gap-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-white/[0.08]" style={{ backgroundColor: `${card.accent}18` }}>
                        <Icon className="w-5 h-5" style={{ color: card.accent }} />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-semibold text-white mb-1">{card.title}</h4>
                        <p className="text-sm text-[#9CA3AF] leading-relaxed">{card.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
