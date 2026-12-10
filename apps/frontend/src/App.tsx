import { useEffect, useState } from "react";
import { DemoHub } from "./pages/DemoHub";
import { RideBookingDemo } from "./pages/RideBookingDemo";

const RIDE_BOOKING_HASH = "#/dat-xe";

function readRoute(): "hub" | "ride-booking" {
  return window.location.hash === RIDE_BOOKING_HASH ? "ride-booking" : "hub";
}

export function App() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route === "ride-booking" ? <RideBookingDemo /> : <DemoHub />;
}

export default App;
