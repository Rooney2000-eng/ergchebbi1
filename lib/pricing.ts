import { offers } from '@/content/offers';

export function getOfferByKey(key: string) {
  return offers.find((offer) => offer.key === key) ?? offers[0];
}

export function estimateOfferPrice(offerKey: string, travelers: number) {
  const offer = getOfferByKey(offerKey);
  const safeTravelers = Math.max(1, travelers || 1);

  if (offer.pricing === 'perVehicle') {
    const vehicles = Math.max(1, Math.ceil(safeTravelers / 4));
    return offer.price * vehicles;
  }

  return offer.price * safeTravelers;
}
