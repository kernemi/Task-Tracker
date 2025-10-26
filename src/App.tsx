import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import ThemeToggle from "./components/ThemeToggle";
import { TaskProvider } from "./context/TaskContext";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-slate-900 dark:via-gray-900 dark:to-emerald-900 transition-colors duration-500">
          {/* Dynamic Background Pattern */}
          <div className="absolute inset-0 opacity-30 dark:opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2310b981' fill-opacity='0.1'%3E%3Cpath d='M40 40c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
          
          {/* Floating Orbs */}
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating-orb"></div>
          <div className="absolute top-40 right-20 w-40 h-40 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating-orb-delayed"></div>
          <div className="absolute bottom-20 left-1/3 w-36 h-36 bg-gradient-to-r from-lime-400 to-green-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating-orb"></div>
          
          <div className="relative z-10 flex flex-col items-center p-6 min-h-screen">
            {/* Header with Theme Toggle */}
            <div className="w-full max-w-2xl flex justify-between items-center mb-8">
              <div className="text-center flex-1">
                <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent mb-2">
                  Task Tracker
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  Organize your life, one task at a time
                </p>
              </div>
              <div className="ml-6">
                <ThemeToggle />
              </div>
            </div>

            {/* Main Content */}
            <div className="w-full max-w-2xl space-y-6">
              <AddTaskForm />
              <TaskList />
            </div>

            {/* Footer */}
            <div className="mt-12 text-center text-gray-500 dark:text-gray-400 text-sm">
              <p>Built with React, TypeScript & Tailwind CSS</p>
            </div>
          </div>
        </div>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
