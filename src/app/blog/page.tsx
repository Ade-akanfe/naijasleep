import BlogLandingPageContent from "@/components/blog/blogContent";
import BlogLandingPage from "@/components/blog/blogHome";
import Footer from "@/components/homepage/footer";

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
