'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import {
  MessageSquare,
  Mic,
  Send,
  Tractor,
  Shield,
  AlertTriangle,
  Users,
  Wrench,
  FileCheck,
  BarChart3,
  MapPin,
  Plus,
  Settings,
  CheckCircle2,
  Clock,
  ChevronRight
} from 'lucide-react'

interface Site {
  id: string
  name: string
  location: string
  lastAudit: string
  compliance: number
  activeHazards: number
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function Home() {
  const [selectedSite, setSelectedSite] = useState<Site | null>(null)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi there! I'm here to help with your farm safety and compliance. What would you like to work on today?",
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isListening, setIsListening] = useState(false)

  const sites: Site[] = [
    {
      id: '1',
      name: 'Main Farm - Corn & Soybean',
      location: 'Ames, IA',
      lastAudit: '2 weeks ago',
      compliance: 94,
      activeHazards: 2
    },
    {
      id: '2',
      name: 'North Pasture - Livestock',
      location: 'Des Moines, IA',
      lastAudit: '1 month ago',
      compliance: 88,
      activeHazards: 5
    },
    {
      id: '3',
      name: 'Equipment Storage',
      location: 'Cedar Rapids, IA',
      lastAudit: '3 days ago',
      compliance: 97,
      activeHazards: 1
    }
  ]

  const quickActions = [
    { icon: FileCheck, label: 'Report Incident', action: 'report incident' },
    { icon: Shield, label: 'Safety Audit', action: 'start safety audit' },
    { icon: AlertTriangle, label: 'Log Hazard', action: 'log a hazard' },
    { icon: Users, label: 'Crew Check', action: 'crew safety check' },
  ]

  const recentActivity = [
    { type: 'audit', text: 'Safety audit completed - Main Farm', time: '2 hours ago', status: 'complete' },
    { type: 'incident', text: 'Minor equipment incident logged', time: '1 day ago', status: 'review' },
    { type: 'compliance', text: 'PPE compliance check passed', time: '3 days ago', status: 'complete' },
  ]

  const handleSendMessage = (message?: string) => {
    const textToSend = message || inputValue
    if (!textToSend.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')

    // Simulate AI response
    setTimeout(() => {
      const responses: { [key: string]: string } = {
        'report incident': "I'll help you report an incident. Let me gather some information:\n\n1. Which site did this occur at?\n2. What type of incident was it?\n3. Was anyone injured?\n4. What equipment was involved?\n\nJust tell me the details, and I'll fill out all the paperwork for you.",
        'start safety audit': "Great! Let's start a safety audit. I'll walk you through each area:\n\n✓ Personal Protective Equipment\n✓ Equipment condition & guards\n✓ Chemical storage\n✓ Emergency exits & fire equipment\n✓ Training records\n\nWhich site would you like to audit?",
        'log a hazard': "I'll help you log this hazard. Tell me:\n\n• What's the hazard?\n• Where is it located?\n• How severe is it? (Low/Medium/High)\n• Who should be notified?\n\nI'll document everything and alert the right people.",
        'crew safety check': "Let's do a crew safety check. I can help with:\n\n• Verify current certifications\n• Check training status\n• Review recent incidents\n• Schedule safety meetings\n\nWhat would you like to check?"
      }

      const responseText = responses[textToSend.toLowerCase()] ||
        `I understand you want to "${textToSend}". I can help with:\n\n• Safety audits & inspections\n• Incident reporting\n• Hazard management\n• Equipment tracking\n• Crew certification\n• Compliance planning\n• Data analysis & insights\n\nWhat specific details can I help you with?`

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    }, 800)
  }

  const handleVoiceInput = () => {
    setIsListening(!isListening)
    // Voice input would integrate with Web Speech API
    if (!isListening) {
      setTimeout(() => setIsListening(false), 3000)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-green-600 p-2 rounded-lg">
                <Tractor className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Iowa Ag EHS</h1>
                <p className="text-xs text-gray-500">Safety Management</p>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Sites */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Your Sites</CardTitle>
                  <Button size="icon" variant="ghost" className="h-8 w-8">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <CardDescription>Manage multiple farm locations</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-3">
                    {sites.map((site) => (
                      <button
                        key={site.id}
                        onClick={() => setSelectedSite(site)}
                        className={`w-full text-left p-3 rounded-lg border transition-all ${
                          selectedSite?.id === site.id
                            ? 'border-green-600 bg-green-50'
                            : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-gray-500" />
                              <h3 className="font-medium text-sm">{site.name}</h3>
                            </div>
                            <p className="text-xs text-gray-500 mt-1 ml-6">{site.location}</p>
                          </div>
                        </div>
                        <div className="mt-3 ml-6 space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-500">Compliance</span>
                            <span className={`font-medium ${site.compliance >= 90 ? 'text-green-600' : 'text-yellow-600'}`}>
                              {site.compliance}%
                            </span>
                          </div>
                          {site.activeHazards > 0 && (
                            <div className="flex items-center gap-1 text-xs text-orange-600">
                              <AlertTriangle className="h-3 w-3" />
                              {site.activeHazards} active hazard{site.activeHazards !== 1 ? 's' : ''}
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                  <span className="text-sm text-gray-700">Days Without Incident</span>
                  <span className="text-xl font-bold text-green-600">127</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                  <span className="text-sm text-gray-700">Active Crew Members</span>
                  <span className="text-xl font-bold text-blue-600">18</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
                  <span className="text-sm text-gray-700">Equipment Tracked</span>
                  <span className="text-xl font-bold text-purple-600">34</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content - Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="border-b">
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-green-600" />
                  Safety Assistant
                </CardTitle>
                <CardDescription>
                  Ask me anything about safety, compliance, or farm operations
                </CardDescription>
              </CardHeader>

              {/* Quick Actions */}
              <div className="p-4 border-b bg-gray-50">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {quickActions.map((action) => (
                    <Button
                      key={action.label}
                      variant="outline"
                      size="sm"
                      onClick={() => handleSendMessage(action.action)}
                      className="flex items-center gap-2 justify-start"
                    >
                      <action.icon className="h-4 w-4" />
                      <span className="text-xs">{action.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.role === 'user'
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-line">{message.content}</p>
                        <p className={`text-xs mt-1 ${
                          message.role === 'user' ? 'text-green-100' : 'text-gray-500'
                        }`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="p-4 border-t bg-white">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask about safety, report incidents, or get compliance help..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button
                    size="icon"
                    variant={isListening ? "default" : "outline"}
                    onClick={handleVoiceInput}
                    className={isListening ? "animate-pulse" : ""}
                  >
                    <Mic className="h-4 w-4" />
                  </Button>
                  <Button size="icon" onClick={() => handleSendMessage()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Type your message or use voice input for hands-free operation
                </p>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {activity.status === 'complete' ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        ) : (
                          <Clock className="h-4 w-4 text-yellow-600" />
                        )}
                        <div>
                          <p className="text-sm font-medium">{activity.text}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
