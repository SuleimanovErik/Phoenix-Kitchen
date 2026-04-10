import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../../utils/firebase/firebase-config";

const COLLECTION = "couriers";

/**
 * 🔄 Realtime подписка на курьеров
 */
export const subscribeCouriers = (callback) => {
  return onSnapshot(collection(db, COLLECTION), (snapshot) => {
    const couriers = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(couriers);
  });
};

/**
 * ➕ Добавить курьера
 */
export const addCourier = async ({ name, experience, rating }) => {
  return addDoc(collection(db, COLLECTION), {
    name,
    experience,
    rating: Number(rating),
    isAvailable: false,
    reviewsCount: 0,
    vehicle: "bike",
    avatar: "",
    createdAt: serverTimestamp(),
  });
};

/**
 * ❌ Удалить курьера
 */
export const deleteCourier = (id) => {
  return deleteDoc(doc(db, COLLECTION, id));
};

/**
 * ✏️ Обновить данные курьера
 */
export const updateCourier = (id, data) => {
  return updateDoc(doc(db, COLLECTION, id), data);
};

/**
 * 🔁 Переключить доступность
 */
export const toggleCourierAvailability = (id, current) => {
  return updateDoc(doc(db, COLLECTION, id), {
    isAvailable: !current,
  });
};
