"""Assemble the static map for GitHub Pages with Python 3, no third-party tools."""
from pathlib import Path
from zipfile import ZipFile
import hashlib,shutil,io

output=Path('_site')
output.mkdir(exist_ok=True)
bundles={'frames.zip': '132c10ffc37a6dffb221176646ce55e088df63bdf9aae1a766d229c4bfa15e78', 'relief.zip': '926ccd97609fbc21c25590bf2bc669080ee3586417001a1a16a38768b6e4869a', 'resources.zip': '4d4e831ac5af101b204c8ab113eb362b6877d688aec672d39d265ad0715bdcb5'}
for name,expected in bundles.items():
    path=Path(name)
    parts=sorted(Path("packs").glob(name+".*"))
    data=b"".join(p.read_bytes() for p in parts) if parts else path.read_bytes()
    if hashlib.sha256(data).hexdigest()!=expected:
        raise ValueError(f'Unexpected resource checksum for {name}')
    with ZipFile(io.BytesIO(data)) as archive:
        archive.extractall(output)
shutil.copyfile('index.html',output/'index.html')
for name in ['site.css','atlas.js','data.js','territories.js']:
    shutil.copyfile(name,output/'assets'/name)
print('Prepared',sum(p.is_file() for p in output.rglob('*')),'files for Pages')
