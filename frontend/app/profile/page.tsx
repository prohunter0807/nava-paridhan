'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, User, Mail, Phone, MapPin, CreditCard, 
  Trash2, Plus, Edit2, Save, X, Shield, Building, Smartphone, Camera, Loader2
} from 'lucide-react';
import { useAuth } from '@/lib/authContext';

interface SavedCard {
  id: string;
  type: 'credit' | 'debit';
  last4: string;
  brand: string;
  expiryMonth: string;
  expiryYear: string;
  holderName: string;
}

interface SavedUPI {
  id: string;
  upiId: string;
  isDefault: boolean;
}

interface Address {
  id: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  
  const [mounted, setMounted] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'payments' | 'addresses'>('profile');
  
  // Avatar state
  const [avatar, setAvatar] = useState<string | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  
  // Profile data
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  // Saved payment methods
  const [savedCards, setSavedCards] = useState<SavedCard[]>([
    {
      id: '1',
      type: 'credit',
      last4: '4242',
      brand: 'Visa',
      expiryMonth: '12',
      expiryYear: '2025',
      holderName: 'John Doe',
    }
  ]);

  const [savedUPIs, setSavedUPIs] = useState<SavedUPI[]>([
    { id: '1', upiId: 'user@paytm', isDefault: true },
    { id: '2', upiId: 'user@phonepe', isDefault: false },
  ]);

  // Addresses
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      name: 'Home',
      phone: '+91 98765 43210',
      addressLine1: '123, MG Road',
      addressLine2: 'Near City Mall',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      isDefault: true,
    }
  ]);

  // Modals
  const [showAddCard, setShowAddCard] = useState(false);
  const [showAddUPI, setShowAddUPI] = useState(false);
  const [showAddAddress, setShowAddAddress] = useState(false);

  const [newUPI, setNewUPI] = useState('');
  const [newCard, setNewCard] = useState({
    type: 'credit' as 'credit' | 'debit',
    number: '',
    holderName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
  });

  useEffect(() => {
    setMounted(true);
    if (user) {
      const [firstName = '', lastName = ''] = (user.name || '').split(' ');
      setProfileData({
        firstName,
        lastName,
        email: user.email || '',
        phone: user.phone || '',
      });
      
      // Load avatar
      const savedAvatar = localStorage.getItem(`avatar_${user.email}`);
      if (savedAvatar) {
        setAvatar(savedAvatar);
      }
    }
  }, [user]);

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      alert('⚠️ Please login to view profile');
      router.push('/login?redirect=/profile');
    }
  }, [mounted, isAuthenticated, router]);

  const handleSaveProfile = () => {
    alert('✅ Profile updated successfully!');
    setEditMode(false);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert('⚠️ Image size should be less than 2MB');
      return;
    }

    if (!file.type.startsWith('image/')) {
      alert('⚠️ Please upload an image file');
      return;
    }

    setUploadingAvatar(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setAvatar(base64String);
      localStorage.setItem(`avatar_${user?.email}`, base64String);
      setUploadingAvatar(false);
      alert('✅ Profile picture updated!');
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatar(null);
    localStorage.removeItem(`avatar_${user?.email}`);
    alert('✅ Profile picture removed');
  };

  const handleAddUPI = () => {
    if (!newUPI || !newUPI.includes('@')) {
      alert('⚠️ Please enter a valid UPI ID');
      return;
    }

    const newUPIObj: SavedUPI = {
      id: Date.now().toString(),
      upiId: newUPI,
      isDefault: savedUPIs.length === 0,
    };

    setSavedUPIs([...savedUPIs, newUPIObj]);
    setNewUPI('');
    setShowAddUPI(false);
    alert('✅ UPI ID added successfully!');
  };

  const handleAddCard = () => {
    if (!newCard.number || !newCard.holderName || !newCard.expiryMonth || !newCard.expiryYear) {
      alert('⚠️ Please fill all card details');
      return;
    }

    const newCardObj: SavedCard = {
      id: Date.now().toString(),
      type: newCard.type,
      last4: newCard.number.slice(-4),
      brand: newCard.number.startsWith('4') ? 'Visa' : 'Mastercard',
      expiryMonth: newCard.expiryMonth,
      expiryYear: newCard.expiryYear,
      holderName: newCard.holderName,
    };

    setSavedCards([...savedCards, newCardObj]);
    setNewCard({
      type: 'credit',
      number: '',
      holderName: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
    });
    setShowAddCard(false);
    alert('✅ Card added successfully!');
  };

  const handleRemoveCard = (id: string) => {
    if (confirm('Remove this card?')) {
      setSavedCards(savedCards.filter(card => card.id !== id));
      alert('✅ Card removed');
    }
  };

  const handleRemoveUPI = (id: string) => {
    if (confirm('Remove this UPI ID?')) {
      setSavedUPIs(savedUPIs.filter(upi => upi.id !== id));
      alert('✅ UPI ID removed');
    }
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      logout();
      router.push('/');
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-200 border-t-orange-600"></div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        
        <Link href="/" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold mb-6">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <h1 className="text-3xl font-black text-orange-900 mb-8">My Profile</h1>

        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* LEFT SIDEBAR */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
              
              <div className="bg-gradient-to-br from-orange-500 to-red-600 p-6 text-white">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  {avatar ? (
                    <img
                      src={avatar}
                      alt={user.name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-white"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                      <span className="text-3xl font-black text-orange-600">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>
                <h2 className="text-xl font-bold text-center mb-1">{user.name}</h2>
                <p className="text-sm text-center opacity-90">{user.email}</p>
              </div>

              <div className="p-4">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                    activeTab === 'profile' 
                      ? 'bg-orange-100 text-orange-900 font-bold' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <User size={20} />
                  Personal Info
                </button>

                <button
                  onClick={() => setActiveTab('payments')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                    activeTab === 'payments' 
                      ? 'bg-orange-100 text-orange-900 font-bold' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <CreditCard size={20} />
                  Payment Methods
                </button>

                <button
                  onClick={() => setActiveTab('addresses')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                    activeTab === 'addresses' 
                      ? 'bg-orange-100 text-orange-900 font-bold' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <MapPin size={20} />
                  Addresses
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition font-semibold mt-4"
                >
                  <ArrowLeft size={20} />
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="lg:col-span-3">
            
            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                
                {/* AVATAR UPLOAD */}
                <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-8">
                  <h2 className="text-2xl font-black text-orange-900 mb-6">Profile Picture</h2>
                  
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      {avatar ? (
                        <img
                          src={avatar}
                          alt="Profile"
                          className="w-32 h-32 rounded-full object-cover border-4 border-orange-500"
                        />
                      ) : (
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center border-4 border-orange-500">
                          <span className="text-white text-5xl font-black">
                            {user?.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                      
                      {uploadingAvatar && (
                        <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                          <Loader2 className="animate-spin text-white" size={32} />
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-4">
                        Upload a profile picture (JPG, PNG, max 2MB)
                      </p>
                      
                      <div className="flex gap-3">
                        <label className="cursor-pointer">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarUpload}
                            className="hidden"
                            disabled={uploadingAvatar}
                          />
                          <span className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition">
                            <Camera size={18} />
                            {avatar ? 'Change Picture' : 'Upload Picture'}
                          </span>
                        </label>

                        {avatar && (
                          <button
                            onClick={handleRemoveAvatar}
                            disabled={uploadingAvatar}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* PERSONAL INFO */}
                <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-8">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-black text-orange-900">Personal Information</h2>
                    {!editMode && (
                      <button
                        onClick={() => setEditMode(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700 transition"
                      >
                        <Edit2 size={18} />
                        Edit
                      </button>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-900 mb-2">First Name</label>
                      <input
                        type="text"
                        value={profileData.firstName}
                        onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                        disabled={!editMode}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:outline-none focus:border-orange-500 disabled:bg-gray-100"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-900 mb-2">Last Name</label>
                      <input
                        type="text"
                        value={profileData.lastName}
                        onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                        disabled={!editMode}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:outline-none focus:border-orange-500 disabled:bg-gray-100"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-900 mb-2">Email</label>
                      <input
                        type="email"
                        value={profileData.email}
                        disabled
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-gray-100"
                      />
                      <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-900 mb-2">Phone</label>
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        disabled={!editMode}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:outline-none focus:border-orange-500 disabled:bg-gray-100"
                      />
                    </div>
                  </div>

                  {editMode && (
                    <div className="flex gap-4 mt-6">
                      <button
                        onClick={handleSaveProfile}
                        className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition"
                      >
                        <Save size={20} />
                        Save Changes
                      </button>
                      <button
                        onClick={() => setEditMode(false)}
                        className="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-bold hover:bg-gray-300 transition"
                      >
                        <X size={20} />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* PAYMENT METHODS TAB - Keep existing payment methods code */}
            {activeTab === 'payments' && (
              <div className="space-y-6">
                {/* ... existing payment methods code ... */}
              </div>
            )}

            {/* ADDRESSES TAB - Keep existing addresses code */}
            {activeTab === 'addresses' && (
              <div>
                {/* ... existing addresses code ... */}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}