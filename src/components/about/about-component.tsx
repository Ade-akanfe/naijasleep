import Image from "next/image";
import Link from "next/link";

const AboutPageComponent = () => {
  return (
    <section className="px-6 py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Page Title */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-purple-800">
            About Our Providers
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Meet the experienced professionals behind the Sleep and Wellness
            Institute of Texas.
          </p>
        </div>

        {/* Dr. Olatunji Section */}
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/11/dr_olatunji_olaoye.jpeg"
            alt="Dr. Olatunji S. Olaoye"
            width={500}
            height={500}
            className="w-full max-w-sm rounded-2xl shadow-lg object-cover"
          />
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Olatunji S. Olaoye, MD FACP dABSM dABOM
            </h2>
            <p className="text-gray-700">
              Dr. Olatunji S. Olaoye is a fellowship-trained Sleep Medicine
              Specialist with over 18 years of experience. He’s board-certified
              in Internal Medicine, Sleep Medicine, and Obesity Medicine.
            </p>
            <p className="text-gray-700">
              He treats complex sleep conditions like obstructive/central sleep
              apnea, narcolepsy, restless leg syndrome, insomnia, and weight
              disorders with compassionate, respectful care.
            </p>
            <p className="text-gray-700">
              Dr. Olaoye completed his residency at St. Vincent Charity Medical
              Center in Cleveland, OH and a fellowship at the Medical College of
              Wisconsin.
            </p>
            <p className="text-gray-700">
              Outside of work, he enjoys soccer, ping-pong, reading, and
              charity. He partners closely with other providers to deliver
              collaborative care.
            </p>
            <Link
              href="#"
              className="inline-block mt-4 bg-purple-700 hover:bg-purple-600 text-white px-6 py-2 rounded-full transition font-medium"
            >
              Schedule Your Appointment
            </Link>
          </div>
        </div>

        {/* Nurse Practitioner Idowu Section */}
        <div className="flex flex-col lg:flex-row-reverse gap-10 items-start">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/11/idowu_n.jpeg?w=819"
            alt="Idowu O. – Nurse Practitioner"
            width={500}
            height={500}
            className="w-full max-w-sm rounded-2xl shadow-lg object-cover"
          />
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Idowu O. – RN, MSN, Nurse Practitioner
            </h2>
            <p className="text-gray-700">
              Ms. ID is a compassionate nurse practitioner with a passion for
              high-quality, patient-centered care. She promotes holistic
              wellness, preventive health, and fosters strong patient-provider
              relationships.
            </p>
            <p className="text-gray-700">
              Her approach empowers patients through open communication and
              education, ensuring they take an active role in their healthcare
              journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPageComponent;
