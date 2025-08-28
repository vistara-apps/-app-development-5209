import React, { useState } from 'react'
import { Search, Filter, Users, TrendingUp } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { InfluencerCard } from '../components/ui/InfluencerCard'
import { mockInfluencers } from '../data/mockData'

const niches = ['All', 'Food', 'Lifestyle', 'Fitness', 'Health', 'Fashion', 'Beauty', 'Technology', 'Gaming', 'Travel', 'Adventure']
const locations = ['All', 'New York, NY', 'Los Angeles, CA', 'Miami, FL', 'Austin, TX', 'Denver, CO']

export function Influencers() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedNiche, setSelectedNiche] = useState('All')
  const [selectedLocation, setSelectedLocation] = useState('All')
  const [selectedInfluencers, setSelectedInfluencers] = useState([])

  const filteredInfluencers = mockInfluencers.filter(influencer => {
    const matchesSearch = influencer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         influencer.socialHandle.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesNiche = selectedNiche === 'All' || influencer.niches.includes(selectedNiche)
    const matchesLocation = selectedLocation === 'All' || influencer.location === selectedLocation
    
    return matchesSearch && matchesNiche && matchesLocation
  })

  const handleInfluencerSelect = (influencer) => {
    setSelectedInfluencers(prev => {
      const isSelected = prev.some(i => i.influencerId === influencer.influencerId)
      if (isSelected) {
        return prev.filter(i => i.influencerId !== influencer.influencerId)
      } else {
        return [...prev, influencer]
      }
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Influencers</h1>
          <p className="text-text-secondary mt-2">
            Discover and connect with micro-influencers that align with your brand values.
          </p>
        </div>
        {selectedInfluencers.length > 0 && (
          <Button>
            Contact Selected ({selectedInfluencers.length})
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <Card variant="elevated">
        <CardContent>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
              <Input
                placeholder="Search influencers by name or handle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Niche
                </label>
                <select
                  value={selectedNiche}
                  onChange={(e) => setSelectedNiche(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {niches.map(niche => (
                    <option key={niche} value={niche}>{niche}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex-1">
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Location
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-end">
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card variant="elevated">
          <CardContent>
            <div className="flex items-center space-x-3">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-text-secondary">Total Influencers</p>
                <p className="text-2xl font-bold text-text-primary">{filteredInfluencers.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card variant="elevated">
          <CardContent>
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-8 w-8 text-accent" />
              <div>
                <p className="text-sm text-text-secondary">Avg. Engagement Rate</p>
                <p className="text-2xl font-bold text-text-primary">
                  {filteredInfluencers.length > 0 
                    ? (filteredInfluencers.reduce((sum, inf) => sum + inf.engagementRate, 0) / filteredInfluencers.length).toFixed(1)
                    : 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card variant="elevated">
          <CardContent>
            <div className="flex items-center space-x-3">
              <Users className="h-8 w-8 text-text-secondary" />
              <div>
                <p className="text-sm text-text-secondary">Selected</p>
                <p className="text-2xl font-bold text-text-primary">{selectedInfluencers.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Influencers Grid */}
      {filteredInfluencers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInfluencers.map((influencer) => (
            <InfluencerCard
              key={influencer.influencerId}
              influencer={influencer}
              onSelect={handleInfluencerSelect}
              selected={selectedInfluencers.some(i => i.influencerId === influencer.influencerId)}
            />
          ))}
        </div>
      ) : (
        <Card variant="elevated">
          <CardContent className="text-center py-12">
            <Users className="h-12 w-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary mb-4">
              No influencers found matching your criteria
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('')
                setSelectedNiche('All')
                setSelectedLocation('All')
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}