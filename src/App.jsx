import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  INITIAL_UNITS,
  INITIAL_RESIDENT_DATA,
  INITIAL_BOOKING_REQUESTS,
  INITIAL_DAMAGE_REPORTS,
  DEMO_ACCOUNTS,
} from './data/mockKos';
import { SplashScreen } from './components/SplashScreen';
import { CustomerAuthPage } from './components/CustomerAuthPage';
import { Navbar } from './components/Navbar';
import { ExploreView } from './components/ExploreView';
import { DetailView } from './components/DetailView';
import { FavoritesView } from './components/FavoritesView';
import { ResidentDashboardView } from './components/ResidentDashboardView';
import { OwnerAdminView } from './components/OwnerAdminView';

export default function App() {
  const holdSplash =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).get('splash') === '1' ||
      window.location.hash === '#splash');
  const [showSplash, setShowSplash] = useState(true);
  // 'auth' | 'explore' | 'detail' | 'favorites' | 'resident' | 'owner'
  const [view, setView] = useState('auth');
  const [previousView, setPreviousView] = useState('explore');

  // Account & Auth states (supports both Penyewa and Owner roles)
  const [accounts, setAccounts] = useState(DEMO_ACCOUNTS);
  const [currentUser, setCurrentUser] = useState(null);

  // App data states
  const [units, setUnits] = useState(INITIAL_UNITS);
  const [selectedUnitId, setSelectedUnitId] = useState(null);
  const [favorites, setFavorites] = useState(['ast-01', 'ast-02']);
  const [residentData, setResidentData] = useState(INITIAL_RESIDENT_DATA);
  const [bookingRequests, setBookingRequests] = useState(
    INITIAL_BOOKING_REQUESTS
  );
  const [damageReports, setDamageReports] = useState(INITIAL_DAMAGE_REPORTS);

  const selectedUnit = units.find((u) => u.id === selectedUnitId) || units[0];

  const navigateTo = (nextView) => {
    setPreviousView(view);
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectUnit = (unit) => {
    setSelectedUnitId(unit.id);
    navigateTo('detail');
  };

  const handleToggleFavorite = (unitId) => {
    setFavorites((prev) =>
      prev.includes(unitId)
        ? prev.filter((id) => id !== unitId)
        : [...prev, unitId]
    );
  };

  const handleSubmitBooking = (payload) => {
    const newReq = {
      id: `REQ-${Math.floor(903 + Math.random() * 90)}`,
      ...payload,
      status: 'Menunggu',
    };
    setBookingRequests((prev) => [newReq, ...prev]);
  };

  const handlePayInvoice = (invoiceId) => {
    setResidentData((prev) => ({
      ...prev,
      paymentStatus: 'Lunas',
      invoices: prev.invoices.map((inv) =>
        inv.id === invoiceId
          ? { ...inv, status: 'Lunas', method: 'QRIS AsturiPay' }
          : inv
      ),
    }));
  };

  const handleSubmitReport = (payload) => {
    const newRep = {
      id: `LAP-${Math.floor(205 + Math.random() * 90)}`,
      ...payload,
      date: 'Hari ini',
      status: 'Diproses',
    };
    setDamageReports((prev) => [newRep, ...prev]);
  };

  const handleToggleUnitStatus = (unitId) => {
    setUnits((prev) =>
      prev.map((u) => {
        if (u.id !== unitId) return u;
        const becomingAvailable = u.availableRooms === 0;
        return {
          ...u,
          availableRooms: becomingAvailable ? 2 : 0,
          status: becomingAvailable ? 'Tersedia' : 'Terisi',
          statusTone: becomingAvailable ? 'emerald' : 'slate',
        };
      })
    );
  };

  const handleAddUnit = (newUnitInput) => {
    const availableCount = Number(newUnitInput.availableRooms) || 2;
    const created = {
      id: `ast-${Date.now().toString().slice(-4)}`,
      ...newUnitInput,
      city: newUnitInput.location,
      deposit:
        Number(newUnitInput.deposit) ||
        Math.round(newUnitInput.pricePerMonth * 0.5),
      distanceInfo:
        newUnitInput.distanceInfo?.trim() || 'Dekat akses transportasi umum',
      rating: 4.8,
      reviewCount: 1,
      status: availableCount > 0 ? 'Tersedia' : 'Terisi',
      statusTone: availableCount > 0 ? 'emerald' : 'slate',
      availableRooms: availableCount,
      size: newUnitInput.size?.trim() || '4 x 4.5 m²',
      floor: 'Lantai 1',
      images: [
        newUnitInput.imageUrl?.trim() ||
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80',
      ],
      galleryLabels: ['Kamar Utama', 'Area Kerja', 'Kamar Mandi'],
      description:
        newUnitInput.description?.trim() ||
        'Unit baru terkurasi AsturiStay dengan pencahayaan alami, sirkulasi udara baik, dan akses aman 24 jam.',
      facilities:
        newUnitInput.facilities?.length > 0
          ? newUnitInput.facilities
          : ['WiFi Fiber', 'AC', 'KM Dalam'],
      ownerName: currentUser?.name || 'Pemilik Properti',
      ownerEmail: currentUser?.email || '',
      ownerPhone: currentUser?.phone || '0812-8840-1122',
    };
    setUnits((prev) => [created, ...prev]);
  };

  const handleBookingDecision = (reqId, decision) => {
    const targetReq = bookingRequests.find((r) => r.id === reqId);
    setBookingRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: decision } : r))
    );
    if (decision === 'Diterima' && targetReq?.unitId) {
      setUnits((prev) =>
        prev.map((u) => {
          if (u.id !== targetReq.unitId || u.availableRooms <= 0) return u;
          const nextRooms = u.availableRooms - 1;
          return {
            ...u,
            availableRooms: nextRooms,
            status: nextRooms === 0 ? 'Terisi' : 'Tersedia',
            statusTone: nextRooms === 0 ? 'slate' : 'emerald',
          };
        })
      );
    }
  };

  const handleUpdateUnit = (unitId, updates) => {
    setUnits((prev) =>
      prev.map((u) => {
        if (u.id !== unitId) return u;
        const nextRooms =
          updates.availableRooms !== undefined
            ? Number(updates.availableRooms)
            : u.availableRooms;
        return {
          ...u,
          ...updates,
          availableRooms: nextRooms,
          status: nextRooms === 0 ? 'Terisi' : 'Tersedia',
          statusTone: nextRooms === 0 ? 'slate' : 'emerald',
        };
      })
    );
  };

  const handleDeleteUnit = (unitId) => {
    setUnits((prev) => prev.filter((u) => u.id !== unitId));
  };

  const handleUpdateReportStatus = (repId, nextStatus) => {
    setDamageReports((prev) =>
      prev.map((r) => (r.id === repId ? { ...r, status: nextStatus } : r))
    );
  };

  const handleRegisterAccount = (newAcc) => {
    setAccounts((prev) => [...prev, newAcc]);
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    if (user.role === 'owner') {
      navigateTo('owner');
    } else {
      navigateTo('explore');
    }
  };

  if (holdSplash && showSplash) {
    return <SplashScreen hold onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#F4F4F0] text-[#111111]">
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {view !== 'auth' && (
        <Navbar
          currentView={view}
          favoritesCount={favorites.length}
          currentUser={currentUser}
          onNavigate={navigateTo}
          onOpenAuthPage={() => navigateTo('auth')}
          onLogoutUser={() => {
            setCurrentUser(null);
            navigateTo('auth');
          }}
        />
      )}

      <AnimatePresence mode="wait">
        {view === 'auth' && (
          <CustomerAuthPage
            key="auth"
            accounts={accounts}
            onRegisterAccount={handleRegisterAccount}
            onAuthSuccess={handleAuthSuccess}
            onGuestExplore={() => navigateTo('explore')}
          />
        )}

        {view === 'explore' && (
          <ExploreView
            key="explore"
            units={units}
            favorites={favorites}
            onSelectUnit={handleSelectUnit}
            onToggleSave={handleToggleFavorite}
          />
        )}

        {view === 'detail' && selectedUnit && (
          <DetailView
            key={`detail-${selectedUnit.id}`}
            unit={selectedUnit}
            currentUser={currentUser}
            isSaved={favorites.includes(selectedUnit.id)}
            onToggleSave={() => handleToggleFavorite(selectedUnit.id)}
            onBack={() =>
              navigateTo(previousView === 'favorites' ? 'favorites' : 'explore')
            }
            onSubmitBooking={handleSubmitBooking}
          />
        )}

        {view === 'favorites' && (
          <FavoritesView
            key="favorites"
            units={units}
            favorites={favorites}
            onToggleSave={handleToggleFavorite}
            onSelectUnit={handleSelectUnit}
            onExplore={() => navigateTo('explore')}
          />
        )}

        {view === 'resident' && (
          <ResidentDashboardView
            key="resident"
            residentData={residentData}
            currentUser={currentUser}
            bookingRequests={bookingRequests}
            damageReports={damageReports}
            onPayInvoice={handlePayInvoice}
            onSubmitReport={handleSubmitReport}
          />
        )}

        {view === 'owner' && currentUser?.role === 'owner' && (
          <OwnerAdminView
            key="owner"
            currentUser={currentUser}
            units={units}
            bookingRequests={bookingRequests}
            damageReports={damageReports}
            residentData={residentData}
            onToggleUnitStatus={handleToggleUnitStatus}
            onAddUnit={handleAddUnit}
            onUpdateUnit={handleUpdateUnit}
            onDeleteUnit={handleDeleteUnit}
            onHandleBooking={handleBookingDecision}
            onUpdateReportStatus={handleUpdateReportStatus}
            onPreviewExplore={() => navigateTo('explore')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
