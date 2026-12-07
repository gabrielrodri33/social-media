#!/usr/bin/env python3
# mkshots.py <projeto> <spec.json>  -> story/shots.json
# spec: {"music":[{"until":s|null,"mood":..,"intensity":..}], "shots":[{"id","s":idx_frase,"w":"palavra opcional (inicia no começo dela)","scene","in","sfx","amb"}]}
import json, sys, unicodedata, re
P, spec = sys.argv[1], json.load(open(sys.argv[2]))
sent = json.load(open(f"{P}/timeline/sentences.json"))
words = json.load(open(f"{P}/timeline/words.json"))["words"]
cfg = json.load(open(f"{P}/config.json"))
dur = cfg["duration"]
norm = lambda s: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
def t0(sh):
    st = sent[sh["s"]]["start"]
    if sh.get("w"):
        for w in words:
            if w["start"] >= st - 0.01 and norm(w["word"]).startswith(norm(sh["w"])):
                return w["start"]
        raise SystemExit(f"palavra {sh['w']} não achada")
    return st
starts = [t0(s) for s in spec["shots"]]
# corte um pouco antes da fala (meio do silêncio anterior, no máx. 0.15 s antes)
cut = [0.0] + [max(starts[i - 1] + 0.3, starts[i] - 0.12) for i in range(1, len(starts))]
shots = []
for i, sh in enumerate(spec["shots"]):
    end = cut[i + 1] if i + 1 < len(cut) else dur
    line = " ".join(w["word"] for w in words if cut[i] - 0.05 <= w["start"] < end - 0.05)
    d = {"id": sh["id"], "start": round(cut[i], 3), "end": round(end, 3), "line": line, "scene": sh.get("scene", ""), "set": None, "bars": None,
         "in": sh.get("in", {"type": "cut"}), "sfx": sh.get("sfx", [])}
    if sh.get("amb"): d["amb"] = sh["amb"]
    shots.append(d)
music, prev = [], 0
for m in spec["music"]:
    en = dur if m.get("until") is None else m["until"]
    music.append({"start": round(prev, 3), "end": round(en, 3), "mood": m["mood"], "intensity": m["intensity"]}); prev = en
json.dump({"title": cfg["title"], "duration": dur, "shots": shots, "music": music}, open(f"{P}/story/shots.json", "w"), ensure_ascii=False, indent=1)
for s in shots: print(s["id"], s["start"], s["end"], s["line"])
