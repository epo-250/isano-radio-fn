// Mock data for Isano Radio with relationships between team members and programs

export interface SocialLinks {
  facebook?: string;
  x?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
}

export interface TeamMember {
  id: string;
  slug: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: string;
  category: 'presenter' | 'management' | 'technical';
  bio: string;
  image: string;
  additionalImages?: string[];
  email: string;
  phone: string;
  social: SocialLinks;
  specialties: string[];
  experience: string;
  education: string;
  programs: string[]; // Array of program IDs this member is associated with
  joinDate: string;
  isActive: boolean;
}

export interface Program {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  bannerImage: string;
  highlightImages: string[];
  schedule: {
    days: string[];
    time: string;
    timezone: string;
  };
  category: 'music' | 'news' | 'talk' | 'sports' | 'entertainment' | 'community';
  presenters: string[]; // Array of team member IDs
  tags: string[];
  isLive: boolean;
  isActive: boolean;
  // Whether this program should appear on the All Shows page
  isShow?: boolean;
  // Short tagline/slogan used by hero and listings
  tagline?: string;
  createdAt: string;
  updatedAt: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "tm-001",
    slug: "lisa-rodriguez",
    firstName: "Lisa",
    lastName: "Rodriguez",
    fullName: "Lisa Rodriguez",
    role: "Station Manager & Morning Show Host",
    category: "presenter",
    bio: "Lisa brings over 15 years of radio experience and a passion for connecting with the community through music and conversation. She's known for her warm personality and ability to make listeners feel like family.",
    image: "/images/lisa.png",
    additionalImages: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face"
    ],
    email: "lisa@isanoradio.com",
    phone: "(+250) 123-4567",
    social: {
      facebook: "https://facebook.com/lisarodriguez",
      x: "https://twitter.com/lisarodriguez",
      instagram: "https://instagram.com/lisarodriguez",
      linkedin: "https://linkedin.com/in/lisarodriguez",
      youtube: "https://youtube.com/@lisarodriguez"
    },
    specialties: ["Morning Shows", "Community Outreach", "Music Programming", "Interview Skills"],
    experience: "15+ years in radio broadcasting",
    education: "Bachelor's in Communications, University of Media Arts",
    programs: ["prog-001", "prog-005"],
    joinDate: "2018-03-15",
    isActive: true
  },
  {
    id: "tm-002",
    slug: "joy-mignonne",
    firstName: "Joy",
    lastName: "Mignonne",
    fullName: "Joy Mignonne",
    role: "Music Director & Afternoon Host",
    category: "presenter",
    bio: "Joy has an ear for great music and a talent for discovering new artists. She curates our playlists and hosts the popular afternoon drive show, bringing the latest hits and classic favorites.",
    image: "/images/joy.png",
    additionalImages: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face"
    ],
    email: "joy@isanoradio.com",
    phone: "(+250) 123-4568",
    social: {
      facebook: "https://facebook.com/joymignonne",
      x: "https://twitter.com/joymignonne",
      instagram: "https://instagram.com/joymignonne",
      linkedin: "https://linkedin.com/in/joymignonne"
    },
    specialties: ["Music Curation", "Artist Relations", "Live Events", "Playlist Management"],
    experience: "12+ years in music industry",
    education: "Music Business Degree, State University",
    programs: ["prog-002", "prog-006"],
    joinDate: "2019-06-10",
    isActive: true
  },
  {
    id: "tm-003",
    slug: "jado-max",
    firstName: "MAX",
    lastName: "Jado",
    fullName: "Jado MAX",
    role: "News Director & Evening Host",
    category: "presenter",
    bio: "Jado keeps our community informed with the latest local news, weather, and community updates during the evening hours. His deep voice and authoritative delivery make him a trusted source for information.",
    image: "/images/max.png",
    email: "jado@isanoradio.com",
    phone: "(+250) 123-4569",
    social: {
      facebook: "https://facebook.com/jamesthompson",
      x: "https://twitter.com/jamesthompson",
      linkedin: "https://linkedin.com/in/jamesthompson"
    },
    specialties: ["News Broadcasting", "Weather Reporting", "Community News", "Investigative Journalism"],
    experience: "10+ years in journalism",
    education: "Journalism Degree, City College",
    programs: ["prog-003", "prog-007"],
    joinDate: "2020-01-20",
    isActive: true
  },
  {
    id: "tm-004",
    slug: "william-kadu",
    firstName: "William",
    lastName: "Kadu",
    fullName: "William Kadu",
    role: "Evening Host & Community Coordinator",
    category: "presenter",
    bio: "William brings warmth and community spirit to the evening hours, hosting shows that celebrate local culture and events. He's the heart of our community programming.",
    image: "/images/william.png",
    additionalImages: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face"
    ],
    email: "william@isanoradio.com",
    phone: "(+250) 123-4570",
    social: {
      facebook: "https://facebook.com/sarahjohnson",
      instagram: "https://instagram.com/sarahjohnson",
      youtube: "https://youtube.com/@sarahjohnson"
    },
    specialties: ["Community Events", "Cultural Programming", "Evening Shows", "Event Coordination"],
    experience: "8+ years in community radio",
    education: "Communications Degree, Community College",
    programs: ["prog-004", "prog-008"],
    joinDate: "2021-03-12",
    isActive: true
  },
  {
    id: "tm-005",
    slug: "david-kim",
    firstName: "David",
    lastName: "Kim",
    fullName: "David Kim",
    role: "Late Night Host & Music Specialist",
    category: "presenter",
    bio: "David takes over the late night hours with smooth jazz, R&B, and soul music, creating the perfect atmosphere for late-night listeners. His show is a favorite among night owls.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
    email: "david@isanoradio.com",
    phone: "(+250) 123-4571",
    social: {
      facebook: "https://facebook.com/davidkim",
      x: "https://twitter.com/davidkim",
      instagram: "https://instagram.com/davidkim",
      linkedin: "https://linkedin.com/in/davidkim"
    },
    specialties: ["Jazz & R&B", "Late Night Programming", "Music History", "Smooth Jazz"],
    experience: "6+ years in music radio",
    education: "Music Theory Degree, Conservatory of Music",
    programs: ["prog-009"],
    joinDate: "2022-08-05",
    isActive: true
  },
  {
    id: "tm-006",
    slug: "emma-wilson",
    firstName: "Emma",
    lastName: "Wilson",
    fullName: "Emma Wilson",
    role: "Weekend Host & Special Events Coordinator",
    category: "presenter",
    bio: "Emma brings energy and excitement to weekend programming, hosting special events and featuring local talent showcases. She's our go-to person for weekend entertainment.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop&crop=face",
    email: "emma@isanoradio.com",
    phone: "(+250) 123-4572",
    social: {
      facebook: "https://facebook.com/emmawilson",
      x: "https://twitter.com/emmawilson",
      instagram: "https://instagram.com/emmawilson",
      youtube: "https://youtube.com/@emmawilson"
    },
    specialties: ["Weekend Programming", "Event Coordination", "Local Talent", "Entertainment"],
    experience: "5+ years in event and radio production",
    education: "Event Management Degree, Business School",
    programs: ["prog-010", "prog-011"],
    joinDate: "2023-01-15",
    isActive: true
  },
  {
    id: "tm-007",
    slug: "maria-garcia",
    firstName: "Maria",
    lastName: "Garcia",
    fullName: "Maria Garcia",
    role: "General Manager",
    category: "management",
    bio: "Maria oversees all station operations, ensuring smooth day-to-day functioning and strategic growth. She brings 20+ years of media management experience.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
    email: "maria@isanoradio.com",
    phone: "(+250) 123-4573",
    social: {
      linkedin: "https://linkedin.com/in/mariagarcia",
      x: "https://twitter.com/mariagarcia"
    },
    specialties: ["Station Management", "Strategic Planning", "Team Leadership", "Business Development"],
    experience: "20+ years in media management",
    education: "MBA, Media Management, Business University",
    programs: [],
    joinDate: "2017-09-01",
    isActive: true
  },
  {
    id: "tm-008",
    slug: "robert-martinez",
    firstName: "Robert",
    lastName: "Martinez",
    fullName: "Robert Martinez",
    role: "Program Director",
    category: "management",
    bio: "Robert manages programming strategy and content development, ensuring we deliver the best possible experience for our listeners.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
    email: "robert@isanoradio.com",
    phone: "(+250) 123-4574",
    social: {
      linkedin: "https://linkedin.com/in/robertmartinez"
    },
    specialties: ["Programming Strategy", "Content Development", "Audience Research", "Quality Control"],
    experience: "12+ years in programming",
    education: "Media Studies Degree, University of Broadcasting",
    programs: [],
    joinDate: "2019-02-14",
    isActive: true
  },
  {
    id: "tm-009",
    slug: "alex-wong",
    firstName: "Alex",
    lastName: "Wong",
    fullName: "Alex Wong",
    role: "Chief Engineer",
    category: "technical",
    bio: "Alex ensures our technical infrastructure runs smoothly, maintaining broadcast quality and implementing new technologies.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    email: "alex@isanoradio.com",
    phone: "(+250) 123-4575",
    social: {
      linkedin: "https://linkedin.com/in/alexwong"
    },
    specialties: ["Broadcast Engineering", "Technical Infrastructure", "Equipment Maintenance", "Digital Broadcasting"],
    experience: "15+ years in broadcast engineering",
    education: "Electrical Engineering Degree, Technical Institute",
    programs: [],
    joinDate: "2018-05-20",
    isActive: true
  },
  {
    id: "tm-010",
    slug: "jessica-brown",
    firstName: "Jessica",
    lastName: "Brown",
    fullName: "Jessica Brown",
    role: "Production Manager",
    category: "technical",
    bio: "Jessica manages all production aspects, from recording to post-production, ensuring high-quality audio output.",
    image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face",
    email: "jessica@isanoradio.com",
    phone: "(+250) 123-4576",
    social: {
      facebook: "https://facebook.com/jessicabrown",
      linkedin: "https://linkedin.com/in/jessicabrown"
    },
    specialties: ["Audio Production", "Post-Production", "Sound Engineering", "Quality Control"],
    experience: "8+ years in audio production",
    education: "Audio Engineering Degree, Music Institute",
    programs: [],
    joinDate: "2020-11-08",
    isActive: true
  }
];

export const programs: Program[] = [
  {
    id: "prog-001",
    slug: "morning-drive",
    title: "Morning Drive with Lisa Rodriguez",
    description: "Start your day with Lisa's warm personality, great music, and community updates.",
    longDescription: "Join Lisa Rodriguez every weekday morning for the perfect start to your day. Morning Drive features the latest hits, classic favorites, weather updates, traffic reports, and community news. Lisa's warm personality and engaging conversation make listeners feel like they're starting their day with a friend. The show includes regular segments like 'Community Spotlight', 'Weather Watch', and 'Traffic Update' to keep you informed and entertained.",
    bannerImage: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      time: "6:00 AM - 10:00 AM",
      timezone: "CAT"
    },
    category: "music",
    presenters: ["tm-001"],
    tags: ["morning", "music", "news", "community"],
    tagline: "Wake up with great music and community vibes",
    isLive: true,
    isActive: true,
    isShow: true,
    createdAt: "2018-03-15",
    updatedAt: "2024-01-15"
  },
  {
    id: "prog-002",
    slug: "midday-mix",
    title: "Midday Mix with Joy",
    description: "The perfect soundtrack for your workday with the latest hits and classic favorites.",
    longDescription: "Joy Mignonne takes over the midday hours with her expertly curated playlist of the latest hits and timeless classics. Midday Mix is designed to keep you energized and focused during your workday. Joy's deep knowledge of music and her ability to discover new artists makes every show a musical journey. The program includes regular features like 'New Music Monday', 'Throwback Thursday', and 'Artist Spotlight'.",
    bannerImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      time: "10:00 AM - 2:00 PM",
      timezone: "CAT"
    },
    category: "music",
    presenters: ["tm-002"],
    tags: ["midday", "music", "hits", "classics"],
    tagline: "Your workday soundtrack",
    isLive: true,
    isActive: true,
    isShow: true,
    createdAt: "2019-06-10",
    updatedAt: "2024-01-15"
  },
  {
    id: "prog-003",
    slug: "urban-sport",
    title: "Urban Sport",
    description: "Stay informed with the latest news, weather, and community updates during your commute.",
    longDescription: "James Thompson keeps you informed during your afternoon commute with comprehensive news coverage, weather updates, and community stories. Afternoon Drive combines the latest local and national news with traffic updates to help you navigate your journey home. James's authoritative voice and journalistic integrity make him a trusted source for information. The show includes regular segments like 'News at the Top of the Hour', 'Weather Watch', and 'Community Calendar'.",
    bannerImage: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1586339949216-35c9252d6678?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1576319155264-99536e0be1ee?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      time: "2:00 PM - 6:00 PM",
      timezone: "CAT"
    },
    category: "news",
    presenters: ["tm-004", "tm-003"],
    tags: ["afternoon", "news", "weather", "traffic"],
    tagline: "News that moves with you",
    isLive: true,
    isActive: true,
    isShow: true,
    createdAt: "2020-01-20",
    updatedAt: "2024-01-15"
  },
  {
    id: "prog-004",
    slug: "evening-vibes",
    title: "Evening Vibes with Sarah Johnson",
    description: "Unwind with Sarah's soothing voice and carefully selected evening music.",
    longDescription: "Sarah Johnson creates the perfect evening atmosphere with her soothing voice and carefully curated playlist. Evening Vibes is designed to help you unwind after a long day, featuring smooth jazz, acoustic music, and relaxing tunes. Sarah's warm personality and community focus make the show feel like a conversation with a friend. The program includes features like 'Sunset Serenade', 'Community Spotlight', and 'Evening Reflections'.",
    bannerImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      time: "6:00 PM - 10:00 PM",
      timezone: "CAT"
    },
    category: "music",
    presenters: ["tm-004"],
    tags: ["evening", "relaxing", "jazz", "community"],
    tagline: "Unwind with evening vibes",
    isLive: true,
    isActive: true,
    isShow: true,
    createdAt: "2021-03-12",
    updatedAt: "2024-01-15"
  },
  {
    id: "prog-005",
    slug: "weekend-wakeup",
    title: "Weekend Wakeup with Joy and Lisa",
    description: "Start your weekend right with Joy and Lisa's special weekend programming.",
    longDescription: "Joy Mignonne and Lisa Rodriguez bring their signature warmth to weekend mornings with special programming designed for weekend listeners. Weekend Wakeup features longer music sets, special guest interviews, and community events coverage. The relaxed weekend atmosphere allows for deeper conversations and more extensive music exploration. Regular features include 'Weekend Brunch Music', 'Community Events Calendar', and 'Listener Requests'.",
    bannerImage: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Saturday", "Sunday"],
      time: "7:00 AM - 11:00 AM",
      timezone: "CAT"
    },
    category: "music",
    presenters: ["tm-001", "tm-002"],
    tags: ["weekend", "morning", "music", "community"],
    tagline: "Start your weekend right",
    isLive: true,
    isActive: true,
    isShow: true,
    createdAt: "2018-03-15",
    updatedAt: "2024-01-15"
  },
  {
    id: "prog-006",
    slug: "saturday-sounds",
    title: "Saturday Sounds with Mike Chen",
    description: "Mike's special Saturday music programming featuring extended sets and deep cuts.",
    longDescription: "Mike Chen takes Saturday afternoons to explore music in depth with extended sets, deep cuts, and special themed programming. Saturday Sounds is perfect for music lovers who want to discover new artists and rediscover forgotten gems. The show includes features like 'Album Spotlight', 'Artist Deep Dive', and 'Music History Moments'. Mike's expertise and passion for music shine through in every segment.",
    bannerImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Saturday"],
      time: "2:00 PM - 6:00 PM",
      timezone: "CAT"
    },
    category: "music",
    presenters: ["tm-002"],
    tags: ["saturday", "music", "deep-cuts", "discovery"],
    tagline: "Deep cuts and discoveries",
    isLive: true,
    isActive: true,
    isShow: true,
    createdAt: "2019-06-10",
    updatedAt: "2024-01-15"
  },
  {
    id: "prog-007",
    slug: "sunday-news",
    title: "Sunday News Roundup with James Thompson",
    description: "Comprehensive news coverage and analysis for your Sunday morning.",
    longDescription: "James Thompson provides comprehensive news coverage and analysis every Sunday morning. Sunday News Roundup goes beyond the headlines to provide context, analysis, and in-depth coverage of the week's most important stories. The show includes interviews with newsmakers, expert analysis, and community perspectives. Regular features include 'Week in Review', 'Looking Ahead', and 'Community Voices'.",
    bannerImage: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1586339949216-35c9252d6678?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Sunday"],
      time: "8:00 AM - 12:00 PM",
      timezone: "CAT"
    },
    category: "news",
    presenters: ["tm-003"],
    tags: ["sunday", "news", "analysis", "community"],
    tagline: "Your week in review",
    isLive: true,
    isActive: true,
    isShow: true,
    createdAt: "2020-01-20",
    updatedAt: "2024-01-15"
  },
  {
    id: "prog-008",
    slug: "community-corner",
    title: "Community Corner with Sarah Johnson",
    description: "Celebrating local culture, events, and community stories.",
    longDescription: "Sarah Johnson celebrates the heart of our community with stories, events, and local culture. Community Corner highlights the people, places, and events that make our area special. The show features interviews with local leaders, coverage of community events, and stories about local heroes. Regular segments include 'Local Hero Spotlight', 'Event Calendar', 'Community Success Stories', and 'Cultural Corner'.",
    bannerImage: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Sunday"],
      time: "2:00 PM - 4:00 PM",
      timezone: "CAT"
    },
    category: "community",
    presenters: ["tm-004"],
    tags: ["sunday", "community", "local", "culture"],
    tagline: "Stories from our community",
    isLive: true,
    isActive: true,
    isShow: true,
    createdAt: "2021-03-12",
    updatedAt: "2024-01-15"
  },
  {
    id: "prog-009",
    slug: "late-night-grooves",
    title: "Late Night Grooves with David Kim",
    description: "Smooth jazz, R&B, and soul for the late night hours.",
    longDescription: "David Kim creates the perfect late-night atmosphere with smooth jazz, R&B, and soul music. Late Night Grooves is designed for night owls and those who appreciate sophisticated music during the quiet hours. David's deep knowledge of jazz and soul music history adds educational value to the entertainment. The show includes features like 'Jazz History Moment', 'Smooth Soul Selection', and 'Late Night Requests'.",
    bannerImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      time: "10:00 PM - 2:00 AM",
      timezone: "CAT"
    },
    category: "music",
    presenters: ["tm-005"],
    tags: ["late-night", "jazz", "r&b", "soul"],
    tagline: "Smooth sounds for late nights",
    isLive: true,
    isActive: true,
    isShow: false,
    createdAt: "2022-08-05",
    updatedAt: "2024-01-15"
  },
  {
    id: "prog-010",
    slug: "weekend-entertainment",
    title: "Weekend Entertainment with Emma Wilson",
    description: "Entertainment news, celebrity interviews, and pop culture updates.",
    longDescription: "Emma Wilson brings the latest in entertainment news, celebrity interviews, and pop culture updates every weekend. Weekend Entertainment is your go-to source for what's happening in the world of entertainment. The show features interviews with celebrities, movie and TV reviews, music industry updates, and behind-the-scenes stories. Regular features include 'Celebrity Spotlight', 'Movie Review', 'Music Industry News', and 'Entertainment Trivia'.",
    bannerImage: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Saturday", "Sunday"],
      time: "12:00 PM - 2:00 PM",
      timezone: "CAT"
    },
    category: "entertainment",
    presenters: ["tm-006"],
    tags: ["weekend", "entertainment", "celebrity", "pop-culture"],
    tagline: "Everything entertainment",
    isLive: true,
    isActive: true,
    isShow: true,
    createdAt: "2023-01-15",
    updatedAt: "2024-01-15"
  },
  {
    id: "prog-011",
    slug: "local-talent-showcase",
    title: "Local Talent Showcase with Emma Wilson",
    description: "Discovering and promoting local artists and performers.",
    longDescription: "Emma Wilson showcases the incredible talent in our community with interviews, performances, and behind-the-scenes looks at local artists. Local Talent Showcase is dedicated to discovering and promoting local musicians, comedians, actors, and other performers. The show features live performances, interviews with local artists, and coverage of local arts events. Regular features include 'Artist of the Week', 'Live Performance', 'Behind the Scenes', and 'Upcoming Local Events'.",
    bannerImage: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop",
    highlightImages: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=300&fit=crop"
    ],
    schedule: {
      days: ["Sunday"],
      time: "6:00 PM - 8:00 PM",
      timezone: "EST"
    },
    category: "community",
    presenters: ["tm-006"],
    tags: ["sunday", "local", "talent", "artists"],
    tagline: "Spotlighting local talent",
    isLive: true,
    isActive: true,
    isShow: true,
    createdAt: "2023-01-15",
    updatedAt: "2024-01-15"
  }
];

// Helper functions to work with the data
export const getTeamMemberById = (id: string): TeamMember | undefined => {
  return teamMembers.find(member => member.id === id);
};

export const getTeamMemberBySlug = (slug: string): TeamMember | undefined => {
  return teamMembers.find(member => member.slug === slug);
};

export const getProgramById = (id: string): Program | undefined => {
  return programs.find(program => program.id === id);
};

export const getProgramBySlug = (slug: string): Program | undefined => {
  return programs.find(program => program.slug === slug);
};

export const getTeamMembersByCategory = (category: TeamMember['category']): TeamMember[] => {
  return teamMembers.filter(member => member.category === category);
};

export const getProgramsByCategory = (category: Program['category']): Program[] => {
  return programs.filter(program => program.category === category);
};

export const getProgramsByPresenter = (presenterId: string): Program[] => {
  return programs.filter(program => program.presenters.includes(presenterId));
};

export const getPresentersForProgram = (programId: string): TeamMember[] => {
  const program = getProgramById(programId);
  if (!program) return [];
  return program.presenters.map(presenterId => getTeamMemberById(presenterId)).filter(Boolean) as TeamMember[];
};

export const getActivePrograms = (): Program[] => {
  return programs.filter(program => program.isActive);
};

export const getLivePrograms = (): Program[] => {
  return programs.filter(program => program.isLive && program.isActive);
};

// Helper function to get current time in Rwanda (CAT)
const getCurrentTimeInRwanda = () => {
  const now = new Date();
  
  // Get the day name in Rwanda
  const day = now.toLocaleDateString('en-US', { 
    weekday: 'long', 
    timeZone: 'Africa/Kigali' 
  });
  
  // Get hours and minutes separately to avoid parsing issues
  const hourNum = parseInt(now.toLocaleString('en-US', { 
    timeZone: 'Africa/Kigali',
    hour: 'numeric',
    hour12: false
  }));
  
  const minuteNum = parseInt(now.toLocaleString('en-US', { 
    timeZone: 'Africa/Kigali',
    minute: 'numeric'
  }));
  
  const timeInMinutes = hourNum * 60 + minuteNum;
  
  // Create a proper Rwanda date object
  const rwandaDate = new Date(now.toLocaleString("en-US", {timeZone: "Africa/Kigali"}));
  
  return {
    date: rwandaDate,
    day: day,
    hour: hourNum,
    minute: minuteNum,
    timeInMinutes: timeInMinutes
  };
};

export const getCurrentProgram = (): Program | null => {
  const rwandaTime = getCurrentTimeInRwanda();
  const currentDay = rwandaTime.day;
  const currentTimeInMinutes = rwandaTime.timeInMinutes;
  
  return programs.find(program => {
    if (!program.isActive || !program.isLive) return false;
    
    const isOnToday = program.schedule.days.includes(currentDay);
    if (!isOnToday) return false;
    
    // Parse time range (e.g., "6:00 AM - 10:00 AM")
    const timeRange = program.schedule.time;
    const [startTime, endTime] = timeRange.split(' - ');
    
    // Convert to minutes for more precise comparison
    const startMinutes = convertTimeToMinutes(startTime);
    const endMinutes = convertTimeToMinutes(endTime);
    
    // Handle overnight shows (e.g., 10:00 PM - 2:00 AM)
    if (endMinutes < startMinutes) {
      return currentTimeInMinutes >= startMinutes || currentTimeInMinutes < endMinutes;
    } else {
      return currentTimeInMinutes >= startMinutes && currentTimeInMinutes < endMinutes;
    }
  }) || null;
};

export const getNextProgram = (): Program | null => {
  const rwandaTime = getCurrentTimeInRwanda();
  const currentDay = rwandaTime.day;
  const currentTimeInMinutes = rwandaTime.timeInMinutes;
  
  // Get all programs for today
  const todaysPrograms = programs.filter(program => {
    if (!program.isActive || !program.isLive) return false;
    return program.schedule.days.includes(currentDay);
  });
  
  // Sort programs by start time
  const sortedPrograms = todaysPrograms.sort((a, b) => {
    const aStart = convertTimeToMinutes(a.schedule.time.split(' - ')[0]);
    const bStart = convertTimeToMinutes(b.schedule.time.split(' - ')[0]);
    return aStart - bStart;
  });
  
  // Find the next program
  for (const program of sortedPrograms) {
    const startMinutes = convertTimeToMinutes(program.schedule.time.split(' - ')[0]);
    if (startMinutes > currentTimeInMinutes) {
      return program;
    }
  }
  
  // If no next program today, return the first program of the next day
  const tomorrow = new Date(rwandaTime.date);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowDay = tomorrow.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'Africa/Kigali' });
  
  const tomorrowsPrograms = programs.filter(program => {
    if (!program.isActive || !program.isLive) return false;
    return program.schedule.days.includes(tomorrowDay);
  });
  
  if (tomorrowsPrograms.length > 0) {
    return tomorrowsPrograms.sort((a, b) => {
      const aStart = convertTimeToMinutes(a.schedule.time.split(' - ')[0]);
      const bStart = convertTimeToMinutes(b.schedule.time.split(' - ')[0]);
      return aStart - bStart;
    })[0];
  }
  
  return null;
};



const convertTimeToMinutes = (timeStr: string): number => {
  const [time, period] = timeStr.split(' ');
  const [hours, minutes] = time.split(':').map(Number);
  
  let totalMinutes = hours * 60 + minutes;
  
  if (period === 'PM' && hours !== 12) {
    totalMinutes += 12 * 60;
  } else if (period === 'AM' && hours === 12) {
    totalMinutes = minutes; // 12 AM = 0 hours
  }
  
  return totalMinutes;
};

export const getTimeUntilNextProgram = (): { hours: number; minutes: number } | null => {
  const nextProgram = getNextProgram();
  if (!nextProgram) return null;
  
  const rwandaTime = getCurrentTimeInRwanda();
  const currentTimeInMinutes = rwandaTime.timeInMinutes;
  const nextStartMinutes = convertTimeToMinutes(nextProgram.schedule.time.split(' - ')[0]);
  
  let timeDiff = nextStartMinutes - currentTimeInMinutes;
  
  // If next program is tomorrow, add 24 hours
  if (timeDiff < 0) {
    timeDiff += 24 * 60;
  }
  
  const hours = Math.floor(timeDiff / 60);
  const minutes = timeDiff % 60;
  
  return { hours, minutes };
};