import Image from "next/image";

export default function Home() {
  return (
    <>
      <div>
        <div className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 text-white">
          <div className="text-center text-gray-900 ">
            <h1 className="text-6xl font-semibold leading-tight ">Transforming <span className="text-blue-700">Visions into</span> <br /> Digital Reality</h1>
            <p className="w-6/12 m-auto my-4 text-lg leading-relaxed text-gray-700 tracking-wider">We are a full-service website design, development and digital marketing company specializing in SEO, content marketing that grows brands.</p>
            <button className="bg-blue-700 border-2 border-blue-700 w-2/12 h-14 text-white rounded-full cursor-pointer hover:bg-white hover:text-blue-700"> Descover More </button>
          </div>
        </div>
      </div>
    </>
  );
}
