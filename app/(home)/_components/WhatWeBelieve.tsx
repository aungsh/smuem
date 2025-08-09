export default function WhatWeBelieve() {
  return (
    <>
      <div className="h-screen bg-zinc-900 text-white px-10 py-20">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="text-4xl font-bold md:w-1/2">What We Believe</div>
          <div className="md:w-1/2">
            Founded in 2012, SMU Emerging Markets (SEM) is a student initiative
            that aims to be a global and interactive business collaboration
            center for research on emerging markets. We recognise the importance
            of equipping members with a keen acumen for issues and global
            developments pertaining to Emerging Markets.
          </div>
        </div>
        <div className="flex items-center justify-center p-4">
          <div className="relative overflow-hidden rounded-2xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 w-full max-w-4xl aspect-video">
            <video
              src="/hero_video.MOV"
              muted
              loop
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center text-4xl md:text-6xl lg:text-8xl font-bold text-white">
              Tomorrow's
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
