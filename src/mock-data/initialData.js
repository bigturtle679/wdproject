export const INITIAL_USERS = [
  {
    id: 'T1',
    name: 'Dr. Sarah Mitchell',
    email: 'teacher@demo.com',
    role: 'teacher',
    subjects: ['Advanced Mathematics', 'Statistics', 'Linear Algebra'],
    classes: ['CS101', 'CS102'],
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop'
  },
  {
    id: 'S1',
    name: 'John Doe',
    email: 'student1@demo.com',
    role: 'student',
    rollNo: '2024CS01',
    class: 'CS101',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop'
  },
  {
    id: 'S2',
    name: 'Emma Wilson',
    email: 'student2@demo.com',
    role: 'student',
    rollNo: '2024CS02',
    class: 'CS101',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop'
  },
  // Add more students for demo
  ...Array.from({ length: 8 }, (_, i) => ({
    id: `S${i + 3}`,
    name: `Student ${i + 3}`,
    email: `student${i + 3}@demo.com`,
    role: 'student',
    rollNo: `2024CS0${i + 3}`,
    class: 'CS101',
    avatar: `https://i.pravatar.cc/150?u=S${i + 3}`
  }))
];

export const INITIAL_ATTENDANCE = [
  { studentId: 'S1', date: '2024-04-01', subject: 'Advanced Mathematics', status: 'present' },
  { studentId: 'S1', date: '2024-04-02', subject: 'Statistics', status: 'absent' },
  { studentId: 'S2', date: '2024-04-01', subject: 'Advanced Mathematics', status: 'present' },
  { studentId: 'S2', date: '2024-04-02', subject: 'Statistics', status: 'present' },
];

export const INITIAL_REQUESTS = [
  {
    id: 'R1',
    studentId: 'S1',
    date: '2024-04-02',
    subject: 'Statistics',
    reason: 'Medical emergency, was at the hospital.',
    status: 'pending',
    appliedOn: '2024-04-03',
    teacherComment: ''
  }
];
