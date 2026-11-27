# 🎈 ONEderful Year – Baby Boy's 1st Birthday Memory Website
**Date of 1st Birthday:** 29 November 2026  
**Website Title:** ONEderful Year – Our Little Prince Turns ONE  

---

## 📸 How to Upload and Replace Your Baby Photos & Videos

You have **two super easy methods** to add all your photos and videos:

### Method 1: Instant Browser Upload (Zero Coding, Works Anywhere)
1. Open the website in your browser (on phone, tablet, or desktop).
2. Click directly on **any photo placeholder** or the **Camera / Upload button** on any card.
3. Select your baby photo (JPG, PNG, HEIC, WebP) or video (MP4, WebM, MOV).
4. Click **"Save to Memories"**.
5. Your photo or video will instantly appear in place and is saved in your browser's persistent database!

---

### Method 2: Permanent Files (For Hosting, Sharing & Deploying)
If you want to permanently embed all media so anyone opening your website on any device sees all the photos:

1. **Place your baby photos** in:
   ```
   public/assets/photos/
   ```
   *Example filenames:*
   - `hero-prince.jpg`
   - `month-01.jpg` to `month-12.jpg`
   - `family-mama-baba.jpg`
   - `first-smile.jpg`

2. **Place your baby videos** in:
   ```
   public/assets/videos/
   ```
   *Example filenames:*
   - `first-moments.mp4`
   - `giggles.mp4`
   - `birthday-cake.mp4`

3. **Update `src/data/memories.ts`:**
   Simply set the `image` or `videoSrc` fields to your filenames:
   ```typescript
   export const initialSiteConfig: SiteConfig = {
     babyName: "Our Little Prince",
     // ...
     heroImage: "/assets/photos/hero-prince.jpg",
   };
   ```

---

## ✨ Features Included

1. **Full-Screen Dreamy Hero Section**:
   - Animated clouds, floating balloons, starry sky, gentle falling confetti.
   - Large rounded baby photo frame with golden glow.
   - Dual CTAs: "Explore My Little World ♥" and "Watch Our Memories".

2. **A Little Note**:
   - Emotional message from parents.
   - Custom hand-crafted royal baby teddy bear illustration.

3. **12-Month Interactive Milestone Scrapbook**:
   - Month 01: Hello, Little World!
   - Month 02: Tiny Smiles
   - Month 03: Growing Cuter Every Day
   - Month 04: Little Explorer
   - Month 05: Bundle of Joy
   - Month 06: Halfway to ONE!
   - Month 07: Little Adventures
   - Month 08: Those Precious Expressions
   - Month 09: Our Happy Little Star
   - Month 10: So Much to Discover
   - Month 11: Almost ONE!
   - Month 12: My First Birthday!

4. **Digital Masonry Photo Gallery & Lightbox**:
   - Categories: All Memories, Cute Smiles, Family Moments, Little Adventures, Special Days.
   - Fullscreen lightbox with zoom, prev/next, and quick replace button.
   - Smooth performance supporting 50–100+ images with lazy loading.

5. **Video Memories ("Memories in Motion")**:
   - 5 dedicated video cards with titles and duration badges.
   - HTML5 responsive video player modal.

6. **Family Love Collage**:
   - Quotes and messages from Mama & Baba, Grandparents, and Family.

7. **Birthday Celebration**:
   - Animated giant number "1" with royal crown.
   - Birthday cake illustration with candle flame.
   - Multi-stage confetti celebration blast with floating hearts.

8. **A Thousand Wishes for You**:
   - Islamic prayer for blessing, health, happiness, and success.

9. **Ambient Music Box**:
   - Gentle crystal lullaby music box (Web Audio API - no external file needed).
   - Non-intrusive, user-activated only (never autoplays).
