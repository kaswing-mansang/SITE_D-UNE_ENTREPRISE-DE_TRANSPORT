import urllib.request
import os

os.makedirs('images', exist_ok=True)

images = {
    'van-utilitaire.jpg': 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80',
}

for name, url in images.items():
    try:
        urllib.request.urlretrieve(url, f'images/{name}')
        print(f'OK: {name}')
    except Exception as e:
        print(f'FAIL: {name} - {e}')