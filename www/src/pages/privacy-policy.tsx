import MainLayout from 'app/components/layouts/MainLayout';
import Header from 'app/components/header';
import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

const { NEXT_PUBLIC_AppDomain } = publicRuntimeConfig;

export default function PrivacyPolicy() {
  return (
    <MainLayout title="Privacy Policy"
      head={
        <Header
          title={"Privacy Policy"}
          description={'this is des'}
          // image={NEXT_PUBLIC_ImageDomain + category.image}
          url={NEXT_PUBLIC_AppDomain + "privacy-policy"}
        />
      }
    >
      <div className='privacyPolicyContainer'>
        <div className='privacyPolicyContainerInner'>
          <h3>Privacy Policy for Aung Kyaw Nyunt</h3>
          <div>
            Effective Date: Nov 17, 2024 <br /><br />
            At Aung Kyaw Nyunt, accessible from https://www.aungkyawnyunt.com, one of our main priorities is the privacy of our visitors.<br />
            This Privacy Policy document outlines the types of information that is collected and recorded by Aung Kyaw Nyunt and how we use it.<br /><br />

            By using our website, you agree to the collection and use of information in accordance with this policy.<br /><br />
            If you have any questions or concerns about this Privacy Policy, please contact us at aungkyawnyunt2004@gmail.com.<br /><br />
            <hr />
            <h4>Information We Collect</h4>
            We collect different types of information in order to provide and improve our services, communicate with you, and maintain a safe and secure environment.<br />
            <h5>Personal Information:</h5>
            When you visit our website, interact with tutorials, subscribe to newsletters, or contact us, we may collect the following types of personal information:
            <ul><li>Name (if provided)</li>
              <li>Email address (if you subscribe to our newsletter or contact us)</li>
              <li>Contact information (when you fill out forms, participate in our courses, or ask for support)</li></ul>

            <h5>Personal Information:</h5>

            We may collect non-personal data that does not identify you directly, such as:
            <ul>
              <li>Technical Data: This includes your IP address, browser type, browser version, operating system, referral/exit pages, date/time stamps, and information related to your interaction with our website.</li>
              <li> Usage Data: We track data regarding your usage of the website, such as the tutorials you access, pages you visit, time spent on each page, and interaction with certain elements on the site.</li>
            </ul>

            <h5>Cookies and Tracking Technologies:</h5>
            We use cookies, tracking pixels, and other similar technologies to monitor your activity and enhance your user experience. Cookies are small data files stored on your device that help remember your preferences, improve site functionality, and gather usage statistics.
            <ul>
              <li>Necessary Cookies: These cookies are essential for the functioning of our website (e.g., for login functionality, session management).</li>
              <li>Analytics Cookies: We use third-party tools like Google Analytics to collect information on how visitors use our website to improve our content and performance.</li>
              <li>Advertising Cookies: If we display advertisements, we may use cookies to track interaction and deliver targeted ads.</li>
            </ul>

            You can manage cookie preferences or disable cookies in your browser settings.
            <hr />
            <h4>How We Use Your Information</h4>
            The information we collect is used in the following ways:
            <ul>
              <li>To Provide Our Services: To deliver educational content, tutorials, and resources tailored to your interests.</li>
              <li>To Improve User Experience: To personalize your experience based on your interactions and preferences.</li>
              <li>To Communicate with You: To send you updates, newsletters, or promotional materials (if you&#39;ve opted-in).</li>
              <li>To Analyze Site Usage: To monitor website traffic, user engagement, and improve the overall functionality of the site.</li>
              <li>To Respond to Your Inquiries: To provide customer support, answer questions, or assist with any issues you encounter.</li>
              <li>To Enhance Security: To protect the website and ensure that it operates smoothly and securely.</li>
            </ul>
            <hr />

            <h4>Sharing Your Information</h4>
            We do not sell, rent, or trade your personal information to third parties. However, we may share your data in the following limited circumstances:
            <ul>
              <li>Third-Party Service Providers: We use third-party companies to perform tasks such as website hosting, email distribution, and data analysis. These service providers may have access to your personal data only as necessary to perform their tasks and are obligated not to disclose or use it for any other purpose.</li>
              <li>Business Transfers: If Aung Kyaw Nyunt is involved in a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you if this occurs and provide options regarding your data.</li>
              <li>Legal Compliance: We may disclose your personal information if required by law, such as to comply with a legal obligation, protect the rights and safety of others, or prevent fraud.</li>
            </ul>
            <hr />

            <h4>Data Retention</h4>
            We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy or as required by law. When we no longer need your information, we will securely delete it or anonymize it.
            <hr />

            <h4>Your Rights and Choices</h4>

            Depending on your location, you may have the following rights related to your personal data:
            <ul>
              <li>Right to Access: You can request a copy of your personal data that we hold.</li>
              <li>Right to Rectification: If your data is incorrect or incomplete, you can request to have it updated.</li>
              <li>Right to Erasure: You can request the deletion of your personal data, subject to certain conditions.</li>
              <li>Right to Restrict Processing: You can ask us to limit how we process your data under certain circumstances.</li>
              <li>Right to Object: You can object to the processing of your data for direct marketing purposes or in certain other situations.</li>
              <li>Right to Data Portability: You can request that we provide your data in a structured, commonly used, and machine-readable format.</li>
            </ul>
            If you wish to exercise any of these rights, please contact us at aungkyawnyunt2004@gmail.com
            <hr />


            <h4>Children’s Privacy  </h4>

            Our website is not intended for children under the age of 13.<br /> We do not knowingly collect personal data from children under 13. <br />If you are a parent or guardian and believe that we have collected personal data from a child under 13, please contact us immediately, and we will take steps to delete such data.

            <hr />

            <h4>Security of Your Data</h4>
            We take the security of your personal data seriously and implement a variety of security measures to protect your information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.
            <hr />

            <h4>Third-Party Websites</h4>
            Our website may contain links to third-party websites or services that are not operated by us. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party websites you visit.
            <hr />


            <h4>Changes to This Privacy Policy</h4>
            We may update this Privacy Policy from time to time to reflect changes in our practices or legal obligations. When we update the policy, we will post the new version on this page with an updated &quot;Effective Date.&quot; We encourage you to review this Privacy Policy periodically for any updates.
            <hr />


            <h4>Contact Us</h4>

            If you have any questions or concerns about this Privacy Policy or wish to exercise your rights, please contact us:
            <br />
            Email: contact@aungkyawnyunt.com
            Website: https://www.aungkyawnyunt.com
            <br />

          </div>
        </div>
      </div>

    </MainLayout>
  );
}