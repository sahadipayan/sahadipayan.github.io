"""Run on a network-connected machine: python localize_assets.py.

Downloads the existing original fonts/logos, then rewrites their references.
No site references change unless every download and validation succeeds.
"""
from pathlib import Path
import hashlib
import re
import urllib.request
import xml.etree.ElementTree as ET
from build import build
from image_privacy import strip_jpeg_metadata

ROOT = Path(__file__).resolve().parent
LOGOS = {
    'https://cdn.prod.website-files.com/63c578f55c1979a2be474264/69154aa2f76c5d410fa6edf0_RBfJBASRFw-_50nSpbQF2Gs2qjGg_27zuc8Iqh7c4uw.jpeg': 'assets/organizations/chipstack.jpeg',
    'https://eee.buet.ac.bd/outreach/branding/BUET_logo_color.svg': 'assets/organizations/buet.svg',
    'https://i.vimeocdn.com/portrait/93054375_640x640': 'assets/organizations/sonargaon.jpg',
    'https://mma.prnewswire.com/media/2429043/Caspia_Technologies_Full_Dark_Logo_Logo.jpg?p=publish': 'assets/organizations/caspia.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/3/32/Logo_of_DESCO.svg': 'assets/organizations/desco.svg',
    'https://upload.wikimedia.org/wikipedia/commons/8/8e/University_of_Florida_logo.svg': 'assets/organizations/uf.svg',
}
FONT_CSS = ('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Inter:wght@400;500;600;700'
            '&family=Manrope:wght@400;500;600;700;800'
            '&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..600;1,8..60,400..600&display=swap')
USER_AGENT = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
              '(KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 PortfolioAssetImport/1.0')


def download(url):
    if not url.startswith('https://'):
        raise ValueError('Only HTTPS downloads are allowed')
    request = urllib.request.Request(url, headers={'User-Agent': USER_AGENT})
    with urllib.request.urlopen(request, timeout=30) as response:
        data = response.read(12_000_001)
    if not data or len(data) > 12_000_000:
        raise ValueError('Empty or oversized asset')
    return data


def validate_image(data, name):
    if name.endswith('.svg'):
        root = ET.fromstring(data)
        if root.tag.rsplit('}', 1)[-1] != 'svg':
            raise ValueError('Expected SVG')
        for node in root.iter():
            if node.tag.rsplit('}', 1)[-1] in ('script', 'foreignObject'):
                raise ValueError('Active SVG content is not allowed')
            for key, value in node.attrib.items():
                if key.lower().startswith('on') or value.lower().startswith(('javascript:', 'http:', 'https:', '//')):
                    raise ValueError('Active or external SVG attribute is not allowed')
        return data
    if data.startswith(b'\xff\xd8'):
        return strip_jpeg_metadata(data)
    raise ValueError('Expected original JPEG image: ' + name)


def main():
    files = {}
    for url, name in LOGOS.items():
        print('Downloading', name)
        files[name] = validate_image(download(url), name)
    css = download(FONT_CSS).decode('utf-8')
    fonts = set(re.findall(r'url\((https://fonts\.gstatic\.com/[^)]+)\)', css))
    if not fonts:
        raise ValueError('No Google Font files found')
    for url in sorted(fonts):
        data = download(url)
        extension = {b'wOF2': '.woff2', b'wOFF': '.woff', b'\x00\x01\x00\x00': '.ttf', b'OTTO': '.otf'}.get(data[:4])
        if extension is None:
            raise ValueError('Invalid font download')
        name = hashlib.sha256(data).hexdigest()[:20] + extension
        files['assets/fonts/' + name] = data
        css = css.replace(url, name)
    files['assets/fonts/fonts.css'] = css.encode('utf-8')
    for family in ('caveat', 'inter', 'manrope', 'sourceserif4'):
        license_text = download(f'https://raw.githubusercontent.com/google/fonts/main/ofl/{family}/OFL.txt')
        if b'SIL OPEN FONT LICENSE' not in license_text:
            raise ValueError('Font license download could not be verified')
        files[f'assets/fonts/{family}-OFL.txt'] = license_text
    # All external data has been fetched and validated before changing the site.
    for name, data in files.items():
        path = ROOT / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    for name in ('index.html', 'content.js'):
        path = ROOT / name
        text = path.read_text(encoding='utf-8')
        for url, local in LOGOS.items():
            text = text.replace(url, local)
        # These sources are no longer needed in the CSP once assets are local.
        for host in ('fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.prod.website-files.com',
                     'eee.buet.ac.bd', 'i.vimeocdn.com', 'mma.prnewswire.com', 'upload.wikimedia.org'):
            text = text.replace(' https://' + host, '')
        path.write_text(text, encoding='utf-8')
    path = ROOT / 'styles.css'
    text = path.read_text(encoding='utf-8')
    text = re.sub(r"@import url\('https://fonts\.googleapis\.com/[^']+'\);", "@import url('assets/fonts/fonts.css');", text)
    path.write_text(text, encoding='utf-8')
    build()
    print('Original logos and fonts now load locally. Font licenses included.')


if __name__ == '__main__':
    try:
        main()
    except Exception as error:
        raise SystemExit('Asset import stopped: ' + str(error)) from error
