import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { BUSINESS, TELEGRAM_SUPPORT_URL } from '../config/site'

const UPDATED = '1 January 2027'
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
      {!BUSINESS.email && !BUSINESS.phone && (
        <li className="flex items-center gap-3"><Send className="h-4 w-4 text-violet-300" /><a className="text-white hover:underline" href={TELEGRAM_SUPPORT_URL} target="_blank" rel="noopener noreferrer">Telegram Support</a></li>
      )}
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
        <p>If you have a complaint, write to us with your name, email and payment ID. We acknowledge complaints within 48 hours and aim to resolve them within 7 working days.</p>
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
          'On this website: only what you type into the membership form (your name, WhatsApp number, Telegram username, city, and optionally your interests and message). We use it only to contact you about the membership.',
          'When you pay: Instamojo collects your name, email, phone and payment details to process the payment and deliver your file. We receive your name, email, phone and payment ID, not your card or bank details.',
          'If you buy: what you bought, the amount and the payment reference.',
        ]} />
      </div>
      <div>
        <H>What we do not collect</H>
        <p>We never see or store your card, UPI or bank details. Payments are handled by the payment provider, under its own privacy policy.</p>
      </div>
      <div>
        <H>How we use it</H>
        <UL items={[
          'To give you access to what you bought.',
          'To send messages about your purchases.',
          'To answer your support requests.',
        ]} />
      </div>
      <div>
        <H>Who we share it with</H>
        <p>We do not sell your personal data. We share it only with the services that run ONEZYRA: Instamojo (payments and file delivery) and Vercel (website hosting and storage of form details). Our guides may link to third-party apps and websites. If you sign up there, your details go to them under their own privacy policy.</p>
      </div>
      <div>
        <H>Your choices</H>
        <p>You can ask us to correct or delete your data at any time by contacting us. Records of payments may be kept as long as the law requires.</p>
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
      <p>By using onezyra.in or buying ONEZYRA content, you agree to these terms with {who}.</p>
      <div>
        <H>What we offer</H>
        <p>
          ONEZYRA offers digital learning content: earning app guides, practical courses, unique career guides and a loan guide. Paid guides are sold as downloadable PDFs. The price is shown on our website and on the secure Instamojo payment page before you pay. After payment, you get the file right away as a download and by email.
        </p>
      </div>
      <div>
        <H>Personal use</H>
        <p>Your access is for your personal use. Do not share, copy or resell the content.</p>
      </div>
      <div>
        <H>Our role</H>
        <p>ONEZYRA is an education and information platform. We are not a lender, an employer, a recruitment company or a placement agency. Loans are approved only by the lender you apply with, jobs are offered by employers, and earnings depend on each platform and on your effort. We do not guarantee income, loan approval or a job.</p>
      </div>
      <div>
        <H>Third-party links</H>
        <p>We link to apps and websites run by others. Their terms apply when you use them, and we are not responsible for their services.</p>
      </div>
      <div>
        <H>Refunds</H>
        <p>See our <a href="/refund" className="text-violet-300 underline">Refund Policy</a>.</p>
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
      <p>ONEZYRA sells digital content that is delivered right after payment, so purchases cannot be cancelled once access is given.</p>
      <div>
        <H>When you get a full refund</H>
        <UL items={[
          'You were charged more than once for the same purchase.',
          'Money was deducted but you did not get access, and we could not fix it within 48 hours.',
        ]} />
      </div>
      <div>
        <H>How to ask</H>
        <p>Contact us within 7 days of the payment with your name, the email you paid with and the Instamojo payment ID. Approved refunds go back to your original payment method within 5–7 working days.</p>
      </div>
      <div>
        <H>Contact</H>
        <ContactLines />
      </div>
    </Shell>
  )
}

export function Delivery() {
  return (
    <Shell title="Shipping & Delivery Policy">
      <p>ONEZYRA sells only digital products (PDF guides). Nothing is shipped by post or courier, and there are no shipping charges.</p>
      <div>
        <H>How you receive your purchase</H>
        <UL items={[
          'Payments are processed securely by Instamojo.',
          'Right after a successful payment, you can download your PDF from the payment confirmation page.',
          'A download link is also sent to the email address you enter at checkout.',
        ]} />
      </div>
      <div>
        <H>Delivery time</H>
        <p>Delivery is instant. If you do not receive the file within 2 hours, check your spam folder, then contact us with your payment ID and we will send it within 24 hours.</p>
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
      <p>This page does not exist. <a href="/" className="text-violet-300 underline">Go to the home page</a>.</p>
    </Shell>
  )
}
