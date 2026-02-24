import { useState } from 'react';
import { UserPlus, X } from 'lucide-react';

interface AddEmployeeFormProps {
  onSubmit: (employee: {
    employee_id: string;
    full_name: string;
    email: string;
    department: string;
  }) => Promise<void>;
  isSubmitting: boolean;
}

export default function AddEmployeeForm({ onSubmit, isSubmitting }: AddEmployeeFormProps) {
  const [formData, setFormData] = useState({
    employee_id: '',
    full_name: '',
    email: '',
    department: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
    setFormData({
      employee_id: '',
      full_name: '',
      email: '',
      department: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-8 border border-white/20">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl">
            <UserPlus className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Add New Employee</h2>
            <p className="text-gray-600">Fill in the details to add a new team member</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="employee_id" className="block text-sm font-semibold text-gray-700 mb-2">
            Employee ID
          </label>
          <input
            type="text"
            name="employee_id"
            id="employee_id"
            required
            value={formData.employee_id}
            onChange={handleChange}
            className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:ring-2 transition-all duration-200 px-4 py-3 border text-lg"
            placeholder="EMP001"
          />
        </div>

        <div>
          <label htmlFor="full_name" className="block text-sm font-semibold text-gray-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="full_name"
            id="full_name"
            required
            value={formData.full_name}
            onChange={handleChange}
            className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:ring-2 transition-all duration-200 px-4 py-3 border text-lg"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            id="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:ring-2 transition-all duration-200 px-4 py-3 border text-lg"
            placeholder="john@company.com"
          />
        </div>

        <div>
          <label htmlFor="department" className="block text-sm font-semibold text-gray-700 mb-2">
            Department
          </label>
          <input
            type="text"
            name="department"
            id="department"
            required
            value={formData.department}
            onChange={handleChange}
            className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:ring-2 transition-all duration-200 px-4 py-3 border text-lg"
            placeholder="Engineering"
          />
        </div>
        </div>

        <div className="mt-8 flex items-center justify-end gap-4">
          <button
            type="button"
            className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all duration-200 font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 font-semibold"
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Adding Employee...
              </div>
            ) : (
              'Add Employee'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
