import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { trackShipment } from '../../services/trackingService';
import { TrackingResult } from '../../components/sections/TrackShipment/TrackingResult/TrackingResult';
import { PackageSearch, Loader2, AlertCircle, Search } from 'lucide-react';
import styles from './TrackShipment.module.css';

export const TrackShipment: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTracking = searchParams.get('tracking') || '';
  
  const [trackingNumber, setTrackingNumber] = useState(initialTracking);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    shipmentDetail: any;
    trackingTimeline: any[];
    otherDetail: any;
  } | null>(null);

  useEffect(() => {
    if (initialTracking) {
      handleTrack(initialTracking);
    }
  }, [initialTracking]);

  const handleTrack = async (trackingNum: string) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await trackShipment(trackingNum.trim());
      
      if (data.hasData) {
        setResult({
          shipmentDetail: data.shipmentDetail,
          trackingTimeline: data.trackingTimeline,
          otherDetail: data.otherDetail,
        });
      } else {
        setError('Shipment not found. Please check the tracking number.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;
    
    setSearchParams({ tracking: trackingNumber });
    await handleTrack(trackingNumber);
  };

  return (
    <div className={styles.trackShipment}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.iconWrapper}>
            <PackageSearch className={styles.headerIcon} />
          </div>
          <h1 className={styles.headerTitle}>Track Your Shipment</h1>
          <p className={styles.headerSubtitle}>
            Enter barcode or waybill number to track your package
          </p>
        </div>

        <div className={styles.formWrapper}>
          <div className={styles.formCard}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputContainer}>
                <div className={styles.inputWrapper}>
                  <Search className={styles.searchIcon} />
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="Enter barcode or waybill number"
                    className={styles.trackingInput}
                    disabled={loading}
                    required
                  />
                </div>
              </div>
              <div className={styles.buttonWrapper}>
                <button
                  type="submit"
                  disabled={loading || !trackingNumber.trim()}
                  className={styles.submitButton}
                >
                  {loading ? (
                    <>
                      <Loader2 className={styles.spinner} />
                      Submitting...
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {error && (
          <div className={styles.errorCard}>
            <div className={styles.errorContent}>
              <AlertCircle className={styles.errorIcon} />
              <p className={styles.errorMessage}>{error}</p>
            </div>
          </div>
        )}

        {loading && (
          <div className={styles.loadingContainer}>
            <div className={styles.loadingContent}>
              <Loader2 className={styles.loadingSpinner} />
              <span>Fetching shipment information...</span>
            </div>
          </div>
        )}

        {result && (
          <div className={styles.resultsContainer}>
            <TrackingResult
              shipment={result.shipmentDetail}
              timeline={result.trackingTimeline}
              otherDetail={result.otherDetail}
              trackingNumber={trackingNumber}
            />
          </div>
        )}
      </div>
    </div>
  );
};