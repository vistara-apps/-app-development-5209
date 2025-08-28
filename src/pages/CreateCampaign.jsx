import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Sparkles, Save } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Label, FormField } from '../components/ui/Input'
import { InfluencerCard } from '../components/ui/InfluencerCard'
import { generateAdCopy } from '../lib/openai'
import { mockInfluencers } from '../data/mockData'

export function CreateCampaign() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [campaign, setCampaign] = useState({
    name: '',
    objective: 'Brand Awareness',
    budget: '',
    duration: '',
    targetAudience: '',
    productInfo: '',
    brandInfo: ''
  })
  const [selectedInfluencers, setSelectedInfluencers] = useState([])
  const [adCopy, setAdCopy] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const objectives = [
    'Brand Awareness',
    'Lead Generation', 
    'Sales',
    'Website Traffic',
    'App Downloads'
  ]

  const handleNext = () => {
    if (step < 4) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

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

  const generateAICopy = async () => {
    setIsGenerating(true)
    try {
      const prompt = `Create ad copy for a ${campaign.objective.toLowerCase()} campaign promoting ${campaign.productInfo}. Target audience: ${campaign.targetAudience}`
      const generatedCopy = await generateAdCopy(prompt, campaign.brandInfo)
      setAdCopy(generatedCopy)
    } catch (error) {
      console.error('Failed to generate ad copy:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSubmit = () => {
    // In a real app, this would save the campaign
    console.log('Campaign created:', {
      ...campaign,
      selectedInfluencers,
      adCopy
    })
    navigate('/campaigns')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/campaigns')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Campaigns
        </Button>
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Create Campaign</h1>
          <p className="text-text-secondary mt-2">
            Step {step} of 4 - Let's build your campaign together
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-bg rounded-full h-2">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>

      {/* Step 1: Campaign Basics */}
      {step === 1 && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Campaign Basics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField label="Campaign Name">
              <Input
                placeholder="e.g., Summer Collection Launch"
                value={campaign.name}
                onChange={(e) => setCampaign(prev => ({ ...prev, name: e.target.value }))}
              />
            </FormField>

            <FormField label="Campaign Objective">
              <select
                value={campaign.objective}
                onChange={(e) => setCampaign(prev => ({ ...prev, objective: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {objectives.map(obj => (
                  <option key={obj} value={obj}>{obj}</option>
                ))}
              </select>
            </FormField>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField label="Budget ($)">
                <Input
                  type="number"
                  placeholder="5000"
                  value={campaign.budget}
                  onChange={(e) => setCampaign(prev => ({ ...prev, budget: e.target.value }))}
                />
              </FormField>

              <FormField label="Duration (days)">
                <Input
                  type="number"
                  placeholder="30"
                  value={campaign.duration}
                  onChange={(e) => setCampaign(prev => ({ ...prev, duration: e.target.value }))}
                />
              </FormField>
            </div>

            <FormField label="Target Audience">
              <Input
                placeholder="e.g., Women aged 25-34 interested in sustainable fashion"
                value={campaign.targetAudience}
                onChange={(e) => setCampaign(prev => ({ ...prev, targetAudience: e.target.value }))}
              />
            </FormField>

            <FormField label="Product/Service Info">
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                rows={3}
                placeholder="Describe what you're promoting..."
                value={campaign.productInfo}
                onChange={(e) => setCampaign(prev => ({ ...prev, productInfo: e.target.value }))}
              />
            </FormField>

            <FormField label="Brand Information">
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                rows={3}
                placeholder="Tell us about your brand values, voice, and key messaging..."
                value={campaign.brandInfo}
                onChange={(e) => setCampaign(prev => ({ ...prev, brandInfo: e.target.value }))}
              />
            </FormField>

            <div className="flex justify-end">
              <Button onClick={handleNext} disabled={!campaign.name || !campaign.budget}>
                Next: Select Influencers
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Select Influencers */}
      {step === 2 && (
        <div className="space-y-6">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Select Influencers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-text-secondary">
                Choose influencers that align with your brand and target audience. 
                Selected: {selectedInfluencers.length}
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockInfluencers.slice(0, 6).map((influencer) => (
              <InfluencerCard
                key={influencer.influencerId}
                influencer={influencer}
                onSelect={handleInfluencerSelect}
                selected={selectedInfluencers.some(i => i.influencerId === influencer.influencerId)}
              />
            ))}
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
            <Button onClick={handleNext} disabled={selectedInfluencers.length === 0}>
              Next: Create Ad Copy
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Create Ad Copy */}
      {step === 3 && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Create Ad Copy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-text-secondary">
                Write compelling ad copy or let our AI assistant help you.
              </p>
              <Button
                variant="outline"
                onClick={generateAICopy}
                disabled={isGenerating || !campaign.productInfo}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                {isGenerating ? 'Generating...' : 'AI Assist'}
              </Button>
            </div>

            <FormField label="Ad Copy">
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                rows={6}
                placeholder="Write your compelling ad copy here..."
                value={adCopy}
                onChange={(e) => setAdCopy(e.target.value)}
              />
            </FormField>

            <div className="bg-bg p-4 rounded-lg">
              <h4 className="font-medium text-text-primary mb-2">Preview</h4>
              <div className="bg-surface p-4 rounded border">
                <p className="text-text-primary whitespace-pre-wrap">
                  {adCopy || 'Your ad copy will appear here...'}
                </p>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button onClick={handleNext} disabled={!adCopy}>
                Next: Review & Launch
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Review & Launch */}
      {step === 4 && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Review & Launch</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-text-primary mb-3">Campaign Details</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Name:</strong> {campaign.name}</div>
                  <div><strong>Objective:</strong> {campaign.objective}</div>
                  <div><strong>Budget:</strong> ${campaign.budget}</div>
                  <div><strong>Duration:</strong> {campaign.duration} days</div>
                  <div><strong>Target Audience:</strong> {campaign.targetAudience}</div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-text-primary mb-3">Selected Influencers</h4>
                <div className="space-y-2">
                  {selectedInfluencers.map((influencer) => (
                    <div key={influencer.influencerId} className="flex items-center space-x-2 text-sm">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs">
                        {influencer.name.charAt(0)}
                      </div>
                      <span>{influencer.name}</span>
                      <span className="text-text-secondary">({influencer.followers.toLocaleString()} followers)</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-text-primary mb-3">Ad Copy</h4>
              <div className="bg-bg p-4 rounded">
                <p className="text-text-primary whitespace-pre-wrap">{adCopy}</p>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <div className="space-x-2">
                <Button variant="outline">
                  <Save className="h-4 w-4 mr-2" />
                  Save as Draft
                </Button>
                <Button onClick={handleSubmit}>
                  Launch Campaign
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}