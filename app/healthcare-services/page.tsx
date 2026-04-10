'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Heart, Home, Search, MessageSquare, MapPin, Apple, Star, Phone, MapPinIcon, AlertCircle } from 'lucide-react'

interface HealthcareService {
  id: number
  name: string
  type: 'hospital' | 'clinic' | 'pharmacy'
  distance: number
  rating: number
  reviews: number
  address: string
  phone: string
  hours: string
  emergency: boolean
}

const services: HealthcareService[] = [
  {
    id: 1,
    name: 'City Central Hospital',
    type: 'hospital',
    distance: 2.5,
    rating: 4.8,
    reviews: 342,
    address: '123 Main Street, Downtown',
    phone: '+1 (555) 123-4567',
    hours: '24/7',
    emergency: true
  },
  {
    id: 2,
    name: 'Wellness Clinic Downtown',
    type: 'clinic',
    distance: 1.2,
    rating: 4.6,
    reviews: 189,
    address: '456 Oak Avenue, District 1',
    phone: '+1 (555) 234-5678',
    hours: '8 AM - 8 PM',
    emergency: false
  },
  {
    id: 3,
    name: 'Pharma Care Pharmacy',
    type: 'pharmacy',
    distance: 0.8,
    rating: 4.7,
    reviews: 256,
    address: '789 Elm Street, City Center',
    phone: '+1 (555) 345-6789',
    hours: '8 AM - 10 PM',
    emergency: false
  },
  {
    id: 4,
    name: 'Medical Excellence Center',
    type: 'clinic',
    distance: 3.1,
    rating: 4.9,
    reviews: 421,
    address: '321 Pine Road, Medical District',
    phone: '+1 (555) 456-7890',
    hours: '9 AM - 6 PM',
    emergency: false
  },
  {
    id: 5,
    name: 'Regional Hospital Complex',
    type: 'hospital',
    distance: 5.2,
    rating: 4.5,
    reviews: 589,
    address: '654 Maple Drive, North End',
    phone: '+1 (555) 567-8901',
    hours: '24/7',
    emergency: true
  },
  {
    id: 6,
    name: 'Quick Care Clinic',
    type: 'clinic',
    distance: 1.5,
    rating: 4.4,
    reviews: 156,
    address: '987 Cedar Lane, Midtown',
    phone: '+1 (555) 678-9012',
    hours: '7 AM - 9 PM',
    emergency: false
  }
]

export default function HealthcareServicesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<'all' | 'hospital' | 'clinic' | 'pharmacy'>('all')
  const [sortBy, setSortBy] = useState<'distance' | 'rating'>('distance')

  const filteredServices = services
    .filter(service => {
      const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesType = filterType === 'all' || service.type === filterType
      return matchesSearch && matchesType
    })
    .sort((a, b) => {
      if (sortBy === 'distance') return a.distance - b.distance
      return b.rating - a.rating
    })

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hospital':
        return 'bg-red-100 text-red-700'
      case 'clinic':
        return 'bg-blue-100 text-blue-700'
      case 'pharmacy':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary p-2">
                <Heart className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">AI Health Guardian</span>
            </div>
          </Link>
          <div className="flex gap-4">
            <Link href="/">
              <Button variant="ghost">Home</Button>
            </Link>
            <Button variant="outline">Logout</Button>
          </div>
        </div>
      </nav>

      {/* Sidebar Navigation */}
      <div className="flex min-h-[calc(100vh-64px)] flex-col md:flex-row">
        <div className="w-full border-b border-border bg-card md:w-64 md:border-b-0 md:border-r">
          <div className="space-y-2 p-4 md:space-y-1">
            <Link href="/dashboard">
              <Button variant="ghost" className="w-full justify-start" size="sm">
                <Home className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/symptom-checker">
              <Button variant="ghost" className="w-full justify-start" size="sm">
                <Search className="mr-2 h-4 w-4" />
                Symptom Checker
              </Button>
            </Link>
            <Link href="/chatbot">
              <Button variant="ghost" className="w-full justify-start" size="sm">
                <MessageSquare className="mr-2 h-4 w-4" />
                AI Chatbot
              </Button>
            </Link>
            <Link href="/healthcare-services">
              <Button variant="default" className="w-full justify-start" size="sm">
                <MapPin className="mr-2 h-4 w-4" />
                Healthcare Services
              </Button>
            </Link>
            <Link href="/recommendations">
              <Button variant="ghost" className="w-full justify-start" size="sm">
                <Apple className="mr-2 h-4 w-4" />
                Recommendations
              </Button>
            </Link>
            <Link href="/blood-pressure-assessment">
              <Button variant="ghost" className="w-full justify-start text-[#00a99d] hover:text-[#008c82] hover:bg-[#00a99d]/5" size="sm">
                <Heart className="mr-2 h-4 w-4" />
                BP Assessment
              </Button>
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold text-foreground">Healthcare Services</h1>
            <p className="text-muted-foreground">
              Find hospitals, clinics, and pharmacies near you
            </p>
          </div>

          {/* Emergency Button */}
          <Button size="lg" variant="destructive" className="mb-6 w-full gap-2 md:w-auto">
            <AlertCircle className="h-5 w-5" />
            Emergency Call 911
          </Button>

          {/* Search and Filters */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Find Healthcare Services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or location..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={filterType === 'all' ? 'default' : 'outline'}
                  onClick={() => setFilterType('all')}
                  size="sm"
                >
                  All
                </Button>
                <Button
                  variant={filterType === 'hospital' ? 'default' : 'outline'}
                  onClick={() => setFilterType('hospital')}
                  size="sm"
                >
                  Hospitals
                </Button>
                <Button
                  variant={filterType === 'clinic' ? 'default' : 'outline'}
                  onClick={() => setFilterType('clinic')}
                  size="sm"
                >
                  Clinics
                </Button>
                <Button
                  variant={filterType === 'pharmacy' ? 'default' : 'outline'}
                  onClick={() => setFilterType('pharmacy')}
                  size="sm"
                >
                  Pharmacies
                </Button>
              </div>

              {/* Sort */}
              <div className="flex gap-2">
                <Button
                  variant={sortBy === 'distance' ? 'default' : 'outline'}
                  onClick={() => setSortBy('distance')}
                  size="sm"
                  className="flex-1"
                >
                  Sort by Distance
                </Button>
                <Button
                  variant={sortBy === 'rating' ? 'default' : 'outline'}
                  onClick={() => setSortBy('rating')}
                  size="sm"
                  className="flex-1"
                >
                  Sort by Rating
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          {filteredServices.length > 0 ? (
            <div className="space-y-4">
              {filteredServices.map((service) => (
                <Card key={service.id} className="hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="mb-2 flex items-center gap-2">
                            <h3 className="text-lg font-semibold text-foreground">{service.name}</h3>
                            <span className={`inline-block rounded-full px-2 py-1 text-xs font-medium capitalize ${getTypeColor(service.type)}`}>
                              {service.type}
                            </span>
                            {service.emergency && (
                              <span className="inline-block rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-700">
                                Emergency
                              </span>
                            )}
                          </div>
                          <p className="mb-3 text-sm text-muted-foreground">{service.address}</p>
                        </div>
                        <div className="text-right">
                          <div className="mb-1 flex items-center justify-end gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold text-foreground">{service.rating}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">({service.reviews} reviews)</p>
                        </div>
                      </div>

                      {/* Info Grid */}
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div className="flex items-center gap-2">
                          <MapPinIcon className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Distance</p>
                            <p className="font-semibold text-foreground">{service.distance} km</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Phone</p>
                            <a href={`tel:${service.phone}`} className="font-semibold text-primary hover:underline">
                              {service.phone}
                            </a>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Hours</p>
                          <p className="font-semibold text-foreground">{service.hours}</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button variant="default" size="sm" className="flex-1">
                          Get Directions
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          Call Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center">
                <MapPin className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground">No healthcare services found matching your criteria</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
