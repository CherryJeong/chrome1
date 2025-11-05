#!/usr/bin/env python3
"""
Generate icon images for Official Email extension
"""

try:
    from PIL import Image, ImageDraw
    PILLOW_AVAILABLE = True
except ImportError:
    PILLOW_AVAILABLE = False
    print("PIL/Pillow not available, trying alternative method...")

def create_icon_with_pillow(size):
    """Create icon using Pillow"""
    # 배경 생성 (흰색)
    img = Image.new('RGBA', (size, size), (255, 255, 255, 0))
    draw = ImageDraw.Draw(img)

    # 원 그리기 (파란색)
    padding = size // 8
    draw.ellipse([padding, padding, size-padding, size-padding],
                 fill=(29, 161, 242, 255))

    # 체크마크 그리기 (흰색)
    # 간단한 체크마크 선
    check_width = max(2, size // 12)
    center = size // 2

    # 체크마크의 짧은 선 (왼쪽 아래)
    x1, y1 = center - size//6, center
    x2, y2 = center - size//12, center + size//8
    draw.line([x1, y1, x2, y2], fill=(255, 255, 255, 255), width=check_width)

    # 체크마크의 긴 선 (오른쪽 위)
    x3, y3 = x2, y2
    x4, y4 = center + size//5, center - size//6
    draw.line([x3, y3, x4, y4], fill=(255, 255, 255, 255), width=check_width)

    return img

def create_icon_html_canvas(size):
    """Create icon using HTML canvas (via Node.js or similar)"""
    import subprocess
    import json

    # SVG 생성
    svg_content = f'''<?xml version="1.0" encoding="UTF-8"?>
<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="{size/2}" cy="{size/2}" r="{size/2 - size/8}" fill="#1DA1F2"/>
  <path d="M {size*0.35} {size*0.5} L {size*0.45} {size*0.6} L {size*0.65} {size*0.35}"
        stroke="white" stroke-width="{max(2, size/12)}"
        stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>'''

    svg_path = f'/home/user/chrome1/icons/icon{size}.svg'
    with open(svg_path, 'w') as f:
        f.write(svg_content)

    print(f"Created SVG file: {svg_path}")
    return None

if __name__ == '__main__':
    sizes = [16, 48, 128]

    if PILLOW_AVAILABLE:
        print("Using Pillow to generate icons...")
        for size in sizes:
            img = create_icon_with_pillow(size)
            output_path = f'/home/user/chrome1/icons/icon{size}.png'
            img.save(output_path, 'PNG')
            print(f"Created: {output_path}")
    else:
        print("Generating SVG files as fallback...")
        for size in sizes:
            create_icon_html_canvas(size)
        print("\nNote: SVG files created. You may need to convert them to PNG manually.")
        print("You can use online tools or install Pillow: pip install Pillow")
