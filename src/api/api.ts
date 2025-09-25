import axios from "axios";
import type { taskT } from "../static/store";
import { JobCardType } from "../static/taskList";

export const fetchTasks = async () => {
  try {
    const res = await axios.get("http://192.168.208.111:3000/api/tasks");
    // console.log(res);
    return res;
  } catch (err) {
    console.error(err);
  }
};

export const postTasks = async (val: taskT) => {
  try {
    const res = await axios.post("http://192.168.208.111:3000/api/tasks", {
      title: val.title,
      category: val.category,
      description: val.description,
      budget: val.budget,
    });
    // console.log(res);
    return res;
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const fetchJobs = async () => {
  try {
    const res = await axios.get("http://192.168.208.111:3000/api/jobs");
    // console.log(res);
    return res;
  } catch (err) {
    console.error(err);
  }
};

export const addToJobs = async (val: JobCardType) => {
  try {
    const res = await axios.post("http://192.168.208.111:3000/api/jobs", {
      title: val.title,
      tag: {
        icon: val.tag.icon,
        name: val.tag.name,
      },
      customer: val.customer,
      description: val.description,
      budget: val.budget,
    });
    // console.log(res);
    return res;
  } catch (err) {
    console.error(err);
    throw err;
  }
};
