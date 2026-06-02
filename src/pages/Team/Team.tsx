import React, { useState } from 'react';
import { Container } from '../../components/layout/Container/Container';
import { TeamHero } from '../../components/sections/TeamHero/TeamHero';
import { X } from 'lucide-react';
//import { Mail, Phone, X } from 'lucide-react';
//import { Award, Users, Package, MapPin } from 'lucide-react';
import styles from './Team.module.css';
import { useScrollToTop } from '../../hooks/useScrollToTop';

// Import local images
import tiggerImage from '../../assets/images/team/tigger-fodden.jpeg';
import zipiweImage from '../../assets/images/team/zipiwe-banda.jpeg';
import placeholderMale from '../../assets/images/team/place-holder.jpg';
import vikas from '../../assets/images/team/vikas.jpeg';
import musiiwa from '../../assets/images/team/musiiwa.jpeg';

const placeholderFemale = placeholderMale;

interface TeamMember {
  id: number;
  name: string;
  position: string;
  bio: string;
  image: string;
  email?: string;
  phone?: string;
  department: 'leadership' | 'operations' | 'finance' | 'customerservice' | 'sales';
  imagePosition?: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Tigger Fodden',
    position: 'Managing Director',
    bio: 'Leading Mercury Express Logistics with strategic vision and over two decades of industry expertise.',
    image: tiggerImage || placeholderMale,
    email: 'tigger@mercury.co.zm',
    phone: '+260 977 301 327',
    department: 'leadership',
    imagePosition: 'center 10%',
  },
  {
    id: 2,
    name: 'Vikas Kumar',
    position: 'Chief Executive Officer',
    bio: '20+ years of experience in distribution, supply chain operations, and business leadership.',
    image: vikas || placeholderMale,
    email: 'vikas@mercury.co.zm',
    phone: '+260 971 269 390',
    department: 'leadership',
    imagePosition: 'center 10%',
  },
  {
    id: 3,
    name: 'Zipiwe Banda',
    position: 'Finance Director',
    bio: 'Overseeing financial operations and strategic financial planning.',
    image: zipiweImage || placeholderFemale,
    email: 'zipiwe@mercury.co.zm',
    phone: '+260 760 000 050',
    department: 'finance',
    imagePosition: 'center 30%',
  },
  {
    id: 6,
    name: 'Hlomayi Musiwa',
    position: 'National Operations Manager',
    bio: 'Leading national operations with focus on service excellence across Zambia.',
    image: musiiwa || placeholderMale,
    email: 'hlomayi.musiwa@mercury.co.zm',
    phone: '+260 971 269 392',
    department: 'operations',
    imagePosition: 'center 15%',
  },
];

const departments = [
  { id: 'all', label: 'All', icon: '👥' },
  { id: 'leadership', label: 'Leadership', icon: '👔' },
  { id: 'finance', label: 'Finance', icon: '💰' },
  { id: 'operations', label: 'Operations', icon: '🚚' },
  // { id: 'customerservice', label: 'Support', icon: '💬' },
  // { id: 'sales', label: 'Sales', icon: '📈' },
];

export const Team: React.FC = () => {
  useScrollToTop();
  
  const [activeDepartment, setActiveDepartment] = useState<string>('all');
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredMembers = activeDepartment === 'all' 
    ? teamMembers 
    : teamMembers.filter(member => member.department === activeDepartment);

  const openModal = (member: TeamMember) => {
    setSelectedMember(member);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMember(null);
    document.body.style.overflow = 'auto';
  };

  // const stats = [
  //   { number: '3M+', label: 'Parcels', icon: <Package size={20} /> },
  //   { number: '72+', label: 'Cities', icon: <MapPin size={20} /> },
  //   { number: '153+', label: 'Customers', icon: <Users size={20} /> },
  //   { number: '98%', label: 'Satisfaction', icon: <Award size={20} /> },
  // ];

  return (
    <main className={styles.team}>
      <TeamHero />

      {/* Stats Section - Compact
      <section className={styles.statsSection}>
        <Container>
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statCard}>
                <div className={styles.statIconWrapper}>{stat.icon}</div>
                <div>
                  <span className={styles.statNumber}>{stat.number}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section> */}

      {/* Department Filter - Compact Tabs */}
      <section className={styles.filterSection}>
        <Container>
          <div className={styles.filterWrapper}>
            {departments.map((dept) => (
              <button
                key={dept.id}
                className={`${styles.filterBtn} ${activeDepartment === dept.id ? styles.activeFilter : ''}`}
                onClick={() => setActiveDepartment(dept.id)}
              >
                <span className={styles.filterIcon}>{dept.icon}</span>
                <span>{dept.label}</span>
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Team Grid - Compact Cards */}
      <section className={styles.teamSection}>
        <Container>
          <div className={styles.teamGrid}>
            {filteredMembers.map((member) => (
              <div 
                key={member.id} 
                className={styles.teamCard}
                onClick={() => openModal(member)}
              >
                <div className={styles.imageWrapper}>
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className={styles.memberImage}
                    style={{ objectPosition: member.imagePosition || 'center 25%' }}
                  />
                  <div className={styles.imageOverlay}>
                    <button className={styles.viewDetailsBtn}>View</button>
                  </div>
                </div>
                <div className={styles.memberInfo}>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <p className={styles.memberPosition}>{member.position}</p>
                  {/* <div className={styles.memberContact}>
                    {member.email && (
                      <a href={`mailto:${member.email}`} className={styles.contactLink} onClick={(e) => e.stopPropagation()}>
                        <Mail size={14} />
                      </a>
                    )}
                    {member.phone && (
                      <a href={`tel:${member.phone.replace(/\s+/g, '')}`} className={styles.contactLink} onClick={(e) => e.stopPropagation()}>
                        <Phone size={14} />
                      </a>
                    )}
                  </div> */}
                </div>
              </div>
            ))}
          </div>

          {filteredMembers.length === 0 && (
            <div className={styles.emptyState}>
              <p>No team members found.</p>
            </div>
          )}
        </Container>
      </section>

      {/* Modal */}
      {isModalOpen && selectedMember && (
        <div className={styles.modal} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={closeModal}>
              <X size={20} />
            </button>
            <div className={styles.modalGrid}>
              <div className={styles.modalImageWrapper}>
                <img 
                  src={selectedMember.image} 
                  alt={selectedMember.name} 
                  className={styles.modalImage}
                  style={{ objectPosition: selectedMember.imagePosition || 'center 25%' }}
                />
              </div>
              <div className={styles.modalInfo}>
                <h2 className={styles.modalName}>{selectedMember.name}</h2>
                <p className={styles.modalPosition}>{selectedMember.position}</p>
                <p className={styles.modalBio}>{selectedMember.bio}</p>
                
                {/* <div className={styles.modalContact}>
                  {selectedMember.email && (
                    <a href={`mailto:${selectedMember.email}`} className={styles.modalContactLink}>
                      <Mail size={16} />
                      <span>{selectedMember.email}</span>
                    </a>
                  )}
                  {selectedMember.phone && (
                    <a href={`tel:${selectedMember.phone.replace(/\s+/g, '')}`} className={styles.modalContactLink}>
                      <Phone size={16} />
                      <span>{selectedMember.phone}</span>
                    </a>
                  )}
                </div> */}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};