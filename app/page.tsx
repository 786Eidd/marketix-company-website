import Image from "next/image";
import { FaFileAlt, FaCheck, FaPaintBrush, FaBook, FaVideo, FaCode, FaLaptop, FaBullhorn } from 'react-icons/fa';
import teamImg from '@/app/assets/about/teamImg.png'
import TestimonialSlider from "@/components/TestimonialSlider";
import {testimonials} from '@/app/data/testimonials'
import FAQ from "@/components/FAQ";

export default function Home() {

  const services = [
    {
      id: 1,
      title: 'Graphic Design',
      description:
        'We provide professional graphic design services, crafting visually stunning and impactful designs.',
      icon: <FaPaintBrush className="  w-10 h-10" />,
    },
    {
      id: 2,
      title: 'Bookkeeping',
      description:
        'Accurate bookkeeping solutions to help you manage finances efficiently and stay organized.',
      icon: <FaBook className="  w-10 h-10" />,
    },
    {
      id: 3,
      title: 'Video Editing',
      description:
        'Professional video editing services to enhance your content with high-quality visuals.',
      icon: <FaVideo className="  w-10 h-10" />,
    },
    {
      id: 4,
      title: 'Web Development',
      description:
        'Build responsive and high-performance websites using the latest technologies for a seamless digital presence.',
      icon: <FaCode className="  w-10 h-10" />,
    },
    {
      id: 5,
      title: 'UI/UX Design',
      description:
        'Design intuitive user interfaces and engaging experiences to delight your users and increase conversions.',
      icon: <FaLaptop className=" w-10 h-10" />,
    },
    {
      id: 6,  
      title: 'Digital Marketing',
      description:
        'Boost your online presence and reach your target audience with effective digital marketing strategies.',
      icon: <FaBullhorn className=" w-10 h-10" />,
    },
  ];

  return (
    <>
      <div>
        <div className="h-screen flex items-center justify-center bg-gradient-to-r  from-blue-100 via-blue-200 to-blue-100 text-white">
          <div className="text-center text-gray-900 ">
            <h1 className="text-6xl font-semibold leading-tight ">Transforming <span className="text-blue-700">Visions into</span> <br /> Digital Reality</h1>
            <p className="w-6/12 m-auto my-4 text-lg leading-relaxed text-gray-700 tracking-wider">We are a full-service website design, development and digital marketing company specializing in SEO, content marketing that grows brands.</p>
            <button className="bg-blue-700 border-2 border-blue-700 w-2/12 h-14 text-white rounded-full cursor-pointer hover:bg-white hover:text-blue-700"> Descover More </button>
          </div>
        </div>
      </div>

      {/* about company short description */}
      <section className="bg-gray-100 py-12">
        <div className=" w-10/12 mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-blue-500 font-semibold flex items-center mb-2">
              <FaFileAlt className="mr-2" /> About Our Company
            </p>
            <h2 className="text-5xl font-bold mb-6 leading-tight text-gray-900">
              We are digital creative agency in Chitral
            </h2>
            <p className="text-gray-600 mb-4">
              Hub Be-Connect is a dynamic tech start-up based in Chitral, dedicated to equipping
              individuals and businesses with essential freelancing skills. We offer short courses
              and diplomas in areas like bookkeeping and graphic design, empowering professionals to
              thrive in the digital economy.
            </p>
            <p className="text-gray-600 mb-6">
              Rooted in innovation and community, we foster growth through tailored training,
              collaboration, and knowledge sharing. Our expert team is committed to integrity,
              excellence, and creating opportunities that drive success.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center">
                <FaCheck className="text-blue-500 mr-2" />
                <span>All In One IT Solution Company</span>
              </div>
              <div className="flex items-center">
                <FaCheck className="text-blue-500 mr-2" />
                <span>Amazing Expert Teams</span>
              </div>
              <div className="flex items-center">
                <FaCheck className="text-blue-500 mr-2" />
                <span>Quality Solution For Business</span>
              </div>
              <div className="flex items-center">
                <FaCheck className="text-blue-500 mr-2" />
                <span>24/7 Quick Supports</span>
              </div>
            </div>

            <button className="bg-blue-700 cursor-pointer border-2 border-blue-700 text-white px-6 py-3 rounded-md hover:bg-white hover:text-blue-700 transition">
              LEARN MORE ➔
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div className="rounded-lg h-80 overflow-hidden">
              <Image
                src={teamImg}
                alt="Team 1"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center  gap-4">
              <div className="rounded-lg w-8/12 h-64 overflow-hidden">
                <Image
                  src={teamImg}
                  alt="Team 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg w-4/12 h-full  overflow-hidden">
                <Image
                  src={teamImg}
                  alt="Team 3"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ///service sections */}
      <section className="py-20 bg-gray-50">
        <div className="w-10/12 mx-auto px-6 lg:px-20 text-center">
          <p className="text-blue-700 font-medium mb-2">Our Latest Services</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-12 leading-tight">
            What Kind of Services <br /> We are Offering
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white hover:bg-gray-100 rounded-xl shadow-lg p-8 text-left transform transition duration-500 hover:scale-105 hover:shadow-2xl"
              >
                <div className="mb-6 text-blue-500">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <button className="text-gray-900 font-medium border border-gray-300 rounded-full cursor-pointer px-5 py-2 hover:bg-blue-700 hover:text-white transition">
                  DISCOVER MORE
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* //slider sections */}
      <section>
            <TestimonialSlider testimonials={testimonials} />
      </section>

      {/* FAQ sections */}
      <section>
            <FAQ/>
      </section>
    </>
  );
}
