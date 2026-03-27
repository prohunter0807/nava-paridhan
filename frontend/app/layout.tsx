import './globals.css';
import ConditionalNavigation from '@/components/ConditionalNavigation';
import Footer from '@/components/Footer';
import { Providers } from '@/components/Providers';
import LogoWatermark from '@/components/LogoWatermark'; // <-- NEW LINE
import Script from 'next/script';

export const metadata = {
  title: 'Nava Paridhan - Divine Elegance',
  description: 'Authentic Indian ethnic wear and spiritual accessories',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen relative">
        <Providers>
          <LogoWatermark /> {/* <-- ADD THIS */}
          <ConditionalNavigation />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>

        {/* Tawk.to Live Chat Widget */}
        <Script id="tawk-to-widget" strategy="afterInteractive">
          {`
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/YOUR_PROPERTY_ID/YOUR_WIDGET_ID';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
            })();
          `}
        </Script>
      </body>
    </html>
  );
}