"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Eye, EyeOff } from "lucide-react";

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ username: "", password: "" });
  const [focused, setFocused] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => { setMounted(true); }, []);

  function validate() {
    const newErrors = { username: "", password: "" };
    if (!username.trim()) newErrors.username = "Username harus diisi";
    if (!password.trim()) newErrors.password = "Password harus diisi";
    setErrors(newErrors);
    return !newErrors.username && !newErrors.password;
  }

  async function handleSubmit() {
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));

    document.cookie = "is_logged_in=true; path=/; max-age=86400";

    router.push("/dashboard");
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=Josefin+Sans:wght@100;200;300;400&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }

        /* ── Root ── */
        .lr {
          min-height:100vh; display:flex; align-items:center; justify-content:center;
          background:oklch(0.2699 0.0514 160.93);
          font-family:'Josefin Sans',sans-serif; overflow:hidden; position:relative;
        }

        /* ── Ambient orbs ── */
        .orb { position:absolute; border-radius:50%; filter:blur(90px);
          animation:pulse 8s ease-in-out infinite alternate; }
        .orb1 { width:700px; height:700px;
          background:radial-gradient(circle, oklch(0.5282 0.1393 147.79 / 0.4), transparent);
          top:-250px; left:-150px; animation-delay:0s; }
        .orb2 { width:500px; height:500px;
          background:radial-gradient(circle, oklch(0.4146 0.0907 157.99 / 0.5), transparent);
          bottom:-200px; right:-100px; animation-delay:-4s; }
        .orb3 { width:280px; height:280px;
          background:radial-gradient(circle, oklch(0.6117 0.1563 148.01 / 0.15), transparent);
          top:50%; left:50%; transform:translate(-50%,-50%); animation-delay:-2s; }
        @keyframes pulse { from{opacity:0.7;transform:scale(1)} to{opacity:1;transform:scale(1.1)} }

        /* ── SVG background canvas ── */
        .bg-canvas { position:fixed; inset:0; z-index:0; pointer-events:none; }
        .star { animation:twinkle var(--d) ease-in-out infinite alternate; animation-delay:var(--delay); }
        @keyframes twinkle { from{opacity:0.04} to{opacity:0.55} }
        .geo  { animation:geoRot 25s linear infinite; transform-origin:50% 50%; }
        .geo2 { animation:geoRot 38s linear infinite reverse; transform-origin:50% 50%; }
        @keyframes geoRot { to{transform:rotate(360deg)} }

        /* ── Card reveal ── */
        .cw { position:relative; z-index:10; opacity:0; transform:translateY(32px);
          animation:revealCard 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s forwards; }
        @keyframes revealCard { to{opacity:1;transform:translateY(0)} }

        .card {
          width:440px; max-width:calc(100vw - 32px);
          background:linear-gradient(155deg,
            oklch(0.4146 0.0907 157.99 / 0.5),
            oklch(0.2699 0.0514 160.93 / 0.88));
          border:1px solid oklch(0.7273 0.1663 146.96 / 0.22);
          border-radius:3px; padding:52px 46px 44px;
          position:relative; overflow:hidden;
          backdrop-filter:blur(28px) saturate(1.5);
          box-shadow:
            0 0 0 1px oklch(0.6117 0.1563 148.01 / 0.07),
            0 40px 80px rgba(0,0,0,0.5),
            0 0 80px oklch(0.5282 0.1393 147.79 / 0.08),
            inset 0 1px 0 rgba(255,255,255,0.07),
            inset 0 -1px 0 rgba(0,0,0,0.15);
        }

        /* Corner ornaments */
        .card::before, .card::after {
          content:''; position:absolute; width:54px; height:54px;
          border-color:oklch(0.6117 0.1563 148.01 / 0.5); border-style:solid;
        }
        .card::before { top:14px; left:14px; border-width:1px 0 0 1px; }
        .card::after  { bottom:14px; right:14px; border-width:0 1px 1px 0; }
        .ctr { position:absolute; width:54px; height:54px; top:14px; right:14px;
          border:solid oklch(0.6117 0.1563 148.01 / 0.5); border-width:1px 1px 0 0; }
        .cbl { position:absolute; width:54px; height:54px; bottom:14px; left:14px;
          border:solid oklch(0.6117 0.1563 148.01 / 0.5); border-width:0 0 1px 1px; }

        /* Inner shimmer sweep */
        .shimmer { position:absolute; inset:0; pointer-events:none;
          background:linear-gradient(110deg, transparent 40%,
            oklch(0.8301 0.1457 144.61 / 0.06) 50%, transparent 60%);
          animation:shimmerPass 7s ease-in-out infinite; }
        @keyframes shimmerPass { 0%,100%{opacity:0;transform:translateX(-110%)} 50%{opacity:1;transform:translateX(110%)} }

        /* ── Logo ── */
        .logo-area { text-align:center; margin-bottom:38px; opacity:0;
          animation:fadeUp 0.6s ease 0.5s forwards; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }

        .emblem { width:78px; height:78px; margin:0 auto 18px; position:relative; }
        .emblem-ring { position:absolute; inset:0; border-radius:50%;
          border:1px solid oklch(0.6117 0.1563 148.01 / 0.65);
          animation:ringPulse 3.5s ease-in-out infinite; }
        .emblem-ring2 { position:absolute; inset:7px; border-radius:50%;
          border:1px solid oklch(0.6117 0.1563 148.01 / 0.2); }
        .emblem-inner { position:absolute; inset:13px; border-radius:50%;
          background:oklch(0.6117 0.1563 148.01 / 0.14);
          display:flex; align-items:center; justify-content:center; overflow:hidden; }
        @keyframes ringPulse { 0%,100%{transform:scale(1);opacity:0.5} 50%{transform:scale(1.06);opacity:1} }

        .logo-title { font-family:'Cormorant Garamond',serif; font-size:28px; font-weight:600;
          letter-spacing:0.18em; color:oklch(0.8301 0.1457 144.61);
          text-transform:uppercase; line-height:1; margin-bottom:7px; }
        .logo-sub { font-size:9px; letter-spacing:0.4em;
          color:oklch(0.9066 0.1178 143.86 / 0.38); text-transform:uppercase; font-weight:200; }

        /* ── Divider ── */
        .divider { display:flex; align-items:center; gap:12px; margin-bottom:30px;
          opacity:0; animation:fadeUp 0.6s ease 0.65s forwards; }
        .div-line { flex:1; height:1px;
          background:linear-gradient(to right, transparent, oklch(0.6117 0.1563 148.01 / 0.5), transparent); }
        .div-diamond { width:5px; height:5px; background:oklch(0.7273 0.1663 146.96);
          transform:rotate(45deg); opacity:0.75; }

        /* ── Welcome ── */
        .welcome { margin-bottom:28px; opacity:0; animation:fadeUp 0.6s ease 0.7s forwards; }
        .welcome-label { font-size:9px; letter-spacing:0.42em; color:oklch(0.7273 0.1663 146.96);
          text-transform:uppercase; font-weight:300; margin-bottom:6px; }
        .welcome-h { font-family:'Cormorant Garamond',serif; font-size:30px; font-weight:300;
          font-style:italic; color:rgba(255,255,255,0.9); line-height:1.2; }

        /* ── Field ── */
        .fg { margin-bottom:18px; opacity:0; }
        .fg1 { animation:fadeUp 0.6s ease 0.8s forwards; }
        .fg2 { animation:fadeUp 0.6s ease 0.9s forwards; }

        .fl { display:block; font-size:9px; letter-spacing:0.4em;
          color:oklch(0.9066 0.1178 143.86 / 0.32); text-transform:uppercase;
          font-weight:200; margin-bottom:7px; transition:color 0.3s; }
        .fl.on { color:oklch(0.8301 0.1457 144.61); }

        .fw { position:relative; }

        .fi {
          width:100%; height:52px;
          background:oklch(0.4146 0.0907 157.99 / 0.28);
          border:1px solid oklch(0.6117 0.1563 148.01 / 0.15);
          border-bottom:1px solid oklch(0.6117 0.1563 148.01 / 0.45);
          border-radius:2px; padding:0 16px;
          color:rgba(255,255,255,0.9);
          font-family:'Josefin Sans',sans-serif; font-size:14px;
          font-weight:300; letter-spacing:0.04em;
          outline:none; transition:all 0.3s;
          caret-color:oklch(0.7273 0.1663 146.96);
        }
        .fi::placeholder { color:oklch(0.9066 0.1178 143.86 / 0.18); }
        .fi:focus {
          border-color:oklch(0.6117 0.1563 148.01 / 0.45);
          border-bottom-color:oklch(0.7273 0.1663 146.96);
          background:oklch(0.5282 0.1393 147.79 / 0.15);
          box-shadow:0 0 0 1px oklch(0.6117 0.1563 148.01 / 0.12), 0 8px 24px rgba(0,0,0,0.2);
        }
        .fi.err { border-bottom-color:oklch(0.7735 0.1109 19.91); }

        .fbar { position:absolute; bottom:0; left:0; height:2px; width:0;
          background:linear-gradient(to right,
            oklch(0.4819 0.1139 153.31),
            oklch(0.8301 0.1457 144.61),
            oklch(0.7273 0.1663 146.96));
          transition:width 0.4s cubic-bezier(0.16,1,0.3,1); }
        .fi:focus ~ .fbar { width:100%; }

        .feye { position:absolute; right:14px; top:50%; transform:translateY(-50%);
          background:none; border:none; color:oklch(0.9066 0.1178 143.86 / 0.25);
          cursor:pointer; padding:4px; display:flex; transition:color 0.3s; }
        .feye:hover { color:oklch(0.8301 0.1457 144.61); }

        .ferr { margin-top:5px; font-size:10px; letter-spacing:0.1em;
          color:oklch(0.7735 0.1109 19.91); }

        /* ── Button ── */
        .bw { margin-top:28px; opacity:0; animation:fadeUp 0.6s ease 1s forwards; }

        .btn {
          width:100%; height:52px;
          background:linear-gradient(135deg,
            oklch(0.4819 0.1139 153.31),
            oklch(0.6117 0.1563 148.01),
            oklch(0.7273 0.1663 146.96),
            oklch(0.6117 0.1563 148.01),
            oklch(0.4819 0.1139 153.31));
          background-size:300% 100%;
          border:none; border-radius:2px;
          color:oklch(0.12 0 0);
          font-family:'Josefin Sans',sans-serif; font-size:11px; font-weight:400;
          letter-spacing:0.45em; text-transform:uppercase;
          cursor:pointer; position:relative; overflow:hidden; transition:all 0.4s;
          animation:btnGrad 5s ease infinite;
        }
        @keyframes btnGrad { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }

        .btn:hover:not(:disabled) {
          transform:translateY(-2px);
          box-shadow:
            0 10px 36px oklch(0.6117 0.1563 148.01 / 0.45),
            0 0 0 1px oklch(0.7273 0.1663 146.96 / 0.4);
        }
        .btn:active:not(:disabled) { transform:translateY(0); }
        .btn:disabled { opacity:0.6; cursor:not-allowed; }

        .btn-shine { position:absolute; inset:0;
          background:radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18) 0%, transparent 65%);
          opacity:0; transition:opacity 0.3s; }
        .btn:hover .btn-shine { opacity:1; }

        .btn-inner { position:relative; z-index:1; display:flex; align-items:center;
          justify-content:center; gap:10px; }

        /* ── Footer ── */
        .foot { margin-top:32px; text-align:center; opacity:0;
          animation:fadeUp 0.6s ease 1.1s forwards; }
        .foot-dots { display:flex; align-items:center; justify-content:center; gap:8px; margin-bottom:11px; }
        .fd { width:3px; height:3px; border-radius:50%; background:oklch(0.6117 0.1563 148.01 / 0.35); }
        .fd.a { background:oklch(0.7273 0.1663 146.96); }
        .foot-text { font-size:9px; letter-spacing:0.32em;
          color:oklch(0.9066 0.1178 143.86 / 0.18); text-transform:uppercase; font-weight:200; }

        .spin { animation:spin 1s linear infinite; }
        @keyframes spin { to{transform:rotate(360deg)} }
      `}</style>

      <div className="lr">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />

        {/* Animated SVG starfield + geometry */}
        <svg className="bg-canvas" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          {mounted && Array.from({ length: 60 }).map((_, i) => {
            const colors = [
              "oklch(0.8301 0.1457 144.61)",
              "oklch(0.7273 0.1663 146.96)",
              "rgba(255,255,255,0.8)"
            ];
            return (
              <circle key={i} className="star"
                      cx={Math.random() * 1440} cy={Math.random() * 900}
                      r={Math.random() * 1.2 + 0.2}
                      fill={colors[i % 3]}
                      style={{ '--d': `${2 + Math.random() * 5}s`, '--delay': `${-Math.random() * 5}s` } as React.CSSProperties}
              />
            );
          })}

          {/* Rotating art deco triangles */}
          <g className="geo" style={{ transformOrigin: '720px 450px' }}>
            <polygon points="720,75 1130,690 310,690" fill="none"
                     stroke="oklch(0.6117 0.1563 148.01 / 0.06)" strokeWidth="1"/>
          </g>
          <g className="geo2" style={{ transformOrigin: '720px 450px' }}>
            <polygon points="720,825 310,210 1130,210" fill="none"
                     stroke="oklch(0.6117 0.1563 148.01 / 0.04)" strokeWidth="1"/>
          </g>

          {/* Subtle grid */}
          {[180,360,540,720,900,1080,1260].map(x => (
            <line key={x} x1={x} y1="0" x2={x} y2="900"
                  stroke="oklch(0.6117 0.1563 148.01 / 0.03)" strokeWidth="1"/>
          ))}
          {[112,225,337,450,562,675,787].map(y => (
            <line key={y} x1="0" y1={y} x2="1440" y2={y}
                  stroke="oklch(0.6117 0.1563 148.01 / 0.03)" strokeWidth="1"/>
          ))}
        </svg>

        {/* Login Card */}
        <div className="cw">
          <div className="card">
            <div className="ctr" />
            <div className="cbl" />
            <div className="shimmer" />

            {/* Logo emblem */}
            <div className="logo-area">
              <div className="emblem">
                <div className="emblem-ring" />
                <div className="emblem-ring2" />
                <div className="emblem-inner">
                  <img src="/images/siapbb.png" alt="siaPBB"
                       style={{ width:'100%', height:'100%', objectFit:'contain', position:'relative', zIndex:1 }}
                       onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  {/* Star fallback */}
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" style={{ position:'absolute' }}>
                    <path d="M13 2L15.2 9.5H23L16.9 13.9L19.1 21.4L13 17L6.9 21.4L9.1 13.9L3 9.5H10.8L13 2Z"
                          fill="oklch(0.7273 0.1663 146.96)" fillOpacity="0.85"/>
                  </svg>
                </div>
              </div>
              <div className="logo-title">siaPBB</div>
              <div className="logo-sub">Partai Bulan Bintang</div>
            </div>

            {/* Divider ornament */}
            <div className="divider">
              <div className="div-line" />
              <div className="div-diamond" />
              <div className="div-line" />
            </div>

            {/* Welcome text */}
            <div className="welcome">
              <div className="welcome-label">Portal Anggota</div>
              <div className="welcome-h">Selamat Datang</div>
            </div>

            {/* Username field */}
            <div className="fg fg1">
              <label className={`fl${focused === 'username' ? ' on' : ''}`} htmlFor="username">
                Username
              </label>
              <div className="fw">
                <input id="username" type="text" placeholder="Masukkan username"
                       className={`fi${errors.username ? ' err' : ''}`}
                       disabled={loading} value={username}
                       onFocus={() => setFocused('username')} onBlur={() => setFocused(null)}
                       onChange={(e) => {
                         setUsername(e.target.value);
                         if (errors.username) setErrors(p => ({ ...p, username: '' }));
                       }}
                       onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                       autoComplete="username"
                />
                <div className="fbar" />
              </div>
              {errors.username && <p className="ferr">⟡ {errors.username}</p>}
            </div>

            {/* Password field */}
            <div className="fg fg2">
              <label className={`fl${focused === 'password' ? ' on' : ''}`} htmlFor="password">
                Password
              </label>
              <div className="fw">
                <input id="password" type={showPassword ? 'text' : 'password'}
                       placeholder="Masukkan password"
                       className={`fi${errors.password ? ' err' : ''}`}
                       disabled={loading} value={password}
                       onFocus={() => setFocused('password')} onBlur={() => setFocused(null)}
                       onChange={(e) => {
                         setPassword(e.target.value);
                         if (errors.password) setErrors(p => ({ ...p, password: '' }));
                       }}
                       onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                       autoComplete="current-password"
                       style={{ paddingRight: '48px' }}
                />
                <div className="fbar" />
                <button type="button" className="feye" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="ferr">⟡ {errors.password}</p>}
            </div>

            {/* Submit */}
            <div className="bw">
              <button className="btn" disabled={loading} onClick={handleSubmit}>
                <div className="btn-shine" />
                <div className="btn-inner">
                  {loading
                    ? <><Loader2 size={14} className="spin" /><span>Memproses</span></>
                    : <span>Masuk ke Dashboard</span>
                  }
                </div>
              </button>
            </div>

            {/* Footer */}
            <div className="foot">
              <div className="foot-dots">
                <div className="fd a" /><div className="fd" /><div className="fd" />
              </div>
              <p className="foot-text">© 2026 Partai Bulan Bintang</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}