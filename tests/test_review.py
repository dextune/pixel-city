"""Release approval is per-world and invalidated on a source edit."""
import sys
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
import _review as review


class ReviewTest(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        override = patch.object(review, 'REPO_ROOT', root)
        override.start()
        self.addCleanup(override.stop)
        self.source = root / 'worlds' / 'example' / 'effects.js'
        self.source.parent.mkdir(parents=True)
        self.source.write_text('// first render')
        self.record = dict(review.template('example'), author='artist', reviewer='critic',
                           track='A', blockers=[], notes=dict.fromkeys(review.NOTES, 'inspected'),
                           scores=dict(review.LIMITS, composition=20))

    def test_approval_expires(self):
        self.assertTrue(review.needs_review('example'))
        with self.assertRaisesRegex(ValueError, 'Missing'):
            review.require_review('example')
        self.assertEqual(review.validate('example', self.record), 95)
        self.source.write_text('// revised render')
        with self.assertRaisesRegex(ValueError, 'stale'):
            review.validate('example', self.record)

    def test_rejections(self):
        for override in (
            dict(reviewer=' ARTIST '), dict(blockers=['floating bridge']), dict(notes={}),
            dict(scores=dict(review.LIMITS, composition=19)), dict(scores=dict(review.LIMITS, motion=16)),
            dict(scores=dict(review.LIMITS, exploration=14.5)), dict(track='unknown'),
        ):
            with self.subTest(override=override), self.assertRaises(ValueError):
                review.validate('example', {**self.record, **override})
