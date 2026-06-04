import type { FC, PropsWithChildren } from "hono/jsx";

type Props = PropsWithChildren<{
  title?: string;
}>;

export const MainLayout = ({ children }: Props) => {
  return (
    <html data-theme="modern">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Printers</title>
        <link rel="stylesheet" href="/client/styles.css" />
        {/* <script type="module" src="/client/main.js"></script> */}
        <script
          defer
          src="https://cdn.jsdelivr.net/npm/@imacrayon/alpine-ajax@0.12.7/dist/cdn.min.js"
        ></script>
        <script
          defer
          src="https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js"
        ></script>
      </head>
      <body>
        <main class="container mx-auto">{children}</main>
        <div id="modal-root"></div>
        <ul
          id="toast"
          x-merge="prepend"
          role="status"
          class="fixed bottom-4 right-4 z-50 flex flex-col gap-2"
        ></ul>
        <div x-sync id="server_events"></div>
      </body>
    </html>
  );
};
