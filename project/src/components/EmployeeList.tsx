import { Trash2, Users, Mail, Building, Calendar, Eye } from 'lucide-react';
import type { Employee } from '../lib/database.types';

interface EmployeeListProps {
  employees: Employee[];
  onDelete: (id: string) => void;
  isDeleting: string | null;
}

export default function EmployeeList({ employees, onDelete, isDeleting }: EmployeeListProps) {
  if (employees.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Users className="h-12 w-12 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No employees found</h3>
        <p className="text-gray-500 text-lg">Get started by adding a new employee to your team.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {employees.map((employee, index) => (
        <div
          key={employee.id}
          className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                  {employee.full_name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{employee.full_name}</h3>
                  <p className="text-sm text-blue-600 font-medium">{employee.employee_id}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                  title="View details"
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDelete(employee.id)}
                  disabled={isDeleting === employee.id}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Delete employee"
                >
                  {isDeleting === employee.id ? (
                    <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Mail className="h-4 w-4 text-gray-600" />
                </div>
                <span className="text-gray-700 font-medium">{employee.email}</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Building className="h-4 w-4 text-gray-600" />
                </div>
                <span className="text-gray-700 font-medium">{employee.department}</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Calendar className="h-4 w-4 text-gray-600" />
                </div>
                <span className="text-gray-500">
                  Joined {new Date(employee.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
            </div>
          </div>
          
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold">
                Employee Profile
              </span>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-green-600 font-medium">Active</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
