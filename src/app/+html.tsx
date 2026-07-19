import type { ReactNode } from 'react';
import { tokens } from '@/theme';

const Root = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />

        <style dangerouslySetInnerHTML={{ __html: responsiveBackground }} />
      </head>
      <body>{children}</body>
    </html>
  );
};

const responsiveBackground = `
html,
body {
  background-color: ${tokens.colors.light.bgMain};
  height: 100%;
  min-height: 100%;
  overflow: hidden;
}
#root {
  height: 100%;
  min-height: 100%;
}`;

export default Root;
