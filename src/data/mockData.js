// Mock data for development
export const mockInfluencers = [
  {
    influencerId: 1,
    name: "Sarah Johnson",
    socialHandle: "saraheats",
    niches: ["Food", "Lifestyle"],
    followers: 45000,
    engagementRate: 4.2,
    location: "New York, NY",
    recentPerformance: "Recent food brand collaboration achieved 6.2% CTR with 850 conversions",
    contactInfo: "sarah@influencer.com"
  },
  {
    influencerId: 2,
    name: "Mike Chen",
    socialHandle: "mikefit",
    niches: ["Fitness", "Health"],
    followers: 78000,
    engagementRate: 5.8,
    location: "Los Angeles, CA",
    recentPerformance: "Fitness supplement campaign generated $25k in sales with 1200 new leads",
    contactInfo: "mike@influencer.com"
  },
  {
    influencerId: 3,
    name: "Emma Watson",
    socialHandle: "emmastyle",
    niches: ["Fashion", "Beauty"],
    followers: 120000,
    engagementRate: 3.9,
    location: "Miami, FL",
    recentPerformance: "Beauty brand partnership reached 2.1M impressions with 3.2% engagement",
    contactInfo: "emma@influencer.com"
  },
  {
    influencerId: 4,
    name: "David Kim",
    socialHandle: "techwithdave",
    niches: ["Technology", "Gaming"],
    followers: 92000,
    engagementRate: 6.1,
    location: "Austin, TX",
    recentPerformance: "Gaming accessory review video got 180K views and 2.5K comments",
    contactInfo: "david@influencer.com"
  },
  {
    influencerId: 5,
    name: "Lisa Rodriguez",
    socialHandle: "travelwithlia",
    niches: ["Travel", "Adventure"],
    followers: 156000,
    engagementRate: 4.7,
    location: "Denver, CO",
    recentPerformance: "Travel gear sponsorship led to 15% discount code usage among 3K followers",
    contactInfo: "lisa@influencer.com"
  }
]

export const mockCampaigns = [
  {
    campaignId: 1,
    name: "Summer Collection Launch",
    objective: "Brand Awareness",
    status: "Active",
    startDate: "2024-01-15",
    endDate: "2024-02-15",
    budget: 5000,
    spent: 3200,
    impressions: 245000,
    clicks: 8950,
    conversions: 187,
    influencers: ["Sarah Johnson", "Emma Watson"]
  },
  {
    campaignId: 2,
    name: "Protein Powder Promo",
    objective: "Sales",
    status: "Completed",
    startDate: "2024-01-01",
    endDate: "2024-01-31",
    budget: 3000,
    spent: 2850,
    impressions: 189000,
    clicks: 12400,
    conversions: 324,
    influencers: ["Mike Chen"]
  },
  {
    campaignId: 3,
    name: "Tech Gadget Review",
    objective: "Lead Generation",
    status: "Draft",
    startDate: "2024-02-01",
    endDate: "2024-02-28",
    budget: 4500,
    spent: 0,
    impressions: 0,
    clicks: 0,
    conversions: 0,
    influencers: ["David Kim"]
  }
]

export const mockTemplates = [
  {
    templateId: 1,
    name: "Product Launch",
    description: "Perfect for introducing new products to your audience",
    category: "Product Marketing",
    isPremium: false,
    previewImageUrl: "/api/placeholder/300/200",
    content: "🚀 Introducing our latest innovation! Get ready to experience [PRODUCT NAME] like never before. Limited time offer - Use code LAUNCH20 for 20% off! #NewProduct #Innovation"
  },
  {
    templateId: 2,
    name: "Social Proof",
    description: "Leverage customer testimonials and reviews",
    category: "Trust Building",
    isPremium: true,
    previewImageUrl: "/api/placeholder/300/200",
    content: "⭐⭐⭐⭐⭐ 'This product changed my life!' - Happy Customer. Join thousands of satisfied customers who chose [BRAND NAME]. See what the buzz is about! #CustomerLove #Testimonial"
  },
  {
    templateId: 3,
    name: "Seasonal Sale",
    description: "Drive sales during seasonal periods",
    category: "Sales & Promotions",
    isPremium: false,
    previewImageUrl: "/api/placeholder/300/200",
    content: "🍂 Fall into savings! Don't miss our seasonal clearance event. Up to 50% off selected items. Sale ends soon - shop now before it's too late! #SeasonalSale #LimitedTime"
  },
  {
    templateId: 4,
    name: "Behind the Scenes",
    description: "Show the human side of your brand",
    category: "Brand Story",
    isPremium: true,
    previewImageUrl: "/api/placeholder/300/200",
    content: "👥 Meet the team behind [BRAND NAME]! Here's a glimpse into our daily process and the passion that drives everything we do. We're real people creating real solutions for you! #BehindTheScenes #Team"
  }
]

export const mockAnalytics = {
  overview: {
    totalSpent: 12450,
    totalImpressions: 1240000,
    totalClicks: 34200,
    totalConversions: 1240,
    averageCTR: 2.76,
    averageCPC: 0.36,
    conversionRate: 3.63
  },
  chartData: [
    { date: "Jan 1", impressions: 45000, clicks: 1200, conversions: 45 },
    { date: "Jan 8", impressions: 52000, clicks: 1450, conversions: 58 },
    { date: "Jan 15", impressions: 48000, clicks: 1320, conversions: 51 },
    { date: "Jan 22", impressions: 61000, clicks: 1680, conversions: 72 },
    { date: "Jan 29", impressions: 55000, clicks: 1520, conversions: 63 },
    { date: "Feb 5", impressions: 58000, clicks: 1590, conversions: 67 },
    { date: "Feb 12", impressions: 67000, clicks: 1830, conversions: 81 }
  ]
}