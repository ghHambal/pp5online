# Third-party notices

Face detection and face descriptor extraction use `@vladmandic/human` 3.3.6 (MIT). Its browser models are copied from the pinned npm package into the build output at development/build time. The upstream license is included in the generated `public/prayer-face-models/LICENSE-Human.txt` file.

The face descriptor model is used only for face matching. Age, gender, emotion, and race estimation modules remain disabled.
