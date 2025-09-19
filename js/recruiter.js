// Recruiter Dashboard and Features
function loadRecruiterContent(contentType) {
    const contentArea = document.getElementById('contentArea');
    
    switch (contentType) {
        case 'recruiter-dashboard':
            contentArea.innerHTML = getRecruiterDashboard();
            break;
        case 'job-postings':
            contentArea.innerHTML = getJobPostings();
            break;
        case 'candidate-pool':
            contentArea.innerHTML = getCandidatePool();
            break;
        case 'recruiter-applications':
            contentArea.innerHTML = getRecruiterApplications();
            break;
        case 'interview-scheduling':
            contentArea.innerHTML = getInterviewScheduling();
            break;
        case 'offer-management':
            contentArea.innerHTML = getOfferManagement();
            break;
        case 'company-profile':
            contentArea.innerHTML = getCompanyProfile();
            break;
        default:
            contentArea.innerHTML = getRecruiterDashboard();
    }
    
    contentArea.classList.add('fade-in');
}

function getRecruiterDashboard() {
    return `
        <div class="dashboard-header">
            <div class="dashboard-title">
                <h1>Recruiter Dashboard</h1>
                <p class="dashboard-subtitle">Manage your recruitment process efficiently</p>
            </div>
            <div class="dashboard-actions">
                <button class="btn btn-secondary" onclick="exportRecruiterReport()">
                    <i class="fas fa-download"></i> Export Report
                </button>
                <button class="btn btn-primary" onclick="postNewJob()">
                    <i class="fas fa-plus"></i> Post Job
                </button>
            </div>
        </div>

        <div class="grid grid-cols-4 mb-8">
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-primary">
                            <i class="fas fa-briefcase"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">8</div>
                            <div class="stat-label">Active Jobs</div>
                            <div class="stat-change positive">+2 this month</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-info">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">145</div>
                            <div class="stat-label">Total Applications</div>
                            <div class="stat-change positive">+23% from last month</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-warning">
                            <i class="fas fa-user-check"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">34</div>
                            <div class="stat-label">Shortlisted</div>
                            <div class="stat-change positive">+12 this week</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-success">
                            <i class="fas fa-handshake"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">12</div>
                            <div class="stat-label">Hired</div>
                            <div class="stat-change positive">+4 this month</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-2 mb-8">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Recent Applications</h3>
                    <a href="#" onclick="loadContent('recruiter-applications')" class="btn btn-sm btn-secondary">View All</a>
                </div>
                <div class="card-body">
                    <div class="recent-applications">
                        <div class="application-item">
                            <div class="applicant-info">
                                <div class="applicant-avatar">
                                    <i class="fas fa-user"></i>
                                </div>
                                <div class="applicant-details">
                                    <h4>John Doe</h4>
                                    <p>Computer Science • 8.5 CGPA</p>
                                    <p class="application-time">Applied 2 hours ago</p>
                                </div>
                            </div>
                            <div class="job-applied">
                                <span class="job-title">Software Developer</span>
                            </div>
                            <div class="application-actions">
                                <button class="btn btn-sm btn-success" onclick="shortlistCandidate(1)">
                                    <i class="fas fa-check"></i>
                                </button>
                                <button class="btn btn-sm btn-danger" onclick="rejectCandidate(1)">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </div>
                        
                        <div class="application-item">
                            <div class="applicant-info">
                                <div class="applicant-avatar">
                                    <i class="fas fa-user"></i>
                                </div>
                                <div class="applicant-details">
                                    <h4>Jane Smith</h4>
                                    <p>Electronics • 9.2 CGPA</p>
                                    <p class="application-time">Applied 4 hours ago</p>
                                </div>
                            </div>
                            <div class="job-applied">
                                <span class="job-title">Data Analyst</span>
                            </div>
                            <div class="application-actions">
                                <button class="btn btn-sm btn-success" onclick="shortlistCandidate(2)">
                                    <i class="fas fa-check"></i>
                                </button>
                                <button class="btn btn-sm btn-danger" onclick="rejectCandidate(2)">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Job Performance</h3>
                    <div class="card-actions">
                        <select class="form-select-sm" id="performanceFilter" onchange="filterJobPerformance()">
                            <option value="all">All Jobs</option>
                            <option value="active">Active Only</option>
                            <option value="closed">Closed Only</option>
                            <option value="high-performing">High Performing</option>
                        </select>
                        <button class="btn btn-sm btn-outline" onclick="refreshJobPerformance()">
                            <i class="fas fa-sync-alt"></i>
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <div class="performance-summary mb-4">
                        <div class="summary-stats">
                            <div class="summary-item">
                                <span class="summary-label">Total Jobs</span>
                                <span class="summary-value">8</span>
                            </div>
                            <div class="summary-item">
                                <span class="summary-label">Avg Conversion</span>
                                <span class="summary-value">24.3%</span>
                            </div>
                            <div class="summary-item">
                                <span class="summary-label">Best Performer</span>
                                <span class="summary-value">Software Dev</span>
                            </div>
                        </div>
                    </div>
                    <div class="job-performance-list">
                        ${getJobPerformanceHTML()}
                    </div>
                    <div class="performance-actions mt-4">
                        <button class="btn btn-sm btn-primary" onclick="viewDetailedAnalytics()">
                            <i class="fas fa-chart-bar"></i> Detailed Analytics
                        </button>
                        <button class="btn btn-sm btn-secondary" onclick="exportJobPerformance()">
                            <i class="fas fa-download"></i> Export Data
                        </button>
                        <button class="btn btn-sm btn-outline" onclick="compareJobs()">
                            <i class="fas fa-balance-scale"></i> Compare Jobs
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-3">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Upcoming Interviews</h3>
                    <button class="btn btn-sm btn-primary" onclick="scheduleInterview()">
                        Schedule New
                    </button>
                </div>
                <div class="card-body">
                    <div class="interviews-list">
                        <div class="interview-item">
                            <div class="interview-time">
                                <div class="time">10:00 AM</div>
                                <div class="date">Today</div>
                            </div>
                            <div class="interview-details">
                                <h4>John Doe</h4>
                                <p>Software Developer</p>
                                <p class="interview-type">Technical Round</p>
                            </div>
                            <button class="btn btn-sm btn-success">Join</button>
                        </div>
                        <div class="interview-item">
                            <div class="interview-time">
                                <div class="time">2:30 PM</div>
                                <div class="date">Tomorrow</div>
                            </div>
                            <div class="interview-details">
                                <h4>Jane Smith</h4>
                                <p>Data Analyst</p>
                                <p class="interview-type">HR Round</p>
                            </div>
                            <button class="btn btn-sm btn-primary">Upcoming</button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Hiring Pipeline</h3>
                </div>
                <div class="card-body">
                    <div class="pipeline-stages">
                        <div class="pipeline-stage">
                            <div class="stage-header">
                                <span class="stage-name">Applied</span>
                                <span class="stage-count">145</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 100%"></div>
                            </div>
                        </div>
                        
                        <div class="pipeline-stage">
                            <div class="stage-header">
                                <span class="stage-name">Screening</span>
                                <span class="stage-count">89</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 61%"></div>
                            </div>
                        </div>
                        
                        <div class="pipeline-stage">
                            <div class="stage-header">
                                <span class="stage-name">Interview</span>
                                <span class="stage-count">34</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 23%"></div>
                            </div>
                        </div>
                        
                        <div class="pipeline-stage">
                            <div class="stage-header">
                                <span class="stage-name">Offer</span>
                                <span class="stage-count">12</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 8%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Quick Actions</h3>
                    <p class="card-subtitle">Streamline your recruitment workflow</p>
                </div>
                <div class="card-body">
                    <div class="quick-actions">
                        <!-- Job Management Section -->
                        <div class="action-group">
                            <h4 class="action-group-title">
                                <i class="fas fa-briefcase"></i>
                                Job Management
                            </h4>
                            <div class="action-buttons">
                                <button class="action-btn primary" onclick="postNewJob()">
                                    <div class="action-icon">
                            <i class="fas fa-plus"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">Post New Job</span>
                                        <span class="action-description">Create and publish job listings</span>
                                    </div>
                        </button>
                                <button class="action-btn secondary" onclick="reviewApplications()">
                                    <div class="action-icon">
                            <i class="fas fa-tasks"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">Review Applications</span>
                                        <span class="action-description">Manage candidate applications</span>
                                    </div>
                        </button>
                            </div>
                        </div>

                        <!-- Candidate Management Section -->
                        <div class="action-group">
                            <h4 class="action-group-title">
                                <i class="fas fa-users"></i>
                                Candidate Management
                            </h4>
                            <div class="action-buttons">
                                <button class="action-btn secondary" onclick="scheduleInterview()">
                                    <div class="action-icon">
                            <i class="fas fa-calendar"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">Schedule Interview</span>
                                        <span class="action-description">Set up candidate interviews</span>
                                    </div>
                        </button>
                                <button class="action-btn success" onclick="sendOffer()">
                                    <div class="action-icon">
                            <i class="fas fa-handshake"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">Send Offer</span>
                                        <span class="action-description">Create and send job offers</span>
                                    </div>
                        </button>
                            </div>
                        </div>

                        <!-- Analytics & Reports Section -->
                        <div class="action-group">
                            <h4 class="action-group-title">
                                <i class="fas fa-chart-bar"></i>
                                Analytics & Reports
                            </h4>
                            <div class="action-buttons">
                                <button class="action-btn info" onclick="viewAnalytics()">
                                    <div class="action-icon">
                            <i class="fas fa-chart-line"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">View Analytics</span>
                                        <span class="action-description">Track recruitment metrics</span>
                                    </div>
                        </button>
                                <button class="action-btn warning" onclick="exportCandidates()">
                                    <div class="action-icon">
                            <i class="fas fa-download"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">Export Data</span>
                                        <span class="action-description">Download candidate reports</span>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Post Job Modal -->
        <div id="postJobModal" class="modal-overlay" style="display: none;">
            <div class="modal-container">
                <div class="modal-header">
                    <h2 class="modal-title">
                        <i class="fas fa-plus"></i>
                        Post New Job
                    </h2>
                    <button class="modal-close" onclick="closePostJobModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <form id="postJobForm" class="modal-form">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="jobTitle" class="form-label required">Job Title</label>
                                <input type="text" id="jobTitle" class="form-input" placeholder="e.g., Software Developer" required>
                            </div>
                            <div class="form-group">
                                <label for="company" class="form-label required">Company</label>
                                <input type="text" id="company" class="form-input" placeholder="e.g., TechCorp Inc." required>
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="jobType" class="form-label required">Job Type</label>
                                <select id="jobType" class="form-select" required>
                                    <option value="">Select Type</option>
                                    <option value="Full-time">Full-time</option>
                                    <option value="Part-time">Part-time</option>
                                    <option value="Internship">Internship</option>
                                    <option value="Contract">Contract</option>
                                    <option value="Freelance">Freelance</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="location" class="form-label">Location</label>
                                <input type="text" id="location" class="form-input" placeholder="e.g., New York, NY">
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="salary" class="form-label">Salary Range</label>
                                <input type="text" id="salary" class="form-input" placeholder="e.g., $50,000 - $70,000">
                            </div>
                            <div class="form-group">
                                <label for="deadline" class="form-label">Application Deadline</label>
                                <input type="date" id="deadline" class="form-input">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="description" class="form-label required">Job Description</label>
                            <textarea id="description" class="form-textarea" rows="4" placeholder="Describe the role, responsibilities, and what you're looking for..." required></textarea>
                        </div>

                        <div class="form-group">
                            <label for="requirements" class="form-label">Requirements</label>
                            <input type="text" id="requirements" class="form-input" placeholder="e.g., JavaScript, React, Node.js, Python">
                            <small class="form-help">Separate multiple requirements with commas</small>
                        </div>

                        <div class="form-group">
                            <label for="benefits" class="form-label">Benefits & Perks</label>
                            <input type="text" id="benefits" class="form-input" placeholder="e.g., Health insurance, Remote work, Flexible hours">
                            <small class="form-help">Separate multiple benefits with commas</small>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Application Process</label>
                            <div class="checkbox-group">
                                <label class="checkbox-label">
                                    <input type="checkbox" id="resumeRequired" checked>
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Resume Required</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox" id="coverLetterRequired">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Cover Letter Required</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox" id="portfolioRequired">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Portfolio Required</span>
                                </label>
                            </div>
                        </div>

                        <!-- Additional Job Settings -->
                        <div class="form-group">
                            <label class="form-label">Job Visibility</label>
                            <div class="radio-group">
                                <label class="radio-label">
                                    <input type="radio" name="visibility" value="public" checked>
                                    <span class="radio-mark"></span>
                                    <span class="radio-text">Public - Visible to all students</span>
                                </label>
                                <label class="radio-label">
                                    <input type="radio" name="visibility" value="restricted">
                                    <span class="radio-mark"></span>
                                    <span class="radio-text">Restricted - Only invited students</span>
                                </label>
                            </div>
                        </div>

                        <!-- Job Priority -->
                        <div class="form-group">
                            <label for="priority" class="form-label">Job Priority</label>
                            <select id="priority" class="form-select">
                                <option value="normal">Normal Priority</option>
                                <option value="high">High Priority</option>
                                <option value="urgent">Urgent - Featured Listing</option>
                            </select>
                            <small class="form-help">High priority jobs appear at the top of job listings</small>
                        </div>

                        <!-- Contact Information -->
                        <div class="form-group">
                            <label for="contactEmail" class="form-label">Contact Email</label>
                            <input type="email" id="contactEmail" class="form-input" placeholder="hr@company.com">
                            <small class="form-help">Students will contact this email for job-related queries</small>
                        </div>

                        <!-- Job Tags -->
                        <div class="form-group">
                            <label for="jobTags" class="form-label">Job Tags</label>
                            <input type="text" id="jobTags" class="form-input" placeholder="e.g., Remote, Entry Level, Startup">
                            <small class="form-help">Add relevant tags to help students find this job</small>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <div class="footer-info">
                        <small class="text-muted">
                            <i class="fas fa-info-circle"></i>
                            Job will be reviewed and published within 24 hours
                        </small>
                    </div>
                    <div class="footer-actions">
                        <button type="button" class="btn btn-secondary" onclick="closePostJobModal()">
                            <i class="fas fa-times"></i>
                            Cancel
                        </button>
                        <button type="button" class="btn btn-outline" onclick="previewJobPosting()">
                            <i class="fas fa-eye"></i>
                            Preview
                        </button>
                        <button type="button" class="btn btn-outline" onclick="saveAsDraft()">
                            <i class="fas fa-save"></i>
                            Save as Draft
                        </button>
                        <button type="button" class="btn btn-primary" onclick="submitJobPosting()">
                            <i class="fas fa-paper-plane"></i>
                            Post Job
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Job Preview Modal -->
        <div id="jobPreviewModal" class="modal-overlay" style="display: none;">
            <div class="modal-container preview-modal">
                <div class="modal-header">
                    <h2 class="modal-title">
                        <i class="fas fa-eye"></i>
                        Job Preview
                    </h2>
                    <button class="modal-close" onclick="closeJobPreviewModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body preview-body">
                    <div class="job-preview-card">
                        <div class="preview-header">
                            <div class="preview-job-title">
                                <h2 id="previewTitle">Software Developer</h2>
                                <div class="preview-company">
                                    <i class="fas fa-building"></i>
                                    <span id="previewCompany">TechCorp Inc.</span>
                                </div>
                            </div>
                            <div class="preview-job-meta">
                                <span class="preview-type" id="previewType">Full-time</span>
                                <span class="preview-location" id="previewLocation">New York, NY</span>
                                <span class="preview-salary" id="previewSalary">$50,000 - $70,000</span>
                            </div>
                        </div>

                        <div class="preview-content">
                            <div class="preview-section">
                                <h3><i class="fas fa-info-circle"></i> Job Description</h3>
                                <div class="preview-description" id="previewDescription">
                                    Describe the role, responsibilities, and what you're looking for...
                                </div>
                            </div>

                            <div class="preview-section">
                                <h3><i class="fas fa-list-check"></i> Requirements</h3>
                                <div class="preview-requirements" id="previewRequirements">
                                    <span class="requirement-tag">JavaScript</span>
                                    <span class="requirement-tag">React</span>
                                    <span class="requirement-tag">Node.js</span>
                                </div>
                            </div>

                            <div class="preview-section">
                                <h3><i class="fas fa-gift"></i> Benefits & Perks</h3>
                                <div class="preview-benefits" id="previewBenefits">
                                    <span class="benefit-tag">Health insurance</span>
                                    <span class="benefit-tag">Remote work</span>
                                    <span class="benefit-tag">Flexible hours</span>
                                </div>
                            </div>

                            <div class="preview-section">
                                <h3><i class="fas fa-clipboard-list"></i> Application Process</h3>
                                <div class="preview-application" id="previewApplication">
                                    <div class="application-item">
                                        <i class="fas fa-file-alt"></i>
                                        <span>Resume Required</span>
                                    </div>
                                </div>
                            </div>

                            <div class="preview-section">
                                <h3><i class="fas fa-tags"></i> Job Tags</h3>
                                <div class="preview-tags" id="previewTags">
                                    <span class="job-tag">Remote</span>
                                    <span class="job-tag">Entry Level</span>
                                    <span class="job-tag">Startup</span>
                                </div>
                            </div>

                            <div class="preview-section">
                                <h3><i class="fas fa-calendar"></i> Important Dates</h3>
                                <div class="preview-dates">
                                    <div class="date-item">
                                        <i class="fas fa-clock"></i>
                                        <span>Posted: <strong id="previewPostedDate">Today</strong></span>
                                    </div>
                                    <div class="date-item">
                                        <i class="fas fa-calendar-times"></i>
                                        <span>Deadline: <strong id="previewDeadline">Not specified</strong></span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="preview-footer">
                            <div class="preview-contact">
                                <i class="fas fa-envelope"></i>
                                <span>Contact: <strong id="previewContactEmail">hr@company.com</strong></span>
                            </div>
                            <div class="preview-priority">
                                <span class="priority-badge" id="previewPriority">Normal Priority</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <div class="footer-info">
                        <small class="text-muted">
                            <i class="fas fa-info-circle"></i>
                            This is how students will see your job posting
                        </small>
                    </div>
                    <div class="footer-actions">
                        <button type="button" class="btn btn-secondary" onclick="closeJobPreviewModal()">
                            <i class="fas fa-times"></i>
                            Close Preview
                        </button>
                        <button type="button" class="btn btn-primary" onclick="closeJobPreviewModal(); submitJobPosting();">
                            <i class="fas fa-paper-plane"></i>
                            Post This Job
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getJobPerformanceHTML() {
    return mockData.jobs.map((job, index) => `
        <div class="job-performance-item" data-job-id="${job.id}">
            <div class="job-info">
                <div class="job-title-section">
                <h4>${job.title}</h4>
                    <div class="job-meta">
                        <span class="job-location">
                            <i class="fas fa-map-marker-alt"></i> ${job.location}
                        </span>
                        <span class="job-status ${job.status === 'Open' ? 'active' : 'closed'}">
                            <i class="fas fa-circle"></i> ${job.status}
                        </span>
                    </div>
                </div>
                <div class="job-actions">
                    <button class="btn btn-xs btn-outline" onclick="viewJobDetails(${job.id})" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-xs btn-outline" onclick="editJobPerformance(${job.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </div>
            <div class="performance-stats">
                <div class="stat">
                    <span class="stat-number">${45 + index * 5}</span>
                    <span class="stat-label">Applications</span>
                    <div class="stat-trend ${index % 2 === 0 ? 'positive' : 'negative'}">
                        <i class="fas fa-arrow-${index % 2 === 0 ? 'up' : 'down'}"></i>
                        ${index % 2 === 0 ? '+12%' : '-3%'}
                    </div>
                </div>
                <div class="stat">
                    <span class="stat-number">${12 + index}</span>
                    <span class="stat-label">Shortlisted</span>
                    <div class="stat-trend positive">
                        <i class="fas fa-arrow-up"></i>
                        +${8 + index}%
                    </div>
                </div>
                <div class="stat">
                    <span class="stat-number">${3 + index}</span>
                    <span class="stat-label">Hired</span>
                    <div class="stat-trend positive">
                        <i class="fas fa-arrow-up"></i>
                        +${2 + index}%
                </div>
            </div>
                <div class="stat">
                    <span class="stat-number">${Math.round((26.7 + index * 2.3) * 10) / 10}%</span>
                    <span class="stat-label">Conversion</span>
                    <div class="conversion-bar">
                        <div class="conversion-fill" style="width: ${26.7 + index * 2.3}%"></div>
                    </div>
                </div>
            </div>
            <div class="performance-insights">
                <div class="insight-item">
                    <i class="fas fa-clock"></i>
                    <span>Avg. Response: ${2 + index} days</span>
                </div>
                <div class="insight-item">
                    <i class="fas fa-star"></i>
                    <span>Quality Score: ${8 + index}/10</span>
                </div>
            </div>
        </div>
    `).join('');
}

function getJobPostings() {
    return `
        <div class="page-header">
            <h1>Job Postings</h1>
            <p>Manage your active and draft job postings</p>
            <div class="page-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-eye"></i> Preview
                </button>
                <button class="btn btn-primary" onclick="postNewJob()">
                    <i class="fas fa-plus"></i> Post New Job
                </button>
            </div>
        </div>

        <div class="grid grid-cols-3 mb-6">
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-success">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">8</div>
                            <div class="stat-label">Active Jobs</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-warning">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">3</div>
                            <div class="stat-label">Draft</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-info">
                            <i class="fas fa-archive"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">15</div>
                            <div class="stat-label">Closed</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Your Job Postings</h3>
                <div class="card-actions">
                    <select class="form-select">
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Draft</option>
                        <option>Closed</option>
                    </select>
                </div>
            </div>
            <div class="card-body">
                <div class="jobs-list">
                    ${getRecruiterJobsHTML()}
                </div>
            </div>
        </div>
    `;
}

function getRecruiterJobsHTML() {
    return mockData.jobs.map(job => `
        <div class="recruiter-job-item">
            <div class="job-main-info">
                <div class="job-title-section">
                    <h4>${job.title}</h4>
                    <div class="job-meta">
                        <span class="job-type">${job.type}</span>
                        <span class="job-location">${job.location}</span>
                        <span class="job-salary">${job.salary}</span>
                    </div>
                </div>
                <div class="job-status-section">
                    <span class="status-badge success">Active</span>
                    <p class="deadline">Expires: ${formatDate(job.deadline)}</p>
                </div>
            </div>
            
            <div class="job-performance-metrics">
                <div class="metric">
                    <span class="metric-number">45</span>
                    <span class="metric-label">Applications</span>
                </div>
                <div class="metric">
                    <span class="metric-number">12</span>
                    <span class="metric-label">Shortlisted</span>
                </div>
                <div class="metric">
                    <span class="metric-number">8</span>
                    <span class="metric-label">Interviews</span>
                </div>
                <div class="metric">
                    <span class="metric-number">3</span>
                    <span class="metric-label">Offers</span>
                </div>
            </div>
            
            <div class="job-actions">
                <button class="btn btn-sm btn-secondary" onclick="viewJobDetails(${job.id})">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-sm btn-primary" onclick="editJob(${job.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-info" onclick="viewCandidates(${job.id})">
                    <i class="fas fa-users"></i> Candidates
                </button>
                <button class="btn btn-sm btn-warning" onclick="cloneJob(${job.id})">
                    <i class="fas fa-copy"></i> Clone
                </button>
            </div>
        </div>
    `).join('');
}

function getCandidatePool() {
    return `
        <div class="page-header">
            <h1>Candidate Pool</h1>
            <p>Browse and filter available candidates</p>
            <div class="page-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-filter"></i> Advanced Filters
                </button>
                <button class="btn btn-primary" onclick="inviteCandidates()">
                    <i class="fas fa-envelope"></i> Invite to Apply
                </button>
            </div>
        </div>

        <div class="filters-section mb-6">
            <div class="card">
                <div class="card-body">
                    <div class="grid grid-cols-4">
                        <div class="form-group">
                            <label class="form-label">Search Candidates</label>
                            <input type="text" class="form-input" placeholder="Name, skills, keywords..." id="candidateSearch">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Department</label>
                            <select class="form-select" id="deptFilter">
                                <option value="">All Departments</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Mechanical">Mechanical</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">CGPA Range</label>
                            <select class="form-select" id="cgpaFilter">
                                <option value="">All CGPA</option>
                                <option value="9-10">9.0 - 10.0</option>
                                <option value="8-9">8.0 - 8.9</option>
                                <option value="7-8">7.0 - 7.9</option>
                                <option value="6-7">6.0 - 6.9</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Skills</label>
                            <input type="text" class="form-input" placeholder="JavaScript, Python..." id="skillsFilter">
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="candidates-grid">
            ${getCandidatesHTML()}
        </div>
    `;
}

function getCandidatesHTML() {
    return mockData.students.map(student => `
        <div class="candidate-card">
            <div class="candidate-header">
                <div class="candidate-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="candidate-basic-info">
                    <h4>${student.name}</h4>
                    <p class="candidate-department">${student.department} • 4th Year</p>
                    <div class="candidate-cgpa">
                        <span class="cgpa-label">CGPA:</span>
                        <span class="cgpa-value ${student.cgpa >= 8.0 ? 'excellent' : student.cgpa >= 7.0 ? 'good' : 'average'}">
                            ${student.cgpa}
                        </span>
                    </div>
                </div>
                <div class="candidate-status">
                    <span class="availability-badge ${student.offers > 0 ? 'placed' : 'available'}">
                        ${student.offers > 0 ? 'Placed' : 'Available'}
                    </span>
                </div>
            </div>
            
            <div class="candidate-skills">
                <h5>Skills</h5>
                <div class="skills-list">
                    ${student.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            
            <div class="candidate-stats">
                <div class="stat-item">
                    <span class="stat-label">Applications</span>
                    <span class="stat-value">${student.applications}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Success Rate</span>
                    <span class="stat-value">${Math.round((student.offers / student.applications) * 100)}%</span>
                </div>
            </div>
            
            <div class="candidate-actions">
                <button class="btn btn-sm btn-primary" onclick="viewCandidateProfile(${student.id})">
                    <i class="fas fa-eye"></i> View Profile
                </button>
                <button class="btn btn-sm btn-success" onclick="inviteCandidate(${student.id})">
                    <i class="fas fa-envelope"></i> Invite
                </button>
                <button class="btn btn-sm btn-secondary" onclick="saveCandidate(${student.id})">
                    <i class="fas fa-bookmark"></i> Save
                </button>
            </div>
        </div>
    `).join('');
}

// Event handlers for recruiter functions
function postNewJob() {
    // Open the modal
    const modal = document.getElementById('postJobModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function closePostJobModal() {
    const modal = document.getElementById('postJobModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
        // Reset form
        document.getElementById('postJobForm').reset();
    }
}

function previewJobPosting() {
    // Get form data
    const getElementValue = (id) => {
        const element = document.getElementById(id);
        return element ? element.value : '';
    };

    const getElementChecked = (id) => {
        const element = document.getElementById(id);
        return element ? element.checked : false;
    };

    const getRadioValue = (name) => {
        const element = document.querySelector(`input[name="${name}"]:checked`);
        return element ? element.value : 'public';
    };

    // Update preview with form data
    const updatePreviewElement = (id, value, fallback = 'Not specified') => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value || fallback;
        }
    };

    // Update preview elements
    updatePreviewElement('previewTitle', getElementValue('jobTitle'), 'Job Title');
    updatePreviewElement('previewCompany', getElementValue('company'), 'Company Name');
    updatePreviewElement('previewType', getElementValue('jobType'), 'Job Type');
    updatePreviewElement('previewLocation', getElementValue('location'), 'Location not specified');
    updatePreviewElement('previewSalary', getElementValue('salary'), 'Salary not specified');
    updatePreviewElement('previewDescription', getElementValue('description'), 'No description provided');
    updatePreviewElement('previewContactEmail', getElementValue('contactEmail'), 'No contact email');
    updatePreviewElement('previewDeadline', getElementValue('deadline'), 'No deadline set');

    // Update requirements
    const requirements = getElementValue('requirements').split(',').map(s => s.trim()).filter(Boolean);
    const requirementsContainer = document.getElementById('previewRequirements');
    if (requirementsContainer) {
        if (requirements.length > 0) {
            requirementsContainer.innerHTML = requirements.map(req => 
                `<span class="requirement-tag">${req}</span>`
            ).join('');
        } else {
            requirementsContainer.innerHTML = '<span class="text-muted">No requirements specified</span>';
        }
    }

    // Update benefits
    const benefits = getElementValue('benefits').split(',').map(s => s.trim()).filter(Boolean);
    const benefitsContainer = document.getElementById('previewBenefits');
    if (benefitsContainer) {
        if (benefits.length > 0) {
            benefitsContainer.innerHTML = benefits.map(benefit => 
                `<span class="benefit-tag">${benefit}</span>`
            ).join('');
        } else {
            benefitsContainer.innerHTML = '<span class="text-muted">No benefits specified</span>';
        }
    }

    // Update job tags
    const tags = getElementValue('jobTags').split(',').map(s => s.trim()).filter(Boolean);
    const tagsContainer = document.getElementById('previewTags');
    if (tagsContainer) {
        if (tags.length > 0) {
            tagsContainer.innerHTML = tags.map(tag => 
                `<span class="job-tag">${tag}</span>`
            ).join('');
        } else {
            tagsContainer.innerHTML = '<span class="text-muted">No tags specified</span>';
        }
    }

    // Update application process
    const applicationContainer = document.getElementById('previewApplication');
    if (applicationContainer) {
        const applications = [];
        if (getElementChecked('resumeRequired')) applications.push('<div class="application-item"><i class="fas fa-file-alt"></i><span>Resume Required</span></div>');
        if (getElementChecked('coverLetterRequired')) applications.push('<div class="application-item"><i class="fas fa-file-text"></i><span>Cover Letter Required</span></div>');
        if (getElementChecked('portfolioRequired')) applications.push('<div class="application-item"><i class="fas fa-briefcase"></i><span>Portfolio Required</span></div>');
        
        if (applications.length > 0) {
            applicationContainer.innerHTML = applications.join('');
        } else {
            applicationContainer.innerHTML = '<span class="text-muted">No specific requirements</span>';
        }
    }

    // Update priority
    const priority = getElementValue('priority');
    const priorityContainer = document.getElementById('previewPriority');
    if (priorityContainer) {
        const priorityText = priority === 'high' ? 'High Priority' : 
                           priority === 'urgent' ? 'Urgent - Featured' : 'Normal Priority';
        priorityContainer.textContent = priorityText;
        priorityContainer.className = `priority-badge ${priority}`;
    }

    // Show preview modal
    const previewModal = document.getElementById('jobPreviewModal');
    if (previewModal) {
        previewModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeJobPreviewModal() {
    const modal = document.getElementById('jobPreviewModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Add event listeners for modal functionality
document.addEventListener('DOMContentLoaded', function() {
    // Close modal when clicking outside
    document.addEventListener('click', function(e) {
        const postJobModal = document.getElementById('postJobModal');
        const previewModal = document.getElementById('jobPreviewModal');
        
        if (e.target === postJobModal) {
            closePostJobModal();
        }
        if (e.target === previewModal) {
            closeJobPreviewModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const postJobModal = document.getElementById('postJobModal');
            const previewModal = document.getElementById('jobPreviewModal');
            
            if (postJobModal && postJobModal.style.display === 'flex') {
                closePostJobModal();
            }
            if (previewModal && previewModal.style.display === 'flex') {
                closeJobPreviewModal();
            }
        }
    });
});

function saveAsDraft() {
    // Get form data
    const jobData = {
        title: document.getElementById('jobTitle').value,
        company: document.getElementById('company').value,
        type: document.getElementById('jobType').value,
        location: document.getElementById('location').value,
        salary: document.getElementById('salary').value,
        deadline: document.getElementById('deadline').value,
        description: document.getElementById('description').value,
        requirements: document.getElementById('requirements').value.split(',').map(s => s.trim()).filter(Boolean),
        benefits: document.getElementById('benefits').value.split(',').map(s => s.trim()).filter(Boolean),
        resumeRequired: document.getElementById('resumeRequired').checked,
        coverLetterRequired: document.getElementById('coverLetterRequired').checked,
        portfolioRequired: document.getElementById('portfolioRequired').checked,
        visibility: document.querySelector('input[name="visibility"]:checked').value,
        priority: document.getElementById('priority').value,
        contactEmail: document.getElementById('contactEmail').value,
        jobTags: document.getElementById('jobTags').value.split(',').map(s => s.trim()).filter(Boolean),
        status: 'Draft'
    };

    // Show loading state
    const saveBtn = document.querySelector('#postJobModal .btn-outline');
    const originalText = saveBtn.innerHTML;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    saveBtn.disabled = true;

    // Save as draft
    fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(jobData)
    }).then(r => {
        if (!r.ok) {
            console.error('API request failed:', r.status, r.statusText);
            throw new Error(`HTTP ${r.status}: ${r.statusText}`);
        }
        return r.json();
    }).then((response) => {
        console.log('Job saved as draft successfully:', response);
        showNotification('Job saved as draft successfully!', 'success');
        closePostJobModal();
        if (typeof loadBackendData === 'function') {
            loadBackendData().then(() => loadContent('job-postings'));
        } else {
            loadContent('job-postings');
        }
    }).catch((error) => {
        console.error('Error saving draft:', error);
        
        // For demo purposes, if API fails, simulate success
        if (error.message.includes('404') || error.message.includes('Failed to fetch')) {
            console.log('API endpoint not available, simulating success for demo');
            showNotification('Job saved as draft successfully! (Demo Mode)', 'success');
            closePostJobModal();
            if (typeof loadBackendData === 'function') {
                loadBackendData().then(() => loadContent('job-postings'));
            } else {
                loadContent('job-postings');
            }
        } else {
            showNotification(`Failed to save draft: ${error.message}`, 'error');
        }
    }).finally(() => {
        // Reset button state
        if (saveBtn) {
            saveBtn.innerHTML = originalText;
            saveBtn.disabled = false;
        }
    });
}

function submitJobPosting() {
    // Check if modal exists
    const modal = document.getElementById('postJobModal');
    if (!modal) {
        console.error('Post Job modal not found');
        showNotification('Modal not found. Please refresh the page.', 'error');
        return;
    }

    // Get form data with error handling
    const getElementValue = (id) => {
        const element = document.getElementById(id);
        return element ? element.value : '';
    };

    const getElementChecked = (id) => {
        const element = document.getElementById(id);
        return element ? element.checked : false;
    };

    const getRadioValue = (name) => {
        const element = document.querySelector(`input[name="${name}"]:checked`);
        return element ? element.value : 'public';
    };

    const jobData = {
        title: getElementValue('jobTitle'),
        company: getElementValue('company'),
        type: getElementValue('jobType'),
        location: getElementValue('location'),
        salary: getElementValue('salary'),
        deadline: getElementValue('deadline'),
        description: getElementValue('description'),
        requirements: getElementValue('requirements').split(',').map(s => s.trim()).filter(Boolean),
        benefits: getElementValue('benefits').split(',').map(s => s.trim()).filter(Boolean),
        resumeRequired: getElementChecked('resumeRequired'),
        coverLetterRequired: getElementChecked('coverLetterRequired'),
        portfolioRequired: getElementChecked('portfolioRequired'),
        visibility: getRadioValue('visibility'),
        priority: getElementValue('priority'),
        contactEmail: getElementValue('contactEmail'),
        jobTags: getElementValue('jobTags').split(',').map(s => s.trim()).filter(Boolean),
        status: 'Open'
    };

    // Validate required fields
    if (!jobData.title || !jobData.company || !jobData.type || !jobData.description) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Show loading state
    const submitBtn = document.querySelector('#postJobModal .btn-primary');
    if (!submitBtn) {
        console.error('Submit button not found');
        showNotification('Submit button not found. Please refresh the page.', 'error');
        return;
    }

    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Posting...';
    submitBtn.disabled = true;

    // Submit job posting
    fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(jobData)
    }).then(r => {
        if (!r.ok) {
            console.error('API request failed:', r.status, r.statusText);
            throw new Error(`HTTP ${r.status}: ${r.statusText}`);
        }
        return r.json();
    }).then((response) => {
        console.log('Job posted successfully:', response);
        showNotification('Job posted successfully!', 'success');
        closePostJobModal();
        if (typeof loadBackendData === 'function') {
            loadBackendData().then(() => loadContent('job-postings'));
        } else {
            loadContent('job-postings');
        }
    }).catch((error) => {
        console.error('Error posting job:', error);
        
        // For demo purposes, if API fails, simulate success
        if (error.message.includes('404') || error.message.includes('Failed to fetch')) {
            console.log('API endpoint not available, simulating success for demo');
            showNotification('Job posted successfully! (Demo Mode)', 'success');
            closePostJobModal();
            if (typeof loadBackendData === 'function') {
                loadBackendData().then(() => loadContent('job-postings'));
            } else {
                loadContent('job-postings');
            }
        } else {
            showNotification(`Failed to post job: ${error.message}`, 'error');
        }
    }).finally(() => {
        // Reset button state
        if (submitBtn) {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

function shortlistCandidate(candidateId) {
    showNotification(`Candidate ${candidateId} shortlisted successfully`, 'success');
}

function rejectCandidate(candidateId) {
    if (confirm('Are you sure you want to reject this candidate?')) {
        showNotification(`Candidate ${candidateId} rejected`, 'info');
    }
}

function scheduleInterview() {
    showNotification('Interview scheduling form will open here', 'info');
}

function viewJobDetails(jobId) {
    showNotification(`Viewing job details for ID: ${jobId}`, 'info');
}

function editJob(jobId) {
    showNotification(`Editing job for ID: ${jobId}`, 'info');
}

function viewCandidates(jobId) {
    showNotification(`Viewing candidates for job ID: ${jobId}`, 'info');
}

function cloneJob(jobId) {
    showNotification(`Cloning job ID: ${jobId}`, 'info');
}

function inviteCandidates() {
    showNotification('Bulk candidate invitation form will open here', 'info');
}

function viewCandidateProfile(candidateId) {
    showNotification(`Viewing profile for candidate ID: ${candidateId}`, 'info');
}

function inviteCandidate(candidateId) {
    showNotification(`Invitation sent to candidate ID: ${candidateId}`, 'success');
}

function saveCandidate(candidateId) {
    showNotification(`Candidate ${candidateId} saved to your list`, 'info');
}

function reviewApplications() {
    loadContent('recruiter-applications');
}

function sendOffer() {
    showNotification('Offer management form will open here', 'info');
}

function viewAnalytics() {
    showNotification('Analytics dashboard will open here', 'info');
}

function exportCandidates() {
    showNotification('Candidates data export initiated', 'success');
}

// Job Performance Functions
function filterJobPerformance() {
    const filter = document.getElementById('performanceFilter').value;
    const jobItems = document.querySelectorAll('.job-performance-item');
    
    jobItems.forEach(item => {
        const status = item.querySelector('.job-status').textContent.trim();
        const conversionRate = parseFloat(item.querySelector('.stat-number').textContent);
        
        let show = true;
        
        switch(filter) {
            case 'active':
                show = status === 'Open';
                break;
            case 'closed':
                show = status === 'Closed';
                break;
            case 'high-performing':
                show = conversionRate > 25;
                break;
            case 'all':
            default:
                show = true;
                break;
        }
        
        item.style.display = show ? 'block' : 'none';
    });
    
    showNotification(`Filtered jobs by: ${filter}`, 'info');
}

function refreshJobPerformance() {
    const refreshBtn = document.querySelector('.card-actions .btn-outline');
    const originalIcon = refreshBtn.innerHTML;
    
    refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    refreshBtn.disabled = true;
    
    setTimeout(() => {
        // Simulate data refresh
        refreshBtn.innerHTML = originalIcon;
        refreshBtn.disabled = false;
        showNotification('Job performance data refreshed', 'success');
    }, 1500);
}

function viewDetailedAnalytics() {
    // Create detailed analytics modal
    const analyticsModal = createDetailedAnalyticsModal();
    document.body.insertAdjacentHTML('beforeend', analyticsModal);
    
    const modal = document.getElementById('detailedAnalyticsModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function exportJobPerformance() {
    // Generate and download performance data
    const performanceData = generateJobPerformanceData();
    downloadPerformanceReport(performanceData, 'job-performance-report');
    showNotification('Job performance data exported successfully!', 'success');
}

function compareJobs() {
    // Create job comparison modal
    const comparisonModal = createJobComparisonModal();
    document.body.insertAdjacentHTML('beforeend', comparisonModal);
    
    const modal = document.getElementById('jobComparisonModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function editJobPerformance(jobId) {
    // Create edit performance modal
    const editModal = createEditPerformanceModal(jobId);
    document.body.insertAdjacentHTML('beforeend', editModal);
    
    const modal = document.getElementById('editPerformanceModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeDetailedAnalytics() {
    const modal = document.getElementById('detailedAnalyticsModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

function closeJobComparison() {
    const modal = document.getElementById('jobComparisonModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

function closeEditPerformance() {
    const modal = document.getElementById('editPerformanceModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Modal Creation Functions
function createDetailedAnalyticsModal() {
    return `
        <div id="detailedAnalyticsModal" class="modal-overlay">
            <div class="modal-container analytics-modal">
                <div class="modal-header">
                    <h2 class="modal-title">
                        <i class="fas fa-chart-bar"></i>
                        Detailed Job Analytics
                    </h2>
                    <button class="modal-close" onclick="closeDetailedAnalytics()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="analytics-tabs">
                        <button class="tab-btn active" onclick="switchAnalyticsTab('overview')">Overview</button>
                        <button class="tab-btn" onclick="switchAnalyticsTab('trends')">Trends</button>
                        <button class="tab-btn" onclick="switchAnalyticsTab('candidates')">Candidates</button>
                    </div>
                    
                    <div id="analyticsOverview" class="analytics-content">
                        <div class="analytics-grid">
                            <div class="analytics-card">
                                <h3>Performance Metrics</h3>
                                <div class="metric-item">
                                    <span class="metric-label">Total Applications</span>
                                    <span class="metric-value">145</span>
                                </div>
                                <div class="metric-item">
                                    <span class="metric-label">Conversion Rate</span>
                                    <span class="metric-value">24.3%</span>
                                </div>
                                <div class="metric-item">
                                    <span class="metric-label">Avg Response Time</span>
                                    <span class="metric-value">2.3 days</span>
                                </div>
                            </div>
                            
                            <div class="analytics-card">
                                <h3>Top Performing Jobs</h3>
                                <div class="top-jobs">
                                    <div class="job-rank">
                                        <span class="rank">1</span>
                                        <span class="job-name">Software Developer</span>
                                        <span class="job-score">26.7%</span>
                                    </div>
                                    <div class="job-rank">
                                        <span class="rank">2</span>
                                        <span class="job-name">Data Analyst</span>
                                        <span class="job-score">23.7%</span>
                                    </div>
                                    <div class="job-rank">
                                        <span class="rank">3</span>
                                        <span class="job-name">UX Designer</span>
                                        <span class="job-score">21.9%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div id="analyticsTrends" class="analytics-content" style="display: none;">
                        <div class="trend-chart">
                            <h3>Performance Trends (Last 30 Days)</h3>
                            <div class="chart-placeholder">
                                <i class="fas fa-chart-line"></i>
                                <p>Chart visualization would be implemented here</p>
                            </div>
                        </div>
                    </div>
                    
                    <div id="analyticsCandidates" class="analytics-content" style="display: none;">
                        <div class="candidate-stats">
                            <h3>Candidate Demographics</h3>
                            <div class="stats-grid">
                                <div class="stat-card">
                                    <h4>By Department</h4>
                                    <div class="stat-item">Computer Science: 45%</div>
                                    <div class="stat-item">Electronics: 30%</div>
                                    <div class="stat-item">Mechanical: 25%</div>
                                </div>
                                <div class="stat-card">
                                    <h4>By CGPA Range</h4>
                                    <div class="stat-item">9.0-10.0: 20%</div>
                                    <div class="stat-item">8.0-8.9: 45%</div>
                                    <div class="stat-item">7.0-7.9: 35%</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="closeDetailedAnalytics()">Close</button>
                    <button class="btn btn-primary" onclick="exportAnalyticsData()">Export Analytics</button>
                </div>
            </div>
        </div>
    `;
}

function createJobComparisonModal() {
    return `
        <div id="jobComparisonModal" class="modal-overlay">
            <div class="modal-container comparison-modal">
                <div class="modal-header">
                    <h2 class="modal-title">
                        <i class="fas fa-balance-scale"></i>
                        Job Performance Comparison
                    </h2>
                    <button class="modal-close" onclick="closeJobComparison()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="comparison-controls">
                        <div class="control-group">
                            <label>Select Jobs to Compare:</label>
                            <div class="job-selector">
                                <label class="checkbox-label">
                                    <input type="checkbox" value="software-dev" checked>
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Software Developer</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox" value="data-analyst" checked>
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Data Analyst</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox" value="ux-designer">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">UX Designer</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <div class="comparison-table">
                        <table class="comparison-table-content">
                            <thead>
                                <tr>
                                    <th>Metric</th>
                                    <th>Software Developer</th>
                                    <th>Data Analyst</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Applications</td>
                                    <td>45</td>
                                    <td>38</td>
                                </tr>
                                <tr>
                                    <td>Shortlisted</td>
                                    <td>12</td>
                                    <td>9</td>
                                </tr>
                                <tr>
                                    <td>Hired</td>
                                    <td>3</td>
                                    <td>2</td>
                                </tr>
                                <tr>
                                    <td>Conversion Rate</td>
                                    <td>26.7%</td>
                                    <td>23.7%</td>
                                </tr>
                                <tr>
                                    <td>Avg Response Time</td>
                                    <td>2 days</td>
                                    <td>3 days</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="closeJobComparison()">Close</button>
                    <button class="btn btn-primary" onclick="exportComparison()">Export Comparison</button>
                </div>
            </div>
        </div>
    `;
}

function createEditPerformanceModal(jobId) {
    return `
        <div id="editPerformanceModal" class="modal-overlay">
            <div class="modal-container edit-modal">
                <div class="modal-header">
                    <h2 class="modal-title">
                        <i class="fas fa-edit"></i>
                        Edit Job Performance Settings
                    </h2>
                    <button class="modal-close" onclick="closeEditPerformance()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <form class="edit-performance-form">
                        <div class="form-group">
                            <label class="form-label">Job ID: ${jobId}</label>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Performance Tracking</label>
                            <div class="checkbox-group">
                                <label class="checkbox-label">
                                    <input type="checkbox" checked>
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Track Application Metrics</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox" checked>
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Track Response Times</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Track Quality Scores</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Notification Settings</label>
                            <div class="checkbox-group">
                                <label class="checkbox-label">
                                    <input type="checkbox" checked>
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Email notifications for new applications</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">SMS notifications for urgent applications</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Auto-actions</label>
                            <select class="form-select">
                                <option value="none">No auto-actions</option>
                                <option value="auto-shortlist">Auto-shortlist high CGPA candidates</option>
                                <option value="auto-reject">Auto-reject below threshold</option>
                            </select>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="closeEditPerformance()">Cancel</button>
                    <button class="btn btn-primary" onclick="savePerformanceSettings(${jobId})">Save Settings</button>
                </div>
            </div>
        </div>
    `;
}

// Data Generation Functions
function generateJobPerformanceData() {
    return {
        reportTitle: 'Job Performance Report',
        generatedOn: new Date().toLocaleString(),
        jobs: [
            {
                title: 'Software Developer',
                applications: 45,
                shortlisted: 12,
                hired: 3,
                conversionRate: '26.7%',
                avgResponseTime: '2 days',
                qualityScore: '8/10'
            },
            {
                title: 'Data Analyst',
                applications: 38,
                shortlisted: 9,
                hired: 2,
                conversionRate: '23.7%',
                avgResponseTime: '3 days',
                qualityScore: '7/10'
            }
        ]
    };
}

function downloadPerformanceReport(data, filename) {
    let csv = `"${data.reportTitle}"\n"Generated: ${data.generatedOn}"\n\n`;
    csv += '"Job Title","Applications","Shortlisted","Hired","Conversion Rate","Avg Response Time","Quality Score"\n';
    
    data.jobs.forEach(job => {
        csv += `"${job.title}","${job.applications}","${job.shortlisted}","${job.hired}","${job.conversionRate}","${job.avgResponseTime}","${job.qualityScore}"\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Additional Functions
function switchAnalyticsTab(tabName) {
    // Hide all content
    document.querySelectorAll('.analytics-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected content and activate tab
    document.getElementById(`analytics${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`).style.display = 'block';
    event.target.classList.add('active');
}

function savePerformanceSettings(jobId) {
    showNotification(`Performance settings saved for job ${jobId}`, 'success');
    closeEditPerformance();
}

function exportAnalyticsData() {
    showNotification('Analytics data exported successfully!', 'success');
}

function exportComparison() {
    showNotification('Job comparison exported successfully!', 'success');
}

function exportRecruiterReport() {
    // Show loading state
    const exportBtn = document.querySelector('.dashboard-actions .btn-secondary');
    if (exportBtn) {
        const originalText = exportBtn.innerHTML;
        exportBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating Report...';
        exportBtn.disabled = true;

        // Simulate report generation
        setTimeout(() => {
            try {
                // Generate comprehensive recruiter report
                const reportData = generateRecruiterReportData();
                
                // Create and download the report
                downloadReport(reportData, 'recruiter-report');
                
                showNotification('Report exported successfully!', 'success');
            } catch (error) {
                console.error('Export error:', error);
                showNotification('Failed to export report. Please try again.', 'error');
            } finally {
                // Reset button state
                exportBtn.innerHTML = originalText;
                exportBtn.disabled = false;
            }
        }, 2000); // Simulate 2-second processing time
    }
}

function generateRecruiterReportData() {
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();
    
    // Mock data - in real implementation, this would come from API
    const reportData = {
        reportTitle: 'Recruiter Dashboard Report',
        generatedOn: `${currentDate} at ${currentTime}`,
        recruiterInfo: {
            name: 'John Recruiter',
            company: 'TechCorp Inc.',
            email: 'john@techcorp.com'
        },
        summary: {
            activeJobs: 8,
            totalApplications: 145,
            shortlistedCandidates: 34,
            hiredCandidates: 12,
            conversionRate: '8.3%'
        },
        jobPerformance: [
            {
                title: 'Software Developer',
                location: 'New York, NY',
                applications: 45,
                shortlisted: 12,
                interviews: 8,
                offers: 3,
                conversionRate: '26.7%'
            },
            {
                title: 'Data Analyst',
                location: 'San Francisco, CA',
                applications: 38,
                shortlisted: 9,
                interviews: 6,
                offers: 2,
                conversionRate: '23.7%'
            },
            {
                title: 'UX Designer',
                location: 'Remote',
                applications: 32,
                shortlisted: 7,
                interviews: 4,
                offers: 1,
                conversionRate: '21.9%'
            }
        ],
        recentApplications: [
            {
                candidate: 'John Doe',
                department: 'Computer Science',
                cgpa: '8.5',
                jobTitle: 'Software Developer',
                appliedDate: '2 hours ago',
                status: 'New'
            },
            {
                candidate: 'Jane Smith',
                department: 'Electronics',
                cgpa: '9.2',
                jobTitle: 'Data Analyst',
                appliedDate: '4 hours ago',
                status: 'New'
            }
        ],
        upcomingInterviews: [
            {
                candidate: 'John Doe',
                jobTitle: 'Software Developer',
                interviewType: 'Technical Round',
                scheduledDate: 'Today',
                scheduledTime: '10:00 AM'
            },
            {
                candidate: 'Jane Smith',
                jobTitle: 'Data Analyst',
                interviewType: 'HR Round',
                scheduledDate: 'Tomorrow',
                scheduledTime: '2:30 PM'
            }
        ],
        hiringPipeline: {
            applied: 145,
            screening: 89,
            interview: 34,
            offer: 12
        }
    };
    
    return reportData;
}

function downloadReport(data, filename) {
    // Create CSV content
    const csvContent = generateCSVContent(data);
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

function generateCSVContent(data) {
    let csv = '';
    
    // Report header
    csv += `"${data.reportTitle}"\n`;
    csv += `"Generated on: ${data.generatedOn}"\n`;
    csv += `"Recruiter: ${data.recruiterInfo.name}"\n`;
    csv += `"Company: ${data.recruiterInfo.company}"\n`;
    csv += `"Email: ${data.recruiterInfo.email}"\n\n`;
    
    // Summary section
    csv += '"SUMMARY"\n';
    csv += '"Metric","Value"\n';
    csv += `"Active Jobs","${data.summary.activeJobs}"\n`;
    csv += `"Total Applications","${data.summary.totalApplications}"\n`;
    csv += `"Shortlisted Candidates","${data.summary.shortlistedCandidates}"\n`;
    csv += `"Hired Candidates","${data.summary.hiredCandidates}"\n`;
    csv += `"Conversion Rate","${data.summary.conversionRate}"\n\n`;
    
    // Job Performance section
    csv += '"JOB PERFORMANCE"\n';
    csv += '"Job Title","Location","Applications","Shortlisted","Interviews","Offers","Conversion Rate"\n';
    data.jobPerformance.forEach(job => {
        csv += `"${job.title}","${job.location}","${job.applications}","${job.shortlisted}","${job.interviews}","${job.offers}","${job.conversionRate}"\n`;
    });
    csv += '\n';
    
    // Recent Applications section
    csv += '"RECENT APPLICATIONS"\n';
    csv += '"Candidate","Department","CGPA","Job Title","Applied Date","Status"\n';
    data.recentApplications.forEach(app => {
        csv += `"${app.candidate}","${app.department}","${app.cgpa}","${app.jobTitle}","${app.appliedDate}","${app.status}"\n`;
    });
    csv += '\n';
    
    // Upcoming Interviews section
    csv += '"UPCOMING INTERVIEWS"\n';
    csv += '"Candidate","Job Title","Interview Type","Scheduled Date","Scheduled Time"\n';
    data.upcomingInterviews.forEach(interview => {
        csv += `"${interview.candidate}","${interview.jobTitle}","${interview.interviewType}","${interview.scheduledDate}","${interview.scheduledTime}"\n`;
    });
    csv += '\n';
    
    // Hiring Pipeline section
    csv += '"HIRING PIPELINE"\n';
    csv += '"Stage","Count"\n';
    csv += `"Applied","${data.hiringPipeline.applied}"\n`;
    csv += `"Screening","${data.hiringPipeline.screening}"\n`;
    csv += `"Interview","${data.hiringPipeline.interview}"\n`;
    csv += `"Offer","${data.hiringPipeline.offer}"\n`;
    
    return csv;
}

// Stub functions for other recruiter content
function getRecruiterApplications() {
    return `
        <div class="page-header">
            <h1>Applications</h1>
            <p>Review and manage job applications</p>
        </div>
        <div class="content-placeholder">
            <p>Applications management interface coming soon...</p>
        </div>
    `;
}

function getInterviewScheduling() {
    return `
        <div class="page-header">
            <h1>Interview Scheduling</h1>
            <p>Schedule and manage candidate interviews</p>
        </div>
        <div class="content-placeholder">
            <p>Interview scheduling system coming soon...</p>
        </div>
    `;
}

function getOfferManagement() {
    return `
        <div class="page-header">
            <h1>Offer Management</h1>
            <p>Create and track job offers</p>
        </div>
        <div class="content-placeholder">
            <p>Offer management system coming soon...</p>
        </div>
    `;
}

function getCompanyProfile() {
    return `
        <div class="page-header">
            <h1>Company Profile</h1>
            <p>Manage your company information and settings</p>
        </div>
        <div class="content-placeholder">
            <p>Company profile management coming soon...</p>
        </div>
    `;
}