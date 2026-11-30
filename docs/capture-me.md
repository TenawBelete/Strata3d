# Capture yourself (See myself, key P)

A friend walks around you with your phone while you stand still. The pipeline turns the photos into a
photoreal 3D you, stood up at your real height (data/avatar/me.json), and See myself shows it on the map.

## What you need
- A helper, your phone, 10 minutes.
- Daylight in shade or a cloudy day (no hard sun: the shadows would be baked onto you).
- A place with plenty of things around (a park is perfect). No one walking right behind you.

## You (the one standing)
- Clothes that don't move in the wind (zip the jacket, no scarf). Avoid shiny or all-black clothes.
- Feet a little apart. Arms a little away from your body, like a small "A". Hands open and relaxed.
- Look at one point straight ahead, neutral face. **Don't move at all** for about 3 minutes. Breathe normally.

## The helper (the one with the phone)
- Camera: **HDR off**, flash off, 1× lens, no zoom, no portrait or beauty mode. Hold the phone upright.
- Tap and hold on the person to lock focus and brightness (AE/AF lock).
- **Photo 1: straight in front of them** (this tells the app which way is the front).
- Walk around them about **2 big steps away**, one photo every small step, whole body in the picture:
  1. a circle with the phone at **chest height**,
  2. a circle with the phone at **knee height**, tilted a little up,
  3. a circle with the phone **held high**, tilted down (top of the head and shoulders).
- Then about 15 closer photos (1 step away) of the face and hands, moving slowly round the front.
- About 130–150 photos in total. A blurry one doesn't matter; the pipeline drops them.

```
          high circle, looking down
       ·  ·  ·  ·  ·  ·  ·  ·  ·
     ·    chest circle           ·
   ·   ·  ·  ·  ·  ·  ·  ·  ·  ·   ·
        knee circle, looking up
              \   |   /
                  O     ← you, still, arms a little out
                 /|\
                 / \
          ① first photo from the front
```

## Then
1. Put the photos (JPGs, straight from the phone) in **Strata3d/me-in/**.
2. Double-click **Eutopia-Me.command**. About 1½ hours (keep the Mac awake). `STEPS=7000` gives a 30-minute preview.
3. Open the map, land anywhere, press **Run**, then **P** (or More → See myself): you, from behind and from the front.

Taking new photos: put them in me-in/ instead of the old ones and run it again. The previous you is kept in
data/avatar/old/. Your scan stays on your Mac: it is not in git and not copied into the published site.

## What to expect
- Looks like a photo of you from a couple of metres: your face, hair, clothes and true height.
- Very close up, fingers, hair edges and the face can be a little soft.
- It is a **still pose**: when you walk, you glide in that pose (a rigged GLB in data/avatar/me.glb walks
  instead, but looks less like you).
- The light is the light of the day you were captured.
