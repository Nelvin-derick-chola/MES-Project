// services/trackingService.ts

export interface TrackingEvent {
  t_id: string;
  status_timestamp: string;
  location: string;
  status_comment: string;
  status: string;
}

export interface OtherDetail {
  receiver_name: string;
  national_id: string;
  pod: string;
}

export interface TrackingResult {
  timeline: TrackingEvent[];
  otherDetail: OtherDetail | null;
}

export interface ShipmentDetail {
  barcode: string;
  waybill: string;
  receiver_name: string;
  weight: string;
  parcel_type_value: string;
  current_parcel_status: string;
  created_on: string;
  pod_datetime: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_add1: string;
  customer_add2: string;
  customer_city: string;
  customer_state: string;
  customer_country: string;
  add_line_1: string;
  add_line_2: string;
  city_name: string;
  state_name: string;
  country_name: string;
  driver_id: string;
  collection_center_name: string;
  delevery_center_name: string;
  pod: string;
  national_id: string;
  [key: string]: any;
}

// const BASE_URL = import.meta.env.DEV 
//   ? '/api/tracking'
//   : 'https://www.mercury.co.zm/mes/appcustomer';


/**
 * Fetch shipment details using barcode
 */

const BASE_URL = '/api/tracking'; //his line should be commented out when before running build

export const fetchShipmentByBarcode = async (barcode: string): Promise<ShipmentDetail | null> => {
  try {
    const url = `${BASE_URL}/getshipmentdetail?barcode=${barcode}`;
    console.log('Fetching:', url); // This should show /api/tracking/... not https://...
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.error_code === 508 && data.detail) {
      return data.detail;
    }
    return null;
  } catch (error) {
    console.error('Error fetching shipment:', error);
    return null;
  }
};

export const fetchTrackingByWaybill = async (waybill: string): Promise<TrackingResult> => {
  try {
    const url = `${BASE_URL}/getshipmenttrackingdetails/wbid/${waybill}`;
    console.log('Fetching:', url); // This should show /api/tracking/... not https://...
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.error_code === 508 && data.detail && typeof data.detail === 'object') {
      const timeline = Object.values(data.detail) as TrackingEvent[];
      timeline.sort((a, b) => 
        new Date(b.status_timestamp).getTime() - new Date(a.status_timestamp).getTime()
      );
      
      return {
        timeline,
        otherDetail: data.other_detail || null
      };
    }
    
    return { timeline: [], otherDetail: null };
  } catch (error) {
    console.error('Error fetching tracking:', error);
    return { timeline: [], otherDetail: null };
  }
};

/**
 * Extract barcode from tracking comment
 */
const extractBarcodeFromComment = (comment: string): string | null => {
  const match = comment.match(/parcel(\d+)/i);
  return match ? match[1] : null;
};

/**
 * Main tracking function - handles both barcode and waybill
 */
export const trackShipment = async (trackingNumber: string) => {
  const isBarcode = /^\d+$/.test(trackingNumber);
  let shipmentDetail: ShipmentDetail | null = null;
  let trackingResult: TrackingResult = { timeline: [], otherDetail: null };
  
  if (isBarcode) {
    shipmentDetail = await fetchShipmentByBarcode(trackingNumber);
    
    if (shipmentDetail?.waybill) {
      trackingResult = await fetchTrackingByWaybill(shipmentDetail.waybill);
    }
  } else {
    trackingResult = await fetchTrackingByWaybill(trackingNumber);
    
    for (const event of trackingResult.timeline) {
      const extractedBarcode = extractBarcodeFromComment(event.status_comment);
      if (extractedBarcode) {
        shipmentDetail = await fetchShipmentByBarcode(extractedBarcode);
        break;
      }
    }
  }
  
  return {
    shipmentDetail,
    trackingTimeline: trackingResult.timeline,
    otherDetail: trackingResult.otherDetail,
    hasData: trackingResult.timeline.length > 0 || shipmentDetail !== null,
  };
};