import { useMemo, useState } from 'react';
import { MapPinned, Navigation, Route, SendHorizonal, ShieldCheck } from 'lucide-react';
import MapView from '../components/MapView';
import SectionCard from '../components/SectionCard';
import StatusPill from '../components/StatusPill';
import useGeolocation from '../hooks/useGeolocation';
import { defaultCenter, driverTrips } from '../data/mockData';

function RiderDashboard() {
  const { coords, error } = useGeolocation(true);
  const [trip, setTrip] = useState({
    pickup: 'Current live location',
    destination: 'Connaught Place',
  });
  const [selectedDriverId, setSelectedDriverId] = useState(driverTrips[0].id);
  const [rideStatus, setRideStatus] = useState('searching');

  const selectedDriver = useMemo(
    () => driverTrips.find((driver) => driver.id === selectedDriverId) ?? driverTrips[0],
    [selectedDriverId],
  );

  // Riders should only see drivers who are both very close and already going their way.
  const eligibleDrivers = useMemo(() => {
    const normalizedDestination = trip.destination.trim().toLowerCase();

    return driverTrips.filter((driver) => {
      const isCloseEnough = driver.pickupDistanceMeters <= 20;
      const destinationAligned =
        !normalizedDestination ||
        driver.destination.toLowerCase().includes(normalizedDestination) ||
        driver.routeLabel.toLowerCase().includes(normalizedDestination) ||
        driver.routeKeywords.some((keyword) => keyword.includes(normalizedDestination));

      return isCloseEnough && destinationAligned;
    });
  }, [trip.destination]);

  const selectedDriverSafe = eligibleDrivers.find((driver) => driver.id === selectedDriverId) ?? eligibleDrivers[0] ?? null;

  const handleRequestRide = () => {
    if (!selectedDriverSafe) {
      return;
    }

    setRideStatus('request sent');

    window.setTimeout(() => {
      setRideStatus('driver accepted');
    }, 1800);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <SectionCard title="Rider route matching" subtitle="Walk to a nearby car that is already going your way and share only part of the fuel cost.">
        <div className="grid gap-4 xl:grid-cols-[0.72fr_1.28fr]">
          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex items-center gap-2 text-white">
                <MapPinned className="h-4 w-4 text-blue-300" />
                <p className="font-semibold">Your route request</p>
              </div>
              <div className="mt-4 space-y-3">
                <input
                  value={trip.pickup}
                  onChange={(event) => setTrip((current) => ({ ...current, pickup: event.target.value }))}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500"
                  placeholder="Pickup point"
                />
                <input
                  value={trip.destination}
                  onChange={(event) => setTrip((current) => ({ ...current, destination: event.target.value }))}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500"
                  placeholder="Destination"
                />
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex items-center gap-2 text-white">
                <Navigation className="h-4 w-4 text-teal-300" />
                <p className="font-semibold">Match state</p>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <StatusPill
                  label={rideStatus}
                  tone={rideStatus === 'driver accepted' ? 'green' : rideStatus === 'request sent' ? 'orange' : 'blue'}
                />
                {selectedDriverSafe ? (
                  <span className="text-sm text-slate-400">
                    {selectedDriverSafe.name} is {selectedDriverSafe.pickupDistanceText} away
                  </span>
                ) : (
                  <span className="text-sm text-slate-400">No current driver route matches this destination</span>
                )}
              </div>
              <p className="mt-2 text-sm text-slate-500">{error || 'Your location is used to find nearby drivers.'}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex items-center gap-2 text-white">
                <Route className="h-4 w-4 text-cyan-300" />
                <p className="font-semibold">Selected driver summary</p>
              </div>
              {selectedDriverSafe ? (
                <>
                  <p className="mt-3 text-sm text-slate-300">{selectedDriverSafe.routeLabel}</p>
                  <p className="mt-2 text-sm text-cyan-200">{selectedDriverSafe.riderDestinationMatch}</p>
                  <p className="mt-2 text-sm text-slate-400">Shared fuel contribution: {selectedDriverSafe.fuelShare}</p>
                  <p className="mt-2 text-sm text-slate-500">You walk to the car. The driver does not detour.</p>
                </>
              ) : (
                <>
                  <p className="mt-3 text-sm text-slate-300">No matching route available right now.</p>
                  <p className="mt-2 text-sm text-slate-500">
                    The app should only show you drivers whose already-planned route aligns with your destination.
                  </p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleRequestRide}
              disabled={!selectedDriverSafe}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold text-slate-950 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              <SendHorizonal className="h-4 w-4" />
              Request Fuel-Share Ride
            </button>
          </div>

          <MapView
            center={coords || defaultCenter}
            drivers={eligibleDrivers}
            riderLocation={coords}
            radiusMeters={20}
            highlightedRoute={selectedDriverSafe?.route}
          />
        </div>
      </SectionCard>

      <SectionCard title="Drivers on your route" subtitle="Only drivers already traveling your direction and close enough for a walk-up pickup should be listed.">
        <div className="space-y-4">
          {!eligibleDrivers.length ? (
            <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/40 p-5">
              <p className="text-sm font-semibold text-white">No route-aligned drivers found right now</p>
              <p className="mt-2 text-sm text-slate-400">
                Try a destination that overlaps an active driver route. The app should recommend drivers based on their route to your chosen destination, not expose your destination to everyone.
              </p>
            </div>
          ) : null}

          {eligibleDrivers.map((driver) => {
            const isSelected = driver.id === selectedDriverId;

            return (
              <button
                key={driver.id}
                type="button"
                onClick={() => setSelectedDriverId(driver.id)}
                className={`w-full rounded-3xl border p-4 text-left transition ${
                  isSelected ? 'border-blue-400/50 bg-blue-500/10' : 'border-white/10 bg-slate-950/50 hover:bg-white/5'
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="font-semibold text-white">{driver.name}</p>
                      <StatusPill label={`${driver.rating} stars`} tone="green" />
                    </div>
                    <p className="mt-2 text-sm text-slate-400">{driver.vehicle} - {driver.routeLabel}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {driver.pickupDistanceText} away - Shared fuel {driver.fuelShare}
                    </p>
                    <p className="mt-1 text-sm text-cyan-200">{driver.riderDestinationMatch}</p>
                    <p className="mt-1 text-sm text-slate-400">Driver destination: {driver.destination}</p>
                    <p className="mt-1 text-sm text-slate-500">{driver.safetyNote}</p>
                  </div>
                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-200">
                      {isSelected ? 'Selected' : 'Choose driver'}
                    </span>
                    <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                      <ShieldCheck className="h-4 w-4 text-teal-300" />
                      {driver.currentArea}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </SectionCard>
    </div>
  );
}

export default RiderDashboard;
