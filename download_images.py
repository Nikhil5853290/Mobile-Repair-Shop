import os
import requests
from PIL import Image
import io

def download_image(url, filename):
    try:
        response = requests.get(url)
        response.raise_for_status()
        img = Image.open(io.BytesIO(response.content))
        # Convert to RGB if image is RGBA
        if img.mode == 'RGBA':
            img = img.convert('RGB')
        img.save(filename)
        print(f"Downloaded {filename}")
    except Exception as e:
        print(f"Error downloading {filename}: {e}")

# Create images directory if it doesn't exist
os.makedirs("assets/images", exist_ok=True)

# List of real mobile repair images from Unsplash
images = {
    "hero-repair.jpg": "https://images.unsplash.com/photo-1623998021446-45cd9b269056?q=80&w=1200",
    "about-hero.jpg": "https://images.unsplash.com/photo-1623998021441-a3c2a0871b6c?q=80&w=1200",
    "our-story.jpg": "https://images.unsplash.com/photo-1623998021438-8d0b95d6e8f7?q=80&w=800",
    "team-1.jpg": "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400",
    "team-2.jpg": "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400",
    "team-3.jpg": "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=400",
    "service-phone.jpg": "https://images.unsplash.com/photo-1623998021447-4295fca8bcc8?q=80&w=600",
    "service-laptop.jpg": "https://images.unsplash.com/photo-1623998021450-85c29c644e0d?q=80&w=600",
    "service-tablet.jpg": "https://images.unsplash.com/photo-1623998021453-377edc4c434e?q=80&w=600",
    "service-water.jpg": "https://images.unsplash.com/photo-1623998021444-1f6c4e40a0b3?q=80&w=600"
}

# Download each image
for filename, url in images.items():
    filepath = os.path.join("assets/images", filename)
    download_image(url, filepath) 