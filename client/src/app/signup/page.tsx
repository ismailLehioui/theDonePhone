import SignUP from "@/components/SignUp/signup";
import { Metadata } from "next";
import { BRAND } from '@/constants/brand';

export const metadata: Metadata = {
    title: `${BRAND.name} | Inscription`,
    description: `Créer un compte ${BRAND.name}`,
  }
const SignUpPage = () => {
    return (
        <>
          <SignUP/>
        </>
    )
}

export default SignUpPage;