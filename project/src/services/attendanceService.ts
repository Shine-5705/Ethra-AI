import { supabase } from '../lib/supabase';

interface AttendanceInsert {
  employee_id: string;
  date: string;
  status: 'Present' | 'Absent';
}

export const attendanceService = {
  async markAttendance(attendance: AttendanceInsert) {
    const { data, error } = await supabase
      .from('attendance')
      .insert(attendance as any)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getAttendanceByEmployee(employeeId: string) {
    const { data, error } = await supabase
      .from('attendance')
      .select(`
        *,
        employees (
          employee_id,
          full_name
        )
      `)
      .eq('employee_id', employeeId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data;
  },

  async getAllAttendance() {
    const { data, error } = await supabase
      .from('attendance')
      .select(`
        *,
        employees (
          employee_id,
          full_name,
          department
        )
      `)
      .order('date', { ascending: false });

    if (error) throw error;
    return data;
  },

  async checkAttendanceExists(employeeId: string, date: string) {
    const { data } = await supabase
      .from('attendance')
      .select('id')
      .eq('employee_id', employeeId)
      .eq('date', date)
      .maybeSingle();

    return !!data;
  }
};
