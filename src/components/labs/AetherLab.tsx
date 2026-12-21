import React, { useRef, useState } from 'react';
import { Zap } from 'lucide-react';
import { LRUCache } from '../../lib/lruCache';
import { LabDisclosure } from './LabDisclosure';

interface CitySample {
  city: string;
  tempC: number;
  aqi: number;
}

const AETHER_CITIES: CitySample[] = [
  { city: 'Manipal, IN', tempC: 29.4, aqi: 42 },
  { city: 'New Delhi, IN', tempC: 34.2, aqi: 138 },
  { city: 'Bengaluru, IN', tempC: 24.8, aqi: 54 },
  { city: 'Mumbai, IN', tempC: 31.1, aqi: 89 },
];

export const AetherLab: React.FC = () => {
  const lruRef = useRef<LRUCache<string, CitySample>>(new LRUCache(2));
  const [city, setCity] = useState<CitySample>(AETHER_CITIES[0]);
  const [status, setStatus] = useState('Select a city to query the capacity-2 LRU cache.');
  const [stats, setStats] = useState({ hits: 0, misses: 0, keys: [] as string[] });

  const handleQuery = (nextCity: CitySample) => {
    const cache = lruRef.current;
    const cached = cache.get(nextCity.city);
    if (cached) {
      setCity(cached);
      setStatus(`CACHE HIT — "${nextCity.city}" served from LRU cache (capacity 2).`);
    } else {
      const evicted = cache.set(nextCity.city, nextCity);
      setCity(nextCity);
      setStatus(
        evicted
          ? `CACHE MISS — Loaded "${nextCity.city}" and evicted "${evicted}".`
          : `CACHE MISS — Loaded "${nextCity.city}" into LRU cache (capacity 2).`
      );
    }
    setStats({ hits: cache.hits, misses: cache.misses, keys: cache.keysMostRecentFirst() });
  };

  const handleReset = () => {
    lruRef.current.clear();
    setStats({ hits: 0, misses: 0, keys: [] });
    setStatus('LRU cache cleared. Next city selection will be a cache miss.');
  };

  return (
    <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
      <LabDisclosure text="Real in-browser LRUCache (capacity 2) querying sample weather records. Click cities repeatedly or rotate across 3+ cities to observe genuine hits, misses, and evictions." />

      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
        <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
          <Zap className="w-4 h-4" />
          <span>Live LRU Cache Demo (Capacity: 2)</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {AETHER_CITIES.map((c) => (
            <button
              key={c.city}
              type="button"
              onClick={() => handleQuery(c)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                city.city === c.city
                  ? 'bg-primary-container text-on-accent border-primary-container'
                  : 'bg-surface-elevated border-border-glass text-text-muted hover:text-text-primary'
              }`}
            >
              {c.city}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            className="px-2.5 py-1 rounded-md text-xs font-medium border border-border-glass text-text-muted hover:text-text-primary"
          >
            Reset Cache
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3 text-xs">
        <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
          <div className="text-text-muted">Cache Hits</div>
          <div data-testid="lru-cache-hits" className="font-mono text-lg font-bold text-accent-success">
            {stats.hits}
          </div>
        </div>
        <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
          <div className="text-text-muted">Cache Misses</div>
          <div data-testid="lru-cache-misses" className="font-mono text-lg font-bold text-accent-warning">
            {stats.misses}
          </div>
        </div>
        <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
          <div className="text-text-muted">Dry-Bulb Temp</div>
          <div className="font-mono text-lg font-bold text-text-primary">{city.tempC}°C</div>
        </div>
        <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
          <div className="text-text-muted">Sample AQI</div>
          <div className="font-mono text-lg font-bold text-primary-container">{city.aqi}</div>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass text-xs space-y-1">
        <div
          role="status"
          aria-live="polite"
          data-testid="lru-operation-status"
          className="font-mono text-text-primary"
        >
          {status}
        </div>
        <div className="text-text-muted">
          Entries (MRU → LRU):{' '}
          <span data-testid="lru-cache-order" className="font-mono text-text-primary">
            {stats.keys.length > 0 ? stats.keys.join(' → ') : '(empty)'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AetherLab;
