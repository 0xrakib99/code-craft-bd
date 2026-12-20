# Code Craft BD

Code Craft BD — Digital Development Studio-এর ওয়েবসাইট। Static HTML/CSS/JavaScript দিয়ে তৈরি single-page site: hero/about, Our Services, Featured Projects, Technologies We Use, Our Development Process এবং contact section।

## Run

সরাসরি `index.html` browser-এ খুললেই চলবে। অথবা static server দিয়ে:

```bash
python3 -m http.server 8000
# তারপর http://localhost:8000
```

## Structure

- `index.html` — মূল পেজ
- `css/` — style, components, animations, responsive
- `js/` — main, theme, navigation, animations, cursor, projects, contact, script
- `image/logo/` — logo ও project ছবি

## Note

এই repository-তে text ফাইলগুলো (HTML/CSS/JS) push করা হয়েছে। `image/logo/`-এর 8টি binary ছবি (alarm.png, Birthday.png, craft.png, EduNest.png, FarmCare.png, FlashCard.png, logo.jpg, shop.png) snapshot push-এ যায়নি — ছবিগুলো মূল ফোল্ডার থেকে আলাদাভাবে যোগ করতে হবে, নাহলে পেজে ছবি দেখাবে না।
