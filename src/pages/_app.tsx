// src/pages/_app.tsx
import "../styles/globals.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useMemo } from "react";
import Layout from "../components/Layout";
import { AudioProvider } from "../contexts/AudioContext";

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  
  // default SEO props
  const defaultTitle = "Isano Radio - Your Voice, Your Music, Your Community";
  const defaultDescription =
    "Isano Radio brings you the best in music, news, and community content. Listen live, discover new artists, and stay connected with your community through our diverse programming.";
  const defaultURL = "https://isanoradio.com";
  const defaultImage = "/images/isano-radio-hero.jpg";

  // Memoize page-specific SEO overrides to prevent unnecessary re-renders
  const pageSEO = useMemo(() => {
    switch (router.pathname) {
      case "/team":
        return {
          title: "Meet Our Team | Isano Radio",
          description: "Meet the talented team behind Isano Radio. From DJs to producers, discover the people who make your favorite radio station come alive.",
          url: `${defaultURL}/team`,
          image: "/images/team-hero.jpg",
        };
      case "/contact":
        return {
          title: "Contact Us | Isano Radio",
          description: "Get in touch with Isano Radio for advertising, partnerships, or general inquiries. We'd love to hear from you!",
          url: `${defaultURL}/contact`,
          image: "/images/contact-hero.jpg",
        };
      case "/advertise":
        return {
          title: "Advertise on Isano Radio | Reach Your Audience",
          description: "Reach your target audience with advertising opportunities on Isano Radio. Get your message heard by our engaged community.",
          url: `${defaultURL}/advertise`,
          image: "/images/advertise-hero.jpg",
        };
      case "/terms":
        return {
          title: "Terms of Service | Isano Radio",
          description: "Read Isano Radio's terms of service and conditions of use. Understand the rules and guidelines for using our website and services.",
          url: `${defaultURL}/terms`,
          image: "/images/isano-radio-hero.jpg",
        };
      case "/privacy":
        return {
          title: "Privacy Policy | Isano Radio",
          description: "Learn how Isano Radio protects your privacy and handles your personal information. Read our comprehensive privacy policy.",
          url: `${defaultURL}/privacy`,
          image: "/images/isano-radio-hero.jpg",
        };
      case "/cookies":
        return {
          title: "Cookie Policy | Isano Radio",
          description: "Understand how Isano Radio uses cookies and similar technologies to enhance your browsing experience and improve our services.",
          url: `${defaultURL}/cookies`,
          image: "/images/isano-radio-hero.jpg",
        };
      case "/404":
        return {
          title: "Page Not Found | Isano Radio",
          description: "The page you're looking for couldn't be found. Get back on track with Isano Radio's homepage or browse our programs.",
          url: `${defaultURL}/404`,
          image: "/images/isano-radio-hero.jpg",
        };
      case "/500":
        return {
          title: "Server Error | Isano Radio",
          description: "We're experiencing technical difficulties. Our team is working to resolve the issue. Please try again later.",
          url: `${defaultURL}/500`,
          image: "/images/isano-radio-hero.jpg",
        };
      default:
        return {
          title: defaultTitle,
          description: defaultDescription,
          url: defaultURL,
          image: defaultImage,
        };
    }
  }, [router.pathname, defaultURL, defaultTitle, defaultDescription, defaultImage]);

  return (
    <AudioProvider>
      <Layout
        title={defaultTitle}
        description={defaultDescription}
        url={defaultURL}
        image={defaultImage}
        seoOverride={pageSEO}
      >
        <Component {...pageProps} />
      </Layout>
    </AudioProvider>
  );
}

export default MyApp; 