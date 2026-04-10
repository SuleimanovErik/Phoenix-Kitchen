import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "../../../utils/firebase/firebase-config";

export const subscribeUsers = (cb) =>
  onSnapshot(collection(db, "users"), (snap) => {
    cb(
      snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))
    );
  });

export const deleteUser = (id) =>
  deleteDoc(doc(db, "users", id));
