import unittest
import numpy as np
from register import earth, register


def fixture():
    # Artificial controls, including a building-height independent check.
    coords = [[0,0,0],[.0003,0,1],[0,.0003,0],[.0002,.00015,12]]
    origin = np.array([6378137,0,0])
    features = []
    for i, geo in enumerate(coords):
        up,east,north = earth(*geo)[0]-origin
        features.append(dict(type="Feature",geometry=dict(type="Point",coordinates=geo),
            properties=dict(name=str(i),source="synthetic",role="check" if i==3 else "control",
                            model=list(map(float,[east/2+4,up/2+1,-north/2-3])))))
    return dict(type="FeatureCollection",heightDatum="WGS84-ellipsoid",features=features)


class RegistrationTest(unittest.TestCase):
    def test_known_transform(self):
        result=register(fixture(),.001)
        expected=[[0,2,0,6378135],[2,0,0,-8],[0,0,-2,-6],[0,0,0,1]]
        np.testing.assert_allclose(result["modelToEcefRows"],expected,atol=1e-7)
        self.assertLess(result["landmarks"][-1]["errorM"],1e-7)

    def test_bad_altitude_withheld(self):
        doc=fixture()
        doc["features"][-1]["geometry"]["coordinates"][2]+=4
        with self.assertRaisesRegex(ValueError,"check"):
            register(doc,1)

    def test_poor_geometry(self):
        doc=fixture()
        for i,p in enumerate(doc["features"]):
            p["properties"]["model"]=[0,0,i]
        with self.assertRaisesRegex(ValueError,"geometry"):
            register(doc,1)

    def test_requires_independent_point(self):
        doc=fixture()
        doc["features"].pop()
        with self.assertRaisesRegex(ValueError,"check"):
            register(doc,1)

    def test_rejects_unknown_height_reference(self):
        doc=fixture()
        doc["heightDatum"]="sea level"
        with self.assertRaisesRegex(ValueError,"heightDatum"):
            register(doc,1)
