// HlsPlayer.jsx
import React, { useEffect, useRef, useState } from "react";
// Video akışını oynatmak için player oluşturuyorum.
export default function HlsPlayer({
    // dışarıdan istediğim parametreler gelmez diye varsayılan değerler veriyorum.
    src = "/videos/arog/master.m3u8",
    poster = "",
    autoPlay = false,
    controls = true,
}) {
    // referansları yakalamak için useRef kullanıyorum.
    const videoRef = useRef(null);
    const hlsRef = useRef(null);
    // video kalite levelleri için bir list state'i tanımlıyorum.
    const [levels, setLevels] = useState([]);
    // kalitenin anlık değerini saklamak için bir state tanımlıyorum.
    const [currentLevel, setCurrentLevel] = useState(-1); // -1 = Auto

    useEffect(() => {
        // Video'yu ref'in o anki değerinden alıp sabite atıyorum.
        const video = videoRef.current;
        // video veya kaynak yoksa boş bir şey döndür diyorum.
        if (!video || !src) return;
        // bir adet hls referansı tutacak değişken oluşturuyorum.
        let hls;

        // Hls player'ı kuruyorum.
        async function setup() {
            // apple tarafında (safari) native olarak HLS desteği bulunduğu için,
            // uygulama apple uygulaması ise direkt videonun kaynağını dışarıdan gelen kaynak olarak ayarlıyorum.
            if (video.canPlayType("application/vnd.apple.mpegurl")) {
                video.src = src;
                return;
            }
            // Hls paketini import ediyorum.
            const Hls = (await import("hls.js")).default;
            if (Hls.isSupported()) {
                hls = new Hls({ enableWorker: true, lowLatencyMode: false });
                hlsRef.current = hls;
                hls.loadSource(src);
                hls.attachMedia(video);
                hls.on(Hls.Events.MANIFEST_PARSED, () => {
                    setLevels(hls.levels || []);
                });
                hls.on(Hls.Events.ERROR, (_, data) => {
                    console.error("HLS error:", data);
                });
            } else {
                console.warn("HLS desteklenmiyor gibi görünüyor.");
            }
        }

        setup();

        return () => {
            if (hls) {
                hls.destroy();
                hlsRef.current = null;
            }
        };
    }, [src]);

    function handleQualityChange(e) {
        const value = parseInt(e.target.value, 10);
        setCurrentLevel(value);
        const hls = hlsRef.current;

        if (hls) {
            if (value === -1) {
                hls.autoLevelEnabled = true;
                hls.currentLevel = -1;
            } else {
                hls.autoLevelEnabled = false;
                hls.currentLevel = value;
            }
        } else if (
            videoRef.current &&
            videoRef.current.canPlayType("application/vnd.apple.mpegurl")
        ) {
            // Safari native HLS kalite seçimi programatik değil
            alert("Safari native HLS otomatik kalite kullanır, manuel seçim yok.");
        }
    }

    return (
        <div style={{ maxWidth: 960, margin: "24px auto", padding: "0 12px" }}>
            <video
                ref={videoRef}
                controls={controls}
                playsInline
                poster={poster}
                autoPlay={autoPlay}
                muted={autoPlay} /* Autoplay istiyorsan Chrome için muted şart */
                style={{
                    width: "100%",
                    borderRadius: 12,
                    boxShadow: "0 6px 24px rgba(0,0,0,0.25)",
                    background: "#000",
                }}
            />
            <div style={{ marginTop: 8, display: "flex", gap: 8, alignItems: "center" }}>
                <label>Kalite:</label>
                <select onChange={handleQualityChange} value={currentLevel}>
                    <option value={-1}>Otomatik</option>
                    {levels.map((lvl, idx) => {
                        const res = lvl.height ? `${lvl.height}p` : "Bilinmiyor";
                        const kbps = lvl.bitrate ? ` ~${Math.round(lvl.bitrate / 1000)} kbps` : "";
                        return (
                            <option key={idx} value={idx}>
                                {res}{kbps}
                            </option>
                        );
                    })}
                </select>
            </div>
        </div>
    );
}
