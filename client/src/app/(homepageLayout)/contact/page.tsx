import ContactUs from '@/components/homepageUI/ContactUs';
import { Metadata } from 'next';
import { BRAND } from '@/constants/brand';

export const metadata: Metadata = {
  title: `${BRAND.name} | Contact`,
  description: `Contactez ${BRAND.name} par téléphone, adresse ou WhatsApp pour vos questions et demandes de réparation.`,
}

const ContactPage = () => {
  return (
    <main>
      <ContactUs />
    </main>
  )
}

export default ContactPage;