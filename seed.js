window.LOCALHIRE_SEED = function () {
  var now = Date.now();
  var ago = function (days, hours) {
    return new Date(now - days * 86400000 - (hours || 0) * 3600000).toISOString();
  };
  var soon = function (days) {
    return new Date(now + days * 86400000).toISOString().slice(0, 10);
  };

  var companies = [
    {
      id: 'c1',
      name: 'TechBridge Solutions',
      industry: 'Information Technology',
      address: '12F Skyrise 3, Cebu IT Park, Lahug, Cebu City',
      about:
        'TechBridge Solutions builds web and mobile products for local businesses from our office in Cebu IT Park. Our team of 14 developers, designers, and QA staff works with clients in retail, logistics, and hospitality.',
      verified: true,
      ownerUserId: 'u_emp1'
    },
    {
      id: 'c2',
      name: 'Skyline BPO Cebu',
      industry: 'Business Process Outsourcing',
      address: '5F Cebu Business Park Tower, Cebu City',
      about:
        'Skyline BPO Cebu runs customer care and back-office programs for travel and e-commerce clients. Our Cebu Business Park site employs more than 600 people across day and night shifts.',
      verified: true,
      ownerUserId: null
    },
    {
      id: 'c3',
      name: 'Mactan Hospitality Group',
      industry: 'Hospitality',
      address: 'Punta Engaño Road, Mactan, Lapu-Lapu City',
      about:
        'Mactan Hospitality Group operates resorts, restaurants, and events venues around Mactan. We hire front-of-house and back-of-house staff across five properties.',
      verified: true,
      ownerUserId: null
    },
    {
      id: 'c4',
      name: 'Visayas Retail Corporation',
      industry: 'Retail',
      address: 'Ouano Avenue, Mandaue City',
      about:
        'Visayas Retail Corporation manages supermarket and department store operations in Metro Cebu. Our head office in Mandaue supports branches in Cebu City, Mandaue, and Talisay.',
      verified: true,
      ownerUserId: null
    },
    {
      id: 'c5',
      name: 'CebuLink Telecom',
      industry: 'Telecommunications',
      address: 'Cebu IT Park, Lahug, Cebu City',
      about:
        'CebuLink Telecom provides fiber and business internet services to homes and small offices across Metro Cebu. Our technical support team is based in Cebu IT Park.',
      verified: true,
      ownerUserId: null
    },
    {
      id: 'c6',
      name: 'Sugbo Creative Studio',
      industry: 'Creative Services',
      address: 'A.S. Fortuna Street, Mandaue City',
      about:
        'Sugbo Creative Studio is a small design and content team working with local food, retail, and lifestyle brands. We handle branding, social media, and campaign materials.',
      verified: false,
      ownerUserId: null
    },
    {
      id: 'c7',
      name: 'Southside Medical Center',
      industry: 'Healthcare',
      address: 'Bulacao, Cebu City',
      about:
        'Southside Medical Center is a private hospital in Bulacao, Cebu City serving patients from the southern barangays. Our administration team supports records, scheduling, and patient assistance.',
      verified: true,
      ownerUserId: null
    },
    {
      id: 'c8',
      name: 'Sugbo Department Store',
      industry: 'Retail',
      address: 'Colon Street, Cebu City',
      about:
        'Sugbo Department Store operates branches in Colon and Talisay, offering everyday clothing, houseware, and school supplies to local shoppers.',
      verified: true,
      ownerUserId: null
    },
    {
      id: 'c9',
      name: 'Visayan Builders Corporation',
      industry: 'Construction & Engineering',
      address: 'Mandaue City',
      about:
        'Visayan Builders Corporation handles residential and commercial construction projects across Metro Cebu, with active sites in Mandaue, Consolacion, and Lapu-Lapu.',
      verified: true,
      ownerUserId: null
    }
  ];

  var users = [
    {
      id: 'u_seeker1',
      role: 'seeker',
      name: 'Fritzie Mae Son',
      email: 'fritzie@localhire.ph',
      password: 'demo123',
      phone: '0917 555 0142',
      headline: 'BSIT graduate · web development and IT support',
      location: 'Lahug, Cebu City',
      education: 'BS Information Technology, University of Cebu – Main Campus (2025)',
      skills: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Communication', 'MS Office'],
      resume: 'Fritzie-Son_Resume.pdf',
      companyId: null
    },
    {
      id: 'u_emp1',
      role: 'employer',
      name: 'Ana Villareal',
      email: 'hr@techbridge.ph',
      password: 'demo123',
      phone: '0917 555 0100',
      headline: 'HR Officer at TechBridge Solutions',
      location: 'Cebu IT Park, Lahug, Cebu City',
      education: '',
      skills: [],
      resume: '',
      companyId: 'c1',
      position: 'HR Officer'
    }
  ];

  var jobs = [
    {
      id: 'j1',
      companyId: 'c1',
      title: 'Junior Web Developer',
      category: 'Information Technology',
      location: 'Cebu IT Park, Lahug, Cebu City',
      type: 'Full-time',
      salaryMin: 18000,
      salaryMax: 25000,
      experience: 'Fresh graduates welcome',
      postedAt: ago(2),
      closingDate: soon(24),
      status: 'published',
      skills: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Git'],
      description: [
        'TechBridge Solutions is a Cebu-based software studio building booking, inventory, and payment tools for local businesses. Our web team is growing, and we are looking for a junior developer who wants to learn on real client projects.',
        'You will work with a senior developer and a designer on features for our Laravel and React projects. The role is hybrid: three days in our Lahug office every week, with the rest of the week remote. We provide structured onboarding, code reviews, and a learning allowance for your first year.'
      ],
      qualifications: [
        'BS Information Technology, Computer Science, or a related program (fresh graduates are welcome)',
        'Working knowledge of PHP and MySQL, or JavaScript and HTML/CSS',
        'At least one school project, capstone, or personal website you can show',
        'Willing to work hybrid at Cebu IT Park, Lahug',
        'Good written and verbal communication skills'
      ]
    },
    {
      id: 'j2',
      companyId: 'c2',
      title: 'Customer Support Associate',
      category: 'Customer Service',
      location: 'Cebu Business Park, Cebu City',
      type: 'Full-time',
      salaryMin: 16000,
      salaryMax: 20000,
      experience: 'Fresh graduates welcome',
      postedAt: ago(1),
      closingDate: soon(18),
      status: 'published',
      skills: ['Communication', 'Customer Service', 'English', 'Problem Solving', 'MS Office'],
      description: [
        'Skyline BPO supports customer care programs for travel and e-commerce clients. We are hiring associates for our Cebu Business Park site who can help customers with bookings, delivery updates, and account concerns.',
        'New hires go through four weeks of paid product training. Shifting schedules are available, and first-month performance bonuses apply once you complete training.'
      ],
      qualifications: [
        'At least a senior high school graduate; college graduates and fresh graduates are welcome',
        'Comfortable speaking and writing in English',
        'Willing to work on rotating shifts',
        'Can start within 30 days'
      ]
    },
    {
      id: 'j3',
      companyId: 'c3',
      title: 'HR Assistant',
      category: 'Administration',
      location: 'Mactan, Lapu-Lapu City',
      type: 'Full-time',
      salaryMin: 15000,
      salaryMax: 18000,
      experience: '0–1 year',
      postedAt: ago(4),
      closingDate: soon(20),
      status: 'published',
      skills: ['HR', 'Recruitment', 'MS Office', 'Communication', 'Organization'],
      description: [
        'Mactan Hospitality Group operates resorts and restaurants around Mactan. Our HR team handles hiring, employee records, and onboarding for five properties.',
        'As HR Assistant, you will support recruitment scheduling, maintain 201 files, and help prepare onboarding materials. This is an onsite role in our Mactan office, Monday to Friday.'
      ],
      qualifications: [
        'BS Psychology, Human Resource Management, or a related program',
        'Up to one year of HR or administrative experience; fresh graduates may apply',
        'Familiar with MS Word and Excel',
        'Organized and able to handle confidential records'
      ]
    },
    {
      id: 'j4',
      companyId: 'c4',
      title: 'Accounting Staff',
      category: 'Finance',
      location: 'Mandaue City',
      type: 'Full-time',
      salaryMin: 16000,
      salaryMax: 19000,
      experience: '1–2 years',
      postedAt: ago(5),
      closingDate: soon(15),
      status: 'published',
      skills: ['Accounting', 'Excel', 'Attention to Detail', 'BIR Compliance'],
      description: [
        'Visayas Retail Corporation manages supermarket and department store operations across Metro Cebu. Our finance team handles daily sales reports, supplier payments, and branch reconciliation.',
        'You will assist with accounts payable, branch sales summaries, and BIR-related schedules. The role is based in our Mandaue head office and reports to the accounting supervisor.'
      ],
      qualifications: [
        'BS Accountancy, Accounting Technology, or a related program',
        'One to two years of experience in accounting or bookkeeping is preferred',
        'Proficient in Excel; familiarity with accounting software is an advantage',
        'Detail-oriented and able to meet weekly deadlines'
      ]
    },
    {
      id: 'j5',
      companyId: 'c3',
      title: 'Front Desk Receptionist',
      category: 'Hospitality',
      location: 'Mactan, Lapu-Lapu City',
      type: 'Full-time',
      salaryMin: 14000,
      salaryMax: 16000,
      experience: 'Fresh graduates welcome',
      postedAt: ago(3),
      closingDate: soon(27),
      status: 'published',
      skills: ['Customer Service', 'Front Office', 'Communication', 'English'],
      description: [
        'Coral Point Resort, part of Mactan Hospitality Group, is looking for a front desk receptionist to welcome guests and support daily resort operations.',
        'You will handle check-ins, guest inquiries, and coordination with housekeeping and reservations. Shifting schedules include weekends and holidays.'
      ],
      qualifications: [
        'College level or graduate of Hospitality Management, Tourism, or a related program',
        'Fresh graduates are welcome; customer-facing experience is an advantage',
        'Comfortable with English and Cebuano',
        'Presentable, patient, and reliable'
      ]
    },
    {
      id: 'j6',
      companyId: 'c8',
      title: 'Sales Associate',
      category: 'Sales & Retail',
      location: 'Colon Street, Cebu City',
      type: 'Full-time',
      salaryMin: 13000,
      salaryMax: 15000,
      experience: 'Fresh graduates welcome',
      postedAt: ago(7),
      closingDate: soon(12),
      status: 'published',
      skills: ['Sales', 'Customer Service', 'Communication', 'Inventory'],
      description: [
        'Sugbo Department Store is hiring sales associates for our Colon branch. You will help customers find products, arrange displays, and support daily store operations.',
        'The store is open seven days a week, and schedules are set weekly. New hires receive product training and a staff discount after probation.'
      ],
      qualifications: [
        'Senior high school graduate or college level',
        'Fresh graduates are welcome',
        'Comfortable standing for long periods and assisting walk-in customers',
        'Willing to work in Colon, Cebu City'
      ]
    },
    {
      id: 'j7',
      companyId: 'c5',
      title: 'IT Support Technician',
      category: 'Information Technology',
      location: 'Cebu IT Park, Lahug, Cebu City',
      type: 'Full-time',
      salaryMin: 17000,
      salaryMax: 22000,
      experience: '0–1 year',
      postedAt: ago(2, 5),
      closingDate: soon(19),
      status: 'published',
      skills: ['Troubleshooting', 'Networking', 'Windows', 'Hardware', 'Customer Service'],
      description: [
        'CebuLink Telecom provides fiber and business internet services in Metro Cebu. Our technical team supports installations and resolves connectivity issues for homes and small offices.',
        'You will handle first-level support tickets, assist with router setup, and coordinate site visits with field technicians. The role is onsite at Cebu IT Park with occasional field visits.'
      ],
      qualifications: [
        'BS Information Technology or a related program',
        'Basic knowledge of networking, Windows setup, and hardware troubleshooting',
        'Up to one year of experience; fresh graduates are welcome',
        'Willing to do occasional field visits around Metro Cebu'
      ]
    },
    {
      id: 'j8',
      companyId: 'c6',
      title: 'Social Media Assistant',
      category: 'Creative',
      location: 'Mandaue City',
      type: 'Part-time',
      salaryMin: 10000,
      salaryMax: 14000,
      experience: 'Fresh graduates welcome',
      postedAt: ago(6),
      closingDate: soon(10),
      status: 'published',
      skills: ['Social Media', 'Canva', 'Writing', 'Content Creation'],
      description: [
        'Sugbo Creative Studio is a small design and content team working with local food and retail brands. We are looking for a social media assistant who can help plan and publish content.',
        'You will draft captions, schedule posts, and prepare simple graphics in Canva. This is a part-time role, 20 hours per week, with two onsite days in Mandaue.'
      ],
      qualifications: [
        'Any college program; fresh graduates are welcome',
        'Comfortable writing in English and Cebuano',
        'Basic Canva skills; a portfolio of school or personal posts is an advantage',
        'Can commit to 20 hours per week'
      ]
    },
    {
      id: 'j9',
      companyId: 'c7',
      title: 'Administrative Assistant',
      category: 'Administration',
      location: 'Bulacao, Cebu City',
      type: 'Full-time',
      salaryMin: 15000,
      salaryMax: 17000,
      experience: 'Fresh graduates welcome',
      postedAt: ago(1, 6),
      closingDate: soon(25),
      status: 'published',
      skills: ['MS Office', 'Organization', 'Records Management', 'Communication'],
      description: [
        'Southside Medical Center is a private hospital in Bulacao serving patients in the south of Cebu City. Our administration office supports records, scheduling, and patient assistance.',
        'You will handle front office documents, maintain filing systems, and assist department heads with schedules and correspondence.'
      ],
      qualifications: [
        'Any four-year degree; fresh graduates are welcome',
        'Proficient in MS Word, Excel, and email',
        'Organized and comfortable handling confidential documents',
        'Willing to work onsite in Bulacao, Cebu City'
      ]
    },
    {
      id: 'j10',
      companyId: 'c9',
      title: 'Junior Civil Engineer',
      category: 'Engineering',
      location: 'Mandaue City',
      type: 'Full-time',
      salaryMin: 20000,
      salaryMax: 26000,
      experience: '0–1 year',
      postedAt: ago(8),
      closingDate: soon(30),
      status: 'published',
      skills: ['AutoCAD', 'Estimation', 'Site Inspection', 'Civil Engineering'],
      description: [
        'Visayan Builders Corporation handles residential and commercial projects in Metro Cebu. Our site team is looking for a junior engineer to support project documentation and site supervision.',
        'You will assist in preparing estimates, monitoring site progress, and coordinating with foremen and suppliers. Project sites are within Mandaue, Consolacion, and Lapu-Lapu.'
      ],
      qualifications: [
        'BS Civil Engineering graduate',
        'Up to one year of site experience; fresh graduates with strong fundamentals may apply',
        'Familiar with AutoCAD and basic cost estimation',
        'Willing to report to project sites around Metro Cebu'
      ]
    },
    {
      id: 'j11',
      companyId: 'c1',
      title: 'QA Tester (Entry Level)',
      category: 'Information Technology',
      location: 'Cebu IT Park, Lahug, Cebu City',
      type: 'Full-time',
      salaryMin: 16000,
      salaryMax: 21000,
      experience: 'Fresh graduates welcome',
      postedAt: ago(6),
      closingDate: soon(21),
      status: 'published',
      skills: ['Manual Testing', 'Test Cases', 'Attention to Detail', 'JavaScript'],
      description: [
        'TechBridge Solutions is expanding its quality assurance team. We are looking for an entry-level QA tester to help check web and mobile builds before release.',
        'You will write and run manual test cases, log bugs, and verify fixes with the development team. This is a good first role for a graduate who is careful and detail-oriented.'
      ],
      qualifications: [
        'BS Information Technology, Computer Science, or a related program',
        'Fresh graduates are welcome',
        'Basic understanding of web and mobile applications',
        'Clear written communication for bug reports'
      ]
    },
    {
      id: 'j12',
      companyId: 'c4',
      title: 'Data Encoder',
      category: 'Administration',
      location: 'Mandaue City',
      type: 'Full-time',
      salaryMin: 13000,
      salaryMax: 15000,
      experience: 'Fresh graduates welcome',
      postedAt: ago(3),
      closingDate: soon(14),
      status: 'published',
      skills: ['Excel', 'Data Entry', 'Typing', 'Attention to Detail'],
      description: [
        'Visayas Retail Corporation is hiring a data encoder to support the purchasing team in Mandaue. Your main task is to keep supplier and item records accurate in our system.',
        'The role involves encoding invoices, checking stock records, and preparing weekly reports in Excel.'
      ],
      qualifications: [
        'Senior high school graduate or college level',
        'Fresh graduates are welcome',
        'Accurate typing and basic Excel skills',
        'Can work onsite in Mandaue City'
      ]
    },
    {
      id: 'j13',
      companyId: 'c8',
      title: 'Sales Associate – Talisay Branch',
      category: 'Sales & Retail',
      location: 'Talisay City',
      type: 'Full-time',
      salaryMin: 13000,
      salaryMax: 15000,
      experience: 'Fresh graduates welcome',
      postedAt: ago(2),
      closingDate: soon(16),
      status: 'published',
      skills: ['Sales', 'Customer Service', 'Cash Handling'],
      description: [
        'Our Talisay branch is looking for a sales associate to assist customers and support daily store operations.',
        'The branch is near the Talisay City Hall and serves walk-in customers from nearby barangays. Weekly schedules include weekend shifts.'
      ],
      qualifications: [
        'Senior high school graduate or college level',
        'Fresh graduates are welcome',
        'Experience with cash handling is an advantage',
        'Willing to work in Talisay City'
      ]
    }
  ];

  var applications = [
    {
      id: 'a1',
      jobId: 'j1',
      seekerId: 'u_seeker1',
      applicant: {
        name: 'Fritzie Mae Son',
        email: 'fritzie@localhire.ph',
        phone: '0917 555 0142',
        education: 'BS Information Technology, University of Cebu – Main Campus (2025)',
        skills: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Communication', 'MS Office'],
        resume: 'Fritzie-Son_Resume.pdf'
      },
      coverLetter:
        'I am a 2025 BSIT graduate from the University of Cebu with capstone experience in PHP and MySQL. I would like to join TechBridge as a junior developer and learn from your team. My school project was a barangay records system built with PHP and MySQL, and I am currently practicing JavaScript.',
      status: 'Shortlisted',
      appliedAt: ago(6),
      updatedAt: ago(1)
    },
    {
      id: 'a2',
      jobId: 'j2',
      seekerId: 'u_seeker1',
      applicant: {
        name: 'Fritzie Mae Son',
        email: 'fritzie@localhire.ph',
        phone: '0917 555 0142',
        education: 'BS Information Technology, University of Cebu – Main Campus (2025)',
        skills: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Communication', 'MS Office'],
        resume: 'Fritzie-Son_Resume.pdf'
      },
      coverLetter:
        'I have experience handling customer inquiries during my internship and I am comfortable communicating in English and Cebuano. I am interested in your Cebu Business Park site and available to start immediately.',
      status: 'Reviewed',
      appliedAt: ago(4),
      updatedAt: ago(2)
    },
    {
      id: 'a3',
      jobId: 'j7',
      seekerId: 'u_seeker1',
      applicant: {
        name: 'Fritzie Mae Son',
        email: 'fritzie@localhire.ph',
        phone: '0917 555 0142',
        education: 'BS Information Technology, University of Cebu – Main Campus (2025)',
        skills: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Communication', 'MS Office'],
        resume: 'Fritzie-Son_Resume.pdf'
      },
      coverLetter:
        'I have basic networking and troubleshooting experience from our laboratory subjects and my on-the-job training. I would like to apply for the IT Support Technician role at Cebu IT Park.',
      status: 'Submitted',
      appliedAt: ago(1),
      updatedAt: ago(1)
    },
    {
      id: 'a4',
      jobId: 'j1',
      seekerId: 'u_ext1',
      applicant: {
        name: 'Mark Anthony Lim',
        email: 'mark.lim@email.com',
        phone: '0917 555 0199',
        education: 'BS Information Technology, Cebu Institute of Technology – University (2025)',
        skills: ['JavaScript', 'PHP', 'MySQL', 'HTML', 'CSS'],
        resume: 'Mark-Lim_Resume.pdf'
      },
      coverLetter:
        'I built a small inventory app with PHP and MySQL for our capstone. I am interested in the hybrid setup and would like to grow as a developer at TechBridge.',
      status: 'Submitted',
      appliedAt: ago(2),
      updatedAt: ago(2)
    },
    {
      id: 'a5',
      jobId: 'j1',
      seekerId: 'u_ext2',
      applicant: {
        name: 'Grace Villanueva',
        email: 'grace.villanueva@email.com',
        phone: '0917 555 0177',
        education: 'BS Computer Science, University of San Jose–Recoletos (2024)',
        skills: ['JavaScript', 'React', 'CSS', 'Git'],
        resume: 'Grace-Villanueva_CV.pdf'
      },
      coverLetter:
        'I have been freelancing on small React projects since graduation and want to move into a team-based role. I am comfortable with front-end work and code reviews.',
      status: 'Reviewed',
      appliedAt: ago(5),
      updatedAt: ago(1)
    },
    {
      id: 'a6',
      jobId: 'j11',
      seekerId: 'u_ext3',
      applicant: {
        name: 'Carlo Reyes',
        email: 'carlo.reyes@email.com',
        phone: '0917 555 0163',
        education: 'BS Information Technology, University of Cebu (2025)',
        skills: ['Manual Testing', 'Test Cases', 'Attention to Detail'],
        resume: 'Carlo-Reyes_Resume.pdf'
      },
      coverLetter:
        'Our capstone team handled QA for a booking system, and I wrote most of the test cases. I would like to continue in QA at TechBridge.',
      status: 'Submitted',
      appliedAt: ago(2),
      updatedAt: ago(2)
    }
  ];

  var savedJobs = [
    { id: 's1', userId: 'u_seeker1', jobId: 'j5', savedAt: ago(2) },
    { id: 's2', userId: 'u_seeker1', jobId: 'j8', savedAt: ago(4) }
  ];

  var notifications = [
    {
      id: 'n1',
      userId: 'u_seeker1',
      type: 'status',
      message: 'Your application for Junior Web Developer at TechBridge Solutions was moved to Shortlisted.',
      read: false,
      createdAt: ago(1)
    },
    {
      id: 'n2',
      userId: 'u_seeker1',
      type: 'match',
      message: 'New match: Front Desk Receptionist at Mactan Hospitality Group fits your preferred area.',
      read: false,
      createdAt: ago(2)
    },
    {
      id: 'n3',
      userId: 'u_emp1',
      type: 'application',
      message: 'Mark Anthony Lim applied for Junior Web Developer.',
      read: false,
      createdAt: ago(2)
    },
    {
      id: 'n4',
      userId: 'u_seeker1',
      type: 'system',
      message: 'Welcome to LocalHire. Complete your profile to get better job matches.',
      read: true,
      createdAt: ago(9)
    },
    {
      id: 'n5',
      userId: 'u_seeker1',
      type: 'status',
      message: 'Skyline BPO Cebu reviewed your application for Customer Support Associate.',
      read: true,
      createdAt: ago(2)
    }
  ];

  return {
    version: 5,
    companies: companies,
    users: users,
    jobs: jobs,
    applications: applications,
    savedJobs: savedJobs,
    notifications: notifications,
    reports: [],
    sessionUserId: null
  };
};
