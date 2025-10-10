// Mock data for Original Media Production & Canada Cafe Podcast

export const mockTeamMembers = [
  {
    id: '1',
    name: 'John Abdelnour',
    role: 'Founder/Art Director',
    bio: 'Founder and Art Director with 8+ years of experience in creative direction, visual storytelling, and brand development.',
    image: 'https://customer-assets.emergentagent.com/job_dark-media-hub-1/artifacts/rxj0dsdc_John%20Abdelnour.jpg'
  },
  {
    id: '2',
    name: 'Amr Abdelwaheb',
    role: 'Media Director/Journalist',
    bio: 'Media Director and Journalist with 15+ years of experience in journalism, content creation, and media production.',
    image: 'https://customer-assets.emergentagent.com/job_dark-media-hub-1/artifacts/hk43jm6i_Amr%20Abdelwaheb.jpg'
  }
];

export const mockCreations = [
  {
    id: '1',
    title: 'Corporate Brand Documentary',
    category: 'Documentary',
    description: 'A compelling 30-minute documentary showcasing the evolution of a Fortune 500 company.',
    thumbnail: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800&h=600&fit=crop',
    videoUrl: 'https://example.com/video1',
    duration: '30:00',
    year: '2024'
  },
  {
    id: '2',
    title: 'Music Video - Rising Star',
    category: 'Music Video',
    description: 'High-energy music video featuring cinematic visuals and creative storytelling.',
    thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop',
    videoUrl: 'https://example.com/video2',
    duration: '4:30',
    year: '2024'
  },
  {
    id: '3',
    title: 'Tech Product Launch',
    category: 'Commercial',
    description: 'Dynamic commercial highlighting innovative technology with sleek production design.',
    thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop',
    videoUrl: 'https://example.com/video3',
    duration: '2:15',
    year: '2024'
  },
  {
    id: '4',
    title: 'Environmental Awareness Campaign',
    category: 'Documentary',
    description: 'Powerful documentary series exploring climate change and sustainability initiatives.',
    thumbnail: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&h=600&fit=crop',
    videoUrl: 'https://example.com/video4',
    duration: '45:00',
    year: '2023'
  },
  {
    id: '5',
    title: 'Fashion Brand Showcase',
    category: 'Commercial',
    description: 'Elegant fashion video combining artistic direction with commercial appeal.',
    thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea8c75e1?w=800&h=600&fit=crop',
    videoUrl: 'https://example.com/video5',
    duration: '3:00',
    year: '2023'
  },
  {
    id: '6',
    title: 'Indie Film Trailer',
    category: 'Film',
    description: 'Gripping trailer for an independent feature film with stunning cinematography.',
    thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&h=600&fit=crop',
    videoUrl: 'https://example.com/video6',
    duration: '2:30',
    year: '2023'
  }
];

export const mockPodcastEpisodes = [
  {
    id: '1',
    title: 'The Future of Canadian Cinema',
    description: 'Join us as we discuss the emerging trends in Canadian film industry with award-winning director Marie Leclair. We explore how technology is reshaping storytelling.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '45:30',
    publishedDate: '2024-01-15',
    thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=800&fit=crop',
    season: 1,
    episode: 12
  },
  {
    id: '2',
    title: 'Podcast Production Secrets',
    description: 'Behind the scenes of creating compelling podcast content. Learn the tools, techniques, and strategies that make podcasts successful.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '38:15',
    publishedDate: '2024-01-08',
    thumbnail: 'https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=800&h=800&fit=crop',
    season: 1,
    episode: 11
  },
  {
    id: '3',
    title: 'Stories from the Set',
    description: 'Veteran cinematographer Tom Bradley shares incredible stories from 30 years of filmmaking, from blockbusters to indie gems.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '52:00',
    publishedDate: '2024-01-01',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=800&fit=crop',
    season: 1,
    episode: 10
  },
  {
    id: '4',
    title: 'The Art of Sound Design',
    description: 'Exploring how sound shapes our emotional connection to visual media with Emmy-nominated sound designer Alex Chen.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: '41:45',
    publishedDate: '2023-12-25',
    thumbnail: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=800&fit=crop',
    season: 1,
    episode: 9
  },
  {
    id: '5',
    title: 'Building Your Media Empire',
    description: 'Entrepreneur Lisa Wong shares her journey from solo creator to running a multi-million dollar media company.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: '49:20',
    publishedDate: '2023-12-18',
    thumbnail: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&h=800&fit=crop',
    season: 1,
    episode: 8
  }
];

export const categories = ['All', 'Documentary', 'Commercial', 'Music Video', 'Film'];\n\nexport const mockBookings = [\n  {\n    id: '1',\n    name: 'Sarah Mitchell',\n    email: 'sarah.mitchell@email.com',\n    phone: '+1 (416) 555-0123',\n    service: 'Documentary Production',\n    date: '2025-01-15',\n    time: '10:00 AM',\n    message: 'Looking to create a documentary about Toronto\\'s urban development. Budget around $50,000. Timeline: 6 months.',\n    status: 'pending'\n  },\n  {\n    id: '2',\n    name: 'Michael Chen',\n    email: 'mchen@business.com',\n    phone: '+1 (604) 555-0198',\n    service: 'Commercial Video',\n    date: '2025-01-18',\n    time: '2:00 PM',\n    message: 'Need a 30-second commercial for tech startup. Fast turnaround needed - 2 weeks.',\n    status: 'confirmed'\n  },\n  {\n    id: '3',\n    name: 'Emily Rodriguez',\n    email: 'emily.r@musiclabel.com',\n    phone: '+1 (514) 555-0234',\n    service: 'Music Video Production',\n    date: '2025-01-20',\n    time: '11:00 AM',\n    message: 'Music video for emerging artist. Creative concept ready. Budget: $25,000.',\n    status: 'confirmed'\n  },\n  {\n    id: '4',\n    name: 'David Thompson',\n    email: 'dthompson@podcast.ca',\n    phone: '+1 (431) 555-0167',\n    service: 'Podcast Recording',\n    date: '2025-01-22',\n    time: '9:00 AM',\n    message: 'Weekly podcast recording sessions for business show. Need long-term partnership.',\n    status: 'completed'\n  },\n  {\n    id: '5',\n    name: 'Jennifer Lee',\n    email: 'jlee@corporate.com',\n    phone: '+1 (403) 555-0145',\n    service: 'Corporate Video',\n    date: '2025-01-25',\n    time: '3:00 PM',\n    message: 'Annual corporate video for internal communications. 5-7 minutes length.',\n    status: 'pending'\n  },\n  {\n    id: '6',\n    name: 'Robert Kim',\n    email: 'rkim@events.com',\n    phone: '+1 (647) 555-0189',\n    service: 'Event Coverage',\n    date: '2025-02-01',\n    time: '1:00 PM',\n    message: 'Wedding coverage - full day event. Need cinematographer and photographer.',\n    status: 'pending'\n  },\n  {\n    id: '7',\n    name: 'Amanda Foster',\n    email: 'amanda.foster@agency.com',\n    phone: '+1 (778) 555-0223',\n    service: 'Post-Production Services',\n    date: '2025-01-12',\n    time: '4:00 PM',\n    message: 'Need color grading and sound design for existing footage. 45 minutes of content.',\n    status: 'completed'\n  }\n];
