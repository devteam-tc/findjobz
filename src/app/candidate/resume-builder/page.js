"use client";



import React, { useState } from "react";
import Image from "next/image";

import {

  FiPlus,

  FiEdit2,

  FiTrash2,

  FiDownload,

  FiUpload,

  FiUser,

  FiBriefcase,

  FiAward,

  FiZap,
  FiMail,
  FiPhone,
  FiMapPin,

} from "react-icons/fi";

import { LuSparkles } from "react-icons/lu";

import { RiGraduationCapLine } from "react-icons/ri";

import Header from "../dashboard/components/Header";

import ResumeBuilder from "./[slug]/ResumeBuilder";

import { uploadUpdateResume, getResume } from '@/api/profile';

import "./resume-styles.css";

import "./resume-fix.css";



export default function ResumeBuilderPage() {

  const [activeTab, setActiveTab] = useState("personal");

  const [resumeData, setResumeData] = useState({

    personal: {

      fullName: "",

      professionalTitle: "",

      email: "",

      phone: "",

      location: "",

      summary: "",

      photo: null,

    },

    experience: [],

    education: [],

    skills: [],

  });



  const tabs = [

    { id: "personal", label: "Personal", icon: <FiUser /> },

    { id: "experience", label: "Experience", icon: <FiBriefcase /> },

    { id: "education", label: "Education", icon: <RiGraduationCapLine /> },

    { id: "skills", label: "Skills", icon: <LuSparkles /> },

  ];



  const updatePersonalInfo = (field, value) => {

    setResumeData((prev) => ({

      ...prev,

      personal: {

        ...prev.personal,

        [field]: value,

      },

    }));

  };



  const addExperience = () => {

    setResumeData((prev) => ({

      ...prev,

      experience: [

        ...prev.experience,

        {

          id: Date.now(),

          title: "",

          company: "",

          location: "",

          startDate: "",

          endDate: "",

          current: false,

          description: "",

        },

      ],

    }));

  };



  const addEducation = () => {

    setResumeData((prev) => ({

      ...prev,

      education: [

        ...prev.education,

        {

          id: Date.now(),

          degree: "",

          institution: "",

          fieldOfStudy: "",

          location: "",

          startDate: "",

          endDate: "",

          current: false,

          gpa: "",

        },

      ],

    }));

  };



  const addSkill = () => {

    setResumeData((prev) => ({

      ...prev,

      skills: [

        ...prev.skills,

        {

          id: Date.now(),

          name: "",

          proficiency: 50,

        },

      ],

    }));

  };



  const deleteItem = (section, id) => {

    setResumeData((prev) => ({

      ...prev,

      [section]: prev[section].filter((item) => item.id !== id),

    }));

  };



  const updateItem = (section, id, field, value) => {

    setResumeData((prev) => ({

      ...prev,

      [section]: prev[section].map((item) =>

        item.id === id ? { ...item, [field]: value } : item,

      ),

    }));

  };



  const formatDate = (dateString) => {

    if (!dateString) return "";

    const date = new Date(dateString);

    return date.toLocaleDateString("en-US", {

      year: "numeric",

      month: "short",

    });

  };

  const handleResumeUpload = async (file) => {
    try {
      // File validation
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!allowedTypes.includes(file.type)) {
        alert('Please upload a PDF, DOC, or DOCX file');
        return;
      }

      if (file.size > maxSize) {
        alert('File size must be less than 5MB');
        return;
      }

      // Get access token from localStorage
      const accessToken = localStorage.getItem('access_token');
      if (!accessToken) {
        alert('Please login to upload resume');
        return;
      }

      // Show loading state
      const uploadButton = document.querySelector('#resume-upload').parentElement;
      const originalContent = uploadButton.innerHTML;
      uploadButton.innerHTML = '<div class="flex items-center gap-2"><div class="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div><span>Uploading...</span></div>';

      // Upload the resume
      await uploadUpdateResume(accessToken, file);
      
      // Show success message
      alert('Resume uploaded successfully!');
      
      // Reset the upload area
      uploadButton.innerHTML = originalContent;
      
    } catch (error) {
      console.error('Error uploading resume:', error);
      alert('Failed to upload resume: ' + error.message);
      
      // Reset the upload area
      const uploadButton = document.querySelector('#resume-upload').parentElement;
      uploadButton.innerHTML = originalContent;
    }
  };

  const handleDownloadPDF = async () => {
    try {
      // Get access token from localStorage
      const accessToken = localStorage.getItem('access_token');
      if (!accessToken) {
        alert('Please login to download resume');
        return;
      }

      // Get the resume as blob
      const blob = await getResume(accessToken);
      
      // Determine file extension from blob type or default to pdf
      let fileExtension = 'pdf';
      let mimeType = blob.type;
      
      if (mimeType.includes('application/pdf')) {
        fileExtension = 'pdf';
      } else if (mimeType.includes('application/msword')) {
        fileExtension = 'doc';
      } else if (mimeType.includes('application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
        fileExtension = 'docx';
      } else if (mimeType.includes('text/plain')) {
        fileExtension = 'txt';
      }
      
      // Create a download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `resume_${new Date().getTime()}.${fileExtension}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      // Show success message
      alert('Resume downloaded successfully!');
      
    } catch (error) {
      console.error('Error downloading resume:', error);
      alert('Failed to download resume: ' + error.message);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Global Header */}
      <Header />

      {/* Resume Builder Header */}
      <ResumeBuilder 
        onDownload={handleDownloadPDF}
      />

      <div className="py-4 sm:py-8">

        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">

          {/* Left Sidebar - Form */}

          <div className="w-full">

            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 sm:p-6">

            {/* Single Tab Navigation */}

            <div className="bg-white px-4 py-3 rounded-lg border border-gray-200 mb-6">

              <div className="flex items-center gap-2 mb-2">

                <Image src="/assets/home/sparks.svg" alt="sparks" width={24} height={24} />

                <h2 className="text-lg sm:text-xl font-medium text-gray-900">

                  Build Your Resume

                </h2>

              </div>

              <p className="text-sm sm:text-base text-gray-500 mb-7">

                Fill in your details to create a professional resume

              </p>



              {/* Tabs */}

              <div className="flex items-center bg-gray-100 p-1 rounded-full">

                {tabs.map((tab) => (

                  <button

                    key={tab.id}

                    className={`flex flex-1 items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200

                      ${
                        activeTab === tab.id
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-gray-800 hover:bg-white/70"
                      }`}

                    onClick={() => setActiveTab(tab.id)}

                  >

                    {tab.icon && <span className="text-lg w-5 h-5 flex items-center justify-center">{tab.icon}</span>}

                    <span>{tab.label}</span>

                  </button>

                ))}

              </div>

            </div>



            {/* Tab Content */}

            <div className="rounded border border-[#E5E7EB] bg-white overflow-hidden" style={{ borderTop: '1.58px solid #E5E7EB' }}>

              {activeTab === "personal" && (

                <div className="space-y-6">

                  <div className="bg-linear-to-r from-blue-50 to-purple-50 px-6 py-6 flex items-center gap-3 border-b border-gray-200">

                    <FiUser className="w-6 h-6 text-blue-600" />

                    <h3 className="text-xl font-medium text-gray-900">

                      Personal Information

                    </h3>

                  </div>

                  {/* Full Name - Full Width */}

                  <div className="p-6">

                    <div className="flex items-center gap-2 mb-2">

                      <label className="text-sm font-semibold text-gray-700">

                        Full Name

                      </label>

                      <span className="px-2 py-1 bg-gray-100 text-gray-700 font-semibold text-xs rounded-lg">

                        Required

                      </span>

                    </div>

                    <input

                      type="text"

                      value={resumeData.personal.fullName}

                      onChange={(e) =>

                        updatePersonalInfo("fullName", e.target.value)

                      }

                      className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                      placeholder="Enter your full name"

                    />

                  </div>



                  {/* Professional Title - Full Width */}

                  <div className="px-6 ">

                    <div className="flex items-center gap-2 mb-2">

                      <label className="text-sm font-semibold text-gray-700">

                        Professional Title

                      </label>

                      <span className="px-2 py-1 bg-gray-100 text-gray-700 font-semibold text-xs rounded-lg">

                        Required

                      </span>

                    </div>

                    <input

                      type="text"

                      value={resumeData.personal.professionalTitle}

                      onChange={(e) =>

                        updatePersonalInfo("professionalTitle", e.target.value)

                      }

                      className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                      placeholder="e.g. Senior Software Engineer"

                    />

                  </div>



                  {/* Email and Phone - Same Row */}

                  <div className="px-6">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                      <div>

                        <label className="text-sm font-semibold text-gray-700 mb-2 block flex items-center gap-2">

                          <FiMail className="w-4 h-4 text-[#6A7282]" />
                          Email

                        </label>

                        <input

                          type="email"

                          value={resumeData.personal.email}

                          onChange={(e) =>

                            updatePersonalInfo("email", e.target.value)

                          }

                          className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                          placeholder="your.email@example.com"

                        />

                      </div>

                      <div>

                        <label className="text-sm font-semibold text-gray-700 mb-2 block flex items-center gap-2">

                          <FiPhone className="w-4 h-4 text-[#6A7282]" />
                          Phone

                        </label>

                        <input

                          type="tel"

                          value={resumeData.personal.phone}

                          onChange={(e) =>

                            updatePersonalInfo("phone", e.target.value)

                          }

                          className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                          placeholder="+1 (555) 123-4567"

                        />

                      </div>

                    </div>

                  </div>



                  {/* Location - Full Width */}

                  <div className="px-6">

                    <label className="text-sm font-semibold text-gray-700 mb-2 block flex items-center gap-2">

                      <FiMapPin className="w-4 h-4 text-[#6A7282]" />
                      Location

                    </label>

                    <input

                      type="text"

                      value={resumeData.personal.location}

                      onChange={(e) =>

                        updatePersonalInfo("location", e.target.value)

                      }

                      className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                      placeholder="City, State"

                    />

                  </div>



                  {/* Professional Summary - Textarea */}

                  <div className="px-6 pb-">

                    <label className="text-sm font-semibold text-gray-700 mb-2 block">

                      Professional Summary

                    </label>

                    <textarea

                      value={resumeData.personal.summary}

                      onChange={(e) =>

                        updatePersonalInfo("summary", e.target.value)

                      }

                      className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500 resize-none"

                      rows="4"

                      placeholder="Brief overview of your professional background..."

                      maxLength="240"

                    />

                    <div className="text-left mt-1">

                      <span className="text-sm text-gray-500">

                        240 characters

                      </span>

                    </div>

                  </div>



                  {/* Upload Photo */}

                  <div className="px-6 pb-6">

                    <label className="text-sm font-semibold text-gray-700 mb-2 block">

                      Upload Photo

                    </label>

                    <div 
                      className="w-full px-4 py-5 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500 cursor-pointer hover:bg-gray-50 transition-colors flex items-center justify-center"
                      onClick={() => document.getElementById('photo-upload').click()}
                    >

                      <div className="flex items-center justify-center gap-4">

                        <svg

                          width="50"

                          height="50"

                          viewBox="0 0 76 76"

                          fill="none"

                          xmlns="http://www.w3.org/2000/svg"

                        >

                          <path

                            d="M37.8378 9.45703V47.2949"

                            stroke="#0163D5"

                            strokeWidth="3.86806"

                            strokeLinecap="round"

                            strokeLinejoin="round"

                          />

                          <path

                            d="M53.6036 25.2228L37.8378 9.45703L22.072 25.2228"

                            stroke="#0163D5"

                            strokeWidth="3.86806"

                            strokeLinecap="round"

                            strokeLinejoin="round"

                          />

                          <path

                            d="M66.2162 47.2949V59.9075C66.2162 61.5801 65.5518 63.1841 64.3692 64.3668C63.1865 65.5494 61.5825 66.2138 59.9099 66.2138H15.7658C14.0932 66.2138 12.4892 65.5494 11.3065 64.3668C10.1239 63.1841 9.45947 61.5801 9.45947 59.9075V47.2949"

                            stroke="#0163D5"

                            strokeWidth="3.86806"

                            strokeLinecap="round"

                            strokeLinejoin="round"

                          />

                        </svg>

                        <div className="text-center">

                          <p className="text-gray-600 font-medium mb-2">

                            Drag & drop your photo here{" "}

                          </p>

                          <p className="text-gray-500 text-sm">(Max 10Mb)</p>

                        </div>

                      </div>

                      <input

                        id="photo-upload"

                        type="file"

                        accept="image/*"

                        className="hidden"

                        onChange={(e) => {

                          const file = e.target.files[0];

                          if (file) {

                            if (file.size > 10 * 1024 * 1024) {

                              alert('File size must be less than 10MB');

                              return;

                            }

                            const reader = new FileReader();

                            reader.onloadend = () => {

                              updatePersonalInfo('photo', reader.result);

                            };

                            reader.readAsDataURL(file);

                          }

                        }}

                      />

                    </div>

                  </div>

                  {/* Resume Upload Section */}
                  <div className="px-6 pb-6">
                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                      Upload Resume
                    </label>
                    <div 
                      className="w-full px-4 py-8 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500 cursor-pointer hover:bg-gray-50 transition-colors flex items-center justify-center"
                      onClick={() => document.getElementById('resume-upload').click()}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        e.currentTarget.classList.add('border-blue-500', 'bg-blue-50');
                      }}
                      onDragLeave={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        e.currentTarget.classList.remove('border-blue-500', 'bg-blue-50');
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        e.currentTarget.classList.remove('border-blue-500', 'bg-blue-50');
                        
                        const files = e.dataTransfer.files;
                        if (files.length > 0) {
                          handleResumeUpload(files[0]);
                        }
                      }}
                    >
                      <div className="flex flex-col items-center justify-center gap-4 text-center">
                        <svg
                          width="50"
                          height="50"
                          viewBox="0 0 76 76"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M37.8378 9.45703V47.2949"
                            stroke="#0163D5"
                            strokeWidth="3.86806"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M53.6036 25.2228L37.8378 9.45703L22.072 25.2228"
                            stroke="#0163D5"
                            strokeWidth="3.86806"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M66.2162 47.2949V59.9075C66.2162 61.5801 65.5518 63.1841 64.3692 64.3668C63.1865 65.5494 61.5825 66.2138 59.9099 66.2138H15.7658C14.0932 66.2138 12.4892 65.5494 11.3065 64.3668C10.1239 63.1841 9.45947 61.5801 9.45947 59.9075V47.2949"
                            stroke="#0163D5"
                            strokeWidth="3.86806"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <div>
                          <p className="text-gray-600 font-medium mb-2">
                            Drag & drop resume here
                          </p>
                          <p className="text-gray-500 text-sm">or click to browse (PDF, DOC, DOCX - Max 5MB)</p>
                        </div>
                      </div>
                      <input
                        id="resume-upload"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            handleResumeUpload(file);
                          }
                        }}
                      />
                    </div>
                  </div>

                </div>

              )}



              {activeTab === "experience" && (

                <>

                  {resumeData.experience.length === 0 ? (

                    <div className="text-center py-8 text-gray-500">

                      <p>

                        No experience added yet. Click &quot;Add Experience&quot; to get

                        started.

                      </p>

                    </div>

                  ) : (

                    resumeData.experience.map((exp, index) => (

                      <div

                        key={exp.id}

                        className=" rounded-lg border border-gray-200 space-y-4 mb-6"

                      >

                        <div className="bg-linear-to-r from-blue-50 to-purple-50 px-6 py-5 rounded-t-lg flex items-center justify-between border-b border-gray-200">

                          <div className="flex items-center space-x-2">

                            <FiBriefcase className="w-6 h-6 text-blue-600" />

                            <h3 className="text-xl font-medium text-gray-900">

                              Experience {index + 1}

                            </h3>

                          </div>

                          <button

                            onClick={() => deleteItem("experience", exp.id)}

                            className="text-red-600 hover:text-red-700"

                          >

                            <FiTrash2 className="w-4 h-4" />

                          </button>

                        </div>



                        {/* Company and Position - Same Row */}

                        <div className="p-6">

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div>

                              <label className="text-sm font-semibold text-gray-700 mb-2 block">

                                Company

                              </label>

                              <input

                                type="text"

                                value={exp.company}

                                onChange={(e) =>

                                  updateItem(

                                    "experience",

                                    exp.id,

                                    "company",

                                    e.target.value,

                                  )

                                }

                                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                                placeholder="Company name"

                              />

                            </div>

                            <div>

                              <label className="text-sm font-semibold text-gray-700 mb-2 block">

                                Position

                              </label>

                              <input

                                type="text"

                                value={exp.title}

                                onChange={(e) =>

                                  updateItem(

                                    "experience",

                                    exp.id,

                                    "title",

                                    e.target.value,

                                  )

                                }

                                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                                placeholder="Job title"

                              />

                            </div>

                          </div>

                        </div>



                        {/* Start Date and End Date - Same Row */}

                        <div className="px-6">

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div>

                              <label className="text-sm font-semibold text-gray-700 mb-2 block">

                                Start Date

                              </label>

                              <input

                                type="month"

                                value={exp.startDate}

                                onChange={(e) =>

                                  updateItem(

                                    "experience",

                                    exp.id,

                                    "startDate",

                                    e.target.value,

                                  )

                                }

                                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"

                              />

                            </div>

                            <div>

                              <label className="text-sm font-semibold text-gray-700 mb-2 block">

                                End Date

                              </label>

                              <input

                                type="month"

                                value={exp.endDate}

                                onChange={(e) =>

                                  updateItem(

                                    "experience",

                                    exp.id,

                                    "endDate",

                                    e.target.value,

                                  )

                                }

                                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"

                                disabled={exp.current}

                              />

                            </div>

                          </div>

                        </div>



                        {/* Currently Working Here Toggle - Full Width Left Aligned */}

                        <div className="px-6">

                          <div className="flex items-start">

                            <label className="relative inline-flex items-center cursor-pointer">

                              <input

                                type="checkbox"

                                checked={exp.current}

                                onChange={(e) =>

                                  updateItem(

                                    "experience",

                                    exp.id,

                                    "current",

                                    e.target.checked,

                                  )

                                }

                                className="sr-only peer"

                              />

                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white"></div>

                              <span className="ml-3 text-sm font-semibold text-gray-700">

                                Currently working here

                              </span>

                            </label>

                          </div>

                        </div>



                        {/* Description - Textarea */}

                        <div className="px-6 pb-6">

                          <label className="text-sm font-semibold text-gray-700 mb-2 block">

                            Description

                          </label>

                          <textarea

                            value={exp.description}

                            onChange={(e) =>

                              updateItem(

                                "experience",

                                exp.id,

                                "description",

                                e.target.value,

                              )

                            }

                            className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500 resize-none"

                            rows="4"

                            placeholder="Describe your responsibilities and achievements..."

                          />

                        </div>

                      </div>

                    ))

                  )}

                  <button

                    onClick={addExperience}

                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"

                  >

                    <FiPlus className="w-4 h-4" />

                    <span>Add Experience</span>

                  </button>

                </>

              )}



              {activeTab === "education" && (

                <>

                  {resumeData.education.map((edu, index) => (

                    <div

                      key={edu.id}

                      className=" rounded-lg border border-gray-200 space-y-4 mb-6"

                    >

                      <div className="bg-linear-to-r from-blue-50 to-purple-50 px-6 py-5 rounded-t-lg flex items-center justify-between border-b border-gray-200">

                        <div className="flex items-center gap-3">

                          <RiGraduationCapLine className="w-6 h-6 text-blue-600" />

                          <h3 className="text-xl font-medium text-gray-900">

                            {index === 0 ? "Graduation" : index === 1 ? "Intermediate" : "Higher Education"}

                          </h3>

                        </div>

                        <button

                          onClick={() => deleteItem("education", edu.id)}

                          className="text-red-600 hover:text-red-700"

                        >

                          <FiTrash2 className="w-4 h-4" />

                        </button>

                      </div>



                      {/* Institution - Full Width */}

                      <div className="p-6">

                        <label className="text-sm font-semibold text-gray-700 mb-2 block">

                          Institution

                        </label>

                        <input

                          type="text"

                          value={edu.institution}

                          onChange={(e) =>

                            updateItem(

                              "education",

                              edu.id,

                              "institution",

                              e.target.value,

                            )

                          }

                          className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                          placeholder="University name"

                        />

                      </div>



                      {/* Degree and Field of Study - Same Row */}

                      <div className="px-6">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                          <div>

                            <label className="text-sm font-semibold text-gray-700 mb-2 block">

                              Degree

                            </label>

                            <input

                              type="text"

                              value={edu.degree}

                              onChange={(e) =>

                                updateItem(

                                  "education",

                                  edu.id,

                                  "degree",

                                  e.target.value,

                                )

                              }

                              className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                              placeholder="e.g. Bachelor of Science"

                            />

                          </div>

                          <div>

                            <label className="text-sm font-semibold text-gray-700 mb-2 block">

                              Field of Study

                            </label>

                            <input

                              type="text"

                              value={edu.fieldOfStudy || ""}

                              onChange={(e) =>

                                updateItem(

                                  "education",

                                  edu.id,

                                  "fieldOfStudy",

                                  e.target.value,

                                )

                              }

                              className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                              placeholder="e.g. Computer Science"

                            />

                          </div>

                        </div>

                      </div>



                      {/* Start Date and End Date - Same Row */}

                      <div className="px-6">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                          <div>

                            <label className="text-sm font-semibold text-gray-700 mb-2 block">

                              Start Date

                            </label>

                            <input

                              type="month"

                              value={edu.startDate}

                              onChange={(e) =>

                                updateItem(

                                  "education",

                                  edu.id,

                                  "startDate",

                                  e.target.value,

                                )

                              }

                              className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"

                            />

                          </div>

                          <div>

                            <label className="text-sm font-semibold text-gray-700 mb-2 block">

                              End Date

                            </label>

                            <input

                              type="month"

                              value={edu.endDate}

                              onChange={(e) =>

                                updateItem(

                                  "education",

                                  edu.id,

                                  "endDate",

                                  e.target.value,

                                )

                              }

                              className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"

                              disabled={edu.current}

                            />

                          </div>

                        </div>

                      </div>



                      {/* Currently Studying Here Toggle - Full Width */}

                      <div className="px-6 pb-6">

                        <label className="relative inline-flex items-center cursor-pointer">

                          <input

                            type="checkbox"

                            checked={edu.current}

                            onChange={(e) =>

                              updateItem(

                                "education",

                                edu.id,

                                "current",

                                e.target.checked,

                              )

                            }

                            className="sr-only peer"

                          />

                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white"></div>

                          <span className="ml-3 text-sm font-semibold text-gray-700">

                            Currently studying here

                          </span>

                        </label>

                      </div>

                    </div>

                  ))}

                  <button

                    onClick={addEducation}

                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"

                  >

                    <FiPlus className="w-4 h-4" />

                    <span>Add Education</span>

                  </button>

                </>

              )}



              {activeTab === "skills" && (

                <>

                  {resumeData.skills.map((skill, index) => (

                    <div

                      key={skill.id}

                      className=" rounded-lg border border-gray-200 space-y-4 mb-6"

                    >

                      <div className="bg-orange-50 px-6 py-5 rounded-t-lg flex items-center justify-between border-b border-gray-200">

                        <div className="flex items-center gap-3">

                          <LuSparkles className="w-6 h-6 text-orange-600" />

                          <h3 className="text-xl font-medium text-gray-900">

                            Skill {index + 1}

                          </h3>

                        </div>

                        <button

                          onClick={() => deleteItem("skills", skill.id)}

                          className="text-red-600 hover:text-red-700"

                        >

                          <FiTrash2 className="w-4 h-4" />

                        </button>

                      </div>



                      {/* Skill Name - Full Width */}

                      <div className="p-6">

                        <label className="text-sm font-semibold text-gray-700 mb-2 block">

                          Skill Name

                        </label>

                        <input

                          type="text"

                          value={skill.name}

                          onChange={(e) =>

                            updateItem(

                              "skills",

                              skill.id,

                              "name",

                              e.target.value,

                            )

                          }

                          className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"

                          placeholder="e.g. UI/UX Design"

                        />

                      </div>



                      {/* Proficiency Level - Full Width */}

                      <div className="px-6 pb-6">

                        <div className="flex items-center justify-between mb-2">

                          <label className="text-sm font-semibold text-gray-700">

                            Professional Level

                          </label>

                          <span className="text-sm font-medium text-gray-700 min-w-12 text-right px-2 py-1 bg-[#ECEEF2] rounded-lg">

                            {skill.proficiency}%

                          </span>

                        </div>

                        <div className="space-y-2">

                          <div className="flex items-center gap-4">

                            <div className="flex-1 relative">

                              <input

                                type="range"

                                min="0"

                                max="100"

                                value={skill.proficiency}

                                onChange={(e) =>

                                  updateItem(

                                    "skills",

                                    skill.id,

                                    "proficiency",

                                    parseInt(e.target.value),

                                  )

                                }

                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"

                              />

                            </div>

                          </div>

                          <div className="flex items-center justify-between text-sm text-gray-500">

                            <span>Beginner</span>

                            <span>Intermediate</span>

                            <span>Expert</span>

                          </div>

                        </div>

                      </div>

                    </div>

                  ))}

                  <button

                    onClick={addSkill}

                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"

                  >

                    <FiPlus className="w-4 h-4" />

                    <span>Add Skill</span>

                  </button>

                </>

              )}

            </div>

            </div>

          </div>



          {/* Right Column - Resume Preview */}

          <div className="w-full">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-3">
              <span className="w-2 h-2 rounded-full bg-purple-500"></span>
              <span>Live Preview - Modern Template</span>
            </div>

            <div id="resume-preview" className="bg-white rounded-lg sticky top-6 border border-gray-200 shadow-sm overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
              <div className="flex flex-col bg-white p-8">

                {/* Header Section */}

                <div className="mb-10">
                  {/* Row 1: Photo + Name only */}
                  <div className="flex items-center gap-6">
                    <div className="shrink-0">
                      {resumeData.personal.photo ? (
                        <img
                          src={resumeData.personal.photo}
                          alt="Profile"
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-4 ring-blue-100 shadow-sm"
                        />
                      ) : (
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 ring-4 ring-blue-100 flex items-center justify-center shadow-sm">
                          <svg
                            className="w-9 h-9 text-blue-600/60"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                        </div>
                      )}
                    </div>

                    <h1 className="min-w-0 flex-1 text-5xl md:text-6xl lg:text-5xl font-bold leading-tight tracking-tight text-gray-900">
                      {resumeData.personal.fullName || "Your Name"}
                    </h1>
                  </div>

                  {/* Row 2+: everything after name (aligned with photo start) */}
                  <div className="mt-2 pl-2 sm:pl-3">
                    <p className="text-2xl font-bold text-blue-600">
                      {resumeData.personal.professionalTitle ||
                        "Professional Title"}
                    </p>

                    <div className="mt-4 flex flex-col gap-3 text-base text-gray-600">
                      {/* Email row */}
                      <div className="flex items-center gap-3">
                        <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 text-blue-600">
                          <FiMail className="w-5 h-5" />
                        </span>
                        <span className="truncate">
                          {resumeData.personal.email || "email@example.com"}
                        </span>
                      </div>

                      {/* Phone + Location row (side-by-side) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 lg:gap-10 items-center min-w-0">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 text-blue-600">
                            <FiPhone className="w-5 h-5" />
                          </span>
                          <span className="truncate">
                            {resumeData.personal.phone || "+1 (555) 123-4567"}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 min-w-0">
                          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 text-blue-600">
                            <FiMapPin className="w-5 h-5" />
                          </span>
                          <span className="truncate">
                            {resumeData.personal.location || "City, State"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>



                {/* Summary Section */}

                {resumeData.personal.summary && (

                  <div className="mb-6 border-b-2 border-[#F3F4F6] pb-4">

                    <div className="flex items-center gap-2 mb-3">

                      <div className="w-1 h-6 bg-blue-600"></div>

                      <h2 className="text-lg font-semibold text-gray-900">

                        PROFESSIONAL SUMMARY

                      </h2>

                    </div>

                    <p className="text-sm text-gray-700 leading-relaxed ml-10">

                      {resumeData.personal.summary}

                    </p>

                  </div>

                )}



                {/* Experience Section */}

                {resumeData.experience.length > 0 && (

                  <div className="mb-6 border-b-2 border-[#F3F4F6] pb-4">

                    <div className="flex items-center gap-2 mb-3">

                      <div className="w-1 h-6 bg-blue-600"></div>

                      <h2 className="text-lg font-semibold text-gray-900">

                        EXPERIENCE

                      </h2>

                    </div>

                    {resumeData.experience.map((exp, index) => (

                      <div key={exp.id} className="mb-4 ml-10 relative">

                        <div className="absolute -left-4 top-2 w-2 h-2 bg-blue-600 rounded-full"></div>

                        <div className="flex justify-between items-start mb-1">

                          <h3 className="text-base font-semibold text-gray-900">

                            {exp.title || "Job Title"}

                          </h3>

                          <span className="text-sm text-gray-600 bg-gray-200 px-2 py-1 rounded-full flex items-center gap-1">

                            <svg

                              xmlns="http://www.w3.org/2000/svg"

                              className="h-4 w-4"

                              fill="none"

                              viewBox="0 0 24 24"

                              stroke="currentColor"

                            >

                              <path

                                strokeLinecap="round"

                                strokeLinejoin="round"

                                strokeWidth={2}

                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"

                              />

                            </svg>

                            {exp.startDate && formatDate(exp.startDate)} -{" "}

                            {exp.current

                              ? "Present"

                              : exp.endDate && formatDate(exp.endDate)}

                          </span>

                        </div>

                        <p className="text-sm text-blue-600 font-medium mb-2">

                          {exp.company || "Company Name"}

                        </p>

                        {exp.description && (

                          <p className="text-sm text-gray-600 leading-relaxed">

                            {exp.description}

                          </p>

                        )}

                      </div>

                    ))}

                  </div>

                )}



                {/* Education Section */}

                {resumeData.education.length > 0 && (

                  <div className="mb-6 border-b-2 border-[#F3F4F6] pb-4">

                    <div className="flex items-center gap-2 mb-3">

                      <div className="w-1 h-6 bg-blue-600"></div>

                      <h2 className="text-lg font-semibold text-gray-900">

                        EDUCATION

                      </h2>

                    </div>

                    {resumeData.education.map((edu, index) => (

                      <div key={edu.id} className="mb-4 ml-10 relative">

                        <div className="absolute -left-4 top-2 w-2 h-2 bg-blue-600 rounded-full"></div>

                        <div className="flex justify-between items-start mb-1">

                          <h3 className="text-base font-semibold text-gray-900">

                            {edu.degree || "Degree"}

                          </h3>

                          <span className="text-sm text-gray-600 bg-gray-200 px-2 py-1 rounded-full flex items-center gap-1">

                            <svg

                              xmlns="http://www.w3.org/2000/svg"

                              className="h-4 w-4"

                              fill="none"

                              viewBox="0 0 24 24"

                              stroke="currentColor"

                            >

                              <path

                                strokeLinecap="round"

                                strokeLinejoin="round"

                                strokeWidth={2}

                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"

                              />

                            </svg>

                            {edu.startDate && formatDate(edu.startDate)} -{" "}

                            {edu.current

                              ? "Present"

                              : edu.endDate && formatDate(edu.endDate)}

                          </span>

                        </div>

                        <p className="text-sm text-gray-700">

                          {edu.fieldOfStudy || "Field of Study"}

                        </p>

                        <p className="text-sm text-blue-600">

                          {edu.institution || "Institution Name"}

                        </p>

                      </div>

                    ))}

                  </div>

                )}



                {/* Skills Section */}

                {resumeData.skills.length > 0 && (

                  <div className="mb-6 border-b-2 border-[#F3F4F6] pb-4">

                    <div className="flex items-center gap-2 mb-3">

                      <div className="w-1 h-6 bg-blue-600"></div>

                      <h2 className="text-lg font-semibold text-gray-900">

                        SKILLS

                      </h2>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-1">

                      {resumeData.skills.map((skill, index) => (

                        <div key={skill.id} className="mb-3">

                          <div className="flex items-center justify-between w-3/4">

                            <span className="text-xl text-gray-700 font-semibold">

                              {skill.name || "Skill Name"}

                            </span>

                            <span className="text-sm text-gray-700">

                              {skill.proficiency}%

                            </span>

                          </div>

                          <div className="w-3/4 h-2 bg-gray-200 rounded-full overflow-hidden mt-1">

                            <div

                              className="h-full bg-blue-600 rounded-full"

                              style={{ width: `${skill.proficiency}%` }}

                            ></div>

                          </div>

                        </div>

                      ))}

                    </div>

                  </div>

                )}


              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  </div>
  );
}