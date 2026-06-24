import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { client } from '../../../sanity/lib/client'
import { restaurantSettingsQuery } from '../../../sanity/lib/queries'

export const revalidate = 60

export default async function ContactPage() {
  const settings = await client.fetch(restaurantSettingsQuery)

  // Safe Fallbacks
  const address = settings?.address || '123 Luxury Avenue\nCulinary District\nMetropolis, MT 12345'
  const phone = settings?.phone || '(555) 123-4567'
  const email = settings?.email || 'reservations@amtrestaurant.com'
  const openingHours = settings?.openingHours || [
    { _key: '1', days: 'Monday - Thursday', hours: '5:00 PM - 10:00 PM' },
    { _key: '2', days: 'Friday - Saturday', hours: '5:00 PM - 11:30 PM' },
    { _key: '3', days: 'Sunday', hours: 'Closed' },
  ]

  return (
    <div className="flex flex-col w-full min-h-screen pt-10 pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            CONTACT <span className="text-primary">US</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            We look forward to welcoming you. Reach out for reservations, private events, or inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info & Map */}
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold font-serif mb-4 text-primary">Location</h3>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {address}
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold font-serif mb-4 text-primary">Hours</h3>
              <ul className="text-muted-foreground space-y-2">
                {openingHours.map((slot: any, idx: number) => (
                  <li key={slot._key || idx} className="flex justify-between max-w-xs">
                    <span>{slot.days}</span> <span>{slot.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold font-serif mb-4 text-primary">Contact</h3>
              <p className="text-muted-foreground">
                Phone: {phone}<br />
                Email: {email}
              </p>
              
              <div className="flex space-x-6 mt-6 uppercase tracking-widest text-xs font-semibold">
                {settings?.instagramUrl && (
                  <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    Instagram
                  </a>
                )}
                {settings?.facebookUrl && (
                  <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    Facebook
                  </a>
                )}
                {settings?.twitterUrl && (
                  <a href={settings.twitterUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    Twitter
                  </a>
                )}
              </div>
            </div>

            {/* Map Integration */}
            <div className="w-full h-64 bg-card border border-border flex items-center justify-center text-muted-foreground overflow-hidden">
              {settings?.googleMapsEmbedUrl ? (
                <iframe 
                  src={settings.googleMapsEmbedUrl} 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                  className="w-full h-full object-cover"
                ></iframe>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <span className="uppercase tracking-widest text-xs font-semibold">Map location coming soon</span>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card p-8 border border-border">
            <h2 className="text-2xl font-bold font-serif mb-6 text-primary">Make an Inquiry</h2>
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="uppercase tracking-widest text-xs font-semibold">Name</Label>
                <Input id="name" placeholder="John Doe" className="rounded-none border-border focus-visible:ring-primary bg-background" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email" className="uppercase tracking-widest text-xs font-semibold">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" className="rounded-none border-border focus-visible:ring-primary bg-background" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="subject" className="uppercase tracking-widest text-xs font-semibold">Subject</Label>
                <Input id="subject" placeholder="Reservation Inquiry" className="rounded-none border-border focus-visible:ring-primary bg-background" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message" className="uppercase tracking-widest text-xs font-semibold">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="How can we help you?" 
                  rows={5}
                  className="rounded-none border-border focus-visible:ring-primary bg-background resize-none" 
                />
              </div>
              
              <Button type="button" className="w-full rounded-none py-6 text-sm font-semibold uppercase tracking-widest bg-primary text-primary-foreground hover:bg-accent">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
