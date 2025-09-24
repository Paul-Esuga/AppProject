import { Ionicons } from "@expo/vector-icons";
import { useNewTaskStore } from "./store";

// const {
//   title,
//   setTitle,
//   category,
//   setCategory,
//   categoryId,
//   setCategoryId,
//   showCategory,
//   setShowCategory,
//   description,
//   setDescription,
//   budget,
//   setBudget,
// } = useNewTaskStore();

export type tagType = {
  icon: "cart" | "hammer" | "trash-bin" | "bicycle";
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
  price: string;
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

export const taskList: CardType[] = [
  {
    title: "Grocery Shopping",
    category: categories[0],
    description:
      "Need someone to pick up groceries from Walmart. List provided. Should take about 1 hour.",
    budget: "$25",
    time: "2 hours ago",
  },
  {
    title: "Fix leaky faucet",
    category: categories[1],
    description:
      "Kitchen faucet is dripping constantly. Need a quick fix today if possible.",
    budget: "$60",
    time: "4 hours ago",
  },
  {
    title: "Package Delivery",
    category: categories[2],
    description:
      "Deliver small package across town. Must have reliable transportation.",
    budget: "$25",
    time: "2 hours ago",
  },
  {
    title: "Apartment Cleaning",
    category: categories[3],
    description: "Come clean my apartment while I'm gone",
    budget: "$35",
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
