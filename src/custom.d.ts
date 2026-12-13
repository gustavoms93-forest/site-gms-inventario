import type { DetailedHTMLProps, HTMLAttributes } from 'react';

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        'ms-store-badge': DetailedHTMLProps<
          HTMLAttributes<HTMLElement> & {
            productid?: string;
            productname?: string;
            'window-mode'?: string;
            theme?: string;
            size?: string;
            language?: string;
            animation?: string;
          },
          HTMLElement
        >;
      }
    }
  }
}

export {};
