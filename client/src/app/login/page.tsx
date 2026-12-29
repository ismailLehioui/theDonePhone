import LoginPage from "@/components/Login/Login";
import { Metadata } from "next";
import { BRAND } from '@/constants/brand';

export const metadata: Metadata = {
    title: `${BRAND.name} | Connexion`,
    description: `Connexion à ${BRAND.name}`,
  }
const Login = () => {
    return (
        <>
            <LoginPage />
        </>
    )
}

export default Login;