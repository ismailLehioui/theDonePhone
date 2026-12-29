import HomePage from "./(homepageLayout)/home/page";
import HomePageLayout from './(homepageLayout)/layout';
import { Metadata } from "next";
import { BRAND } from '@/constants/brand';

// Server-rendered homepage, refreshed by Vercel at most every 60 s (see lib/serverApi.ts).
export const revalidate = 60;

export const metadata: Metadata = {
  title: `${BRAND.name} | Vente et réparation`,
  description: `Vente, échange, accessoires et réparation de smartphones, tablettes, PC et Mac chez ${BRAND.name}.`,
}

export default function Home() {

  return (
      <HomePageLayout>
        <HomePage />
      </HomePageLayout>
  )
}