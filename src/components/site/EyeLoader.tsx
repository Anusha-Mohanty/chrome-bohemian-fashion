import eyeClosed from "@/assets/eye-closed.webp.asset.json";
import eyeOpen from "@/assets/eye-open.webp.asset.json";

/**
 * Opening screen: an inked eye blinking on a chrome plate. It is timed and
 * dismissed entirely in CSS (see .eye-loader in styles.css), so it shows from
 * the first server-rendered paint and never depends on scripts to go away.
 */
export function EyeLoader() {
  return (
    <div className="eye-loader" role="status" aria-label="Loading Bohemian Clothings">
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="eye-loader-eye" aria-hidden="true">
        <img src={eyeOpen.url} alt="" width={900} height={600} fetchPriority="high" className="eye-loader-open" />
        <img src={eyeClosed.url} alt="" width={900} height={600} fetchPriority="high" className="eye-loader-closed" />
      </div>
      <p className="eye-loader-label font-mono" aria-hidden="true">
        Bohemian Clothings <span>/ eyes open</span>
      </p>
      <div className="eye-loader-bar" aria-hidden="true" />
    </div>
  );
}
