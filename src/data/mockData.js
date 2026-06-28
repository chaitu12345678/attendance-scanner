export const events = [
  { id: 1, name: 'TechFest 2026', date: '2026-07-15', category: 'Technical', venue: 'Main Auditorium', facultyStatus: 'Approved', budgetStatus: 'Approved', participants: 450, status: 'upcoming', description: 'Annual technical festival featuring coding competitions, robotics, and AI workshops.', budget: 85000, spent: 0, satisfaction: 0 },
  { id: 2, name: 'Cultural Night', date: '2026-06-20', category: 'Cultural', venue: 'Open Air Theatre', facultyStatus: 'Approved', budgetStatus: 'Approved', participants: 320, status: 'ongoing', description: 'A celebration of diverse cultures through dance, music, and drama performances.', budget: 45000, spent: 28000, satisfaction: 92 },
  { id: 3, name: 'Hackathon 3.0', date: '2026-05-10', category: 'Technical', venue: 'CS Lab Complex', facultyStatus: 'Approved', budgetStatus: 'Approved', participants: 180, status: 'completed', description: '24-hour coding marathon with industry mentors and exciting prizes.', budget: 60000, spent: 55000, satisfaction: 95 },
  { id: 4, name: 'Industry Visit - Infosys', date: '2026-07-25', category: 'Industry', venue: 'Infosys Campus, Pune', facultyStatus: 'Pending', budgetStatus: 'Pending', participants: 60, status: 'upcoming', description: 'Educational visit to Infosys development center.', budget: 35000, spent: 0, satisfaction: 0 },
  { id: 5, name: 'Placement Prep Workshop', date: '2026-04-15', category: 'Placement', venue: 'Seminar Hall B', facultyStatus: 'Approved', budgetStatus: 'Approved', participants: 200, status: 'completed', description: 'Mock interviews and resume building with HR professionals.', budget: 20000, spent: 18500, satisfaction: 88 },
  { id: 6, name: 'Sports Meet 2026', date: '2026-08-05', category: 'Sports', venue: 'College Ground', facultyStatus: 'Pending', budgetStatus: 'Pending', participants: 500, status: 'upcoming', description: 'Inter-department sports competition.', budget: 75000, spent: 0, satisfaction: 0 },
  { id: 7, name: 'Webinar: AI in Healthcare', date: '2026-06-28', category: 'Webinar', venue: 'Online - Zoom', facultyStatus: 'Approved', budgetStatus: 'Approved', participants: 150, status: 'ongoing', description: 'Expert talk on AI applications in modern healthcare.', budget: 5000, spent: 3000, satisfaction: 0 },
  { id: 8, name: 'Alumni Meet 2026', date: '2026-03-20', category: 'Networking', venue: 'Convention Center', facultyStatus: 'Approved', budgetStatus: 'Approved', participants: 280, status: 'completed', description: 'Annual alumni networking and mentorship event.', budget: 50000, spent: 47000, satisfaction: 91 },
];

export const teamMembers = [
  { id: 1, name: 'Arjun Mehta', role: 'President', avatar: '', department: 'CS', tasks: 5, completed: 3 },
  { id: 2, name: 'Priya Sharma', role: 'Vice President', avatar: '', department: 'IT', tasks: 4, completed: 4 },
  { id: 3, name: 'Rahul Verma', role: 'Treasurer', avatar: '', department: 'ECE', tasks: 6, completed: 2 },
  { id: 4, name: 'Sneha Patel', role: 'Secretary', avatar: '', department: 'CS', tasks: 3, completed: 3 },
  { id: 5, name: 'Vikram Singh', role: 'Event Coordinator', avatar: '', department: 'ME', tasks: 7, completed: 5 },
  { id: 6, name: 'Ananya Das', role: 'PR Head', avatar: '', department: 'MBA', tasks: 4, completed: 1 },
  { id: 7, name: 'Karthik Nair', role: 'Tech Lead', avatar: '', department: 'CS', tasks: 8, completed: 6 },
  { id: 8, name: 'Meera Reddy', role: 'Design Head', avatar: '', department: 'IT', tasks: 5, completed: 4 },
];

export const tasks = [
  { id: 1, title: 'Finalize TechFest venue booking', assignee: 'Arjun Mehta', status: 'done', priority: 'high', dueDate: '2026-06-25' },
  { id: 2, title: 'Design event posters for Cultural Night', assignee: 'Meera Reddy', status: 'in-progress', priority: 'medium', dueDate: '2026-06-18' },
  { id: 3, title: 'Contact sponsors for Hackathon', assignee: 'Ananya Das', status: 'todo', priority: 'high', dueDate: '2026-06-30' },
  { id: 4, title: 'Set up registration portal', assignee: 'Karthik Nair', status: 'in-progress', priority: 'high', dueDate: '2026-06-22' },
  { id: 5, title: 'Arrange transportation for industry visit', assignee: 'Vikram Singh', status: 'todo', priority: 'medium', dueDate: '2026-07-20' },
  { id: 6, title: 'Budget report for Q1 events', assignee: 'Rahul Verma', status: 'done', priority: 'low', dueDate: '2026-06-15' },
  { id: 7, title: 'Send invitations to guest speakers', assignee: 'Priya Sharma', status: 'in-progress', priority: 'high', dueDate: '2026-06-20' },
  { id: 8, title: 'Prepare certificates for Hackathon winners', assignee: 'Sneha Patel', status: 'todo', priority: 'low', dueDate: '2026-07-01' },
  { id: 9, title: 'Social media campaign - TechFest', assignee: 'Ananya Das', status: 'in-progress', priority: 'medium', dueDate: '2026-07-01' },
  { id: 10, title: 'Coordinate food arrangements', assignee: 'Vikram Singh', status: 'todo', priority: 'medium', dueDate: '2026-07-10' },
];

export const expenses = [
  { id: 1, event: 'Hackathon 3.0', category: 'Logistics', amount: 15000, date: '2026-05-08', proof: 'receipt_001.pdf', status: 'Verified' },
  { id: 2, event: 'Hackathon 3.0', category: 'Decor', amount: 8000, date: '2026-05-09', proof: 'receipt_002.pdf', status: 'Verified' },
  { id: 3, event: 'Hackathon 3.0', category: 'Guests', amount: 20000, date: '2026-05-10', proof: 'receipt_003.pdf', status: 'Verified' },
  { id: 4, event: 'Hackathon 3.0', category: 'Prizes', amount: 12000, date: '2026-05-10', proof: 'receipt_004.pdf', status: 'Pending' },
  { id: 5, event: 'Cultural Night', category: 'Logistics', amount: 10000, date: '2026-06-18', proof: 'receipt_005.pdf', status: 'Verified' },
  { id: 6, event: 'Cultural Night', category: 'Decor', amount: 12000, date: '2026-06-19', proof: 'receipt_006.pdf', status: 'Pending' },
  { id: 7, event: 'Cultural Night', category: 'Food', amount: 6000, date: '2026-06-20', proof: 'receipt_007.pdf', status: 'Verified' },
  { id: 8, event: 'Placement Prep Workshop', category: 'Guests', amount: 10000, date: '2026-04-14', proof: 'receipt_008.pdf', status: 'Verified' },
  { id: 9, event: 'Placement Prep Workshop', category: 'Logistics', amount: 5000, date: '2026-04-14', proof: 'receipt_009.pdf', status: 'Verified' },
  { id: 10, event: 'Placement Prep Workshop', category: 'Materials', amount: 3500, date: '2026-04-15', proof: 'receipt_010.pdf', status: 'Verified' },
];

export const documents = [
  { id: 1, name: 'TechFest 2026 Proposal', type: 'Proposal', event: 'TechFest 2026', uploadDate: '2026-06-01', status: 'Approved', approvedBy: 'Dr. Rajesh Kumar', facultyStatus: 'approved', principalStatus: 'approved' },
  { id: 2, name: 'Cultural Night Permission Letter', type: 'Permission', event: 'Cultural Night', uploadDate: '2026-06-05', status: 'Approved', approvedBy: 'Dr. Meena Iyer', facultyStatus: 'approved', principalStatus: 'approved' },
  { id: 3, name: 'Hackathon Budget Report', type: 'Budget Report', event: 'Hackathon 3.0', uploadDate: '2026-05-12', status: 'Under Review', approvedBy: '', facultyStatus: 'approved', principalStatus: 'pending' },
  { id: 4, name: 'Industry Visit Request', type: 'Permission', event: 'Industry Visit - Infosys', uploadDate: '2026-06-20', status: 'Pending', approvedBy: '', facultyStatus: 'pending', principalStatus: 'waiting' },
  { id: 5, name: 'Sports Meet Proposal', type: 'Proposal', event: 'Sports Meet 2026', uploadDate: '2026-06-22', status: 'Pending', approvedBy: '', facultyStatus: 'pending', principalStatus: 'waiting' },
  { id: 6, name: 'Placement Workshop Certificate Template', type: 'Certificate', event: 'Placement Prep Workshop', uploadDate: '2026-04-16', status: 'Approved', approvedBy: 'Dr. Rajesh Kumar', facultyStatus: 'approved', principalStatus: 'approved' },
];

export const sponsors = [
  { id: 1, company: 'TechCorp India', contact: 'Amit Shah', email: 'amit@techcorp.in', amount: 50000, benefits: 'Logo on banners, stage mention, stall space', status: 'Confirmed', event: 'TechFest 2026' },
  { id: 2, company: 'CodeNation', contact: 'Ritu Kapoor', email: 'ritu@codenation.com', amount: 30000, benefits: 'Title sponsor for Hackathon track', status: 'Confirmed', event: 'Hackathon 3.0' },
  { id: 3, company: 'EduLearn Pro', contact: 'Sanjay Gupta', email: 'sanjay@edulearnpro.com', amount: 25000, benefits: 'Workshop naming rights, brochure ad', status: 'Invited', event: 'Placement Prep Workshop' },
  { id: 4, company: 'StartupHub', contact: 'Neha Joshi', email: 'neha@startuphub.io', amount: 15000, benefits: 'Booth space, logo on website', status: 'Declined', event: 'TechFest 2026' },
];

export const guests = [
  { id: 1, name: 'Dr. Srinivasan R.', role: 'Chief Guest', organization: 'IIT Bombay', contact: '+91 98765 43210', event: 'TechFest 2026', status: 'Confirmed' },
  { id: 2, name: 'Ms. Kavitha Nair', role: 'Keynote Speaker', organization: 'Google India', contact: '+91 87654 32109', event: 'Hackathon 3.0', status: 'Confirmed' },
  { id: 3, name: 'Mr. Rajiv Menon', role: 'Judge', organization: 'Microsoft', contact: '+91 76543 21098', event: 'Hackathon 3.0', status: 'Invited' },
  { id: 4, name: 'Prof. Anita Desai', role: 'Guest Speaker', organization: 'BITS Pilani', contact: '+91 65432 10987', event: 'Placement Prep Workshop', status: 'Confirmed' },
  { id: 5, name: 'Mr. Suresh Iyer', role: 'Industry Expert', organization: 'Infosys', contact: '+91 54321 09876', event: 'Industry Visit - Infosys', status: 'Invited' },
];

export const notifications = [
  { id: 1, message: 'TechFest 2026 proposal approved by Principal', time: '2 hours ago', type: 'success', read: false },
  { id: 2, message: 'New budget request from Cultural Committee', time: '4 hours ago', type: 'info', read: false },
  { id: 3, message: 'Industry Visit permission pending faculty review', time: '1 day ago', type: 'warning', read: true },
  { id: 4, message: 'Hackathon 3.0 post-event report generated', time: '2 days ago', type: 'info', read: true },
  { id: 5, message: 'Sports Meet proposal submitted for approval', time: '3 days ago', type: 'info', read: true },
  { id: 6, message: 'Budget overrun alert: Cultural Night decor expenses', time: '3 days ago', type: 'danger', read: false },
];

export const chatMessages = [
  { id: 1, channel: 'Event Queries', sender: 'Arjun Mehta', message: 'Can we book the auditorium for July 15th?', time: '10:30 AM', isOrganizer: true },
  { id: 2, channel: 'Event Queries', sender: 'Dr. Rajesh Kumar', message: 'Yes, I have checked availability. Please submit the formal request.', time: '10:45 AM', isOrganizer: false },
  { id: 3, channel: 'Budget Approval', sender: 'Rahul Verma', message: 'Submitting the revised budget for TechFest. Total: Rs. 85,000', time: '11:00 AM', isOrganizer: true },
  { id: 4, channel: 'Budget Approval', sender: 'Dr. Meena Iyer', message: 'Reviewed. Please reduce logistics by 10% and resubmit.', time: '11:30 AM', isOrganizer: false },
  { id: 5, channel: 'Documentation', sender: 'Sneha Patel', message: 'Uploaded the updated proposal with corrections.', time: '2:00 PM', isOrganizer: true },
  { id: 6, channel: 'Documentation', sender: 'Dr. Rajesh Kumar', message: 'Looks good. Forwarding to Principal for final approval.', time: '2:15 PM', isOrganizer: false },
];

export const eventPerformanceData = [
  { name: 'Hackathon 3.0', attendance: 180, satisfaction: 95, budget: 60000 },
  { name: 'Cultural Night', attendance: 320, satisfaction: 92, budget: 45000 },
  { name: 'Placement Prep', attendance: 200, satisfaction: 88, budget: 20000 },
  { name: 'Alumni Meet', attendance: 280, satisfaction: 91, budget: 50000 },
  { name: 'AI Webinar', attendance: 150, satisfaction: 85, budget: 5000 },
];

export const monthlyBudgetData = [
  { month: 'Jan', allocated: 40000, spent: 35000 },
  { month: 'Feb', allocated: 25000, spent: 22000 },
  { month: 'Mar', allocated: 55000, spent: 47000 },
  { month: 'Apr', allocated: 30000, spent: 28500 },
  { month: 'May', allocated: 65000, spent: 55000 },
  { month: 'Jun', allocated: 50000, spent: 31000 },
];

export const departmentBudgetData = [
  { name: 'Computer Science', budget: 120000, spent: 95000, events: 8 },
  { name: 'Information Technology', budget: 85000, spent: 72000, events: 5 },
  { name: 'Electronics', budget: 60000, spent: 45000, events: 4 },
  { name: 'Mechanical', budget: 45000, spent: 38000, events: 3 },
  { name: 'Civil', budget: 35000, spent: 28000, events: 2 },
  { name: 'MBA', budget: 70000, spent: 55000, events: 6 },
];

export const forums = [
  { id: 1, name: 'Tech Innovators Forum', head: 'Arjun Mehta', members: 45, activeEvents: 3, budget: 120000, spent: 75000, department: 'CS' },
  { id: 2, name: 'Cultural Society', head: 'Priya Sharma', members: 60, activeEvents: 2, budget: 85000, spent: 52000, department: 'Cross-Dept' },
  { id: 3, name: 'Placement Cell', head: 'Sneha Patel', members: 30, activeEvents: 1, budget: 50000, spent: 28500, department: 'Cross-Dept' },
  { id: 4, name: 'Sports Committee', head: 'Vikram Singh', members: 40, activeEvents: 1, budget: 75000, spent: 0, department: 'Cross-Dept' },
  { id: 5, name: 'Entrepreneurship Club', head: 'Rahul Verma', members: 25, activeEvents: 2, budget: 40000, spent: 22000, department: 'MBA' },
  { id: 6, name: 'Research & Innovation', head: 'Karthik Nair', members: 20, activeEvents: 1, budget: 35000, spent: 15000, department: 'CS' },
];

export const approvalRequests = [
  { id: 1, type: 'Event Proposal', title: 'TechFest 2026', forum: 'Tech Innovators Forum', submittedBy: 'Arjun Mehta', date: '2026-06-01', status: 'Pending', priority: 'High', budget: 85000, description: 'Annual technical festival with coding competitions, robotics showcase, and AI workshops.' },
  { id: 2, type: 'Budget Request', title: 'Additional Budget - Cultural Night', forum: 'Cultural Society', submittedBy: 'Priya Sharma', date: '2026-06-15', status: 'Pending', priority: 'Medium', budget: 15000, description: 'Additional funds needed for sound system rental and stage decorations.' },
  { id: 3, type: 'Permission', title: 'Industry Visit - Infosys Pune', forum: 'Placement Cell', submittedBy: 'Sneha Patel', date: '2026-06-20', status: 'Pending', priority: 'High', budget: 35000, description: 'Educational visit for 60 students to Infosys development center in Pune.' },
  { id: 4, type: 'Event Proposal', title: 'Sports Meet 2026', forum: 'Sports Committee', submittedBy: 'Vikram Singh', date: '2026-06-22', status: 'Pending', priority: 'Medium', budget: 75000, description: 'Inter-department sports competition spanning 3 days.' },
  { id: 5, type: 'Budget Report', title: 'Hackathon 3.0 Final Report', forum: 'Tech Innovators Forum', submittedBy: 'Rahul Verma', date: '2026-05-12', status: 'Under Review', priority: 'Low', budget: 55000, description: 'Final expense report and analytics for Hackathon 3.0.' },
];

export const participationTrendsData = [
  { month: 'Jan', participants: 120, events: 2 },
  { month: 'Feb', participants: 80, events: 1 },
  { month: 'Mar', participants: 350, events: 3 },
  { month: 'Apr', participants: 200, events: 2 },
  { month: 'May', participants: 250, events: 2 },
  { month: 'Jun', participants: 470, events: 3 },
];

export const expenseCategoryData = [
  { name: 'Logistics', value: 30000, color: '#3b82f6' },
  { name: 'Decor', value: 20000, color: '#8b5cf6' },
  { name: 'Guests', value: 30000, color: '#06b6d4' },
  { name: 'Prizes', value: 12000, color: '#f59e0b' },
  { name: 'Food', value: 6000, color: '#10b981' },
  { name: 'Materials', value: 3500, color: '#ef4444' },
];
