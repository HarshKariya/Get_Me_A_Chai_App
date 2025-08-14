import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="flex flex-col gap-4 items-center text-white h-auto min-h-[44vh] px-5 md:px-0 py-10 text-sm md:text-base text-center">
        <div className="font-bold flex flex-wrap gap-2 text-3xl md:text-5xl justify-center items-center">
          Buy Me a Chai{" "}
          <span>
            <img className="invertImg" width={64} md-width={86} src="/tea.gif" alt="Chai" />
          </span>
        </div>
        <p className="max-w-xl">
          Order your favorite chai online and enjoy it at home or on the go.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <Link href="/Login">
            <button
              type="button"
              className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg px-5 py-2.5 text-sm cursor-pointer"
            >
              Start Here
            </button>
          </Link>
          <Link href="/about">
            <button
              type="button"
              className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg px-5 py-2.5 text-sm cursor-pointer"
            >
              Read More
            </button>
          </Link>
        </div>
      </div>

      {/* Divider */}
      <div className="bg-white h-1 opacity-10"></div>

      {/* Features Section */}
      <div className="container mx-auto pb-20 pt-14 px-5">
        <h1 className="text-2xl font-bold text-center mb-14">
          Your Fans Can Buy You A Chai
        </h1>
        <div className="flex flex-col sm:flex-row gap-10 sm:gap-5 justify-center items-center">
          <div className="space-y-2 flex flex-col justify-center items-center max-w-xs text-center">
            <img className="bg-slate-400 rounded-full p-2" width={88} src="/man.gif" alt="Fans" />
            <p className="font-bold">Fans Want To Help</p>
            <p>Your Fans Are Available To Help You</p>
          </div>
          <div className="space-y-2 flex flex-col justify-center items-center max-w-xs text-center">
            <img className="bg-slate-400 rounded-full p-2" width={88} src="/coin.gif" alt="Talent" />
            <p className="font-bold">Show Your Talent</p>
            <p>Let the world see your creativity</p>
          </div>
          <div className="space-y-2 flex flex-col justify-center items-center max-w-xs text-center">
            <img className="bg-slate-400 rounded-full p-2" width={88} src="/group.gif" alt="Community" />
            <p className="font-bold">Build Your Community</p>
            <p>Connect with like-minded supporters</p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="bg-white h-1 opacity-10"></div>

      {/* YouTube Section */}
      <div className="text-white container mx-auto pb-20 pt-14 flex flex-col items-center justify-center px-5">
        <h2 className="text-3xl font-bold text-center mb-10">Learn more about us</h2>
        <div className="w-full md:w-3/4 lg:w-1/2 aspect-video">
          <iframe
            className="w-full h-full rounded-lg"
            src="https://www.youtube.com/embed/6Jfk8ic3KVk"
            title="Learn More About Us"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </>
  );
}
