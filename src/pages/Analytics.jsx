import React from 'react'
import { TrendingUp, Target, Users, DollarSign, Activity, ArrowUpRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { formatCurrency, formatNumber } from '../lib/utils'
import { mockAnalytics } from '../data/mockData'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'

export function Analytics() {
  const { overview, chartData } = mockAnalytics

  const metrics = [
    {
      title: 'Total Spent',
      value: formatCurrency(overview.totalSpent),
      icon: DollarSign,
      description: 'Across all campaigns'
    },
    {
      title: 'Impressions',
      value: formatNumber(overview.totalImpressions),
      icon: Activity,
      description: 'Total ad views'
    },
    {
      title: 'Click-Through Rate',
      value: `${overview.averageCTR}%`,
      icon: Target,
      description: 'Average across campaigns'
    },
    {
      title: 'Conversion Rate',
      value: `${overview.conversionRate}%`,
      icon: TrendingUp,
      description: 'Visitors to customers'
    },
    {
      title: 'Cost Per Click',
      value: formatCurrency(overview.averageCPC),
      icon: Users,
      description: 'Average cost per click'
    },
    {
      title: 'Total Conversions',
      value: formatNumber(overview.totalConversions),
      icon: ArrowUpRight,
      description: 'Actions taken by users'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Analytics</h1>
        <p className="text-text-secondary mt-2">
          Simple, jargon-free insights into your campaign performance.
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} variant="elevated">
            <CardContent>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-bg rounded-lg">
                  <metric.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-secondary">{metric.title}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">
                    {metric.value}
                  </p>
                  <p className="text-xs text-text-secondary mt-1">
                    {metric.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Performance Chart */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Campaign Performance Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6b7280"
                  fontSize={12}
                />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="impressions" 
                  stroke="hsl(210, 80%, 50%)" 
                  strokeWidth={2}
                  name="Impressions"
                />
                <Line 
                  type="monotone" 
                  dataKey="clicks" 
                  stroke="hsl(160, 60%, 45%)" 
                  strokeWidth={2}
                  name="Clicks"
                />
                <Line 
                  type="monotone" 
                  dataKey="conversions" 
                  stroke="#f59e0b" 
                  strokeWidth={2}
                  name="Conversions"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Conversion Funnel */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Conversion Funnel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                  { stage: 'Impressions', value: overview.totalImpressions, percentage: 100 },
                  { stage: 'Clicks', value: overview.totalClicks, percentage: (overview.totalClicks / overview.totalImpressions * 100).toFixed(1) },
                  { stage: 'Conversions', value: overview.totalConversions, percentage: (overview.totalConversions / overview.totalImpressions * 100).toFixed(1) }
                ]}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="stage" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px'
                  }}
                  formatter={(value, name) => [formatNumber(value), 'Count']}
                />
                <Bar dataKey="value" fill="hsl(210, 80%, 50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Insights */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Key Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-accent/10 rounded-lg border-l-4 border-accent">
              <h4 className="font-medium text-text-primary">💡 Strong Performance</h4>
              <p className="text-sm text-text-secondary mt-1">
                Your conversion rate of {overview.conversionRate}% is above the industry average of 2.5%
              </p>
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
              <h4 className="font-medium text-text-primary">⚠️ Optimization Opportunity</h4>
              <p className="text-sm text-text-secondary mt-1">
                Consider testing different ad copy - your CTR could be improved with more compelling headlines
              </p>
            </div>
            
            <div className="p-4 bg-bg rounded-lg border-l-4 border-primary">
              <h4 className="font-medium text-text-primary">📈 Trending Up</h4>
              <p className="text-sm text-text-secondary mt-1">
                Your campaigns are performing 22% better this week compared to last week
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}