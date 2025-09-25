export type tagType = {
  icon: "cart" | "hammer" | "trash-bin" | "bicycle" | "alert";
  name: string;
};

export type CardType = {
  title: string;
  category: tagType;
  description: string;
  budget: string;
  time: string;
};

export type JobCardType = {
  title: string;
  tag: tagType;
  customer: string;
  status: string;
  description?: string;
  budget: string;
  time: string;
};

export const categories: tagType[] = [
  {
    icon: "cart",
    name: "Shopping",
  },
  {
    icon: "hammer",
    name: "Handyman",
  },
  {
    icon: "bicycle",
    name: "Delivery",
  },
  {
    icon: "trash-bin",
    name: "Cleaning",
  },
];

export const jobList: JobCardType[] = [
  {
    title: "Grocery Shopping",
    tag: {
      name: "In Progress",
      icon: "cart",
    },
    customer: "Sarah Johnson",
    status: "Shopping in progress",
    budget: "$25",
    time: "Started 30 mins ago",
  },
  {
    title: "Fix Leaky Faucet",
    tag: {
      name: "In Progress",
      icon: "cart",
    },
    customer: "Gregory Hirsch",
    status: "Awaiting customer rating",
    budget: "$25",
    time: "Completed 2 hours ago",
  },
  {
    title: "Grocery Shopping",
    tag: {
      name: "In Progress",
      icon: "cart",
    },
    customer: "Sarah Johnson",
    status: "Awaiting customer rating",
    budget: "$25",
    time: "2 hours ago",
  },
];
