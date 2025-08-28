import React from 'react'
import { Users, TrendingUp, MapPin } from 'lucide-react'
import { Card, CardContent } from './Card'
import { Button } from './Button'
import { formatNumber } from '../../lib/utils'

export function InfluencerCard({ influencer, onSelect, selected = false }) {
  return (
    <Card 
      variant="elevated" 
      className={`cursor-pointer transition-all hover:shadow-lg ${
        selected ? 'ring-2 ring-accent' : ''
      }`}
      onClick={() => onSelect(influencer)}
    >
      <CardContent className="space-y-4">
        <div className="flex items-start space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-xl">
            {influencer.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate">{influencer.name}</h3>
            <p className="text-text-secondary">@{influencer.socialHandle}</p>
            <div className="flex items-center space-x-2 mt-1">
              <MapPin className="h-3 w-3 text-text-secondary" />
              <span className="text-sm text-text-secondary">{influencer.location}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Followers</span>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4 text-text-secondary" />
              <span className="font-medium">{formatNumber(influencer.followers)}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Engagement Rate</span>
            <div className="flex items-center space-x-1">
              <TrendingUp className="h-4 w-4 text-accent" />
              <span className="font-medium text-accent">{influencer.engagementRate}%</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm text-text-secondary">Niche</p>
          <div className="flex flex-wrap gap-1">
            {influencer.niches.map((niche, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-bg text-text-primary text-xs rounded-full"
              >
                {niche}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t">
          <p className="text-sm text-text-secondary mb-2">Recent performance</p>
          <p className="text-xs text-text-secondary line-clamp-2">
            {influencer.recentPerformance}
          </p>
        </div>

        <Button 
          variant={selected ? "primary" : "outline"} 
          className="w-full"
          onClick={(e) => {
            e.stopPropagation()
            onSelect(influencer)
          }}
        >
          {selected ? 'Selected' : 'Select Influencer'}
        </Button>
      </CardContent>
    </Card>
  )
}