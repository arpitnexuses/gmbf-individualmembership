"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

const industries = [
  "Accounting & Auditing",
  "Advertising",
  "Agriculture",
  "Architects",
  "Automobiles",
  "Aviation",
  "Banking",
  "Building Contracting",
  "Building Materials",
  "Beauty Parlor",
  "Business Consultant",
  "Business Set-Up Services",
  "Chemicals Trading",
  "Corporate Gifts / Promotion items",
  "Commodities Trading",
  "Design & Fit Out",
  "Education",
  "Engineering Consultants",
  "Engineering Services",
  "Financial Advisory",
  "Facilities Management",
  "Fashion Design",
  "FMCG Products Trading",
  "Food Processing",
  "Foodstuff Trading",
  "Food & Beverages / Restaurants",
  "Freelancer",
  "Garments / Textiles",
  "General Trading",
  "Healthcare",
  "HR Consulting",
  "Homemaker",
  "Hospitality",
  "Industrial Automation",
  "Insurance",
  "Insurance Broker",
  "Investments",
  "IT Consulting – Hardware",
  "IT Consulting – Software & Solutions",
  "Legal",
  "Management Consulting",
  "Manpower Supply",
  "Manufacturing",
  "Marketing / Brand Consulting",
  "Media",
  "Moving & Relocation Services",
  "Oil & Gas Products",
  "Oil & Gas Services",
  "Outsourcing",
  "Precious Metals Trading",
  "Pharmaceuticals",
  "Quality Consulting / Certifications",
  "Recruitment Services",
  "Real Estate Development",
  "Real Estate Broker",
  "Retail",
  "Shipping",
  "Software Development",
  "Sports",
  "Start-up",
  "Student",
  "Trade Finance",
  "Transportation",
  "Training & Development",
  "Travel & Tourism",
  "Telecom",
  "Valuation Services",
  "Other",
]

function IndustrySelect({ id }: { id: string }) {
  return (
    <Select>
      <SelectTrigger className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0">
        <SelectValue placeholder="Accounting & Auditing" />
      </SelectTrigger>
      <SelectContent>
        {industries.map((industry) => (
          <SelectItem key={industry} value={industry.toLowerCase().replace(/\s+/g, "-")}>
            {industry}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default function MembershipForm() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [selectedIndustry, setSelectedIndustry] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setSelectedFiles(files)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    // Validate required fields
    if (!selectedIndustry) {
      toast({
        title: "Validation Error",
        description: "Please select your primary industry.",
        variant: "destructive",
      })
      return
    }
    
    setSuccessMessage('')
    setIsSubmitting(true)

    try {
      const formData = new FormData()
      const form = e.currentTarget

      // Get form values
      const firstName = (form.querySelector('#firstName') as HTMLInputElement)?.value
      const lastName = (form.querySelector('#lastName') as HTMLInputElement)?.value
      const email = (form.querySelector('#email') as HTMLInputElement)?.value
      const reenterEmail = (form.querySelector('#reenterEmail') as HTMLInputElement)?.value
      const phone = (form.querySelector('#phone') as HTMLInputElement)?.value
      const address = (form.querySelector('#address') as HTMLInputElement)?.value
      const companyName = (form.querySelector('#companyName') as HTMLInputElement)?.value
      const primaryIndustryOther = (form.querySelector('#primaryIndustryOther') as HTMLInputElement)?.value

      // Add form data
      formData.append('firstName', firstName || '')
      formData.append('lastName', lastName || '')
      formData.append('email', email || '')
      formData.append('reenterEmail', reenterEmail || '')
      formData.append('phone', phone || '')
      formData.append('address', address || '')
      formData.append('companyName', companyName || '')
      formData.append('primaryIndustry', selectedIndustry)
      formData.append('primaryIndustryOther', primaryIndustryOther || '')

      // Add files
      selectedFiles.forEach((file) => {
        formData.append('files', file)
      })

      const response = await fetch('/api/submit-membership', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (response.ok) {
        setSuccessMessage('Application submitted successfully! We will contact you soon.')
        form.reset()
        setSelectedFiles([])
        setSelectedIndustry('')
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to submit application. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {successMessage && (
        <div className="mb-6 bg-green-100 border border-green-200 rounded-lg px-6 py-4 text-center">
          <p className="text-green-700 font-medium text-base">{successMessage}</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="bg-white p-8 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-gray-600 text-sm">
              First Name <span className="text-red-500">*</span>
            </Label>
            <Input id="firstName" required className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-gray-600 text-sm">
              Last Name <span className="text-red-500">*</span>
            </Label>
            <Input id="lastName" required className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-600 text-sm">
              Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              required
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reenterEmail" className="text-gray-600 text-sm">
              Re-enter E-mail <span className="text-red-500">*</span>
            </Label>
            <Input
              id="reenterEmail"
              type="email"
              required
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-gray-600 text-sm">
              Phone <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              required
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address" className="text-gray-600 text-sm">
              Address <span className="text-red-500">*</span>
            </Label>
            <Input id="address" required className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-gray-600 text-sm">
              Company Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="companyName"
              required
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="primaryIndustry" className="text-gray-600 text-sm">
              Your Primary Industry <span className="text-red-500">*</span>
            </Label>
            <Select required value={selectedIndustry} onValueChange={setSelectedIndustry}>
              <SelectTrigger className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0">
                <SelectValue placeholder="Select your industry" />
              </SelectTrigger>
              <SelectContent>
                {industries.map((industry) => (
                  <SelectItem key={industry} value={industry}>
                    {industry}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="primaryIndustryOther" className="text-gray-600 text-sm">
            Primary Industry (If other than listed above)
          </Label>
          <Input
            id="primaryIndustryOther"
            placeholder="Type Industry Here"
            className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="files" className="text-gray-600 text-sm">
            Upload Documents (Optional)
          </Label>
          <Input
            id="files"
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
          />
          {selectedFiles.length > 0 && (
            <div className="mt-2">
              <p className="text-sm text-gray-600 mb-2">Selected files:</p>
              <ul className="text-sm text-gray-500 space-y-1">
                {selectedFiles.map((file, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="text-green-600">📎</span>
                    {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#5fce7d] hover:bg-[#4fb86a] text-white py-6 text-lg font-normal rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </Button>
      </form>

      <div className="text-center mt-8 text-sm text-gray-700">
        {"For any enquiries and special membership for select few Students, please write to "}
        <a href="mailto:membership@gmbfglobal.com" className="text-blue-600 hover:underline">
          membership@gmbfglobal.com
        </a>
      </div>
    </div>
  )
}
