import React, { useState } from 'react'
import { Search, Crown, Eye, Copy, Edit } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { mockTemplates } from '../data/mockData'

const categories = ['All', 'Product Marketing', 'Trust Building', 'Sales & Promotions', 'Brand Story']

export function Templates() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const filteredTemplates = mockTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const handlePreview = (template) => {
    setSelectedTemplate(template)
    setIsPreviewOpen(true)
  }

  const handleUseTemplate = (template) => {
    // In a real app, this would navigate to campaign creation with the template
    alert(`Using template: ${template.name}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Templates</h1>
          <p className="text-text-secondary mt-2">
            Professional ad templates to help you create converting campaigns quickly.
          </p>
        </div>
        <Button>
          Create Custom Template
        </Button>
      </div>

      {/* Search and Filters */}
      <Card variant="elevated">
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
                <Input
                  placeholder="Search templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex-shrink-0">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Templates Grid */}
      {filteredTemplates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <Card key={template.templateId} variant="elevated" className="hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                {/* Template Preview */}
                <div className="relative">
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="text-xs text-text-secondary mb-2">PREVIEW</div>
                      <div className="text-sm font-medium line-clamp-3">
                        {template.content.substring(0, 100)}...
                      </div>
                    </div>
                  </div>
                  {template.isPremium && (
                    <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                      <Crown className="h-3 w-3 mr-1" />
                      Pro
                    </div>
                  )}
                </div>

                {/* Template Info */}
                <div>
                  <h3 className="font-semibold text-lg text-text-primary">{template.name}</h3>
                  <p className="text-sm text-text-secondary mt-1">{template.description}</p>
                  <div className="mt-2">
                    <span className="inline-block px-2 py-1 bg-bg text-text-primary text-xs rounded-full">
                      {template.category}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePreview(template)}
                    className="flex-1"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleUseTemplate(template)}
                    className="flex-1"
                    disabled={template.isPremium}
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    {template.isPremium ? 'Upgrade' : 'Use'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card variant="elevated">
          <CardContent className="text-center py-12">
            <div className="text-text-secondary mb-4">
              No templates found matching your criteria
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('All')
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Template Preview Modal */}
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title="Template Preview"
        className="max-w-2xl"
      >
        {selectedTemplate && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-text-primary">
                {selectedTemplate.name}
              </h3>
              <p className="text-text-secondary mt-1">
                {selectedTemplate.description}
              </p>
              <span className="inline-block px-3 py-1 bg-bg text-text-primary text-sm rounded-full mt-2">
                {selectedTemplate.category}
              </span>
            </div>

            <div className="bg-bg p-6 rounded-lg">
              <h4 className="font-medium text-text-primary mb-3">Template Content:</h4>
              <div className="bg-surface p-4 rounded border border-gray-200">
                <p className="text-text-primary whitespace-pre-wrap">
                  {selectedTemplate.content}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button
                onClick={() => handleUseTemplate(selectedTemplate)}
                disabled={selectedTemplate.isPremium}
                className="flex-1"
              >
                {selectedTemplate.isPremium ? 'Upgrade to Use' : 'Use This Template'}
              </Button>
              <Button variant="outline" onClick={() => setIsPreviewOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}