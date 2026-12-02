
"use client";

import { useState, useEffect, useRef } from "react";
import DatePicker from "react-datepicker";
import { th } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";
import {
  LayoutDashboard,
  ClipboardList,
  UserRound,
  ChartNoAxesCombined,
  History,
  FileText,
  Activity,
  Settings,
  Search,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Building2,
  Video,
  Clock3,
  CircleAlert,
  CheckCircle2,
  Plus,
  MoreHorizontal,
  Stethoscope,
  Phone,
  Monitor,
  CalendarCheck,
  Menu,
  X,
  Eye,
  EyeOff,
  LockKeyhole,
  LogOut,
  Trash2,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";
import { USERS } from "@/lib/users";

const telemedClinics = [
  "คลินิกพัฒนาการ",
  "ส่งยาทางไปรษณีย์ (T.Pharma)",
  "คลินิกโรคสมอง",
  "คลินิกจิตเวชเด็กและวัยรุ่น",
  "คลินิกอายุรกรรมทั่วไป",
  "คลินิกโรคทางเดินหายใจ",
  "คลินิกโรคทางเดินอาหาร",
  "คลินิกจักษุ",
  "คลินิกโรคเลือดและมะเร็ง",
  "คลินิกโรคภูมิแพ้",
  "คลินิกโรคต่อมไร้ท่อ",
  "คลินิกศัลยกรรมทั่วไป",
  "คลินิกเวชศาสตร์ฟื้นฟู",
  "คลินิกโสต ศอ นาสิก",
  "คลินิกโรคหัวใจ",
  "คลินิกโรคติดเชื้อ",
  "คลินิกศัลยกรรมสมอง",
  "คลินิกศัลยกรรมทางเดินปัสสาวะ",
  "คลินิกโรคไต",
  "คลินิกโรคปอด",
  "คลินิก Palliative",
  "คลินิกโภชนาการ",
  "คลินิกนมแม่",
  "คลินิกพันธุกรรม",
  "คลินิกกายภาพบำบัด",
  "คลินิกกายอุปกรณ์",
  "คลินิกโรคผิวหนัง",
  "คลินิกศัลยกรรมตกแต่ง",
  "OPD ม.9ก",
  "คลินิกกระตุ้นพัฒนาการ",
  "(ส่งยา) คลินิกพัฒนาการ",
  "(ส่งยา) คลินิกโรคทางเดินหายใจ",
  "คลินิกทันตกรรม",
  "จิตวิทยาคลินิก",
  "คลินิกศัลยกรรมหัวใจ",
  "คลินิกฝึกพูด",
  "คลินิกกิจกรรมบำบัด",
  "คลินิกกิจกรรมบำบัดฝ่ายกาย",
  "คลินิกตรวจการได้ยิน",
  "Premium Clinic",
  "Teleconsult-พัฒนาการ",
  "คลินิกผู้ป่วยนอกการปลูกถ่ายเซลล์ต้นกำเนิดเม็ดโลหิต (OPD BMT)",
  "OPD ม.10ข",
];


const menuGroups = [
  {
    label: "เมนูหลัก",
    items: [
      { name: "หน้าภาพรวม", icon: LayoutDashboard },
      { name: "รายงาน Telemed ประจำวัน", icon: ClipboardList },
      { name: "รายชื่อผู้รับบริการ Walk-in", icon: UserRound },
    ],
  },
  {
    label: "ข้อมูลและรายงาน",
    items: [
      { name: "สถิติ", icon: ChartNoAxesCombined },
      { name: "Export รายงาน", icon: FileText },
    ],
  },
  {
    label: "จัดการระบบ",
    items: [
      { name: "ตั้งค่าระบบ", icon: Settings },
      { name: "ประวัติการใช้งาน", icon: History },
    ],
  },
];


const trendData = [
  { date: "1", patients: 42 },
  { date: "2", patients: 56 },
  { date: "3", patients: 48 },
  { date: "4", patients: 71 },
  { date: "5", patients: 63 },
  { date: "6", patients: 54 },
  { date: "7", patients: 82 },
  { date: "8", patients: 67 },
  { date: "9", patients: 75 },
  { date: "10", patients: 91 },
  { date: "11", patients: 69 },
  { date: "12", patients: 84 },
  { date: "13", patients: 78 },
  { date: "14", patients: 96 },
  { date: "15", patients: 73 },
  { date: "16", patients: 88 },
  { date: "17", patients: 102 },
  { date: "18", patients: 81 },
  { date: "19", patients: 95 },
  { date: "20", patients: 87 },
  { date: "21", patients: 110 },
  { date: "22", patients: 92 },
  { date: "23", patients: 105 },
  { date: "24", patients: 98 },
  { date: "25", patients: 116 },
  { date: "26", patients: 102 },
  { date: "27", patients: 121 },
  { date: "28", patients: 108 },
  { date: "29", patients: 115 },
  { date: "30", patients: 126 },
];

const clinicData = [
  { name: "คลินิกพัฒนาการ", count: 245, percent: 82 },
  { name: "คลินิกศัลยกรรมทั่วไป", count: 198, percent: 66 },
  { name: "คลินิกอายุรกรรมทั่วไป", count: 176, percent: 59 },
  { name: "คลินิกจิตเวช", count: 142, percent: 47 },
  { name: "อื่น ๆ", count: 98, percent: 33 },
];

const activities = [
  {
    title: "บันทึกรายงาน Telemed ประจำวันเรียบร้อย",
    detail: "วันจันทร์ที่ 30 พฤศจิกายน 2569",
    time: "09:42",
    type: "success",
  },
  {
    title: "เพิ่มรายการติดตามงาน",
    detail: "ประสานงานคลินิกอายุรกรรมทั่วไป",
    time: "09:18",
    type: "task",
  },
  {
    title: "บันทึกรายงาน Telemed ประจำวันเรียบร้อย",
    detail: "วันศุกร์ที่ 27 พฤศจิกายน 2569",
    time: "3 วันที่แล้ว",
    type: "success",
  },
];

const tasks = [
  {
    title: "ติดตามคนไข้",
    detail: "โทร CF คนไข้ Telemed 1/12/69",
    due: "วันนี้",
    status: "today",
  },
  {
    title: "ติดต่อการเงินผู้ป่วยนอก",
    detail: "คนไข้ชำระเงินไม่ทันวันนี้ 16.00 น.",
    due: "พรุ่งนี้",
    status: "upcoming",
  },
  {
    title: "ส่งสรุปจำนวนผู้รับบริการ",
    detail: "รวมข้อมูลส่งพี่แอน",
    due: "เกินกำหนด 1 วัน",
    status: "overdue",
  },
];

const statCards = [
  {
    title: "ผู้รับบริการทั้งหมด",
    value: "1,284",
    unit: "ราย",
    change: "+12.8%",
    positive: true,
    description: "เทียบกับเดือนก่อน",
    icon: Users,
    color: "blue",
  },
  {
    title: "คลินิกที่ให้บริการ",
    value: "18",
    unit: "คลินิก",
    change: "+2",
    positive: true,
    description: "จากเดือนก่อน",
    icon: Building2,
    color: "cyan",
  },
  {
    title: "Telemed",
    value: "986",
    unit: "ราย",
    change: "+8.4%",
    positive: true,
    description: "บริการทางไกล",
    icon: Video,
    color: "violet",
  },
  {
    title: "Walk-in",
    value: "298",
    unit: "ราย",
    change: "-2.1%",
    positive: false,
    description: "บริการหน้างาน",
    icon: UserRound,
    color: "orange",
  },
];

function StatCard({ item }: { item: (typeof statCards)[0] }) {
  const Icon = item.icon;

  const iconStyles: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    cyan: "bg-cyan-50 text-cyan-600",
    violet: "bg-violet-50 text-violet-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 transition hover:border-blue-100">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{item.title}</p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-semibold tracking-tight text-slate-800">
              {item.value}
            </span>
            <span className="text-sm text-slate-400">{item.unit}</span>
          </div>
        </div>
        <div className={`rounded-xl p-3 ${iconStyles[item.color]}`}>
          <Icon size={21} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span
          className={`flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium ${item.positive
            ? "bg-emerald-50 text-emerald-600"
            : "bg-rose-50 text-rose-500"
            }`}
        >
          {item.positive ? (
            <ArrowUpRight size={13} />
          ) : (
            <ArrowDownRight size={13} />
          )}
          {item.change}
        </span>
        <span className="text-xs text-slate-400">{item.description}</span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [activeMenu, setActiveMenu] = useState("หน้าภาพรวม");
  // Daily Telemed Record
  // Set the current date after hydration to avoid reading the clock during prerender.
  const [recordDate, setRecordDate] = useState("");
  const [todayDate, setTodayDate] = useState<Date | undefined>(undefined);

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    setRecordDate(`${year}-${month}-${day}`);
    setTodayDate(new Date(year, now.getMonth(), now.getDate()));
  }, []);
  const [nurseName, setNurseName] = useState("");
  const [adminName, setAdminName] = useState("");
  const [clinicRows, setClinicRows] = useState(
    Array.from({ length: 5 }, () => ({
      clinic: "",
      count: "",
      note: "",
    }))
  );
  const [activeClinicDropdown, setActiveClinicDropdown] = useState<number | null>(null);

  const [confirm1Date, setConfirm1Date] = useState("");
  const [confirm1Count, setConfirm1Count] = useState("");
  const [confirm2Date, setConfirm2Date] = useState("");
  const [confirm2Count, setConfirm2Count] = useState("");

  const [walkInCount, setWalkInCount] = useState("");
  const [onlineCount, setOnlineCount] = useState("");
  const [phoneCount, setPhoneCount] = useState("");
  const [virtualHospitalCount, setVirtualHospitalCount] = useState("");

  const [handoverNotes, setHandoverNotes] = useState("");
  // Follow-up tasks
  const [followUpType, setFollowUpType] = useState("");
  const [followUpHN, setFollowUpHN] = useState("");
  const isHNIncomplete = followUpHN.length > 0 && followUpHN.length !== 8;
  const [followUpPatient, setFollowUpPatient] = useState("");
  const [followUpDetail, setFollowUpDetail] = useState("");
  const [followUpAmount, setFollowUpAmount] = useState("");
  const [hasFollowUp, setHasFollowUp] = useState<boolean | null>(null);
  const [followUpDate, setFollowUpDate] = useState("");

  const [followUpTasks, setFollowUpTasks] = useState<
    {
      id: number;
      type: string;
      hn: string;
      patient: string;
      detail: string;
      amount: string;
      notifyDate: string;
      status: string;
    }[]
  >([]);


  // Walk-in / Online patient records
  const getLocalToday = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const [selectedWalkInDate, setSelectedWalkInDate] = useState("");

  useEffect(() => {
    setSelectedWalkInDate(getLocalToday());
  }, []);

  const [walkInForm, setWalkInForm] = useState({
    hn: "",
    name: "",
    appointmentDates: [""],
    phone: "",
    clinic: "",
    right: "",
    format: "",
  });

  const [walkInRecords, setWalkInRecords] = useState<
    {
      id: number;
      date: string;
      hn: string;
      name: string;
      appointmentDates: string[];
      phone: string;
      clinic: string;
      right: string;
      format: string;
    }[]
  >([]);

  const [walkInSearch, setWalkInSearch] = useState("");
  const [walkInRightCustom, setWalkInRightCustom] = useState(false);
  const [showWalkInErrors, setShowWalkInErrors] = useState(false);
  const [walkInFormError, setWalkInFormError] = useState("");

  const isWalkInHNIncomplete = walkInForm.hn.length !== 8;


  const [period, setPeriod] = useState("รายเดือน");
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  // Authentication
  const [authChecked, setAuthChecked] = useState(false);
  const [currentUser, setCurrentUser] = useState<{
    id: string;
    name: string;
    avatar: string;
  } | null>(null);

  const [selectedUser, setSelectedUser] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSessionRefreshRef = useRef(0);
  const sessionEndingRef = useRef(false);


  // ตรวจสอบ Session เมื่อเปิดหน้าเว็บ (รีเฟรชแล้วไม่ต้อง Login ใหม่ถ้า Session ยังไม่หมดอายุ)
  useEffect(() => {
    let cancelled = false;

    fetch("/api/session", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (data.authenticated && data.user) {
          setCurrentUser(data.user);
        } else {
          setCurrentUser(null);
        }
      })
      .catch(() => {
        if (!cancelled) setCurrentUser(null);
      })
      .finally(() => {
        if (!cancelled) setAuthChecked(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // ต่ออายุ Session เมื่อมีการใช้งาน และออกจากระบบเมื่อไม่มี Activity ครบ 1 ชั่วโมง
  useEffect(() => {
    if (!currentUser) {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      sessionEndingRef.current = false;
      return;
    }

    let disposed = false;
    const IDLE_TIMEOUT = 60 * 60 * 1000;
    const REFRESH_THROTTLE = 60 * 1000;

    const expireSession = async () => {
      if (sessionEndingRef.current || disposed) return;
      sessionEndingRef.current = true;

      try {
        await fetch("/api/logout", { method: "POST" });
      } finally {
        if (!disposed) {
          setCurrentUser(null);
          setPassword("");
          setSelectedUser("");
          setLoginError("หมดเวลาใช้งาน กรุณาเข้าสู่ระบบอีกครั้ง");
        }
      }
    };

    const resetIdleTimer = () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(expireSession, IDLE_TIMEOUT);
    };

    const refreshSession = async () => {
      try {
        const response = await fetch("/api/session", {
          method: "POST",
          cache: "no-store",
        });
        const data = await response.json();

        if (!response.ok || !data.authenticated) {
          await expireSession();
        }
      } catch {
        // หากเครือข่ายขัดข้อง จะยังใช้ตัวจับเวลาในหน้านี้ควบคุมการหมดเวลา
      }
    };

    const handleActivity = () => {
      if (sessionEndingRef.current) return;
      resetIdleTimer();

      const now = Date.now();
      if (now - lastSessionRefreshRef.current >= REFRESH_THROTTLE) {
        lastSessionRefreshRef.current = now;
        void refreshSession();
      }
    };

    // การเปิดหน้า/รีเฟรชถือเป็นการเริ่มใช้งาน และต่ออายุ Session ทันที
    lastSessionRefreshRef.current = Date.now();
    resetIdleTimer();
    void refreshSession();

    const activityEvents: (keyof WindowEventMap)[] = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    activityEvents.forEach((eventName) =>
      window.addEventListener(eventName, handleActivity, { passive: true })
    );

    return () => {
      disposed = true;
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      activityEvents.forEach((eventName) =>
        window.removeEventListener(eventName, handleActivity)
      );
    };
  }, [currentUser]);

  // ฟังก์ชัน Login
  const handleLogin = async () => {
    if (!selectedUser || !password) {
      setLoginError("กรุณาเลือกชื่อผู้ใช้งานและกรอกรหัสผ่าน");
      return;
    }

    setLoginLoading(true);
    setLoginError("");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: selectedUser,
          password: password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setLoginError(data.error || "เข้าสู่ระบบไม่สำเร็จ");
        return;
      }

      sessionEndingRef.current = false;
      lastSessionRefreshRef.current = 0;
      setCurrentUser(data.user);
      setPassword("");
      setLoginError("");
    } catch {
      setLoginError("ไม่สามารถเชื่อมต่อระบบได้ กรุณาลองใหม่");
    } finally {
      setLoginLoading(false);
    }
  };
  const handleLogout = async () => {
    try {
      await fetch("/api/logout", {
        method: "POST",
      });

      sessionEndingRef.current = false;
      lastSessionRefreshRef.current = 0;
      setCurrentUser(null);
      setPassword("");
      setSelectedUser("");
      setLoginError("");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const isDashboard = activeMenu === "หน้าภาพรวม";

  return (
    <div className="min-h-screen bg-[#F4F9FD] text-slate-800">
      {/* Mobile sidebar overlay */}
      {mobileSidebar && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden"
          onClick={() => setMobileSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-slate-100 bg-white transition-transform duration-200 ${mobileSidebar ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
      >
        {/* Brand */}
        <div className="flex h-[76px] items-center gap-3 border-b border-slate-100 px-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#168BD2] text-white">
            <Stethoscope size={22} />
          </div>
          <div>
            <p className="text-[15px] font-semibold tracking-tight text-slate-800">
              ระบบบริหารงาน Telemed
            </p>
            <p className="text-[12px] text-slate-400">สถาบันสุขภาพเด็กแห่งชาติมหาราชินี</p>
          </div>
          <button
            className="ml-auto rounded-lg p-1 text-slate-400 hover:bg-slate-50 lg:hidden"
            onClick={() => setMobileSidebar(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-5">
          {menuGroups.map((group) => (
            <div key={group.label} className="mb-4">
              <p className="mb-2 px-3 text-[13px] font-semibold tracking-wide text-slate-400">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeMenu === item.name;

                  return (
                    <button
                      key={item.name}
                      onClick={() => {
                        setActiveMenu(item.name);
                        setMobileSidebar(false);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[12px] transition ${active
                        ? "bg-[#EAF6FD] font-medium text-[#168BD2]"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                        }`}
                    >
                      <Icon size={15} strokeWidth={active ? 2 : 1.7} />
                      <span className="text-[13px]">{item.name}</span>
                      {item.name === "รายงาน Telemed ประจำวัน" && (
                        <span className="ml-auto rounded-full bg-orange-100 px-1.5 py-0.5 text-[10px] text-orange-600">
                          2
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar bottom */}
        <div className="shrink-0 border-t border-slate-100 p-3">
          {/* Profile */}
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <img
              src={currentUser?.avatar || "/avatars/user1.png"}
              alt="Profile"
              className="h-9 w-9 rounded-full object-cover"
            />

            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-slate-700">
                {currentUser?.name || "Telemed User"}
              </p>
              <p className="truncate text-[12px] text-slate-400">
                {currentUser?.id && ["user1", "user2", "user3"].includes(currentUser.id)
                  ? "พยาบาล"
                  : "Admin"}
              </p>
            </div>

            <button
              onClick={handleLogout}
              title="ออกจากระบบ"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-red-50 hover:text-red-500"
            >
              <LogOut size={16} />
            </button>
          </div>

          <p className="mt-3 text-center text-[11px] text-slate-300">
            Telemed Management System v1.0
          </p>
        </div>
      </aside>

      {/* Main area */}
      <main className="min-h-screen lg:ml-[280px]">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-[60px] items-center justify-between border-b border-slate-100 bg-white/95 px-4 backdrop-blur sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-50 lg:hidden"
              onClick={() => setMobileSidebar(true)}
            >
              <Menu size={20} />
            </button>

            <div className="min-w-0">
              <p className="truncate text-12px font-semibold text-slate-800">
                {activeMenu}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div ref={dropdownRef} className="flex items-center gap-3">
              {/* Notification */}
              <div className="relative z-40">
                <button
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setProfileOpen(false);
                  }}
                  className="relative z-50 rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"
                >
                  <Bell size={18} />
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-orange-400" />
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-12 z-50 w-72 rounded-2xl border border-slate-100 bg-white p-4 shadow-lg">
                    <p className="text-sm font-semibold">การแจ้งเตือน</p>

                    <div className="mt-3 rounded-xl bg-orange-50 p-3">
                      <p className="text-xs font-medium text-orange-700">
                        มีงานที่ต้องติดตาม
                      </p>
                      <p className="mt-1 text-xs text-orange-600">
                        จำนวน 1 งาน
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => {
                    setProfileOpen(!profileOpen);
                    setShowNotifications(false);
                  }}
                  className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#DDF2FC] text-sm font-semibold text-[#168BD2] transition hover:ring-2 hover:ring-[#168BD2]/30"
                  title="โปรไฟล์ของฉัน"
                >
                  <img
                    src={currentUser?.avatar || "/avatars/user1.png"}
                    alt="Profile"
                    className="h-full w-full rounded-full object-cover"
                  />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-12 z-50 w-64 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xl">
                    {/* Profile header */}
                    <div className="border-b border-slate-100 p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={currentUser?.avatar || "/avatars/user1.png"}
                          alt="Profile"
                          className="h-11 w-11 rounded-full object-cover"
                        />

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {currentUser?.name || "Telemed User"}
                          </p>

                          <p className="text-xs text-slate-400">
                            {currentUser?.id &&
                              ["user1", "user2", "user3"].includes(currentUser.id)
                              ? "พยาบาล"
                              : "Admin"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Menu */}
                    <div className="p-1.5">
                      <button
                        onClick={() => {
                          setProfileOpen(false);
                          setShowProfile(true);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-slate-600 transition hover:bg-slate-50"
                      >
                        <UserRound size={16} />
                        <span className="text-[13px]">ดูโปรไฟล์ของฉัน</span>
                      </button>

                      <button
                        onClick={() => {
                          setProfileOpen(false);
                          handleLogout();
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-red-500 transition hover:bg-red-50"
                      >
                        <LogOut size={16} />
                        <span className="text-[13px]">ออกจากระบบ</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="mx-auto max-w-[1600px] space-y-6 p-4 sm:p-6 lg:p-8">
          {isDashboard ? (
            <>
              {/* Welcome */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h1 className="text-lg font-semibold tracking-tight text-slate-800">
                    Welcome, {currentUser?.name} ♡
                  </h1>
                  <p className="mt-1 text-sm text-slate-400">
                    ภาพรวมการปฏิบัติงานและข้อมูลบริการ Telemed
                  </p>
                </div>
                <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-500 sm:self-auto">
                  <CalendarDays size={15} />
                  30 พฤศจิกายน 2569
                  <ChevronDown size={14} />
                </div>
              </div>

              {/* Tasks banner */}
              <div className="flex flex-col gap-3 rounded-2xl border border-orange-100 bg-[#FFF9F1] p-4 sm:flex-row sm:items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
                  <CircleAlert size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-[14px] font-medium text-slate-700">
                    มีงานที่ต้องติดตาม <span className="text-orange-600">1 รายการ</span>
                  </p>
                </div>
                <button
                  onClick={() => setActiveMenu("รายงาน Telemed ประจำวัน")}
                  className="rounded-lg border border-orange-200 bg-white px-3 py-2 text-[13px] font-medium text-orange-600 hover:bg-orange-50"
                >
                  <span className="text-[13px]">ดูรายการติดตาม</span>
                </button>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statCards.map((item) => (
                  <StatCard key={item.title} item={item} />
                ))}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
                {/* Trend */}
                <div className="rounded-2xl border border-slate-100 bg-white p-5 xl:col-span-2">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="text-[15px] font-semibold text-slate-700">
                        แนวโน้มผู้รับบริการ
                      </h2>
                      <p className="mt-1 text-[13px] text-slate-400">
                        จำนวนผู้รับบริการรายวัน
                      </p>
                    </div>
                    <div className="flex rounded-lg bg-slate-50 p-1">
                      {["รายสัปดาห์", "รายเดือน"].map((p) => (
                        <button
                          key={p}
                          onClick={() => setPeriod(p)}
                          style={{ fontSize: "13px" }}
                          className={`rounded-md px-3 py-1.5 transition ${period === p
                            ? "bg-white font-medium text-[#168BD2] shadow-sm"
                            : "text-slate-400 hover:text-slate-600"
                            }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 h-[260px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendData}>
                        <defs>
                          <linearGradient id="patientGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#55B5E8" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#55B5E8" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#F1F5F9" vertical={false} />
                        <XAxis
                          dataKey="date"
                          tick={{ fill: "#94A3B8", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          interval={period === "รายเดือน" ? 4 : 2}
                        />
                        <YAxis
                          tick={{ fill: "#94A3B8", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          width={32}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: 12,
                            border: "1px solid #E8EEF4",
                            fontSize: 12,
                          }}
                          formatter={(value) => [`${value} ราย`, "ผู้รับบริการ"]}
                          labelFormatter={(label) => `วันที่ ${label}`}
                        />
                        <Area
                          type="monotone"
                          dataKey="patients"
                          stroke="#168BD2"
                          strokeWidth={2.5}
                          fill="url(#patientGradient)"
                          activeDot={{ r: 5, fill: "#168BD2", stroke: "#fff", strokeWidth: 2 }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Clinics */}
                <div className="rounded-2xl border border-slate-100 bg-white p-5">
                  <div>
                    <h2 className="text-[15px] font-semibold text-slate-700">
                      ผู้รับบริการแยกตามคลินิก
                    </h2>
                    <p className="mt-1 text-[13px] text-slate-400">
                      5 อันดับคลินิกที่มีผู้รับบริการสูงสุด
                    </p>
                  </div>
                  <div className="mt-5 space-y-4">
                    {clinicData.map((clinic, index) => (
                      <div key={clinic.name}>
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="text-[13px] text-slate-600">{clinic.name}</span>
                          <span className="text-xs font-medium text-slate-700">
                            {clinic.count}
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-[#58B6E8]"
                            style={{ width: `${clinic.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveMenu("สถิติ")}
                    className="mt-5 flex w-full items-center justify-center gap-1 rounded-lg border border-slate-200 py-2 text-slate-500 transition hover:bg-slate-50"
                  >
                    <span className="text-[13px]">ดูสถิติทั้งหมด</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>

              {/* Service types and tasks */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
                {/* Service breakdown */}
                <div className="rounded-2xl border border-slate-100 bg-white p-5 xl:col-span-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[15px] font-semibold text-slate-700">
                        ประเภทบริการ
                      </h2>
                      <p className="mt-1 text-[13px] text-slate-400">
                        สรุปช่องทางการให้บริการในเดือนนี้
                      </p>
                    </div>
                    <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      {
                        name: "นัดหมาย Telemed",
                        count: "682",
                        percent: "53.1%",
                        icon: Video,
                        color: "bg-blue-500",
                        bg: "bg-blue-50",
                        text: "text-blue-600",
                      },
                      {
                        name: "Virtual Hospital",
                        count: "304",
                        percent: "23.7%",
                        icon: Monitor,
                        color: "bg-violet-500",
                        bg: "bg-violet-50",
                        text: "text-violet-600",
                      },
                      {
                        name: "Walk-in",
                        count: "298",
                        percent: "23.2%",
                        icon: UserRound,
                        color: "bg-cyan-500",
                        bg: "bg-cyan-50",
                        text: "text-cyan-600",
                      },
                      {
                        name: "ปรึกษาปัญหาสุขภาพ",
                        count: "126",
                        percent: "9.8%",
                        icon: Phone,
                        color: "bg-orange-400",
                        bg: "bg-orange-50",
                        text: "text-orange-600",
                      },
                    ].map((service) => {
                      const Icon = service.icon;
                      return (
                        <div
                          key={service.name}
                          className="rounded-xl border border-slate-100 p-4"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`rounded-lg p-2.5 ${service.bg} ${service.text}`}>
                              <Icon size={18} />
                            </div>
                            <div>
                              <p className="text-[14px] text-slate-500">{service.name}</p>
                              <p className="mt-1 text-xl font-semibold text-slate-800">
                                {service.count}
                                <span className="ml-1 text-[13px] font-normal text-slate-400">
                                  ราย
                                </span>
                              </p>
                            </div>
                            <span className="ml-auto text-[13px] text-slate-400">
                              {service.percent}
                            </span>
                          </div>
                          <div className="mt-3 h-1.5 rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${service.color}`}
                              style={{ width: service.percent }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Task list */}
                <div className="rounded-2xl border border-slate-100 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[15px] font-semibold text-slate-700">
                        งานที่ต้องติดตาม
                      </h2>
                      <p className="mt-1 text-[13px] text-slate-400">
                        รายการงานค้างและกำหนดติดตาม
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveMenu("รายงาน Telemed ประจำวัน")}
                      className="rounded-lg p-1.5 text-[#168BD2] hover:bg-blue-50"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <div className="mt-4 space-y-3">
                    {tasks.map((task) => (
                      <div key={task.title} className="flex gap-3 border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                        <div
                          className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${task.status === "overdue"
                            ? "bg-rose-500"
                            : task.status === "today"
                              ? "bg-orange-400"
                              : "bg-blue-400"
                            }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-medium text-slate-700">
                            {task.title}
                          </p>
                          <p className="mt-1 text-[13px] text-slate-400">
                            {task.detail}
                          </p>
                          <p
                            className={`mt-1.5 text-[13px] font-medium ${task.status === "overdue"
                              ? "text-rose-500"
                              : task.status === "today"
                                ? "text-orange-500"
                                : "text-blue-500"
                              }`}
                          >
                            {task.due}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveMenu("รายงาน Telemed ประจำวัน")}
                    className="mt-4 flex w-full items-center justify-center gap-1 rounded-lg border border-slate-200 py-2 text-[12px] text-slate-500 hover:bg-slate-50"
                  >
                    <span className="text-[13px]">ดูงานทั้งหมด</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              {/* Recent activity */}
              <div className="rounded-2xl border border-slate-100 bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[15px] font-semibold text-slate-700">
                      กิจกรรมล่าสุด
                    </h2>
                    <p className="mt-1 text-[13px] text-slate-400">
                      ประวัติการดำเนินการในระบบ
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveMenu("ประวัติการใช้งาน")}
                    className="text-xs text-[#168BD2] hover:underline"
                  >
                    <span className="text-[13px]">ดูทั้งหมด</span>
                  </button>
                </div>
                <div className="mt-4 divide-y divide-slate-50">
                  {activities.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${activity.type === "success"
                          ? "bg-emerald-50 text-emerald-500"
                          : activity.type === "task"
                            ? "bg-orange-50 text-orange-500"
                            : "bg-blue-50 text-blue-500"
                          }`}
                      >
                        {activity.type === "success" ? (
                          <CheckCircle2 size={17} />
                        ) : activity.type === "task" ? (
                          <CalendarCheck size={17} />
                        ) : (
                          <ClipboardList size={17} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-medium text-slate-700">
                          {activity.title}
                        </p>
                        <p className="mt-1 truncate text-[13px] text-slate-400">
                          {activity.detail}
                        </p>
                      </div>
                      <span className="shrink-0 text-[13px] text-slate-400">
                        {activity.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>

          ) : activeMenu === "รายชื่อผู้รับบริการ Walk-in" ? (
            <div className="space-y-5">
              {/* Header */}
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h1 className="text-lg font-semibold text-slate-800">
                    รายชื่อผู้รับบริการ Walk-in
                  </h1>
                  <p className="mt-1 text-sm text-slate-400">
                    บันทึกและจัดการข้อมูลผู้รับบริการ Walk-in และ Online
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3 py-2 sm:self-auto">
                  <span className="text-[14px] font-medium text-slate-600">
                    {selectedWalkInDate
                      ? new Intl.DateTimeFormat("th-TH", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }).format(new Date(selectedWalkInDate + "T00:00:00"))
                      : ""}
                  </span>


                  <DatePicker
                    selected={
                      selectedWalkInDate
                        ? new Date(selectedWalkInDate + "T00:00:00")
                        : null
                    }
                    onChange={(date: Date | null) => {
                      if (date) {
                        const year = date.getFullYear();
                        const month = String(date.getMonth() + 1).padStart(2, "0");
                        const day = String(date.getDate()).padStart(2, "0");
                        setSelectedWalkInDate(`${year}-${month}-${day}`);
                      }
                    }}
                    dateFormat="dd/MM/yyyy"
                    locale={th}
                    showPopperArrow={false}
                    popperPlacement="bottom-end"
                    popperClassName="walkin-calendar-popper"
                    portalId="walkin-calendar-portal"
                    customInput={
                      <button
                        type="button"
                        className="rounded-lg p-1.5 text-[#168BD2] transition hover:bg-blue-50"
                        title="เลือกวันที่"
                      >
                        <CalendarDays size={19} />
                      </button>
                    }
                  />
                </div>
              </div>

              {/* Summary */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-white p-5">
                  <p className="text-[14px] text-slate-500">Walk-in วันนี้</p>
                  <p className="mt-2 text-3xl font-semibold text-emerald-600">
                    {walkInRecords.filter(
                      (item) =>
                        item.format === "Walk-in" &&
                        item.date === selectedWalkInDate
                    ).length}
                    <span className="ml-2 text-sm font-normal text-slate-400">
                      ราย
                    </span>
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-5">
                  <p className="text-[14px] text-slate-500">Online วันนี้</p>
                  <p className="mt-2 text-3xl font-semibold text-blue-600">
                    {walkInRecords.filter(
                      (item) =>
                        item.format === "Online" &&
                        item.date === selectedWalkInDate
                    ).length}
                    <span className="ml-2 text-sm font-normal text-slate-400">
                      ราย
                    </span>
                  </p>
                </div>
              </div>


              {/* Add patient form */}
              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <h2 className="mb-5 text-[15px] font-semibold text-slate-700">
                  เพิ่มข้อมูลผู้รับบริการ
                </h2>

                {/* แถวบน: HN / ชื่อ / เบอร์โทร */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {/* HN */}
                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-slate-600">
                      HN <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={8}
                      value={walkInForm.hn}
                      onChange={(e) =>
                        setWalkInForm((prev) => ({
                          ...prev,
                          hn: e.target.value.replace(/\D/g, "").slice(0, 8),
                        }))
                      }
                      placeholder="กรอก HN 8 หลัก"
                      style={{ fontSize: "14px" }}
                      className={`w-full rounded-xl border px-3 py-2.5 text-[14px] outline-none transition ${showWalkInErrors && isWalkInHNIncomplete
                        ? "border-red-500"
                        : "border-slate-200 focus:border-[#168BD2]"
                        }`}
                    />
                    {showWalkInErrors && isWalkInHNIncomplete && (
                      <p className="mt-1 text-xs text-red-500">
                        HN ต้องครบ 8 หลัก
                      </p>
                    )}
                  </div>

                  {/* ชื่อ-นามสกุล */}
                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-slate-600">
                      ชื่อ-นามสกุล <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={walkInForm.name}
                      onChange={(e) =>
                        setWalkInForm((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="ชื่อ-นามสกุลผู้รับบริการ"
                      style={{ fontSize: "14px" }}
                      className={`w-full rounded-xl border px-3 py-2.5 text-[14px] outline-none transition ${showWalkInErrors && !walkInForm.name.trim()
                        ? "border-red-500"
                        : "border-slate-200 focus:border-[#168BD2]"
                        }`}
                    />
                    {showWalkInErrors && !walkInForm.name.trim() && (
                      <p className="mt-1 text-xs text-red-500">
                        กรุณากรอกชื่อ-นามสกุล
                      </p>
                    )}
                  </div>

                  {/* เบอร์โทร */}
                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-slate-600">
                      เบอร์โทร <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={walkInForm.phone}
                      onChange={(e) =>
                        setWalkInForm((prev) => ({
                          ...prev,
                          phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                        }))
                      }
                      placeholder="เบอร์โทรศัพท์"
                      style={{ fontSize: "14px" }}
                      className={`w-full rounded-xl border px-3 py-2.5 text-[14px] outline-none transition ${showWalkInErrors && !walkInForm.phone.trim()
                        ? "border-red-500"
                        : "border-slate-200 focus:border-[#168BD2]"
                        }`}
                    />
                    {showWalkInErrors && !walkInForm.phone.trim() && (
                      <p className="mt-1 text-xs text-red-500">
                        กรุณากรอกเบอร์โทร
                      </p>
                    )}
                  </div>
                </div>

                {/* แถวกลาง: คลินิก / วันที่นัด / สิทธิการรักษา */}
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {/* คลินิก */}
                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-slate-600">
                      คลินิก <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={walkInForm.clinic}
                      onChange={(e) =>
                        setWalkInForm((prev) => ({
                          ...prev,
                          clinic: e.target.value,
                        }))
                      }
                      style={{ fontSize: "14px" }}
                      className={`w-full rounded-xl border bg-white px-3 py-2.5 text-[14px] outline-none transition ${showWalkInErrors && !walkInForm.clinic
                        ? "border-red-500"
                        : "border-slate-200 focus:border-[#168BD2]"
                        }`}
                    >
                      <option value="">เลือกคลินิก</option>
                      {telemedClinics.map((clinic) => (
                        <option key={clinic} value={clinic}>
                          {clinic}
                        </option>
                      ))}
                    </select>
                    {showWalkInErrors && !walkInForm.clinic && (
                      <p className="mt-1 text-xs text-red-500">
                        กรุณาเลือกคลินิก
                      </p>
                    )}
                  </div>

                  {/* วันที่นัดหมาย */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label className="text-[14px] font-medium text-slate-600">
                        วันที่นัดหมาย <span className="text-red-500">*</span>
                      </label>

                      <button
                        type="button"
                        onClick={() =>
                          setWalkInForm((prev) => ({
                            ...prev,
                            appointmentDates: [...prev.appointmentDates, ""],
                          }))
                        }
                        style={{ fontSize: "14px" }}
                        className="text-[13px] font-medium text-[#168BD2] hover:underline"
                      >
                        + เพิ่มวัน
                      </button>

                    </div>

                    <div className="space-y-2">
                      {walkInForm.appointmentDates.map((date, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <DatePicker
                            selected={
                              date ? new Date(date + "T00:00:00") : null
                            }
                            onChange={(selectedDate: Date | null) => {
                              const dates = [
                                ...walkInForm.appointmentDates,
                              ];

                              dates[index] = selectedDate
                                ? `${selectedDate.getFullYear()}-${String(
                                  selectedDate.getMonth() + 1
                                ).padStart(2, "0")}-${String(
                                  selectedDate.getDate()
                                ).padStart(2, "0")}`
                                : "";

                              setWalkInForm((prev) => ({
                                ...prev,
                                appointmentDates: dates,
                              }));
                            }}
                            dateFormat="dd/MM/yyyy"
                            locale={th}
                            placeholderText="เลือกวันที่นัดหมาย"
                            showPopperArrow={false}
                            className="!text-[14px] w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#168BD2]"
                            wrapperClassName="w-full"
                          />

                          {walkInForm.appointmentDates.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setWalkInForm((prev) => ({
                                  ...prev,
                                  appointmentDates:
                                    prev.appointmentDates.filter(
                                      (_, i) => i !== index
                                    ),
                                }))
                              }
                              className="shrink-0 rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                              title="ลบวันที่"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    {showWalkInErrors &&
                      walkInForm.appointmentDates.some((date) => !date) && (
                        <p className="mt-1 text-xs text-red-500">
                          กรุณาเลือกวันที่นัดหมายให้ครบทุกช่อง
                        </p>
                      )}
                  </div>

                  {/* สิทธิการรักษา */}
                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-slate-600">
                      สิทธิการรักษา <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={walkInRightCustom ? "ระบุเอง" : walkInForm.right}
                      onChange={(e) => {
                        const value = e.target.value;
                        setWalkInRightCustom(value === "ระบุเอง");
                        setWalkInForm((prev) => ({
                          ...prev,
                          right: value === "ระบุเอง" ? "" : value,
                        }));
                      }}
                      style={{ fontSize: "14px" }}
                      className={`w-full rounded-xl border bg-white px-3 py-2.5 text-[14px] outline-none transition ${showWalkInErrors && !walkInForm.right.trim()
                        ? "border-red-500"
                        : "border-slate-200 focus:border-[#168BD2]"
                        }`}
                    >
                      <option value="">เลือกสิทธิการรักษา</option>
                      <option value="บัตรทอง">บัตรทอง</option>
                      <option value="ข้าราชการ">ข้าราชการ</option>
                      <option value="ชำระเงินเอง">ชำระเงินเอง</option>
                      <option value="บัตรพิการ">บัตรพิการ</option>
                      <option value="ระบุเอง">ระบุเอง</option>
                    </select>

                    {walkInRightCustom && (
                      <input
                        type="text"
                        value={walkInForm.right}
                        onChange={(e) =>
                          setWalkInForm((prev) => ({
                            ...prev,
                            right: e.target.value,
                          }))
                        }
                        placeholder="ระบุสิทธิการรักษา"
                        style={{ fontSize: "14px" }}
                        className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-[14px] outline-none focus:border-[#168BD2]"
                      />
                    )}

                    {showWalkInErrors && !walkInForm.right.trim() && (
                      <p className="mt-1 text-xs text-red-500">
                        กรุณาเลือกหรือระบุสิทธิการรักษา
                      </p>
                    )}
                  </div>
                </div>


                {/* รูปแบบและปุ่มบันทึก */}
                <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <label className="mb-2 block text-[14px] font-medium text-slate-600">
                      รูปแบบ <span className="text-red-500">*</span>
                    </label>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setWalkInForm((prev) => ({
                            ...prev,
                            format: "Walk-in",
                          }))
                        }
                        className={`min-w-[120px] rounded-xl border px-4 py-2 text-[14px] transition ${walkInForm.format === "Walk-in"
                          ? "border-emerald-500 bg-emerald-50 font-medium text-emerald-700"
                          : showWalkInErrors && !walkInForm.format
                            ? "border-red-300 bg-white text-slate-600 hover:bg-slate-50"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                      >
                        Walk-in
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setWalkInForm((prev) => ({
                            ...prev,
                            format: "Online",
                          }))
                        }
                        className={`min-w-[120px] rounded-xl border px-4 py-2 text-[14px] transition ${walkInForm.format === "Online"
                          ? "border-[#168BD2] bg-blue-50 font-medium text-[#168BD2]"
                          : showWalkInErrors && !walkInForm.format
                            ? "border-red-300 bg-white text-slate-600 hover:bg-slate-50"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                      >
                        Online
                      </button>
                    </div>

                    {showWalkInErrors && !walkInForm.format && (
                      <p className="mt-1 text-xs text-red-500">
                        กรุณาเลือกรูปแบบ
                      </p>
                    )}
                  </div>

                  {/* Save button */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowWalkInErrors(true);

                      const isValid =
                        walkInForm.hn.length === 8 &&
                        walkInForm.name.trim() !== "" &&
                        walkInForm.phone.trim() !== "" &&
                        walkInForm.clinic !== "" &&
                        walkInForm.right.trim() !== "" &&
                        walkInForm.format !== "" &&
                        walkInForm.appointmentDates.length > 0 &&
                        walkInForm.appointmentDates.every((date) => date !== "");

                      if (!isValid) return;

                      setWalkInRecords((prev) => [
                        ...prev,
                        {
                          id: Date.now(),
                          date: selectedWalkInDate,
                          hn: walkInForm.hn,
                          name: walkInForm.name.trim(),
                          appointmentDates: walkInForm.appointmentDates,
                          phone: walkInForm.phone,
                          clinic: walkInForm.clinic,
                          right: walkInForm.right.trim(),
                          format: walkInForm.format,
                        },
                      ]);

                      setWalkInForm({
                        hn: "",
                        name: "",
                        appointmentDates: [""],
                        phone: "",
                        clinic: "",
                        right: "",
                        format: "",
                      });

                      setWalkInRightCustom(false);
                      setShowWalkInErrors(false);
                    }}
                    style={{ fontSize: "14px" }}
                    className="rounded-xl bg-[#168BD2] px-5 py-2 text-[14px] font-medium text-white transition hover:bg-[#1179B5]"
                  >
                    บันทึกข้อมูล
                  </button>
                </div>
              </div>

              {/* Patient table */}
              <div className="flex h-[420px] flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <h2 className="text-[15px] font-semibold text-slate-700">
                    รายชื่อผู้รับบริการ
                  </h2>

                  <div className="relative">
                    <Search
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      value={walkInSearch}
                      onChange={(e) => setWalkInSearch(e.target.value)}
                      placeholder="ค้นหา HN หรือชื่อผู้รับบริการ"
                      className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 !text-[14px] outline-none focus:border-[#168BD2] sm:w-64"
                    />
                  </div>
                </div>

                <div className="relative min-h-0 flex-1 overflow-auto">
                  <table className="w-full min-w-[1100px] text-[14px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500">
                        {[
                          "HN",
                          "ชื่อ-นามสกุล",
                          "วันที่นัดหมาย",
                          "เบอร์โทร",
                          "คลินิก",
                          "สิทธิการรักษา",
                          "รูปแบบ",
                          "ลบ",
                        ].map((header) => (
                          <th
                            key={header}
                            className="sticky top-0 z-10 whitespace-nowrap bg-slate-50 px-3 py-3 text-left font-medium"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {walkInRecords
                        .filter(
                          (item) =>
                            item.date === selectedWalkInDate &&
                            `${item.hn} ${item.name}`
                              .toLowerCase()
                              .includes(walkInSearch.toLowerCase())
                        )
                        .map((item) => (
                          <tr
                            key={item.id}
                            className="border-t border-slate-100 text-slate-600"
                          >
                            <td className="px-3 py-3">{item.hn}</td>
                            <td className="whitespace-nowrap px-3 py-3">
                              {item.name}
                            </td>
                            <td className="px-3 py-3">
                              <div className="flex flex-col gap-1">
                                {item.appointmentDates
                                  .filter(Boolean)
                                  .map((date, index) => (
                                    <span key={`${date}-${index}`} className="whitespace-nowrap">
                                      {date.split("-").reverse().join("/")}
                                    </span>
                                  ))}
                              </div>
                            </td>
                            <td className="px-3 py-3">{item.phone}</td>
                            <td className="px-3 py-3">{item.clinic}</td>
                            <td className="px-3 py-3">{item.right}</td>
                            <td className="px-3 py-3">
                              <span
                                className={`rounded-full px-2.5 py-1 text-[14px] font-medium ${item.format === "Walk-in"
                                  ? "bg-emerald-50 text-emerald-600"
                                  : "bg-blue-50 text-blue-600"
                                  }`}
                              >
                                {item.format}
                              </span>
                            </td>
                            <td className="px-3 py-3">
                              <button
                                type="button"
                                onClick={() =>
                                  setWalkInRecords((prev) =>
                                    prev.filter(
                                      (record) => record.id !== item.id
                                    )
                                  )
                                }
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"
                                title="ลบรายการ"
                              >
                                <Trash2 size={15} />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>

                  {walkInRecords.filter(
                    (item) =>
                      item.date === selectedWalkInDate &&
                      `${item.hn} ${item.name}`
                        .toLowerCase()
                        .includes(walkInSearch.toLowerCase())
                  ).length === 0 && (
                      <div className="absolute inset-0 flex items-center justify-center text-[14px] text-slate-400">
                        ยังไม่มีข้อมูลผู้รับบริการ
                      </div>
                    )}
                </div>
              </div>
            </div>
          ) : activeMenu === "รายงาน Telemed ประจำวัน" ? (
            <div className="space-y-5">
              {/* หัวข้อและปฏิทินวันที่: ใช้วันที่มุมขวาบนเพียงจุดเดียว */}
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h1 className="text-lg font-semibold text-slate-800">
                    บันทึกรายงาน Telemed ประจำวัน
                  </h1>
                  <p className="mt-1 text-sm text-slate-400">
                    บันทึกข้อมูลการปฏิบัติงานประจำวัน
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3 py-2 sm:self-auto">
                  <span className="text-[14px] font-medium text-slate-600">
                    {recordDate
                      ? new Intl.DateTimeFormat("th-TH", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }).format(new Date(recordDate + "T00:00:00"))
                      : ""}
                  </span>
                  <DatePicker
                    selected={recordDate ? new Date(recordDate + "T00:00:00") : null}
                    onChange={(date: Date | null) => {
                      if (date) {
                        const year = date.getFullYear();
                        const month = String(date.getMonth() + 1).padStart(2, "0");
                        const day = String(date.getDate()).padStart(2, "0");
                        setRecordDate(`${year}-${month}-${day}`);
                      }
                    }}
                    dateFormat="dd/MM/yyyy"
                    locale={th}
                    showPopperArrow={false}
                    popperPlacement="bottom-end"
                    popperClassName="walkin-calendar-popper"
                    portalId="walkin-calendar-portal"
                    customInput={
                      <button
                        type="button"
                        className="rounded-lg p-1.5 text-[#168BD2] transition hover:bg-blue-50"
                        title="เลือกวันที่"
                      >
                        <CalendarDays size={19} />
                      </button>
                    }
                  />
                </div>
              </div>

              {/* ข้อมูลประจำวัน */}
              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-[15px] font-semibold text-slate-700">
                  ข้อมูลประจำวัน
                </h2>

                {/* วางช่องพยาบาลและ Admin คู่กัน และขยายเต็มความกว้าง */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-slate-600">
                      พยาบาลผู้ปฏิบัติงาน
                    </label>
                    <select
                      value={nurseName === "ระบุเอง" ? "ระบุเอง" : nurseName}
                      onChange={(e) => setNurseName(e.target.value)}
                      style={{ fontSize: "14px" }}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[14px] text-slate-700 outline-none focus:border-[#168BD2]"
                    >
                      <option value="">เลือกพยาบาลผู้ปฏิบัติงาน</option>
                      {USERS.slice(0, 3).map((user) => (
                        <option key={user.id} value={user.name}>{user.name}</option>
                      ))}
                      <option value="ระบุเอง">ระบุเอง</option>
                    </select>
                    {nurseName === "ระบุเอง" && (
                      <input
                        type="text"
                        onChange={(e) => setNurseName(e.target.value)}
                        style={{ fontSize: "14px" }}
                        placeholder="ระบุชื่อพยาบาลที่ปฏิบัติงาน"
                        className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-[14px] outline-none focus:border-[#168BD2]"
                      />
                    )}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-slate-600">
                      Admin ผู้ปฏิบัติงาน
                    </label>
                    <select
                      value={adminName === "ระบุเอง" ? "ระบุเอง" : adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      style={{ fontSize: "14px" }}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[14px] text-slate-700 outline-none focus:border-[#168BD2]"
                    >
                      <option value="">เลือก Admin ผู้ปฏิบัติงาน</option>
                      {USERS.slice(3, 7).map((user) => (
                        <option key={user.id} value={user.name}>{user.name}</option>
                      ))}
                      <option value="ระบุเอง">ระบุเอง</option>
                    </select>
                    {adminName === "ระบุเอง" && (
                      <input
                        type="text"
                        onChange={(e) => setAdminName(e.target.value)}
                        style={{ fontSize: "14px" }}
                        placeholder="ระบุชื่อ Admin ที่ปฏิบัติงาน"
                        className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-[14px] outline-none focus:border-[#168BD2]"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Clinic table */}
              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-[15px] font-semibold text-slate-700">
                    จำนวนผู้ป่วย Telemedicine รายคลินิก
                  </h2>

                  <button
                    type="button"
                    onClick={() =>
                      setClinicRows((prev) => [
                        ...prev,
                        { clinic: "", count: "", note: "" },
                      ])
                    }
                    className="rounded-xl bg-[#168BD2] px-4 py-2 font-medium text-white transition hover:bg-[#1179B5]"
                    style={{ fontSize: "14px" }}
                  >
                    + เพิ่มคลินิก
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[750px] text-[14px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500">
                        <th className="px-3 py-3 text-left font-medium">คลินิก</th>
                        <th className="w-28 px-3 py-3 text-center font-medium">จำนวน</th>
                        <th className="px-3 py-3 text-left font-medium">หมายเหตุ</th>
                        <th className="w-14 px-3 py-3 text-center font-medium">ลบ</th>
                      </tr>
                    </thead>

                    <tbody>
                      {clinicRows.map((row, index) => {
                        const filteredClinics = telemedClinics.filter((clinic) =>
                          clinic.toLowerCase().includes(row.clinic.toLowerCase())
                        );

                        return (
                          <tr key={index} className="border-t border-slate-100">
                            {/* Clinic searchable dropdown */}
                            <td className="px-3 py-2">
                              <div className="relative">
                                <input
                                  value={row.clinic}
                                  onFocus={() => setActiveClinicDropdown(index)}
                                  onChange={(e) => {
                                    const updated = [...clinicRows];
                                    updated[index] = {
                                      ...updated[index],
                                      clinic: e.target.value,
                                    };
                                    setClinicRows(updated);
                                    setActiveClinicDropdown(index);
                                  }}
                                  onBlur={() => {
                                    setTimeout(() => setActiveClinicDropdown(null), 150);
                                  }}
                                  style={{ fontSize: "14px" }}
                                  placeholder="ค้นหาหรือพิมพ์ชื่อคลินิก"
                                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-[#168BD2] focus:ring-2 focus:ring-[#168BD2]/10"
                                />

                                {activeClinicDropdown === index && (
                                  <div className="absolute left-0 top-full z-30 mt-1 max-h-52 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg">
                                    {filteredClinics.length > 0 ? (
                                      filteredClinics.map((clinic) => (
                                        <button
                                          key={clinic}
                                          type="button"
                                          onMouseDown={(e) => e.preventDefault()}
                                          onClick={() => {
                                            const updated = [...clinicRows];
                                            updated[index] = {
                                              ...updated[index],
                                              clinic,
                                            };
                                            setClinicRows(updated);
                                            setActiveClinicDropdown(null);
                                          }}
                                          className="w-full px-3 py-2.5 text-left text-[14px] text-slate-700 transition hover:bg-[#F0F8FE] hover:text-[#168BD2]"
                                        >
                                          {clinic}
                                        </button>
                                      ))
                                    ) : (
                                      <div className="px-3 py-3 text-[13px] text-slate-400">
                                        ไม่พบชื่อคลินิกในรายการ — ใช้ชื่อที่พิมพ์ได้เลย
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </td>

                            {/* Patient count */}
                            <td className="px-3 py-2">
                              <input
                                type="number"
                                min="0"
                                value={row.count}
                                onChange={(e) => {
                                  const updated = [...clinicRows];
                                  updated[index] = {
                                    ...updated[index],
                                    count: e.target.value,
                                  };
                                  setClinicRows(updated);
                                }}
                                style={{ fontSize: "14px" }}
                                className="w-full rounded-lg border border-slate-200 px-2 py-2.5 text-center outline-none focus:border-[#168BD2]"
                                placeholder="0"
                              />
                            </td>

                            {/* Notes */}
                            <td className="px-3 py-2">
                              <input
                                value={row.note}
                                onChange={(e) => {
                                  const updated = [...clinicRows];
                                  updated[index] = {
                                    ...updated[index],
                                    note: e.target.value,
                                  };
                                  setClinicRows(updated);
                                }}
                                style={{ fontSize: "14px" }}
                                className="w-full rounded-lg border border-slate-200 px-2 py-2.5 outline-none focus:border-[#168BD2]"
                                placeholder="หมายเหตุ"
                              />
                            </td>

                            {/* Delete row */}
                            <td className="px-3 py-2 text-center">
                              <button
                                type="button"
                                onClick={() =>
                                  setClinicRows((prev) =>
                                    prev.filter((_, i) => i !== index)
                                  )
                                }
                                className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                                title="ลบรายการ"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>

                    <tfoot>
                      <tr className="bg-[#F0F8FE] font-semibold text-[#168BD2]">
                        <td className="px-3 py-3">รวมจำนวนผู้ป่วย</td>
                        <td className="px-3 py-3 text-center">
                          {clinicRows.reduce(
                            (sum, row) => sum + (Number(row.count) || 0),
                            0
                          )}
                        </td>
                        <td colSpan={2} />
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Daily summary */}
              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <h2 className="mb-4 !text-[15px] font-semibold text-slate-700">
                  สรุปการปฏิบัติงานประจำวัน
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    {
                      label: "Confirm นัดหมาย 3 วัน",
                      date: confirm1Date,
                      setDate: setConfirm1Date,
                      count: confirm1Count,
                      setCount: setConfirm1Count,
                    },
                    {
                      label: "Confirm นัดหมาย 7 วัน",
                      date: confirm2Date,
                      setDate: setConfirm2Date,
                      count: confirm2Count,
                      setCount: setConfirm2Count,
                    },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl border border-slate-100 p-4">
                      <p className="mb-3 !text-[14px] font-medium text-slate-700">
                        {item.label}
                      </p>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="mb-1 block !text-[14px] text-slate-400">
                            วันที่
                          </label>

                          <DatePicker
                            selected={
                              item.date ? new Date(item.date + "T00:00:00") : null
                            }
                            onChange={(date: Date | null) => {
                              if (date) {
                                const year = date.getFullYear();
                                const month = String(date.getMonth() + 1).padStart(2, "0");
                                const day = String(date.getDate()).padStart(2, "0");
                                item.setDate(`${year}-${month}-${day}`);
                              } else {
                                item.setDate("");
                              }
                            }}
                            dateFormat="dd/MM/yyyy"
                            locale={th}
                            placeholderText="วัน/เดือน/ปี"
                            showPopperArrow={false}
                            className="!text-[14px] w-full rounded-lg border border-slate-200 px-2 py-2 outline-none focus:border-[#168BD2]"
                            wrapperClassName="w-full"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block !text-[14px] text-slate-400">
                            จำนวน
                          </label>

                          <input
                            type="number"
                            min="0"
                            value={item.count}
                            onChange={(e) => item.setCount(e.target.value)}
                            style={{ fontSize: "14px" }}
                            className="!text-[14px] w-full rounded-lg border border-slate-200 px-2 py-2 outline-none focus:border-[#168BD2]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  {[
                    {
                      label: "สอน QSNICH App — Walk-in",
                      value: walkInCount,
                      setter: setWalkInCount,
                    },
                    {
                      label: "สอน QSNICH App — Online",
                      value: onlineCount,
                      setter: setOnlineCount,
                    },
                    {
                      label: "รับสายปรึกษาทางโทรศัพท์",
                      value: phoneCount,
                      setter: setPhoneCount,
                    },
                    {
                      label: "Virtual Hospital",
                      value: virtualHospitalCount,
                      setter: setVirtualHospitalCount,
                    },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl border border-slate-100 p-4">
                      <label className="mb-2 block !text-[14px] font-medium text-slate-700">
                        {item.label}
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={item.value}
                        onChange={(e) => item.setter(e.target.value)}
                        placeholder="จำนวน"
                        style={{ fontSize: "14px" }}
                        className="!text-[14px] w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-[#168BD2]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Handover */}
              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-[14px] font-semibold text-slate-700">
                  งานที่ต้องส่งต่อ
                </h2>

                {/* PART 1: ฝากงานทั่วไป */}
                <div className="mb-2 p-2">
                  <h3 className="mb-2 text-[14px] font-semibold text-slate-700">
                    ฝากงานทั่วไป
                  </h3>
                  <p className="mb-2 text-[14px] text-slate-400">
                    บันทึกเหตุการณ์ทั่วไปและแจ้งให้ทราบ
                  </p>
                  <textarea
                    rows={3}
                    value={handoverNotes}
                    onChange={(e) => setHandoverNotes(e.target.value)}
                    placeholder="ฝากงานทั่วไป..."
                    style={{ fontSize: "14px" }}
                    className="!text-[14px] w-full resize-y rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-[#168BD2]"
                  />
                </div>


                {/* PART 2: งานติดตาม */}
                <div className="p-2 text-[14px]">
                  <div className="mb-3">
                    <h3 className="text-[14px] font-semibold text-slate-700">
                      ฝากงานที่ต้องติดตาม
                    </h3>
                    <p className="mt-1 text-[14px] text-slate-400">
                      ส่งต่องานให้ผู้ปฏิบัติงานวันถัดไป
                    </p>
                  </div>

                  {/* เลือกมี / ไม่มีงานติดตาม */}
                  <div className="mb-4">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setHasFollowUp(false);
                          setFollowUpType("");
                        }}
                        className={`rounded-xl border px-2 py-3 text-[14px] transition ${hasFollowUp === false
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700 font-medium"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                      >
                        <span className="block text-[14px]">ไม่มีงานติดตาม</span>
                        <span className="mt-1 block text-[13px] font-normal">
                          ไม่มีรายการที่ต้องส่งต่อ
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setHasFollowUp(true)}
                        className={`rounded-xl border px-2 py-3 text-[14px] transition ${hasFollowUp === true
                          ? "border-[#168BD2] bg-blue-50 text-[#168BD2] font-medium"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                      >
                        <span className="block text-[14px]">มีงานติดตาม</span>
                        <span className="mt-1 block text-[13px] font-normal">
                          <span className="inline-flex items-center gap-1">
                            <Bell size={12} />
                            กำหนดวันแจ้งเตือน
                          </span>
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* แสดง Dropdown เมื่อเลือกมี */}
                  {hasFollowUp === true && (
                    <>
                      <div className="mb-3">
                        <label className="mb-1 block text-[14px] font-medium text-slate-600">
                          ประเภทงานติดตาม
                        </label>
                        <select
                          value={followUpType}
                          onChange={(e) => setFollowUpType(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 !text-[14px] outline-none focus:border-[#168BD2]"
                        >
                          <option value="">เลือกประเภทงาน</option>
                          <option value="phone">ติดตามผู้ป่วยไม่รับโทรศัพท์ / คอนเฟิร์มนัดหมาย</option>
                          <option value="payment">ติดตามยอดค้างชำระ</option>
                          <option value="custom">ระบุเอง</option>
                        </select>
                      </div>

                      {/* แสดงฟอร์มเมื่อเลือกประเภทงาน */}
                      {followUpType && (
                        <div className="space-y-3 rounded-xl bg-slate-50 p-3">
                          {followUpType !== "custom" && (
                            <>
                              {/* HN */}
                              <div>
                                <label className="mb-1 block text-[14px] text-slate-600">
                                  HN
                                </label>
                                <input
                                  type="text"
                                  inputMode="numeric"
                                  maxLength={8}
                                  value={followUpHN}
                                  onChange={(e) =>
                                    setFollowUpHN(
                                      e.target.value.replace(/\D/g, "").slice(0, 8)
                                    )
                                  }
                                  placeholder="กรอก HN 8 หลัก"
                                  className={`w-full rounded-xl border bg-white px-3 py-2.5 text-[14px] outline-none transition ${isHNIncomplete
                                    ? "border-red-500 focus:border-red-500"
                                    : "border-slate-200 focus:border-[#168BD2]"
                                    }`}
                                />

                                {isHNIncomplete && (
                                  <p className="mt-1 text-[12px] text-red-500">
                                    HN ต้องครบ 8 หลัก
                                  </p>
                                )}
                              </div>

                              {/* ชื่อผู้ป่วย */}
                              <div>
                                <label className="mb-1 block text-[14px] text-slate-600">
                                  ชื่อ-นามสกุลผู้ป่วย
                                </label>
                                <input
                                  type="text"
                                  value={followUpPatient}
                                  onChange={(e) => setFollowUpPatient(e.target.value)}
                                  placeholder="กรอกชื่อผู้ป่วย"
                                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[14px] outline-none focus:border-[#168BD2]"
                                />
                              </div>

                              {/* ยอดค้างชำระ */}
                              {followUpType === "payment" && (
                                <div>
                                  <label className="mb-1 block text-[14px] text-slate-600">
                                    ยอดค้างชำระ (บาท)
                                  </label>
                                  <input
                                    type="number"
                                    min="0"
                                    value={followUpAmount}
                                    onChange={(e) => setFollowUpAmount(e.target.value)}
                                    placeholder="ระบุจำนวนเงิน"
                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[14px] outline-none focus:border-[#168BD2]"
                                  />
                                </div>
                              )}
                            </>
                          )}

                          {/* รายละเอียดเพิ่มเติม */}
                          <div>
                            <label className="mb-1 block text-[14px] text-slate-600">
                              รายละเอียดเพิ่มเติม (ไม่บังคับ)
                            </label>
                            <textarea
                              rows={2}
                              value={followUpDetail}
                              onChange={(e) =>
                                setFollowUpDetail(e.target.value)
                              }
                              placeholder="รายละเอียดการติดตาม..."
                              className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[14px] outline-none focus:border-[#168BD2]"
                            />
                          </div>

                          {/* วันที่แจ้งเตือน */}
                          <div>
                            <label className="mb-1 block text-[14px] font-medium text-slate-600">
                              วันที่ต้องการให้แจ้งเตือน
                            </label>
                            <DatePicker
                              selected={
                                followUpDate
                                  ? new Date(followUpDate + "T00:00:00")
                                  : null
                              }
                              onChange={(date: Date | null) => {
                                if (date) {
                                  const year = date.getFullYear();
                                  const month = String(date.getMonth() + 1).padStart(2, "0");
                                  const day = String(date.getDate()).padStart(2, "0");
                                  setFollowUpDate(`${year}-${month}-${day}`);
                                } else {
                                  setFollowUpDate("");
                                }
                              }}
                              dateFormat="dd/MM/yyyy"
                              locale={th}
                              placeholderText="เลือกวันที่แจ้งเตือน"
                              minDate={todayDate}
                              showPopperArrow={false}
                              className="!text-[14px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-[#168BD2]"
                              wrapperClassName="w-full"
                            />
                          </div>

                          {/* เพิ่มงานติดตาม */}
                          <button
                            type="button"
                            disabled={
                              !followUpDate ||
                              (followUpType !== "custom" &&
                                (followUpHN.length !== 8 || !followUpPatient.trim())) ||
                              !followUpType
                            }
                            onClick={() => {
                              setFollowUpTasks((prev) => [
                                ...prev,
                                {
                                  id: Date.now(),
                                  type: followUpType,
                                  hn: followUpHN,
                                  patient: followUpPatient,
                                  detail: followUpDetail,
                                  amount: followUpAmount,
                                  notifyDate: followUpDate,
                                  status: "รอดำเนินการ",
                                },
                              ]);

                              setFollowUpType("");
                              setFollowUpHN("");
                              setFollowUpPatient("");
                              setFollowUpDetail("");
                              setFollowUpAmount("");
                              setFollowUpDate("");
                            }}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#168BD2] px-4 py-2.5 text-[14px] font-medium text-white transition hover:bg-[#1178B8] disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Plus size={16} />
                            เพิ่มงานติดตาม
                          </button>
                        </div>
                      )}
                    </>
                  )}

                  {/* รายการงานติดตามที่เพิ่มแล้ว */}
                  {followUpTasks.length > 0 && (
                    <div className="mt-4 space-y-3">
                      {followUpTasks.map((task) => (
                        <div
                          key={task.id}
                          className="rounded-xl border border-slate-200 bg-white p-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[14px] font-semibold text-slate-700">
                              {task.type === "phone"
                                ? "📞 ติดตามผู้ป่วยไม่รับโทรศัพท์ / คอนเฟิร์มนัดหมาย"
                                : task.type === "payment"
                                  ? "💰 ติดตามยอดค้างชำระ"
                                  : "📝 งานติดตาม (ระบุเอง)"}
                            </p>

                            <button
                              type="button"
                              onClick={() =>
                                setFollowUpTasks((prev) =>
                                  prev.filter((item) => item.id !== task.id)
                                )
                              }
                              className="text-slate-400 hover:text-red-500"
                              title="ลบรายการ"
                            >
                              <X size={16} />
                            </button>
                          </div>

                          <div className="mt-2 space-y-1 text-[14px] text-slate-500">
                            {task.type !== "custom" && (
                              <>
                                <p>HN: {task.hn}</p>
                                <p>ชื่อ: {task.patient}</p>
                              </>
                            )}

                            {task.type === "payment" && (
                              <p>
                                ยอดค้าง: {Number(task.amount).toLocaleString()} บาท
                              </p>
                            )}

                            {task.detail && <p>รายละเอียด: {task.detail}</p>}

                            <p className="flex items-center gap-1 text-[#168BD2]">
                              <CalendarDays size={14} />
                              แจ้งเตือนวันที่{" "}
                              {task.notifyDate.split("-").reverse().join("/")}
                            </p>
                          </div>

                          <div className="mt-2 flex justify-end">
                            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-600">
                              {task.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div >

          ) : activeMenu === "สถิติ" ||
            activeMenu === "Export รายงาน" ||
            activeMenu === "ตั้งค่าระบบ" ||
            activeMenu === "ประวัติการใช้งาน" ? (
            <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#168BD2]">
                {activeMenu === "สถิติ" ? (
                  <ChartNoAxesCombined size={26} />
                ) : activeMenu === "Export รายงาน" ? (
                  <FileText size={26} />
                ) : activeMenu === "ตั้งค่าระบบ" ? (
                  <Settings size={26} />
                ) : (
                  <History size={26} />
                )}
              </div>

              <h2 className="text-lg font-semibold text-slate-700">
                {activeMenu}
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                ยังไม่ได้ทำ รอแพร้บ
              </p>
            </div>
          ) : null
          }

          {/* Login Overlay */}
          {
            !authChecked || !currentUser ? (
              <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
                <div className="w-full max-w-[420px] rounded-3xl bg-white p-7 shadow-2xl sm:p-9">

                  {/* Logo */}
                  <div className="mb-6 flex justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF6FD] text-[#168BD2]">
                      <Stethoscope size={32} />
                    </div>
                  </div>

                  {/* Title */}
                  <div className="mb-7 text-center">
                    <h1 className="text-xl font-semibold text-slate-800">
                      ระบบบริหารงาน Telemed
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                      กรุณาเข้าสู่ระบบเพื่อใช้งาน
                    </p>
                  </div>

                  {!authChecked ? (
                    <div className="flex flex-col items-center py-8">
                      <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-[#168BD2]" />
                      <p className="mt-4 text-sm text-slate-400">
                        กรุณารอสักครู่...
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleLogin();
                      }}
                      className="space-y-5"
                    >
                      {/* Username */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                          ชื่อผู้ใช้งาน
                        </label>

                        <select
                          value={selectedUser}
                          onChange={(e) => {
                            setSelectedUser(e.target.value);
                            setLoginError("");
                          }}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[13px] text-slate-700 outline-none transition focus:border-[#168BD2] focus:ring-2 focus:ring-blue-100"                  >
                          <option value="">เลือกชื่อผู้ใช้งาน</option>
                          {USERS.map((user) => (
                            <option key={user.id} value={user.id}>
                              {user.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Password */}
                      <div>
                        <label className="mb-2 block text-[14px] font-medium text-slate-700">
                          รหัสผ่าน
                        </label>

                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => {
                              setPassword(e.target.value);
                              setLoginError("");
                            }}
                            placeholder="กรอกรหัสผ่าน"
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-[14px] outline-none transition focus:border-[#168BD2] focus:ring-2 focus:ring-blue-100"
                          />

                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                          >
                            {showPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Error */}
                      {loginError && (
                        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-500">
                          {loginError}
                        </div>
                      )}

                      {/* Login button */}
                      <button
                        type="submit"
                        disabled={loginLoading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#168BD2] py-3 text-sm font-medium text-white transition hover:bg-[#1178B8] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <LockKeyhole size={17} />
                        {loginLoading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            ) : null
          }
        </div >
      </main >
    </div >
  );
}
