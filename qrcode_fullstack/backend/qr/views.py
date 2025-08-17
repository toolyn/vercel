import io
from django.http import HttpResponse
import qrcode
from PIL import Image, ImageDraw, ImageFont

def generate_qr(request):
    import json
    data = json.loads(request.body.decode('utf-8'))
    url = data.get('url', '')
    footer_text = data.get('footer_text', 'Scan me')
    color = data.get('color', 'black')

    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)

    img = qr.make_image(fill_color=color, back_color="white").convert("RGB")

    # 添加 footer 文本
    if footer_text:
        draw = ImageDraw.Draw(img)
        font = ImageFont.load_default()
        w, h = img.size
        text_w, text_h = draw.textsize(footer_text, font=font)
        new_img = Image.new("RGB", (w, h + text_h + 10), "white")
        new_img.paste(img, (0, 0))
        draw = ImageDraw.Draw(new_img)
        draw.text(((w - text_w) / 2, h + 5), footer_text, fill="black", font=font)
        img = new_img

    buffer = io.BytesIO()
    img.save(buffer, format="PNG")
    buffer.seek(0)

    return HttpResponse(buffer, content_type="image/png")
