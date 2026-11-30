# Keeping the South Korea university page up to date

The page at `/destinations/south-korea/universities` reads its list from a **Google Sheet**.
When the partner sends a new Excel file (about every 6 months), paste it into the sheet.
The website picks up the change **within an hour**. No code, no redeploy.

You don't have to remember to do it either:

- **Old dates handle themselves.** Each application round shows *Open now*, *Upcoming* or is
  crossed out once it has closed. When every round of a program has closed, the page says
  "Next intake dates coming soon" instead of showing old dates as if they were current.
- **GitHub reminds you.** Every Monday a check runs. When nothing is open or coming up, or
  the sheet stops working, it opens a GitHub issue assigned to you, and GitHub emails you.
  It closes that issue by itself once the list is fixed.

---

## One-time setup (about 15 minutes)

### 1. Create the sheet

1. Go to [sheets.new](https://sheets.new) to create a new Google Sheet. Name it **Korea universities — website**.
2. **File → Import → Upload** and choose `data/korea-universities.csv` from this project.
   Pick **Replace current sheet**. This loads today's list.
3. Rename that tab (bottom left) to **Universities**.
4. *(Optional)* Add a second tab called **Highlights** for your own "Why choose" points. Put the
   university name (or short name like `KSU`) in column A and one point per column after it:

   | University | Highlight 1 | Highlight 2 |
   |---|---|---|
   | KSU | Direct partner since 2022 | Nepali student community on campus |

   The site also writes its own points from the data (lowest fee, best scholarship, no-IELTS
   options and so on). They update automatically when the numbers change, so they never go stale.

### 2. Publish the tabs as CSV

1. **File → Share → Publish to web.**
2. Under *Link*, choose the **Universities** tab and **Comma-separated values (.csv)**. Click **Publish**.
3. Copy the link. It looks like
   `https://docs.google.com/spreadsheets/d/e/2PACX-…/pub?gid=0&single=true&output=csv`.
4. If you made a Highlights tab, repeat for it and copy that link too.

Publishing makes the sheet readable by anyone who has the link. That's fine here: it holds the
same information the website shows. Don't put private notes in this sheet.

### 3. Give the links to the website

In your hosting dashboard (for Vercel: *Project → Settings → Environment Variables*), add:

| Name | Value |
|---|---|
| `KOREA_UNIVERSITIES_CSV_URL` | the Universities link |
| `KOREA_HIGHLIGHTS_CSV_URL` | the Highlights link (optional) |

Then **redeploy once**. From then on, the site re-reads the sheet every hour.

### 4. Check it works

Open `https://www.discoverypathway.edu.np/api/korea-universities/status`. You should see
`"source": "sheet"` and `"sheetError": null`. Then, on GitHub, go to **Actions → University data check → Run workflow**
to run the weekly check once by hand.

---

## Every update (about 10 minutes)

1. Open the partner's new Excel file and the Google Sheet.
2. In the sheet's **Universities** tab, select everything below the header row and delete it.
3. Copy the partner's rows (not their header) and paste them in. Merged cells are fine: a blank
   cell means "same as above".
4. Check the header row still has these columns. Their order doesn't matter, and extra columns are ignored:

   `University` · `Location` · `Visa Type` · `Degree` · `Major` · `Eligibility` ·
   `Application Schedule` · `Tuition Fee` · `Scholarship` · `Remark`

5. Wait up to an hour, then look at the page.

### What the site does with each column

| Column | What happens |
|---|---|
| University | A new name starts a new university. A short name in brackets, like `(KSU)`, becomes the short name. |
| Location | Shown on the card. "Seoul", "Busan" and Gyeonggi cities (Seongnam, Yongin, Suwon, Ansan…) set the location filter. |
| Visa Type / Degree | A value here starts a new program (Undergraduate, Master, MBA, PhD, language program). |
| Major | One course per row. `A / B / C` in one cell becomes three courses. |
| Eligibility | IELTS bands set the English filter. "No IELTS" / "N/A" marks a course as no-IELTS. **Rows that need TOPIK are left out**, and TOPIK is removed from mixed text. |
| Application Schedule | Dates become rounds with open/closed status. `11-Sep-26 ~ 25-Sep-26`, `Sep 11 – Sep 25, 2026`, `Apr 1–15` and `Until Jul 15, 2026` all work. "Round 1:" labels are kept. "To be determined" shows *Dates to be announced*. **Always include the year** if you can: without one, the current year is assumed. |
| Tuition Fee | The first number is the fee per semester in won. Text in brackets becomes a note. "after 50% scholarship" is recognised. Fees in USD are shown as written. |
| Scholarship | One tier per line. TOPIK lines are hidden. The highest first-semester % is used for sorting (alumni and 2nd-semester lines don't count). |
| Remark | Shown as notes under the requirements. Lines about application fees or TOPIK are hidden. |
| Application Fee | Ignored, so it's never shown. |

### If something goes wrong

- **The page still shows old data after an hour.** Open the status link above. If `sheetError`
  isn't `null`, it says what's wrong. The usual causes are that the tab isn't published, or the
  `University`, `Major` or `Tuition` header was renamed.
- **The sheet breaks.** The site never goes blank. It falls back to the backup copy in
  `data/korea-universities.csv`, and the weekly check emails you.
- **Updating the backup copy** (optional, once a year or so): **File → Download → CSV** from the
  sheet, and replace `data/korea-universities.csv` with it in the project.
