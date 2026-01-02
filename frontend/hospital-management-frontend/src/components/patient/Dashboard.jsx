import React from 'react';
import { Box, Typography } from '@mui/material';

const appointments = [
  { patient: 'Amit Sharma', doctor: 'Dr. Verma', date: '2026-01-02', status: 'Confirmed' },
  { patient: 'Priya Singh', doctor: 'Dr. Mehta', date: '2026-01-03', status: 'Pending' },
  { patient: 'Rahul Jain', doctor: 'Dr. Kapoor', date: '2026-01-04', status: 'Cancelled' },
  { patient: 'Sneha Rao', doctor: 'Dr. Verma', date: '2026-01-05', status: 'Completed' },
];

const statusColors = {
  Confirmed: 'bg-green-100 text-green-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Cancelled: 'bg-red-100 text-red-700',
  Completed: 'bg-blue-100 text-blue-700',
};

const Dashboard = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">Welcome to the Patient Dashboard</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        Select an option from the menu to get started.
      </Typography>
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Appointments</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded shadow">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 text-left">Patient Name</th>
                <th className="py-2 px-4 text-left">Doctor</th>
                <th className="py-2 px-4 text-left">Date</th>
                <th className="py-2 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt, idx) => (
                <tr key={idx} className="border-b">
                  <td className="py-2 px-4">{appt.patient}</td>
                  <td className="py-2 px-4">{appt.doctor}</td>
                  <td className="py-2 px-4">{appt.date}</td>
                  <td className="py-2 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[appt.status]}`}>{appt.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Box>
  );
};

export default Dashboard;
