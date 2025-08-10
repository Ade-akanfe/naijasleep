import BlogLandingPageContent from "@/components/blog/blogContent";
import BlogLandingPage from "@/components/blog/blogHome";
import Footer from "@/components/homepage/footer";

import { metadata } from "./metadata";

export { metadata };

const BlogPage = () => {
  return (
    <>
      <BlogLandingPage />
      <BlogLandingPageContent />
      <Footer />
    </>
  );
};

export default BlogPage;
