// src/pages/_app.tsx
import "../styles/globals.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useMemo, useEffect, useState } from "react";
import Head from "next/head";
import Layout from "../components/Layout";
import { AudioProvider } from "../contexts/AudioContext";
import { WebSocketProvider } from "../contexts/WebSocketContext";
import { logoApi, Logo } from "../utils/api";

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [logos, setLogos] = useState<Logo[]>([]);

  // default SEO props
  const defaultTitle = "Isano Radio - Your Voice, Our Bridge";
  const defaultDescription =
    "Isano Radio brings you the best in music, news, and community content. Listen live, discover new artists, and stay connected with your community through our diverse programming.";
  const defaultURL = "https://isanoradio.rw";
  const defaultImage = "/images/footer-logo.png";

  // Memoize page-specific SEO overrides to prevent unnecessary re-renders
  const pageSEO = useMemo(() => {
    switch (router.pathname) {
      case "/about":
        return {
          title:
            "About Isano Radio 92.0 FM | Rwanda's Original Voice of Isano Culture",
          description:
            "Discover Isano Radio 92.0 FM - Rwanda's premier isano culture radio station broadcasting 24/7 from Gisenyi. Learn about our unique programming, reach, and audience.",
          url: `${defaultURL}/about`,
          image: "/images/footer-logo.png",
        };
      case "/programs":
        return {
          title: "Our Programs | Isano Radio 92.0 FM",
          description:
            "Discover Isano Radio's diverse programming lineup. From music shows to talk programs, find your favorite shows and discover new content.",
          url: `${defaultURL}/programs`,
          image: "/images/footer-logo.png",
        };
      case "/team":
        return {
          title: "Meet Our Team | Isano Radio",
          description:
            "Meet the talented team behind Isano Radio. From DJs to producers, discover the people who make your favorite radio station come alive.",
          url: `${defaultURL}/team`,
          image: "/images/footer-logo.png",
        };
      case "/contact":
        return {
          title: "Contact Us | Isano Radio",
          description:
            "Get in touch with Isano Radio for advertising, partnerships, or general inquiries. We'd love to hear from you!",
          url: `${defaultURL}/contact`,
          image: "/images/footer-logo.png",
        };
      case "/advertise":
        return {
          title: "Advertise on Isano Radio | Reach Your Audience",
          description:
            "Reach your target audience with advertising opportunities on Isano Radio. Get your message heard by our engaged community.",
          url: `${defaultURL}/advertise`,
          image: "/images/footer-logo.png",
        };
      case "/terms":
        return {
          title: "Terms of Service | Isano Radio",
          description:
            "Read Isano Radio's terms of service and conditions of use. Understand the rules and guidelines for using our website and services.",
          url: `${defaultURL}/terms`,
          image: "/images/footer-logo.png",
        };
      case "/privacy":
        return {
          title: "Privacy Policy | Isano Radio",
          description:
            "Learn how Isano Radio protects your privacy and handles your personal information. Read our comprehensive privacy policy.",
          url: `${defaultURL}/privacy`,
          image: "/images/footer-logo.png",
        };
      case "/cookies":
        return {
          title: "Cookie Policy | Isano Radio",
          description:
            "Understand how Isano Radio uses cookies and similar technologies to enhance your browsing experience and improve our services.",
          url: `${defaultURL}/cookies`,
          image: "/images/footer-logo.png",
        };
      case "/404":
        return {
          title: "Page Not Found | Isano Radio",
          description:
            "The page you're looking for couldn't be found. Get back on track with Isano Radio's homepage or browse our programs.",
          url: `${defaultURL}/404`,
          image: "/images/footer-logo.png",
        };
      case "/500":
        return {
          title: "Server Error | Isano Radio",
          description:
            "We're experiencing technical difficulties. Our team is working to resolve the issue. Please try again later.",
          url: `${defaultURL}/500`,
          image: "/images/footer-logo.png",
        };
      default:
        return {
          title: defaultTitle,
          description: defaultDescription,
          url: defaultURL,
          image: defaultImage,
        };
    }
  }, [
    router.pathname,
    defaultURL,
    defaultTitle,
    defaultDescription,
    defaultImage,
  ]);

  // Fetch logos once on app initialization
  useEffect(() => {
    const fetchLogos = async () => {
      try {
        const response = await logoApi.getLogos();
        if (response.success) {
          setLogos(response.data);
        }
      } catch (error) {
        console.error("Error fetching logos:", error);
        // Set empty array as fallback to prevent UI issues
        setLogos([]);
      }
    };

    // Only fetch on client side to prevent SSR issues
    if (typeof window !== "undefined") {
      fetchLogos();
    }
  }, []);

  return (
    <WebSocketProvider>
      <AudioProvider>
        <Head>
          {/* Critical favicon declarations - loaded on every page */}
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href="/icons/favicon-32x32-new.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href="/icons/favicon-16x16.png"
          />
          <link rel="icon" type="image/x-icon" href="/favicon.ico" />
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/icons/apple-touch-icon.png"
          />
          <meta name="theme-color" content="#2A89C7" />
        </Head>
        <Layout
          title={defaultTitle}
          description={defaultDescription}
          url={defaultURL}
          image={defaultImage}
          logos={logos}
          seoOverride={pageSEO}
        >
          <Component {...pageProps} />
        </Layout>
      </AudioProvider>
    </WebSocketProvider>
  );
}

export default MyApp;
