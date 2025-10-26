import React, { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Task } from "../types/task";

interface TaskContextType {
  tasks: Task[];
  addTask: (title: string, description?: string, priority?: "low" | "medium" | "high", dueDate?: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  editTask: (id: string, updates: Partial<Task>) => void;
  filterTasks: (filter: "all" | "pending" | "completed") => void;
  sortTasks: (sortBy: "created" | "priority" | "dueDate") => void;
  searchTasks: (query: string) => void;
  clearFilters: () => void;
  filteredTasks: Task[];
  searchQuery: string;
  currentFilter: "all" | "pending" | "completed";
  currentSort: "created" | "priority" | "dueDate";
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [searchQuery, setSearchQuery] = useState(() => {
    const saved = localStorage.getItem("taskSearchQuery");
    return saved || "";
  });
  
  const [currentFilter, setCurrentFilter] = useState<"all" | "pending" | "completed">(() => {
    const saved = localStorage.getItem("taskFilter");
    return (saved as "all" | "pending" | "completed") || "all";
  });
  
  const [currentSort, setCurrentSort] = useState<"created" | "priority" | "dueDate">(() => {
    const saved = localStorage.getItem("taskSort");
    return (saved as "created" | "priority" | "dueDate") || "created";
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Save filter states to localStorage
  useEffect(() => {
    localStorage.setItem("taskSearchQuery", searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    localStorage.setItem("taskFilter", currentFilter);
  }, [currentFilter]);

  useEffect(() => {
    localStorage.setItem("taskSort", currentSort);
  }, [currentSort]);

  const addTask = (title: string, description?: string, priority: "low" | "medium" | "high" = "medium", dueDate?: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
      priority,
      dueDate,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const editTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const filterTasks = (filter: "all" | "pending" | "completed") => {
    setCurrentFilter(filter);
  };

  const sortTasks = (sortBy: "created" | "priority" | "dueDate") => {
    setCurrentSort(sortBy);
  };

  const searchTasks = (query: string) => {
    setSearchQuery(query);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setCurrentFilter("all");
    setCurrentSort("created");
  };

  // Filter and sort tasks
  const filteredTasks = React.useMemo(() => {
    let filtered = tasks;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (currentFilter === "pending") {
      filtered = filtered.filter((task) => !task.completed);
    } else if (currentFilter === "completed") {
      filtered = filtered.filter((task) => task.completed);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (currentSort) {
        case "priority":
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case "dueDate":
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        case "created":
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return filtered;
  }, [tasks, searchQuery, currentFilter, currentSort]);

  return (
    <TaskContext.Provider 
      value={{ 
        tasks, 
        addTask, 
        toggleTask, 
        deleteTask, 
        editTask,
        filterTasks,
        sortTasks,
        searchTasks,
        clearFilters,
        filteredTasks,
        searchQuery,
        currentFilter,
        currentSort
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used inside TaskProvider");
  return context;
};
