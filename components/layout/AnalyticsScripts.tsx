import Script from "next/script";
import { GA4_ID, CLARITY_ID } from "@/lib/analytics";

/**
 * Loads GA4 + Microsoft Clarity scripts when their env vars are set.
 * Renders nothing if neither is configured — keeps the bundle clean in dev.
 *
 * Cookie-consent integration: both scripts default to NOT firing until the
 * user accepts non-essential cookies via the CookieConsent banner. The banner
 * sets `window.__apexAnalyticsConsent = true` and dispatches `apex:consent`,
 * which the scripts listen for to upgrade tracking.
 */
export default function AnalyticsScripts() {
  if (!GA4_ID && !CLARITY_ID) return null;

  return (
    <>
      {GA4_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('consent', 'default', {
                ad_storage: 'denied',
                analytics_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                wait_for_update: 500
              });
              gtag('js', new Date());
              gtag('config', '${GA4_ID}', { anonymize_ip: true });
              window.addEventListener('apex:consent', function(e){
                if (e && e.detail && e.detail.granted) {
                  gtag('consent', 'update', {
                    analytics_storage: 'granted',
                    ad_storage: 'denied'
                  });
                }
              });
            `}
          </Script>
        </>
      )}

      {CLARITY_ID && (
        <Script id="ms-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_ID}");
          `}
        </Script>
      )}
    </>
  );
}
