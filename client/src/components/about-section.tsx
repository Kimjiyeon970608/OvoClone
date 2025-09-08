interface AboutSectionProps {}

export default function AboutSection({}: AboutSectionProps) {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-6">
            <p className="text-sm leading-relaxed" data-testid="text-about">
              My confidence in my work stems from the belief that every click has the power to convey a thousand words. Through my lens, I aim to transport viewers into the very soul of the images I create. Join me as I navigate the world, one evocative frame at a time, and let's explore the beauty of life together.
            </p>
            <a 
              href="mailto:Email@email.com" 
              className="inline-block text-sm underline hover:no-underline"
              data-testid="link-contact"
            >
              #contact me
            </a>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500" 
              alt="Urban street photography at night with neon lights" 
              className="w-full h-64 object-cover" 
              data-testid="img-about-1"
            />
            <img 
              src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500" 
              alt="Creative portrait with dramatic lighting" 
              className="w-full h-64 object-cover mt-8" 
              data-testid="img-about-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
