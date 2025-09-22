import { Ionicons } from "@expo/vector-icons";

export type CardType = {
  title: string;
  tag: {
    icon: "cart" | "hammer" | "trash-bin" | "bicycle";
    name: string;
  };
  description: string;
  price: string;
  time: string;
};

export type JobCardType = {
  title: string;
  tag: {
    icon: "cart" | "hammer" | "trash-bin" | "bicycle";
    name: string;
  };
  customer: string;
  status: string;
  price: string;
  time: string;
};

export const taskList: CardType[] = [
  {
    title: "Grocery Shopping",
    tag: {
      name: "Shopping",
      icon: "cart",
    },
    description:
      "Need someone to pick up groceries from Walmart. List provided. Should take about 1 hour.",
    price: "$25",
    time: "2 hours ago",
  },
  {
    title: "Fix leaky faucet",
    tag: {
      name: "Handyman",
      icon: "hammer",
    },
    description:
      "Kitchen faucet is dripping constantly. Need a quick fix today if possible.",
    price: "$60",
    time: "4 hours ago",
  },
  {
    title: "Package Delivery",
    tag: {
      name: "Delivery",
      icon: "bicycle",
    },
    description:
      "Deliver small package across town. Must have reliable transportation.",
    price: "$25",
    time: "2 hours ago",
  },
  {
    title: "Apartment Cleaning",
    tag: {
      name: "Cleaning",
      icon: "trash-bin",
    },
    description: "Come clean my apartment while I'm gone",
    price: "$35",
    time: "21 hours ago",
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
    price: "$25",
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
    price: "$25",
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
    price: "$25",
    time: "2 hours ago",
  },
];
