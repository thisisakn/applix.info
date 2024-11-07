import { Html, Head, Main, NextScript } from "next/document";
import getConfig from 'next/config';

const { serverRuntimeConfig, publicRuntimeConfig } = getConfig()
let APP_DOMAIN = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;
export default function Document() {
  return (
    <Html lang="en">
      <Head >
        <link
          rel="stylesheet"
          href="https://use.fontawesome.com/releases/v5.13.1/css/all.css"
          integrity="sha384-xxzQGERXS00kBmZW/6qxqJPyxW3UR0BPsL4c8ILaIWXva5kFi7TxkIIaMiKtqV1Q"
          crossOrigin="anonymous"
        />

        <script
          async
          src={"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + publicRuntimeConfig.NEXT_PUBLIC_GAdsense_Client}

          crossOrigin="anonymous"
        ></script>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
