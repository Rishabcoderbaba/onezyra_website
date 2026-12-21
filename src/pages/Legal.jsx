import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { BUSINESS, TELEGRAM_SUPPORT_URL, PRODUCTS, ALL_ACCESS } from '../config/site'

const UPDATED = '21 December 2026'
const who = BUSINESS.legalName ? `${BUSINESS.name} (operated by ${BUSINESS.legalName})` : BUSINESS.name

function Shell({ title, children }) {
  return (
    <section className="pb-24 pt-28 sm:pt-36">
      <article className="container-x max-w-3xl">
        <p className="text-sm text-muted">Last updated: {UPDATED}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">{title}</h1>
        <div className="legal mt-10 space-y-8 text-[15px] leading-relaxed text-soft sm:text-base">{children}</div>
      </article>
    </section>
  )
}

const H = ({ children }) => <h2 className="mb-3 text-lg font-semibold text-white sm:text-xl">{children}</h2>
const UL = ({ items }) => (
  <ul className="list-disc space-y-1.5 pl-5 marker:text-violet-400">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
)

function ContactLines() {
  return (
    <ul className="space-y-3">
      {BUSINESS.email && (
        <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-violet-300" /><a className="text-white hover:underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
      )}
      {BUSINESS.phone && (
        <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-violet-300" /><span className="text-white">{BUSINESS.phone}</span></li>
      )}
      {BUSINESS.address && (
        <li className="flex items-start gap-3"><MapPin className="mt-1 h-4 w-4 text-violet-300" /><span className="text-white">{BUSINESS.address}</span></li>
      )}
      <li className="flex items-center gap-3"><Send className="h-4 w-4 text-violet-300" /><a className="text-white hover:underline" href={TELEGRAM_SUPPORT_URL} target="_blank" rel="noopener noreferrer">Telegram Support</a></li>
    </ul>
  )
}

export function Contact() {
  return (
    <Shell title="Contact us">
      <p>Questions about ONEZYRA, a payment or your access? We usually reply within 24 hours.</p>
      {BUSINESS.legalName && <p className="text-white">{BUSINESS.legalName}</p>}
      <ContactLines />
      <div>
        <H>Grievances</H>
        <p>If you have a complaint, write to us with your registered email and order details. We acknowledge complaints within 48 hours and aim to resolve them within 7 working days.</p>
      </div>
    </Shell>
  )
}

export function Privacy() {
  return (
    <Shell title="Privacy Policy">
      <p>This policy explains what {who} collects when you use onezyra.in, and how it is used.</p>
      <div>
        <H>What we collect</H>
        <UL items={[
          'Account details: your name, email address and, if you choose to give it, your mobile number.',
          'Purchase details: what you bought, the amount, the date and the Razorpay order and payment IDs.',
          'Basic technical data needed to run the site securely, such as your browser type.',
        ]} />
      </div>
      <div>
        <H>What we do not collect</H>
        <p>We never see or store your card, UPI or bank details. Payments are processed by Razorpay, under Razorpay's own privacy policy.</p>
      </div>
      <div>
        <H>How we use it</H>
        <UL items={[
          'To create your account and give you access to what you bought.',
          'To send messages about your account and purchases.',
          'To answer your support requests.',
        ]} />
      </div>
      <div>
        <H>Who we share it with</H>
        <p>We do not sell your personal data. We share it only with the services that run ONEZYRA: Supabase (accounts and database), Razorpay (payments) and Vercel (hosting). Some sections link to third-party apps, lenders and employers. If you fill in a form on their site, your details go to them under their own privacy policy, and only with your consent.</p>
      </div>
      <div>
        <H>Your choices</H>
        <p>You can ask us to correct or delete your account and data at any time by contacting us. Records of payments may be kept as long as the law requires.</p>
      </div>
      <div>
        <H>Contact</H>
        <ContactLines />
      </div>
    </Shell>
  )
}

export function Terms() {
  return (
    <Shell title="Terms & Conditions">
      <p>By creating an account or buying on onezyra.in, you agree to these terms with {who}.</p>
      <div>
        <H>What you buy</H>
        <p>
          ONEZYRA sells digital access to curated information: {PRODUCTS.map((p) => p.name).join(', ')}, each for ₹{PRODUCTS[0].price}, or {ALL_ACCESS.name} to all of them for ₹{ALL_ACCESS.price}. Prices include applicable taxes unless stated otherwise. Access is delivered in your member area on this website and, where offered, in a private Telegram group.
        </p>
      </div>
      <div>
        <H>Your account</H>
        <p>Your access is for your personal use. Keep your password safe and do not share your account or resell the content.</p>
      </div>
      <div>
        <H>Our role</H>
        <p>ONEZYRA is a service provider and opportunity discovery platform. We are not a lender, an employer or a recruitment company. Loans are approved by lenders, jobs are offered by employers, and earnings depend on each platform and on your effort. We do not guarantee income, loan approval or a job.</p>
      </div>
      <div>
        <H>Third-party links</H>
        <p>We link to apps and websites run by others. Their terms apply when you use them, and we are not responsible for their services.</p>
      </div>
      <div>
        <H>Refunds</H>
        <p>See our <Link to="/refund" className="text-violet-300 underline">Refund Policy</Link>.</p>
      </div>
      <div>
        <H>Law</H>
        <p>These terms are governed by the laws of India{BUSINESS.city ? `, and the courts of ${BUSINESS.city} have jurisdiction` : ''}.</p>
      </div>
      <div>
        <H>Contact</H>
        <ContactLines />
      </div>
    </Shell>
  )
}

export function Refund() {
  return (
    <Shell title="Refund & Cancellation Policy">
      <p>ONEZYRA sells digital access that unlocks immediately after payment, so purchases cannot be cancelled once access is given.</p>
      <div>
        <H>When you get a full refund</H>
        <UL items={[
          'You were charged more than once for the same purchase.',
          'Money was deducted but your access did not unlock, and we could not fix it within 48 hours.',
        ]} />
      </div>
      <div>
        <H>How to ask</H>
        <p>Contact us within 7 days of the payment with your registered email and the Razorpay payment ID. Approved refunds go back to your original payment method within 5–7 working days.</p>
      </div>
      <div>
        <H>Contact</H>
        <ContactLines />
      </div>
    </Shell>
  )
}

export function NotFound() {
  return (
    <Shell title="Page not found">
      <p>This page does not exist. <Link to="/" className="text-violet-300 underline">Go to the home page</Link>.</p>
    </Shell>
  )
}
