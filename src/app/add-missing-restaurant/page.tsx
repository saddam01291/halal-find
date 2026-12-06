import { Search, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { AddMissingForm } from './AddMissingForm';

export const metadata = {
  title: "Add a Missing Restaurant | Find Halal",
  description: "Help the community by reporting a Halal restaurant that isn't on our map yet.",
};

export default function AddMissingRestaurantPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-slate-900 py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-emerald-500 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-bold mb-6">
            <Search className="h-4 w-4" /> Community Sourced
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Add a <span className="text-emerald-400">Missing Restaurant</span></h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Know a great Halal place that isn&apos;t on our map? Help thousands of others find it by submitting it below.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-12 mb-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Info Side */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5">
                <ShieldCheck className="h-32 w-32" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 relative z-10">What happens next?</h3>
              
              <div className="space-y-6 relative z-10">
                <div className="flex gap-4">
                  <div className="h-8 w-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">1</div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">We Review It</h4>
                    <p className="text-slate-500 text-sm mt-1">Our team verifies the details and location you provided.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="h-8 w-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">2</div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Halal Verification</h4>
                    <p className="text-slate-500 text-sm mt-1">We reach out to the owner or check for valid certification.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="h-8 w-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">3</div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Added to Map</h4>
                    <p className="text-slate-500 text-sm mt-1">The restaurant goes live for thousands of users to discover!</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-emerald-600/20">
              <h3 className="font-bold mb-2">Are you the owner?</h3>
              <p className="text-emerald-100 text-sm mb-6 leading-relaxed">
                If you own this restaurant, you can claim and manage your listing directly to add menus, photos, and official certificates.
              </p>
              <Link href="/for-businesses">
                <Button className="w-full bg-white text-emerald-700 hover:bg-slate-100 font-bold rounded-xl h-12">
                  Go to Business Portal
                </Button>
              </Link>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
            <AddMissingForm />
          </div>

        </div>
      </div>
    </div>
  );
}
