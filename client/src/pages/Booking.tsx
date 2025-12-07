import { Navigation } from "@/components/Navigation";
import { BookingForm } from "@/components/BookingForm";
import { Footer } from "@/components/Footer";

export function Booking() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <div className="flex-grow pt-32 pb-20 container mx-auto px-6 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 text-white flex flex-col justify-center">
            <h1 className="text-5xl md:text-6xl font-serif mb-6">Let's build something <span className="italic text-white/50">extraordinary</span>.</h1>
            <p className="text-white/60 text-lg font-light mb-12 max-w-md">
              Whether you need to automate a single workflow or architect a complete AI strategy, we are your partners in digital transformation.
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-white/60 mb-2">Office</h3>
                <p className="text-xl">New Brunswick, NJ</p>
              </div>
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-white/60 mb-2">Contact</h3>
                <div className="flex flex-col gap-1">
                  <p className="text-xl">saif@atsolutionsai.com</p>
                  <p className="text-xl">huzefa@atsolutionsai.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
