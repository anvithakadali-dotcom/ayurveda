import Link from 'next/link';
import { Leaf, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="bg-primary p-2 rounded-lg">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-headline font-bold text-foreground">AyurVedaAI</span>
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Revolutionizing ancient wisdom with modern AI to bring personalized Ayurvedic wellness to everyone.
          </p>
          <div className="flex space-x-4 mt-6">
            <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer" />
            <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer" />
            <Facebook className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer" />
          </div>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-4">Marketplace</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/marketplace?cat=immunity" className="hover:text-primary">Immunity Boosters</Link></li>
            <li><Link href="/marketplace?cat=stress" className="hover:text-primary">Stress Management</Link></li>
            <li><Link href="/marketplace?cat=digestion" className="hover:text-primary">Digestive Care</Link></li>
            <li><Link href="/marketplace?cat=skincare" className="hover:text-primary">Ayurvedic Skincare</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-4">AI Features</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/quiz" className="hover:text-primary">Dosha Detection Quiz</Link></li>
            <li><Link href="/chat" className="hover:text-primary">Wellness AI Chat</Link></li>
            <li><Link href="/dashboard" className="hover:text-primary">Personalized Recommendations</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-primary">About Us</Link></li>
            <li><Link href="#" className="hover:text-primary">Contact Us</Link></li>
            <li><Link href="#" className="hover:text-primary">FAQs</Link></li>
            <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} AyurVedaAI. All rights reserved.
      </div>
    </footer>
  );
}
