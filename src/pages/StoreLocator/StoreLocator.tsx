import React, { useState } from 'react';
import { Container } from '../../components/layout/Container/Container';
import { StoreLocatorHero } from '../../components/sections/StoreLocatorHero/StoreLocatorHero';
import { MapPin, Phone, Clock, Mail, Navigation, Building, Truck } from 'lucide-react';
import { useScrollToTop } from '../../hooks/useScrollToTop';
import styles from './StoreLocator.module.css';

// Branch data
interface BranchLocation {
  id: number;
  city: string;
  branchName: string;
  province: string;
  address?: string;
  phone?: string;
  email?: string;
  hours?: string;
  services?: string[];
  isMain?: boolean;
}

const branchLocations: BranchLocation[] = [
  // LUSAKA PROVINCE
  { id: 1, city: 'Lusaka', branchName: 'Longacres', province: 'LUSAKA', isMain: true, phone: '+260 971 269 390', email: 'lusaka@mercury.co.zm', hours: 'Mon-Fri: 07:45 - 17:15, Sat: 08:00 - 13:00', services: ['Express Delivery', 'Air Freight', 'Sea Freight', 'Warehousing', 'Customs Clearance'] },
  { id: 2, city: 'Lusaka', branchName: 'Kalundwe Office', province: 'LUSAKA' },
  { id: 3, city: 'Lusaka', branchName: 'Katondo', province: 'LUSAKA' },
  { id: 4, city: 'Lusaka', branchName: 'Northmead', province: 'LUSAKA' },
  { id: 5, city: 'Lusaka', branchName: 'Operations', province: 'LUSAKA' },
  { id: 6, city: 'Lusaka', branchName: 'Gateway', province: 'LUSAKA' },
  { id: 7, city: 'Lusaka', branchName: 'Cairo Office', province: 'LUSAKA' },
  
  // CENTRAL PROVINCE
  { id: 8, city: 'Kabwe', branchName: 'Kabwe', province: 'CENTRAL', phone: '+260 971 269 395', email: 'kabwe@mercury.co.zm' },
  { id: 9, city: 'Mkushi', branchName: 'Mkushi CBD', province: 'CENTRAL' },
  
  // COPPERBELT PROVINCE
  { id: 10, city: 'Ndola', branchName: 'Ndola', province: 'COPPERBELT', phone: '+260 971 269 392', email: 'ndola@mercury.co.zm' },
  { id: 11, city: 'Luanshya', branchName: 'Luanshya', province: 'COPPERBELT' },
  { id: 12, city: 'Kitwe', branchName: 'Kitwe', province: 'COPPERBELT', phone: '+260 971 269 391', email: 'kitwe@mercury.co.zm' },
  { id: 13, city: 'Kitwe', branchName: 'Kitwe Town', province: 'COPPERBELT' },
  { id: 14, city: 'Mufulira', branchName: 'Mufulira', province: 'COPPERBELT' },
  { id: 15, city: 'Chingola', branchName: 'Chingola', province: 'COPPERBELT' },
  
  // SOUTHERN PROVINCE
  { id: 16, city: 'Livingstone', branchName: 'Livingstone', province: 'SOUTHERN', phone: '+260 971 269 393', email: 'livingstone@mercury.co.zm' },
  { id: 17, city: 'Kazungula', branchName: 'Kazungula', province: 'SOUTHERN' },
  { id: 18, city: 'Chirundu', branchName: 'Chirundu', province: 'SOUTHERN' },
  
  // EASTERN PROVINCE
  { id: 19, city: 'Chipata', branchName: 'Chipata', province: 'EASTERN', phone: '+260 971 269 394', email: 'chipata@mercury.co.zm' },
  
  // LUAPULA PROVINCE
  { id: 20, city: 'Mansa', branchName: 'Mansa', province: 'LUAPULA' },
  
  // NORTHERN PROVINCE
  { id: 21, city: 'Kasama', branchName: 'Kasama', province: 'NORTHERN' },
  
  // NORTH WESTERN PROVINCE
  { id: 22, city: 'Kalumbila', branchName: 'Kalumbila', province: 'NORTH WESTERN' },
  { id: 23, city: 'Solwezi', branchName: 'Solwezi', province: 'NORTH WESTERN', phone: '+260 971 269 396', email: 'solwezi@mercury.co.zm' },
  
  // WESTERN PROVINCE
  { id: 24, city: 'Mongu', branchName: 'Mongu', province: 'WESTERN' },
];

// Service Coverage Data
interface ServiceCoverage {
  town: string;
  servicingOffice: string;
}

const serviceCoverage: ServiceCoverage[] = [
  { town: 'Mbala', servicingOffice: 'NAKONDE' },
  { town: 'Chinsali', servicingOffice: 'NAKONDE' },
  { town: 'Shiwangandu', servicingOffice: 'MPIKA' },
  { town: 'Isoka', servicingOffice: 'NAKONDE' },
  { town: 'Kanchibiya', servicingOffice: 'MPIKA' },
  { town: 'Mafinga', servicingOffice: 'NAKONDE' },
  { town: 'Lavushimanda', servicingOffice: 'MPIKA' },
  { town: 'Mukulupe', servicingOffice: 'KASAMA' },
  { town: 'Mpulungu', servicingOffice: 'KASAMA' },
  { town: 'Mporokoso', servicingOffice: 'KASAMA' },
  { town: 'Luwingu', servicingOffice: 'KASAMA' },
  { town: 'Chiengi', servicingOffice: 'MANSA' },
  { town: 'Kawambwa', servicingOffice: 'MANSA' },
  { town: 'Nchelenge', servicingOffice: 'MANSA' },
  { town: 'Kaputa', servicingOffice: 'MANSA' },
  { town: 'Kashikishi', servicingOffice: 'MANSA' },
  { town: 'Kazembe', servicingOffice: 'MANSA' },
  { town: 'Chembe', servicingOffice: 'MANSA' },
  { town: 'Mwense', servicingOffice: 'MANSA' },
  { town: 'Mwansabombwe', servicingOffice: 'MANSA' },
  { town: 'Chifunabuli', servicingOffice: 'MANSA' },
  { town: 'Chipili', servicingOffice: 'MANSA' },
  { town: 'Samfya', servicingOffice: 'MANSA' },
  { town: 'Kabompo', servicingOffice: 'SOLWEZI' },
  { town: 'Kasempa', servicingOffice: 'SOLWEZI' },
  { town: 'Mufumbwe', servicingOffice: 'SOLWEZI' },
  { town: 'Manyinga', servicingOffice: 'SOLWEZI' },
  { town: 'Mwinilunga', servicingOffice: 'SOLWEZI' },
  { town: 'Zambezi', servicingOffice: 'SOLWEZI' },
  { town: 'Sesheke', servicingOffice: 'LIVINGSTONE' },
  { town: 'Pemba', servicingOffice: 'CHOMA' },
  { town: 'Maamba', servicingOffice: 'CHOMA' },
  { town: 'Chikankata', servicingOffice: 'MAZABUKA' },
  { town: 'Gwembe', servicingOffice: 'MONZE' },
  { town: 'Munyumbwe', servicingOffice: 'MONZE' },
  { town: 'Sinazeze', servicingOffice: 'CHOMA' },
  { town: 'Njase', servicingOffice: 'CHOMA' },
  { town: 'Macha', servicingOffice: 'CHOMA' },
  { town: 'Sinazongwe', servicingOffice: 'CHOMA' },
  { town: 'Kazungula', servicingOffice: 'LIVINGSTONE' },
  { town: 'Namwala', servicingOffice: 'CHOMA' },
  { town: 'Maala', servicingOffice: 'CHOMA' },
  { town: 'Zimba', servicingOffice: 'KALOMO' },
  { town: 'Kalabo', servicingOffice: 'MONGU' },
  { town: 'Kaoma', servicingOffice: 'MONGU' },
  { town: 'Luampa', servicingOffice: 'MONGU' },
  { town: 'Mitete', servicingOffice: 'MONGU' },
  { town: 'Nkeyema', servicingOffice: 'MONGU' },
  { town: 'Sikongo', servicingOffice: 'MONGU' },
  { town: 'Lukulu', servicingOffice: 'MONGU' },
  { town: 'Mwandi', servicingOffice: 'MONGU' },
  { town: 'Mulobezi', servicingOffice: 'MONGU' },
  { town: 'Nalolo', servicingOffice: 'MONGU' },
  { town: 'Senanga', servicingOffice: 'MONGU' },
  { town: 'Shangombo', servicingOffice: 'MONGU' },
  { town: 'Sioma', servicingOffice: 'MONGU' },
  { town: 'Mfuwe', servicingOffice: 'CHIPATA' },
  { town: 'Chama', servicingOffice: 'CHIPATA' },
  { town: 'Mambwe', servicingOffice: 'CHIPATA' },
  { town: 'Nyimba', servicingOffice: 'CHIPATA' },
  { town: 'Sinda', servicingOffice: 'CHIPATA' },
  { town: 'Vubwi', servicingOffice: 'CHIPATA' },
  { town: 'Mwami', servicingOffice: 'CHIPATA' },
  { town: 'Chadiza', servicingOffice: 'CHIPATA' },
  { town: 'Chasefu', servicingOffice: 'CHIPATA' },
  { town: 'Chipangali', servicingOffice: 'CHIPATA' },
  { town: 'Lusangazi', servicingOffice: 'CHIPATA' },
  { town: 'Kasenengwa', servicingOffice: 'CHIPATA' },
  { town: 'Lumezi', servicingOffice: 'CHIPATA' },
  { town: 'Mumbwa', servicingOffice: 'MUMBWA' },
  { town: 'Chengelo', servicingOffice: 'MKUSHI' },
];

// Group coverage by servicing office
const groupedCoverage = serviceCoverage.reduce((acc, item) => {
  if (!acc[item.servicingOffice]) {
    acc[item.servicingOffice] = [];
  }
  acc[item.servicingOffice].push(item.town);
  return acc;
}, {} as Record<string, string[]>);

// Get unique provinces
//const provinces = [...new Map(branchLocations.map(b => [b.province, b.province])).values()];

export const StoreLocator: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'branches' | 'coverage'>('branches');
  
  useScrollToTop();

  // Filter branches based on search
  const filteredBranches = branchLocations.filter(branch => {
    return searchTerm === '' || 
      branch.branchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.province.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // Filter coverage based on search
  const filteredCoverage = Object.entries(groupedCoverage).filter(([office, towns]) => {
    return searchTerm === '' ||
      office.toLowerCase().includes(searchTerm.toLowerCase()) ||
      towns.some(town => town.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const handleGetDirections = (address: string) => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
  };

  const stats = [
    { number: branchLocations.length, label: 'Branch Offices' },
    { number: serviceCoverage.length, label: 'Towns Covered' },
    { number: Object.keys(groupedCoverage).length, label: 'Service Points' },
  ];

  return (
    <main className={styles.storeLocator}>
      <StoreLocatorHero />
      
      <section className={styles.contentSection}>
        <Container>
          {/* Search Bar */}
          {/* <div className={styles.searchWrapper}>
            <div className={styles.searchInput}>
              <Search size={18} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search by branch, town, or province..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchField}
              />
            </div>
          </div> */}

          {/* Stats */}
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statItem}>
                <span className={styles.statNumber}>{stat.number}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Tab Navigation */}
          <div className={styles.tabSection}>
            <div className={styles.tabWrapper}>
              <button
                className={`${styles.tabBtn} ${activeTab === 'branches' ? styles.activeTab : ''}`}
                onClick={() => setActiveTab('branches')}
              >
                <Building size={18} />
                Branch Offices
              </button>
              <button
                className={`${styles.tabBtn} ${activeTab === 'coverage' ? styles.activeTab : ''}`}
                onClick={() => setActiveTab('coverage')}
              >
                <Truck size={18} />
                Service Coverage
              </button>
            </div>
          </div>

          {/* Branch Offices Tab */}
          {activeTab === 'branches' && (
            <div className={styles.storeGrid}>
              {filteredBranches.length > 0 ? (
                filteredBranches.map((store) => (
                  <div key={store.id} className={`${styles.storeCard} ${store.isMain ? styles.mainStore : ''}`}>
                    {store.isMain && (
                      <span className={styles.mainBadge}>Main Office</span>
                    )}
                    <div className={styles.storeHeader}>
                      <h3 className={styles.storeCity}>{store.branchName}</h3>
                    </div>
                    
                    <div className={styles.storeInfo}>
                      <div className={styles.infoRow}>
                        <MapPin size={14} className={styles.infoIcon} />
                        <span>{store.city}, {store.province}</span>
                      </div>
                      {store.phone && (
                        <div className={styles.infoRow}>
                          <Phone size={14} className={styles.infoIcon} />
                          <a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a>
                        </div>
                      )}
                      {store.email && (
                        <div className={styles.infoRow}>
                          <Mail size={14} className={styles.infoIcon} />
                          <a href={`mailto:${store.email}`}>{store.email}</a>
                        </div>
                      )}
                      {store.hours && (
                        <div className={styles.infoRow}>
                          <Clock size={14} className={styles.infoIcon} />
                          <span>{store.hours}</span>
                        </div>
                      )}
                    </div>

                    {store.services && (
                      <div className={styles.servicesList}>
                        <span className={styles.servicesLabel}>Services Available:</span>
                        <div className={styles.servicesTags}>
                          {store.services.map((service, idx) => (
                            <span key={idx} className={styles.serviceTag}>{service}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    <button 
                      className={styles.directionsBtn}
                      onClick={() => handleGetDirections(`${store.branchName}, ${store.city}`)}
                    >
                      <Navigation size={14} />
                      Get Directions
                    </button>
                  </div>
                ))
              ) : (
                <div className={styles.noResults}>
                  <p>No locations found matching "{searchTerm}"</p>
                  <button onClick={() => setSearchTerm('')}>Clear Search</button>
                </div>
              )}
            </div>
          )}

          {/* Service Coverage Tab */}
          {activeTab === 'coverage' && (
            <div className={styles.coverageGrid}>
              {filteredCoverage.length > 0 ? (
                filteredCoverage.map(([office, towns]) => (
                  <div key={office} className={styles.coverageCard}>
                    <div className={styles.coverageHeader}>
                      <div className={styles.coverageIcon}>
                        <Truck size={18} />
                      </div>
                      <h3 className={styles.coverageOffice}>{office}</h3>
                      <span className={styles.coverageCount}>{towns.length} towns</span>
                    </div>
                    <div className={styles.coverageTowns}>
                      {towns.slice(0, 8).map((town, idx) => (
                        <span key={idx} className={styles.coverageTown}>
                          <MapPin size={10} />
                          {town}
                        </span>
                      ))}
                      {towns.length > 8 && (
                        <span className={styles.coverageMore}>+{towns.length - 8} more</span>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className={styles.noResults}>
                  <p>No service coverage found matching "{searchTerm}"</p>
                  <button onClick={() => setSearchTerm('')}>Clear Search</button>
                </div>
              )}
            </div>
          )}
        </Container>
      </section>
    </main>
  );
};