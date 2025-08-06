import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import { 
    getFirestore, 
    collection, 
    doc, 
    getDocs, 
    query, 
    where,
    updateDoc,
    deleteDoc,
    addDoc,
    runTransaction
} from 'firebase/firestore';

// --- Konfigurasi Firebase ---
const firebaseConfig = {
  apiKey: "AIzaSyAh--XeQkyCEpWC2taoG_4d0pDJwHuPVNs",
  authDomain: "simpinv3.firebaseapp.com",
  projectId: "simpinv3",
  storageBucket: "simpinv3.appspot.com",
  messagingSenderId: "844591688726",
  appId: "1:844591688726:web:833a8407fe0017f26b1937"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// === ICONS (Lucide React) ===
const Home = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);
const BarChart2 = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);
const Package = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16.5 9.4a4.5 4.5 0 1 1-9 0" />
    <path d="M12 14.1a7.5 7.5 0 0 0-7.5 6.9" />
    <path d="M21 21a7.5 7.5 0 0 0-7.5-6.9" />
    <path d="M3.5 21a7.5 7.5 0 0 1 7.5-6.9" />
  </svg>
);
const Box = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
    <line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
);
const Users = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const FileText = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
);
const FlaskConical = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4.5 3h15" />
        <path d="M6 3v12.35a1.5 1.5 0 0 0 .65 1.2l3.35 2.5a1.5 1.5 0 0 0 1.9 0l3.35-2.5a1.5 1.5 0 0 0 .65-1.2V3" />
        <path d="M10 14h4" />
    </svg>
);
const Settings = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const LogOut = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);
const PlusCircle = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);
const Download = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);
const Upload = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);
const ChevronDown = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const Search = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);
const X = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

// === DATA AWAL (INITIAL DATA) ===
const initialAppSettings = {
    schoolName: 'Inventaris Sekolah',
    brandingDescription: 'Sistem Manajemen Inventaris Lab',
    logoUrl: '',
    loanPeriod: 7,
    backgroundUrl: '',
    headerColor: '#FFFFFF',
    footerColor: '#FFFFFF',
};

// === FUNGSI BANTU (HELPER) ===
const exportToXLSX = (data, filename, showNotification) => {
    if (!window.XLSX) {
        console.error("Library XLSX belum termuat.");
        showNotification("Fitur export belum siap, coba lagi sebentar.", "error");
        return;
    }
    if (!data || data.length === 0) {
        showNotification('Tidak ada data untuk diexport.', 'info');
        return;
    }
    try {
        const ws = window.XLSX.utils.json_to_sheet(data);
        const wb = window.XLSX.utils.book_new();
        window.XLSX.utils.book_append_sheet(wb, ws, "Data");
        window.XLSX.writeFile(wb, `${filename}.xlsx`);
    } catch (error) {
        console.error("Gagal export ke XLSX:", error);
        showNotification("Terjadi kesalahan saat export data.", "error");
    }
};

// === KOMPONEN UTAMA ===

function App() {
  const [page, setPage] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  const [appSettings, setAppSettings] = useState(initialAppSettings);
  const [isBcryptLoaded, setIsBcryptLoaded] = useState(false);
  const [isXlsxLoaded, setIsXlsxLoaded] = useState(false);

  useEffect(() => {
    // Memuat script eksternal secara dinamis
    const bcryptScript = document.createElement('script');
    bcryptScript.src = "https://cdn.jsdelivr.net/npm/bcryptjs@2.4.3/dist/bcrypt.min.js";
    bcryptScript.async = true;
    bcryptScript.onload = () => {
        console.log('bcrypt.js loaded');
        setIsBcryptLoaded(true);
    };
    document.body.appendChild(bcryptScript);

    const xlsxScript = document.createElement('script');
    xlsxScript.src = "https://cdn.sheetjs.com/xlsx-0.20.1/package/dist/xlsx.full.min.js";
    xlsxScript.async = true;
    xlsxScript.onload = () => {
        console.log('xlsx.js loaded');
        setIsXlsxLoaded(true);
    };
    document.body.appendChild(xlsxScript);
    
    return () => {
      document.body.removeChild(bcryptScript);
      document.body.removeChild(xlsxScript);
    };
  }, []);
  
  useEffect(() => {
      // Menunggu semua library eksternal siap
      if(isBcryptLoaded && isXlsxLoaded){
          setLoading(false);
      }
  }, [isBcryptLoaded, isXlsxLoaded])


  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setPage('login');
    showNotification('Anda telah berhasil logout.');
  };

  const handleLogin = async (username, password) => {
    if (!isBcryptLoaded) {
        showNotification('Layanan belum siap, coba lagi sebentar.', 'error');
        return false;
    }
    
    try {
        const usersRef = collection(db, "users");
        let q = query(usersRef, where("username", "==", username));
        let querySnapshot = await getDocs(q);

        // Penanganan khusus untuk login admin pertama kali, untuk membuat akun di Firestore
        if (username.toLowerCase() === 'admin' && querySnapshot.empty) {
            console.log("Akun admin tidak ditemukan di Firestore. Membuat akun baru dengan password default.");
            const salt = window.dcodeIO.bcrypt.genSaltSync(10);
            const hashedPassword = window.dcodeIO.bcrypt.hashSync('admin123', salt);
            const adminData = {
                username: 'admin',
                password: hashedPassword,
                nama_lengkap: 'Admin Utama',
                role: 'admin',
                kelas: 'N/A',
                no_hp: 'N/A'
            };
            await addDoc(collection(db, "users"), adminData);
            // Kueri ulang untuk mendapatkan dokumen admin yang baru dibuat
            querySnapshot = await getDocs(q);
        }

        if (querySnapshot.empty) {
            throw new Error("Username atau password salah");
        }
        
        const userDoc = querySnapshot.docs[0];
        const userData = userDoc.data();
        
        const passwordMatch = window.dcodeIO.bcrypt.compareSync(password, userData.password);
        
        if (!passwordMatch) {
            throw new Error("Username atau password salah");
        }

        setCurrentUser({ id: userDoc.id, ...userData });

        // Navigasi berdasarkan peran (role)
        if (userData.role === 'admin') {
            setPage('adminDashboard');
            showNotification('Selamat datang, Admin!', 'success');
        } else {
            setPage('studentDashboard');
            showNotification(`Selamat datang kembali, ${userData.nama_lengkap}!`);
        }
        return true;

    } catch (error) {
        if (error.message !== "Username atau password salah") {
             console.error("Login Error:", error);
        }
        return false;
    }
  };
  
  const handleRegister = async (formData) => {
    if (!isBcryptLoaded) {
        showNotification('Layanan belum siap, coba lagi sebentar.', 'error');
        return false;
    }
    try {
        if (formData.username.toLowerCase() === 'admin') {
            showNotification('Username "admin" tidak dapat digunakan.', 'error');
            return false;
        }
        // Cek apakah username sudah ada
        const usersRef = collection(db, "users");
        const q = query(usersRef, where("username", "==", formData.username));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            showNotification('Username sudah digunakan!', 'error');
            return false;
        }

        const salt = window.dcodeIO.bcrypt.genSaltSync(10);
        const hashedPassword = window.dcodeIO.bcrypt.hashSync(formData.password, salt);

        await addDoc(collection(db, "users"), {
            username: formData.username,
            nama_lengkap: formData.nama_lengkap,
            kelas: formData.kelas,
            no_hp: formData.no_hp,
            password: hashedPassword, // Simpan hash, bukan password asli
            role: 'siswa'
        });

        showNotification('Pendaftaran berhasil! Silakan login.');
        setPage('login');
        return true;
    } catch (error) {
        console.error("Register Error:", error);
        showNotification(`Pendaftaran gagal: ${error.message}`, 'error');
        return false;
    }
  };

  const appStyles = {
    backgroundImage: appSettings.backgroundUrl ? `url(${appSettings.backgroundUrl})` : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen bg-gray-100">Memuat Aplikasi...</div>;
  }

  const renderPage = () => {
    if (!currentUser) {
      switch (page) {
        case 'register':
          return <RegisterPage setPage={setPage} onRegister={handleRegister} isBcryptLoaded={isBcryptLoaded} />;
        default:
          return <LoginPage setPage={setPage} onLogin={handleLogin} appSettings={appSettings} isBcryptLoaded={isBcryptLoaded} />;
      }
    } else {
      if (currentUser.role === 'admin') {
        return <AdminDashboard 
                    currentUser={currentUser} 
                    onLogout={handleLogout} 
                    showNotification={showNotification}
                    appSettings={appSettings}
                    setAppSettings={setAppSettings}
                />;
      } else {
        return <StudentDashboard 
                    currentUser={currentUser} 
                    onLogout={handleLogout} 
                    showNotification={showNotification}
                    appSettings={appSettings}
                />;
      }
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans" style={appStyles}>
      {notification.show && <Notification message={notification.message} type={notification.type} />}
      {renderPage()}
    </div>
  );
}

// === KOMPONEN HALAMAN (PAGES) ===

function LoginPage({ setPage, onLogin, appSettings, isBcryptLoaded }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginAttempt = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const success = await onLogin(username, password);
    if (!success) {
      setError('Username atau password salah.');
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black bg-opacity-20 p-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <div className="text-center">
            {appSettings.logoUrl && <img src={appSettings.logoUrl} alt="Logo" className="h-16 w-16 mx-auto mb-4 rounded-full object-cover" onError={(e) => e.target.style.display = 'none'}/>}
            <h1 className="text-3xl font-bold text-gray-800">{appSettings.schoolName}</h1>
            <p className="text-gray-500 mt-2">{appSettings.brandingDescription}</p>
        </div>
        <form onSubmit={handleLoginAttempt} className="space-y-6">
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="Username" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="Password" required />
          <button type="submit" disabled={loading || !isBcryptLoaded} className="w-full py-3 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors">
            {loading ? 'Memproses...' : (isBcryptLoaded ? 'Login' : 'Memuat...')}
          </button>
        </form>
        <div className="text-center pt-4">
            <p className="text-sm text-center text-gray-600">
              Belum punya akun?{' '}
              <button onClick={() => setPage('register')} className="font-medium text-blue-600 hover:underline">Daftar di sini</button>
            </p>
            <p className="text-xs text-gray-400 mt-6">Copyright by tekaje2po</p>
        </div>
      </div>
    </div>
  );
}

function RegisterPage({ setPage, onRegister, isBcryptLoaded }) {
  const [formData, setFormData] = useState({ nama_lengkap: '', kelas: '', no_hp: '', username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegisterAttempt = async (e) => {
    e.preventDefault();
    setError('');
    if (formData.password.length < 6) {
        setError('Password harus terdiri dari minimal 6 karakter.');
        return;
    }
    setLoading(true);
    await onRegister(formData);
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen py-12 bg-black bg-opacity-20">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800">Daftar Akun Siswa</h1>
        <form onSubmit={handleRegisterAttempt} className="space-y-4">
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <input name="nama_lengkap" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Nama Lengkap" required />
          <input name="kelas" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Kelas (Contoh: XI IPA 1)" required />
          <input name="no_hp" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Nomor HP" required />
          <input name="username" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Username" required />
          <input name="password" type="password" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Password" required />
          <button type="submit" disabled={loading || !isBcryptLoaded} className="w-full py-3 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors">
            {loading ? 'Mendaftar...' : (isBcryptLoaded ? 'Daftar' : 'Memuat...')}
          </button>
        </form>
        <p className="text-sm text-center text-gray-600">
          Sudah punya akun?{' '}
          <button onClick={() => setPage('login')} className="font-medium text-blue-600 hover:underline">Login</button>
        </p>
      </div>
    </div>
  );
}


// === DASHBOARD ADMIN ===

function AdminDashboard({ currentUser, onLogout, showNotification, appSettings, setAppSettings }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [inventory, setInventory] = useState([]);
  const [consumableInventory, setConsumableInventory] = useState([]);
  const [users, setUsers] = useState([]);
  const [labs, setLabs] = useState([]);
  const [loans, setLoans] = useState([]);
  
  const fetchData = async () => {
      try {
          const [invSnap, conSnap, usersSnap, labsSnap, loansSnap] = await Promise.all([
              getDocs(collection(db, "inventory")),
              getDocs(collection(db, "consumables")),
              getDocs(collection(db, "users")),
              getDocs(collection(db, "labs")),
              getDocs(query(collection(db, "loans"), where("status", "==", "Dipinjam"))),
          ]);
          setInventory(invSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
          setConsumableInventory(conSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
          setUsers(usersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
          setLabs(labsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
          setLoans(loansSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
          console.error("Gagal mengambil data admin:", error);
          showNotification("Gagal memuat data. Periksa koneksi internet Anda.", "error");
      }
  };

  useEffect(() => {
    fetchData();
  }, [showNotification]);

  const [filterLabId, setFilterLabId] = useState('all');
  const [inventorySearchTerm, setInventorySearchTerm] = useState('');
  const [consumableSearchTerm, setConsumableSearchTerm] = useState('');
  const [userSearchTerm, setUserSearchTerm] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [modalType, setModalType] = useState('inventaris'); // 'inventaris' or 'consumable'

  const [isLabModalOpen, setIsLabModalOpen] = useState(false);
  const [editingLab, setEditingLab] = useState(null);

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Handler CRUD generik untuk item (inventaris & habis pakai)
  const handleAddItem = async (newItem, type) => {
    const collectionName = type === 'inventaris' ? 'inventory' : 'consumables';
    const docRef = await addDoc(collection(db, collectionName), { ...newItem, is_public: true });
    const setter = type === 'inventaris' ? setInventory : setConsumableInventory;
    setter(prev => [...prev, { id: docRef.id, ...newItem, is_public: true }]);
    showNotification('Item baru berhasil ditambahkan!', 'success');
  };
  const handleUpdateItem = async (updatedItem, type) => {
    const collectionName = type === 'inventaris' ? 'inventory' : 'consumables';
    const { id, ...data } = updatedItem;
    const docRef = doc(db, collectionName, id);
    await updateDoc(docRef, data);
    const setter = type === 'inventaris' ? setInventory : setConsumableInventory;
    setter(prev => prev.map(item => item.id === id ? updatedItem : item));
    showNotification('Data item berhasil diperbarui!', 'success');
  };
  const handleDeleteItem = async (itemId, type) => {
    if (window.confirm('Yakin ingin menghapus item ini?')) {
      try {
          const collectionName = type === 'inventaris' ? 'inventory' : 'consumables';
          await deleteDoc(doc(db, collectionName, itemId));
          const setter = type === 'inventaris' ? setInventory : setConsumableInventory;
          setter(prev => prev.filter(item => item.id !== itemId));
          showNotification('Item berhasil dihapus.', 'success');
      } catch (error) {
          console.error("Gagal menghapus item:", error);
          showNotification('Gagal menghapus item.', 'error');
      }
    }
  };
  const handleToggleVisibility = async (itemId, type) => {
    const collectionName = type === 'inventaris' ? 'inventory' : 'consumables';
    const inventoryList = type === 'inventaris' ? inventory : consumableInventory;
    const setter = type === 'inventaris' ? setInventory : setConsumableInventory;

    const itemToUpdate = inventoryList.find(item => item.id === itemId);
    if (!itemToUpdate) return;

    const newVisibility = !itemToUpdate.is_public;
    
    await updateDoc(doc(db, collectionName, itemId), { is_public: newVisibility });

    setter(prev => prev.map(item => 
        item.id === itemId ? { ...item, is_public: newVisibility } : item
    ));
    
    showNotification('Visibilitas item telah diubah.', 'info');
  };
  
  const openModal = (item = null, type) => { 
    setEditingItem(item); 
    setModalType(type);
    setIsModalOpen(true); 
  };
  const closeModal = () => { setEditingItem(null); setIsModalOpen(false); };

  // Lab Handlers
  const handleAddLab = async (newLab) => {
    const docRef = await addDoc(collection(db, "labs"), newLab);
    setLabs(prev => [...prev, { id: docRef.id, ...newLab }]);
    showNotification('Laboratorium baru berhasil ditambahkan!', 'success');
  };
  const handleUpdateLab = async (updatedLab) => {
    const { id, ...data } = updatedLab;
    const docRef = doc(db, "labs", id);
    await updateDoc(docRef, data);
    setLabs(prev => prev.map(lab => lab.id === id ? updatedLab : lab));
    showNotification('Data laboratorium berhasil diperbarui!', 'success');
  };
  const handleDeleteLab = async (labId) => {
    if (window.confirm('Yakin ingin menghapus lab ini?')) {
      try {
          await deleteDoc(doc(db, "labs", labId));
          setLabs(prev => prev.filter(lab => lab.id !== labId));
          showNotification('Laboratorium berhasil dihapus.', 'success');
      } catch (error) {
          console.error("Gagal menghapus lab:", error);
          showNotification("Gagal menghapus lab.", "error");
      }
    }
  };
  const openLabModal = (lab = null) => { setEditingLab(lab); setIsLabModalOpen(true); };
  const closeLabModal = () => { setEditingLab(null); setIsLabModalOpen(false); };

  // User Handlers
  const handleAddUser = async (newUser) => {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("username", "==", newUser.username));
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
        showNotification('Username sudah digunakan!', 'error');
        return;
    }

    const salt = window.dcodeIO.bcrypt.genSaltSync(10);
    const hashedPassword = window.dcodeIO.bcrypt.hashSync(newUser.password, salt);
    const userToSave = { ...newUser, password: hashedPassword, role: 'siswa' };

    const docRef = await addDoc(collection(db, "users"), userToSave);
    setUsers(prev => [...prev, {id: docRef.id, ...userToSave}]);
    showNotification('Akun siswa berhasil ditambahkan!', 'success');
  };
  const handleUpdateUser = async (updatedUser) => {
    const { id, ...data } = updatedUser;
    const userToUpdate = { ...data };

    if (userToUpdate.password && userToUpdate.password.length > 0) {
        const salt = window.dcodeIO.bcrypt.genSaltSync(10);
        userToUpdate.password = window.dcodeIO.bcrypt.hashSync(userToUpdate.password, salt);
    } else {
        delete userToUpdate.password;
    }

    await updateDoc(doc(db, "users", id), userToUpdate);
    setUsers(prev => prev.map(user => user.id === id ? { ...user, ...userToUpdate } : user));
    showNotification('Data akun berhasil diperbarui!', 'success');
  };
  const handleDeleteUser = async (userId) => {
    if (window.confirm('Yakin ingin menghapus akun ini? Ini tidak bisa dibatalkan.')) {
        try {
            await deleteDoc(doc(db, "users", userId));
            setUsers(prev => prev.filter(user => user.id !== userId));
            showNotification('Akun berhasil dihapus dari database.', 'info');
        } catch (error) {
            console.error("Gagal menghapus user:", error);
            showNotification("Gagal menghapus akun.", "error");
        }
    }
  };
  const openUserModal = (user = null) => { setEditingUser(user); setIsUserModalOpen(true); };
  const closeUserModal = () => { setEditingUser(null); setIsUserModalOpen(false); };
  
  // Settings Handler
  const handleSaveSettings = async (newSettings) => {
    setAppSettings(newSettings);
    showNotification('Pengaturan aplikasi berhasil disimpan', 'success');
  };

  // Loan Handler
  const handleReturnLoan = async (loanToReturn) => {
    if (!loanToReturn || !loanToReturn.id_alat) {
        showNotification("Data peminjaman tidak valid.", "error");
        return;
    }
    const loanRef = doc(db, "loans", loanToReturn.id);
    const itemRef = doc(db, "inventory", loanToReturn.id_alat);

    try {
        await runTransaction(db, async (transaction) => {
            const itemDoc = await transaction.get(itemRef);
            if (itemDoc.exists()) {
                const currentItemData = itemDoc.data();
                const newStockBaik = (currentItemData.stok_baik || 0) + (loanToReturn.jumlah || 1);
                transaction.update(itemRef, { stok_baik: newStockBaik });
            } else {
                console.warn(`Item dengan ID ${loanToReturn.id_alat} tidak ditemukan.`);
            }
            
            transaction.update(loanRef, {
                status: 'Dikembalikan',
                tanggal_kembali: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })
            });
        });
        
        showNotification('Alat berhasil dikembalikan.', 'success');
        fetchData(); // Re-fetch data untuk memastikan UI sinkron

    } catch (error) {
        console.error("Gagal memproses pengembalian:", error);
        showNotification(`Gagal memproses pengembalian: ${error.message}`, 'error');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab inventory={inventory} loans={loans} users={users} labs={labs} />;
      case 'inventaris':
        return <InventoryTable 
                    title="Data Inventaris"
                    inventory={inventory} labs={labs} filterLabId={filterLabId}
                    onFilterChange={setFilterLabId} onToggleVisibility={(id) => handleToggleVisibility(id, 'inventaris')}
                    onAddItem={() => openModal(null, 'inventaris')} onEditItem={(item) => openModal(item, 'inventaris')} onDeleteItem={(id) => handleDeleteItem(id, 'inventaris')}
                    searchTerm={inventorySearchTerm} onSearchChange={setInventorySearchTerm}
                />;
      case 'habisPakai':
        return <InventoryTable 
                    title="Stok Barang Habis Pakai"
                    inventory={consumableInventory} labs={labs} filterLabId={filterLabId}
                    onFilterChange={setFilterLabId} onToggleVisibility={(id) => handleToggleVisibility(id, 'consumable')}
                    onAddItem={() => openModal(null, 'consumable')} onEditItem={(item) => openModal(item, 'consumable')} onDeleteItem={(id) => handleDeleteItem(id, 'consumable')}
                    searchTerm={consumableSearchTerm} onSearchChange={setConsumableSearchTerm}
                />;
      case 'peminjaman':
        return <LoanTable 
                    loans={loans} 
                    users={users} 
                    showNotification={showNotification} 
                    onReturnLoan={handleReturnLoan}
                />;
      case 'siswa':
        return <UserTable 
                    users={users.filter(u => u.role === 'siswa')}
                    onAddUser={() => openUserModal()}
                    onEditUser={openUserModal}
                    onDeleteUser={handleDeleteUser}
                    showNotification={showNotification}
                    searchTerm={userSearchTerm} onSearchChange={setUserSearchTerm}
                />;
      case 'lab':
        return <LabTable labs={labs} onAddLab={() => openLabModal()} onEditLab={openLabModal} onDeleteLab={handleDeleteLab} />;
      case 'laporan':
        return <ReportTab 
                    showNotification={showNotification} 
                    users={users} 
                    inventory={inventory} 
                    consumableInventory={consumableInventory} 
                />;
      case 'pengaturan':
        return <SettingsTab settings={appSettings} onSave={handleSaveSettings} showNotification={showNotification} currentUser={currentUser} />;
      default:
        return <DashboardTab inventory={inventory} loans={loans} users={users} labs={labs} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout} appSettings={appSettings} />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <Header title={activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} currentUser={currentUser} headerColor={appSettings.headerColor} />
        <div className="mt-6">
          {renderContent()}
        </div>
      </main>
      {isModalOpen && <InventoryModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        onSave={(item, type) => handleUpdateItem(item, type)}
        onAdd={(item, type) => handleAddItem(item, type)}
        item={editingItem} 
        labs={labs} 
        type={modalType}
      />}
      {isLabModalOpen && <LabModal isOpen={isLabModalOpen} onClose={closeLabModal} onSave={editingLab ? handleUpdateLab : handleAddLab} lab={editingLab} />}
      {isUserModalOpen && <UserModal isOpen={isUserModalOpen} onClose={closeUserModal} onSave={editingUser ? handleUpdateUser : handleAddUser} user={editingUser} />}
    </div>
  );
}

function Sidebar({ activeTab, setActiveTab, onLogout, appSettings }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart2 },
    { id: 'inventaris', label: 'Data Inventaris', icon: Home },
    { id: 'habisPakai', label: 'Stok Habis Pakai', icon: Box },
    { id: 'peminjaman', label: 'Data Peminjaman', icon: Package },
    { id: 'siswa', label: 'Data Siswa', icon: Users },
    { id: 'lab', label: 'Manajemen Lab', icon: FlaskConical },
    { id: 'laporan', label: 'Laporan', icon: FileText },
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
  ];
  return (
    <aside className="w-64 bg-white shadow-md flex-shrink-0 flex flex-col" style={{ backgroundColor: appSettings.footerColor }}>
      <div className="h-20 flex items-center justify-center border-b px-4 text-center flex-col" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
        <div className="flex items-center">
            {appSettings.logoUrl && <img src={appSettings.logoUrl} alt="Logo" className="h-8 mr-2" onError={(e) => e.target.style.display = 'none'}/>}
            <h2 className="text-xl font-bold text-blue-600 truncate">{appSettings.schoolName}</h2>
        </div>
        <p className="text-xs text-gray-500 mt-1">{appSettings.brandingDescription}</p>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeTab === item.id ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}>
            <item.icon className="w-5 h-5 mr-3" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
        <button onClick={onLogout} className="w-full flex items-center px-4 py-3 text-left text-gray-600 hover:bg-red-100 hover:text-red-600 rounded-lg transition-colors">
          <LogOut className="w-5 h-5 mr-3" />
          <span className="font-medium">Logout</span>
        </button>
        <p className="text-xs text-gray-500 text-center mt-4">Copyright by tekaje2po</p>
      </div>
    </aside>
  );
}

function Header({ title, currentUser, headerColor }) {
  const pageTitles = { Dashboard: 'Dashboard Statistik', Inventaris: 'Data Inventaris', HabisPakai: 'Stok Barang Habis Pakai', Peminjaman: 'Data Peminjaman', Siswa: 'Data Siswa', Lab: 'Manajemen Lab', Laporan: 'Laporan', Pengaturan: 'Pengaturan Aplikasi' };
  return (
    <header className="flex justify-between items-center p-4 rounded-lg" style={{ backgroundColor: headerColor }}>
      <h1 className="text-3xl font-bold text-gray-800">{pageTitles[title] || title}</h1>
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="font-semibold text-gray-800">{currentUser.nama_lengkap}</p>
          <p className="text-sm text-gray-500 capitalize">{currentUser.role}</p>
        </div>
        <img src={`https://placehold.co/40x40/000000/FFFFFF?text=${currentUser.nama_lengkap.charAt(0)}`} alt="User Avatar" className="w-10 h-10 rounded-full" />
      </div>
    </header>
  );
}

function DashboardTab({ inventory, loans, users, labs }) {
    const totalItems = inventory.length;
    const activeLoans = loans.filter(l => l.status === 'Dipinjam').length;
    const studentCount = users.filter(u => u.role === 'siswa').length;
    const labCount = labs.length;

    const conditionCounts = inventory.reduce((acc, item) => {
        acc.Baik += item.stok_baik || 0;
        acc['Kurang Baik'] += item.stok_kurang_baik || 0;
        acc.Rusak += item.stok_rusak || 0;
        return acc;
    }, { Baik: 0, 'Kurang Baik': 0, Rusak: 0 });

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Jenis Alat" value={totalItems} icon={Home} />
                <StatCard title="Alat Dipinjam" value={activeLoans} icon={Package} />
                <StatCard title="Jumlah Siswa" value={studentCount} icon={Users} />
                <StatCard title="Jumlah Lab" value={labCount} icon={FlaskConical} />
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold mb-4">Jumlah Stok Berdasarkan Kondisi</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    <div className="p-4 rounded-lg bg-green-100 text-green-800">
                        <p className="text-sm font-medium">Baik</p>
                        <p className="text-3xl font-bold">{conditionCounts['Baik']}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-yellow-100 text-yellow-800">
                        <p className="text-sm font-medium">Kurang Baik</p>
                        <p className="text-3xl font-bold">{conditionCounts['Kurang Baik']}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-red-100 text-red-800">
                        <p className="text-sm font-medium">Rusak</p>
                        <p className="text-3xl font-bold">{conditionCounts['Rusak']}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon: Icon }) {
    return (
        <div className="bg-white p-6 rounded-lg shadow flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-3xl font-bold text-gray-800">{value}</p>
            </div>
            <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
                <Icon className="w-6 h-6" />
            </div>
        </div>
    );
}

function InventoryTable({ title, inventory, labs, filterLabId, onFilterChange, onToggleVisibility, onAddItem, onEditItem, onDeleteItem, searchTerm, onSearchChange }) {
  const filteredInventory = inventory
    .filter(item => filterLabId === 'all' || item.id_lab === filterLabId)
    .filter(item => item.nama_alat.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
        <h3 className="text-xl font-semibold self-start md:self-center">{title}</h3>
        <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-2 w-full md:w-auto">
          <div className="relative w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input type="text" placeholder="Cari nama barang..." value={searchTerm} onChange={(e) => onSearchChange(e.target.value)} className="w-full md:w-48 pl-10 pr-4 py-2 border rounded-lg text-sm" />
          </div>
          <div className="relative w-full md:w-auto">
            <select value={filterLabId} onChange={(e) => onFilterChange(e.target.value)} className="w-full appearance-none bg-white pl-4 pr-10 py-2 border rounded-lg text-sm">
              <option value="all">Filter: Semua Lab</option>
              {labs.map(lab => <option key={lab.id} value={lab.id}>{lab.nama_lab}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <button onClick={onAddItem} className="w-full md:w-auto flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
            <PlusCircle className="w-4 h-4 mr-2" /> Tambah Item
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3">Nama Barang</th>
              <th scope="col" className="px-6 py-3">Nama Lab</th>
              <th scope="col" className="px-6 py-3 text-center">Stok Baik</th>
              <th scope="col" className="px-6 py-3 text-center">Stok Kurang Baik</th>
              <th scope="col" className="px-6 py-3 text-center">Stok Rusak</th>
              <th scope="col" className="px-6 py-3 text-center">Total Stok</th>
              <th scope="col" className="px-6 py-3 text-center">Tampil ke Siswa</th>
              <th scope="col" className="px-6 py-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.length > 0 ? filteredInventory.map(item => {
              const lab = labs.find(l => l.id === item.id_lab);
              const totalStok = (item.stok_baik || 0) + (item.stok_kurang_baik || 0) + (item.stok_rusak || 0);
              return (
                <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                    <div className="flex items-center">
                      <img src={item.gambar_url} alt={item.nama_alat} className="w-10 h-10 rounded-md mr-4 object-cover" onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/40x40/cccccc/333333?text=?'; }}/>
                      <span>{item.nama_alat}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{lab ? lab.nama_lab : 'N/A'}</td>
                  <td className="px-6 py-4 text-center">{item.stok_baik || 0}</td>
                  <td className="px-6 py-4 text-center">{item.stok_kurang_baik || 0}</td>
                  <td className="px-6 py-4 text-center">{item.stok_rusak || 0}</td>
                  <td className="px-6 py-4 text-center font-bold">{totalStok}</td>
                  <td className="px-6 py-4 text-center"><ToggleSwitch checked={item.is_public} onChange={() => onToggleVisibility(item.id, title === 'Data Inventaris' ? 'inventaris' : 'consumable')} /></td>
                  <td className="px-6 py-4 flex space-x-2">
                    <button onClick={() => onEditItem(item)} className="font-medium text-blue-600 hover:underline">Edit</button>
                    <button onClick={() => onDeleteItem(item.id, title === 'Data Inventaris' ? 'inventaris' : 'consumable')} className="font-medium text-red-600 hover:underline">Hapus</button>
                  </td>
                </tr>
              );
            }) : (
                <tr>
                    <td colSpan="8" className="text-center py-10 text-gray-500">Tidak ada data yang cocok dengan filter Anda.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LoanTable({ loans, users, showNotification, onReturnLoan }) {
    const getStatusClass = (status) => status === 'Dipinjam' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800';
    
    const dataToExport = loans.map(loan => {
        const user = users.find(u => u.id === loan.id_peminjam);
        return {
            nama_alat: loan.nama_alat || 'N/A',
            jumlah: loan.jumlah || 1,
            peminjam: user ? user.nama_lengkap : (loan.nama_peminjam || 'N/A'),
            kelas_peminjam: user ? user.kelas : 'N/A',
            no_hp_peminjam: user ? user.no_hp : 'N/A',
            tanggal_pinjam: loan.tanggal_pinjam,
            tanggal_kembali: loan.tanggal_kembali || '-',
            status: loan.status,
        };
    });

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">Data Peminjaman Alat (Aktif)</h3>
                <button onClick={() => exportToXLSX(dataToExport, 'data-peminjaman-aktif', showNotification)} className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                    <Download className="w-4 h-4 mr-2" /> Export (.xlsx)
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Nama Alat</th>
                            <th scope="col" className="px-6 py-3">Peminjam</th>
                            <th scope="col" className="px-6 py-3">Kelas</th>
                            <th scope="col" className="px-6 py-3">No. HP</th>
                            <th scope="col" className="px-6 py-3 text-center">Jumlah</th>
                            <th scope="col" className="px-6 py-3">Tgl Pinjam</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loans.length > 0 ? loans.map(loan => {
                            const user = users.find(u => u.id === loan.id_peminjam);
                            const itemName = loan.nama_alat || 'N/A';
                            const userName = user ? user.nama_lengkap : (loan.nama_peminjam || 'N/A');
                            const loanQuantity = loan.jumlah || 1;

                            return (
                                <tr key={loan.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{itemName}</td>
                                    <td className="px-6 py-4">{userName}</td>
                                    <td className="px-6 py-4">{user ? user.kelas : 'N/A'}</td>
                                    <td className="px-6 py-4">{user ? user.no_hp : 'N/A'}</td>
                                    <td className="px-6 py-4 text-center">{loanQuantity}</td>
                                    <td className="px-6 py-4">{loan.tanggal_pinjam}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusClass(loan.status)}`}>{loan.status}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {loan.status === 'Dipinjam' && (
                                            <button
                                                onClick={() => onReturnLoan(loan)}
                                                className="font-medium text-blue-600 hover:underline"
                                            >
                                                Kembalikan
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            );
                        }) : (
                            <tr>
                                <td colSpan="8" className="text-center py-10 text-gray-500">Tidak ada alat yang sedang dipinjam.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function UserTable({ users, onAddUser, onEditUser, onDeleteUser, showNotification, searchTerm, onSearchChange }) {
    const fileInputRef = React.useRef(null);

    const filteredUsers = users.filter(user =>
        user.nama_lengkap.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.kelas.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleImportClick = () => {
        fileInputRef.current.click();
    };

    const handleFileImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const data = new Uint8Array(event.target.result);
                const workbook = window.XLSX.read(data, { type: 'array' });
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                const json = window.XLSX.utils.sheet_to_json(worksheet);

                if (json.length === 0) {
                    showNotification("File Excel kosong atau formatnya salah.", "error");
                    return;
                }

                showNotification(`Mengimpor ${json.length} data siswa...`, "info");

                for (const user of json) {
                    if (user.username && user.password && user.nama_lengkap && user.kelas && user.no_hp) {
                        await onAddUser({
                            username: user.username,
                            password: String(user.password),
                            nama_lengkap: user.nama_lengkap,
                            kelas: user.kelas,
                            no_hp: user.no_hp
                        });
                    }
                }
                showNotification("Import data siswa selesai.", "success");
            } catch (error) {
                console.error("Gagal mengimpor file:", error);
                showNotification("Gagal memproses file. Pastikan formatnya benar.", "error");
            }
        };
        reader.readAsArrayBuffer(file);
        e.target.value = ''; // Reset input file
    };

    const dataToExport = users.map(({ id, password, role, ...rest }) => rest);
    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
                <h3 className="text-xl font-semibold self-start md:self-center">Data Akun Siswa</h3>
                <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-2 w-full md:w-auto">
                    <div className="relative w-full md:w-auto">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        <input type="text" placeholder="Cari nama, username, kelas..." value={searchTerm} onChange={(e) => onSearchChange(e.target.value)} className="w-full md:w-48 pl-10 pr-4 py-2 border rounded-lg text-sm" />
                    </div>
                    <input type="file" ref={fileInputRef} onChange={handleFileImport} style={{ display: 'none' }} accept=".xlsx, .xls" />
                    <button onClick={handleImportClick} className="w-full md:w-auto flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border rounded-lg hover:bg-gray-50">
                        <Upload className="w-4 h-4 mr-2" /> Import
                    </button>
                    <button onClick={() => exportToXLSX(dataToExport, 'data-siswa', showNotification)} className="w-full md:w-auto flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border rounded-lg hover:bg-gray-50">
                        <Download className="w-4 h-4 mr-2" /> Export
                    </button>
                    <button onClick={onAddUser} className="w-full md:w-auto flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                        <PlusCircle className="w-4 h-4 mr-2" /> Tambah
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Nama Lengkap</th><th scope="col" className="px-6 py-3">Username</th><th scope="col" className="px-6 py-3">Kelas</th><th scope="col" className="px-6 py-3">No. HP</th><th scope="col" className="px-6 py-3">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.length > 0 ? filteredUsers.map(user => (
                            <tr key={user.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{user.nama_lengkap}</td>
                                <td className="px-6 py-4">{user.username}</td>
                                <td className="px-6 py-4">{user.kelas}</td>
                                <td className="px-6 py-4">{user.no_hp}</td>
                                <td className="px-6 py-4 flex space-x-2">
                                    <button onClick={() => onEditUser(user)} className="font-medium text-blue-600 hover:underline">Edit</button>
                                    <button onClick={() => onDeleteUser(user.id)} className="font-medium text-red-600 hover:underline">Hapus</button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" className="text-center py-10 text-gray-500">Tidak ada siswa yang cocok dengan pencarian Anda.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function LabTable({ labs, onAddLab, onEditLab, onDeleteLab }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Daftar Laboratorium</h3>
            <button onClick={onAddLab} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                <PlusCircle className="w-4 h-4 mr-2" /> Tambah Lab
            </button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th scope="col" className="px-6 py-3">ID Lab</th><th scope="col" className="px-6 py-3">Nama Laboratorium</th><th scope="col" className="px-6 py-3">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {labs.map(lab => (
                        <tr key={lab.id} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">{lab.id}</td>
                            <td className="px-6 py-4">{lab.nama_lab}</td>
                            <td className="px-6 py-4 flex space-x-2">
                                <button onClick={() => onEditLab(lab)} className="font-medium text-blue-600 hover:underline">Edit</button>
                                <button onClick={() => onDeleteLab(lab.id)} className="font-medium text-red-600 hover:underline">Hapus</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );
}

function ReportTab({ showNotification, users, inventory, consumableInventory }) {
    const handleExportFullLoanReport = async () => {
        showNotification('Mengambil data laporan lengkap...', 'info');
        try {
            const allLoansSnap = await getDocs(collection(db, "loans"));
            const allLoansData = allLoansSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

            const loanReportData = allLoansData.map(loan => {
                const user = users.find(u => u.id === loan.id_peminjam);
                return {
                    'Nama Alat': loan.nama_alat || 'N/A',
                    'Jumlah': loan.jumlah || 1,
                    'Peminjam': user?.nama_lengkap || loan.nama_peminjam || 'N/A',
                    'Kelas Peminjam': user?.kelas || 'N/A',
                    'Tanggal Pinjam': loan.tanggal_pinjam,
                    'Tanggal Kembali': loan.tanggal_kembali || '-',
                    'Status': loan.status,
                    'Kondisi Saat Pinjam': loan.kondisi_saat_pinjam || 'N/A'
                };
            });
            exportToXLSX(loanReportData, 'laporan-peminjaman-lengkap', showNotification);
        } catch (error) {
            console.error("Gagal membuat laporan peminjaman:", error);
            showNotification('Gagal membuat laporan peminjaman.', 'error');
        }
    };

    const handleExportInventoryReport = () => {
        const inventoryReportData = inventory.map(item => ({
            'Nama Alat': item.nama_alat,
            'ID Lab': item.id_lab,
            'Stok Baik': item.stok_baik,
            'Stok Kurang Baik': item.stok_kurang_baik,
            'Stok Rusak': item.stok_rusak,
            'Total Stok': (item.stok_baik || 0) + (item.stok_kurang_baik || 0) + (item.stok_rusak || 0),
            'Deskripsi': item.deskripsi,
        }));
        exportToXLSX(inventoryReportData, 'laporan-inventaris', showNotification);
    };
    
    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Pusat Laporan</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border p-4 rounded-lg">
                    <h4 className="font-semibold text-lg mb-2">Laporan Peminjaman Lengkap</h4>
                    <p className="text-gray-600 text-sm mb-4">Export semua riwayat peminjaman (aktif dan sudah dikembalikan) ke dalam file .xlsx.</p>
                    <button onClick={handleExportFullLoanReport} className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                        <Download className="w-4 h-4 mr-2" /> Export Laporan Peminjaman
                    </button>
                </div>
                <div className="border p-4 rounded-lg">
                    <h4 className="font-semibold text-lg mb-2">Laporan Inventaris</h4>
                    <p className="text-gray-600 text-sm mb-4">Export semua data inventaris, termasuk kondisi dan jumlah stok terakhir.</p>
                    <button onClick={handleExportInventoryReport} className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700">
                        <Download className="w-4 h-4 mr-2" /> Export Laporan Inventaris
                    </button>
                </div>
            </div>
        </div>
    );
}

function AdminPasswordSettings({ currentUser, showNotification }) {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (newPassword !== confirmPassword) {
            setError('Password baru tidak cocok.');
            return;
        }
        if (newPassword.length < 6) {
            setError('Password baru harus minimal 6 karakter.');
            return;
        }

        setLoading(true);
        try {
            const salt = window.dcodeIO.bcrypt.genSaltSync(10);
            const hashedPassword = window.dcodeIO.bcrypt.hashSync(newPassword, salt);

            const userRef = doc(db, "users", currentUser.id);
            await updateDoc(userRef, {
                password: hashedPassword
            });

            showNotification('Password berhasil diubah.', 'success');
            setNewPassword('');
            setConfirmPassword('');
        } catch (err) {
            console.error("Gagal mengubah password:", err);
            setError('Gagal mengubah password. Coba lagi nanti.');
            showNotification('Gagal mengubah password.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-8 border-t pt-6 max-w-2xl mx-auto">
            <h4 className="text-lg font-semibold">Ubah Password Admin</h4>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                {error && <p className="text-sm text-red-500">{error}</p>}
                <div>
                    <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">Password Baru</label>
                    <input type="password" name="newPassword" id="newPassword" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                </div>
                <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Konfirmasi Password Baru</label>
                    <input type="password" name="confirmPassword" id="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                </div>
                <div className="text-right">
                    <button type="submit" disabled={loading} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400">
                        {loading ? 'Menyimpan...' : 'Ubah Password'}
                    </button>
                </div>
            </form>
        </div>
    );
}


function SettingsTab({ settings, onSave, showNotification, currentUser }) {
    const [localSettings, setLocalSettings] = useState(settings);
    const [logoPreview, setLogoPreview] = useState(settings.logoUrl);
    const [backgroundPreview, setBackgroundPreview] = useState(settings.backgroundUrl);

    useEffect(() => {
        setLocalSettings(settings);
        setLogoPreview(settings.logoUrl);
        setBackgroundPreview(settings.backgroundUrl);
    }, [settings]);

    const handleFileChange = (e, fileType) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 1024 * 1024) { // 1MB limit
            showNotification('Ukuran file tidak boleh melebihi 1MB.', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            if (fileType === 'logo') {
                setLogoPreview(reader.result);
            } else if (fileType === 'background') {
                setBackgroundPreview(reader.result);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLocalSettings(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({
            ...localSettings,
            logoUrl: logoPreview,
            backgroundUrl: backgroundPreview
        });
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
                <div className="space-y-4 border-b pb-6">
                    <h4 className="text-lg font-semibold">Branding</h4>
                    <div>
                        <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700">Nama Aplikasi / Sekolah</label>
                        <input type="text" name="schoolName" id="schoolName" value={localSettings.schoolName} onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="brandingDescription" className="block text-sm font-medium text-gray-700">Keterangan Branding</label>
                        <input type="text" name="brandingDescription" id="brandingDescription" value={localSettings.brandingDescription} onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" placeholder="cth: Sistem Manajemen Lab" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Logo Aplikasi</label>
                        <div className="mt-1 flex items-center space-x-4">
                            {logoPreview && <img src={logoPreview} alt="Preview Logo" className="h-16 w-16 rounded-full object-cover" />}
                            <label htmlFor="logo-upload" className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50">
                                <span>Ganti Logo</span>
                                <input id="logo-upload" name="logo-upload" type="file" className="sr-only" accept="image/*" onChange={(e) => handleFileChange(e, 'logo')} />
                            </label>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF hingga 1MB.</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-4 border-b pb-6">
                    <h4 className="text-lg font-semibold">Tampilan</h4>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Gambar Latar</label>
                        <div className="mt-1 flex items-center space-x-4">
                            {backgroundPreview && <img src={backgroundPreview} alt="Preview Latar" className="h-16 w-32 rounded-md object-cover" />}
                            <label htmlFor="bg-upload" className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50">
                                <span>Ganti Latar</span>
                                <input id="bg-upload" name="bg-upload" type="file" className="sr-only" accept="image/*" onChange={(e) => handleFileChange(e, 'background')} />
                            </label>
                        </div>
                    </div>
                    <div className="flex space-x-4">
                        <div className="flex-1">
                            <label htmlFor="headerColor" className="block text-sm font-medium text-gray-700">Warna Header</label>
                            <input type="color" name="headerColor" id="headerColor" value={localSettings.headerColor} onChange={handleChange} className="mt-1 h-10 w-full block border border-gray-300 rounded-md" />
                        </div>
                        <div className="flex-1">
                            <label htmlFor="footerColor" className="block text-sm font-medium text-gray-700">Warna Sidebar</label>
                            <input type="color" name="footerColor" id="footerColor" value={localSettings.footerColor} onChange={handleChange} className="mt-1 h-10 w-full block border border-gray-300 rounded-md" />
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <h4 className="text-lg font-semibold">Operasional</h4>
                    <div>
                        <label htmlFor="loanPeriod" className="block text-sm font-medium text-gray-700">Periode Peminjaman (Hari)</label>
                        <input type="number" name="loanPeriod" id="loanPeriod" value={localSettings.loanPeriod} onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                </div>

                <div className="text-right pt-4">
                    <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                        Simpan Pengaturan
                    </button>
                </div>
            </form>
            {currentUser && currentUser.role === 'admin' && (
                <AdminPasswordSettings currentUser={currentUser} showNotification={showNotification} />
            )}
        </div>
    );
}



// === DASHBOARD SISWA ===

function StudentDashboard({ currentUser, onLogout, showNotification, appSettings }) {
    const [inventory, setInventory] = useState([]);
    const [labs, setLabs] = useState([]);
    const [loans, setLoans] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterLab, setFilterLab] = useState('all');
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    const fetchData = async () => {
        try {
            const [invSnap, labsSnap, loansSnap] = await Promise.all([
                getDocs(query(collection(db, "inventory"), where("is_public", "==", true))),
                getDocs(collection(db, "labs")),
                getDocs(query(collection(db, "loans"), where("id_peminjam", "==", currentUser.id))),
            ]);
            setInventory(invSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setLabs(labsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setLoans(loansSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        } catch (error) {
            console.error("Gagal mengambil data siswa:", error);
            showNotification("Gagal memuat data. Periksa koneksi internet Anda.", "error");
        }
    };

    useEffect(() => {
        fetchData();
    }, [currentUser.id, showNotification]);

    const handleOpenDetailModal = (item) => {
        setSelectedItem(item);
        setIsDetailModalOpen(true);
    };

    const handleCloseDetailModal = () => {
        setSelectedItem(null);
        setIsDetailModalOpen(false);
    };

    const handleBorrowAttempt = async (item, quantity) => {
        if (!item || quantity <= 0) {
            showNotification('Jumlah tidak valid.', 'error');
            return;
        }

        const totalAvailable = (item.stok_baik || 0) + (item.stok_kurang_baik || 0);
        if (quantity > totalAvailable) {
            showNotification(`Stok tidak mencukupi. Hanya tersedia ${totalAvailable}.`, 'error');
            return;
        }

        const itemRef = doc(db, "inventory", item.id);
        
        try {
            await runTransaction(db, async (transaction) => {
                const itemDoc = await transaction.get(itemRef);
                if (!itemDoc.exists()) {
                    throw new Error("Item tidak ditemukan!");
                }

                const currentData = itemDoc.data();
                let newStockBaik = currentData.stok_baik || 0;
                let newStockKurangBaik = currentData.stok_kurang_baik || 0;
                let quantityToBorrow = quantity;

                const borrowedFromBaik = Math.min(newStockBaik, quantityToBorrow);
                newStockBaik -= borrowedFromBaik;
                quantityToBorrow -= borrowedFromBaik;

                const borrowedFromKurangBaik = Math.min(newStockKurangBaik, quantityToBorrow);
                newStockKurangBaik -= borrowedFromKurangBaik;

                if ((borrowedFromBaik + borrowedFromKurangBaik) !== quantity) {
                     throw new Error("Stok tidak mencukupi.");
                }

                transaction.update(itemRef, {
                    stok_baik: newStockBaik,
                    stok_kurang_baik: newStockKurangBaik
                });

                const loanData = {
                    id_alat: item.id,
                    id_peminjam: currentUser.id,
                    nama_alat: item.nama_alat,
                    nama_peminjam: currentUser.nama_lengkap,
                    jumlah: quantity,
                    tanggal_pinjam: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }),
                    tanggal_kembali: null,
                    status: 'Dipinjam',
                    kondisi_saat_pinjam: `Baik: ${borrowedFromBaik}, Kurang Baik: ${borrowedFromKurangBaik}`,
                };
                const loansRef = collection(db, "loans");
                transaction.set(doc(loansRef), loanData);
            });

            showNotification(`Anda berhasil meminjam ${quantity} ${item.nama_alat}.`, 'success');
            handleCloseDetailModal();
            fetchData(); // Re-fetch data untuk memastikan UI sinkron

        } catch (error) {
            console.error("Gagal meminjam:", error);
            showNotification(`Gagal meminjam: ${error.message}`, 'error');
        }
    };

    const filteredInventory = useMemo(() => {
        return inventory
            .filter(item => item.nama_alat.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(item => filterLab === 'all' || item.id_lab === filterLab);
    }, [inventory, searchTerm, filterLab]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <StudentHeader currentUser={currentUser} onLogout={onLogout} appSettings={appSettings} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                <div className="bg-white p-4 rounded-lg shadow flex items-center">
                    <div className="bg-green-100 text-green-600 p-3 rounded-lg mr-4"><Home className="w-6 h-6"/></div>
                    <div>
                        <p className="text-sm text-gray-500">Total Jenis Alat</p>
                        <p className="text-2xl font-bold text-gray-800">{inventory.length}</p>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow flex items-center">
                    <div className="bg-purple-100 text-purple-600 p-3 rounded-lg mr-4"><FlaskConical className="w-6 h-6"/></div>
                    <div>
                        <p className="text-sm text-gray-500">Jumlah Laboratorium</p>
                        <p className="text-2xl font-bold text-gray-800">{labs.length}</p>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Pilih Alat untuk Dipinjam</h2>
                <div className="flex flex-col md:flex-row gap-4 mb-6 p-4 bg-white rounded-lg shadow-sm">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="text" placeholder="Cari nama alat..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" />
                    </div>
                    <div className="relative">
                        <select value={filterLab} onChange={(e) => setFilterLab(e.target.value)} className="w-full md:w-64 appearance-none bg-white pl-4 pr-10 py-2 border rounded-lg">
                            <option value="all">Semua Laboratorium</option>
                            {labs.map(lab => <option key={lab.id} value={lab.id}>{lab.nama_lab}</option>)}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>
                </div>
                {filteredInventory.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredInventory.map(item => <ItemCard key={item.id} item={item} onViewDetails={handleOpenDetailModal} />)}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white rounded-lg shadow-sm"><p className="text-gray-500">Tidak ada alat yang cocok dengan pencarian Anda.</p></div>
                )}
            </div>
            <div className="mt-12"><StudentLoanHistory loans={loans} /></div>
            <footer className="text-center mt-8">
                <p className="text-xs text-gray-500 bg-white/50 p-2 rounded-md inline-block">Copyright by tekaje2po</p>
            </footer>
            {isDetailModalOpen && (
                <ItemDetailModal 
                    isOpen={isDetailModalOpen}
                    onClose={handleCloseDetailModal}
                    item={selectedItem}
                    onBorrow={handleBorrowAttempt}
                />
            )}
        </div>
    );
}

function StudentHeader({ currentUser, onLogout, appSettings }) {
    return (
        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-md">
            <div className="flex items-center">
                {appSettings.logoUrl && <img src={appSettings.logoUrl} alt="Logo" className="h-8 mr-3" onError={(e) => e.target.style.display = 'none'}/>}
                <h1 className="text-xl font-bold text-blue-600">{appSettings.schoolName}</h1>
            </div>
            <div className="flex items-center space-x-4">
                 <div className="text-right">
                    <p className="font-semibold text-gray-800">{currentUser.nama_lengkap}</p>
                    <p className="text-sm text-gray-500">{currentUser.kelas}</p>
                </div>
                <button onClick={onLogout} className="p-2 rounded-full hover:bg-gray-100"><LogOut className="w-6 h-6 text-gray-600" /></button>
            </div>
        </div>
    );
}

function ItemCard({ item, onViewDetails }) {
    const isAvailable = (item.stok_baik > 0 || item.stok_kurang_baik > 0);
    const totalAvailableStock = (item.stok_baik || 0) + (item.stok_kurang_baik || 0);
    
    const getBestCondition = () => {
        if (item.stok_baik > 0) return 'Baik';
        if (item.stok_kurang_baik > 0) return 'Kurang Baik';
        return 'Rusak';
    };

    const bestCondition = getBestCondition();

    const getKondisiClass = (kondisi) => {
        switch (kondisi) {
          case 'Baik': return 'bg-green-100 text-green-800';
          case 'Kurang Baik': return 'bg-yellow-100 text-yellow-800';
          case 'Rusak': return 'bg-red-100 text-red-800';
          default: return 'bg-gray-100 text-gray-800';
        }
    };
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col transition-transform hover:scale-105">
            <div className="relative">
              <img src={item.gambar_url} alt={item.nama_alat} className="w-full h-48 object-cover" onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/400x300/cccccc/333333?text=Gambar'; }}/>
              <span className={`absolute top-2 right-2 px-2 py-1 text-xs font-bold rounded-full ${getKondisiClass(bestCondition)}`}>{bestCondition}</span>
            </div>
            <div className="p-4 flex-grow flex flex-col">
                <h3 className="text-lg font-semibold text-gray-800 mb-1 flex-grow">{item.nama_alat}</h3>
                <p className="text-sm text-gray-500 mb-3 truncate">{item.deskripsi}</p>
                <div className="flex justify-between items-center mt-auto">
                    <p className="text-sm font-medium text-gray-700">Stok Pinjam: <span className="font-bold">{totalAvailableStock}</span></p>
                    <button onClick={() => onViewDetails(item)} disabled={!isAvailable} className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${isAvailable ? 'text-white bg-blue-600 hover:bg-blue-700' : 'text-gray-500 bg-gray-200 cursor-not-allowed'}`}>
                        {isAvailable ? 'Lihat & Pinjam' : 'Tidak Tersedia'}
                    </button>
                </div>
            </div>
        </div>
    );
}

function StudentLoanHistory({ loans }) {
    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Riwayat Peminjaman Anda</h3>
            {loans.length > 0 ? (
                <ul className="space-y-3">
                    {loans.map((loan, index) => {
                        const loanQuantity = loan.jumlah ? ` (x${loan.jumlah})` : '';
                        return (
                            <li key={loan.id || index} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                                <div>
                                    <p className="font-semibold text-gray-800">{loan.nama_alat || 'Alat Dihapus'}{loanQuantity}</p>
                                    <p className="text-sm text-gray-500">Dipinjam pada: {loan.tanggal_pinjam}</p>
                                </div>
                                <span className={`px-3 py-1 text-xs font-bold rounded-full ${loan.status === 'Dipinjam' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{loan.status}</span>
                            </li>
                        );
                    })}
                </ul>
            ) : (<p className="text-gray-500">Anda belum pernah meminjam alat.</p>)}
        </div>
    );
}

// === KOMPONEN UTILITAS & MODALS ===

function ItemDetailModal({ isOpen, onClose, item, onBorrow }) {
    const [quantity, setQuantity] = useState(1);
    const totalAvailableStock = (item.stok_baik || 0) + (item.stok_kurang_baik || 0);

    useEffect(() => {
        if (isOpen) {
            setQuantity(1); // Reset quantity setiap modal dibuka
        }
    }, [isOpen]);

    const handleQuantityChange = (e) => {
        let value = parseInt(e.target.value, 10);
        if (isNaN(value) || value < 1) {
            value = 1;
        }
        if (value > totalAvailableStock) {
            value = totalAvailableStock;
        }
        setQuantity(value);
    };

    const handleBorrowClick = () => {
        if (quantity > 0 && quantity <= totalAvailableStock) {
            onBorrow(item, quantity);
        }
    };
    
    if (!isOpen || !item) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden">
                <div className="w-full md:w-1/2">
                    <img src={item.gambar_url} alt={item.nama_alat} className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/400x500/cccccc/333333?text=Gambar'; }}/>
                </div>
                <div className="w-full md:w-1/2 p-6 flex flex-col overflow-y-auto">
                    <div className="flex justify-between items-start mb-4">
                        <h2 className="text-2xl font-bold text-gray-800">{item.nama_alat}</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
                    </div>
                    
                    <div className="mb-4 flex-grow">
                        <h3 className="font-semibold text-gray-700">Deskripsi Kegunaan</h3>
                        <p className="text-gray-600 text-sm mt-1">{item.deskripsi || 'Tidak ada deskripsi.'}</p>
                    </div>

                    <div className="mt-auto pt-4 border-t">
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <p className="text-sm text-gray-500">Kondisi Baik</p>
                                <p className="font-bold text-lg text-green-600">{item.stok_baik || 0}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Kurang Baik</p>
                                <p className="font-bold text-lg text-yellow-600">{item.stok_kurang_baik || 0}</p>
                            </div>
                        </div>
                        
                        <div className="mb-4">
                            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Jumlah Pinjam</label>
                            <input 
                                type="number" 
                                id="quantity"
                                name="quantity"
                                value={quantity}
                                onChange={handleQuantityChange}
                                min="1"
                                max={totalAvailableStock}
                                className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
                                disabled={totalAvailableStock === 0}
                            />
                        </div>

                        <button 
                            onClick={handleBorrowClick} 
                            disabled={totalAvailableStock === 0 || quantity <= 0}
                            className="w-full py-3 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
                        >
                            {totalAvailableStock > 0 ? `Pinjam ${quantity} Item` : 'Stok Habis'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

const ToggleSwitch = ({ checked, onChange }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only peer" />
      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
    </label>
);

function Notification({ message, type }) {
  const typeClasses = { success: "bg-green-600", error: "bg-red-600", info: "bg-blue-600" };
  return <div className={`fixed top-5 right-5 p-4 rounded-lg shadow-lg text-white z-50 ${typeClasses[type]}`}>{message}</div>;
}

function InventoryModal({ isOpen, onClose, onSave, onAdd, item, labs, type }) {
    const [formData, setFormData] = useState({});
    
    useEffect(() => {
        if (item) {
            setFormData(item);
        } else {
            setFormData({ 
                nama_alat: '', 
                id_lab: labs.length > 0 ? labs[0].id : '', 
                stok_baik: 0, 
                stok_kurang_baik: 0, 
                stok_rusak: 0, 
                deskripsi: '', 
                gambar_url: 'https://placehold.co/400x300/cccccc/333333?text=Gambar' 
            });
        }
    }, [item, labs]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const numValue = parseInt(value, 10);
        setFormData(prev => ({ ...prev, [name]: isNaN(numValue) || numValue < 0 ? 0 : numValue }));
    };

    const handleTextChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => { 
        e.preventDefault(); 
        if (item) {
            onSave(formData, type);
        } else {
            onAdd(formData, type);
        }
        onClose(); 
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-40 p-4">
            <div className="bg-white rounded-lg p-8 w-full max-w-lg shadow-xl">
                <div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold">{item ? 'Edit' : 'Tambah'} {type === 'inventaris' ? 'Alat' : 'Item Habis Pakai'}</h2><button onClick={onClose}><X /></button></div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input name="nama_alat" value={formData.nama_alat || ''} onChange={handleTextChange} className="w-full p-2 border rounded-md" placeholder="Nama Item" required />
                    <select name="id_lab" value={formData.id_lab || ''} onChange={handleTextChange} className="w-full p-2 border rounded-md" required>{labs.map(lab => <option key={lab.id} value={lab.id}>{lab.nama_lab}</option>)}</select>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Stok per Kondisi</label>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-500">Baik</label>
                                <input name="stok_baik" type="number" min="0" value={formData.stok_baik || 0} onChange={handleChange} className="w-full p-2 border rounded-md" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500">Kurang Baik</label>
                                <input name="stok_kurang_baik" type="number" min="0" value={formData.stok_kurang_baik || 0} onChange={handleChange} className="w-full p-2 border rounded-md" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500">Rusak</label>
                                <input name="stok_rusak" type="number" min="0" value={formData.stok_rusak || 0} onChange={handleChange} className="w-full p-2 border rounded-md" />
                            </div>
                        </div>
                    </div>

                    <textarea name="deskripsi" value={formData.deskripsi || ''} onChange={handleTextChange} className="w-full p-2 border rounded-md" placeholder="Deskripsi"></textarea>
                    <input name="gambar_url" value={formData.gambar_url || ''} onChange={handleTextChange} className="w-full p-2 border rounded-md" placeholder="URL Gambar" />
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onClose} className="px-6 py-2 bg-gray-200 rounded-lg">Batal</button>
                        <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg">Simpan</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function LabModal({ isOpen, onClose, onSave, lab }) {
    const [namaLab, setNamaLab] = useState('');
    useEffect(() => { setNamaLab(lab ? lab.nama_lab : ''); }, [lab]);
    const handleSubmit = (e) => { e.preventDefault(); onSave({ ...lab, nama_lab: namaLab }); onClose(); };
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-40 p-4">
            <div className="bg-white rounded-lg p-8 w-full max-w-md shadow-xl">
                <div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold">{lab ? 'Edit Lab' : 'Tambah Lab Baru'}</h2><button onClick={onClose}><X /></button></div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input value={namaLab} onChange={(e) => setNamaLab(e.target.value)} className="w-full p-2 border rounded-md" placeholder="Contoh: Laboratorium Komputer" required />
                    <div className="flex justify-end space-x-4 pt-4"><button type="button" onClick={onClose} className="px-6 py-2 bg-gray-200 rounded-lg">Batal</button><button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg">Simpan</button></div>
                </form>
            </div>
        </div>
    );
}

function UserModal({ isOpen, onClose, onSave, user }) {
    const [formData, setFormData] = useState({});
    useEffect(() => {
        setFormData(user ? user : { nama_lengkap: '', kelas: '', no_hp: '', username: '', password: '' });
    }, [user]);
    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const handleSubmit = (e) => { e.preventDefault(); onSave(formData); onClose(); };
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-40 p-4">
            <div className="bg-white rounded-lg p-8 w-full max-w-lg shadow-xl">
                <div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold">{user ? 'Edit Akun Siswa' : 'Tambah Akun Siswa'}</h2><button onClick={onClose}><X /></button></div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input name="nama_lengkap" value={formData.nama_lengkap || ''} onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="Nama Lengkap" required />
                    <input name="username" value={formData.username || ''} onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="Username" required disabled={!!user} />
                    <input name="kelas" value={formData.kelas || ''} onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="Kelas" required />
                    <input name="no_hp" value={formData.no_hp || ''} onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="Nomor HP" required />
                    <input name="password" type="password" value={formData.password || ''} onChange={handleChange} className="w-full p-2 border rounded-md" placeholder={user ? "Password (kosongkan jika tidak diubah)" : "Password"} required={!user} />
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onClose} className="px-6 py-2 bg-gray-200 rounded-lg">Batal</button>
                        <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg">Simpan</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default App;
