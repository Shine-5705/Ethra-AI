/*
  # HRMS Lite Database Schema

  1. New Tables
    - `employees`
      - `id` (uuid, primary key) - Internal unique identifier
      - `employee_id` (text, unique) - Employee ID visible to users
      - `full_name` (text) - Employee's full name
      - `email` (text, unique) - Employee's email address
      - `department` (text) - Department name
      - `created_at` (timestamptz) - Record creation timestamp
    
    - `attendance`
      - `id` (uuid, primary key) - Unique attendance record ID
      - `employee_id` (uuid, foreign key) - References employees table
      - `date` (date) - Attendance date
      - `status` (text) - Attendance status (Present/Absent)
      - `created_at` (timestamptz) - Record creation timestamp
  
  2. Security
    - Enable RLS on both tables
    - Add policies for public access (simulating admin user without auth)
    - Add unique constraint on attendance per employee per day
  
  3. Indexes
    - Index on employee_id for faster lookups
    - Index on attendance date for filtering
*/

-- Create employees table
CREATE TABLE IF NOT EXISTS employees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id text UNIQUE NOT NULL,
  full_name text NOT NULL,
  email text UNIQUE NOT NULL,
  department text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create attendance table
CREATE TABLE IF NOT EXISTS attendance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  date date NOT NULL,
  status text NOT NULL CHECK (status IN ('Present', 'Absent')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(employee_id, date)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_employees_employee_id ON employees(employee_id);
CREATE INDEX IF NOT EXISTS idx_attendance_date ON attendance(date);
CREATE INDEX IF NOT EXISTS idx_attendance_employee_id ON attendance(employee_id);

-- Enable Row Level Security
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (no auth required for this assignment)
CREATE POLICY "Allow public read access to employees"
  ON employees FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert access to employees"
  ON employees FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public delete access to employees"
  ON employees FOR DELETE
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to attendance"
  ON attendance FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert access to attendance"
  ON attendance FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update access to attendance"
  ON attendance FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access to attendance"
  ON attendance FOR DELETE
  TO anon
  USING (true);