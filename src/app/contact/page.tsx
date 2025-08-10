import ContactPageComponent from "@/components/contact/contactContent";
import ContactLandingPage from "@/components/contact/contactHome";
import { metadata as MetaDataVal } from "./metadata";

export const metadata = MetaDataVal;

const ContactPage = () => {
  return (
    <div className="w-full">
      <ContactLandingPage />
      <ContactPageComponent />
    </div>
  );
};

export default ContactPage;
