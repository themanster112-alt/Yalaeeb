# Smart Gamer 3D asset library

- `lib/` holds the downloaded models (not in git). Rebuild it with:
  - `python3 fetch_polyhaven.py`
  - `./fetch_quaternius.sh` (needs `pip install gdown`)
- `thumbs/` + `catalog/<pack>.jpg` (`python3 sheet.py`): one render per model in the channel's dark studio style (`blender -b -P catalog.py` under `xvfb-run`).
- `LICENSES.md`: source and licence of every asset. Add a row for anything new before using it.
- Blender needs `python3-numpy` for the glTF importer.
