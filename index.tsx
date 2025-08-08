/**
 * Prohire Employment - Static Site Application Logic
 *
 * This file contains all the client-side logic for the Prohire Employment website.
 * It uses a vanilla JavaScript approach with string templates to render pages,
 * avoiding frameworks for maximum performance and simplicity.
 *
 * The structure includes:
 * 1. SVG Icon Components: Functions that return SVG strings.
 * 2. Data Store: Static data for jobs, testimonials, etc.
 * 3. Reusable UI Components: Functions that render parts of a page, like a Job Card.
 * 4. Page Templates: Functions that return the full HTML for each page.
 * 5. Application State & Logic: Handles routing, event listeners, and interactivity.
 */

// --- 1. SVG ICON COMPONENTS ---

const Icon = {
    Briefcase: (props = '') => `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" ${props}><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 14.15v4.07a2.25 2.25 0 01-2.25 2.25H5.998a2.25 2.25 0 01-2.25-2.25v-4.07m16.5 0v-2.17a2.25 2.25 0 00-2.25-2.25H5.998a2.25 2.25 0 00-2.25 2.25v2.17m16.5 0h-16.5M12 6.177a2.25 2.25 0 00-2.25 2.25V10.5h4.5v-2.073a2.25 2.25 0 00-2.25-2.25z" /></svg>`,
    ChevronRight: (props = '') => `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" ${props}><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>`,
    CheckCircle: (props = '') => `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" ${props}><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
    BuildingOffice: (props = '') => `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" ${props}><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6.75h1.5m-1.5 3h1.5m-1.5 3h1.5M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>`,
    UserGroup: (props = '') => `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" ${props}><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.962c.57-1.023-.09-2.317-1.254-2.317-1.17 0-1.823 1.294-1.254 2.317C6.1 16.59 7.354 17.5 8.75 17.5c1.396 0 2.65-1.09 2.25-2.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
    ArrowUp: (props = '') => `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" ${props}><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" /></svg>`,
};

// --- 2. DATA STORE ---
// Data adapted from the provided files, with branding updated to "Prohire Employment"

const SAMPLE_JOBS = [
  { id: 1, title: 'Senior Frontend Engineer', company: 'Innovatech Solutions', location: 'Remote', type: 'Full-time', description: 'We are seeking an experienced Senior Frontend Engineer to lead the development of our next-generation user interfaces.', responsibilities: ['Develop new user-facing features', 'Build reusable code and libraries for future use', 'Ensure the technical feasibility of UI/UX designs', 'Optimize application for maximum speed and scalability'], qualifications: ['5+ years of experience with React', 'Strong proficiency in JavaScript, including DOM manipulation and the JavaScript object model', 'Experience with modern frontend build pipelines and tools', 'Familiarity with RESTful APIs'], },
  { id: 2, title: 'UX/UI Designer', company: 'Creative Minds Inc.', location: 'New York, NY', type: 'Full-time', description: 'Join our award-winning design team to create intuitive and beautiful experiences for our users.', responsibilities: ['Gather and evaluate user requirements in collaboration with product managers and engineers', 'Illustrate design ideas using storyboards, process flows and sitemaps', 'Design graphical user interface elements, like menus, tabs and widgets'], qualifications: ['Proven work experience as a UI/UX Designer or similar role', 'Portfolio of design projects', 'Knowledge of wireframe tools (e.g. Wireframe.cc and InVision)', 'Up-to-date knowledge of design software like Adobe Illustrator and Photoshop'], },
  { id: 3, title: 'Product Manager', company: 'Future Forward', location: 'San Francisco, CA', type: 'Full-time', description: 'We are looking for an entrepreneurial Product Manager to drive product strategy and execution.', responsibilities: ['Define the product strategy and roadmap', 'Deliver MRDs and PRDs with prioritized features and corresponding justification', 'Work with external third parties to assess partnerships and licensing opportunities', 'Be an expert with respect to the competition'], qualifications: ['Proven work experience in product management or as an associate product manager', 'Proven track record of managing all aspects of a successful product throughout its lifecycle', 'Solid technical background with understanding and/or hands-on experience in software development and web technologies'], },
  { id: 4, title: 'Data Scientist', company: 'QuantumLeap Analytics', location: 'Austin, TX', type: 'Full-time', description: 'Use your analytical skills to extract valuable insights from our data and help us make smarter decisions.', responsibilities: ['Identify valuable data sources and automate collection processes', 'Undertake preprocessing of structured and unstructured data', 'Build predictive models and machine-learning algorithms', 'Present information using data visualization techniques'], qualifications: ['Proven experience as a Data Scientist or Data Analyst', 'Experience in data mining', 'Understanding of machine-learning and operations research', 'Knowledge of R, SQL and Python; familiarity with Scala, Java or C++ is an asset'], },
  { id: 5, title: 'Cloud Solutions Architect', company: 'SkyHigh Infra', location: 'Remote', type: 'Contract', description: 'Design and deploy scalable, highly available, and fault-tolerant systems on AWS/Azure/GCP.', responsibilities: ['Lead the design, implementation, and expansion of the organization’s enterprise computing and cloud computing solutions', 'Provide advanced systems and architectural guidance to development teams', 'Develop and maintain the company’s cloud infrastructure'], qualifications: ['Proven experience as a Cloud Architect or similar role', 'Positive attitude and a strong commitment to delivering quality work', 'Excellent knowledge of cloud computing technologies and current computing trends', 'Effective communication skills (written and verbal)'], },
  { id: 6, title: 'Digital Marketing Specialist', company: 'GrowthHackers LLC', location: 'Boston, MA', type: 'Full-time', description: 'Drive our online presence and lead generation efforts through innovative digital marketing campaigns.', responsibilities: ['Plan and execute all digital marketing, including SEO/SEM, marketing database, email, social media and display advertising campaigns', 'Measure and report performance of all digital marketing campaigns', 'Identify trends and insights, and optimize spend and performance based on the insights'], qualifications: ['Proven working experience in digital marketing', 'Demonstrable experience leading and managing SEO/SEM, marketing database, email, social media and/or display advertising campaigns', 'Highly creative with experience in identifying target audiences and devising digital campaigns that engage, inform and motivate'], },
  { id: 7, title: 'IT Support Technician', company: 'TechRelief', location: 'Chicago, IL', type: 'Part-time', description: 'Provide first-level contact and convey resolutions to customer issues.', responsibilities: ['Provide first level contact and convey resolutions to customer issues', 'Properly escalate unresolved queries to the next level of support', 'Track, route and redirect problems to correct resources', 'Walk customers through problem solving process'], qualifications: ['Proven working experience in providing help desk support', 'Proficiency in English', 'Working knowledge of help desk software, databases and remote control', 'Strong client-facing and communication skills'], },
  { id: 8, title: 'HR Generalist', company: 'PeopleFirst Corp', location: 'Denver, CO', type: 'Full-time', description: 'Support our employees and help build a world-class team and culture.', responsibilities: ['Administer compensation and benefit plans', 'Assist in talent acquisition and recruitment processes', 'Conduct employee onboarding and help organize training & development initiatives', 'Provide support to employees in various HR-related topics'], qualifications: ['Proven experience as an HR Generalist', 'Understanding of general human resources policies and procedures', 'Good knowledge of employment/labor laws', 'Outstanding knowledge of MS Office; HRIS systems will be a plus'], },
];

const TESTIMONIALS = [
    { quote: "Prohire Employment understood our needs perfectly and delivered exceptional candidates in record time. Their professionalism and dedication are second to none.", name: "Jane Doe", title: "Director of HR", company: "Innovatech Solutions" },
    { quote: "As a candidate, the process was seamless and transparent. The team at Prohire was supportive and truly advocated for me. I couldn't be happier in my new role.", name: "John Smith", title: "Senior Frontend Engineer", company: "Innovatech Solutions" },
    { quote: "They are true partners in talent acquisition. Their market insight and vast network have been invaluable to our company's growth.", name: "Emily White", title: "VP of Engineering", company: "Future Forward" }
];

const TEAM_MEMBERS = [
    { name: "Jessica Chen", role: "Founder & CEO", imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=388&q=80" },
    { name: "Michael Brown", role: "Head of Talent Acquisition", imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=387&q=80" },
    { name: "David Reid", role: "Lead Client Strategist", imageUrl: "https://images.unsplash.com/photo-1699470397651-b0d0c4421ccb?q=80&w=465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Maria Garcia", role: "Senior Recruiter", imageUrl: "https://images.unsplash.com/photo-1697898109582-40f15c65f174?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
];

// --- 3. REUSABLE UI COMPONENTS ---

const JobCard = (job) => `
  <div class="bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
    <div class="p-6 flex-grow">
      <div class="flex items-start justify-between">
          <div>
              <h3 class="text-xl font-bold text-slate-900 dark:text-white">${job.title}</h3>
              <div class="flex items-center mt-1 text-sm text-slate-500 dark:text-slate-400">
                  ${Icon.BuildingOffice('class="w-4 h-4 mr-1.5"')}
                  <span>${job.company}</span>
              </div>
          </div>
          <span class="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900/50 px-2.5 py-1 rounded-full whitespace-nowrap">${job.type}</span>
      </div>
      <p class="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed text-sm line-clamp-2">
        ${job.description}
      </p>
    </div>
    <div class="p-6 bg-slate-50 dark:bg-slate-800/50">
        <div class="flex items-center justify-between">
            <p class="text-sm text-slate-500 dark:text-slate-400">${job.location}</p>
            <a href="/jobs/${job.id}" class="inline-flex items-center font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-200">
                View Details
                ${Icon.ChevronRight('class="w-4 h-4 ml-1"')}
            </a>
        </div>
    </div>
  </div>
`;

const TestimonialCard = (testimonial) => `
  <div class="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg h-full">
    <blockquote class="text-slate-600 dark:text-slate-300 italic">
      "${testimonial.quote}"
    </blockquote>
    <div class="mt-6">
      <p class="font-semibold text-slate-900 dark:text-white">${testimonial.name}</p>
      <p class="text-sm text-slate-500 dark:text-slate-400">${testimonial.title}, ${testimonial.company}</p>
    </div>
  </div>
`;

const ScrollToTopButton = () => `
    <button
      id="scroll-to-top-button"
      class="p-3 rounded-full bg-primary-600 text-white shadow-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-300 ease-in-out transform hover:-translate-y-1"
      aria-label="Go to top"
    >
      ${Icon.ArrowUp('class="w-6 h-6"')}
    </button>
`;

// --- 4. PAGE TEMPLATES ---

const HomePage = () => {
    const featuredJobs = SAMPLE_JOBS.slice(0, 3);
    return `
    <div class="fade-in space-y-16 md:space-y-24 pb-16">
        <!-- Hero Section -->
        <section class="relative pt-24 pb-32 text-center text-white overflow-hidden">
             <div class="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-900 bg-[length:200%_200%] animate-gradient-bg"></div>
             <div class="absolute inset-0 bg-black/30"></div>
             <div class="relative container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 class="text-4xl md:text-6xl font-bold tracking-tight">Connecting Talent with Opportunity</h1>
                <p class="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-primary-200">
                    We are the bridge between exceptional professionals and the world's leading companies.
                </p>
                <div class="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                    <a href="/jobs" class="px-8 py-3 bg-white text-primary-700 font-semibold rounded-md shadow-lg hover:bg-primary-50 transition-transform duration-200 transform hover:scale-105">
                        Find Your Next Job
                    </a>
                    <a href="/employers" class="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-md hover:bg-white/10 transition-transform duration-200 transform hover:scale-105">
                        Request Talent
                    </a>
                </div>
             </div>
        </section>
        
        <!-- Services Section -->
        <section class="container mx-auto px-4 sm:px-6 lg:px-8 -mt-24">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-xl text-center">
                    ${Icon.BuildingOffice('class="w-12 h-12 mx-auto text-primary-600"')}
                    <h2 class="mt-4 text-2xl font-bold text-slate-900 dark:text-white">For Employers</h2>
                    <p class="mt-2 text-slate-600 dark:text-slate-300">Access a curated pool of pre-vetted talent to build your dream team faster.</p>
                    <a href="/employers" class="mt-6 inline-flex items-center font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-200">
                        Learn More ${Icon.ChevronRight('class="w-4 h-4 ml-1"')}
                    </a>
                </div>
                <div class="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-xl text-center">
                    ${Icon.UserGroup('class="w-12 h-12 mx-auto text-primary-600"')}
                    <h2 class="mt-4 text-2xl font-bold text-slate-900 dark:text-white">For Job Seekers</h2>
                    <p class="mt-2 text-slate-600 dark:text-slate-300">Let us connect you with career-defining opportunities at innovative companies.</p>
                     <a href="/job-seekers" class="mt-6 inline-flex items-center font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-200">
                        Explore Opportunities ${Icon.ChevronRight('class="w-4 h-4 ml-1"')}
                    </a>
                </div>
            </div>
        </section>

        <!-- Featured Jobs Section -->
        <section class="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 class="text-3xl font-bold text-center text-slate-900 dark:text-white">Featured Job Openings</h2>
            <p class="mt-2 text-lg text-center text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                Here are some of the exciting roles we're currently looking to fill.
            </p>
            <div class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${featuredJobs.map(job => JobCard(job)).join('')}
            </div>
            <div class="mt-12 text-center">
                <a href="/jobs" class="px-8 py-3 bg-primary-600 text-white font-semibold rounded-md shadow-md hover:bg-primary-700 transition-transform duration-200 transform hover:scale-105">
                    View All Jobs
                </a>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section class="bg-slate-50 dark:bg-slate-950/50 py-16">
             <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 class="text-3xl font-bold text-center text-slate-900 dark:text-white">What Our Partners Say</h2>
                <p class="mt-2 text-lg text-center text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                    We're proud to have built strong relationships with clients and candidates alike.
                </p>
                <div class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                     ${TESTIMONIALS.map(testimonial => TestimonialCard(testimonial)).join('')}
                </div>
             </div>
        </section>
    </div>
    `;
};

const JobsPage = () => {
  const uniqueLocations = [...new Set(SAMPLE_JOBS.map(job => job.location))];
  const jobTypes = ['Full-time', 'Part-time', 'Contract'];

  return `
    <div class="fade-in bg-slate-50 dark:bg-slate-950/50 min-h-screen">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <header class="text-center mb-12">
                <h1 class="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Find Your Next Opportunity</h1>
                <p class="mt-2 text-lg text-slate-600 dark:text-slate-300">Browse our open positions and find the perfect fit for your skills and ambitions.</p>
            </header>

            <!-- Filters -->
            <div class="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                <div class="w-full">
                    <label for="search-filter" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Search by Title/Company</label>
                    <input type="text" id="search-filter" placeholder="e.g., Engineer, Innovatech" class="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white">
                </div>
                 <div class="w-full">
                    <label for="location-filter" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Location</label>
                    <select id="location-filter" class="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white">
                        <option value="">All Locations</option>
                        ${uniqueLocations.map(loc => `<option value="${loc}">${loc}</option>`).join('')}
                    </select>
                </div>
                 <div class="w-full">
                    <label for="type-filter" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Type</label>
                    <select id="type-filter" class="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white">
                        <option value="">All Types</option>
                        ${jobTypes.map(type => `<option value="${type}">${type}</option>`).join('')}
                    </select>
                </div>
                 <button id="reset-filters" class="w-full md:w-auto px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-md hover:bg-slate-300 dark:hover:bg-slate-600 transition duration-200">
                    Reset Filters
                </button>
            </div>
            
            <!-- Job Listings Container -->
            <div id="job-listings" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Job cards will be injected here by JavaScript -->
            </div>
            <div id="no-jobs-message" class="text-center py-16 hidden">
                <h3 class="text-2xl font-semibold text-slate-700 dark:text-slate-300">No jobs match your criteria</h3>
                <p class="mt-2 text-slate-500 dark:text-slate-400">Try adjusting your filters or check back later!</p>
            </div>
        </div>
    </div>
  `;
};

const JobDetailPage = (id) => {
  const job = SAMPLE_JOBS.find(j => j.id === Number(id));
  if (!job) return NotFoundPage();

  return `
    <div class="fade-in bg-slate-50 dark:bg-slate-950/50 py-12 sm:py-16">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-lg shadow-xl overflow-hidden">
            <div class="p-6 md:p-8 bg-primary-600 dark:bg-primary-800 text-white">
                <span class="text-sm font-semibold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">${job.type}</span>
                <h1 class="mt-4 text-3xl md:text-4xl font-bold">${job.title}</h1>
                <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-primary-200">
                    <div class="flex items-center">
                        ${Icon.BuildingOffice('class="w-5 h-5 mr-2"')}
                        <span>${job.company}</span>
                    </div>
                    <div class="flex items-center">
                         ${Icon.Briefcase('class="w-5 h-5 mr-2"')}
                        <span>${job.location}</span>
                    </div>
                </div>
            </div>

            <div class="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="md:col-span-2 space-y-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h2 class="text-2xl font-semibold text-slate-800 dark:text-white mb-4">Job Description</h2>
                        <p class="text-slate-600 dark:text-slate-300 leading-relaxed">${job.description}</p>
                    </div>
                    <div>
                        <h2 class="text-2xl font-semibold text-slate-800 dark:text-white mb-4">Responsibilities</h2>
                        <ul class="space-y-2">
                            ${job.responsibilities.map(item => `<li class="flex items-start"><span class="text-green-500 mr-3 mt-1">${Icon.CheckCircle('class="w-6 h-6"')}</span><span>${item}</span></li>`).join('')}
                        </ul>
                    </div>
                    <div>
                        <h2 class="text-2xl font-semibold text-slate-800 dark:text-white mb-4">Qualifications</h2>
                        <ul class="space-y-2">
                            ${job.qualifications.map(item => `<li class="flex items-start"><span class="text-green-500 mr-3 mt-1">${Icon.CheckCircle('class="w-6 h-6"')}</span><span>${item}</span></li>`).join('')}
                        </ul>
                    </div>
                </div>
                <div class="md:col-span-1">
                    <div class="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg sticky top-24">
                        <h3 class="text-xl font-semibold text-slate-800 dark:text-white mb-4">Ready to Apply?</h3>
                        <p class="text-slate-600 dark:text-slate-300 mb-6">If this sounds like the right role for you, we'd love to hear from you.</p>
                        <a 
                            href="mailto:Prohire-employment@gmail.com?subject=Application for ${job.title}"
                            class="w-full text-center block px-6 py-3 bg-primary-600 text-white font-semibold rounded-md shadow-md hover:bg-primary-700 transition-transform duration-200 transform hover:scale-105"
                        >
                            Apply Now
                        </a>
                        <a 
                            href="/jobs"
                            class="mt-4 w-full text-center block font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-200"
                        >
                            Back to Listings
                        </a>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  `;
};

const EmployersPage = () => {
    const services = [
        { name: 'Contingent Search', description: 'Flexible, success-based recruitment for non-critical roles.' },
        { name: 'Retained Search', description: 'Dedicated, exclusive search for executive and mission-critical positions.' },
        { name: 'Contract Staffing', description: 'Access to skilled professionals for short-term projects and seasonal demand.' },
        { name: 'Recruitment Process Outsourcing (RPO)', description: 'Full-cycle recruitment partnership to act as your internal talent team.' },
      ];
    
      const processSteps = [
        { name: 'Discovery & Alignment', description: 'We start by deeply understanding your company culture, technical needs, and role requirements.' },
        { name: 'Sourcing & Screening', description: 'Our expert recruiters leverage our network and cutting-edge tools to find and vet top candidates.' },
        { name: 'Candidate Presentation', description: 'You receive a curated shortlist of highly qualified candidates who align with your goals.' },
        { name: 'Interview & Offer', description: 'We manage interview logistics, facilitate feedback, and assist in negotiating and extending offers.' },
        { name: 'Onboarding & Follow-up', description: 'Our partnership continues as we ensure a smooth transition for your new hire.' },
      ];

    return `
    <div class="fade-in">
      <section class="bg-primary-700 dark:bg-primary-900 text-white py-20 text-center">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 class="text-4xl md:text-5xl font-bold">Find Your Next Great Hire</h1>
          <p class="mt-4 max-w-3xl mx-auto text-lg text-primary-200">Partner with Prohire to access top-tier talent that will drive your business forward. We streamline the hiring process so you can focus on what you do best.</p>
          <a href="/contact" class="mt-8 inline-block px-8 py-3 bg-white text-primary-700 font-semibold rounded-md shadow-lg hover:bg-primary-50 transition-transform duration-200 transform hover:scale-105">Request Talent</a>
        </div>
      </section>

      <section class="py-16 md:py-24 bg-white dark:bg-slate-900">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 class="text-3xl font-bold text-center text-slate-900 dark:text-white">Our Recruitment Services</h2>
          <p class="mt-2 text-lg text-center text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Tailored solutions to meet your unique hiring needs.</p>
          <div class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            ${services.map(service => `
              <div class="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg shadow-md">
                <h3 class="text-xl font-semibold text-primary-600 dark:text-primary-400">${service.name}</h3>
                <p class="mt-2 text-slate-600 dark:text-slate-300">${service.description}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="py-16 md:py-24 bg-slate-50 dark:bg-slate-950/50">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 class="text-3xl font-bold text-slate-900 dark:text-white">Our Proven Process</h2>
                    <p class="mt-2 text-lg text-slate-600 dark:text-slate-300">A transparent and efficient path to hiring success.</p>
                    <div class="mt-12">
                        <ol class="space-y-8">
                          ${processSteps.map((step, index) => `
                            <li class="flex items-start">
                              <div class="flex-shrink-0"><span class="flex items-center justify-center h-12 w-12 rounded-full bg-primary-600 text-white font-bold text-xl">${index + 1}</span></div>
                              <div class="ml-6">
                                <h3 class="text-xl font-semibold text-slate-800 dark:text-white">${step.name}</h3>
                                <p class="mt-1 text-slate-600 dark:text-slate-300">${step.description}</p>
                              </div>
                            </li>
                          `).join('')}
                        </ol>
                    </div>
                </div>
                <div class="hidden lg:block">
                  <img loading="lazy" decoding="async" src="https://plus.unsplash.com/premium_photo-1661726825011-f95313124c39?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Business professionals collaborating in a meeting" class="rounded-lg shadow-xl aspect-[4/3] object-cover" />
                </div>
            </div>
        </div>
      </section>
    </div>
    `;
};

const JobSeekersPage = () => {
    const benefits = [
        "Access to exclusive job opportunities not publicly listed.",
        "Personalized career coaching and resume feedback.",
        "Confidential representation to top employers.",
        "Guidance through the entire interview and negotiation process.",
        "No cost to you - our fees are paid by employers."
    ];
    const industries = ["Technology & IT", "Healthcare", "Finance & Accounting", "Sales & Marketing", "Engineering", "Human Resources"];

    return `
    <div class="fade-in">
        <section class="bg-primary-700 dark:bg-primary-900 text-white py-20 text-center">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 class="text-4xl md:text-5xl font-bold">Advance Your Career With Us</h1>
                <p class="mt-4 max-w-3xl mx-auto text-lg text-primary-200">You're more than a resume. We're more than a recruiter. Let's work together to find the role that elevates your career and matches your ambitions.</p>
                <a href="/jobs" class="mt-8 inline-block px-8 py-3 bg-white text-primary-700 font-semibold rounded-md shadow-lg hover:bg-primary-50 transition-transform duration-200 transform hover:scale-105">Browse Open Roles</a>
            </div>
        </section>

        <section class="py-16 md:py-24 bg-white dark:bg-slate-900">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid lg:grid-cols-2 gap-16 items-center">
                    <div class="hidden lg:block">
                        <img loading="lazy" decoding="async" src="https://plus.unsplash.com/premium_photo-1661900320520-f180a50463d7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A professional working on a laptop in a bright office" class="rounded-lg shadow-xl aspect-[4/3] object-cover" />
                    </div>
                    <div>
                        <h2 class="text-3xl font-bold text-slate-900 dark:text-white">Why Partner With Prohire?</h2>
                        <p class="mt-2 text-lg text-slate-600 dark:text-slate-300">We are your dedicated career advocates.</p>
                        <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                            ${benefits.map(benefit => `
                                <div class="flex items-start">
                                    ${Icon.CheckCircle("class='w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1'")}
                                    <span class="text-slate-700 dark:text-slate-200">${benefit}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <section class="py-16 md:py-24 bg-slate-50 dark:bg-slate-950/50">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 class="text-3xl font-bold text-center text-slate-900 dark:text-white">Industries We Serve</h2>
                <p class="mt-2 text-lg text-center text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">We have deep expertise and strong relationships across a variety of sectors.</p>
                <div class="mt-12 max-w-4xl mx-auto flex flex-wrap justify-center gap-4">
                    ${industries.map(industry => `<span class="bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 font-medium px-4 py-2 rounded-full text-lg">${industry}</span>`).join('')}
                </div>
            </div>
        </section>

        <section class="py-16 md:py-24 bg-white dark:bg-slate-900">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 class="text-3xl font-bold text-slate-900 dark:text-white">Ready to Take the Next Step?</h2>
                <p class="mt-2 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Submit your resume to be considered for current and future openings, or browse our active job listings.</p>
                <div class="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                     <a href="mailto:Prohire-employment@gmail.com?subject=Resume Submission" class="px-8 py-3 bg-primary-600 text-white font-semibold rounded-md shadow-md hover:bg-primary-700 transition-transform duration-200 transform hover:scale-105">Submit Your Resume</a>
                    <a href="/jobs" class="px-8 py-3 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-md hover:bg-slate-300 dark:hover:bg-slate-600 transition-transform duration-200 transform hover:scale-105">View Job Listings</a>
                </div>
            </div>
        </section>
    </div>
    `;
};

const AboutPage = () => {
    const values = [
        { name: "Integrity", description: "We operate with unwavering honesty and transparency in every interaction." },
        { name: "Partnership", description: "We build lasting relationships based on mutual trust and shared goals." },
        { name: "Excellence", description: "We are relentless in our pursuit of outstanding results for clients and candidates." },
        { name: "Empathy", description: "We listen to and understand the unique needs of everyone we work with." }
    ];

    return `
    <div class="fade-in">
        <section class="bg-slate-50 dark:bg-slate-950/50 py-20">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">About Prohire Employment</h1>
                <p class="mt-4 max-w-3xl mx-auto text-lg text-slate-600 dark:text-slate-300">We believe that the right person in the right role can change the world. Our mission is to be the most trusted and effective bridge between exceptional talent and premier companies.</p>
            </div>
        </section>

        <section class="py-16 md:py-24 bg-white dark:bg-slate-900">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80" alt="Team collaborating in a modern office" class="rounded-lg shadow-xl"/>
                    </div>
                    <div class="prose dark:prose-invert lg:prose-lg max-w-none">
                        <h2 class="text-3xl font-bold text-slate-900 dark:text-white">Our Story</h2>
                        <p>Founded in 2024, Prohire Employment was born from a simple idea: the recruitment process could be better. More personal, more efficient, and more focused on creating genuine connections. We saw an opportunity to move beyond transactional placements and build true partnerships.</p>
                        <p>We are a new agency known for our deep industry expertise and our commitment to quality over quantity. We're excited to help companies build their dream teams and guide professionals to their ideal roles.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-16 md:py-24 bg-slate-50 dark:bg-slate-950/50">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 class="text-3xl font-bold text-center text-slate-900 dark:text-white">Our Core Values</h2>
                <div class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    ${values.map(value => `
                        <div class="text-center p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                            <h3 class="text-xl font-semibold text-primary-600 dark:text-primary-400">${value.name}</h3>
                            <p class="mt-2 text-slate-600 dark:text-slate-300">${value.description}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <section class="py-16 md:py-24 bg-white dark:bg-slate-900">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 class="text-3xl font-bold text-center text-slate-900 dark:text-white">Meet Our Team</h2>
                <p class="mt-2 text-lg text-center text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">The dedicated professionals making it all happen.</p>
                <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    ${TEAM_MEMBERS.map(member => `
                        <div class="text-center">
                            <img loading="lazy" decoding="async" src="${member.imageUrl}" alt="${member.name}" class="w-40 h-40 mx-auto rounded-full shadow-lg object-cover" />
                            <h3 class="mt-4 text-xl font-semibold text-slate-800 dark:text-white">${member.name}</h3>
                            <p class="text-primary-600 dark:text-primary-400">${member.role}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    </div>
    `;
};

const ContactPage = () => `
    <div class="fade-in bg-slate-50 dark:bg-slate-950/50 py-16 md:py-24">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <header class="text-center mb-12">
                <h1 class="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Get In Touch</h1>
                <p class="mt-2 text-lg text-slate-600 dark:text-slate-300">We'd love to hear from you. Whether you're a company looking to hire or a professional seeking your next role.</p>
            </header>
            
            <div class="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                <div id="contact-form-container" class="bg-white dark:bg-slate-900 p-8 rounded-lg shadow-xl">
                    <form id="contact-form" name="contact" method="POST" data-netlify="true" class="space-y-6">
                        <input type="hidden" name="form-name" value="contact" />
                        <div>
                            <label for="name" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                            <input type="text" name="name" id="name" required class="mt-1 block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-slate-800" />
                        </div>
                        <div>
                            <label for="email" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
                            <input type="email" name="email" id="email" required class="mt-1 block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-slate-800" />
                        </div>
                        <div>
                            <label for="subject" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
                            <input type="text" name="subject" id="subject" required class="mt-1 block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-slate-800" />
                        </div>
                        <div>
                            <label for="message" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                            <textarea name="message" id="message" rows="4" required class="mt-1 block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-slate-800"></textarea>
                        </div>
                        <div>
                            <button type="submit" class="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>

                <div class="space-y-6">
                    <div>
                        <h3 class="text-xl font-semibold text-slate-800 dark:text-white">Email Us</h3>
                        <a href="mailto:Prohire-employment@gmail.com" class="text-primary-600 dark:text-primary-400 hover:underline">Prohire-employment@gmail.com</a>
                    </div>
                    <div>
                        <h3 class="text-xl font-semibold text-slate-800 dark:text-white">Call Us</h3>
                        <a href="tel:+1-289-499-9955" class="text-primary-600 dark:text-primary-400 hover:underline">(289) 499-9955</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

const NotFoundPage = () => `
  <div class="fade-in flex items-center justify-center min-h-[60vh] text-center px-4">
    <div>
      <h1 class="text-6xl md:text-9xl font-bold text-primary-600 dark:text-primary-400">404</h1>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Page Not Found</h2>
      <p class="mt-6 text-base leading-7 text-slate-600 dark:text-slate-300">Sorry, we couldn’t find the page you’re looking for.</p>
      <div class="mt-10">
        <a href="/" class="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600">
          Go back home
        </a>
      </div>
    </div>
  </div>
`;


// --- 5. APPLICATION STATE & LOGIC ---

const App = () => {
    const root = document.getElementById('root');

    // --- Page-specific Logic ---
    const afterPageRender = (path) => {
        if (path === '/jobs') {
            initJobsPage();
        } else if (path === '/contact') {
            initContactPage();
        }
        initScrollToTop();
    };
    
    const initJobsPage = () => {
        const searchFilter = document.getElementById('search-filter') as HTMLInputElement;
        const locationFilter = document.getElementById('location-filter') as HTMLSelectElement;
        const typeFilter = document.getElementById('type-filter') as HTMLSelectElement;
        const listingsContainer = document.getElementById('job-listings');
        const noJobsMessage = document.getElementById('no-jobs-message');
        const resetBtn = document.getElementById('reset-filters');

        const renderJobs = () => {
            const searchTerm = searchFilter.value.toLowerCase();
            const location = locationFilter.value;
            const type = typeFilter.value;

            const filteredJobs = SAMPLE_JOBS.filter(job => {
                const matchesSearch = job.title.toLowerCase().includes(searchTerm) || job.company.toLowerCase().includes(searchTerm);
                const matchesLocation = location ? job.location === location : true;
                const matchesType = type ? job.type === type : true;
                return matchesSearch && matchesLocation && matchesType;
            });
            
            if (listingsContainer) {
                listingsContainer.innerHTML = filteredJobs.map(job => JobCard(job)).join('');
            }

            if (noJobsMessage && listingsContainer) {
                noJobsMessage.classList.toggle('hidden', filteredJobs.length > 0);
                listingsContainer.classList.toggle('hidden', filteredJobs.length === 0);
            }
        };

        [searchFilter, locationFilter, typeFilter].forEach(el => {
            el?.addEventListener('input', renderJobs);
        });

        resetBtn?.addEventListener('click', () => {
            if (searchFilter) searchFilter.value = '';
            if (locationFilter) locationFilter.value = '';
            if (typeFilter) typeFilter.value = '';
            renderJobs();
        });

        renderJobs(); // Initial render
    };
    
    const initContactPage = () => {
        const form = document.getElementById('contact-form') as HTMLFormElement;
        const container = document.getElementById('contact-form-container');
        
        form?.addEventListener('submit', (e) => {
             // Let Netlify handle the submission, but show a success message
             // We prevent default only for demo purposes if not on Netlify
             if (window.location.hostname === "localhost") {
                e.preventDefault();
                if(container) {
                    // Accessibility improvement: add role="alert" to make screen readers announce the message.
                    container.innerHTML = `
                        <div role="alert" class="text-center flex flex-col items-center justify-center h-full">
                            <h3 class="text-2xl font-semibold text-green-600 dark:text-green-400">Thank You!</h3>
                            <p class="mt-2 text-slate-600 dark:text-slate-300">Your message has been received. We will get back to you shortly.</p>
                            <p class="mt-1 text-sm text-slate-500">(This is a demo. No email was actually sent.)</p>
                        </div>
                    `;
                }
             }
        });
    };

    const initScrollToTop = () => {
        const container = document.getElementById('scroll-to-top-container');
        if(!container) return;

        const handleScroll = () => {
            const isVisible = window.pageYOffset > 300;
            if (isVisible && !container.innerHTML) {
                container.innerHTML = ScrollToTopButton();
                document.getElementById('scroll-to-top-button')?.addEventListener('click', () => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            } else if (!isVisible && container.innerHTML) {
                container.innerHTML = '';
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Check on initial load
    };

    // --- Router & App Initialization ---
    const router = () => {
        if (!root) return;
        const path = window.location.pathname;
        let pageContent;

        if (path === '/' || path === '/index.html') pageContent = HomePage();
        else if (path === '/jobs') pageContent = JobsPage();
        else if (path.startsWith('/jobs/')) {
            const id = path.substring(path.lastIndexOf('/') + 1);
            pageContent = JobDetailPage(id);
        }
        else if (path === '/employers') pageContent = EmployersPage();
        else if (path === '/job-seekers') pageContent = JobSeekersPage();
        else if (path === '/about') pageContent = AboutPage();
        else if (path === '/contact') pageContent = ContactPage();
        else pageContent = NotFoundPage();
        
        root.innerHTML = pageContent;
        window.scrollTo(0, 0);

        // Update active nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            const linkPath = link.getAttribute('href');
            // Use startsWith for job detail pages to highlight "Jobs"
            const isActive = (path === linkPath) || (path.startsWith('/jobs/') && linkPath === '/jobs');
            link.classList.toggle('active', isActive);
        });

        // Run scripts for the new page
        afterPageRender(path);
    };

    const navigate = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        const anchor = target.closest('a');
        if (anchor && anchor.target !== '_blank' && anchor.href.startsWith(window.location.origin)) {
            e.preventDefault();
            const url = new URL(anchor.href);
            if (url.pathname !== window.location.pathname) {
                window.history.pushState({}, '', anchor.href);
                router();
            }
        }
    };
    
    // --- Global Listeners & Setup ---
    // Theme Toggler
    const themeToggle = document.getElementById('theme-toggle');
    const lightIcon = document.getElementById('theme-icon-light');
    const darkIcon = document.getElementById('theme-icon-dark');
    
    const applyTheme = (theme: string) => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            if(lightIcon) lightIcon.classList.add('hidden');
            if(darkIcon) darkIcon.classList.remove('hidden');
        } else {
            document.documentElement.classList.remove('dark');
            if(lightIcon) lightIcon.classList.remove('hidden');
            if(darkIcon) darkIcon.classList.add('hidden');
        }
    };

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const newTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
            localStorage.setItem('theme', newTheme);
            applyTheme(newTheme);
        });
    }
    
    // Mobile Menu
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const openIcon = document.getElementById('mobile-menu-open-icon');
    const closeIcon = document.getElementById('mobile-menu-close-icon');

    if (mobileMenuButton && mobileMenu && openIcon && closeIcon) {
        mobileMenuButton.addEventListener('click', () => {
            const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
            mobileMenuButton.setAttribute('aria-expanded', String(!isExpanded));
            mobileMenu.classList.toggle('hidden');
            openIcon.classList.toggle('hidden');
            closeIcon.classList.toggle('hidden');
        });
    }
    
    // Close mobile menu on navigation
    mobileMenu?.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.closest('a') && mobileMenuButton && mobileMenu && openIcon && closeIcon) {
             mobileMenu.classList.add('hidden');
             openIcon.classList.remove('hidden');
             closeIcon.classList.add('hidden');
             mobileMenuButton.setAttribute('aria-expanded', 'false');
        }
    });

    // Main Event Listeners
    document.addEventListener('click', navigate);
    window.addEventListener('popstate', router);
    document.addEventListener('DOMContentLoaded', () => {
        // Apply saved theme or system preference
        const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        applyTheme(savedTheme);
        
        // Dynamically set the copyright year
        const yearSpan = document.getElementById('copyright-year');
        if (yearSpan) {
            yearSpan.textContent = new Date().getFullYear().toString();
        }

        // Initialize the router
        router();
    });
};

App();