import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { ClerkProvider } from "@clerk/nextjs";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "iBuiltThis",
  description: "iBuiltThis is a platform for showcasing and discovering innovative projects built by developers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
        <html lang="en">
            <body className={`${outfit.className} antialised`}>
                <Header />
                
                {children}

                <Footer />
            </body>
        </html>
    </ClerkProvider>
  );
}
