// 1. 定义高度严谨的 TypeScript 实体接口 (架构师操作)
interface Job {
  id: number;
  car: string;
  task: string;
  status: "blue" | "red" | "yellow" | "green";
  isPriority: boolean;
  inHouse: boolean;
}

// 2. 注入 Mock 数据，强制遵循 Job 接口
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

// 3. 颜色字典类型化
const statusColors: Record<Job["status"], string> = {
  blue: "bg-blue-500", // Completed + Invoiced
  red: "bg-red-500", // Completed
  yellow: "bg-yellow-500", // Paused
  green: "bg-green-500", // Ready-to-work
};

// 4. 组件属性严格类型化
const JobCard = ({ job }: { job: Job }) => {
  return (
    <div
      className={`p-4 mb-4 rounded-xl shadow-sm border-l-4 bg-white flex items-center justify-between ${job.isPriority ? "border-orange-500 bg-orange-50" : "border-gray-200"}`}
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
  );
};

export default function App() {
  const priorityJobs = mockJobs.filter((job) => job.isPriority);
  const regularJobs = mockJobs.filter((job) => !job.isPriority);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:max-w-md md:mx-auto md:border-x md:shadow-lg">
      <header className="flex justify-between items-center py-4 border-b border-gray-200 mb-4">
        <button className="text-2xl">🍔</button>
        <h1 className="text-xl font-bold text-gray-800">My Jobs</h1>
        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm">
          DL
        </div>
      </header>

      <div className="flex justify-between text-xs text-gray-500 mb-6 bg-white p-2 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center">
          <span className="w-3 h-3 bg-green-500 rounded-full mr-1"></span> Ready
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 bg-yellow-500 rounded-full mr-1"></span>{" "}
          Paused
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 bg-red-500 rounded-full mr-1"></span> Done
        </div>
      </div>

      {priorityJobs.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-gray-400 uppercase mb-2 tracking-wider">
            Priority Tasks
          </h2>
          {priorityJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      <div>
        <h2 className="text-sm font-bold text-gray-400 uppercase mb-2 tracking-wider">
          All Tasks
        </h2>
        {regularJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
