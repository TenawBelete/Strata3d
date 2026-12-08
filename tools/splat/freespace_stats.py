#!/usr/bin/env python3
"""Eutopia4D: how much of a splat model sits in surveyed free space.

Usage: freespace_stats.py GRID.f32 MARGIN_M model1.ply [model2.ply ...]

GRID.f32: header [nx, ny, x0, y0, cell, A(3x3 row-major), t(3)] then nx*ny top-surface heights (1e9 = no data),
in the local metric frame E = A @ x + t. A splat counts as in free space when it lies inside the grid and more than
MARGIN_M metres above the surveyed top surface. Prints one CSV line per model:
file, splats, in_free_space, share_of_splats, share_of_opacity
"""
import sys
import numpy as np


def read_grid(path):
    f = np.fromfile(path, dtype="<f4")
    nx, ny = int(f[0]), int(f[1])
    return dict(nx=nx, ny=ny, x0=f[2], y0=f[3], cell=f[4], A=f[5:14].reshape(3, 3), t=f[14:17],
                h=f[17:17 + nx * ny])


def read_ply(path):
    with open(path, "rb") as fh:
        props, n = [], 0
        assert fh.readline().strip() == b"ply"
        fmt = fh.readline().split()[1]
        assert fmt == b"binary_little_endian", fmt
        while True:
            line = fh.readline().strip()
            if line.startswith(b"element vertex"):
                n = int(line.split()[2])
            elif line.startswith(b"property"):
                _, typ, name = line.split()
                props.append((name.decode(), {b"float": "<f4", b"double": "<f8", b"uchar": "u1", b"int": "<i4",
                                              b"uint": "<u4", b"short": "<i2", b"ushort": "<u2"}[typ]))
            elif line == b"end_header":
                break
        return np.fromfile(fh, dtype=np.dtype(props), count=n)


def main():
    g = read_grid(sys.argv[1])
    margin = float(sys.argv[2])
    print("file,splats,in_free_space,share_of_splats,share_of_opacity")
    for path in sys.argv[3:]:
        v = read_ply(path)
        x = np.c_[v["x"], v["y"], v["z"]].astype(np.float64)
        op = 1 / (1 + np.exp(-v["opacity"].astype(np.float64)))
        e = x @ g["A"].T + g["t"]
        fx = np.floor((e[:, 0] - g["x0"]) / g["cell"]).astype(np.int64)
        fy = np.floor((e[:, 1] - g["y0"]) / g["cell"]).astype(np.int64)
        inside = (fx >= 0) & (fx < g["nx"]) & (fy >= 0) & (fy < g["ny"])
        h = g["h"][np.clip(fy, 0, g["ny"] - 1) * g["nx"] + np.clip(fx, 0, g["nx"] - 1)]
        free = inside & (e[:, 2] > h + margin)
        print(f"{path},{len(v)},{int(free.sum())},{free.mean():.4f},{op[free].sum() / op.sum():.4f}")


if __name__ == "__main__":
    main()
