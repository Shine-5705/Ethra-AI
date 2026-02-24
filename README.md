# HRMS Lite - Human Resource Management System

A lightweight, full-stack web application for managing employee records and tracking daily attendance. Built with modern technologies for a professional and production-ready experience.

## Overview

HRMS Lite is a streamlined HR management tool that enables administrators to efficiently manage employee information and track attendance records. The application features a clean, intuitive interface with comprehensive validation and error handling.

## Features

### Employee Management
- Add new employees with unique Employee ID, name, email, and department
- View complete list of all employees in a professional table layout
- Delete employees (including cascade deletion of their attendance records)
- Built-in validation for duplicate Employee IDs and email addresses
- Real-time form validation and error feedback

### Attendance Management
- Mark daily attendance for employees (Present/Absent)
- View comprehensive attendance history for all employees
- Prevent duplicate attendance entries for the same employee on the same date
- Filter-friendly attendance records with date and status information
- Color-coded status indicators for quick visual reference

### User Experience
- Professional, clean UI design
- Responsive layout that works on all devices
- Loading states for async operations
- Empty state messages for better UX
- Error handling with dismissible notifications
- Smooth transitions and hover effects

## Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Backend & Database
- **Supabase** - PostgreSQL database with built-in APIs
- **Row Level Security (RLS)** - Database-level security policies
- **RESTful API** - Auto-generated APIs via Supabase

### Development Tools
- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript-specific linting rules
- **PostCSS** - CSS processing with Autoprefixer

## Project Structure

```
hrms-lite/
├── src/
│   ├── components/           # React components
│   │   ├── EmployeeManagement.tsx
│   │   ├── EmployeeList.tsx
│   │   ├── AddEmployeeForm.tsx
│   │   ├── AttendanceManagement.tsx
│   │   ├── AttendanceList.tsx
│   │   ├── MarkAttendanceForm.tsx
│   │   ├── ErrorMessage.tsx
│   │   └── LoadingSpinner.tsx
│   ├── services/             # API service layer
│   │   ├── employeeService.ts
│   │   └── attendanceService.ts
│   ├── lib/                  # Configuration and types
│   │   ├── supabase.ts
│   │   └── database.types.ts
│   ├── App.tsx               # Main application component
│   ├── main.tsx              # Application entry point
│   └── index.css             # Global styles
├── dist/                     # Production build output
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── vite.config.ts            # Vite configuration
└── README.md                 # Project documentation
```

## Database Schema

### Employees Table
- `id` (uuid) - Primary key
- `employee_id` (text) - Unique employee identifier
- `full_name` (text) - Employee's full name
- `email` (text) - Unique email address
- `department` (text) - Department name
- `created_at` (timestamp) - Record creation time

### Attendance Table
- `id` (uuid) - Primary key
- `employee_id` (uuid) - Foreign key to employees table
- `date` (date) - Attendance date
- `status` (text) - Status: 'Present' or 'Absent'
- `created_at` (timestamp) - Record creation time
- Unique constraint on (employee_id, date)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hrms-lite
```

2. Install dependencies:
```bash
npm install
```

3. Environment variables are already configured in `.env` file with Supabase credentials

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to the local development URL shown in the terminal (typically `http://localhost:5173`)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Building for Production

To create a production-ready build:

```bash
npm run build
```

The optimized files will be generated in the `dist/` directory, ready for deployment.

## API Architecture

The application uses a service layer pattern to interact with Supabase:

### Employee Service
- `getAllEmployees()` - Fetch all employees
- `addEmployee(data)` - Add a new employee
- `deleteEmployee(id)` - Delete an employee
- `checkEmployeeIdExists(id)` - Validate unique employee ID
- `checkEmailExists(email)` - Validate unique email

### Attendance Service
- `markAttendance(data)` - Record attendance
- `getAllAttendance()` - Fetch all attendance records
- `getAttendanceByEmployee(id)` - Fetch attendance for specific employee
- `checkAttendanceExists(id, date)` - Validate duplicate attendance

## Validation & Error Handling

### Client-Side Validation
- Required field validation
- Email format validation
- Unique constraint checking before submission
- User-friendly error messages

### Server-Side Protection
- Database-level unique constraints
- Foreign key constraints
- Row Level Security policies
- Check constraints for attendance status

### Error States
- Network error handling
- Database error handling
- User-friendly error notifications
- Form validation feedback

## Security Features

- Row Level Security (RLS) enabled on all tables
- Public access policies (suitable for demo/single-user scenario)
- Cascade deletion to maintain referential integrity
- Input validation to prevent invalid data
- SQL injection protection via Supabase client

## Design Principles

- **Clean & Professional**: Modern design with consistent spacing and typography
- **User-Centric**: Clear feedback for all actions
- **Responsive**: Works seamlessly on desktop, tablet, and mobile
- **Accessible**: Semantic HTML and ARIA labels where appropriate
- **Performance**: Optimized builds with code splitting
- **Maintainable**: Modular component structure and service layer pattern

## Assumptions & Limitations

1. **Single Admin User**: No authentication system (as per requirements)
2. **Public Database Access**: RLS policies allow public access for demo purposes
3. **No Edit Functionality**: Employees and attendance can be added/deleted but not edited
4. **Simple Status**: Only two attendance statuses (Present/Absent)
5. **No Pagination**: All records loaded at once (suitable for small to medium datasets)
6. **No Advanced Filtering**: Basic list view without complex filtering options

## Future Enhancements (Out of Scope)

- User authentication and role-based access control
- Employee profile editing
- Attendance history filtering by date range
- Dashboard with statistics and charts
- Export functionality (CSV, PDF)
- Leave management system
- Payroll integration
- Employee performance tracking
- Department management
- Bulk attendance marking

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created as a coding assignment and is available for evaluation purposes.

## Contact

For questions or feedback about this project, please contact the developer.
