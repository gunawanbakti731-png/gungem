import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { GameId, LearnerProfile, LevelId, StageId } from '../types/game';

export interface ProgressionSettings {
  requiredGamesLevel1: number;
  requiredGamesLevel2: number;
  requiredGamesLevel3: number;
  requiredGamesLevel4: number;
}

export const DEFAULT_PROGRESSION_SETTINGS: ProgressionSettings = {
  requiredGamesLevel1: 3,
  requiredGamesLevel2: 3,
  requiredGamesLevel3: 3,
  requiredGamesLevel4: 3,
};

export interface MissionProgressDoc {
  uid: string;
  gameId: GameId;
  missionTitle: string;
  levelId: LevelId;
  completedStages: StageId[];
  totalStages: number;
  completed: boolean;
  xp: number;
  shield: number;
  efficiency: number;
  updatedAt?: Date | null;
}

export interface LearnerResultSummary {
  uid: string;
  studentName: string;
  schoolClass: string;
  totalXp: number;
  completedMissionsCount: number;
  completedLevelsCount: number;
  highestUnlockedLevel: number;
  teacherNote?: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface AdminGrantDoc {
  uid: string;
  grantedBy: string;
  createdAt?: Date | null;
}

export interface LoadedCloudWorkspace {
  isAdmin: boolean;
  profile: LearnerProfile;
  teacherNote: string;
  missionsByGame: Partial<Record<GameId, MissionProgressDoc>>;
  progressionSettings: ProgressionSettings;
}

function clampString(value: string, maxLen: number, fallback: string): string {
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

function clampInt(value: number, min: number, max: number): number {
  const rounded = Math.round(Number.isFinite(value) ? value : min);
  return Math.max(min, Math.min(max, rounded));
}

function toDateOrNull(val: unknown): Date | null {
  if (val instanceof Timestamp) return val.toDate();
  return null;
}

export async function checkIsAdminUser(user: User): Promise<boolean> {
  if (
    user.emailVerified &&
    typeof user.email === 'string' &&
    user.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL
  ) {
    return true;
  }

  const adminPath = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, adminPath);
  }
}

export async function loadProgressionSettings(): Promise<ProgressionSettings> {
  const path = 'appSettings/progression';
  try {
    const snap = await getDoc(doc(db, 'appSettings', 'progression'));
    if (!snap.exists()) return DEFAULT_PROGRESSION_SETTINGS;
    const data = snap.data();
    return {
      requiredGamesLevel1: clampInt(Number(data.requiredGamesLevel1 ?? 3), 1, 6),
      requiredGamesLevel2: clampInt(Number(data.requiredGamesLevel2 ?? 3), 1, 6),
      requiredGamesLevel3: clampInt(Number(data.requiredGamesLevel3 ?? 3), 1, 5),
      requiredGamesLevel4: clampInt(Number(data.requiredGamesLevel4 ?? 3), 1, 7),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function ensureUserWorkspaceAndLoad(
  user: User,
  fallbackProfile: LearnerProfile,
): Promise<LoadedCloudWorkspace> {
  const uid = user.uid;
  const isAdmin = await checkIsAdminUser(user);
  const safeDisplayName = clampString(
    user.displayName || user.email?.split('@')[0] || 'Pengguna PPLG',
    80,
    'Pengguna PPLG',
  );
  const safeEmail = clampString(user.email || 'pengguna@pplg.id', 160, 'pengguna@pplg.id');

  const userPath = `users/${uid}`;
  let profile: LearnerProfile = {
    studentName: clampString(fallbackProfile.studentName || safeDisplayName, 80, safeDisplayName),
    schoolClass: clampString(fallbackProfile.schoolClass || 'X PPLG', 40, 'X PPLG'),
  };

  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        uid,
        displayName: safeDisplayName,
        studentName: profile.studentName,
        schoolClass: profile.schoolClass,
        role: isAdmin ? 'admin' : 'student',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const data = userSnap.data();
      profile = {
        studentName: clampString(String(data.studentName ?? safeDisplayName), 80, safeDisplayName),
        schoolClass: clampString(String(data.schoolClass ?? 'X PPLG'), 40, 'X PPLG'),
      };
      const nextRole = isAdmin ? 'admin' : data.role;
      if (isAdmin && data.role !== 'admin') {
        await updateDoc(userRef, {
          displayName: safeDisplayName,
          role: nextRole,
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }

  const privatePath = `users/${uid}/private/contact`;
  try {
    const contactRef = doc(db, 'users', uid, 'private', 'contact');
    const contactSnap = await getDoc(contactRef);
    if (!contactSnap.exists()) {
      await setDoc(contactRef, {
        uid,
        email: safeEmail,
        updatedAt: serverTimestamp(),
      });
    } else if (contactSnap.data().email !== safeEmail) {
      await updateDoc(contactRef, {
        email: safeEmail,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, privatePath);
  }

  let teacherNote = '';
  const summaryPath = `learnerProgress/${uid}`;
  try {
    const summarySnap = await getDoc(doc(db, 'learnerProgress', uid));
    if (summarySnap.exists()) {
      const data = summarySnap.data();
      if (typeof data.teacherNote === 'string') {
        teacherNote = data.teacherNote;
      }
      if (typeof data.studentName === 'string' && data.studentName.trim().length > 0) {
        profile = {
          studentName: clampString(data.studentName, 80, profile.studentName),
          schoolClass: clampString(String(data.schoolClass ?? profile.schoolClass), 40, profile.schoolClass),
        };
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, summaryPath);
  }

  const missionsByGame: Partial<Record<GameId, MissionProgressDoc>> = {};
  const missionsPath = `learnerProgress/${uid}/missions`;
  try {
    const missionsSnap = await getDocs(
      query(collection(db, 'learnerProgress', uid, 'missions'), limit(40)),
    );
    missionsSnap.forEach((docSnap) => {
      const data = docSnap.data();
      const gid = docSnap.id as GameId;
      const stages = Array.isArray(data.completedStages)
        ? data.completedStages
            .filter((n): n is StageId => typeof n === 'number' && n >= 1 && n <= 5)
            .slice(0, 5)
        : [];
      missionsByGame[gid] = {
        uid,
        gameId: gid,
        missionTitle: String(data.missionTitle ?? gid),
        levelId: clampInt(Number(data.levelId ?? 1), 1, 5) as LevelId,
        completedStages: stages,
        totalStages: clampInt(Number(data.totalStages ?? 5), 1, 5),
        completed: Boolean(data.completed),
        xp: clampInt(Number(data.xp ?? 0), 0, 100000),
        shield: clampInt(Number(data.shield ?? 5), 0, 10),
        efficiency: clampInt(Number(data.efficiency ?? 80), 0, 100),
        updatedAt: toDateOrNull(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, missionsPath);
  }

  const progressionSettings = await loadProgressionSettings();

  return {
    isAdmin,
    profile,
    teacherNote,
    missionsByGame,
    progressionSettings,
  };
}

export interface SummaryMetricsInput {
  studentName: string;
  schoolClass: string;
  totalXp: number;
  completedMissionsCount: number;
  completedLevelsCount: number;
  highestUnlockedLevel: number;
}

export interface MissionSyncInput {
  gameId: GameId;
  missionTitle: string;
  levelId: LevelId;
  completedStages: StageId[];
  totalStages: number;
  completed: boolean;
  xp: number;
  shield: number;
  efficiency: number;
}

export async function syncSummaryToFirestore(
  uid: string,
  summary: SummaryMetricsInput,
): Promise<void> {
  const safeName = clampString(summary.studentName, 80, 'Peserta Didik PPLG');
  const safeClass = clampString(summary.schoolClass, 40, 'X PPLG');
  const summaryRef = doc(db, 'learnerProgress', uid);
  const userRef = doc(db, 'users', uid);

  try {
    const [summarySnap, userSnap] = await Promise.all([getDoc(summaryRef), getDoc(userRef)]);
    const batch = writeBatch(db);

    if (userSnap.exists()) {
      batch.update(userRef, {
        studentName: safeName,
        schoolClass: safeClass,
        updatedAt: serverTimestamp(),
      });
    }

    const metricsPayload = {
      studentName: safeName,
      schoolClass: safeClass,
      totalXp: clampInt(summary.totalXp, 0, 1000000),
      completedMissionsCount: clampInt(summary.completedMissionsCount, 0, 30),
      completedLevelsCount: clampInt(summary.completedLevelsCount, 0, 5),
      highestUnlockedLevel: clampInt(summary.highestUnlockedLevel, 1, 5),
      updatedAt: serverTimestamp(),
    };

    if (summarySnap.exists()) {
      batch.update(summaryRef, metricsPayload);
    } else {
      batch.set(summaryRef, {
        uid,
        ...metricsPayload,
        createdAt: serverTimestamp(),
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `learnerProgress/${uid}`);
  }
}

export async function syncMissionAndSummaryToFirestore(
  uid: string,
  mission: MissionSyncInput,
  summary: SummaryMetricsInput,
): Promise<void> {
  const safeName = clampString(summary.studentName, 80, 'Peserta Didik PPLG');
  const safeClass = clampString(summary.schoolClass, 40, 'X PPLG');
  const safeTitle = clampString(mission.missionTitle, 160, mission.gameId);

  const summaryRef = doc(db, 'learnerProgress', uid);
  const missionRef = doc(db, 'learnerProgress', uid, 'missions', mission.gameId);

  try {
    const [summarySnap, missionSnap] = await Promise.all([getDoc(summaryRef), getDoc(missionRef)]);
    const batch = writeBatch(db);

    const summaryMetrics = {
      studentName: safeName,
      schoolClass: safeClass,
      totalXp: clampInt(summary.totalXp, 0, 1000000),
      completedMissionsCount: clampInt(summary.completedMissionsCount, 0, 30),
      completedLevelsCount: clampInt(summary.completedLevelsCount, 0, 5),
      highestUnlockedLevel: clampInt(summary.highestUnlockedLevel, 1, 5),
      updatedAt: serverTimestamp(),
    };

    if (summarySnap.exists()) {
      batch.update(summaryRef, summaryMetrics);
    } else {
      batch.set(summaryRef, {
        uid,
        ...summaryMetrics,
        createdAt: serverTimestamp(),
      });
    }

    const missionFields = {
      missionTitle: safeTitle,
      levelId: clampInt(mission.levelId, 1, 5),
      completedStages: mission.completedStages.slice(0, 5),
      totalStages: clampInt(mission.totalStages, 1, 5),
      completed: Boolean(mission.completed),
      xp: clampInt(mission.xp, 0, 100000),
      shield: clampInt(mission.shield, 0, 10),
      efficiency: clampInt(mission.efficiency, 0, 100),
      updatedAt: serverTimestamp(),
    };

    if (missionSnap.exists()) {
      batch.update(missionRef, missionFields);
    } else {
      batch.set(missionRef, {
        uid,
        gameId: mission.gameId,
        ...missionFields,
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `learnerProgress/${uid}/missions/${mission.gameId}`,
    );
  }
}

export async function fetchAllLearnerResults(): Promise<LearnerResultSummary[]> {
  const path = 'learnerProgress';
  try {
    const snap = await getDocs(
      query(collection(db, 'learnerProgress'), orderBy('totalXp', 'desc'), limit(150)),
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: String(data.uid ?? d.id),
        studentName: String(data.studentName ?? 'Peserta Didik'),
        schoolClass: String(data.schoolClass ?? '-'),
        totalXp: Number(data.totalXp ?? 0),
        completedMissionsCount: Number(data.completedMissionsCount ?? 0),
        completedLevelsCount: Number(data.completedLevelsCount ?? 0),
        highestUnlockedLevel: Number(data.highestUnlockedLevel ?? 1),
        teacherNote: typeof data.teacherNote === 'string' ? data.teacherNote : '',
        createdAt: toDateOrNull(data.createdAt),
        updatedAt: toDateOrNull(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchStudentMissions(studentUid: string): Promise<MissionProgressDoc[]> {
  const path = `learnerProgress/${studentUid}/missions`;
  try {
    const snap = await getDocs(
      query(collection(db, 'learnerProgress', studentUid, 'missions'), limit(40)),
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: studentUid,
        gameId: d.id as GameId,
        missionTitle: String(data.missionTitle ?? d.id),
        levelId: clampInt(Number(data.levelId ?? 1), 1, 5) as LevelId,
        completedStages: Array.isArray(data.completedStages)
          ? data.completedStages.filter((n): n is StageId => typeof n === 'number' && n >= 1 && n <= 5)
          : [],
        totalStages: clampInt(Number(data.totalStages ?? 5), 1, 5),
        completed: Boolean(data.completed),
        xp: Number(data.xp ?? 0),
        shield: Number(data.shield ?? 0),
        efficiency: Number(data.efficiency ?? 0),
        updatedAt: toDateOrNull(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveTeacherNote(studentUid: string, note: string): Promise<void> {
  const path = `learnerProgress/${studentUid}`;
  try {
    await updateDoc(doc(db, 'learnerProgress', studentUid), {
      teacherNote: note.trim().slice(0, 300),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteLearnerResult(studentUid: string): Promise<void> {
  const path = `learnerProgress/${studentUid}`;
  try {
    const missionsSnap = await getDocs(
      query(collection(db, 'learnerProgress', studentUid, 'missions'), limit(50)),
    );
    const batch = writeBatch(db);
    missionsSnap.forEach((docSnap) => {
      batch.delete(docSnap.ref);
    });
    batch.delete(doc(db, 'learnerProgress', studentUid));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveProgressionSettings(
  settings: ProgressionSettings,
  adminUid: string,
): Promise<ProgressionSettings> {
  const path = 'appSettings/progression';
  const payload = {
    requiredGamesLevel1: clampInt(settings.requiredGamesLevel1, 1, 6),
    requiredGamesLevel2: clampInt(settings.requiredGamesLevel2, 1, 6),
    requiredGamesLevel3: clampInt(settings.requiredGamesLevel3, 1, 5),
    requiredGamesLevel4: clampInt(settings.requiredGamesLevel4, 1, 7),
    updatedBy: adminUid,
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, 'appSettings', 'progression');
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, payload);
    }
    return {
      requiredGamesLevel1: payload.requiredGamesLevel1,
      requiredGamesLevel2: payload.requiredGamesLevel2,
      requiredGamesLevel3: payload.requiredGamesLevel3,
      requiredGamesLevel4: payload.requiredGamesLevel4,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAdminGrants(): Promise<AdminGrantDoc[]> {
  const path = 'admins';
  try {
    const snap = await getDocs(query(collection(db, 'admins'), limit(50)));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: String(data.uid ?? d.id),
        grantedBy: String(data.grantedBy ?? ''),
        createdAt: toDateOrNull(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function grantAdminAccess(targetUid: string, adminUid: string): Promise<void> {
  const cleanUid = targetUid.trim();
  const path = `admins/${cleanUid}`;
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      uid: cleanUid,
      grantedBy: adminUid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function revokeAdminAccess(targetUid: string): Promise<void> {
  const cleanUid = targetUid.trim();
  const path = `admins/${cleanUid}`;
  try {
    await deleteDoc(doc(db, 'admins', cleanUid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
