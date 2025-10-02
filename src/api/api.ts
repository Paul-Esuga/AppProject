import axios from "axios";
import type { LoginType, taskT } from "../static/store";
import { JobCardType } from "../static/taskList";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { dataTagErrorSymbol } from "@tanstack/react-query";
import api from "./apiSecure";

const storeData = async (value: string) => {
  try {
    await AsyncStorage.setItem("token", value);
    const tok = await AsyncStorage.getItem("token");
    return true;
  } catch (e) {
    throw e;
    console.log(e);
  }
};

const getData = async () => {
  try {
    const value = await AsyncStorage.getItem("token");
    if (value !== null) {
      return value;
    }
  } catch (e) {
    throw e;
    console.log(e);
  }
};

export const fetchTasks = async () => {
  try {
    const token = await AsyncStorage.getItem("token");
    const res = await api.get("http://192.168.208.111:3000/api/tasks");
    return res;
  } catch (err) {
    console.error(err);
  }
};

export const postTasks = async (val: taskT) => {
  try {
    const res = await api.post("http://192.168.208.111:3000/api/tasks", {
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
    const res = await api.get("http://192.168.208.111:3000/api/jobs");
    // console.log(res);
    return res;
  } catch (err) {
    console.error(err);
  }
};

export const addToJobs = async (val: JobCardType) => {
  try {
    const res = await api.post("http://192.168.208.111:3000/api/jobs", {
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

export const login = async ({ email, password }: LoginType) => {
  try {
    // console.log("no");
    const res = await axios.post("http://192.168.208.111:3000/auth/login", {
      email,
      password,
    });
    // console.log("correct");
    // console.log(res.data.token);
    if (res.status < 400) {
      await storeData(res.data.token);
      return true;
    } else {
      console.log(res.data.message);
      return false;
    }
  } catch (err) {
    throw err;
  }
};
