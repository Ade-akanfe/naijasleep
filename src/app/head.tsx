// app/head.tsx
export default function Head() {
  return (
    <>
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-LJB56P9MVQ"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LJB56P9MVQ');
          `,
        }}
      />
      <meta name="google-site-verification" content="PE3LbY1S9XMLKwx3CiRL72_dyfwjbZ0VbBHQsNTr88A" />
    </>
  );
}
