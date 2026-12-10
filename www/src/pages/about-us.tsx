import MainLayout from 'app/components/layouts/MainLayout';
import Header from 'app/components/header';
import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

const { NEXT_PUBLIC_AppDomain } = publicRuntimeConfig;
import styles from 'app/styles/Aboutus.module.css';

export default function PrivacyPolicy() {
  return (
    <MainLayout title="About Us"
      head={
        <Header
          title={"About Us"}
          description={'About Us'}
          // image={NEXT_PUBLIC_ImageDomain + category.image}
          url={NEXT_PUBLIC_AppDomain + "about-us"}
        />
      }
    >
      <div className={styles.mainContainer}>
        hello owrld
      </div>

    </MainLayout>
  );
}