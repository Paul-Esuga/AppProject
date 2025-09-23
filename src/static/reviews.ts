export type reviewType = {
  name: string;
  rating: number;
  description: string;
};

const reviews: reviewType[] = [
  {
    name: "Sarah M.",
    rating: 5,
    description: "Quick and professional! Fixed my faucet in no time.",
  },
  {
    name: "Mike R.",
    rating: 5,
    description: "Great communication and delivered everything on time",
  },
  {
    name: "Steve H.",
    rating: 4,
    description: "Very reliable. Could be cleaner",
  },
  {
    name: "Bobby F.",
    rating: 4.5,
    description: "Near Perfect job!",
  },
];

export default reviews;
