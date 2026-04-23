import { useEffect, useState } from 'react';
import { defaultCenter } from '../data/mockData';

function useGeolocation(enabled) {
  const [coords, setCoords] = useState(defaultCenter);
  const [error, setError] = useState('');
  const [accuracy, setAccuracy] = useState(null);
  const [path, setPath] = useState([]);

  useEffect(() => {
    if (!enabled || !navigator.geolocation) {
      return undefined;
    }

    setPath([]);

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const nextCoords = [position.coords.latitude, position.coords.longitude];
        setCoords(nextCoords);
        setAccuracy(position.coords.accuracy);
        setPath((current) => {
          const previous = current.at(-1);

          if (previous && previous[0] === nextCoords[0] && previous[1] === nextCoords[1]) {
            return current;
          }

          return [...current, nextCoords];
        });
        setError('');
      },
      () => {
        setError('Location access denied. Using default city center.');
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 10000,
      },
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [enabled]);

  return { coords, error, accuracy, path };
}

export default useGeolocation;
