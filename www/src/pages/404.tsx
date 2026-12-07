import MainLayout from 'app/components/layouts/MainLayout'
import Header from 'app/components/header';
import NotFound from 'app/components/items/notfound';

export default function Custom404() {
  return (
    <MainLayout title="Aung Kyaw Nyunt"
      head={
        <Header
          title="404 Page not found!"

        />
      }
    >
      <NotFound message="Oops!  I may have chewed up the power cord." />
    </MainLayout>
  )
}