import { ScrollViewStyleReset } from "expo-router/html";
import type { PropsWithChildren } from "react";

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#FAF7F0" />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: `body { background: #eef3ef; } * { box-sizing: border-box; }` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
