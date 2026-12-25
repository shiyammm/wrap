import type { Metadata } from "next";
import "../../app/globals.css";
import { Toaster } from "sonner";
import { Navbar } from "../components/shared/Navbar";
import { Fraunces, Geist, Playwrite_AU_NSW } from "next/font/google";

export const metadata: Metadata = {
    title: "Account · Wrap It",
    description:
        "Sign in or create your Wrap It account to send thoughtful gifts."
};

const geistSans = Geist({
    variable: "--font-geist-sans",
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

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            data-scroll-behavior="smooth"
            className={`${geistSans.variable} ${fraunces.variable} ${playwrite.variable}`}
        >
            <body id="top" className="font-sans">
                <a href="#main-content" className="skip-link">
                    Skip to main content
                </a>
                <Navbar />
                <Toaster position="top-center" richColors />
                <main id="main-content" tabIndex={-1} className="outline-none">
                    {children}
                </main>
            </body>
        </html>
    );
}
