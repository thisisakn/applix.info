import Image from 'next/image'

export default function NotFound({ ...props }) {
  return (
    <div className="componentNotFoundContainer">
      <div className="componentNotFoundContainerInner">
        <div className="page404Title">404 Page Not Found!</div>
        <div>
          <Image
            alt={'404 Page not found.'}
            src={'/media/dog.png'}
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: '100%', height: 'auto' }}
          />
          <div>
            {props.message}
          </div>
        </div>
      </div>
    </div>
  );
}