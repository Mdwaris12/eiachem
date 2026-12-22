import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;
const IS_PRODUCTION = process.env.NODE_ENV === "production";

/**
 * Google Analytics 4 and Microsoft Clarity.
 * Loaded only in production and only when the IDs are set in .env.local,
 * so local testing never pollutes the reports.
 */
export default function Analytics() {
  if (!IS_PRODUCTION) return null;

  return (
    <>
      {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}

      {CLARITY_ID ? (
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
      ) : null}
    </>
  );
}