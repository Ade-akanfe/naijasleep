import Image from "next/image";
import Link from "next/link";

const AboutPageComponent = () => {
  return (
    <section className="px-6 py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold text-purple-800">
            About Our Providers
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Meet the experienced professionals behind the Sleep and Wellness
            Institute of Texas—committed to delivering compassionate,
            evidence-based care.
          </p>
        </div>

        {/* Provider 1 - Dr. Olaoye */}
        <div className="flex flex-col-reverse lg:flex-row gap-10 items-center">
          <div className="flex-1 space-y-5">
            <h2 className="text-2xl font-bold text-gray-800">
              Olatunji S. Olaoye, MD, FACP, FAASM
            </h2>
            <div className="space-y-4 text-gray-700 text-base leading-relaxed">
              <p>
                Dr. Olatunji S. Olaoye is a fellowship-trained and
                board-certified physician in Internal Medicine, Sleep Medicine,
                and Obesity Medicine. He is deeply committed to advancing
                patient-centered care in sleep and metabolic health.
              </p>
              <p>
                He also serves as a Clinical Assistant Professor of Medical
                Education at Texas A&M University College of Medicine, Houston
                Methodist Willowbrook Hospital.
              </p>
              <p>
                Dr. Olaoye completed his medical degree and a residency in
                Internal Medicine before pursuing fellowship training in Sleep
                Medicine. He expanded his expertise further with board
                certification in Obesity Medicine, recognizing the critical link
                between weight and sleep health.
              </p>
              <p>
                Known for his compassion, Dr. Olaoye prioritizes listening to
                patients, educating them, and tailoring individualized care
                plans. His clinical interests include sleep apnea, insomnia,
                circadian rhythm disorders, and weight-related sleep
                disturbances.
              </p>
              <p>
                As an educator, he mentors students on the integration of
                lifestyle medicine into clinical care. Outside of work, he
                enjoys soccer, ping-pong, reading, and participating in
                charitable events.
              </p>
            </div>
            <Link
              href="#"
              className="inline-block bg-purple-700 hover:bg-purple-600 text-white px-6 py-2 rounded-full transition-all duration-300 font-medium"
            >
              Schedule Your Appointment
            </Link>
          </div>
          <div className="w-full max-w-sm">
            <Image
              src="https://switexas.com/wp-content/uploads/2023/11/dr_olatunji_olaoye.jpeg"
              alt="Dr. Olatunji S. Olaoye"
              width={500}
              height={500}
              className="rounded-2xl shadow-xl object-cover w-full"
            />
          </div>
        </div>

        {/* Provider 2 - NP Idowu */}
        <div className="flex flex-col lg:flex-row-reverse  gap-10 items-center">
          <div className="flex-1 space-y-5">
            <h2 className="text-2xl font-bold text-gray-800">
              Idowu O., RN, MSN, AGNP-C
            </h2>
            <div className="space-y-4 text-gray-700 text-base leading-relaxed">
              <p>
                Ms. Idowu O. is a board-certified Nurse Practitioner (AANP) with
                a passion for integrative health and preventive care. She also
                holds certifications from the National Academy of Sports
                Medicine (NASM) and the Athletics and Fitness Association of
                America (AFAA) as a certified Fitness Instructor.
              </p>
              <p>
                Bridging the gap between clinical care and active wellness, she
                founded an online women&apos;s fitness community where she leads live
                group sessions twice a week. These sessions combine
                evidence-based exercise programs with health education in a
                supportive and inclusive environment.
              </p>
              <p>
                In her clinical practice, Ms. Idowu is known for her
                approachable demeanor and holistic mindset. She integrates
                fitness, nutrition, and chronic disease prevention into
                individualized care strategies, always aligned with her
                patients&apos; goals and challenges.
              </p>
              <p>
                Whether in-person or virtually, she remains dedicated to
                promoting both physical and mental well-being through
                compassionate, personalized care.
              </p>
            </div>
            <Link
              href="#"
              className="inline-block bg-purple-700 hover:bg-purple-600 text-white px-6 py-2 rounded-full transition-all duration-300 font-medium"
            >
              Book a Consultation
            </Link>
          </div>
          <div className="w-full max-w-sm">
            <Image
              src="https://switexas.com/wp-content/uploads/2023/11/idowu_n.jpeg?w=819"
              alt="Idowu O. – Nurse Practitioner"
              width={500}
              height={500}
              className="rounded-2xl shadow-xl object-cover w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPageComponent;
