import { Check, Clock, Minus } from 'lucide-react';

export default function ApprovalFlow({ facultyStatus, principalStatus }) {
  const getStepClass = (status) => {
    if (status === 'approved') return 'approval-step completed';
    if (status === 'pending') return 'approval-step pending';
    return 'approval-step waiting';
  };

  const getIcon = (status) => {
    if (status === 'approved') return <Check size={12} />;
    if (status === 'pending') return <Clock size={12} />;
    return <Minus size={12} />;
  };

  return (
    <div className="approval-flow flex-wrap">
      <span className={getStepClass('approved')}>
        {getIcon('approved')} Submitted
      </span>
      <div className={`approval-connector ${facultyStatus === 'approved' ? 'completed' : ''}`} />
      <span className={getStepClass(facultyStatus)}>
        {getIcon(facultyStatus)} Faculty
      </span>
      <div className={`approval-connector ${principalStatus === 'approved' ? 'completed' : ''}`} />
      <span className={getStepClass(principalStatus)}>
        {getIcon(principalStatus)} Principal
      </span>
    </div>
  );
}
