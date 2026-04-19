// Demo auth (localStorage). Admin: beshoy / 672007
export type Role = "user" | "admin";
export type PropertyType = "apartment" | "villa" | "shop" | "office" | "factory" | "other";

export type Profile = {
  nationalId?: string;
  meterHolder?: string;
  propertyType?: PropertyType;
  area?: number; // m²
  occupants?: number;
  region?: string;
  idealKwh?: number; // الاستهلاك المثالي العادل/شهر
  completed?: boolean;
};

export type Session = {
  username: string;
  role: Role;
  name: string;
  profile?: Profile;
} | null;

type StoredUser = {
  username: string;
  password: string;
  name: string;
  role: Role;
  profile?: Profile;
};

const KEY = "wattwise.session";
const USERS_KEY = "wattwise.users";

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getSession(): Session {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(s: Session) {
  if (s) localStorage.setItem(KEY, JSON.stringify(s));
}

export function login(username: string, password: string): Session {
  if (username === "beshoy" && password === "672007") {
    const s: Session = { username, role: "admin", name: "بيشوي - مدير النظام" };
    saveSession(s);
    return s;
  }
  const users = readUsers();
  const u = users.find(
    (x) => x.username.toLowerCase() === username.toLowerCase() && x.password === password,
  );
  if (!u) return null;
  const s: Session = { username: u.username, role: u.role, name: u.name, profile: u.profile };
  saveSession(s);
  return s;
}

export function signup(
  name: string,
  username: string,
  password: string,
  nationalId: string,
  meterHolder: string,
): { session: Session; error?: string } {
  if (username.toLowerCase() === "beshoy") {
    return { session: null, error: "اسم المستخدم محجوز" };
  }
  if (!/^\d{14}$/.test(nationalId)) {
    return { session: null, error: "الرقم القومي لازم يكون 14 رقم" };
  }
  const users = readUsers();
  if (users.some((x) => x.username.toLowerCase() === username.toLowerCase())) {
    return { session: null, error: "اسم المستخدم مستخدم بالفعل" };
  }
  const profile: Profile = { nationalId, meterHolder, completed: false };
  const newUser: StoredUser = { username, password, name, role: "user", profile };
  users.push(newUser);
  writeUsers(users);
  const s: Session = { username, role: "user", name, profile };
  saveSession(s);
  return { session: s };
}

// حساب الاستهلاك المثالي العادل (kWh/شهر) — معادلة تقريبية شفافة
export function computeIdealKwh(input: {
  propertyType: PropertyType;
  area: number;
  occupants: number;
}): number {
  const { propertyType, area, occupants } = input;
  // استهلاك أساسي للفرد + معامل المساحة + معامل النوع
  const perPerson = 90; // kWh/شهر للفرد (إضاءة، طبخ، أجهزة)
  const areaFactor: Record<PropertyType, number> = {
    apartment: 0.9,
    villa: 1.3,
    shop: 1.6,
    office: 1.4,
    factory: 3.5,
    other: 1.1,
  };
  const base = occupants * perPerson;
  const areaPart = area * areaFactor[propertyType];
  // تعديل: نأخذ المتوسط المرجّح لتفادي القيم المتطرفة
  const ideal = Math.round(base * 0.55 + areaPart * 0.45);
  return Math.max(80, ideal);
}

export function updateProfile(patch: Partial<Profile>): Session {
  const s = getSession();
  if (!s) return null;
  const profile: Profile = { ...(s.profile ?? {}), ...patch };
  if (
    profile.propertyType &&
    typeof profile.area === "number" &&
    typeof profile.occupants === "number"
  ) {
    profile.idealKwh = computeIdealKwh({
      propertyType: profile.propertyType,
      area: profile.area,
      occupants: profile.occupants,
    });
    profile.completed = true;
  }
  const next: Session = { ...s, profile };
  saveSession(next);
  // sync into users store
  const users = readUsers();
  const idx = users.findIndex((u) => u.username.toLowerCase() === s.username.toLowerCase());
  if (idx >= 0) {
    users[idx].profile = profile;
    writeUsers(users);
  }
  return next;
}

export function logout() {
  localStorage.removeItem(KEY);
}
