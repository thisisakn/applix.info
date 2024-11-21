import React, { useEffect } from 'react';

// Define types for the component props
interface FacebookShareButtonProps {
  url: string;
  quote: string;
}

// declare global {
//   interface Window {
//     FB: {
//       init: (config: { appId: string, autoLogAppEvents: boolean, xfbml: boolean, version: string }) => void;
//       XFBML: {
//         parse: () => void;
//       };
//     }; // Type for Facebook SDK object (it will be initialized dynamically)
//   }
// }

// const FacebookShareButton: React.FC<FacebookShareButtonProps> = ({ url, quote }) => {
//   // Load Facebook SDK dynamically only on the client-side
//   useEffect(() => {
//     // Ensure that window object is available (client-side only)
//     if (typeof window !== 'undefined') {
//       // Check if the Facebook SDK is already loaded
//       if (!window.FB) {
//         const script = document.createElement('script');
//         script.src = 'https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v15.0';
//         script.async = true;
//         script.onload = () => {
//           window.FB.init({
//             appId: 'YOUR_FACEBOOK_APP_ID',  // Replace with your App ID
//             autoLogAppEvents: true,
//             xfbml: true,  // Parse XFBML elements
//             version: 'v15.0',
//           });
//         };
//         document.body.appendChild(script);
//       } else {
//         window.FB.XFBML.parse();  // Re-parse XFBML elements if SDK is already loaded
//       }
//     }
//   }, []); // Empty dependency array ensures this effect runs once after initial render

//   return (
//     <div>
//       <div
//         className="fb-share-button"
//         data-href={url}
//         data-layout="button"
//         data-size="large"
//         data-quote={quote}
//       ></div>
//     </div>
//   );
// };

interface IFacebook {
  url: string,
  quote?: string
}
export default function FacebookShareButton(props: IFacebook) {
  return <div className="fb-share-button"
    data-href={props.url}
    data-layout="button_count">
  </div>
}