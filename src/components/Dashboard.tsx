import { useState, useEffect } from 'react';
import { Users, Calendar, TrendingUp, Clock, UserCheck, UserX, Award, Target, Activity } from 'lucide-react';
import { employeeService } from '../services/employeeService';
import { attendanceService } from '../services/attendanceService';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import StatsChart from './StatsChart';

interface DashboardStats {
  totalEmployees: number;
  todayPresent: number;
  todayAbsent: number;
  attendanceRate: number;
  recentAttendance: Array<{
    id: string;
    date: string;
    status: 'Present' | 'Absent';
    employees: {
      employee_id: string;
      full_name: string;
      department: string;
    } | null;
  }>;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [employees, attendance] = await Promise.all([
        employeeService.getAllEmployees(),
        attendanceService.getAllAttendance()
      ]);

      const today = new Date().toISOString().split('T')[0];
      const todayAttendance = attendance.filter(record => record.date === today);
      
      const todayPresent = todayAttendance.filter(record => record.status === 'Present').length;
      const todayAbsent = todayAttendance.filter(record => record.status === 'Absent').length;
      
      const totalAttendanceRecords = attendance.length;
      const presentRecords = attendance.filter(record => record.status === 'Present').length;
      const attendanceRate = totalAttendanceRecords > 0 ? (presentRecords / totalAttendanceRecords) * 100 : 0;

      const recentAttendance = attendance.slice(0, 5);

      setStats({
        totalEmployees: employees.length,
        todayPresent,
        todayAbsent,
        attendanceRate,
        recentAttendance
      });
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onDismiss={() => setError(null)} />;
  }

  if (!stats) {
    return null;
  }

  const statCards = [
    {
      title: 'Total Employees',
      value: stats.totalEmployees,
      icon: Users,
      color: 'blue',
      bgGradient: 'from-blue-500 to-blue-600',
      change: '+12%',
      changeType: 'positive' as const
    },
    {
      title: 'Present Today',
      value: stats.todayPresent,
      icon: UserCheck,
      color: 'green',
      bgGradient: 'from-green-500 to-green-600',
      change: '+5%',
      changeType: 'positive' as const
    },
    {
      title: 'Absent Today',
      value: stats.todayAbsent,
      icon: UserX,
      color: 'red',
      bgGradient: 'from-red-500 to-red-600',
      change: '-2%',
      changeType: 'negative' as const
    },
    {
      title: 'Attendance Rate',
      value: `${stats.attendanceRate.toFixed(1)}%`,
      icon: TrendingUp,
      color: 'purple',
      bgGradient: 'from-purple-500 to-purple-600',
      change: '+3.2%',
      changeType: 'positive' as const
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-2 text-lg">Overview of your HR metrics and insights</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 bg-white/80 px-4 py-2 rounded-xl border border-gray-200">
            <Clock className="h-4 w-4" />
            Last updated: {new Date().toLocaleTimeString()}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 transform hover:scale-105">
            <Activity className="h-4 w-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {statCards.map((card, index) => (
          <div
            key={card.title}
            className="relative overflow-hidden bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">{card.title}</p>
                  <p className="text-4xl font-bold text-gray-900 mb-2">{card.value}</p>
                  <div className="flex items-center gap-1">
                    <span className={`text-sm font-medium ${
                      card.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {card.change}
                    </span>
                    <span className="text-xs text-gray-500">vs last month</span>
                  </div>
                </div>
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${card.bgGradient} shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="h-8 w-8 text-white" />
                </div>
              </div>
            </div>
            <div className={`h-2 bg-gradient-to-r ${card.bgGradient} opacity-80`} />
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">Attendance Trends</h3>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Present</span>
              <div className="w-3 h-3 bg-red-500 rounded-full ml-4"></div>
              <span className="text-sm text-gray-600">Absent</span>
            </div>
          </div>
          <StatsChart />
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">Department Overview</h3>
            <Award className="h-6 w-6 text-yellow-500" />
          </div>
          <div className="space-y-4">
            {['Engineering', 'Marketing', 'Sales', 'HR'].map((dept, index) => (
              <div key={dept} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full ${
                    index === 0 ? 'bg-blue-500' : 
                    index === 1 ? 'bg-green-500' : 
                    index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                  }`}></div>
                  <span className="font-medium text-gray-900">{dept}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">{Math.floor(Math.random() * 20) + 5} employees</span>
                  <Target className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
              <Calendar className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Recent Attendance Activity</h2>
          </div>
        </div>
        
        {stats.recentAttendance.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="h-10 w-10 text-gray-400" />
            </div>
            <p className="text-gray-500 text-lg">No recent attendance records</p>
            <p className="text-gray-400 text-sm mt-2">Activity will appear here once employees start marking attendance</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {stats.recentAttendance.map((record) => (
              <div key={record.id} className="p-6 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300 ${
                      record.status === 'Present' 
                        ? 'bg-gradient-to-br from-green-400 to-green-600 text-white' 
                        : 'bg-gradient-to-br from-red-400 to-red-600 text-white'
                    }`}>
                      {record.status === 'Present' ? <UserCheck className="h-5 w-5" /> : <UserX className="h-5 w-5" />}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg">
                        {record.employees?.full_name}
                      </p>
                      <p className="text-sm text-gray-600 font-medium">
                        {record.employees?.employee_id} • {record.employees?.department}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold shadow-lg ${
                      record.status === 'Present'
                        ? 'bg-gradient-to-r from-green-400 to-green-600 text-white'
                        : 'bg-gradient-to-r from-red-400 to-red-600 text-white'
                    }`}>
                      {record.status}
                    </span>
                    <p className="text-sm text-gray-500 mt-2 font-medium">
                      {new Date(record.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}