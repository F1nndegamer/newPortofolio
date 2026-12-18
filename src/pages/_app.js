import { useEffect } from 'react';
import Theme from '../styles/theme';

export default function App({ Component, pageProps }) {
  useEffect(() => {
    let buffer = '';

    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const target = event.target;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key && event.key.length === 1) {
        buffer = (buffer + event.key.toLowerCase()).slice(-3);
        if (buffer === 'gay') {
          buffer = '';
          window.location.href = '/gay/';
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <Theme>
        <Component {...pageProps} />
      </Theme>
    </>
  );
}
