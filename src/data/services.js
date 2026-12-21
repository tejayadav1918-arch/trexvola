import { Plane, Ship, Truck, FileCheck2, Warehouse, PackageCheck, FileText } from 'lucide-react';
import { images } from './images';

export const services = [
  {
    id: 'air-freight',
    icon: Plane,
    title: 'Air Freight Forwarding',
    footerLabel: 'Air Freight',
    short:
      'Coordinated air cargo solutions for time-sensitive shipments across domestic and international destinations.',
    description:
      'Provide coordinated air cargo forwarding solutions for businesses that require efficient transportation of goods across domestic and international destinations. We help plan the shipment, align documentation and keep you informed at each stage.',
    features: [
      'Air cargo coordination',
      'Shipment planning',
      'Cargo documentation assistance',
      'Freight coordination',
      'Destination coordination',
    ],
    benefits: [
      'Suited to urgent and time-sensitive cargo',
      'Clear planning before the shipment moves',
      'Single point of contact for updates',
    ],
    image: images.air,
    imageAlt: 'Cargo aircraft being prepared for air freight shipment',
  },
  {
    id: 'sea-freight',
    icon: Ship,
    title: 'Sea / Ocean Freight Forwarding',
    footerLabel: 'Sea Freight',
    short:
      'Ocean freight coordination for businesses moving cargo through international shipping routes.',
    description:
      'Provide ocean freight forwarding coordination for businesses moving cargo through international shipping routes. From container arrangements to port coordination, we help structure shipments that suit your cargo volume and schedule.',
    features: [
      'Sea freight coordination',
      'Container shipping arrangements',
      'FCL and LCL coordination',
      'Shipping documentation assistance',
      'Port coordination',
    ],
    benefits: [
      'Cost-conscious option for larger volumes',
      'Flexible full and shared container options',
      'Documentation guidance throughout',
    ],
    image: images.sea,
    imageAlt: 'Container ship at sea carrying ocean freight',
  },
  {
    id: 'road-transport',
    icon: Truck,
    title: 'Road Transport & Trucking',
    footerLabel: 'Road Transport',
    short:
      'Road transportation coordination for domestic cargo movement and business logistics needs.',
    description:
      'Provide road transportation coordination for domestic cargo movement and business logistics requirements. We help match your cargo with suitable vehicles and plan pickup, route and delivery.',
    features: [
      'Full truckload coordination',
      'Part truckload coordination',
      'Cargo transportation planning',
      'Pickup and delivery coordination',
      'Route planning assistance',
    ],
    benefits: [
      'Flexible options for different load sizes',
      'Practical planning for domestic routes',
      'Coordinated pickup and delivery',
    ],
    image: images.road,
    imageAlt: 'Trucks on a highway for domestic cargo transportation',
  },
  
  {
    id: 'warehousing',
    icon: Warehouse,
    title: 'Warehousing & Distribution',
    footerLabel: 'Warehousing',
    short:
      'Storage and distribution coordination to help businesses manage their logistics requirements.',
    description:
      'Support cargo storage and distribution coordination to help businesses manage their logistics requirements. We help arrange storage and plan how goods are dispatched onward.',
    features: [
      'Storage coordination',
      'Cargo handling arrangements',
      'Inventory coordination',
      'Distribution planning',
      'Dispatch coordination',
    ],
    benefits: [
      'Bridges gaps between shipments',
      'Organised dispatch planning',
      'Scalable to changing requirements',
    ],
    image: images.warehouse,
    imageAlt: 'Warehouse interior with racked cargo for storage and distribution',
  },
  {
    id: 'door-to-door',
    icon: PackageCheck,
    title: 'Door-to-Door Cargo Services',
    footerLabel: 'Door-to-Door Cargo',
    short:
      'Coordinated cargo movement from the collection point to the destination.',
    description:
      'Provide coordinated cargo movement from the collection point to the destination through suitable transportation arrangements, with clear communication from pickup to delivery.',
    features: [
      'Pickup coordination',
      'Transportation planning',
      'Shipment coordination',
      'Destination delivery coordination',
      'Customer communication',
    ],
    benefits: [
      'One coordinated flow from origin to destination',
      'Less effort managing multiple parties',
      'Regular communication with you',
    ],
    image: images.door,
    imageAlt: 'Delivery of packaged cargo from collection point to destination',
  },
  
];

export const footerServices = services
  .filter((s) => s.id !== 'documentation')
  .map((s) => ({ label: s.footerLabel, id: s.id }));
