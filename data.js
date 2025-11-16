// Generous Hands - Data Model
// All configurable data for the website

const siteData = {
  // Site Configuration
  siteName: "Generous Hands",
  tagline: "Empowering Education, Building Community",
  
  // Contact Information
  contact: {
    email: "info@generoushands.org",
    phone: "+94 XX XXX XXXX"
  },
  
  // About Us Content
  about: {
    title: "About Generous Hands",
    description: `Generous Hands is a community support group formed by individuals who were born in our village and are dedicated to uplifting our community. We are passionate about creating positive change through education and community development.
    
    Our primary focus is on educational upliftment of children in the village, ensuring every child has access to quality learning opportunities and resources they need to succeed.`,
    mission: [
      "Support and coordinate extra classes for school children, targeting National exams like Grade 5 Scholarship and Grade 11 Ordinary Level",
      "Coordinate and provide support to improve school facilities and infrastructure",
      "Organize educational motivational and guidance programs for students"
    ]
  },
  
  // Hero Carousel Images
  heroImages: [
    {
      url: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1600&h=600&fit=crop",
      alt: "Community gathering and support",
      caption: "Building Stronger Communities Together"
    },
    {
      url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&h=600&fit=crop",
      alt: "Students studying together",
      caption: "Empowering Through Education"
    },
    {
      url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1600&h=600&fit=crop",
      alt: "Classroom learning environment",
      caption: "Creating Opportunities for Success"
    }
  ],
  
  // Logo Path (placeholder)
  logo: {
    path: "./assets/logo.svg",
    alt: "Generous Hands Logo"
  },
  
  // Current Ongoing Projects
  currentProjects: [
    {
      id: "current-1",
      title: "Grade 5 Scholarship Preparation Classes 2025",
      description: "Comprehensive preparation program for Grade 5 students preparing for the national scholarship examination. Classes are conducted every weekend with experienced teachers covering all core subjects including Mathematics, Science, English, and Sinhala.",
      imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=500&fit=crop",
      status: "ongoing",
      startDate: "2025-01"
    },
    {
      id: "current-2",
      title: "School Library Renovation Project",
      description: "A comprehensive initiative to renovate and modernize the village school library. This includes updating furniture, expanding book collections, creating a digital learning corner, and improving the overall learning environment for students.",
      imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=500&fit=crop",
      status: "ongoing",
      startDate: "2025-09"
    }
  ],
  
  // Past Projects
  pastProjects: [
    {
      id: "past-1",
      title: "Community Education Upliftment Workshop 2021",
      description: "A collaborative workshop with community leaders, educators, and well-wishers focused on strategies and actions to uplift the educational standards and opportunities for students in Thalduwa.",
      imageUrl: "./assets/Project/Past/workshopUpliftEducation2021.jpeg",
      date: "2021 July",
      category: "Education"
    },
    {
      id: "past-2",
      title: "Support for Extra online Classes during COVID Pandemic FOR O/L",
      description: "Established a modern computer lab with 20 workstations at the village school. Provided basic computer literacy training to over 100 students.",
      imageUrl: "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=800&h=500&fit=crop",
      date: "2024-10",
      category: "Infrastructure"
    },
    {
      id: "past-3",
      title: "Annual Scholarship Awards Ceremony",
      description: "Honored top-performing students from the village with scholarships and awards. Distributed school supplies and books to 80 students.",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop",
      date: "2024-08",
      category: "Recognition"
    },
    {
      id: "past-4",
      title: "Career Guidance Workshop Series",
      description: "Organized a series of workshops featuring successful professionals from various fields. Over 150 students and parents participated in these motivational sessions.",
      imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
      date: "2024-06",
      category: "Guidance"
    },
    {
      id: "past-5",
      title: "Science Laboratory Equipment Donation",
      description: "Donated essential laboratory equipment and supplies to enhance practical science education. Benefited over 200 students across multiple grade levels.",
      imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=500&fit=crop",
      date: "2024-04",
      category: "Infrastructure"
    },
    {
      id: "past-6",
      title: "English Language Enhancement Program",
      description: "Six-month intensive English language program with native speakers and qualified teachers. 60 students improved their communication skills significantly.",
      imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&h=500&fit=crop",
      date: "2024-03",
      category: "Education"
    },
    {
      id: "past-7",
      title: "Sports Equipment Distribution",
      description: "Provided cricket, volleyball, and athletic equipment to encourage physical education and sports activities among village children.",
      imageUrl: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800&h=500&fit=crop",
      date: "2024-01",
      category: "Community"
    },
    {
      id: "past-8",
      title: "Mathematics Workshop for Teachers",
      description: "Professional development workshop for local teachers focusing on innovative mathematics teaching methodologies and techniques.",
      imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&h=500&fit=crop",
      date: "2023-11",
      category: "Teacher Development"
    },
    {
      id: "past-9",
      title: "School Building Renovation Phase 1",
      description: "Renovated three classrooms including new paint, flooring, and improved ventilation. Created a better learning environment for 120 students.",
      imageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=500&fit=crop",
      date: "2023-09",
      category: "Infrastructure"
    },
    {
      id: "past-10",
      title: "Student Mentorship Program Launch",
      description: "Initiated a mentorship program pairing successful alumni with current students. 40 mentoring relationships established in the first batch.",
      imageUrl: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&h=500&fit=crop",
      date: "2023-07",
      category: "Guidance"
    },
    {
      id: "past-11",
      title: "Annual School Supply Drive",
      description: "Collected and distributed school bags, notebooks, stationery, and uniforms to 100 underprivileged students at the start of the academic year.",
      imageUrl: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=800&h=500&fit=crop",
      date: "2023-05",
      category: "Community Support"
    },
    {
      id: "past-12",
      title: "Digital Literacy Training Program",
      description: "Three-month program teaching basic computer skills and internet safety to students and parents. Over 75 participants completed the course.",
      imageUrl: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&h=500&fit=crop",
      date: "2023-03",
      category: "Education"
    },
    {
      id: "past-13",
      title: "School Garden Initiative",
      description: "Created an educational garden where students learn about agriculture, nutrition, and environmental responsibility through hands-on experience.",
      imageUrl: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=500&fit=crop",
      date: "2023-01",
      category: "Environment"
    },
    {
      id: "past-14",
      title: "Reading Program for Primary Students",
      description: "Established a reading club and donated 500+ books suitable for primary school children. Weekly reading sessions conducted by volunteers.",
      imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=500&fit=crop",
      date: "2022-11",
      category: "Education"
    },
    {
      id: "past-15",
      title: "Community Health & Hygiene Awareness",
      description: "Conducted health awareness sessions and distributed hygiene kits to students. Educated over 200 children about importance of personal hygiene and health.",
      imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop",
      date: "2022-09",
      category: "Health"
    }
  ]
};

// Make data available globally
window.siteData = siteData;
