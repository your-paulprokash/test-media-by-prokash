import { 
  Zap, TrendingUp, MonitorPlay, Film, Users, Clock, 
  Mic, Gamepad2, Camera, Cpu, Smartphone 
} from 'lucide-react';
import { Project, Service, Testimonial, FaqItem, GrowthFactor, Creator, LegalPolicy } from './types';

export const SITE_CONFIG = {
  // =========================================
  // GENERAL IDENTITY
  // =========================================
  name: "Test Media",
  logoText: "Test Media",
  email: "contact@testmedia.com",
  
  // =========================================
  // NAVIGATION
  // =========================================
  navLinks: [
    { name: 'Services', href: '#services' },
    { name: 'Method', href: '#method' },
    { name: 'Projects', href: '#projects' },
    { name: 'Testimonials', href: '#testimonials' },
  ],

  // =========================================
  // SOCIAL MEDIA
  // =========================================
  socials: {
    twitter: "https://twitter.com",
    instagram: "https://instagram.com", 
    facebook: "https://facebook.com",  
    email: "mailto:contact@testmedia.com"
  },

  // =========================================
  // HERO SECTION
  // =========================================
  hero: {
    badge: "Trusted by Elite Creators",
    headlineLine1: "We Edit.",
    headlineHighlight: "You Go Viral.",
    description: "Test Media is the secret weapon behind the fastest-growing channels. Stop wrestling with Premiere Pro. Start focusing on content.",
    primaryCta: "Start Your Project",
    secondaryCta: "Watch Showreel"
  },

  // =========================================
  // CLIENTS / CREATORS (Trusted By)
  // =========================================
  creators: [
    {
      id: '1',
      name: 'TanqR',
      followers: '4.7M Subs',
      imageUrl: 'https://yt3.googleusercontent.com/ytc/AIdro_nroVvwtUqkQbxr22X8bpy06QeirDqlvMC8zEave3fWaIA=s160-c-k-c0x00ffffff-no-rj',
      url: 'https://youtube.com/@TanqR'
    },
    {
      id: '2',
      name: 'Nico',
      followers: '4.6M Subs',
      imageUrl: 'https://yt3.googleusercontent.com/WVDtHBinInvTAcQnqu2mtrQu3wrqwewEH1QEuv0RInHn3RUjzOqquu3GUnXCzh5BiDdfJJ1i-_I=s160-c-k-c0x00ffffff-no-rj',
      url: 'https://youtube.com/@nicovald'
    },
    {
      id: '3',
      name: 'Ayman Sadiq',
      followers: '2.4M Subs',
      imageUrl: 'https://yt3.googleusercontent.com/NtAHSyzlrYdBt_Mpbr5UeV3Vs2OMEseNRB6VdCufotcWIOfC2842LlfsshCpYyO3J0HoZ0gw=s160-c-k-c0x00ffffff-no-rj',
      url: 'https://youtube.com/@aymansadiq'
    },
    {
      id: '4',
      name: 'ZoeTheNoob',
      followers: '2M Subs',
      imageUrl: 'https://yt3.googleusercontent.com/mmECXuowAvWAyB15QuaoWyrFx78GnEfzNGPo8KEpwG6K0Y2kUsuczzMXiMbA3RdZfbtKlYu-=s160-c-k-c0x00ffffff-no-rj',
      url: 'https://youtube.com/@ZoeTheNoob'
    },
    {
      id: '5',
      name: 'HyperCookiie',
      followers: '1.7M Subs',
      imageUrl: 'https://yt3.googleusercontent.com/Zmztdv0XrI_3UPRxxSzSlnHmbx7I7SxAJGrADmAp8bhYtJ9yBU5B-y-Hu9LDOn-ydvmIEbe6B6U=s160-c-k-c0x00ffffff-no-rj',
      url: 'https://youtube.com/@HyperCookiie'
    },
    {
      id: '6',
      name: 'Eves',
      followers: '1.2M Subs',
      imageUrl: 'https://yt3.googleusercontent.com/9_PokhtOjOZqzfLzhW2spwn4QWCVWT59k_N2Ua4OEGUA-l_XBnueXAewBvy-sY_x_GzyL0u2wA=s160-c-k-c0x00ffffff-no-rj',
      url: 'https://youtube.com/@Eves'
    },
    {
      id: '7',
      name: 'Jooonah',
      followers: '100K Subs',
      imageUrl: 'https://yt3.googleusercontent.com/3L5YBKzzjM3t_fEPcsJ7umkCNoQkWkUFw9piOEJDgHUV0KenVDe8JJyOzTEf_UZWILSDtVtKNUw=s160-c-k-c0x00ffffff-no-rj',
      url: 'https://youtube.com/@Jooonah'
    },
    {
      id: '8',
      name: 'Amin On Pc',
      followers: '500K Subs',
      imageUrl: 'https://yt3.googleusercontent.com/vJsPkq8DJpj8d4P-jF4vYkILbDhwl_c5kGYuP1q7fvlNJYh1b9mOKLWWJrooc-4dwQo_GOP0Fg=s160-c-k-c0x00ffffff-no-rj',
      url: 'https://youtube.com/@AminOnPc'
    }
  ] as Creator[],

  // =========================================
  // STATS (Displayed below creators)
  // =========================================
  stats: [
    { label: 'Videos Edited', value: '5,000+', icon: Film },
    { label: 'Client Views', value: '100M+', icon: Users },
    { label: 'Hours Saved', value: '25,000+', icon: Clock },
  ],

  // =========================================
  // SERVICES / SPECIALIZATIONS
  // =========================================
  services: [
    {
      id: '1',
      title: 'Talking Head Videos',
      description: 'Clean, professional editing for thought leaders and educators. We keep the audience engaged with dynamic b-roll and text.',
      icon: Users,
      features: ['Pattern Interrupts', 'B-Roll Sourcing', 'Clean Audio', 'Motion Graphics']
    },
    {
      id: '2',
      title: 'Automated Videos',
      description: 'High-volume production for faceless channels. We handle stock footage, voiceovers, and assembly for scalable growth.',
      icon: Cpu,
      features: ['Stock Footage', 'AI/Human VO', 'Script Visualization', 'Batch Delivery']
    },
    {
      id: '3',
      title: 'Podcast Editing',
      description: 'Full episode production including multi-cam syncing, audio mastering, and creating viral social clips from the best moments.',
      icon: Mic,
      features: ['Multi-Cam Sync', 'Audio Mastering', 'Social Cut-downs', 'Show Notes']
    },
    {
      id: '4',
      title: 'Gaming Videos',
      description: 'High-energy editing for streamers and gamers. Funny moments, memes, sound effects, and fast-paced storytelling.',
      icon: Gamepad2,
      features: ['Meme Integration', 'SFX Design', 'Subtitle Animation', 'Highlights']
    },
    {
      id: '5',
      title: 'Vlogs & Lifestyle',
      description: 'Cinematic storytelling that captures the vibe. We focus on pacing, music selection, and color grading to tell your story.',
      icon: Camera,
      features: ['Narrative Flow', 'Music Sync', 'Color Grading', 'Travel Effects']
    },
    {
      id: '6',
      title: 'Shorts & More',
      description: 'Vertical content for TikTok, Reels, and Shorts. Plus ad creatives, course content, and any other video needs.',
      icon: Smartphone,
      features: ['Viral Hooks', 'Dynamic Captions', 'Trend Adaptation', 'Custom Requests']
    }
  ] as Service[],

  // =========================================
  // FEATURED PROJECTS (Home Page)
  // =========================================
  featuredProjects: [
    {
      id: '1',
      title: '$456,000 Squid Game In Real Life!',
      category: 'YouTube Long-form',
      orientation: 'horizontal',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/0e3GPea1Tyg?si=D60hb0sECTf8FqhQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
      id: 's1',
      title: 'Giving iPhones Instead Of Candy on Halloween',
      category: 'Shorts',
      orientation: 'vertical',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/YlvcFJOE-OE?si=7CnTnCSqo1-cJJfu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
      id: '2',
      title: '$456,000 Squid Game In Real Life!',
      category: 'YouTube Long-form',
      orientation: 'horizontal',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/0e3GPea1Tyg?si=D60hb0sECTf8FqhQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
      id: 's2',
      title: 'Giving iPhones Instead Of Candy on Halloween',
      category: 'Shorts',
      orientation: 'vertical',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/YlvcFJOE-OE?si=7CnTnCSqo1-cJJfu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    }
  ] as Project[],

  // =========================================
  // ALL PROJECTS (Portfolio Page)
  // =========================================
  allProjects: [
    {
      id: '1',
      title: '$456,000 Squid Game In Real Life!',
      category: 'YouTube Long-form',
      orientation: 'horizontal',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/0e3GPea1Tyg?si=D60hb0sECTf8FqhQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
      id: 's1',
      title: 'Giving iPhones Instead Of Candy on Halloween',
      category: 'Shorts',
      orientation: 'vertical',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/YlvcFJOE-OE?si=7CnTnCSqo1-cJJfu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
      id: '2',
      title: '$456,000 Squid Game In Real Life!',
      category: 'YouTube Long-form',
      orientation: 'horizontal',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/0e3GPea1Tyg?si=D60hb0sECTf8FqhQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
      id: 's2',
      title: 'Giving iPhones Instead Of Candy on Halloween',
      category: 'Shorts',
      orientation: 'vertical',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/YlvcFJOE-OE?si=7CnTnCSqo1-cJJfu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
      id: '3',
      title: '$456,000 Squid Game In Real Life!',
      category: 'YouTube Long-form',
      orientation: 'horizontal',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/0e3GPea1Tyg?si=D60hb0sECTf8FqhQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
      id: 's3',
      title: 'Giving iPhones Instead Of Candy on Halloween',
      category: 'Shorts',
      orientation: 'vertical',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/YlvcFJOE-OE?si=7CnTnCSqo1-cJJfu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
      id: '4',
      title: '$456,000 Squid Game In Real Life!',
      category: 'YouTube Long-form',
      orientation: 'horizontal',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/0e3GPea1Tyg?si=D60hb0sECTf8FqhQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
     {
      id: 's4',
      title: 'Giving iPhones Instead Of Candy on Halloween',
      category: 'Shorts',
      orientation: 'vertical',
      videoUrl: '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/YlvcFJOE-OE?si=7CnTnCSqo1-cJJfu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    }
  ] as Project[],

  // =========================================
  // GROWTH FACTORS / METHODOLOGY
  // =========================================
  growthFactors: [
    {
      id: '1',
      title: 'The Hook',
      description: 'The first 3 seconds determine 80% of your video\'s success. We engineer hooks that stop the scroll immediately.',
      icon: Zap
    },
    {
      id: '2',
      title: 'Visual Pacing',
      description: 'We align cuts with cognitive load, ensuring the viewer is stimulated but not overwhelmed, increasing AVD (Average View Duration).',
      icon: MonitorPlay
    },
    {
      id: '3',
      title: 'Audio Immersion',
      description: 'Sound is 50% of the experience. Our sound design builds tension and emotion that visuals alone cannot achieve.',
      icon: TrendingUp
    }
  ] as GrowthFactor[],

  // =========================================
  // TESTIMONIALS
  // =========================================
  testimonials: [
    {
      id: '1',
      name: 'Sarah Jenkins',
      role: 'Lifestyle Creator (500K Subs)',
      content: "Test Media completely changed my workflow. I just film, upload, and they handle the magic. My views doubled in 2 months.",
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200'
    },
    {
      id: '2',
      name: 'Marcus Thorne',
      role: 'Tech Reviewer',
      content: "The attention to detail in sound design is unmatched. They don't just edit; they understand the algorithm.",
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200'
    },
    {
      id: '3',
      name: 'Elena Rodriguez',
      role: 'Course Creator',
      content: "Professional, fast, and creative. They turned my boring lecture videos into engaging masterclasses.",
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200'
    },
    {
      id: '4',
      name: 'Jason Wu',
      role: 'Gaming Streamer',
      content: "The turnaround time for my shorts is insane. They get the memes, the pacing, everything. Highly recommend.",
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200'
    }
  ] as Testimonial[],

  // =========================================
  // FAQ
  // =========================================
  faqs: [
    {
      id: '1',
      question: 'What is your typical turnaround time?',
      answer: 'For short-form content (Reels/TikToks), we typically deliver within 24-48 hours. For standard YouTube videos (8-15 mins), our turnaround is 3-4 business days. Complex documentaries may take longer.'
    },
    {
      id: '2',
      question: 'How do I send my footage?',
      answer: 'We provide a dedicated secure upload portal. You can also use Google Drive, Dropbox, or Frame.io if you prefer. We make the hand-off process seamless.'
    },
    {
      id: '3',
      question: 'Do you offer revisions?',
      answer: 'Yes! All packages include up to 2 rounds of revisions. We want to ensure the final product aligns perfectly with your vision.'
    },
    {
      id: '4',
      question: 'Can you help with thumbnail design?',
      answer: 'Absolutely. We have a dedicated graphic design team that creates high-CTR thumbnails as an add-on or part of our premium packages.'
    },
    {
      id: '5',
      question: 'Do you use AI in your workflow?',
      answer: 'We leverage AI for transcription, rough cuts, and audio enhancement to speed up the process, but the creative storytelling and final polish are always 100% human-crafted.'
    }
  ] as FaqItem[],

  // =========================================
  // FOOTER
  // =========================================
  footer: {
    ctaHeadline: "Ready to scale your content to the moon?",
    ctaSubheadline: "Join the creators who are dominating their niche with Test Media.",
    ctaButton: "Schedule Strategy Call",
    bookingUrl: "https://twitter.com", // URL for the 'Schedule Strategy Call' button
    companyDescription: "Premium video editing agency tailored for high-growth content creators. We turn raw footage into digital assets."
  },

  // =========================================
  // LEGAL
  // =========================================
  legal: {
    privacyPolicy: {
      lastUpdated: new Date().toLocaleDateString(),
      intro: "At Test Media, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.",
      sections: [
        {
          title: "1. Information We Collect",
          content: "We collect information you provide directly to us, such as when you fill out a contact form, schedule a call, or communicate with us. This may include your name, email address, and project details."
        },
        {
          title: "2. How We Use Your Information",
          content: "We use the information we collect to provide, maintain, and improve our services, communicate with you, and comply with legal obligations."
        },
        {
          title: "3. Information Sharing",
          content: "We do not sell your personal information. We may share your information with third-party service providers who assist us in our operations, subject to confidentiality agreements."
        },
        {
          title: "4. Data Security",
          content: "We implement reasonable security measures to protect your information. However, no method of transmission over the internet is 100% secure."
        },
        {
          title: "5. Contact Us",
          content: "If you have any questions about this Privacy Policy, please contact us."
        }
      ]
    } as LegalPolicy,
    termsOfService: {
      lastUpdated: new Date().toLocaleDateString(),
      intro: "Welcome to Test Media. By accessing or using our website and services, you agree to be bound by these Terms of Service.",
      sections: [
        {
          title: "1. Services",
          content: "Test Media provides video editing and content strategy services. Specific deliverables and timelines will be agreed upon in a separate service agreement."
        },
        {
          title: "2. Intellectual Property",
          content: "Unless otherwise agreed, you retain ownership of your raw footage. Upon full payment, you grant Test Media a license to display the final work in our portfolio, while you retain ownership of the final delivered content."
        },
        {
          title: "3. Payments",
          content: "Payment terms are outlined in individual project invoices. We reserve the right to suspend services for late payments."
        },
        {
          title: "4. Limitation of Liability",
          content: "Test Media shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services."
        },
        {
          title: "5. Changes to Terms",
          content: "We reserve the right to modify these terms at any time. Continued use of our services constitutes acceptance of the new terms."
        }
      ]
    } as LegalPolicy
  }
};