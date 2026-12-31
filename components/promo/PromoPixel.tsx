"use client";

import Script from "next/script";
import { useEffect } from "react";
import { META_PIXEL_IDS, TEST_MODE_SCRIPT, offerValue, track } from "@/lib/pixel";

export default function PromoPixel() {
  useEffect(() => {
    track("PageView");
    track("ViewContent", offerValue);
  }, []);

  // autoConfig выключен: пиксель сам не собирает нажатия и поля форм, уходят только наши события.
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`if(!${TEST_MODE_SCRIPT}){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq.disablePushState=true;${META_PIXEL_IDS.map((id) => `fbq('set','autoConfig',false,'${id}');fbq('init','${id}');`).join("")}}`}
    </Script>
  );
}
