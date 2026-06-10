import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Bus, AlertTriangle, MapPin, Users, Clock, Navigation, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockTrip, tripRoute } from '@/lib/mockData';
import toast from 'react-hot-toast';

const busIcon = L.divIcon({
  html: `<div style="background:#534AB7;color:#fff;border-radius:50%;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:18px;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)">🚌</div>`,
  className: '',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

const schoolIcon = L.divIcon({
  html: `<div style="background:#1D9E75;color:#fff;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:14px;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.2)">🏫</div>`,
  className: '',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

const destIcon = L.divIcon({
  html: `<div style="background:#D85A30;color:#fff;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:14px;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.2)">🔬</div>`,
  className: '',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

const MILESTONES = [
  { id: 'planned', label: 'Trip Planned', time: '07:00', done: true },
  { id: 'departed', label: 'Departed School', time: '07:35', done: true },
  { id: 'en_route', label: 'En Route', time: '07:40', done: true },
  { id: 'arrived', label: 'Arrived at Sci-Bono', time: null, done: false },
  { id: 'returning', label: 'Returning to School', time: null, done: false },
  { id: 'back', label: 'Back Safely', time: null, done: false },
];

const AnimatedBus = ({ position }: { position: [number, number] }) => {
  const map = useMap();
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (markerRef.current) {
      markerRef.current.setLatLng(position);
    }
  }, [position]);

  return (
    <Marker position={position} icon={busIcon} ref={markerRef}>
      <Popup>
        <div className="text-sm font-medium">🚌 Grade 9B Science Museum Trip</div>
        <div className="text-xs text-gray-500 mt-1">Last updated: just now</div>
      </Popup>
    </Marker>
  );
};

export const ParentTripTracker = () => {
  const [busIdx, setBusIdx] = useState(1);
  const [showPanic, setShowPanic] = useState(false);
  const [panicSent, setPanicSent] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBusIdx(i => (i + 1) % tripRoute.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const busPos = tripRoute[busIdx];
  const distanceKm = Math.round(busIdx * 1.5 + 1);
  const etaMins = Math.round((tripRoute.length - busIdx) * 3);

  const handlePanic = () => {
    setPanicSent(true);
    toast.error('🚨 Emergency alert sent to school management and all parents!', { duration: 5000 });
    setShowPanic(false);
  };

  return (
    <div className="pb-6">
      <PortalHeader color="#534AB7" title="Trip Tracker" subtitle="Grade 9B Science Museum Trip" />

      <div className="px-4 mt-4 space-y-4">
        {/* Status card */}
        <Card className="bg-gradient-to-br from-brand-purple to-[#6B5FCC] text-white">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 bg-green-400 rounded-full" />
              <Badge className="bg-white/20 text-white border-white/30 text-xs">LIVE</Badge>
            </div>
            <span className="text-white/80 text-xs">{format(new Date(), 'HH:mm')}</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <Users size={16} className="mx-auto mb-1 text-white/70" />
              <p className="text-xl font-bold font-display">{mockTrip.student_ids.length}</p>
              <p className="text-white/70 text-[10px]">on trip</p>
            </div>
            <div className="text-center">
              <Navigation size={16} className="mx-auto mb-1 text-white/70" />
              <p className="text-xl font-bold font-display">{distanceKm}km</p>
              <p className="text-white/70 text-[10px]">from school</p>
            </div>
            <div className="text-center">
              <Clock size={16} className="mx-auto mb-1 text-white/70" />
              <p className="text-xl font-bold font-display">{etaMins}m</p>
              <p className="text-white/70 text-[10px]">to arrive</p>
            </div>
          </div>
        </Card>

        {/* Map */}
        <Card padding="none" className="overflow-hidden">
          <div className="relative">
            <MapContainer
              center={[-26.1600, 28.0473]}
              zoom={12}
              className="w-full"
              style={{ height: '280px' }}
              zoomControl={false}
              attributionControl={false}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='© OpenStreetMap'
              />
              {/* Route polyline */}
              <Polyline positions={tripRoute} color="#534AB7" weight={3} dashArray="8 6" opacity={0.8} />
              {/* School marker */}
              <Marker position={tripRoute[0]} icon={schoolIcon}>
                <Popup>🏫 St Mary's College (Sandton)</Popup>
              </Marker>
              {/* Destination marker */}
              <Marker position={tripRoute[tripRoute.length - 1]} icon={destIcon}>
                <Popup>🔬 Sci-Bono Discovery Centre (Newtown)</Popup>
              </Marker>
              {/* Animated bus */}
              <AnimatedBus position={busPos} />
            </MapContainer>

            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-xl px-2.5 py-1.5 text-xs font-medium text-brand-purple shadow-sm flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              LIVE
            </div>
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-xl px-2.5 py-1.5 text-xs text-brand-text-secondary shadow-sm">
              Grade 9B · {distanceKm}km from school
            </div>
          </div>
        </Card>

        {/* Milestones */}
        <Card>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Trip Milestones</h3>
          <div className="space-y-3">
            {MILESTONES.map((m, i) => (
              <div key={m.id} className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${m.done ? 'bg-brand-teal' : 'bg-gray-100'}`}>
                  {m.done ? <CheckCircle size={14} className="text-white" /> : <span className="w-2 h-2 bg-gray-300 rounded-full" />}
                </div>
                <div className="flex-1">
                  <p className={`text-sm ${m.done ? 'text-brand-text-primary font-medium' : 'text-brand-text-secondary'}`}>{m.label}</p>
                  {m.time && <p className="text-xs text-brand-text-secondary">{m.time} · 23 May 2025</p>}
                </div>
                {i === 2 && (
                  <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-brand-purple rounded-full animate-pulse" />
                    <span className="text-xs text-brand-purple font-medium">NOW</span>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Panic alert */}
        <Card className={`border ${panicSent ? 'border-brand-danger bg-red-50' : 'border-gray-100'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${panicSent ? 'bg-brand-danger' : 'bg-red-50'}`}>
                <AlertTriangle size={18} className={panicSent ? 'text-white' : 'text-brand-danger'} />
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-text-primary">Emergency Alert</p>
                <p className="text-xs text-brand-text-secondary">{panicSent ? '🚨 Alert sent at 08:15' : 'Contact teacher or report emergency'}</p>
              </div>
            </div>
            <Button variant="danger" size="sm" onClick={() => setShowPanic(true)} disabled={panicSent}>
              {panicSent ? 'Sent' : 'PANIC'}
            </Button>
          </div>
        </Card>
      </div>

      <Modal isOpen={showPanic} onClose={() => setShowPanic(false)} title="Send Emergency Alert">
        <div className="p-5 space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-3">
            <p className="text-sm font-semibold text-brand-danger">⚠️ This will notify school management and all parents immediately</p>
          </div>
          <p className="text-sm text-brand-text-secondary">Use this only in a genuine emergency. The school will contact you within 2 minutes.</p>
          <Button variant="danger" className="w-full" onClick={handlePanic} leftIcon={<AlertTriangle size={16} />}>
            Send Emergency Alert Now
          </Button>
        </div>
      </Modal>
    </div>
  );
};
