"use client";

/**
 * ContactWrapper.tsx
 *
 * Wraps the Contact form with GoogleReCaptchaProvider so that
 * useGoogleReCaptcha() works inside Contact.tsx.
 *
 * Why dynamic + ssr:false?
 *   GoogleReCaptchaProvider injects a <script> tag and accesses
 *   window — both are unavailable during SSR in the App Router.
 *   The dynamic import defers rendering to the client only.
 */

import dynamic from "next/dynamic";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

const Contact = dynamic(() => import("./Contact"), { ssr: false });

export default function ContactWrapper() {
  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ""}
      scriptProps={{ async: true, defer: true }}
    >
      <Contact />
    </GoogleReCaptchaProvider>
  );
}