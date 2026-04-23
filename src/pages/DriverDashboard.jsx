import { useEffect, useMemo, useState } from 'react';
import { Fuel, LocateFixed, Power, Route, X, Check, Clock3, MapPin } from 'lucide-react';
import MapView from '../components/MapView';
import SectionCard from '../components/SectionCard';
import StatusPill from '../components/StatusPill';
import useGeolocation from '../hooks/useGeolocation';
import { activeDriverTrip, defaultCenter, initialRequests } from '../data/mockData';

function DriverDashboard() {
  const [online, setOnline] = useState(false);
  const [requests, setRequests] = useState(initialRequests);
  const [rideStatus, setRideStatus] = useState('offline');
  const [trip, setTrip] = useState(activeDriverTrip);
  const { coords, error, accuracy, path } = useGeolocation(online);

  useEffect(() => {
    if (!online) {
      setRideStatus('offline');
      return;
    }

    const hasWaitingRide = requests.some((item) => item.status === 'waiting');
    setRideStatus(hasWaitingRide ? 'rider approaching car' : 'waiting for requests');
  }, [online, requests]);

  const liveDrivers = useMemo(
    () => [
      {
        id: 'self',
        name: 'You',
        vehicle: `${trip.start} -> ${trip.destination}`,
        pickupDistanceText: '0 m',
        liveLocation: coords,
      },
    ],
    [coords, trip.destination, trip.start],
  );

  const handleDecision = (requestId, nextStatus) => {
    setRequests((current) =>
      current.map((item) => (item.id === requestId ? { ...item, status: nextStatus } : item)),
    );
  };

  const routePreview = path.length > 1 ? path : [coords];
  const liveLocationLabel = online
    ? `GPS position ${coords[0].toFixed(5)}, ${coords[1].toFixed(5)}`
    : 'Go online to start sharing your exact location';

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <SectionCard
        title="Driver route center"
        subtitle="Stay on your route, let riders come to you, and recover part of your fuel cost."
        action={
          <button
            type="button"
            onClick={() => setOnline((current) => !current)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
              online ? 'bg-teal-400 text-slate-950' : 'bg-white text-slate-950'
            }`}
          >
            <Power className="h-4 w-4" />
            {online ? 'Go Offline' : 'Go Online'}
          </button>
        }
      >
        <div className="grid gap-4 xl:grid-cols-[0.7fr_1.3fr]">
          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex items-center gap-2 text-white">
                <Route className="h-4 w-4 text-cyan-300" />
                <p className="font-semibold">Active trip</p>
              </div>
              <div className="mt-4 space-y-3">
                <input
                  value={trip.start}
                  onChange={(event) => setTrip((current) => ({ ...current, start: event.target.value }))}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500"
                  placeholder="Trip start"
                />
                <input
                  value={trip.destination}
                  onChange={(event) => setTrip((current) => ({ ...current, destination: event.target.value }))}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500"
                  placeholder="Trip destination"
                />
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-400">{trip.routeNote}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
              <p className="text-sm text-slate-400">Current status</p>
              <div className="mt-3 flex items-center gap-3">
                <StatusPill label={rideStatus} tone={online ? 'green' : 'slate'} />
                {online ? (
                  <span className="text-sm text-slate-300">Only showing riders who can walk to your car</span>
                ) : (
                  <span className="text-sm text-slate-400">Not sharing location yet</span>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex items-center gap-2 text-white">
                <LocateFixed className="h-4 w-4 text-blue-300" />
                <p className="font-semibold">Exact live location</p>
              </div>
              <p className="mt-3 text-sm text-slate-300">{liveLocationLabel}</p>
              <p className="mt-2 text-sm text-slate-400">
                {accuracy ? `Accuracy approximately ${Math.round(accuracy)} meters` : 'Waiting for GPS accuracy'}
              </p>
              <p className="mt-2 text-sm text-slate-500">
                {error || 'This uses the browser geolocation permission. If you are in Dehradun, the GPS coordinates shown here should reflect that position.'}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex items-center gap-2 text-white">
                <MapPin className="h-4 w-4 text-teal-300" />
                <p className="font-semibold">Route capture</p>
              </div>
              <p className="mt-3 text-sm text-slate-300">
                {path.length > 1
                  ? `Tracking your path live with ${path.length} route points collected so far.`
                  : 'Your route starts from the first GPS point after you go online and extends as you move.'}
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Riders should only be matched against the route you are actually traveling, not a fake fixed detour.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex items-center gap-2 text-white">
                <Fuel className="h-4 w-4 text-orange-300" />
                <p className="font-semibold">Fuel-sharing trip economics</p>
              </div>
              <p className="mt-3 text-sm text-slate-300">Your trip fuel cost: {trip.estimatedFuelCost}</p>
              <p className="mt-2 text-sm text-slate-400">Suggested rider contribution: {trip.riderShareRange}</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Riders pay a share of your fuel cost, not a profit-maximized ride fare.
              </p>
            </div>
          </div>

          <MapView
            center={online ? coords : defaultCenter}
            drivers={liveDrivers}
            riderLocation={online ? coords : null}
            radiusMeters={20}
            highlightedRoute={routePreview}
          />
        </div>
      </SectionCard>

      <SectionCard title="On-your-route requests" subtitle="Only riders within a 10-20 meter pickup range and on your route should appear here.">
        <div className="space-y-4">
          {requests.map((request) => (
            <article key={request.id} className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <p className="font-semibold text-white">{request.riderName}</p>
                    <StatusPill
                      label={request.status}
                      tone={request.status === 'waiting' ? 'green' : request.status === 'rejected' ? 'red' : request.status === 'cancelled' ? 'slate' : 'orange'}
                    />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">
                    {request.pickup} to {request.dropoff}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {request.pickupDistanceText} - {request.fareHint}
                  </p>
                  <p className="mt-1 text-sm text-cyan-200">{request.routeFit}</p>
                  <p className="mt-1 text-sm text-slate-500">{request.walkNote}</p>
                </div>

                {request.status === 'pending' ? (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleDecision(request.id, 'waiting')}
                      className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-4 py-2 text-sm font-semibold text-slate-950"
                    >
                      <Check className="h-4 w-4" />
                      Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecision(request.id, 'rejected')}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white"
                    >
                      <X className="h-4 w-4" />
                      Reject
                    </button>
                  </div>
                ) : null}

                {request.status === 'waiting' ? (
                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-4 py-2 text-sm font-semibold text-amber-200">
                      <Clock3 className="h-4 w-4" />
                      Please wait while the rider is coming
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDecision(request.id, 'cancelled')}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </button>
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export default DriverDashboard;
