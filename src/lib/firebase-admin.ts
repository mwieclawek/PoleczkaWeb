import { getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

const app: App = getApps().length ? getApps()[0] : initializeApp();

export const adminDb: Firestore = getFirestore(app);
export { app as adminApp };
