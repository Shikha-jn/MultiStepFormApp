import { doc, getDoc, setDoc } from "firebase/firestore";
import { Alert } from "react-native";
import { db } from "../firebaseConfig";
import { ProgressRecord } from "../types";

// ─── Configuration ───

const TIMEOUT_MS = 8000;
const USER_ID = "user_001";

// ─── Helper ───
async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeout = TIMEOUT_MS,
): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    return response;
  } finally {
    clearTimeout(id);
  }
}

// ─── API Calls ───

/**
 * POST /progress — save user progress
 */

export async function apiSaveProgress(record: ProgressRecord): Promise<void> {
  try {
    await setDoc(doc(db, "progress", USER_ID), record);
    console.log("Progress saved to Firebase");
    Alert.alert("Firebase", "Progress saved successfully!");
  } catch (error) {
    console.error("Firebase save error:", error);
    Alert.alert("Firebase Error", String(error));
    throw error; // Store will catch this and log warning
  }
}

/**
 * GET /progress — retrieve saved progress
 */

export async function apiGetProgress(): Promise<ProgressRecord | null> {
  try {
    const docSnap = await getDoc(doc(db, "progress", USER_ID));
    if (docSnap.exists()) {
      console.log("Progress loaded from Firebase");
      return docSnap.data() as ProgressRecord;
    }
    return null; // No record yet — store will skip restoring
  } catch (error) {
    console.error("Firebase fetch error:", error);
    throw error; // Store will fall back to AsyncStorage
  }
}
