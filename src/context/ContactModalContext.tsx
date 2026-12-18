import { createContext, useContext, useState, ReactNode } from 'react'
import { whatsappUrl } from '../constants/contact'

export interface ContactModalInitial {
  service_interest?: string
}

interface ContactModalContextType {
  isOpen: boolean
  initialData: ContactModalInitial | null
  openModal: (initial?: ContactModalInitial) => void
  closeModal: () => void
}

const ContactModalContext = createContext<ContactModalContextType | undefined>(undefined)

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [initialData, setInitialData] = useState<ContactModalInitial | null>(null)

  return (
    <ContactModalContext.Provider
      value={{
        isOpen,
        initialData,
        // Every "Get in touch" CTA now opens a WhatsApp chat instead of the backend contact form.
        openModal: (initial) => {
          const interest = initial?.service_interest
          const message = interest
            ? `Hi Time Business Group, I'm interested in ${interest}.`
            : 'Hi Time Business Group, I would like to discuss a project.'
          window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
        },
        closeModal: () => {
          setIsOpen(false)
          setInitialData(null)
        },
      }}
    >
      {children}
    </ContactModalContext.Provider>
  )
}

export function useContactModal() {
  const ctx = useContext(ContactModalContext)
  if (!ctx) throw new Error('useContactModal must be used within ContactModalProvider')
  return ctx
}
