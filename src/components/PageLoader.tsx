import { PawPrint } from 'lucide-react';

export function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <div className="page-loader__art" aria-hidden="true">
        <div className="page-loader__orbit"><i /><i /></div>
        <div className="page-loader__lens">
          <img src="/assets/lovepuppy-logo.png" alt="" width="112" height="112" />
        </div>
        <div className="page-loader__trail">
          <PawPrint size={17} />
          <PawPrint size={19} />
          <PawPrint size={21} />
        </div>
      </div>
      <p className="page-loader__signature" aria-hidden="true">More than love.<br /><em>It&apos;s science.</em></p>
      <p className="page-loader__status">
        Loading your next discovery
        <span className="page-loader__dots" aria-hidden="true"><i /><i /><i /></span>
      </p>
    </div>
  );
}
