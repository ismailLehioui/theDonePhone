import 'remixicon/fonts/remixicon.css'
import Providers from '@/lib/Providers'
import './globals.css'
import type { Metadata } from 'next'
// One font for the whole app (public site and dashboard): Inter, self-hosted by Next.
import { shopFont } from '@/utils/fonts'
import { tokensCss } from '@/styles/theme'
import { BRAND } from '@/constants/brand';

export const metadata: Metadata = {
  title: BRAND.name,
  description: `${BRAND.name} - Vente, échange, accessoires, réparation de smartphones, tablettes, PC et Mac`,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        {/* Design tokens as CSS variables, generated from src/styles/theme.ts */}
        <style dangerouslySetInnerHTML={{ __html: tokensCss }} />
      </head>
      <body className={shopFont.variable}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
