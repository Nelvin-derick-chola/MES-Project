import React from 'react';
import { Container } from '../../components/layout/Container/Container';
import { LegalHero } from '../../components/sections/LegalHero/LegalHero';
import styles from './Insurance.module.css';
import { useScrollToTop } from '../../hooks/useScrollToTop';

export const Insurance: React.FC = () => {
  useScrollToTop();
  
  return (
    <main className={styles.insurance}>
      <LegalHero 
        title="Insurance Coverage"
        subtitle="Shipment protection and insurance policies"
        icon="umbrella"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Insurance Coverage' }
        ]}
      />
      
      <section className={styles.contentSection}>
        <Container>
          <div className={styles.contentWrapper}>
            
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Insurance Coverage</h2>
              <p className={styles.text}>
                Insurance is available at a premium of <strong>2% of the declared value</strong> indicated on the purchase invoice of the parcel. Coverage is limited to the actual declared value less applicable excess.
              </p>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>What Insurance Covers</h2>
              <ul className={styles.list}>
                <li>Loss of the shipment</li>
                <li>Physical damage to the shipment</li>
              </ul>
              <p className={styles.text}>
                Coverage is limited to the actual cash/declared value only
              </p>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>What Insurance Does NOT Cover</h2>
              <ul className={styles.list}>
                <li>Indirect loss or damage</li>
                <li>Loss or damage caused by delays</li>
                <li>Consequential damages</li>
                <li>Loss of profits or income</li>
                <li>Loss or damage arising from incorrect information provided by the customer</li>
                <li>Loss, damage, or expense caused by insufficient or unsuitable packaging</li>
                <li>Refund of shipping costs for lost or damaged parcels</li>
              </ul>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Time Limits for Claims</h2>
              <div className={styles.importantNotice}>
                <p className={styles.text}>
                  All claims relating to loss or damage must be submitted in writing within <strong>24 hours</strong> of receiving notice of the loss or damage. Claims submitted after the 24-hour period will not be honored by the insurer.
                </p>
              </div>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Mandatory Supporting Documents for Claims</h2>
              <ul className={styles.list}>
                <li>Copy of Customer's NRC, Passport or license</li>
                <li>Demand letter</li>
                <li>Invoice/receipt equivalent to the declared value of the goods</li>
              </ul>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Additional Conditions</h2>
              <div className={styles.highlightBox}>
                <p className={styles.text}>
                  <strong>Physical inspection and insurance are mandatory for high-value items including:</strong>
                </p>
                <ul className={styles.list}>
                  <li>TVs</li>
                  <li>Gaming consoles</li>
                  <li>Laptops</li>
                  <li>Smart phones</li>
                  <li>Stoves and fridges</li>
                  <li>Jewelry</li>
                  <li>Mirrors/Breakable items</li>
                </ul>
              </div>
              
              <div className={styles.importantNotice}>
                <p className={styles.text}>
                  <strong>For uninsured parcels maximum liability is K500.</strong>
                </p>
              </div>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Claims Contact</h2>
              <div className={styles.contactCard}>
                <div className={styles.contactRow}>
                  <span className={styles.contactLabel}>Email:</span>
                  <span>insurance@mercury.co.zm</span>
                </div>
                <div className={styles.contactRow}>
                  <span className={styles.contactLabel}>Phone:</span>
                  <span>+260 760 000 056</span>
                </div>
              </div>
            </div>

          </div>
        </Container>
      </section>
    </main>
  );
};