import "@/styles/globals.css";
import { MotionConfig } from "framer-motion";
import { PrefsProvider } from "@/lib/prefs";

export default function App({ Component, pageProps }) {
  return (
    <PrefsProvider>
      <MotionConfig reducedMotion="user">
        <Component {...pageProps} />
      </MotionConfig>
    </PrefsProvider>
  );
}
