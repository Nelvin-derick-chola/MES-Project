import React, { useState } from 'react';
import styles from './TrackingResult.module.css';

interface TrackingEvent {
  t_id: string;
  status_timestamp: string;
  location: string;
  status_comment: string;
  status: string;
}

interface OtherDetail {
  receiver_name: string;
  national_id: string;
  pod: string;
}

interface TrackingResultProps {
  shipment: any;
  timeline: TrackingEvent[];
  otherDetail?: OtherDetail | null;
  trackingNumber: string;
}

export const TrackingResult: React.FC<TrackingResultProps> = ({ 
  shipment, 
  timeline, 
  otherDetail = null,
  trackingNumber 
}) => {
  const [podImageError, setPodImageError] = useState(false);
  const [showFullImage, setShowFullImage] = useState(false);

  const formatDate = (dateStr: string) => {
    if (!dateStr || dateStr === '0000-00-00 00:00:00') return 'N/A';
    return new Date(dateStr).toLocaleString();
  };

  // timeline is  sorted with newest first
  const latestStatus = timeline[0];
  const isDelivered = latestStatus?.status_comment?.toLowerCase().includes('delivered') || 
                      shipment?.current_parcel_status?.toLowerCase().includes('delivered');

  // Helper functions
  const getSenderName = () => shipment?.customer_name || 'N/A';
  const getSenderAddress = () => {
    const parts = [shipment?.customer_add1, shipment?.customer_add2, shipment?.customer_city].filter(Boolean);
    return parts.length > 0 ? parts.join(', ') : 'N/A';
  };
  const getSenderPhone = () => shipment?.customer_phone || 'N/A';
  const getCollectionCenter = () => shipment?.collection_center_name || 'N/A';

  const getReceiverName = () => {
    if (otherDetail?.receiver_name && otherDetail.receiver_name !== '') {
      return otherDetail.receiver_name;
    }
    return shipment?.receiver_name || shipment?.consignee_name || 'N/A';
  };

  const getReceiverAddress = () => {
    const parts = [shipment?.add_line_1, shipment?.add_line_2, shipment?.city_name].filter(Boolean);
    return parts.length > 0 ? parts.join(', ') : 'N/A';
  };
  
  const getReceiverPhone = () => shipment?.parcel_phone_no || 'N/A';
  const getDeliveryCenter = () => shipment?.delevery_center_name || 'N/A';

  const getNationalId = () => {
    if (otherDetail?.national_id && otherDetail.national_id !== '') {
      return otherDetail.national_id;
    }
    return shipment?.national_id || 'N/A';
  };

  const getPodImageUrl = () => {
    let podPath = '';
    
    if (otherDetail?.pod && otherDetail.pod !== '') {
      podPath = otherDetail.pod;
    } 
    else if (shipment?.pod && shipment.pod !== '') {
      podPath = shipment.pod;
    }
    
    if (podPath) {
      if (podPath.includes('http')) {
        const match = podPath.match(/\/([^\/]+\.jpg)$/);
        if (match) {
          podPath = match[1];
        }
      }
      
      let cleanPod = podPath.trim();
      cleanPod = cleanPod.replace(/\s+\./g, '.');
      cleanPod = cleanPod.replace(/\/\//g, '/');
      
      return `/mes/public/images/pod/${encodeURIComponent(cleanPod)}`;
    }
    
    return null;
  };

  const podImageUrl = getPodImageUrl();

  // Get unique major statuses for timeline (from the timeline events)
  const getMajorStatuses = () => {
    const majorStatuses: TrackingEvent[] = [];
    const seen = new Set<string>();
    
    // Define major status keywords in order of importance
    const majorKeywords = [
      'Drop Off Booked', 'Waybill Generated', 'Collection Booked',
      'Invoice created', 'Invoice Created',
      'Dispatched',
      'Received at', 'Recieved at',
      'In transit', 'Intransit',
      'assigned to driver',
      'DELIVERED', 'Delivered'
    ];
    
    // Go through timeline events
    for (const event of timeline) {
      const comment = event.status_comment;
      let isMajor = false;
      
      for (const keyword of majorKeywords) {
        if (comment.toLowerCase().includes(keyword.toLowerCase())) {
          isMajor = true;
          break;
        }
      }
      
      if (isMajor) {
        // Create a simplified version for display
        let displayText = comment;
        if (comment.toLowerCase().includes('invoice')) displayText = 'Invoice Created';
        else if (comment.toLowerCase().includes('dispatched')) displayText = 'Dispatched';
        else if (comment.toLowerCase().includes('received')) displayText = 'Received';
        else if (comment.toLowerCase().includes('transit')) displayText = 'In Transit';
        else if (comment.toLowerCase().includes('assigned')) displayText = 'Assigned to Driver';
        else if (comment.toLowerCase().includes('delivered')) displayText = 'Delivered';
        else if (comment.toLowerCase().includes('booked')) displayText = 'Shipment Booked';
        else if (comment.toLowerCase().includes('generated')) displayText = 'Waybill Generated';
        
        if (!seen.has(displayText)) {
          seen.add(displayText);
          majorStatuses.push({ ...event, status_comment: displayText });
        }
      }
    }
    
    // Sort by date (oldest first for timeline display)
    return majorStatuses.sort((a, b) => 
      new Date(a.status_timestamp).getTime() - new Date(b.status_timestamp).getTime()
    );
  };

  const timelineSteps = getMajorStatuses();
  const currentStepIndex = timelineSteps.length - 1;

  return (
    <div className={styles.trackingResult}>
      {/* Search Summary Bar */}
      <div className={styles.searchSummary}>
        <div className={styles.searchItem}>
          <span className={styles.searchLabel}>Waybill:</span>
          <span className={styles.searchValue}>{trackingNumber}</span>
        </div>
        <div className={styles.searchItem}>
          <span className={styles.searchLabel}>Barcode:</span>
          <span className={styles.searchValue}>{shipment?.barcode || trackingNumber}</span>
        </div>
        <div className={styles.searchItem}>
          <span className={`${styles.statusBadge} ${isDelivered ? styles.delivered : styles.intransit}`}>
            {isDelivered ? '✓ Delivered' : '● In Transit'}
          </span>
        </div>
      </div>

      {/* Parcel Details */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3>📦 Parcel Details</h3>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.parcelDetails}>
            <div className={styles.detailSection}>
              <h4>From</h4>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Name:</span>
                <span className={styles.detailValue}>{getSenderName()}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Address:</span>
                <span className={styles.detailValue}>{getSenderAddress()}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Phone:</span>
                <span className={styles.detailValue}>{getSenderPhone()}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Collection Center:</span>
                <span className={styles.detailValue}>{getCollectionCenter()}</span>
              </div>
            </div>

            <div className={styles.detailSection}>
              <h4>To</h4>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Name:</span>
                <span className={styles.detailValue}>{getReceiverName()}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Address:</span>
                <span className={styles.detailValue}>{getReceiverAddress()}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Phone:</span>
                <span className={styles.detailValue}>{getReceiverPhone()}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Delivery Center:</span>
                <span className={styles.detailValue}>{getDeliveryCenter()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Steps - Shows simplified major statuses */}
      {timelineSteps.length > 0 && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>📋 Timeline</h3>
          </div>
          <div className={styles.cardBody}>
            <div className={styles.timelineHorizontal}>
              {timelineSteps.map((step, index) => {
                const isCurrent = index === currentStepIndex;
                const isLast = index === timelineSteps.length - 1;
                
                return (
                  <div key={step.t_id || index} className={styles.timelineStep}>
                    <div className={styles.timelineStepIndicator}>
                      <div className={`${styles.timelineStepDot} ${isCurrent ? styles.current : styles.completed}`}>
                        {isCurrent && '✓'}
                      </div>
                      {!isLast && <div className={`${styles.timelineStepLine} ${!isCurrent ? styles.lineCompleted : ''}`} />}
                    </div>
                    <div className={`${styles.timelineStepLabel} ${isCurrent ? styles.current : styles.completed}`}>
                      {step.status_comment}
                    </div>
                    
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tracking History Table - Shows ALL detailed events */}
      {timeline.length > 0 && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>📊 Tracking History</h3>
          </div>
          <div className={styles.cardBody}>
            <div className={styles.trackingTableWrapper}>
              <table className={styles.trackingTable}>
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>City</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {timeline.map((event, index) => (
                    <tr key={event.t_id || index}>
                      <td>{formatDate(event.status_timestamp)}</td>
                      <td>📍 {event.location}</td>
                      <td className={event.status_comment.toLowerCase().includes('delivered') ? styles.statusDelivered : ''}>
                        {event.status_comment}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Receiver & POD Section */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3>📋 Receiver & POD</h3>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.infoTableWrapper}>
            <table className={styles.infoTable}>
              <thead>
                <tr>
                  <th>Receiver name</th>
                  <th>National id</th>
                  <th>POD</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{getReceiverName()}</td>
                  <td>{getNationalId()}</td>
                  <td>
                    {podImageUrl && !podImageError ? (
                      <div className={styles.podImageContainer}>
                        <img 
                          src={podImageUrl}
                          alt="Proof of Delivery Signature"
                          className={styles.podImage}
                          onError={() => setPodImageError(true)}
                          onClick={() => setShowFullImage(true)}
                        />
                        <button 
                          className={styles.podZoomButton}
                          onClick={() => setShowFullImage(true)}
                        >
                          🔍 Click to enlarge
                        </button>
                      </div>
                    ) : (
                      <span className={styles.noPod}>No POD available</span>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Full Screen Image Modal */}
      {showFullImage && podImageUrl && !podImageError && (
        <div className={styles.modal} onClick={() => setShowFullImage(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setShowFullImage(false)}>×</button>
            <img 
              src={podImageUrl}
              alt="Proof of Delivery Signature - Full Size"
              className={styles.modalImage}
            />
          </div>
        </div>
      )}
    </div>
  );
};