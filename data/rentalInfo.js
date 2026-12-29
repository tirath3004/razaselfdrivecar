import { getVehiclePrice, getVehiclesByType } from './vehicles';

const minimumCarPrice = Math.min(...getVehiclesByType('car').map(getVehiclePrice));
const minimumBikePrice = Math.min(...getVehiclesByType('bike').map(getVehiclePrice));

export const rentalFAQs = [
  {
    q: 'What is the starting rental price per day?',
    a: `The current catalog starts at ₹${minimumCarPrice.toLocaleString('en-IN')}/day for cars and ₹${minimumBikePrice.toLocaleString('en-IN')}/day for bikes. The price table shows each vehicle’s displayed starting rate. Monthly rentals are available by quote; contact us for the rate for your dates.`,
  },
  {
    q: 'Which documents are required to rent a vehicle?',
    a: 'Aadhaar card and driving licence are required. Share these requirements with the person booking, and confirm any additional document needs for your specific booking before pickup.',
  },
  {
    q: 'Is a deposit required for online booking?',
    a: 'No deposit is required for online booking.',
  },
  {
    q: 'Can I get a rental vehicle at Dabolim or Mopa airport?',
    a: 'Yes. Airport pickup or delivery is available at both Dabolim and Mopa. Contact us with your arrival time, vehicle preference, and destination to coordinate the handover and confirm any delivery details.',
  },
  {
    q: 'Do I need to refill fuel before returning the vehicle?',
    a: 'No fuel top-up is required when you return the car or bike. This covers the return top-up requirement; contact us if you need to confirm the fuel level at handover.',
  },
  {
    q: 'Is there a kilometre limit?',
    a: 'There is no separate kilometre cap; rentals are charged by the day. The catalog displays daily starting rates, and you can contact us to confirm the total price for your vehicle and dates.',
  },
  {
    q: 'What is the minimum age to rent a car?',
    a: 'The renter must meet Indian legal age and driving-licence requirements. A driving licence is required; contact us before booking if you need to confirm eligibility for your specific situation.',
  },
  {
    q: 'What is the cancellation policy?',
    a: 'Please confirm cancellation and refund terms for your specific booking before you confirm. A fixed cancellation schedule is not published on this site, so contact us for the applicable terms.',
  },
  {
    q: 'Are monthly car rentals available in Goa?',
    a: 'Monthly rentals are available by quote. Daily starting rates are published in the vehicle catalog, but monthly pricing depends on the selected vehicle and dates; contact us for a quote.',
  },
];
