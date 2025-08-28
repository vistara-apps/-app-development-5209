import React from 'react'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, 
  Target, 
  Users, 
  DollarSign,
  ArrowUpRight,
  Activity
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { formatCurrency, formatNumber } from '../lib/utils'
import { mockAnalytics, mockCampaigns } from '../data/mockData'

export function Dashboard() {
  const { overview } = mockAnalytics
  const activeCampaigns = mockCampaigns.filter(c => c.status === 'Active')

  const stats = [
    {
      title: 'Total Spent',
      value: formatCurrency(overview.totalSpent),
      icon: DollarSign,
      trend: '+12.5%',
      positive: true
    },
    {
      title: 'Impressions',
      value: formatNumber(overview.totalImpressions),
      icon: Activity,
      trend: '+8.2%',
      positive: true
    },
    {
      title: 'Clicks',
      value: formatNumber(overview.totalClicks),
      icon: Target,
      trend: '+15.3%',
      positive: true
    },
    {
      title: 'Conversions',
      value: formatNumber(overview.totalConversions),
      icon: TrendingUp,
      trend: '+22.1%',
      positive: true
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-2">
            Welcome back! Here's how your campaigns are performing.
          </p>
        </div>
        <Link to="/campaigns/new">
          <Button>Create Campaign</Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} variant="elevated">
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">{stat.title}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-2">
                    <ArrowUpRight className={`h-4 w-4 ${stat.positive ? 'text-accent' : 'text-red-500'}`} />
                    <span className={`text-sm ml-1 ${stat.positive ? 'text-accent' : 'text-red-500'}`}>
                      {stat.trend}
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-bg rounded-lg">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/campaigns/new">
              <Button variant="outline" className="w-full h-20 flex-col space-y-2">
                <Target className="h-6 w-6" />
                <span>Create Campaign</span>
              </Button>
            </Link>
            <Link to="/influencers">
              <Button variant="outline" className="w-full h-20 flex-col space-y-2">
                <Users className="h-6 w-6" />
                <span>Find Influencers</span>
              </Button>
            </Link>
            <Link to="/templates">
              <Button variant="outline" className="w-full h-20 flex-col space-y-2">
                <TrendingUp className="h-6 w-6" />
                <span>Use Templates</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Active Campaigns */}
      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Active Campaigns</CardTitle>
            <Link to="/campaigns">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {activeCampaigns.length > 0 ? (
            <div className="space-y-4">
              {activeCampaigns.map((campaign) => (
                <div key={campaign.campaignId} className="flex items-center justify-between p-4 bg-bg rounded-lg">
                  <div>
                    <h4 className="font-medium text-text-primary">{campaign.name}</h4>
                    <p className="text-sm text-text-secondary">
                      {formatCurrency(campaign.spent)} / {formatCurrency(campaign.budget)} spent
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-text-primary">
                      {formatNumber(campaign.conversions)} conversions
                    </p>
                    <p className="text-sm text-text-secondary">
                      {((campaign.clicks / campaign.impressions) * 100).toFixed(1)}% CTR
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Target className="h-12 w-12 text-text-secondary mx-auto mb-4" />
              <p className="text-text-secondary">No active campaigns</p>
              <Link to="/campaigns/new">
                <Button size="sm" className="mt-2">
                  Create Your First Campaign
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}