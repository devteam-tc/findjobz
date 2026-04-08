"use client";

import { useState } from 'react';
import {
  FiClock,
  FiBriefcase,
  FiMapPin,
  FiChevronDown,
} from "react-icons/fi";
import { TfiWallet } from "react-icons/tfi";
import { CiBookmarkPlus } from "react-icons/ci";
import { useRouter } from 'next/navigation';

export default function RecentJobs({ 
  isJobsPage = false,
  searchTerm = '',
  setSearchTerm = () => {},
  selectedLocation = '',
  setSelectedLocation = () => {},
  selectedCategory = '',
  setSelectedCategory = () => {},
  selectedJobType = '',
  setSelectedJobType = () => {},
  selectedExperience = '',
  setSelectedExperience = () => {},
  selectedDate = '',
  setSelectedDate = () => {},
  selectedSalary = '',
  setSelectedSalary = () => {},
  selectedTags = [],
  setSelectedTags = () => {}
}) {
  const router = useRouter();
  const [sortBy, setSortBy] = useState('latest');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 5;

  const jobs = [
    {
      id: 1,
      time: "10 min ago",
      title: "Forward Security Director",
      company: "Bauch, Schuppe and Schulist Co",
      category: "Hotels & Tourism",
      type: "Full time",
      salary: "$40000-$42000",
      location: "New-York, USA",
      icon: "/assets/job-logos/colorful-globe-logo.svg",
    },
    {
      id: 2,
      time: "12 min ago",
      title: "Regional Creative Facilitator",
      company: "Wisozk - Becker Co",
      category: "Media",
      type: "Part time",
      salary: "$28000-$32000",
      location: "Los-Angeles, USA",
      icon: "/assets/job-logos/colorful-globe-logo-2.svg",
    },
    {
      id: 3,
      time: "15 min ago",
      title: "Internal Integration Planner",
      company: "Mraz, Quigley and Feest Inc.",
      category: "Construction",
      type: "Full time",
      salary: "$48000-$50000",
      location: "Texas, USA",
      icon: "/assets/job-logos/colorful-globe-logo-3.svg",
    },
    {
      id: 4,
      time: "24 min ago",
      title: "District Intranet Director",
      company: "VonRueden - Weber Co",
      category: "Commerce",
      type: "Full time",
      salary: "$42000-$48000",
      location: "Florida, USA",
      icon: "/assets/job-logos/colorful-globe-logo-4.svg",
    },
    {
      id: 5,
      time: "26 min ago",
      title: "Corporate Tactics Facilitator",
      company: "Cormier, Turner and Flatley Inc",
      category: "Commerce",
      type: "Full time",
      salary: "$38000-$40000",
      location: "Boston, USA",
      icon: "/assets/job-logos/colorful-globe-logo-5.svg",
    },
    {
      id: 6,
      time: "30 min ago",
      title: "Senior Software Engineer",
      company: "Tech Solutions Inc",
      category: "Technology",
      type: "Full time",
      salary: "$70000-$90000",
      location: "San Francisco, USA",
      icon: "/assets/job-logos/colorful-globe-logo.svg",
    },
    {
      id: 7,
      time: "35 min ago",
      title: "Marketing Manager",
      company: "Digital Marketing Pro",
      category: "Marketing",
      type: "Full time",
      salary: "$55000-$70000",
      location: "New York, USA",
      icon: "/assets/job-logos/colorful-globe-logo-2.svg",
    },
    {
      id: 8,
      time: "40 min ago",
      title: "Data Analyst",
      company: "Analytics Solutions",
      category: "Data Science",
      type: "Full time",
      salary: "$50000-$65000",
      location: "Chicago, USA",
      icon: "/assets/job-logos/colorful-globe-logo-3.svg",
    },
    {
      id: 9,
      time: "45 min ago",
      title: "UX Designer",
      company: "Design Studio",
      category: "Design",
      type: "Part time",
      salary: "$45000-$60000",
      location: "Seattle, USA",
      icon: "/assets/job-logos/colorful-globe-logo-4.svg",
    },
    {
      id: 10,
      time: "50 min ago",
      title: "Project Manager",
      company: "Project Management Co",
      category: "Management",
      type: "Full time",
      salary: "$65000-$80000",
      location: "Austin, USA",
      icon: "/assets/job-logos/colorful-globe-logo-5.svg",
    }
  ];

  // Filter jobs based on search and filters
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !selectedLocation || job.location.toLowerCase().includes(selectedLocation.toLowerCase());
    const matchesCategory = !selectedCategory || job.category === selectedCategory;
    const matchesJobType = !selectedJobType || job.type === selectedJobType;
    
    return matchesSearch && matchesLocation && matchesCategory && matchesJobType;
  });

  // Sort jobs
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case 'latest':
        return 0; // Keep original order (already sorted by time)
      case 'relevance':
        return b.title.length - a.title.length; // Simple relevance sort
      case 'salary-high':
        const getSalaryHigh = (salary) => {
          const numbers = salary.match(/\d+/g);
          return numbers ? parseInt(numbers[numbers.length - 1]) * 1000 : 0;
        };
        return getSalaryHigh(b.salary) - getSalaryHigh(a.salary);
      case 'salary-low':
        const getSalaryLow = (salary) => {
          const numbers = salary.match(/\d+/g);
          return numbers ? parseInt(numbers[numbers.length - 1]) * 1000 : 0;
        };
        return getSalaryLow(a.salary) - getSalaryLow(b.salary);
      default:
        return 0;
    }
  });

  // Get jobs for current page
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = sortedJobs.slice(indexOfFirstJob, indexOfLastJob);

  const handleJobDetails = (job) => {
    router.push(`/jobs/jobdet?id=${job.id}`);
  };

  return (
    <section className="py-5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <p className="text-gray-600 text-sm sm:text-base">
            Showing {currentPage === 1 ? '1-5' : '6-10'} of {filteredJobs.length} results
          </p>
          
          {/* Sort Dropdown - Only on Jobs Page */}
          {isJobsPage && (
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="text-gray-500 hover:text-gray-600 font-medium text-sm sm:text-base flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors duration-200"
              >
                Sort by: {sortBy === 'latest' ? 'Latest' : sortBy === 'relevance' ? 'Relevance' : 'Latest'}
                <FiChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  <button
                    onClick={() => {
                      setSortBy('latest');
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors duration-200 first:rounded-t-lg text-gray-900"
                  >
                    Latest
                  </button>
                  <button
                    onClick={() => {
                      setSortBy('relevance');
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors duration-200 text-gray-900"
                  >
                    Relevance
                  </button>
                  <button
                    onClick={() => {
                      setSortBy('salary-high');
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors duration-200 text-gray-900"
                  >
                    Salary: High to Low
                  </button>
                  <button
                    onClick={() => {
                      setSortBy('salary-low');
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors duration-200 last:rounded-b-lg text-gray-900"
                  >
                    Salary: Low to High
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Job Cards */}
        <div className="space-y-3 sm:space-y-4">
          {currentJobs.map((job, index) => (
            <div
              key={job.id}
              className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex flex-col lg:flex-row justify-between items-start gap-4">
                {/* Left Content */}
                <div className="flex-1 w-full">
                  {/* Time and Bookmark */}
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[#0163D6] text-xs sm:text-sm bg-[#E7F0FA] px-2 py-1 rounded">{job.time}</span>
                    <div className="flex items-center gap-1">
                      <CiBookmarkPlus className="w-4 h-4 sm:w-5 sm:h-5 stroke-1 text-gray-700 hover:text-blue-500 cursor-pointer transition-colors" />
                    </div>
                  </div>

                  {/* Job Title and Company */}
                  <div className="flex items-start sm:items-center space-x-3 mb-4">
                    {/* profile image */}
                    <div
                      className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1 overflow-hidden"
                    >
                      {typeof job.icon === 'string' ? (
                        <img 
                          src={job.icon} 
                          alt="Company Logo" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <job.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      )}
                    </div>
                    {/* Company Details */}
                    <div className="flex-1 min-w-0">
                      <h3
                        className="text-lg sm:text-xl font-semibold text-gray-800 mb-1 hover:text-blue-500 cursor-pointer transition-colors"
                        onClick={() => handleJobDetails(job)}
                      >
                        {job.title}
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600">{job.company}</p>
                    </div>
                  </div>

                  {/* Job Details */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <FiMapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FiBriefcase className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{job.type}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TfiWallet className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FiClock className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{job.time}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs sm:text-sm rounded-full font-medium">
                      {job.category}
                    </span>
                  </div>
                </div>

                {/* Right Content - Apply Button */}
                <div className="flex lg:flex-col items-start lg:items-end justify-between lg:justify-start gap-3 lg:gap-4 w-full lg:w-auto">
                  <button className="w-full sm:w-auto px-4 sm:px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium text-sm sm:text-base">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-8">
          {/* Empty space on left */}
          <div></div>
          
          {/* Page Numbers - Centered */}
          <div className="flex items-center space-x-1">
            {[1, 2].map((pageNumber) => (
              <button
                key={pageNumber}
                onClick={() => setCurrentPage(pageNumber)}
                className={`w-8 h-8 rounded-md font-medium text-xs sm:text-sm transition-colors duration-200 ${
                  currentPage === pageNumber
                    ? 'bg-blue-500 text-white'
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {pageNumber}
              </button>
            ))}
          </div>
          
          {/* Next Button - Right Corner */}
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === Math.ceil(filteredJobs.length / jobsPerPage)}
            className={`px-3 py-1.5 rounded-md font-medium text-xs sm:text-sm transition-colors duration-200 ${
              currentPage === Math.ceil(filteredJobs.length / jobsPerPage)
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Next 
          </button>
        </div>
      </div>
    </section>
  );
}
