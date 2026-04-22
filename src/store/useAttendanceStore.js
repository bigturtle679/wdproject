import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INITIAL_USERS, INITIAL_ATTENDANCE, INITIAL_REQUESTS } from '../mock-data/initialData';

export const useAttendanceStore = create(
  persist(
    (set, get) => ({
      users: INITIAL_USERS,
      attendance: INITIAL_ATTENDANCE,
      requests: INITIAL_REQUESTS,
      currentUser: null,

      // Auth
      login: (email, password) => {
        // Simplified login for demo
        const user = get().users.find(u => u.email === email && password === '1234');
        if (user) {
          set({ currentUser: user });
          return true;
        }
        return false;
      },
      logout: () => set({ currentUser: null }),

      // Attendance
      markAttendance: (records) => {
        // records: Array of { studentId, date, subject, status }
        set((state) => ({
          attendance: [
            ...state.attendance.filter(a => 
              !records.some(r => r.studentId === a.studentId && r.date === a.date && r.subject === a.subject)
            ),
            ...records
          ]
        }));
      },

      uploadAttendance: (newRecords) => {
        set((state) => ({
          attendance: [...state.attendance, ...newRecords]
        }));
      },

      // Requests
      submitRequest: (request) => {
        set((state) => ({
          requests: [
            ...state.requests,
            { ...request, id: `R${state.requests.length + 1}`, status: 'pending', appliedOn: new Date().toISOString() }
          ]
        }));
      },

      updateRequestStatus: (requestId, status, comment) => {
        set((state) => {
          const updatedRequests = state.requests.map(r => 
            r.id === requestId ? { ...r, status, teacherComment: comment } : r
          );
          
          // If approved, update attendance record
          let updatedAttendance = [...state.attendance];
          if (status === 'approved') {
            const req = state.requests.find(r => r.id === requestId);
            if (req) {
              const attendanceIdx = updatedAttendance.findIndex(a => 
                a.studentId === req.studentId && a.date === req.date && a.subject === req.subject
              );
              if (attendanceIdx > -1) {
                updatedAttendance[attendanceIdx] = { ...updatedAttendance[attendanceIdx], status: 'present' };
              } else {
                updatedAttendance.push({ studentId: req.studentId, date: req.date, subject: req.subject, status: 'present' });
              }
            }
          }

          return { requests: updatedRequests, attendance: updatedAttendance };
        });
      },

      // Reset
      resetData: () => set({ 
        users: INITIAL_USERS, 
        attendance: INITIAL_ATTENDANCE, 
        requests: INITIAL_REQUESTS 
      }),
    }),
    {
      name: 'maroon-attendance-storage',
    }
  )
);
