import React, { useState, useEffect } from "react";
import useUser from "@/utils/useUser";
import {
  LayoutDashboard,
  Users,
  CalendarClock,
  ClipboardList,
  Building2,
  UserCheck,
  Search,
  Bell,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Plus,
  CheckCircle,
  Clock,
  AlertTriangle,
  Filter,
  Settings,
  MoreHorizontal,
  Edit,
  Trash2,
} from "lucide-react";

export default function TasksPage() {
  const { data: user, loading } = useUser();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingTasks, setLoadingTasks] = useState(true);

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      href: "/",
      active: false,
    },
    {
      icon: ClipboardList,
      label: "Tasks",
      href: "/tasks",
      active: true,
    },
    {
      icon: CalendarClock,
      label: "Calendar",
      href: "/calendar",
      active: false,
    },
    {
      icon: Users,
      label: "Team Management",
      href: "/team",
      active: false,
    },
    {
      icon: UserCheck,
      label: "Tenant Management",
      href: "/tenants",
      active: false,
    },
    {
      icon: Building2,
      label: "Properties",
      href: "/properties",
      active: false,
    },
  ];

  // Fetch tasks from API
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('/api/tasks');
        if (response.ok) {
          const tasksData = await response.json();
          setTasks(tasksData);
          setFilteredTasks(tasksData);
        } else {
          console.error('Failed to fetch tasks');
          // Fallback to sample data
          const sampleTasks = [
            {
              id: 1,
              title: "Weekly Lobby Cleaning",
              description: "Deep clean and sanitize main lobby area",
              property_name: "Sunset Apartments",
              priority: "medium",
              status: "pending",
              due_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
              assigned_to_name: "John Doe",
              category_name: "Cleaning",
              category_color: "#10B981"
            },
            {
              id: 2,
              title: "Check HVAC Systems",
              description: "Monthly inspection of all HVAC units",
              property_name: "Oak Ridge Condos",
              priority: "high",
              status: "in_progress",
              due_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
              assigned_to_name: "Jane Smith",
              category_name: "Maintenance",
              category_color: "#F59E0B"
            },
            {
              id: 3,
              title: "Repair Leaky Faucet Unit 301",
              description: "Fix reported leaky faucet in kitchen",
              property_name: "Sunset Apartments",
              priority: "urgent",
              status: "pending",
              due_date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
              assigned_to_name: null,
              category_name: "Maintenance",
              category_color: "#F59E0B"
            },
          ];
          setTasks(sampleTasks);
          setFilteredTasks(sampleTasks);
        }
      } catch (error) {
        console.error('Error fetching tasks:', error);
      } finally {
        setLoadingTasks(false);
      }
    };

    if (user) {
      fetchTasks();
    }
  }, [user]);

  // Filter tasks based on status, priority, and search term
  useEffect(() => {
    let filtered = tasks;

    if (statusFilter !== 'all') {
      filtered = filtered.filter(task => task.status === statusFilter);
    }

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(task => task.priority === priorityFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.property_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredTasks(filtered);
  }, [tasks, statusFilter, priorityFilter, searchTerm]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "urgent":
        return "text-[#E12929] dark:text-[#FF6B6B] bg-[#FFEDED] dark:bg-[#2A0A0A] border-[#E12929] dark:border-[#FF6B6B]";
      case "high":
        return "text-[#F59E0B] dark:text-[#FFA366] bg-[#FFF8E1] dark:bg-[#2A1A0A] border-[#F59E0B] dark:border-[#FFA366]";
      case "medium":
        return "text-[#4F8BFF] dark:text-[#5B94FF] bg-[#F1F5FF] dark:bg-[#0A1A2A] border-[#4F8BFF] dark:border-[#5B94FF]";
      default:
        return "text-[#10B981] dark:text-[#4ADE80] bg-[#EAF9F0] dark:bg-[#0A2A1A] border-[#10B981] dark:border-[#4ADE80]";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "text-[#10B981] dark:text-[#4ADE80] bg-[#EAF9F0] dark:bg-[#0A2A1A] border-[#10B981] dark:border-[#4ADE80]";
      case "in_progress":
        return "text-[#F59E0B] dark:text-[#FFA366] bg-[#FFF8E1] dark:bg-[#2A1A0A] border-[#F59E0B] dark:border-[#FFA366]";
      case "cancelled":
        return "text-[#E12929] dark:text-[#FF6B6B] bg-[#FFEDED] dark:bg-[#2A0A0A] border-[#E12929] dark:border-[#FF6B6B]";
      default:
        return "text-[#8A94A7] dark:text-[#A0A0A0] bg-[#F7F9FC] dark:bg-[#262626] border-[#8A94A7] dark:border-[#A0A0A0]";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={16} className="text-[#10B981] dark:text-[#4ADE80]" />;
      case "in_progress":
        return <Clock size={16} className="text-[#F59E0B] dark:text-[#FFA366]" />;
      default:
        return <AlertTriangle size={16} className="text-[#8A94A7] dark:text-[#A0A0A0]" />;
    }
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        // Update local state
        setTasks(prevTasks =>
          prevTasks.map(task =>
            task.id === taskId ? { ...task, status: newStatus } : task
          )
        );
      } else {
        console.error('Failed to update task status');
      }
    } catch (error) {
      console.error('Error updating task status:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F8FA] dark:bg-[#121212] flex items-center justify-center">
        <div className="text-[#8A94A7] dark:text-[#A0A0A0]">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F7F8FA] dark:bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#07111F] dark:text-[#E5E5E5] mb-4">
            Welcome to PropertyManager
          </h1>
          <p className="text-[#8A94A7] dark:text-[#A0A0A0] mb-8">
            Please sign in to access your tasks
          </p>
          <a
            href="/account/signin"
            className="px-6 py-3 bg-[#4F8BFF] dark:bg-[#5B94FF] text-white rounded-lg font-medium hover:bg-[#3D6FE5] dark:hover:bg-[#4F8BFF] transition-colors"
          >
            Sign In
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-[#121212] font-['Nanum_Gothic']">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 dark:bg-black dark:bg-opacity-70 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-white dark:bg-[#1E1E1E] border-r border-[#EDF0F4] dark:border-[#333333] z-50 transition-all duration-300 ease-in-out w-60 flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-[#EDF0F4] dark:border-[#333333] flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[#4F8BFF] dark:bg-[#5B94FF] rounded-lg flex items-center justify-center">
              <Building2 size={20} className="text-white" />
            </div>
            <span className="text-[#07111F] dark:text-[#E5E5E5] font-['Lato'] font-extrabold text-xl">
              PropertyManager
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto md:hidden p-1 rounded hover:bg-[#F5F7FB] dark:hover:bg-[#333333] transition-colors"
          >
            <X size={24} className="text-[#536081] dark:text-[#A0A0A0]" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                item.active
                  ? "bg-[#4F8BFF] dark:bg-[#5B94FF] text-white"
                  : "text-[#536081] dark:text-[#B0B0B0] hover:bg-[#F1F5FF] dark:hover:bg-[#2A2A2A] hover:text-[#4F8BFF] dark:hover:text-[#5B94FF]"
              }`}
            >
              <item.icon size={20} className="mr-3" />
              <span className="flex-1 text-left">{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Bottom Menu */}
        <div className="border-t border-[#EDF0F4] dark:border-[#333333] p-3 space-y-1 flex-shrink-0">
          <a
            href="/settings"
            className="w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors text-[#536081] dark:text-[#B0B0B0] hover:bg-[#F1F5FF] dark:hover:bg-[#2A2A2A] hover:text-[#4F8BFF] dark:hover:text-[#5B94FF]"
          >
            <Settings size={20} className="mr-3" />
            <span className="flex-1 text-left">Settings</span>
          </a>
          <a
            href="/account/logout"
            className="w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors text-[#E12929] dark:text-[#FF6B6B] hover:bg-[#FFEDED] dark:hover:bg-[#331111] hover:text-[#C71414] dark:hover:text-[#FF5555]"
          >
            <LogOut size={20} className="mr-3" />
            <span className="flex-1 text-left">Log Out</span>
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:ml-60">
        {/* Top Bar */}
        <header
          className="h-16 bg-white dark:bg-[#1E1E1E] border-b border-[#EDF0F4] dark:border-[#333333] flex items-center justify-between px-4 md:px-6 sticky top-0 z-30"
          style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
        >
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-1 rounded hover:bg-[#F5F7FB] dark:hover:bg-[#333333] transition-colors"
            >
              <Menu size={24} className="text-[#536081] dark:text-[#A0A0A0]" />
            </button>

            <div className="relative">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8A94A7] dark:text-[#808080]"
              />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-48 sm:w-64 md:w-72 pl-10 pr-4 py-2 bg-white dark:bg-[#2A2A2A] border border-[#E1E6ED] dark:border-[#404040] rounded-lg text-sm text-[#07111F] dark:text-[#E5E5E5] placeholder-[#8A94A7] dark:placeholder-[#808080] focus:outline-none focus:ring-2 focus:ring-[#4F8BFF] dark:focus:ring-[#5B94FF] focus:border-[#4F8BFF] dark:focus:border-[#5B94FF]"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <button className="relative p-2 bg-white dark:bg-[#2A2A2A] border border-[#E1E6ED] dark:border-[#404040] rounded-lg hover:bg-[#F5F7FB] dark:hover:bg-[#333333] transition-colors">
              <Bell size={20} className="text-[#536081] dark:text-[#A0A0A0]" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#E12929] dark:bg-[#FF6B6B] rounded-full"></span>
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#4F8BFF] dark:bg-[#5B94FF] rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">
                  {user.name?.charAt(0) || user.email?.charAt(0) || "U"}
                </span>
              </div>
              <span className="hidden sm:block text-[#07111F] dark:text-[#E5E5E5] font-medium">
                {user.name || user.email}
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-6 lg:p-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 mb-8">
            <div>
              <h1 className="text-[#07111F] dark:text-[#E5E5E5] font-['Lato'] font-extrabold text-3xl mb-2">
                Tasks
              </h1>
              <p className="text-[#8A94A7] dark:text-[#A0A0A0]">
                Manage and track all property maintenance tasks
              </p>
            </div>
            <a
              href="/tasks/new"
              className="flex items-center px-4 py-2 bg-[#4F8BFF] dark:bg-[#5B94FF] text-white rounded-lg font-medium hover:bg-[#3D6FE5] dark:hover:bg-[#4F8BFF] transition-colors"
            >
              <Plus size={20} className="mr-2" />
              New Task
            </a>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-[#8A94A7] dark:text-[#A0A0A0]" />
              <span className="text-[#07111F] dark:text-[#E5E5E5] font-medium">Filters:</span>
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-white dark:bg-[#2A2A2A] border border-[#E1E6ED] dark:border-[#404040] rounded-lg text-sm text-[#07111F] dark:text-[#E5E5E5] focus:outline-none focus:ring-2 focus:ring-[#4F8BFF] dark:focus:ring-[#5B94FF] focus:border-[#4F8BFF] dark:focus:border-[#5B94FF]"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-3 py-2 bg-white dark:bg-[#2A2A2A] border border-[#E1E6ED] dark:border-[#404040] rounded-lg text-sm text-[#07111F] dark:text-[#E5E5E5] focus:outline-none focus:ring-2 focus:ring-[#4F8BFF] dark:focus:ring-[#5B94FF] focus:border-[#4F8BFF] dark:focus:border-[#5B94FF]"
            >
              <option value="all">All Priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          {/* Tasks Table */}
          <div
            className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#EDF0F4] dark:border-[#333333] overflow-hidden"
            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
          >
            {loadingTasks ? (
              <div className="p-8 text-center">
                <div className="text-[#8A94A7] dark:text-[#A0A0A0]">Loading tasks...</div>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="p-8 text-center">
                <ClipboardList size={48} className="mx-auto mb-4 text-[#8A94A7] dark:text-[#A0A0A0]" />
                <h3 className="text-[#07111F] dark:text-[#E5E5E5] font-medium text-lg mb-2">
                  No tasks found
                </h3>
                <p className="text-[#8A94A7] dark:text-[#A0A0A0] mb-4">
                  {tasks.length === 0
                    ? "Create your first task to get started"
                    : "Try adjusting your search or filters"}
                </p>
                <a
                  href="/tasks/new"
                  className="inline-flex items-center px-4 py-2 bg-[#4F8BFF] dark:bg-[#5B94FF] text-white rounded-lg font-medium hover:bg-[#3D6FE5] dark:hover:bg-[#4F8BFF] transition-colors"
                >
                  <Plus size={20} className="mr-2" />
                  Create Task
                </a>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead className="bg-[#FAFBFC] dark:bg-[#2A2A2A] border-b border-[#EDF0F4] dark:border-[#333333]">
                    <tr>
                      <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-[#8A94A7] dark:text-[#A0A0A0] uppercase tracking-wider">
                        Task
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-[#8A94A7] dark:text-[#A0A0A0] uppercase tracking-wider">
                        Property
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-[#8A94A7] dark:text-[#A0A0A0] uppercase tracking-wider">
                        Assigned To
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-[#8A94A7] dark:text-[#A0A0A0] uppercase tracking-wider">
                        Priority
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-[#8A94A7] dark:text-[#A0A0A0] uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-[#8A94A7] dark:text-[#A0A0A0] uppercase tracking-wider">
                        Due Date
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-[#8A94A7] dark:text-[#A0A0A0] uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-[#1E1E1E] divide-y divide-[#EDF0F4] dark:divide-[#333333]">
                    {filteredTasks.map((task) => (
                      <tr
                        key={task.id}
                        className="hover:bg-[#F7F9FC] dark:hover:bg-[#262626] transition-colors"
                      >
                        <td className="px-4 sm:px-6 py-4">
                          <div className="flex items-center space-x-3">
                            {getStatusIcon(task.status)}
                            <div>
                              <p className="text-[#07111F] dark:text-[#E5E5E5] font-medium">
                                {task.title}
                              </p>
                              {task.description && (
                                <p className="text-[#8A94A7] dark:text-[#A0A0A0] text-sm">
                                  {task.description.length > 50
                                    ? `${task.description.substring(0, 50)}...`
                                    : task.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-sm text-[#07111F] dark:text-[#E5E5E5]">
                          {task.property_name || '-'}
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-sm text-[#07111F] dark:text-[#E5E5E5]">
                          {task.assigned_to_name || 'Unassigned'}
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(
                              task.priority
                            )}`}
                          >
                            {task.priority}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <button
                            onClick={() => {
                              const nextStatus = task.status === 'pending' ? 'in_progress' : 
                                               task.status === 'in_progress' ? 'completed' : 'pending';
                              updateTaskStatus(task.id, nextStatus);
                            }}
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border cursor-pointer hover:opacity-80 transition-opacity ${getStatusColor(
                              task.status
                            )}`}
                          >
                            {task.status.replace('_', ' ')}
                          </button>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <span
                            className={`text-sm ${
                              isOverdue(task.due_date)
                                ? "text-[#E12929] dark:text-[#FF6B6B] font-medium"
                                : "text-[#07111F] dark:text-[#E5E5E5]"
                            }`}
                          >
                            {formatDate(task.due_date)}
                          </span>
                          {isOverdue(task.due_date) && task.status !== 'completed' && (
                            <p className="text-xs text-[#E12929] dark:text-[#FF6B6B]">
                              Overdue
                            </p>
                          )}
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <button className="p-1 rounded hover:bg-[#F5F7FB] dark:hover:bg-[#333333] transition-colors">
                              <Edit size={16} className="text-[#536081] dark:text-[#A0A0A0]" />
                            </button>
                            <button className="p-1 rounded hover:bg-[#F5F7FB] dark:hover:bg-[#333333] transition-colors">
                              <Trash2 size={16} className="text-[#E12929] dark:text-[#FF6B6B]" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}