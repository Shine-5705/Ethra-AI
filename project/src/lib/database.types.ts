export interface Database {
  public: {
    Tables: {
      employees: {
        Row: {
          id: string;
          employee_id: string;
          full_name: string;
          email: string;
          department: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          full_name: string;
          email: string;
          department: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          full_name?: string;
          email?: string;
          department?: string;
          created_at?: string;
        };
      };
      attendance: {
        Row: {
          id: string;
          employee_id: string;
          date: string;
          status: 'Present' | 'Absent';
          created_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          date: string;
          status: 'Present' | 'Absent';
          created_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          date?: string;
          status?: 'Present' | 'Absent';
          created_at?: string;
        };
      };
    };
  };
}

export type Employee = Database['public']['Tables']['employees']['Row'];
export type Attendance = Database['public']['Tables']['attendance']['Row'];
