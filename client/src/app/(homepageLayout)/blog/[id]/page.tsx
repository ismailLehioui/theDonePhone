import BlogDetail from "@/components/homepageUI/BlogDetail";
import { Metadata } from "next";
import { BRAND } from '@/constants/brand';

const metadata: Metadata = {
    title: `${BRAND.name} | Actualités`,
    description: `Actualités ${BRAND.name}`,
  }

const BlogDetailPage = ({ params }: { params: any }) => {
    const {id} = params;
    return (
        <div>
            <BlogDetail id={id}/>
        </div>
    )
}

export default BlogDetailPage;