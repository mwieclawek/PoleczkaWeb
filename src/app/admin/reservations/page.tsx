"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { ReservationNotifications } from "@/lib/reservations-store";
import {
  Bell,
  CheckCircle,
  XCircle,
  Clock,
  Calendar as CalendarIcon,
  User,
  Phone,
  Mail,
  Users,
  FileText,
  Volume2,
  VolumeX,
  Filter,
  Check,
  X,
  WifiOff,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

type FirestoreTimestampLike = string | { toDate?: () => Date };

export interface ReservationItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  notes?: string;
  status: "pending" | "confirmed" | "rejected";
  createdAt?: FirestoreTimestampLike;
  notifications?: ReservationNotifications;
}

function getSortKey(item: ReservationItem): string {
  const raw = item.createdAt;
  if (typeof raw === "string") return raw;
  if (raw && typeof raw === "object" && typeof raw.toDate === "function") {
    try {
      return raw.toDate().toISOString();
    } catch {
      // Fallback to date
    }
  }
  return item.date || "";
}

function deduplicateReservations(items: ReservationItem[]): ReservationItem[] {
  const map = new Map<string, ReservationItem>();

  for (const item of items) {
    if (!item || !item.name) continue;

    const normName = item.name.trim().toLowerCase();
    const normPhone = item.phone ? item.phone.trim() : "";
    const key = `${normName}_${normPhone}_${item.date}_${item.time}`;

    const existing = map.get(key);
    if (!existing) {
      map.set(key, item);
    } else {
      const finalStatus =
        existing.status !== "pending"
          ? existing.status
          : item.status !== "pending"
          ? item.status
          : "pending";

      const preferredId = existing.id.startsWith("res_")
        ? existing.id
        : item.id;

      map.set(key, {
        ...existing,
        ...item,
        id: preferredId,
        email: item.email?.trim() || existing.email || "",
        phone: item.phone?.trim() || existing.phone || "",
        notes: item.notes?.trim() || existing.notes,
        status: finalStatus,
        notifications:
          existing.notifications || item.notifications
            ? { ...existing.notifications, ...item.notifications }
            : undefined,
      });
    }
  }

  return Array.from(map.values()).sort((a, b) =>
    getSortKey(b).localeCompare(getSortKey(a))
  );
}

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<ReservationItem[]>([]);
  const [localReservations, setLocalReservations] = useState<ReservationItem[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [activeTab, setActiveTab] = useState<
    "pending" | "confirmed" | "rejected" | "all"
  >("all");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isAudioUnlocked, setIsAudioUnlocked] = useState<boolean>(false);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);
  const [serverReservations, setServerReservations] = useState<ReservationItem[]>([]);
  const [statusFeedback, setStatusFeedback] = useState<{
    type: "success" | "warning";
    message: string;
  } | null>(null);

  // Update status in localStorage
  const updateLocalStatus = (id: string, status: "confirmed" | "rejected") => {
    try {
      const stored: ReservationItem[] = JSON.parse(
        localStorage.getItem("poleczka_reservations") || "[]"
      );
      const updated = stored.map((r) => (r.id === id ? { ...r, status } : r));
      localStorage.setItem("poleczka_reservations", JSON.stringify(updated));
      setLocalReservations(updated);
    } catch {}
  };

  const audioCtxRef = useRef<AudioContext | null>(null);
  const chimeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // --- Audio helpers ---
  const playChime = () => {
    try {
      if (!audioCtxRef.current) {
        const win = window as Window & {
          webkitAudioContext?: typeof AudioContext;
        };
        const Ctx = window.AudioContext || win.webkitAudioContext;
        if (!Ctx) return;
        audioCtxRef.current = new Ctx();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;

      // Harmonics: E5 + G#5 "ding-dong"
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(659.25, now);
      gain1.gain.setValueAtTime(0.3, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.5);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(830.61, now + 0.2);
      gain2.gain.setValueAtTime(0.4, now + 0.2);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.2);
      osc2.stop(now + 0.8);
    } catch (e) {
      console.warn("AudioContext error:", e);
    }
  };

  const unlockAudio = () => {
    try {
      const win = window as Window & {
        webkitAudioContext?: typeof AudioContext;
      };
      const Ctx = window.AudioContext || win.webkitAudioContext;
      if (!Ctx) {
        setIsAudioUnlocked(true);
        return;
      }
      audioCtxRef.current = new Ctx();
      audioCtxRef.current.resume().then(() => {
        setIsAudioUnlocked(true);
        playChime();
      });
    } catch {
      setIsAudioUnlocked(true);
    }
  };

  // Fetch reservations from server API poller
  const apiPollRef = useRef<NodeJS.Timeout | null>(null);

  // --- Firestore real-time listener & API poller ---
  useEffect(() => {
    let mounted = true;

    const fetchServer = async () => {
      try {
        const res = await fetch("/api/reservations/list");
        if (res.ok && mounted) {
          const data = await res.json();
          if (data.ok && Array.isArray(data.reservations)) {
            setServerReservations(data.reservations);
          }
        }
      } catch {}
    };

    const loadLocal = () => {
      if (!mounted) return;
      try {
        const stored = JSON.parse(
          localStorage.getItem("poleczka_reservations") || "[]"
        ) as ReservationItem[];
        setLocalReservations(stored);
      } catch {
        setLocalReservations([]);
      }
    };

    // Initial load
    loadLocal();
    fetchServer();

    // Query without orderBy to avoid requiring a Firestore composite index on production
    const q = collection(db, "reservations");

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!mounted) return;
        setFirebaseError(null);
        const items: ReservationItem[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ReservationItem, "id">),
        }));
        setReservations(items);
      },
      (error) => {
        console.warn("Firestore onSnapshot warning:", error);
      }
    );

    // Clear any previous interval before setting a new one (safety)
    if (apiPollRef.current) {
      clearInterval(apiPollRef.current);
    }

    apiPollRef.current = setInterval(() => {
      loadLocal();
      fetchServer();
    }, 180000); // 3 minuty

    return () => {
      mounted = false;
      unsubscribe();
      if (apiPollRef.current) {
        clearInterval(apiPollRef.current);
        apiPollRef.current = null;
      }
    };
  }, []);

  // Merge Firestore + server API + localStorage reservations (deduplicate by key/id)
  const allReservations = deduplicateReservations([
    ...reservations,
    ...serverReservations,
    ...localReservations,
  ]);

  // --- Chime loop when there are pending reservations ---
  useEffect(() => {
    const hasPending = allReservations.some((r) => r.status === "pending");

    if (hasPending && soundEnabled && isAudioUnlocked) {
      playChime();
      if (!chimeIntervalRef.current) {
        chimeIntervalRef.current = setInterval(() => playChime(), 3000);
      }
    } else {
      if (chimeIntervalRef.current) {
        clearInterval(chimeIntervalRef.current);
        chimeIntervalRef.current = null;
      }
    }

    return () => {
      if (chimeIntervalRef.current) {
        clearInterval(chimeIntervalRef.current);
        chimeIntervalRef.current = null;
      }
    };
  }, [allReservations, soundEnabled, isAudioUnlocked]);

  // Derive active pending modal from merged reservations (no cascading setState in useEffect)
  const activeModal =
    allReservations.find((r) => r.status === "pending") ?? null;

  // --- Update reservation status (server API single source of truth + Firestore fallback) ---
  const updateReservationStatus = async (
    id: string,
    status: "confirmed" | "rejected"
  ) => {
    const targetItem = allReservations.find((r) => r.id === id);

    // Optimistically update UI states immediately
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    setServerReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    if (id.startsWith("local_")) {
      updateLocalStatus(id, status);
    }

    // Call server API route first (persists status & dispatches Resend email + Zadarma SMS)
    let apiSucceeded = false;
    try {
      const res = await fetch("/api/reservations/update-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status, reservation: targetItem }),
      });
      apiSucceeded = res.ok;
      if (res.ok) {
        const json = (await res.json()) as {
          emailSent?: boolean;
          skippedDuplicate?: boolean;
          notifications?: ReservationNotifications;
        };
        if (json.notifications) {
          setReservations((prev) =>
            prev.map((r) =>
              r.id === id
                ? { ...r, status, notifications: json.notifications }
                : r
            )
          );
          setServerReservations((prev) =>
            prev.map((r) =>
              r.id === id
                ? { ...r, status, notifications: json.notifications }
                : r
            )
          );
        }

        const statusWord = status === "confirmed" ? "potwierdzeniu" : "odmowie";
        if (json.emailSent) {
          setStatusFeedback({
            type: "success",
            message: `Zapisano status i wysłano e-mail z informacją o ${statusWord} do gościa (${targetItem?.name || id}).`,
          });
        } else if (json.notifications?.lastError) {
          setStatusFeedback({
            type: "warning",
            message: `Status zapisany, ale wysyłka e-maila (${statusWord}) zgłosiła problem: ${json.notifications.lastError}`,
          });
        } else if (json.skippedDuplicate) {
          setStatusFeedback({
            type: "success",
            message: `Status i e-mail dla tej rezerwacji były już wcześniej wysłane.`,
          });
        }
      }
    } catch (err) {
      console.error("API update status error:", err);
      setStatusFeedback({
        type: "warning",
        message:
          "Nie udało się połączyć z API powiadomień podczas aktualizacji statusu.",
      });
    }

    if (!apiSucceeded && !id.startsWith("local_")) {
      try {
        await updateDoc(doc(db, "reservations", id), { status });
      } catch (err) {
        console.warn("Firestore status update warning:", err);
      }
    }
  };

  // --- Filtering ---
  const filteredReservations = allReservations.filter((r) => {
    const matchesDate = !selectedDate || r.date === selectedDate;
    const matchesStatus = activeTab === "all" || r.status === activeTab;
    return matchesDate && matchesStatus;
  });

  const pendingCount = allReservations.filter(
    (r) => r.status === "pending" && (!selectedDate || r.date === selectedDate)
  ).length;
  const confirmedCount = allReservations.filter(
    (r) => r.status === "confirmed" && (!selectedDate || r.date === selectedDate)
  ).length;
  const rejectedCount = allReservations.filter(
    (r) => r.status === "rejected" && (!selectedDate || r.date === selectedDate)
  ).length;
  const allCount = allReservations.filter(
    (r) => !selectedDate || r.date === selectedDate
  ).length;

  const getStatusBadgeText = (status: ReservationItem["status"]) =>
    status === "pending"
      ? "Oczekująca"
      : status === "confirmed"
      ? "Potwierdzona"
      : "Odrzucona";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-amber-400">
              Panel Rezerwacji Tabletu
            </h1>
            <Badge
              variant="outline"
              className="bg-amber-400/10 text-amber-400 border-amber-400/30"
            >
              Bistro Poleczka
            </Badge>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Obsługa restauracji i powiadomienia w czasie rzeczywistym
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!isAudioUnlocked ? (
            <Button
              onClick={unlockAudio}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold gap-2 animate-pulse"
            >
              <Volume2 className="w-4 h-4" />
              Włącz dźwięk tabletu
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={
                soundEnabled
                  ? "border-amber-500/50 text-amber-400"
                  : "border-slate-700 text-slate-400"
              }
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 mr-2" />
              ) : (
                <VolumeX className="w-4 h-4 mr-2" />
              )}
              {soundEnabled ? "Dźwięk aktywny" : "Wyciszony"}
            </Button>
          )}

          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5">
            <CalendarIcon className="w-4 h-4 text-amber-400" />
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent border-none text-sm h-8 w-36 p-0 focus-visible:ring-0 text-slate-100"
            />
            {selectedDate && (
              <button
                onClick={() => setSelectedDate("")}
                className="text-slate-400 hover:text-slate-200 transition-colors text-xs font-medium"
                title="Pokaż wszystkie daty"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Notification dispatch feedback */}
      {statusFeedback && (
        <div
          className={`max-w-7xl mx-auto mb-6 rounded-2xl p-4 flex items-center justify-between gap-3 text-sm border ${
            statusFeedback.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-amber-500/10 border-amber-500/30 text-amber-300"
          }`}
        >
          <span>{statusFeedback.message}</span>
          <button
            type="button"
            onClick={() => setStatusFeedback(null)}
            className="text-xs underline shrink-0"
          >
            Zamknij
          </button>
        </div>
      )}

      {/* Firebase warning */}
      {firebaseError && (
        <div className="max-w-7xl mx-auto mb-6 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-2xl p-4 flex items-start gap-3 text-sm">
          <WifiOff className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold mb-1">Połączenie z bazą niedostępne</p>
            <p className="text-amber-400/70">{firebaseError}</p>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto space-y-8">
        {/* Status tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(
            [
              {
                key: "pending",
                label: "Oczekujące",
                count: pendingCount,
                activeClass: "bg-amber-500/10 border-amber-500/50 text-amber-400",
                icon: Clock,
                ping: pendingCount > 0,
              },
              {
                key: "confirmed",
                label: "Potwierdzone",
                count: confirmedCount,
                activeClass:
                  "bg-emerald-500/10 border-emerald-500/50 text-emerald-400",
                icon: CheckCircle,
                ping: false,
              },
              {
                key: "rejected",
                label: "Odrzucone",
                count: rejectedCount,
                activeClass: "bg-rose-500/10 border-rose-500/50 text-rose-400",
                icon: XCircle,
                ping: false,
              },
              {
                key: "all",
                label: "Wszystkie",
                count: allCount,
                activeClass: "bg-blue-500/10 border-blue-500/50 text-blue-400",
                icon: Filter,
                ping: false,
              },
            ] as const
          ).map(({ key, label, count, activeClass, icon: Icon, ping }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`p-4 rounded-2xl border transition-all text-left relative overflow-hidden ${
                activeTab === key
                  ? activeClass
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium">{label}</span>
                <Icon className="w-5 h-5 opacity-80" />
              </div>
              <div className="text-3xl font-bold mt-2">{count}</div>
              {ping && (
                <span className="absolute top-3 right-3 w-3 h-3 bg-amber-400 rounded-full animate-ping" />
              )}
            </button>
          ))}
        </div>

        {/* Reservation list */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-slate-200">
              {selectedDate ? (
                <>Lista rezerwacji na dzień:{" "}
                <span className="text-amber-400">{selectedDate}</span></>
              ) : (
                <>Wszystkie rezerwacje</>
              )}
            </h2>
            <span className="text-xs text-slate-400">
              Łącznie: {filteredReservations.length}
            </span>
          </div>

          {filteredReservations.length === 0 ? (
            <Card className="bg-slate-900/50 border-slate-800 text-center py-12">
              <CardContent className="space-y-3">
                <Clock className="w-12 h-12 text-slate-600 mx-auto" />
                <p className="text-slate-400 text-base">
                  Brak rezerwacji w wybranym dniu i filtrze.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredReservations.map((item) => (
                <Card
                  key={item.id}
                  className={`bg-slate-900 border transition-all hover:border-slate-700 ${
                    item.status === "pending"
                      ? "border-amber-500/50 shadow-lg shadow-amber-500/5"
                      : item.status === "confirmed"
                      ? "border-emerald-500/30"
                      : "border-rose-500/30 opacity-75"
                  }`}
                >
                  <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                    <div className="space-y-1">
                      <CardTitle className="text-lg font-bold text-slate-100 flex items-center gap-2">
                        <User className="w-4 h-4 text-amber-400" />
                        {item.name}
                      </CardTitle>
                      <CardDescription className="text-xs text-slate-400 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        {item.date} godz.{" "}
                        <span className="font-semibold text-slate-200">
                          {item.time}
                        </span>
                      </CardDescription>
                    </div>

                    <Badge
                      className={
                        item.status === "pending"
                          ? "bg-amber-400/20 text-amber-400 border-amber-400/30"
                          : item.status === "confirmed"
                          ? "bg-emerald-400/20 text-emerald-400 border-emerald-400/30"
                          : "bg-rose-400/20 text-rose-400 border-rose-400/30"
                      }
                    >
                      {getStatusBadgeText(item.status)}
                    </Badge>
                  </CardHeader>

                  <CardContent className="space-y-3 text-sm pt-0">
                    <div className="bg-slate-950/60 p-3 rounded-xl space-y-1.5 border border-slate-800/80">
                      <div className="flex items-center gap-2 text-slate-300">
                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                        <a href={`tel:${item.phone}`} className="hover:underline font-mono">
                          {item.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 text-xs">
                        <Mail className="w-3.5 h-3.5 text-slate-500" />
                        <span className="truncate">{item.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <Users className="w-3.5 h-3.5 text-amber-400" />
                        <span>
                          Liczba osób:{" "}
                          <strong className="text-slate-100">{item.guests}</strong>
                        </span>
                      </div>
                      {item.notes && (
                        <div className="flex items-start gap-2 text-slate-400 text-xs pt-1 border-t border-slate-800 mt-1">
                          <FileText className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                          <span className="italic">&ldquo;{item.notes}&rdquo;</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      <Button
                        size="sm"
                        onClick={() => updateReservationStatus(item.id, "confirmed")}
                        disabled={item.status === "confirmed"}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-medium gap-1 text-xs"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Zaakceptuj
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateReservationStatus(item.id, "rejected")}
                        disabled={item.status === "rejected"}
                        className="flex-1 border-rose-500/40 text-rose-400 hover:bg-rose-500/10 text-xs gap-1"
                      >
                        <X className="w-3.5 h-3.5" />
                        Odrzuć
                      </Button>
                      {(item.status === "confirmed" || item.status === "rejected") &&
                        item.email &&
                        !item.notifications?.decisionEmailSentAt && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateReservationStatus(item.id, item.status as "confirmed" | "rejected")}
                            className="w-full border-amber-500/40 text-amber-300 hover:bg-amber-500/10 text-xs gap-1"
                          >
                            <Send className="w-3.5 h-3.5" />
                            Wyślij e-mail ponownie
                          </Button>
                        )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Pending reservation alert modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-900 border-2 border-amber-400 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl shadow-amber-500/20 space-y-6 relative">
            <div className="flex items-center gap-3 text-amber-400 border-b border-slate-800 pb-4">
              <div className="p-3 bg-amber-400/10 rounded-2xl animate-bounce">
                <Bell className="w-8 h-8 text-amber-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-100">
                  NOWA REZERWACJA!
                </h3>
                <p className="text-xs text-amber-400 font-medium">
                  Oczekuje na decyzję obsługi
                </p>
              </div>
            </div>

            <div className="space-y-3 bg-slate-950 p-5 rounded-2xl border border-slate-800 text-slate-200">
              <div className="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span className="text-slate-400 text-sm">Imię i nazwisko:</span>
                <span className="font-bold text-lg text-slate-100">
                  {activeModal.name}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span className="text-slate-400 text-sm">Telefon:</span>
                <a
                  href={`tel:${activeModal.phone}`}
                  className="font-mono font-bold text-amber-400 text-base"
                >
                  {activeModal.phone}
                </a>
              </div>
              <div className="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span className="text-slate-400 text-sm">Data i godzina:</span>
                <span className="font-semibold text-slate-100">
                  {activeModal.date} godz. {activeModal.time}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span className="text-slate-400 text-sm">Liczba osób:</span>
                <span className="font-semibold text-slate-100">
                  {activeModal.guests}
                </span>
              </div>
              {activeModal.notes && (
                <div className="pt-1">
                  <span className="text-slate-400 text-xs block mb-1">Uwagi:</span>
                  <p className="text-xs italic bg-slate-900 p-2 rounded border border-slate-800">
                    &ldquo;{activeModal.notes}&rdquo;
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                onClick={() => updateReservationStatus(activeModal.id, "confirmed")}
                className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base rounded-xl gap-2 shadow-lg shadow-emerald-600/20"
              >
                <CheckCircle className="w-5 h-5" />
                ZAAKCEPTUJ
              </Button>
              <Button
                variant="outline"
                onClick={() => updateReservationStatus(activeModal.id, "rejected")}
                className="flex-1 h-12 border-rose-500/50 text-rose-400 hover:bg-rose-500/10 font-bold text-base rounded-xl gap-2"
              >
                <XCircle className="w-5 h-5" />
                ODRZUĆ
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
