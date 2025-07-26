import ContactPageComponent from "@/components/contact/contactContent";
import ContactLandingPage from "@/components/contact/contactHome";

const ContactPage = () => {
  return (
    <div className="w-full">
      <ContactLandingPage />
      <ContactPageComponent />
    </div>
  );
};

export default ContactPage;
