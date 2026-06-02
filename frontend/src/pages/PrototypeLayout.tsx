import { Outlet } from 'react-router-dom';
import { NavButtons } from '../components/layout/NavButtons';
import { NavDots } from '../components/layout/NavDots';
import { ScreenLabel } from '../components/layout/ScreenLabel';

export function PrototypeLayout() {
  return (
    <div id="ae-root">
      <h2 className="sr-only">
        Myntra AlterEgo v2 hackathon prototype — upgraded with selfie feedback
        loop, before/after transformation, and event-first positioning
      </h2>
      <NavDots />
      <ScreenLabel />
      <div className="phone-shell">
        <Outlet />
      </div>
      <NavButtons />
    </div>
  );
}
