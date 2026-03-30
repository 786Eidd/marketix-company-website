"use client";

import Image from "next/image";
import teamImg from '@/app/assets/about/teamImg.png';

const teamMembers = [
  {
    name: "Ali Khan",
    role: "Frontend Developer",
    image: "/team/member1.jpg",
  },
  {
    name: "Ahmed Raza",
    role: "Backend Developer",
    image: "/team/member2.jpg",
  },
  {
    name: "Usman Tariq",
    role: "UI/UX Designer",
    image: "/team/member3.jpg",
  },
  {
    name: "Hassan Ali",
    role: "Project Manager",
    image: "/team/member4.jpg",
  },
  {
    name: "Zain Malik",
    role: "DevOps Engineer",
    image: "/team/member5.jpg",
  },
  {
    name: "Bilal Ahmed",
    role: "QA Engineer",
    image: "/team/member6.jpg",
  },
  {
    name: "Saad Khan",
    role: "Mobile Developer",
    image: "/team/member7.jpg",
  },
];

export default function TeamPage() {
  return (
    <div className=" ">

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
            Meet Our Team
          </h1>
        </div>

      </section>

      {/* 🔹 Team Grid */}
      <div className="max-w-6xl mx-auto py-4" style={{marginTop: '32px' ,  marginBottom: '32px'}}>
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="relative group bg-white/60 backdrop-blur-lg border border-white/40 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="relative w-full h-64 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Overlay Effect */}
              <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 transition duration-300"></div>

              {/* Content */}
              <div className="p-5 text-center">
                <h2 className="text-lg font-semibold text-gray-800">
                  {member.name}
                </h2>
                <p className="text-blue-600 text-sm mt-1">
                  {member.role}
                </p>
              </div>

              {/* Bottom Glow */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-300 opacity-0 group-hover:opacity-100 transition"></div>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}