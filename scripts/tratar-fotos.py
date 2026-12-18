"""Converte as fotos geradas (PNG) em JPG otimizados para public/.
uso: python scripts/tratar-fotos.py [pasta_brutas]   (padrão: D:/oakberry-estudio/brutas)
Fotos de produto vão para public/produtos; as editoriais (hero, floresta, estilo de vida...) para public/editorial."""
import sys
from pathlib import Path
from PIL import Image, ImageEnhance

RAIZ = Path(__file__).resolve().parent.parent
BRUTAS = Path(sys.argv[1] if len(sys.argv) > 1 else "D:/oakberry-estudio/brutas")
EDITORIAL = {"hero", "floresta", "fruto", "colheita", "polpa", "praia", "tenis", "surf", "loja", "corrida"}

feitas = 0
for png in sorted(BRUTAS.glob("*.png")):
    nome = png.stem
    destino = RAIZ / "public" / ("editorial" if nome in EDITORIAL else "produtos") / f"{nome}.jpg"
    if destino.exists() and destino.stat().st_mtime > png.stat().st_mtime:
        continue
    destino.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(png).convert("RGB")
    # leve ajuste de contraste para o toque de vitrine, sem mudar cor
    im = ImageEnhance.Contrast(im).enhance(1.04)
    im.save(destino, "JPEG", quality=88, optimize=True, progressive=True)
    feitas += 1
print(f"{feitas} fotos tratadas")
