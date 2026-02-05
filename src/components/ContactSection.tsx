import { useState, FormEvent } from 'react'
import { Mail, MapPin, Clock, Send, Loader2, Phone, Building2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FormState {
    name: string
    businessName: string
    email: string
    phone: string
    description: string
}

interface FormErrors {
    name?: string
    email?: string
    description?: string
}

const ContactSection = () => {
    const [formData, setFormData] = useState<FormState>({
        name: '',
        businessName: '',
        email: '',
        phone: '',
        description: ''
    })

    const [errors, setErrors] = useState<FormErrors>({})
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const validate = (): boolean => {
        const newErrors: FormErrors = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required'
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email'
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Project description is required'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        if (!validate()) return

        setIsLoading(true)

        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 2000))
            setIsSuccess(true)
            setFormData({
                name: '',
                businessName: '',
                email: '',
                phone: '',
                description: ''
            })
            setTimeout(() => setIsSuccess(false), 5000)
        } catch (error) {
            console.error('Submission failed', error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        // Clear error when user starts typing
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }))
        }
    }

    return (
        <section id="contact" className="py-24 md:py-32 border-t border-border/30 bg-background relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-16 md:mb-20">
                    <p className="text-sm md:text-base text-primary font-semibold uppercase tracking-wider mb-4">
                        Get in Touch
                    </p>
                    <h2 className="font-syne font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
                        Let's Work Together
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Have a project in mind? Fill out the form below and I'll get back to you within 24 hours.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
                    {/* Left Sidebar - Contact Info */}
                    <div className="space-y-6">
                        {/* Email Card */}
                        <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 group">
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
                                    <Mail className="text-primary" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-syne font-bold text-foreground mb-1">Email</h3>
                                    <a href="mailto:contact@mohamedamine.dev" className="text-muted-foreground hover:text-primary transition-colors text-sm break-all">
                                        contact@mohamedamine.dev
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Location Card */}
                        <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 group">
                            <div className="flex items-start gap-4">
                                <div className="bg-accent/10 p-3 rounded-lg group-hover:bg-accent/20 transition-colors">
                                    <MapPin className="text-accent" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-syne font-bold text-foreground mb-1">Location</h3>
                                    <p className="text-muted-foreground text-sm">Marrakech, Morocco</p>
                                </div>
                            </div>
                        </div>

                        {/* Working Hours Card */}
                        <div className="bg-gradient-to-br from-card to-card/50 border border-primary/20 rounded-xl p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-full blur-xl transform translate-x-10 -translate-y-10" />

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Clock className="text-primary" size={20} />
                                    <h3 className="font-syne font-bold text-foreground">Working Hours</h3>
                                </div>
                                <p className="text-muted-foreground text-sm mb-4">
                                    Monday – Friday: 9:00 AM – 6:00 PM<br />
                                    <span className="text-xs opacity-70">(GMT+1)</span>
                                </p>
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    <span className="text-xs font-medium text-primary">Available for remote projects</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-card border border-border/50 rounded-2xl p-6 md:p-8 hover:border-border transition-colors">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Name */}
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-foreground flex items-center gap-2">
                                            <span className="text-primary">*</span> Your Name
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className={cn(
                                                    "w-full bg-secondary/30 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                                                    errors.name ? "border-destructive focus:ring-destructive/50" : "border-border/50 focus:border-primary/50"
                                                )}
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        {errors.name && <p className="text-destructive text-xs ml-1">{errors.name}</p>}
                                    </div>

                                    {/* Business Name */}
                                    <div className="space-y-2">
                                        <label htmlFor="businessName" className="text-sm font-medium text-foreground flex items-center gap-2">
                                            <Building2 size={14} className="text-muted-foreground" /> Business Name
                                        </label>
                                        <input
                                            type="text"
                                            id="businessName"
                                            name="businessName"
                                            value={formData.businessName}
                                            onChange={handleChange}
                                            className="w-full bg-secondary/30 border border-border/50 rounded-lg px-4 py-3 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/50 transition-all"
                                            placeholder="Your Company LLC"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium text-foreground flex items-center gap-2">
                                            <span className="text-primary">*</span> Email Address
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={cn(
                                                "w-full bg-secondary/30 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                                                errors.email ? "border-destructive focus:ring-destructive/50" : "border-border/50 focus:border-primary/50"
                                            )}
                                            placeholder="john@example.com"
                                        />
                                        {errors.email && <p className="text-destructive text-xs ml-1">{errors.email}</p>}
                                    </div>

                                    {/* Phone */}
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-medium text-foreground flex items-center gap-2">
                                            <Phone size={14} className="text-muted-foreground" /> Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full bg-secondary/30 border border-border/50 rounded-lg px-4 py-3 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/50 transition-all"
                                            placeholder="+1 (555) 123-4567"
                                        />
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="space-y-2">
                                    <label htmlFor="description" className="text-sm font-medium text-foreground flex items-center gap-2">
                                        <span className="text-primary">*</span> Project Description
                                    </label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        rows={4}
                                        value={formData.description}
                                        onChange={handleChange}
                                        className={cn(
                                            "w-full bg-secondary/30 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none",
                                            errors.description ? "border-destructive focus:ring-destructive/50" : "border-border/50 focus:border-primary/50"
                                        )}
                                        placeholder="Tell me about your project, goals, and what you'd like me to help you with..."
                                    />
                                    {errors.description && <p className="text-destructive text-xs ml-1">{errors.description}</p>}
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isLoading || isSuccess}
                                    className={cn(
                                        "w-full md:w-auto px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300",
                                        isSuccess
                                            ? "bg-green-500 text-white cursor-default"
                                            : "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02]"
                                    )}
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="animate-spin" />
                                            Sending...
                                        </>
                                    ) : isSuccess ? (
                                        <>
                                            Message Sent!
                                            <CheckCircle2 size={20} />
                                        </>
                                    ) : (
                                        <>
                                            <Send size={20} />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

// Helper component for success icon
import { CheckCircle2 } from 'lucide-react'

export default ContactSection
