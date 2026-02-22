import { useState, useEffect } from "react";

// 1. 定义 TypeScript 接口
interface Job {
  id: number;
  car: string;
  task: string;
  status: "blue" | "red" | "yellow" | "green";
  isPriority: boolean;
  inHouse: boolean;
}

// 2. Mock 数据
const mockJobs: Job[] = [
  {
    id: 1,
    car: "2019 Toyota Camry",
    task: "Brake Pad Replacement",
    status: "green",
    isPriority: true,
    inHouse: true,
  },
  {
    id: 2,
    car: "2021 Ford F-150",
    task: "Engine Diagnostic",
    status: "yellow",
    isPriority: false,
    inHouse: true,
  },
  {
    id: 3,
    car: "2018 Honda Civic",
    task: "Transmission Rebuild",
    status: "red",
    isPriority: false,
    inHouse: false,
  },
];

const statusColors: Record<Job["status"], string> = {
  blue: "bg-blue-500",
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
};

// 3. 带秒表的动态任务卡片
const JobCard = ({ job }: { job: Job }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // 物理引擎：核心计时器逻辑
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval); // 清理函数，防止内存泄漏
  }, [isRunning]);

  // 格式化时间为 HH:MM:SS
  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600)
      .toString()
      .padStart(2, "0");
    const m = Math.floor((totalSeconds % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const s = (totalSeconds % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return (
    <div
      className={`mb-4 rounded-xl shadow-sm border-l-4 bg-white overflow-hidden transition-all duration-300 ${job.isPriority ? "border-orange-500" : "border-gray-200"}`}
    >
      {/* 默认显示的卡片头部 (点击展开详情) */}
      <div
        className={`p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 ${job.isPriority ? "bg-orange-50" : "bg-white"}`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-4">
          <div
            className={`w-4 h-4 rounded-full shadow-inner ${statusColors[job.status]}`}
          ></div>
          <div>
            <h3 className="font-bold text-gray-800 text-lg">{job.car}</h3>
            <p className="text-gray-500 text-sm">{job.task}</p>
          </div>
        </div>

        <div className="flex flex-col items-end space-y-2">
          {job.isPriority && (
            <span className="px-2 py-1 text-xs font-bold text-orange-600 bg-orange-100 rounded-md">
              PRIORITY
            </span>
          )}
          <span className="text-sm font-medium text-gray-400">
            {job.inHouse ? "🏠 In-House" : "🚚 Out-House"}
          </span>
        </div>
      </div>

      {/* 隐藏的秒表与笔记区域 (展开后可见) */}
      {isExpanded && (
        <div className="p-5 border-t border-gray-100 bg-slate-50 flex flex-col items-center animate-fade-in">
          {/* 巨大的数字秒表 */}
          <div className="text-5xl font-mono font-black text-gray-800 mb-6 tracking-widest drop-shadow-sm">
            {formatTime(seconds)}
          </div>

          {/* 巨大的开始/暂停按钮 */}
          <div className="flex space-x-3 w-full mb-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsRunning(!isRunning);
              }}
              className={`flex-1 py-4 rounded-xl font-bold text-white text-lg shadow-md transition-all active:scale-95 ${isRunning ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}`}
            >
              {isRunning ? "⏸ PAUSE JOB" : "▶ START JOB"}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsRunning(false);
                setSeconds(0);
              }}
              className="px-6 py-4 rounded-xl font-bold text-gray-700 bg-gray-200 hover:bg-gray-300 shadow-sm active:scale-95"
            >
              ⏹ RESET
            </button>
          </div>

          {/* 技术笔记输入框 */}
          <div className="w-full">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Tech Notes / Inspection
            </label>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Type your assessment here..."
              rows={3}
              onClick={(e) => e.stopPropagation()}
            ></textarea>
          </div>
        </div>
      )}
    </div>
  );
};

// 4. 主容器
export default function App() {
  const priorityJobs = mockJobs.filter((job) => job.isPriority);
  const regularJobs = mockJobs.filter((job) => !job.isPriority);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:max-w-md md:mx-auto md:border-x md:shadow-2xl md:bg-gray-50">
      <header className="flex justify-between items-center py-4 border-b border-gray-200 mb-4">
        <button className="text-2xl">🍔</button>
        <h1 className="text-2xl font-black text-gray-800 tracking-tight">
          Active Jobs
        </h1>
        <div className="w-10 h-10 bg-blue-600 text-white font-bold rounded-full flex items-center justify-center shadow-inner">
          DL
        </div>
      </header>

      <div className="flex justify-between text-xs font-bold text-gray-500 mb-6 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center">
          <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span> READY
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>{" "}
          PAUSED
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span> DONE
        </div>
      </div>

      {priorityJobs.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-black text-orange-500 uppercase mb-3 tracking-widest pl-1">
            Priority Tasks
          </h2>
          {priorityJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      <div>
        <h2 className="text-xs font-black text-gray-400 uppercase mb-3 tracking-widest pl-1">
          All Tasks
        </h2>
        {regularJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
