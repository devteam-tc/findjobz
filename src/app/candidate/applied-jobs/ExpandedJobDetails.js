import React from 'react';
import { FaCheck } from 'react-icons/fa';


// Function to generate timeline based on current status
const generateTimeline = (currentStatus, appliedDate) => {
  const statusOrder = [
    'Applied',
    'Under Review', 
    'Interview Scheduled',
    'Interview Completed',
    'Offer Made',
    'On Hold',
    'Rejected',
    'Withdrawn'
  ];

  const currentStatusIndex = statusOrder.indexOf(currentStatus);
  
  if (currentStatusIndex === -1) {
    return [{ stage: 'Applied', date: appliedDate, completed: true }];
  }
  
  const appliedDateObj = new Date(appliedDate);
  const timeline = [];
  
  for (let i = 0; i <= currentStatusIndex; i++) {
    const stageName = statusOrder[i];
    let date = appliedDate;
    
    if (i > 0) {
      const daysToAdd = i * 3 + Math.floor(Math.random() * 3);
      const stageDate = new Date(appliedDateObj);
      stageDate.setDate(stageDate.getDate() + daysToAdd);
      date = stageDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } else {
      date = appliedDateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
    
    timeline.push({
      stage: stageName,
      date: date,
      completed: true
    });
  }

  return timeline;
};

export default function ExpandedJobDetails({ application }) {
  const statusOrder = [
    'Applied',
    'Under Review', 
    'Interview Scheduled',
    'Interview Completed',
    'Offer Made',
    'On Hold',
    'Rejected',
    'Withdrawn'
  ];

  const currentStatusIndex = statusOrder.indexOf(application.status);
  const appliedDateObj = new Date(application.appliedDate);
  
  const timeline = [];
  for (let i = 0; i <= currentStatusIndex; i++) {
    const stageName = statusOrder[i];
    let date = application.appliedDate;
    
    if (i > 0) {
      const daysToAdd = i * 3 + Math.floor(Math.random() * 3);
      const stageDate = new Date(appliedDateObj);
      stageDate.setDate(stageDate.getDate() + daysToAdd);
      date = stageDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } else {
      date = appliedDateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
    
    timeline.push({
      stage: stageName,
      date: date,
      completed: true
    });
  }

  return (
    <td colSpan="5" className="px-0 py-0">
      <div className="bg-gray-50 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Application Timeline</h3>
        
   
          
          {timeline.map((item, index) => (
            <div key={index} className="flex items-center mb-4 relative pl-3">
              <div className="absolute -left-3 w-6 h-6 rounded-full ml-3 bg-blue-500 flex items-center justify-center z-10">
                <FaCheck className="text-white text-xs" />
              </div>
              <div className="flex-1 font-medium text-gray-800 ml-6">{item.stage}</div>
              <div className="text-sm text-gray-500">{item.date}</div>
            </div>
          ))}
        
        <div className="mt-4 ml-5">
          <span className="text-blue-600 font-medium text-sm">Current Stage: {application.status}</span>
        </div>
      </div>
    </td>
  );
}
