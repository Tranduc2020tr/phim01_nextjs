// File: app/layout.js

// Import CSS toàn cục ở đây
import "./globals.css";
import "../components/layout/header/header.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

// Bạn có thể thêm metadata cho SEO ở đây
export const metadata = {
  title: "StreamVibe",
  description: "Mô tả trang web của bạn",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        {/* Giữ nguyên các link fonts và icons của bạn ở đây */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@100;300;400;500;700;900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn-uicons.flaticon.com/3.0.0/uicons-bold-rounded/css/uicons-bold-rounded.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn-uicons.flaticon.com/3.0.0/uicons-solid-rounded/css/uicons-solid-rounded.css"
        />

        <link
          rel="stylesheet"
          href="https://cdn-uicons.flaticon.com/3.0.0/uicons-bold-rounded/css/uicons-bold-rounded.css"
        ></link>
        <link
          rel="stylesheet"
          href="https://cdn-uicons.flaticon.com/3.0.0/uicons-bold-straight/css/uicons-bold-straight.css"
        />
         <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          integrity="sha512-2q+u3r6QKj9l+2jslAqGZBfV6T0dQf1T+vRz1E3HapWbZkOvRyc6n6RCq6zNoNYkxC1s3Gk4a4+HehQJqgP4Nw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
              font-family: "Roboto", sans-serif;
            }
          `,
          }}
        />
      </head>
      <body>
        {/* {children} sẽ là nội dung của các file page.js */}
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
