import { useNavigate } from 'react-router-dom';
import { Users, GraduationCap, Shield, ArrowRight, Sparkles } from 'lucide-react';

const roles = [
  {
    id: 'organizer',
    title: 'Organizer Dashboard',
    subtitle: 'Student Forum / Club Head / Committee Member',
    description: 'Manage events, budgets, tasks, documents, and team activities for your forum or club.',
    icon: Users,
    color: 'from-blue-500 to-blue-700',
    bgColor: 'bg-blue-50',
    features: ['Event Management', 'Budget Tracking', 'Team Coordination', 'Document Approvals'],
  },
  {
    id: 'faculty',
    title: 'Faculty Head Dashboard',
    subtitle: 'Department Faculty / HOD',
    description: 'Review proposals, approve budgets, monitor forum activities, and provide feedback to organizers.',
    icon: GraduationCap,
    color: 'from-purple-500 to-purple-700',
    bgColor: 'bg-purple-50',
    features: ['Approval Workflows', 'Budget Monitoring', 'Performance Reports', 'Direct Communication'],
  },
  {
    id: 'admin',
    title: 'Principal / Admin Dashboard',
    subtitle: 'College Management / Principal',
    description: 'Oversee all campus activities, manage fund allocation, compliance, and user access across departments.',
    icon: Shield,
    color: 'from-cyan-500 to-blue-600',
    bgColor: 'bg-cyan-50',
    features: ['College Overview', 'Fund Allocation', 'Annual Reports', 'User Management'],
  },
];

export default function RoleSelect() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-16">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <GraduationCap size={28} />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
            Campus<span className="gradient-text">Verse</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            All-in-one college event management & student activity platform
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Sparkles size={16} className="text-primary-500" />
            <p className="text-sm text-gray-400">Select your role to continue</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map(role => (
            <button
              key={role.id}
              onClick={() => navigate(`/${role.id}`)}
              className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-200 hover:-translate-y-1 transition-all duration-300 text-left"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center text-white mb-5 shadow-md group-hover:scale-110 transition-transform`}>
                <role.icon size={26} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">{role.title}</h2>
              <p className="text-sm text-primary-600 font-medium mb-3">{role.subtitle}</p>
              <p className="text-sm text-gray-500 mb-5 leading-relaxed">{role.description}</p>

              <div className="space-y-2 mb-5">
                {role.features.map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                    {f}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 text-primary-600 font-semibold text-sm group-hover:gap-3 transition-all">
                Enter Dashboard <ArrowRight size={16} />
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-12 text-xs text-gray-400">
          <p>CampusVerse v1.0 | Prototype Dashboard</p>
        </div>
      </div>
    </div>
  );
}
