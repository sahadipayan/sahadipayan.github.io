"""Remove JPEG metadata without decoding or recompressing the photograph."""


def strip_jpeg_metadata(data):
    if not data.startswith(b'\xff\xd8'):
        raise ValueError('Not a JPEG image')
    output = bytearray(data[:2])
    position = 2
    while position < len(data):
        start = position
        if data[position] != 0xff:
            raise ValueError('Invalid JPEG marker')
        while data[position] == 0xff:
            position += 1
        marker = data[position]
        position += 1
        if marker in (0xda, 0xd9):  # Preserve encoded pixels and all scan data.
            output.extend(data[start:])
            return bytes(output)
        if marker in (0x01, *range(0xd0, 0xd8)):
            output.extend(data[start:position])
            continue
        length = int.from_bytes(data[position:position + 2], 'big')
        end = position + length
        if length < 2 or end > len(data):
            raise ValueError('Invalid JPEG segment length')
        # EXIF/XMP, Photoshop/IPTC, comments, and other optional application data.
        # Keep JFIF, color profiles, and Adobe color transform markers.
        if marker != 0xfe and not (0xe0 <= marker <= 0xef and marker not in (0xe0, 0xe2, 0xee)):
            output.extend(data[start:end])
        position = end
    raise ValueError('JPEG is missing its image data')
