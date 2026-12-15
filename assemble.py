"""Assemble the GitHub Pages site with the Python standard library."""
import hashlib
import io
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

bundles = {
    "frames.zip": "d470de0eece99bc90a596e6d8953cfabf07583898a399f50e07429247d7707fe",
    "objects.zip": "ccc7e826d7dd3311e8374d9c194bf3c19cf96ef3d19ff5b1317e55b4b0287ced",
    "relief.zip": "926ccd97609fbc21c25590bf2bc669080ee3586417001a1a16a38768b6e4869a",
    "resources.zip": "92a31ca6ecf7ba57e8b12268c5071a95fcf8760e3ef658f97aa745c8b87ad595"
}
direct = ['index.html', 'assets/site.css', 'assets/reader.js', 'assets/territories.js', 'assets/data.js']
output = Path("_site")
with TemporaryDirectory(dir=".") as tmp:
    stage = Path(tmp)
    for name, expected in bundles.items():
        parts = sorted(Path("packs").glob(name+".*"))
        data = b"".join(p.read_bytes() for p in parts)
        if hashlib.sha256(data).hexdigest() != expected:
            raise ValueError(f"Resource checksum mismatch for {name}")
        with ZipFile(io.BytesIO(data)) as archive:
            archive.extractall(stage)
    for item in direct:
        shutil.copyfile(Path(item).name, stage/item)
    frames = list((stage/"assets/frames").glob("*.js"))
    if len(frames) != 104 or any(not -3400 <= int(p.stem) < 0 for p in frames):
        raise ValueError("Unexpected historical period")
    if output.is_symlink() or (output.exists() and not (output/"index.html").is_file()):
        raise ValueError("Use a clean build directory or an existing site")
    with TemporaryDirectory(dir=".") as swap:
        old = Path(swap)/"previous"
        if output.exists():
            output.rename(old)
        try:
            stage.rename(output)
        except Exception:
            if old.exists():
                old.rename(output)
            raise
print("Prepared", sum(p.is_file() for p in output.rglob("*")), "files for Pages")
