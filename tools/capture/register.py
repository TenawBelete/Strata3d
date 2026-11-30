"""Align a reconstructed scene to independently measured WGS84 landmarks."""
import argparse
import json
import math
import os
from pathlib import Path
import tempfile

import numpy as np


def triple(value):
    if not isinstance(value, list) or len(value) != 3 or not all(
        type(x) in (float, int) and math.isfinite(x) for x in value
    ):
        raise ValueError("Expected three finite numeric coordinates")
    return value


def earth(lon, lat, height):
    if abs(lon) > 180 or abs(lat) > 90:
        raise ValueError("Invalid longitude or latitude")
    lon, lat = np.radians([lon, lat])
    e2 = 6.6943799901413165e-3
    n = 6378137 / np.sqrt(1-e2*np.sin(lat)**2)
    normal = np.array([np.cos(lat)*np.cos(lon), np.cos(lat)*np.sin(lon), np.sin(lat)])
    return normal * [n+height, n+height, n*(1-e2)+height], normal


def register(doc, tolerance):
    if not math.isfinite(tolerance) or tolerance <= 0:
        raise ValueError("Tolerance must be positive and finite")
    if doc.get("type") != "FeatureCollection" or doc.get("heightDatum") != "WGS84-ellipsoid":
        raise ValueError("Use a GeoJSON FeatureCollection with heightDatum WGS84-ellipsoid")
    points, names, models, targets = [], set(), set(), set()
    for feature in doc["features"]:
        props, geometry = feature["properties"], feature["geometry"]
        name, source, role = (props[k] for k in ("name","source","role"))
        if not all(isinstance(v,str) and v.strip() for v in (name,source)) or name in names:
            raise ValueError("Landmarks need unique names and source credits")
        if role not in ("control","check") or geometry["type"] != "Point":
            raise ValueError("Expected a control or check Point")
        model, geo = triple(props["model"]), triple(geometry["coordinates"])
        if tuple(model) in models or tuple(geo) in targets:
            raise ValueError("Landmarks must be distinct on both sides of the fit")
        names.add(name)
        models.add(tuple(model))
        targets.add(tuple(geo))
        points.append(dict(name=name,source=source,role=role,model=model,coordinates=geo))
    controls = [p for p in points if p["role"] == "control"]
    if len(controls)<3 or len(points)==len(controls):
        raise ValueError("Supply at least three controls and one independent check")
    x = np.array([p["model"] for p in controls])
    y = np.array([earth(*p["coordinates"])[0] for p in controls])
    xc, yc = x-x.mean(axis=0), y-y.mean(axis=0)
    # Umeyama similarity fit. Correct the last singular direction to exclude reflections.
    u, singular, vt = np.linalg.svd(yc.T @ xc)
    if singular[0] == 0 or singular[1] < 1e-4*singular[0]:
        raise ValueError("Poor landmark geometry. Spread controls across and along the site.")
    parity = np.array([1, 1, np.linalg.det(u @ vt)])
    scale = (singular @ parity) / np.sum(xc**2)
    matrix = np.eye(4)
    matrix[:3,:3] = scale * (u * parity) @ vt
    matrix[:3,3] = y.mean(axis=0) - matrix[:3,:3] @ x.mean(axis=0)
    for p in points:
        target, up = earth(*p["coordinates"])
        delta = (matrix @ [*p["model"],1])[:3] - target
        p.update(errorM=float(np.linalg.norm(delta)), verticalM=float(delta @ up),
                 horizontalM=float(np.linalg.norm(delta-(delta @ up)*up)))
    worst = max(points,key=lambda p:p["errorM"])
    if worst["errorM"] > tolerance:
        raise ValueError(f"{worst['name']} ({worst['role']}) misses by {worst['errorM']:.3f} m, limit {tolerance:g} m")
    return dict(version=1, crs="EPSG:4978", modelToEcefRows=matrix.tolist(),
                focus=controls[0]["coordinates"], metresPerUnit=float(scale),
                maxErrorM=tolerance, landmarks=points)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("scene",type=Path,help="Capture directory containing scene.json")
    parser.add_argument("landmarks",type=Path)
    parser.add_argument("--max-error-m",required=True,type=float)
    args = parser.parse_args()
    path = args.scene/"scene.json"
    try:
        info = json.loads(path.read_text())
        if not (args.scene/info["mesh"]).is_file():
            raise ValueError("Missing reconstructed mesh")
        info["registration"] = register(json.loads(args.landmarks.read_text()),args.max_error_m)
        data = json.dumps(info,indent=2,allow_nan=False)
        with tempfile.NamedTemporaryFile("w",dir=args.scene,delete=False) as tmp:
            tmp.write(data+"\n")
        os.chmod(tmp.name,path.stat().st_mode & 0o777)
        os.replace(tmp.name,path)
    except (KeyError,ValueError,OSError,TypeError) as error:
        parser.exit(1,f"Registration failed: {error}\n")
    for p in info["registration"]["landmarks"]:
        print(f"{p['role']:7} {p['name']}: horizontal {p['horizontalM']:.3f} m, vertical {p['verticalM']:+.3f} m")


if __name__=="__main__":
    main()
