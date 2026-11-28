import Link from "next/link";
import Script from "next/script";

export default function Root() {
  return (
    <main className="grid min-h-dvh place-items-center bg-bg text-muted font-mono text-sm">
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/en/" />
      </noscript>
      <p>
        <Link href="/en/" className="underline">English</Link> · <Link href="/uk/" className="underline">Українська</Link>
      </p>
      <Script id="lang-redirect" strategy="beforeInteractive">
        {`(function(){try{var s=localStorage.getItem('lang');var b=(navigator.language||'').toLowerCase();var l=s||(b.indexOf('uk')===0||b.indexOf('ru')===0?'uk':'en');location.replace('/'+l+'/'+location.hash);}catch(e){location.replace('/en/');}})();`}
      </Script>
    </main>
  );
}
