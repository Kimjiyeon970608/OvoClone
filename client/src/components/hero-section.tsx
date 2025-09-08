interface HeroSectionProps {}

export default function HeroSection({}: HeroSectionProps) {
  return (
    <section className="pt-20 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="space-y-8">
            <h1 
              className="text-[4rem] sm:text-[5rem] lg:text-[6rem] xl:text-[7rem] font-black uppercase leading-none tracking-tight"
              data-testid="text-main-title"
            >
              ART DIRECTION<br />PHOTOS
            </h1>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-4 h-4 bg-black" data-testid="element-black-square"></div>
                <p className="text-sm leading-relaxed max-w-md" data-testid="text-intro">
                  Hello there! I'm Yoru, a 23-year-old photographer deeply passionate about capturing the essence of moments through my lens. Photography isn't just a profession for me; it's a way of life, an art form that allows me to express emotions and stories in the most captivating way possible.
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="w-16 h-1 bg-black" data-testid="element-line-1"></div>
                <div className="w-20 h-1 bg-black" data-testid="element-line-2"></div>
                <div className="w-12 h-1 bg-black" data-testid="element-line-3"></div>
              </div>
              
              <div className="text-sm" data-testid="text-location">
                <div>Prishtine/</div>
                <div>Kosovo</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=1000" 
              alt="Portrait of Yoru looking up contemplatively" 
              className="w-full h-[600px] object-cover" 
              data-testid="img-hero-portrait"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
