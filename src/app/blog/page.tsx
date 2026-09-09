import BlogLandingPageContent from "@/components/blog/blogContent";
import Footer from "@/components/homepage/footer";

import { metadata } from "./metadata";

export { metadata };

const BlogPage = () => {
  return (
    <>
      <BlogLandingPageContent />
      <Footer />
    </>
  );
};

export default BlogPage;
