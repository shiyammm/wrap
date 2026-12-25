import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono, Playwrite_AU_NSW } from "next/font/google";
import "../../app/globals.css";
import { Toaster } from "sonner";
import { Navbar } from "../components/shared/Navbar";
import Footer from "../components/ui/Footer";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"]
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"]
});

const fraunces = Fraunces({
    variable: "--font-fraunces",
    subsets: ["latin"],
    style: ["normal", "italic"],
    display: "swap"
});

const playwrite = Playwrite_AU_NSW({
    variable: "--font-playwrite"
});

export const viewport: Viewport = {
    themeColor: "#fbf7f0",
    colorScheme: "light"
};

export const metadata: Metadata = {
    title: {
        default: "Wrap It — Thoughtful gifts, beautifully wrapped",
        template: "%s · Wrap It"
    },
    description:
        "Curated gifts, signature wrapping and handwritten notes — everything you need to make someone's day feel unforgettable.",
    keywords: [
        "gift shop",
        "gift wrapping",
        "curated gifts",
        "birthday gifts",
        "anniversary gifts",
        "Wrap It"
    ],
    openGraph: {
        title: "Wrap It — Thoughtful gifts, beautifully wrapped",
        description:
            "Curated gifts, signature wraps and a note worth keeping. Find the perfect gift for every kind of moment.",
        type: "website",
        siteName: "Wrap It"
    }
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            data-scroll-behavior="smooth"
            className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${playwrite.variable}`}
        >
            <body id="top" className="font-sans">
                <a href="#main-content" className="skip-link">
                    Skip to main content
                </a>
                <Toaster position="top-center" richColors />
                <Navbar />
                <main id="main-content" tabIndex={-1} className="outline-none">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
