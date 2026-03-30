'use client'
import Image from "next/image";
import teamImg from '@/app/assets/about/teamImg.png';
import VisionMissionGoals from "@/components/VisionMissionGoals";

export default function page() {

  return (
    <main className="font-sans text-gray-800 overflow-x-hidden">
      <section
        className="relative overflow-hidden flex items-center"
        style={{ height: '500px' }}
      >

        <Image
          src={teamImg}
          alt="About our team"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute bg-gradient-to-r flex items-center from-gray-900 via-gray-900/55 to-gray-900/60 text-white h-full w-full  top-0 z-10">
          <h1 className="text-5xl font-bold w-10/12 m-auto text-white">
            About Our Company
          </h1>
        </div>

      </section>


      <div className="w-10/12 mt-12 m-auto">
        <h1 className="py-12 text-4xl font-semibold text-gray-800 tracking-wider">We are digital creative agency in Chitral</h1>
        <div className="   text-gray-700 ">
          <p className="py-3">Hub Be-Connect is a start-up tech company in the Chitral District. since the company stands on the notion of digital skills as an academic initiative, we are offering short courses & diploma courses</p>
          <p className="py-3">Hub Beconnect is dedicated to equipping individuals and organizations with the vital freelancing skills necessary to thrive in the modern digital landscape. Founded on the principles of innovation, excellence, and community, we provide top-tier training in essential areas such as bookkeeping and graphic designing.</p>
          <p className="py-3">At Hub Beconnect, we are committed to exceptional service and integrity.</p>
          <p className="py-3">Our team of experienced professionals understands the unique needs of our clients, offering tailored solutions that help them navigate complexity, seize opportunities, and excel in their careers. By fostering a supportive community of skilled professionals, we enable collaboration, knowledge sharing, and mutual growth.

          </p>
          <p className="py-3"> 
            Join us at Hub Beconnect and take the next step in your professional journey. Together, we can achieve excellence and strategic success
          </p>
        </div>
        <div className="my-3 flex gap-3 items-center" style={{height: '400px'}}>
          <div className="w-8/12  overflow-hidden h-full" >
            <Image src={teamImg} alt="image loading" className="object-center rounded-md"/>
          </div>
          <div className="w-4/12  overflow-hidden h-full" >
            <Image src={teamImg} alt="image loading" className="object-cover rounded-md h-full"/>
          </div>
        </div>

        <div className="">
            <VisionMissionGoals/>
        </div>
        <div className="py-7">
          <iframe className="w-full h-80" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1119.2950351033119!2d74.35542662615921!3d35.9151042980675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e649e3642543b1%3A0x40fd0ca3ca17282b!2sGilgit!5e0!3m2!1sen!2s!4v1773793267224!5m2!1sen!2s"   loading="lazy" ></iframe>
        </div>
      </div>
    </main>
  );
}