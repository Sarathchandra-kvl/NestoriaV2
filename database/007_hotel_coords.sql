-- Real-world latitude/longitude for each seed property so the Detail screen
-- can render an OpenStreetMap embed centred on the actual location.

ALTER TABLE hotels ADD COLUMN IF NOT EXISTS latitude  DOUBLE PRECISION;
ALTER TABLE hotels ADD COLUMN IF NOT EXISTS longitude DOUBLE PRECISION;

UPDATE hotels SET latitude=24.5781, longitude=73.6829 WHERE slug='zenith-penthouse';
UPDATE hotels SET latitude=25.1525, longitude=73.5836 WHERE slug='neo-tokyo-lofts';
UPDATE hotels SET latitude=15.6033, longitude=73.7508 WHERE slug='the-glasshouse';
UPDATE hotels SET latitude=10.0889, longitude=77.0595 WHERE slug='azure-villa';
UPDATE hotels SET latitude=15.6797, longitude=73.7124 WHERE slug='the-salt-house';
UPDATE hotels SET latitude=11.4100, longitude=76.6983 WHERE slug='ooty-lodge';
