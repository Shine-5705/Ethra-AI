import { supabase } from '../lib/supabase';

interface EmployeeInsert {
  employee_id: string;
  full_name: string;
  email: string;
  department: string;
}

export const employeeService = {
  async getAllEmployees() {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  async addEmployee(employee: EmployeeInsert) {
    const { data, error } = await supabase
      .from('employees')
      .insert(employee as any)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteEmployee(id: string) {
    const { error } = await supabase
      .from('employees')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  async checkEmployeeIdExists(employeeId: string) {
    const { data } = await supabase
      .from('employees')
      .select('employee_id')
      .eq('employee_id', employeeId)
      .maybeSingle();

    return !!data;
  },

  async checkEmailExists(email: string) {
    const { data } = await supabase
      .from('employees')
      .select('email')
      .eq('email', email)
      .maybeSingle();

    return !!data;
  }
};
