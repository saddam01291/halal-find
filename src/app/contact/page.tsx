import { Mail, Globe, Phone } from 'lucide-react';
import { ContactForm } from './ContactForm';

export const metadata = {
  title: "Contact Us | Find Halal - Get in Touch",
  description: "Have questions or feedback? Contact the Find Halal team. We're here to help you find the best Halal food.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-slate-900 py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500 rounded-full blur-[100px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Get in <span className="text-emerald-400">Touch</span></h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Have a question, feedback, or want to partner with us? Our team is ready to hear from you.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-12 mb-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="h-12 w-12 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                <Mail className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Email Us</h3>
              <p className="text-slate-500 text-sm mb-4">For general inquiries and support.</p>
              <div className="flex flex-col gap-2">
                <a href="mailto:halal.food@findhalalonly.com" className="text-emerald-600 font-bold hover:underline break-all">halal.food@findhalalonly.com</a>
                <a href="mailto:saddam.entr.91@gmail.com" className="text-emerald-600 font-bold hover:underline break-all">saddam.entr.91@gmail.com</a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="h-12 w-12 bg-amber-100 rounded-2xl flex items-center justify-center mb-6">
                <Phone className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Call/WhatsApp</h3>
              <p className="text-slate-500 text-sm mb-4">Available for urgent verification support.</p>
              <a href="tel:+918371962838" className="text-amber-600 font-bold hover:underline">+91 8371962838</a>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="h-12 w-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Social Hub</h3>
              <p className="text-slate-500 text-sm mb-6">Follow our journey on social media.</p>
              <div className="flex gap-3 flex-wrap">
                <a
                  href="https://wa.me/918371962838"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-all"
                >
                  WhatsApp Support
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

        </div>
      </div>


    </div>
  );
}
