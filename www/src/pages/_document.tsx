import { Html, Head, Main, NextScript } from "next/document";
import Script from 'next/script'

import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <NextScript />

        <link
          rel="stylesheet"
          href="https://use.fontawesome.com/releases/v5.13.1/css/all.css"
          integrity="sha384-xxzQGERXS00kBmZW/6qxqJPyxW3UR0BPsL4c8ILaIWXva5kFi7TxkIIaMiKtqV1Q"
          crossOrigin="anonymous"
        />
        <Script
          src={"https://www.googletagmanager.com/gtag/js?id=" + publicRuntimeConfig.NEXT_PUBLIC_GA_MEASUREMENT_ID}
          strategy="beforeInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${publicRuntimeConfig.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
        `}
        </Script>

        <Script
          id='GoogleAdsense'
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8018701717083970"
          crossOrigin="anonymous"
        >
        </Script>

      </body>
    </Html>
  );
}
