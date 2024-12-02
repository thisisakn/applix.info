import { useEffect, useState } from "react";
import Script from 'next/script'
function FacebookShareButton({ url }: { url: string }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null; // Don't render on the server

  return (
    <>
      <Script id="facebook" strategy="afterInteractive">
        {`
          (function(d, s, id) {
var js, fjs = d.getElementsByTagName(s)[0];
if (d.getElementById(id)) return;
js = d.createElement(s); js.id = id;
js.src = "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v3.0";
fjs.parentNode.insertBefore(js, fjs);
}(document, 'script', 'facebook-jssdk'));
        `}
      </Script>
      <div
        className="fb-share-button"
        data-href={url}
        data-layout="button"
        data-size="large"
      ></div>
    </>
  );
}

export default FacebookShareButton;