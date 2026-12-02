import type { Metadata } from 'next'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { SupportGate } from '@/components/forms/SupportGate'

export const metadata: Metadata = {
  title: 'Support',
  description:
    'Get help with Zero-Channel and AFOT products. Submit a bug report, feature request, or installation support ticket.',
  openGraph: {
    title: 'Support | AFOT',
    description: 'Official customer and technical support for AFOT and Zero-Channel.',
  },
}

const supportChannels = [
  {
    label: 'Support Email',
    value: 'allforonetech.in@gmail.com',
    href: 'mailto:allforonetech.in@gmail.com?subject=Support%20Request',
  },
  {
    label: 'Phone Support',
    value: '+91 9025486458',
    href: 'tel:+919025486458',
  },
  {
    label: 'WhatsApp Support',
    value: '+91 8925667025',
    href: 'https://wa.me/918925667025?text=Hello%20AFOT%20Support,%20I%20need%20assistance.',
  },
  {
    label: 'Zero-Channel GitHub Issues',
    value: 'ALL-FOR-ONE-TECH/ZC-Web/issues',
    href: 'https://github.com/ALL-FOR-ONE-TECH/ZC-Web/issues',
  },
]

export default function SupportPage() {
  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Left Side - Support Info */}
            <div className="lg:col-span-2">
              <SectionHeading
                label="Customer & Technical Support"
                title="How Can We Help?"
                description="Need help with Zero-Channel installation, SmartScreen, bug reports, or an AFOT service? Complete the verification check to open our support ticket form."
                centered={false}
              />

              <div className="space-y-4">
                {supportChannels.map((item) => (
                  <GlassCard key={item.label} hover={false} className="p-4">
                    <p className="text-gray-400 text-sm">{item.label}</p>
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-white hover:text-violet-400 transition-colors font-medium break-all"
                    >
                      {item.value}
                    </a>
                  </GlassCard>
                ))}
              </div>

              <GlassCard hover={false} className="mt-6 p-5">
                <h3 className="text-base font-semibold text-white mb-2">Support Hours</h3>
                <p className="text-gray-400 text-sm">
                  Monday – Friday: 9:00 AM – 5:00 PM IST. Security &amp; critical bug reports are reviewed on priority.
                </p>
              </GlassCard>
            </div>

            {/* Right Side - Anti-Spam Protected Support Form */}
            <div className="lg:col-span-3">
              <GlassCard hover={false} className="p-6 sm:p-8">
                <h2 className="text-2xl font-semibold text-white mb-2">Submit a Support Ticket</h2>
                <p className="text-gray-400 text-sm mb-6">
                  Protected against automated spam submissions.
                </p>
                <SupportGate />
              </GlassCard>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
