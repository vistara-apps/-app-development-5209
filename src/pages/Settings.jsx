import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Label, FormField } from '../components/ui/Input'
import { User, CreditCard, Bell, Shield, HelpCircle } from 'lucide-react'

export function Settings() {
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'support', label: 'Support', icon: HelpCircle },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-2">
          Manage your account settings and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <Card variant="elevated" className="lg:col-span-1">
          <CardContent className="p-0">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-none transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:bg-bg hover:text-text-primary'
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </CardContent>
        </Card>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="First Name">
                    <Input defaultValue="John" />
                  </FormField>
                  <FormField label="Last Name">
                    <Input defaultValue="Doe" />
                  </FormField>
                </div>
                
                <FormField label="Email Address">
                  <Input type="email" defaultValue="john@example.com" />
                </FormField>
                
                <FormField label="Brand Name">
                  <Input defaultValue="Awesome Brand Co." />
                </FormField>
                
                <FormField label="Brand Industry">
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-accent">
                    <option>Fashion & Apparel</option>
                    <option>Food & Beverage</option>
                    <option>Technology</option>
                    <option>Health & Wellness</option>
                    <option>Travel & Hospitality</option>
                  </select>
                </FormField>
                
                <Button>Save Changes</Button>
              </CardContent>
            </Card>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Current Plan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-bg rounded-lg">
                    <div>
                      <h4 className="font-medium text-text-primary">Pro Plan</h4>
                      <p className="text-sm text-text-secondary">$199/month • Billed monthly</p>
                    </div>
                    <Button variant="outline">Upgrade Plan</Button>
                  </div>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-bg rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-8 w-8 text-text-secondary" />
                      <div>
                        <p className="font-medium text-text-primary">•••• 4242</p>
                        <p className="text-sm text-text-secondary">Expires 12/25</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Update</Button>
                  </div>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Billing History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { date: 'Jan 1, 2024', amount: '$199.00', status: 'Paid' },
                      { date: 'Dec 1, 2023', amount: '$199.00', status: 'Paid' },
                      { date: 'Nov 1, 2023', amount: '$199.00', status: 'Paid' },
                    ].map((invoice, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-bg rounded">
                        <div>
                          <p className="font-medium text-text-primary">{invoice.amount}</p>
                          <p className="text-sm text-text-secondary">{invoice.date}</p>
                        </div>
                        <span className="px-2 py-1 bg-accent text-white text-xs rounded">
                          {invoice.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'notifications' && (
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { label: 'Campaign Performance Updates', description: 'Get notified about your campaign metrics' },
                  { label: 'New Influencer Matches', description: 'When we find influencers that match your criteria' },
                  { label: 'Billing & Account Updates', description: 'Important account and billing information' },
                  { label: 'Weekly Performance Reports', description: 'Summary of your campaigns each week' },
                  { label: 'Product Updates', description: 'New features and platform improvements' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-text-primary">{item.label}</p>
                      <p className="text-sm text-text-secondary">{item.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                    </label>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Password</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField label="Current Password">
                    <Input type="password" />
                  </FormField>
                  <FormField label="New Password">
                    <Input type="password" />
                  </FormField>
                  <FormField label="Confirm New Password">
                    <Input type="password" />
                  </FormField>
                  <Button>Update Password</Button>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Two-Factor Authentication</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-text-primary">Authenticator App</p>
                      <p className="text-sm text-text-secondary">Add an extra layer of security to your account</p>
                    </div>
                    <Button variant="outline">Enable</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="space-y-6">
              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Get Help</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="outline" className="h-20 flex-col space-y-2">
                      <HelpCircle className="h-6 w-6" />
                      <span>Help Center</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col space-y-2">
                      <User className="h-6 w-6" />
                      <span>Contact Support</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Send Feedback</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField label="Subject">
                    <Input placeholder="What's your feedback about?" />
                  </FormField>
                  <FormField label="Message">
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                      rows={4}
                      placeholder="Tell us what you think..."
                    />
                  </FormField>
                  <Button>Send Feedback</Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}