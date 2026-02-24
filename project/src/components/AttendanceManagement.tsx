import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Filter, Download, TrendingUp } from 'lucide-react';
import { attendanceService } from '../services/attendanceService';
import MarkAttendanceForm from './MarkAttendanceForm';
import AttendanceList from './AttendanceList';
import ErrorMessage from './ErrorMessage';
import LoadingSpinner from './LoadingSpinner';

interface AttendanceRecord {
  id: string;
  employee_id: string;
  date: string;
  status: 'Present' | 'Absent';
  created_at: string;
  employees: {
    employee_id: string;
    full_name: string;
    department: string;
  } | null;
}

export default function AttendanceManagement() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [filteredAttendance, setFilteredAttendance] = useState<AttendanceRecord[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadAttendance();
  }, []);

  useEffect(() => {
    let filtered = attendance;
    
    if (selectedDate) {
      filtered = filtered.filter(record => record.date === selectedDate);
    }
    
    if (selectedStatus) {
      filtered = filtered.filter(record => record.status === selectedStatus);
    }
    
    setFilteredAttendance(filtered);
  }, [attendance, selectedDate, selectedStatus]);

  const loadAttendance = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await attendanceService.getAllAttendance();
      setAttendance(data as AttendanceRecord[]);
    } catch (err) {
      setError('Failed to load attendance records. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAttendance = async (attendanceData: {
    employee_id: string;
    date: string;
    status: 'Present' | 'Absent';
  }) => {
    try {
      setIsSubmitting(true);
      setError(null);

      const exists = await attendanceService.checkAttendanceExists(
        attendanceData.employee_id,
        attendanceData.date
      );

      if (exists) {
        setError('Attendance already marked for this employee on this date.');
        return;
      }

      await attendanceService.markAttendance(attendanceData);
      await loadAttendance();
    } catch (err) {
      setError('Failed to mark attendance. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const exportAttendance = () => {
    const csvContent = [
      ['Employee ID', 'Employee Name', 'Department', 'Date', 'Status'],
      ...filteredAttendance.map(record => [
        record.employees?.employee_id || '',
        record.employees?.full_name || '',
        record.employees?.department || '',
        record.date,
        record.status
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'attendance.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getAttendanceStats = () => {
    const total = filteredAttendance.length;
    const present = filteredAttendance.filter(r => r.status === 'Present').length;
    const absent = filteredAttendance.filter(r => r.status === 'Absent').length;
    const rate = total > 0 ? ((present / total) * 100).toFixed(1) : '0';
    
    return { total, present, absent, rate };
  };

  const stats = getAttendanceStats();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Attendance Management
          </h1>
          <p className="text-gray-600 mt-2 text-lg">Track and manage employee attendance</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={exportAttendance}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-200 hover:shadow-md"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Records</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
            </div>
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
              <CalendarIcon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Present</p>
              <p className="text-3xl font-bold text-green-600 mt-1">{stats.present}</p>
            </div>
            <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Absent</p>
              <p className="text-3xl font-bold text-red-600 mt-1">{stats.absent}</p>
            </div>
            <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl">
              <CalendarIcon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Attendance Rate</p>
              <p className="text-3xl font-bold text-purple-600 mt-1">{stats.rate}%</p>
            </div>
            <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>
      {error && <ErrorMessage message={error} onDismiss={() => setError(null)} />}

      <MarkAttendanceForm onSubmit={handleMarkAttendance} isSubmitting={isSubmitting} />

      <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Attendance Records</h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none bg-white"
              >
                <option value="">All Status</option>
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="mb-4 text-sm text-gray-600">
          Showing {filteredAttendance.length} of {attendance.length} records
        </div>
        
        <AttendanceList attendance={filteredAttendance} />
      </div>
    </div>
  );
}
