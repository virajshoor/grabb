import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))

import clean_urls
import extract_corpus
import extract_manuals
import import_cleanyourtv
import scrape_curated


class TestPipeline(unittest.TestCase):
    def test_clean_urls_canonicalization_and_filtering(self):
        url, host = clean_urls.normalize(
            "https://old.reddit.com/r/AndroidTV/comments/abc123/some_slug/?utm_source=test"
        )
        self.assertEqual(host, "reddit.com")
        self.assertEqual(url, "https://reddit.com/r/androidtv/comments/abc123")

        blocked_row = {
            "domain": "makeuseof.com",
            "canonical_url": "https://makeuseof.com/top-10-apps",
            "title": "Top 10 Android TV Apps",
            "description": "Best apps",
            "query_numbers": [1],
            "devices": ["Android TV"],
            "published_at": "2026-01-01",
        }
        tier, reason = clean_urls.classify(blocked_row)
        self.assertEqual(tier, "blocked")
        self.assertEqual(reason, "excluded domain")

        good_row = {
            "domain": "github.com",
            "canonical_url": "https://github.com/example/cleanyourtv/issues/42",
            "title": "Bootloop on TCL Google TV after pm disable-user com.google.android.tungsten.setupwraith",
            "description": "Causes bootloop on reboot",
            "query_numbers": [1, 2],
            "devices": ["TCL Google TV"],
            "published_at": "2026-06-01",
        }
        tier2, reason2 = clean_urls.classify(good_row)
        self.assertEqual(tier2, "tier1_github")
        self.assertEqual(reason2, "")

    def test_firmware_sanitizer_rejects_bogus_tokens(self):
        self.assertEqual(extract_corpus.clean_firmware_token("Android TV 14"), "Android TV 14")
        self.assertEqual(extract_corpus.clean_firmware_token("Fire OS 8"), "Fire OS 8")
        self.assertEqual(extract_corpus.clean_firmware_token("One UI 6.1"), "One UI 6.1")
        self.assertEqual(extract_corpus.clean_firmware_token("HyperOS 2.0"), "HyperOS 2.0")
        self.assertIsNone(extract_corpus.clean_firmware_token("Android 1.0"))
        self.assertIsNone(extract_corpus.clean_firmware_token("android 3"))
        self.assertIsNone(extract_corpus.clean_firmware_token("HyperOS 4"))
        self.assertIsNone(extract_corpus.clean_firmware_token("ps7613.4574609/page-4"))

    def test_core_protected_packages_never_marked_safe(self):
        page = {
            "markdown": "## Safe to disable\nadb shell pm disable-user --user 0 com.google.android.inputmethod.latin\n",
            "firmware_mentions": ["Android TV 14"],
        }
        src = {
            "url": "https://xdaforums.com/t/example.123",
            "source_type": "xda_thread",
            "published_date": "2026-05-01",
        }
        extracted = extract_corpus.extract(page, src)
        self.assertIn("com.google.android.inputmethod.latin", extracted)
        row, _ = extracted["com.google.android.inputmethod.latin"]
        self.assertEqual(row["verdict"], "never_touch")

    def test_synthesized_symptom_contains_no_raw_markdown(self):
        raw_forum = "OMG [click here](https://spam.example.com) | broken wifi | broke cast!!"
        summary = extract_corpus.summarize_symptom("breaks_feature", raw_forum)
        self.assertNotIn("http", summary)
        self.assertNotIn("|", summary)
        self.assertIn("Wi-Fi", summary)

    def test_scrape_firmware_mentions(self):
        mentions = scrape_curated.firmware_mentions("Tested on Fire OS 7.6 and One UI 6.1 and HyperOS 2.0")
        joined = " ".join(mentions).lower()
        self.assertIn("fire os 7", joined)
        self.assertIn("one ui 6", joined)
        self.assertIn("hyperos 2", joined)

    def test_cleanyourtv_parser_and_core_re(self):
        sample = """
# Example TV (Android TV 14, build UKR1.260308)
# Kept on purpose: com.amazon.imp (load-bearing for Home rendering)
# Protected: com.google.android.tungsten.setupwraith causes RecoveryActivity bootloop
com.vendor.telemetry
# com.vendor.voice  # voice remote breaks without this
# com.vendor.optional
"""
        disabled, commented, header_warn, _ = import_cleanyourtv.parse_debloat_file(sample)
        self.assertIn("com.vendor.telemetry", disabled)
        self.assertIn("com.vendor.voice", commented)
        self.assertIn("com.vendor.optional", commented)
        self.assertEqual(header_warn["com.google.android.tungsten.setupwraith"][0], "causes_bootloop")
        self.assertEqual(header_warn["com.amazon.imp"][0], "never_touch")
        self.assertTrue(import_cleanyourtv.is_core_protected("com.android.shell"))
        self.assertTrue(import_cleanyourtv.is_core_protected("com.mediatek.tv.service"))
        self.assertTrue(import_cleanyourtv.is_core_protected("com.cltv.mal"))
        self.assertFalse(import_cleanyourtv.is_core_protected("com.android.providers.calendar"))

    def test_manual_quirk_synthesis_no_prose_or_pipes(self):
        text = "Connect USB-C cable to computer and hold Volume Up + Power. Also check Safe Mode | https://spam.example.com [link](https://x.com)"
        quirks, buttons, reset_notes = extract_manuals.detect_extracted_quirks(text, "samsung_oneui")
        self.assertTrue(any("Volume Up + Power" in b for b in buttons))
        self.assertTrue(any("USB-C" in q for q in quirks))
        self.assertTrue(any("Safe Mode" in r for r in reset_notes))
        for item in [*quirks, *buttons, *reset_notes]:
            self.assertNotIn("http", item)
            self.assertNotIn("|", item)


if __name__ == "__main__":
    unittest.main()
