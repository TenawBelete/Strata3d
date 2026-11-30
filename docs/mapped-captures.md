# Place a video reconstruction on Earth

1. Film a continuous pass around a location. Include overlapping views of the ground and façades, with sideways motion. Keep adjacent takes connected by filming some of the same static corners in both. Follow the [capture builder instructions](../README.md#reconstruct-a-new-take) to produce the textured mesh and source-camera comparisons.
2. On the capture page, Shift-click a distinctive physical point on the mesh. Copy its three model coordinates from the status line. Pick points at opposite ends and across the width of the site. Include an elevated feature and ground features so both the wall direction and pavement height can be checked.
3. Identify the **same physical point** in a reference. Surveyed marks can supply longitude, latitude and ellipsoid height. For visual alignment to the current map, open **Pick Earth landmarks**, navigate to the site, let the detailed tiles load and Shift-click the matching point. A tile pick measures agreement with that map surface. Record the dataset, date, landmark description and applicable attribution. A building footprint gives plan position only. Supply measured elevations separately and convert orthometric heights with the appropriate geoid model before combining sources.
4. Create a GeoJSON FeatureCollection following the structure below. Add at least three distinct, well-spaced features with role **control** and at least one other with role **check**. Reserve several checks along long streets, including the seam with the next capture. Check points never participate in the fit. Replace every sample value with the actual observation.

~~~json
{
  "type": "FeatureCollection",
  "heightDatum": "WGS84-ellipsoid",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "name": "Example west arch, lower left corner",
        "source": "Example survey name, date and point identifier",
        "role": "control",
        "model": [1.2, -0.8, 2.1]
      },
      "geometry": {"type": "Point", "coordinates": [-3.7074, 40.4155, 700.0]}
    }
  ]
}
~~~

5. From the checkout, install the registration dependency in a virtual environment and run the fit. Choose an error budget appropriate for your reference accuracy and viewing distance. The 0.5 metre value below is an example.

~~~sh
python3 -m venv .tools/registration
.tools/registration/bin/python -m pip install -r tools/capture/requirements-registration.txt
.tools/registration/bin/python tools/capture/register.py captures/arcade-v1 landmarks.geojson --max-error-m 0.5
~~~

The solver fits one scale, one proper rotation and one translation in Earth-centred metres. It reports horizontal and signed vertical errors and saves the transform, observations and residuals in the scene manifest only after every control and independent check passes. A failed fit leaves the previous manifest intact. Review individual errors before loosening a threshold. Persistent errors at one end can indicate drift, a mistaken landmark, or inconsistent height references. A shorter overlapping take can help isolate drift.

6. Serve the checkout, open the capture and select **View aligned capture on Earth**. Toggle **Hide capture** while checking rooflines, thresholds and street corners against the underlying tiles. Check both sides of the overlap at walking height. Repeat for each adjoining capture using common survey features and separately measured checks. Registration places geometry; duplicate façades, mesh holes, collision surfaces and baked lighting still need inspection before release. The release catalogue remains opt-in.
