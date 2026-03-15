"use client";

import { Layout } from "@/components/layouts/layout";
import { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import { Users, MapPin, TrendingUp, Building2, ChevronRight } from "lucide-react";
import { mockMembers } from "@/lib/mock-data/members.mock";
import { mockDPW, mockDPC, mockRanting } from "@/lib/mock-data/wilayah.mock";

// ── Helpers ───────────────────────────────────────────────────────────────────
const pct = (a: number, b: number) => b === 0 ? 0 : Math.round((a / b) * 100);
const statusColor = (val: number, threshold: number) =>
  val >= threshold ? "#01B883" : val >= threshold * 0.7 ? "#B79500" : "#941D49";

// ── Types ─────────────────────────────────────────────────────────────────────
type Level = "nasional" | "provinsi" | "kabkota" | "kecamatan";

// ── Sub-components ────────────────────────────────────────────────────────────
function ProgressBar({ value, threshold }: { value: number; threshold: number }) {
  const color = statusColor(value, threshold);
  return (
    <div style={{ position: "relative", marginTop: 4 }}>
      <div style={{ background: "#E1E1E1", borderRadius: 6, height: 7, overflow: "hidden" }}>
        <div style={{ width: `${Math.min(value, 100)}%`, height: "100%", background: color, borderRadius: 6, transition: "width 0.5s ease" }} />
      </div>
      <div style={{ position: "absolute", top: -4, left: `${Math.min(threshold, 99)}%`, width: 2, height: 15, background: "#CACACA", borderRadius: 1 }} />
    </div>
  );
}

function SyaratBadge({ met, label }: { met: boolean; label: string }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "3px 10px", borderRadius: 20, fontSize: 10, fontWeight: 700,
      background: met ? "rgba(1,184,131,0.10)" : "rgba(148,29,73,0.10)",
      color: met ? "#01B883" : "#941D49",
      border: `1px solid ${met ? "rgba(1,184,131,0.28)" : "rgba(148,29,73,0.28)"}`,
      whiteSpace: "nowrap" as const,
    }}>
      {met ? "✓" : "✗"} {label}
    </span>
  );
}

interface TooltipPayloadItem { value: number; }
interface BarTooltipProps { active?: boolean; payload?: TooltipPayloadItem[]; label?: string; }
const CustomBarTooltip = ({ active, payload, label }: BarTooltipProps) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#0E5A38", border: "1px solid #2C9C49", borderRadius: 10, padding: "10px 14px" }}>
      <p style={{ color: "#B0F5AE", fontSize: 11, fontWeight: 700, marginBottom: 4 }}>{label}</p>
      <p style={{ color: "#fff", fontSize: 15, fontWeight: 700 }}>{payload[0].value.toLocaleString("id-ID")} anggota</p>
    </div>
  );
};

const anggotaPerBulan = [
  { bulan: "Jan", anggota: 1240 }, { bulan: "Feb", anggota: 870 },  { bulan: "Mar", anggota: 1560 },
  { bulan: "Apr", anggota: 2100 }, { bulan: "Mei", anggota: 1890 }, { bulan: "Jun", anggota: 3200 },
  { bulan: "Jul", anggota: 2750 }, { bulan: "Agu", anggota: 3100 }, { bulan: "Sep", anggota: 2400 },
  { bulan: "Okt", anggota: 4100 }, { bulan: "Nov", anggota: 3700 }, { bulan: "Des", anggota: 5200 },
];

// ── Cascade Filter Component ──────────────────────────────────────────────────
interface CascadeFilterProps {
  provinsi: string;
  kabKota: string;
  kecamatan: string;
  onProvinsiChange: (v: string) => void;
  onKabKotaChange: (v: string) => void;
  onKecamatanChange: (v: string) => void;
  level: Level;
}

function CascadeFilter({
                         provinsi, kabKota, kecamatan,
                         onProvinsiChange, onKabKotaChange, onKecamatanChange,
                         level,
                       }: CascadeFilterProps) {
  const kabKotaOptions = provinsi
    ? mockDPC.filter(d => d.provinsi === provinsi).map(d => d.kabKota)
    : [];
  const kecamatanOptions = kabKota
    ? mockRanting.filter(r => r.kabKota === kabKota).map(r => r.kecamatan)
    : [];

  const chevronIcon = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238C8E8C' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`;

  const selectStyle: React.CSSProperties = {
    padding: "8px 12px", paddingRight: 32,
    borderRadius: 10, border: "1px solid #E1E1E1",
    fontSize: 13, fontWeight: 600, color: "#0E5A38",
    backgroundColor: "#fff",
    backgroundImage: chevronIcon,
    backgroundRepeat: "no-repeat", backgroundPosition: "right 10px center",
    outline: "none", cursor: "pointer", minWidth: 180,
    appearance: "none" as const,
  };
  const selectDisabledStyle: React.CSSProperties = {
    ...selectStyle, color: "#CACACA", cursor: "not-allowed", backgroundColor: "#FAFAFA",
  };

  const activePillStyle = (active: boolean): React.CSSProperties => ({
    padding: "2px 10px", borderRadius: 20, fontSize: 10, fontWeight: 700,
    background: active ? "rgba(14,90,56,0.08)" : "transparent",
    color: active ? "#0E5A38" : "#CACACA",
    border: active ? "1px solid rgba(14,90,56,0.2)" : "1px solid transparent",
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      {/* Level pills */}
      <div style={{ display: "flex", gap: 4, marginRight: 8 }}>
        {(["nasional","provinsi","kabkota","kecamatan"] as Level[]).map((l, i) => {
          const labels = ["Nasional","Provinsi","Kab/Kota","Kecamatan"];
          return (
            <span key={l} style={activePillStyle(level === l)}>{labels[i]}</span>
          );
        })}
      </div>

      <div style={{ width: 1, height: 24, background: "#E1E1E1" }} />

      {/* Provinsi */}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <label style={{ fontSize: 10, fontWeight: 700, color: "#8C8E8C", letterSpacing: "0.08em", textTransform: "uppercase" }}>Provinsi</label>
        <select value={provinsi} onChange={e => onProvinsiChange(e.target.value)} style={selectStyle}>
          <option value="">Semua Provinsi</option>
          {mockDPW.map(d => <option key={d.provinsi} value={d.provinsi}>{d.provinsi}</option>)}
        </select>
      </div>

      {provinsi && <ChevronRight size={14} color="#CACACA" />}

      {/* Kab/Kota — hanya aktif jika provinsi dipilih */}
      {provinsi && (
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <label style={{ fontSize: 10, fontWeight: 700, color: "#8C8E8C", letterSpacing: "0.08em", textTransform: "uppercase" }}>Kab/Kota</label>
          <select value={kabKota} onChange={e => onKabKotaChange(e.target.value)} style={selectStyle}>
            <option value="">Semua Kab/Kota</option>
            {kabKotaOptions.map(k => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
      )}

      {kabKota && <ChevronRight size={14} color="#CACACA" />}

      {/* Kecamatan — hanya aktif jika kab/kota dipilih */}
      {kabKota && (
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <label style={{ fontSize: 10, fontWeight: 700, color: "#8C8E8C", letterSpacing: "0.08em", textTransform: "uppercase" }}>Kecamatan</label>
          <select
            value={kecamatan}
            onChange={e => onKecamatanChange(e.target.value)}
            style={kecamatanOptions.length > 0 ? selectStyle : selectDisabledStyle}
            disabled={kecamatanOptions.length === 0}
          >
            <option value="">Semua Kecamatan</option>
            {kecamatanOptions.map(k => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
      )}

      {/* Reset */}
      {provinsi && (
        <button
          onClick={() => { onProvinsiChange(""); onKabKotaChange(""); onKecamatanChange(""); }}
          style={{ padding: "8px 14px", borderRadius: 10, border: "1px solid #E1E1E1", fontSize: 12, fontWeight: 600, color: "#8C8E8C", background: "#fff", cursor: "pointer", marginTop: 16 }}
        >
          Reset
        </button>
      )}
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [selectedProvinsi,  setSelectedProvinsi]  = useState("");
  const [selectedKabKota,   setSelectedKabKota]   = useState("");
  const [selectedKecamatan, setSelectedKecamatan] = useState("");

  const handleProvinsiChange = (v: string) => {
    setSelectedProvinsi(v);
    setSelectedKabKota("");
    setSelectedKecamatan("");
  };
  const handleKabKotaChange = (v: string) => {
    setSelectedKabKota(v);
    setSelectedKecamatan("");
  };

  // Level aktif saat ini
  const level: Level = selectedKecamatan
    ? "kecamatan"
    : selectedKabKota
      ? "kabkota"
      : selectedProvinsi
        ? "provinsi"
        : "nasional";

  // ── Data sesuai level ──
  const dpw     = useMemo(() => selectedProvinsi  ? mockDPW.find(d => d.provinsi === selectedProvinsi) : null, [selectedProvinsi]);
  const dpc     = useMemo(() => selectedKabKota   ? mockDPC.find(d => d.kabKota  === selectedKabKota)  : null, [selectedKabKota]);
  const ranting = useMemo(() => selectedKecamatan ? mockRanting.find(r => r.kecamatan === selectedKecamatan) : null, [selectedKecamatan]);

  const dpcList     = useMemo(() => selectedProvinsi  ? mockDPC.filter(d => d.provinsi === selectedProvinsi)   : [], [selectedProvinsi]);
  const rantingList = useMemo(() => selectedKabKota   ? mockRanting.filter(r => r.kabKota === selectedKabKota) : [], [selectedKabKota]);
  const anggotaList = useMemo(() => selectedKecamatan ? mockMembers.filter(m => m.kecamatan === selectedKecamatan) : [], [selectedKecamatan]);

  // ── Stat values ──
  const statNasional = useMemo(() => {
    const totalAnggota   = mockDPW.reduce((s, d) => s + d.jumlahAnggota, 0);
    const totalPerempuan = mockDPW.reduce((s, d) => s + d.jumlahPerempuan, 0);
    const provinsiAktif  = mockDPW.filter(d => d.aktif).length;
    const provinsiKantor = mockDPW.filter(d => d.kantorTetap).length;
    const pctP = pct(totalPerempuan, totalAnggota);
    return {
      totalAnggota, pctP,
      provinsiAktif, totalProvinsi: mockDPW.length, provinsiKantor,
      syarat: {
        provinsi:  provinsiAktif === mockDPW.length,
        kabKota:   mockDPW.filter(d => d.aktif).every(d => pct(d.kabKotaTercakup, d.jumlahKabKota) >= 75),
        kantor:    mockDPW.filter(d => d.aktif).every(d => d.kantorTetap),
        perempuan: pctP >= 30,
      },
    };
  }, []);

  const statProvinsi = useMemo(() => {
    if (!dpw) return null;
    const pctKK = pct(dpw.kabKotaTercakup, dpw.jumlahKabKota);
    const pctP  = pct(dpw.jumlahPerempuan, dpw.jumlahAnggota);
    return {
      totalAnggota: dpw.jumlahAnggota, pctKK, pctP,
      aktif: dpcList.filter(d => d.aktif).length,
      syarat: { provinsi: dpw.aktif, kabKota: pctKK >= 75, kantor: dpw.kantorTetap, perempuan: pctP >= 30 },
    };
  }, [dpw, dpcList]);

  const statKabKota = useMemo(() => {
    if (!dpc) return null;
    const pKec = pct(dpc.kecamatanTercakup, dpc.jumlahKecamatan);
    const pP   = pct(dpc.jumlahPerempuan, dpc.jumlahAnggota);
    const rasioMin = Math.max(1000, Math.round(dpc.jumlahPenduduk / 1000));
    return {
      totalAnggota: dpc.jumlahAnggota, pKec, pP, rasioMin,
      aktif: rantingList.filter(r => r.aktif).length,
      syarat: { anggota: dpc.jumlahAnggota >= rasioMin, kecamatan: pKec >= 50, kantor: dpc.kantorTetap, perempuan: pP >= 30 },
    };
  }, [dpc, rantingList]);

  const statKecamatan = useMemo(() => {
    if (!ranting) return null;
    const pP = pct(ranting.jumlahPerempuan, ranting.jumlahAnggota);
    return { totalAnggota: ranting.jumlahAnggota, pP, syarat: { aktif: ranting.aktif, perempuan: pP >= 30 } };
  }, [ranting]);

  return (
    <Layout breadcrumbs={[{ name: "Dashboard", target: "/dashboard" }]}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .pbb { font-family: 'Plus Jakarta Sans','Roboto',sans-serif; background: #F5F5F5; min-height: 100vh; padding: 28px 32px; }
        .pbb-header { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
        .pbb-logo { width: 48px; height: 48px; border-radius: 12px; overflow: hidden; display: flex; align-items: center; justify-content: center; background: #fff; box-shadow: 0 2px 10px rgba(14,90,56,0.15); flex-shrink: 0; }
        .pbb-logo-img { width: 100%; height: 100%; object-fit: contain; padding: 6px; }
        .pbb-title    { font-size: 20px; font-weight: 800; color: #0E5A38; line-height: 1.1; }
        .pbb-subtitle { font-size: 11px; font-weight: 600; color: #2C9C49; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 2px; }

        .filter-bar { background: #fff; border: 1px solid #E1E1E1; border-radius: 14px; padding: 16px 20px; margin-bottom: 20px; }

        .stat-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; margin-bottom: 18px; }
        .stat-card { background: #fff; border: 1px solid #E1E1E1; border-radius: 14px; padding: 20px 22px; position: relative; overflow: hidden; transition: box-shadow 0.2s, transform 0.2s; }
        .stat-card:hover { box-shadow: 0 6px 20px rgba(44,156,73,0.12); transform: translateY(-2px); }
        .stat-accent { position: absolute; top: 0; left: 0; right: 0; height: 3px; border-radius: 14px 14px 0 0; }
        .stat-accent.dark   { background: linear-gradient(90deg,#0E5A38,#2C9C49); }
        .stat-accent.light  { background: linear-gradient(90deg,#2C9C49,#B0F5AE); }
        .stat-accent.warn   { background: linear-gradient(90deg,#B79500,#F0C040); }
        .stat-accent.danger { background: linear-gradient(90deg,#941D49,#DB131E); }
        .stat-icon-wrap { position: absolute; top: 16px; right: 16px; width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
        .stat-icon-wrap.dark   { background: rgba(14,90,56,0.10); }
        .stat-icon-wrap.light  { background: rgba(176,245,174,0.40); }
        .stat-icon-wrap.warn   { background: rgba(183,149,0,0.10); }
        .stat-icon-wrap.danger { background: rgba(148,29,73,0.10); }
        .stat-label { font-size: 10.5px; font-weight: 700; color: #8C8E8C; letter-spacing: 0.09em; text-transform: uppercase; margin-bottom: 8px; }
        .stat-value { font-size: 26px; font-weight: 800; color: #0E5A38; line-height: 1; margin-bottom: 6px; }
        .stat-value.warn   { color: #B79500; }
        .stat-value.danger { color: #941D49; }
        .stat-change { font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 3px; }
        .stat-change.up   { color: #01B883; }
        .stat-change.warn { color: #B79500; }
        .stat-change.down { color: #941D49; }

        .pemilu-banner { background: #fff; border: 1px solid #E1E1E1; border-radius: 12px; padding: 12px 18px; margin-bottom: 18px; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
        .pemilu-banner-title { font-size: 10.5px; font-weight: 700; color: #8C8E8C; letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap; }

        .chart-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 14px; margin-bottom: 18px; }
        .chart-card { background: #fff; border: 1px solid #E1E1E1; border-radius: 14px; padding: 22px 24px; }
        .card-title { font-size: 15px; font-weight: 700; color: #0E5A38; margin-bottom: 2px; }
        .card-desc  { font-size: 10.5px; font-weight: 600; color: #8C8E8C; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 16px; }

        .wilayah-row { display: flex; align-items: center; padding: 8px 10px; border-radius: 8px; transition: background 0.12s; cursor: pointer; gap: 10px; }
        .wilayah-row:hover { background: #F5F5F5; }
        .wilayah-row.inactive { cursor: default; opacity: 0.55; }

        .table-card { background: #fff; border: 1px solid #E1E1E1; border-radius: 14px; padding: 22px 24px; margin-bottom: 18px; }
        .table-top  { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
        .table-badge { background: rgba(44,156,73,0.08); border: 1px solid rgba(44,156,73,0.25); border-radius: 20px; padding: 3px 12px; font-size: 10.5px; font-weight: 700; color: #16703E; }
        .divider { height: 1px; background: #E1E1E1; margin-bottom: 10px; }
        .th-row { display: grid; gap: 8px; padding: 0 10px 8px; }
        .th { font-size: 10px; font-weight: 700; color: #8C8E8C; letter-spacing: 0.1em; text-transform: uppercase; }
        .tr { display: grid; gap: 8px; padding: 10px; border-radius: 8px; align-items: center; transition: background 0.12s; margin-bottom: 2px; }
        .tr:hover { background: #FAFAFA; }
        .td { font-size: 13px; color: #4B4B4B; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .td.id   { font-family: monospace; font-size: 11px; color: #2C9C49; }
        .td.name { font-weight: 700; color: #0E5A38; }
        .badge { display: inline-flex; align-items: center; padding: 2px 10px; border-radius: 20px; font-size: 10px; font-weight: 700; }
        .badge-ok      { background: rgba(1,184,131,0.10);  color: #01B883; border: 1px solid rgba(1,184,131,0.28); }
        .badge-pend    { background: rgba(183,149,0,0.10);  color: #B79500; border: 1px solid rgba(183,149,0,0.28); }
        .badge-ditolak { background: rgba(148,29,73,0.10);  color: #941D49; border: 1px solid rgba(148,29,73,0.28); }

        @media (max-width: 1200px) {
          .chart-grid { grid-template-columns: 1fr; }
          .stat-grid  { grid-template-columns: repeat(2,1fr); }
        }
        @media (max-width: 768px) {
          .pbb { padding: 16px; }
          .stat-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="pbb">

        {/* ── HEADER ── */}
        <div className="pbb-header">
          <div className="pbb-logo">
            <img src="/images/siapbb.png" alt="siaPBB" className="pbb-logo-img" />
          </div>
          <div>
            <div className="pbb-title">Partai Bulan Bintang</div>
            <div className="pbb-subtitle">Panel Administrasi · Data Keanggotaan</div>
          </div>
        </div>

        {/* ── CASCADE FILTER ── */}
        <div className="filter-bar">
          <CascadeFilter
            provinsi={selectedProvinsi}
            kabKota={selectedKabKota}
            kecamatan={selectedKecamatan}
            onProvinsiChange={handleProvinsiChange}
            onKabKotaChange={handleKabKotaChange}
            onKecamatanChange={setSelectedKecamatan}
            level={level}
          />
        </div>

        {/* ══════════════════════════════════════════════════════
            LEVEL: NASIONAL
        ══════════════════════════════════════════════════════ */}
        {level === "nasional" && (
          <>
            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-accent dark" />
                <div className="stat-icon-wrap dark"><Users size={17} color="#16703E" /></div>
                <div className="stat-label">Total Anggota Nasional</div>
                <div className="stat-value">{statNasional.totalAnggota.toLocaleString("id-ID")}</div>
                <div className="stat-change up">↑ 18,4% dari tahun lalu</div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${statNasional.syarat.provinsi ? "dark" : "danger"}`} />
                <div className={`stat-icon-wrap ${statNasional.syarat.provinsi ? "dark" : "danger"}`}>
                  <MapPin size={17} color={statNasional.syarat.provinsi ? "#16703E" : "#941D49"} />
                </div>
                <div className="stat-label">DPW Aktif</div>
                <div className={`stat-value ${statNasional.syarat.provinsi ? "" : "danger"}`}>{statNasional.provinsiAktif}/{statNasional.totalProvinsi}</div>
                <div className={`stat-change ${statNasional.syarat.provinsi ? "up" : "down"}`}>
                  {statNasional.syarat.provinsi ? "✓ 100% provinsi aktif" : `${statNasional.totalProvinsi - statNasional.provinsiAktif} provinsi belum aktif`}
                </div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${statNasional.syarat.kantor ? "light" : "danger"}`} />
                <div className={`stat-icon-wrap ${statNasional.syarat.kantor ? "light" : "danger"}`}>
                  <Building2 size={17} color={statNasional.syarat.kantor ? "#2C9C49" : "#941D49"} />
                </div>
                <div className="stat-label">Kantor Tetap DPW</div>
                <div className={`stat-value ${statNasional.syarat.kantor ? "" : "danger"}`}>{statNasional.provinsiKantor}/{statNasional.provinsiAktif}</div>
                <div className={`stat-change ${statNasional.syarat.kantor ? "up" : "down"}`}>
                  {statNasional.syarat.kantor ? "✓ Semua DPW aktif punya kantor" : `${statNasional.provinsiAktif - statNasional.provinsiKantor} DPW belum punya kantor`}
                </div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${statNasional.syarat.perempuan ? "light" : "danger"}`} />
                <div className="stat-icon-wrap light">
                  <TrendingUp size={17} color={statNasional.syarat.perempuan ? "#2C9C49" : "#941D49"} />
                </div>
                <div className="stat-label">Keterwakilan Perempuan</div>
                <div className={`stat-value ${statNasional.syarat.perempuan ? "" : "danger"}`}>{statNasional.pctP}%</div>
                <div className={`stat-change ${statNasional.syarat.perempuan ? "up" : "down"}`}>
                  {statNasional.syarat.perempuan ? "✓ Memenuhi syarat ≥30%" : "✗ Belum memenuhi ≥30%"}
                </div>
              </div>
            </div>

            <div className="pemilu-banner">
              <span className="pemilu-banner-title">Syarat Pemilu · Nasional</span>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <SyaratBadge met={statNasional.syarat.provinsi}  label="Kepengurusan 100% Provinsi" />
                <SyaratBadge met={statNasional.syarat.kabKota}   label="Kab/Kota ≥75%" />
                <SyaratBadge met={statNasional.syarat.kantor}    label="Kantor Tetap" />
                <SyaratBadge met={statNasional.syarat.perempuan} label="Perempuan ≥30%" />
              </div>
            </div>

            <div className="chart-grid">
              <div className="chart-card">
                <div className="card-title">Penambahan Anggota</div>
                <div className="card-desc">Per Bulan · Tahun 2025</div>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={anggotaPerBulan} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="barGreen" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2C9C49" /><stop offset="100%" stopColor="#0E5A38" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E1E1E1" vertical={false} />
                    <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: "#8C8E8C" }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#8C8E8C" }} tickLine={false} axisLine={false} tickFormatter={v => v >= 1000 ? `${v/1000}k` : v} />
                    <Tooltip content={<CustomBarTooltip />} cursor={{ fill: "#F5F5F5" }} />
                    <Bar dataKey="anggota" fill="url(#barGreen)" radius={[6,6,0,0]} maxBarSize={38} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-card">
                <div className="card-title">Rekap DPW per Provinsi</div>
                <div className="card-desc">Pilih provinsi dari dropdown ↑</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5, maxHeight: 280, overflowY: "auto" }}>
                  {mockDPW.map((d, i) => {
                    const p = pct(d.kabKotaTercakup, d.jumlahKabKota);
                    return (
                      <div key={i} className={`wilayah-row ${!d.aktif ? "inactive" : ""}`}
                           onClick={() => d.aktif && handleProvinsiChange(d.provinsi)}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                            <span style={{ fontSize: 12, fontWeight: 700, color: "#0E5A38", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.provinsi}</span>
                            {!d.aktif && <span style={{ fontSize: 9, fontWeight: 700, color: "#941D49", background: "rgba(148,29,73,0.08)", padding: "1px 6px", borderRadius: 10, border: "1px solid rgba(148,29,73,0.2)", flexShrink: 0 }}>Belum Aktif</span>}
                            {!d.kantorTetap && d.aktif && <span style={{ fontSize: 9, fontWeight: 700, color: "#B79500", background: "rgba(183,149,0,0.08)", padding: "1px 6px", borderRadius: 10, border: "1px solid rgba(183,149,0,0.2)", flexShrink: 0 }}>No Kantor</span>}
                          </div>
                          <ProgressBar value={p} threshold={75} />
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <div style={{ fontSize: 11, fontWeight: 700, color: statusColor(p, 75) }}>{p}%</div>
                          <div style={{ fontSize: 10, color: "#CACACA" }}>{d.jumlahAnggota.toLocaleString("id-ID")}</div>
                        </div>
                        {d.aktif && <ChevronRight size={13} color="#CACACA" style={{ flexShrink: 0 }} />}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ══════════════════════════════════════════════════════
            LEVEL: PROVINSI
        ══════════════════════════════════════════════════════ */}
        {level === "provinsi" && statProvinsi && dpw && (
          <>
            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-accent dark" />
                <div className="stat-icon-wrap dark"><Users size={17} color="#16703E" /></div>
                <div className="stat-label">Total Anggota</div>
                <div className="stat-value">{statProvinsi.totalAnggota.toLocaleString("id-ID")}</div>
                <div className="stat-change up">{statProvinsi.aktif} DPC aktif</div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${statProvinsi.syarat.kabKota ? "dark" : "danger"}`} />
                <div className={`stat-icon-wrap ${statProvinsi.syarat.kabKota ? "dark" : "danger"}`}>
                  <MapPin size={17} color={statProvinsi.syarat.kabKota ? "#16703E" : "#941D49"} />
                </div>
                <div className="stat-label">Cakupan Kab/Kota</div>
                <div className={`stat-value ${statProvinsi.syarat.kabKota ? "" : "danger"}`}>{dpw.kabKotaTercakup}/{dpw.jumlahKabKota}</div>
                <div className={`stat-change ${statProvinsi.syarat.kabKota ? "up" : "down"}`}>
                  {statProvinsi.syarat.kabKota ? `✓ ${statProvinsi.pctKK}% ≥ 75%` : `✗ ${statProvinsi.pctKK}% — butuh ${Math.ceil(dpw.jumlahKabKota * 0.75) - dpw.kabKotaTercakup} lagi`}
                </div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${statProvinsi.syarat.kantor ? "light" : "danger"}`} />
                <div className={`stat-icon-wrap ${statProvinsi.syarat.kantor ? "light" : "danger"}`}>
                  <Building2 size={17} color={statProvinsi.syarat.kantor ? "#2C9C49" : "#941D49"} />
                </div>
                <div className="stat-label">Kantor Tetap DPW</div>
                <div className={`stat-value ${statProvinsi.syarat.kantor ? "" : "danger"}`}>{statProvinsi.syarat.kantor ? "Ada" : "Belum Ada"}</div>
                <div className={`stat-change ${statProvinsi.syarat.kantor ? "up" : "down"}`}>
                  {statProvinsi.syarat.kantor ? "✓ Syarat terpenuhi" : "✗ Wajib ada kantor tetap"}
                </div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${statProvinsi.syarat.perempuan ? "light" : "danger"}`} />
                <div className="stat-icon-wrap light">
                  <TrendingUp size={17} color={statProvinsi.syarat.perempuan ? "#2C9C49" : "#941D49"} />
                </div>
                <div className="stat-label">Keterwakilan Perempuan</div>
                <div className={`stat-value ${statProvinsi.syarat.perempuan ? "" : "danger"}`}>{statProvinsi.pctP}%</div>
                <div className={`stat-change ${statProvinsi.syarat.perempuan ? "up" : "down"}`}>
                  {statProvinsi.syarat.perempuan ? "✓ ≥30% terpenuhi" : "✗ Belum ≥30%"}
                </div>
              </div>
            </div>

            <div className="pemilu-banner">
              <span className="pemilu-banner-title">Syarat Pemilu · {selectedProvinsi}</span>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <SyaratBadge met={statProvinsi.syarat.provinsi}  label="DPW Aktif" />
                <SyaratBadge met={statProvinsi.syarat.kabKota}   label={`Kab/Kota ≥75% (${statProvinsi.pctKK}%)`} />
                <SyaratBadge met={statProvinsi.syarat.kantor}    label="Kantor Tetap" />
                <SyaratBadge met={statProvinsi.syarat.perempuan} label={`Perempuan ≥30% (${statProvinsi.pctP}%)`} />
              </div>
            </div>

            <div className="table-card">
              <div className="table-top">
                <div><div className="card-title">Daftar DPC</div><div className="card-desc" style={{ marginBottom: 0 }}>Kab/Kota di {selectedProvinsi}</div></div>
                <div className="table-badge">{dpcList.length} DPC</div>
              </div>
              <div className="divider" />
              <div className="th-row" style={{ gridTemplateColumns: "1.8fr 0.9fr 1fr 1fr 0.8fr 0.8fr 1.3fr" }}>
                {["Kab/Kota","Anggota","Kecamatan","Perempuan","Kantor","Status","Syarat Kec."].map(h => <div key={h} className="th">{h}</div>)}
              </div>
              {dpcList.map((d, i) => {
                const pKec = pct(d.kecamatanTercakup, d.jumlahKecamatan);
                const pPer = pct(d.jumlahPerempuan, d.jumlahAnggota);
                return (
                  <div key={i} className="tr" style={{ gridTemplateColumns: "1.8fr 0.9fr 1fr 1fr 0.8fr 0.8fr 1.3fr", cursor: d.aktif ? "pointer" : "default" }}
                       onClick={() => d.aktif && handleKabKotaChange(d.kabKota)}>
                    <div className="td name">{d.kabKota}</div>
                    <div className="td">{d.jumlahAnggota.toLocaleString("id-ID")}</div>
                    <div className="td"><span style={{ color: statusColor(pKec, 50), fontWeight: 700, fontSize: 12 }}>{d.kecamatanTercakup}/{d.jumlahKecamatan}</span></div>
                    <div className="td"><span style={{ color: statusColor(pPer, 30), fontWeight: 700, fontSize: 12 }}>{pPer}%</span></div>
                    <div className="td"><span style={{ color: d.kantorTetap ? "#01B883" : "#941D49", fontWeight: 700 }}>{d.kantorTetap ? "✓" : "✗"}</span></div>
                    <div className="td"><span className={`badge ${d.aktif ? "badge-ok" : "badge-ditolak"}`}>{d.aktif ? "Aktif" : "Nonaktif"}</span></div>
                    <div className="td">
                      <ProgressBar value={pKec} threshold={50} />
                      <span style={{ fontSize: 10, color: statusColor(pKec, 50) }}>{pKec}% ≥50%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ══════════════════════════════════════════════════════
            LEVEL: KAB/KOTA
        ══════════════════════════════════════════════════════ */}
        {level === "kabkota" && statKabKota && dpc && (
          <>
            <div className="stat-grid">
              <div className="stat-card">
                <div className={`stat-accent ${statKabKota.syarat.anggota ? "dark" : "danger"}`} />
                <div className={`stat-icon-wrap ${statKabKota.syarat.anggota ? "dark" : "danger"}`}>
                  <Users size={17} color={statKabKota.syarat.anggota ? "#16703E" : "#941D49"} />
                </div>
                <div className="stat-label">Total Anggota</div>
                <div className={`stat-value ${statKabKota.syarat.anggota ? "" : "danger"}`}>{statKabKota.totalAnggota.toLocaleString("id-ID")}</div>
                <div className={`stat-change ${statKabKota.syarat.anggota ? "up" : "down"}`}>
                  {statKabKota.syarat.anggota ? `✓ ≥ ${statKabKota.rasioMin.toLocaleString("id-ID")} (1/1.000)` : `✗ Min. ${statKabKota.rasioMin.toLocaleString("id-ID")} anggota`}
                </div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${statKabKota.syarat.kecamatan ? "dark" : "danger"}`} />
                <div className={`stat-icon-wrap ${statKabKota.syarat.kecamatan ? "dark" : "danger"}`}>
                  <MapPin size={17} color={statKabKota.syarat.kecamatan ? "#16703E" : "#941D49"} />
                </div>
                <div className="stat-label">Cakupan Kecamatan</div>
                <div className={`stat-value ${statKabKota.syarat.kecamatan ? "" : "danger"}`}>{dpc.kecamatanTercakup}/{dpc.jumlahKecamatan}</div>
                <div className={`stat-change ${statKabKota.syarat.kecamatan ? "up" : "down"}`}>
                  {statKabKota.syarat.kecamatan ? `✓ ${statKabKota.pKec}% ≥ 50%` : `✗ ${statKabKota.pKec}% — butuh ${Math.ceil(dpc.jumlahKecamatan * 0.5) - dpc.kecamatanTercakup} lagi`}
                </div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${statKabKota.syarat.kantor ? "light" : "danger"}`} />
                <div className={`stat-icon-wrap ${statKabKota.syarat.kantor ? "light" : "danger"}`}>
                  <Building2 size={17} color={statKabKota.syarat.kantor ? "#2C9C49" : "#941D49"} />
                </div>
                <div className="stat-label">Kantor Tetap DPC</div>
                <div className={`stat-value ${statKabKota.syarat.kantor ? "" : "danger"}`}>{statKabKota.syarat.kantor ? "Ada" : "Belum Ada"}</div>
                <div className={`stat-change ${statKabKota.syarat.kantor ? "up" : "down"}`}>
                  {statKabKota.syarat.kantor ? "✓ Syarat terpenuhi" : "✗ Wajib ada kantor tetap"}
                </div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${statKabKota.syarat.perempuan ? "light" : "danger"}`} />
                <div className="stat-icon-wrap light">
                  <TrendingUp size={17} color={statKabKota.syarat.perempuan ? "#2C9C49" : "#941D49"} />
                </div>
                <div className="stat-label">Keterwakilan Perempuan</div>
                <div className={`stat-value ${statKabKota.syarat.perempuan ? "" : "danger"}`}>{statKabKota.pP}%</div>
                <div className={`stat-change ${statKabKota.syarat.perempuan ? "up" : "down"}`}>
                  {statKabKota.syarat.perempuan ? "✓ ≥30% terpenuhi" : "✗ Belum ≥30%"}
                </div>
              </div>
            </div>

            <div className="pemilu-banner">
              <span className="pemilu-banner-title">Syarat Pemilu · {selectedKabKota}</span>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <SyaratBadge met={statKabKota.syarat.anggota}    label={`Anggota ≥1.000 / 1‰ penduduk`} />
                <SyaratBadge met={statKabKota.syarat.kecamatan}  label={`Kecamatan ≥50% (${statKabKota.pKec}%)`} />
                <SyaratBadge met={statKabKota.syarat.kantor}     label="Kantor Tetap" />
                <SyaratBadge met={statKabKota.syarat.perempuan}  label={`Perempuan ≥30% (${statKabKota.pP}%)`} />
                <span style={{ fontSize: 11, color: "#8C8E8C", alignSelf: "center" }}>
                  Penduduk: {dpc.jumlahPenduduk.toLocaleString("id-ID")} · Min. anggota: {statKabKota.rasioMin.toLocaleString("id-ID")}
                </span>
              </div>
            </div>

            <div className="table-card">
              <div className="table-top">
                <div><div className="card-title">Daftar Ranting</div><div className="card-desc" style={{ marginBottom: 0 }}>Kecamatan di {selectedKabKota}</div></div>
                <div className="table-badge">{rantingList.length} Ranting</div>
              </div>
              <div className="divider" />
              {rantingList.length === 0 ? (
                <div style={{ padding: "32px 0", textAlign: "center", color: "#CACACA", fontSize: 13 }}>Belum ada data ranting</div>
              ) : (
                <>
                  <div className="th-row" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr" }}>
                    {["Kecamatan","Anggota","Perempuan","Status"].map(h => <div key={h} className="th">{h}</div>)}
                  </div>
                  {rantingList.map((r, i) => {
                    const pP = pct(r.jumlahPerempuan, r.jumlahAnggota);
                    return (
                      <div key={i} className="tr" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr", cursor: "pointer" }}
                           onClick={() => setSelectedKecamatan(r.kecamatan)}>
                        <div className="td name">{r.kecamatan}</div>
                        <div className="td">{r.jumlahAnggota.toLocaleString("id-ID")}</div>
                        <div className="td"><span style={{ color: statusColor(pP, 30), fontWeight: 700 }}>{pP}%</span></div>
                        <div className="td"><span className={`badge ${r.aktif ? "badge-ok" : "badge-ditolak"}`}>{r.aktif ? "Aktif" : "Nonaktif"}</span></div>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          </>
        )}

        {/* ══════════════════════════════════════════════════════
            LEVEL: KECAMATAN
        ══════════════════════════════════════════════════════ */}
        {level === "kecamatan" && statKecamatan && ranting && (
          <>
            <div className="stat-grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
              <div className="stat-card">
                <div className="stat-accent dark" />
                <div className="stat-icon-wrap dark"><Users size={17} color="#16703E" /></div>
                <div className="stat-label">Anggota di Kecamatan</div>
                <div className="stat-value">{statKecamatan.totalAnggota.toLocaleString("id-ID")}</div>
                <div className="stat-change up">{anggotaList.length} data terdaftar di sistem</div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${statKecamatan.syarat.perempuan ? "light" : "danger"}`} />
                <div className="stat-icon-wrap light">
                  <TrendingUp size={17} color={statKecamatan.syarat.perempuan ? "#2C9C49" : "#941D49"} />
                </div>
                <div className="stat-label">Keterwakilan Perempuan</div>
                <div className={`stat-value ${statKecamatan.syarat.perempuan ? "" : "danger"}`}>{statKecamatan.pP}%</div>
                <div className={`stat-change ${statKecamatan.syarat.perempuan ? "up" : "down"}`}>
                  {ranting.jumlahPerempuan} dari {ranting.jumlahAnggota} anggota
                </div>
              </div>
              <div className="stat-card">
                <div className={`stat-accent ${ranting.aktif ? "dark" : "danger"}`} />
                <div className={`stat-icon-wrap ${ranting.aktif ? "dark" : "danger"}`}>
                  <Building2 size={17} color={ranting.aktif ? "#16703E" : "#941D49"} />
                </div>
                <div className="stat-label">Status Ranting</div>
                <div className={`stat-value ${ranting.aktif ? "" : "danger"}`}>{ranting.aktif ? "Aktif" : "Nonaktif"}</div>
                <div className={`stat-change ${ranting.aktif ? "up" : "down"}`}>
                  {ranting.aktif ? "✓ Ranting terdaftar aktif" : "✗ Ranting belum aktif"}
                </div>
              </div>
            </div>

            <div className="pemilu-banner">
              <span className="pemilu-banner-title">Info Ranting · {selectedKecamatan}</span>
              <div style={{ fontSize: 11, color: "#4B4B4B" }}>
                Provinsi: <strong>{ranting.provinsi}</strong> · Kab/Kota: <strong>{ranting.kabKota}</strong>
              </div>
            </div>

            <div className="table-card">
              <div className="table-top">
                <div><div className="card-title">Anggota</div><div className="card-desc" style={{ marginBottom: 0 }}>Terdaftar di {selectedKecamatan}</div></div>
                <div className="table-badge">{anggotaList.length} Anggota</div>
              </div>
              <div className="divider" />
              {anggotaList.length === 0 ? (
                <div style={{ padding: "32px 0", textAlign: "center", color: "#CACACA", fontSize: 13 }}>Belum ada data anggota untuk kecamatan ini</div>
              ) : (
                <>
                  <div className="th-row" style={{ gridTemplateColumns: "1.4fr 1.8fr 1fr 0.8fr 1fr 1fr" }}>
                    {["ID","Nama","No. HP","Kelamin","Status","Dokumen"].map(h => <div key={h} className="th">{h}</div>)}
                  </div>
                  {anggotaList.map((m, i) => (
                    <div key={i} className="tr" style={{ gridTemplateColumns: "1.4fr 1.8fr 1fr 0.8fr 1fr 1fr" }}>
                      <div className="td id">{m.id}</div>
                      <div className="td name">{m.namaLengkap}</div>
                      <div className="td">{m.nomorHp}</div>
                      <div className="td"><span className={`badge ${m.jenisKelamin === "L" ? "badge-ok" : "badge-pend"}`}>{m.jenisKelamin === "L" ? "L" : "P"}</span></div>
                      <div className="td">
                        <span className={`badge ${m.statusVerifikasi === "terverifikasi" ? "badge-ok" : m.statusVerifikasi === "ditolak" ? "badge-ditolak" : "badge-pend"}`}>
                          {m.statusVerifikasi === "terverifikasi" ? "Terverifikasi" : m.statusVerifikasi === "ditolak" ? "Ditolak" : "Pending"}
                        </span>
                      </div>
                      <div className="td" style={{ fontSize: 12 }}>
                        <span style={{ color: m.dokumenKta ? "#01B883" : "#941D49", fontWeight: 700 }}>KTA{m.dokumenKta ? "✓" : "✗"}</span>
                        {" "}<span style={{ color: m.dokumenKtp ? "#01B883" : "#941D49", fontWeight: 700 }}>KTP{m.dokumenKtp ? "✓" : "✗"}</span>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </>
        )}

      </div>
    </Layout>
  );
}