import { useState, useEffect } from 'react';
import { Search, Filter, Download, Plus } from 'lucide-react';
import { employeeService } from '../services/employeeService';
import type { Employee } from '../lib/database.types';
import AddEmployeeForm from './AddEmployeeForm';
import EmployeeList from './EmployeeList';
import ErrorMessage from './ErrorMessage';
import LoadingSpinner from './LoadingSpinner';

export default function EmployeeManagement() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  useEffect(() => {
    let filtered = employees;
    
    if (searchTerm) {
      filtered = filtered.filter(emp => 
        emp.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.employee_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedDepartment) {
      filtered = filtered.filter(emp => emp.department === selectedDepartment);
    }
    
    setFilteredEmployees(filtered);
  }, [employees, searchTerm, selectedDepartment]);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
    } catch (err) {
      setError('Failed to load employees. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = async (employeeData: {
    employee_id: string;
    full_name: string;
    email: string;
    department: string;
  }) => {
    try {
      setIsSubmitting(true);
      setError(null);

      const employeeIdExists = await employeeService.checkEmployeeIdExists(employeeData.employee_id);
      if (employeeIdExists) {
        setError('Employee ID already exists. Please use a unique ID.');
        return;
      }

      const emailExists = await employeeService.checkEmailExists(employeeData.email);
      if (emailExists) {
        setError('Email address already exists. Please use a unique email.');
        return;
      }

      await employeeService.addEmployee(employeeData);
      await loadEmployees();
      setShowAddForm(false);
    } catch (err) {
      setError('Failed to add employee. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteEmployee = async (id: string) => {
    if (!confirm('Are you sure you want to delete this employee? This will also delete all their attendance records.')) {
      return;
    }

    try {
      setIsDeleting(id);
      setError(null);
      await employeeService.deleteEmployee(id);
      await loadEmployees();
    } catch (err) {
      setError('Failed to delete employee. Please try again.');
      console.error(err);
    } finally {
      setIsDeleting(null);
    }
  };

  const departments = [...new Set(employees.map(emp => emp.department))];

  const exportEmployees = () => {
    const csvContent = [
      ['Employee ID', 'Full Name', 'Email', 'Department', 'Created At'],
      ...filteredEmployees.map(emp => [
        emp.employee_id,
        emp.full_name,
        emp.email,
        emp.department,
        new Date(emp.created_at).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'employees.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Employee Management
          </h1>
          <p className="text-gray-600 mt-2 text-lg">Manage your workforce efficiently</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={exportEmployees}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-200 hover:shadow-md"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            <Plus className="h-4 w-4" />
            Add Employee
          </button>
        </div>
      </div>

      {error && <ErrorMessage message={error} onDismiss={() => setError(null)} />}

      {showAddForm && (
        <div className="transform transition-all duration-300 ease-out">
          <AddEmployeeForm onSubmit={handleAddEmployee} isSubmitting={isSubmitting} />
        </div>
      )}

      <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Employee Directory</h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 w-64"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none bg-white"
              >
                <option value="">All Departments</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <div className="mb-4 text-sm text-gray-600">
          Showing {filteredEmployees.length} of {employees.length} employees
        </div>
        
        <EmployeeList
          employees={filteredEmployees}
          onDelete={handleDeleteEmployee}
          isDeleting={isDeleting}
        />
      </div>
    </div>
  );
}
