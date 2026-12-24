"""Independent city review shared by browser QA, CI and media export."""
import base64
import hashlib
import json
from pathlib import Path

from _city_runner import REPO_ROOT, install_deterministic_stepper, step_and_capture_png

LIMITS = dict(composition=25, architecture=25, local_content=20, motion=15, exploration=15)
NOTES = ('layout', 'structures', 'details', 'movement', 'seoul_comparison', 'rework')


def fingerprint(city):
    directory = REPO_ROOT / 'worlds' / city
    digest = hashlib.sha256()
    for path in sorted(directory.rglob('*.js')):
        digest.update(path.relative_to(directory).as_posix().encode() + b'\0')
        digest.update(path.read_bytes().replace(b'\r\n', b'\n'))
    return digest.hexdigest()


def template(city):
    return dict(city=city, source=fingerprint(city), author='', reviewer='', track='',
                notes=dict.fromkeys(NOTES, ''), scores=dict.fromkeys(LIMITS, 0),
                blockers=['Pending independent inspection'])


def validate(city, record):
    if not isinstance(record, dict) or record.get('city') != city or record.get('source') != fingerprint(city):
        raise ValueError('Wrong city or stale source. Re-run QA and independent review.')

    def name(key):
        value = record.get(key)
        return value.strip().casefold() if isinstance(value, str) else ''

    if not name('author') or not name('reviewer') or name('author') == name('reviewer'):
        raise ValueError('Provide distinct author and independent reviewer identities.')
    if record.get('track') not in ('A', 'B', 'C') or record.get('blockers') != []:
        raise ValueError('Choose track A/B/C and resolve every hard rejection before release.')
    notes = record.get('notes')
    for key in NOTES:
        if not isinstance(notes, dict) or not isinstance(notes.get(key), str) or not notes[key].strip():
            raise ValueError(f'Missing review evidence: {key}')
    scores = record.get('scores')
    if not isinstance(scores, dict) or scores.keys() != LIMITS.keys():
        raise ValueError('Use the five review categories in the generated template.')
    for key, limit in LIMITS.items():
        if type(scores[key]) is not int or not 0 <= scores[key] <= limit:
            raise ValueError(f'{key} must be an integer from 0 to {limit}')
    total = sum(scores.values())
    if total < 95:
        raise ValueError(f'{total}/100 is below 95. Rework, re-render and repeat independent review.')
    return total


def needs_review(city):
    # Only byte-equivalent pre-policy packs can keep their original release.
    legacy = json.loads(Path(__file__).with_name('legacy-worlds.json').read_text(encoding='utf-8'))
    return legacy.get(city) != fingerprint(city)


def require_review(city):
    path = REPO_ROOT / 'docs' / city / 'review.json'
    if not path.is_file():
        raise ValueError(f'Missing {path.relative_to(REPO_ROOT)}. Run qa-city.py {city} --review first.')
    return validate(city, json.loads(path.read_text(encoding='utf-8')))


def motion_check(page, out=None):
    install_deterministic_stepper(page, fps=30, warmup_frames=90)
    page.evaluate(Path(__file__).with_name('review-motion.js').read_text(encoding='utf-8'))
    for second in (0, 3, 6, 12, 18, 25, 120):
        errors = page.evaluate('(t) => window.reviewUntil(t)', second)
        if errors:
            return errors
        if out and second < 120:
            (out / f'motion_t{second}.png').write_bytes(step_and_capture_png(page, steps=0))
    if out:
        for stage in (1, 2, 3):
            url = page.evaluate("""stage => {
                PixelCity.MapBackdrop.renderProceduralMap(stage);
                return PixelCity.MapBackdrop.canvas.toDataURL();
            }""", stage)
            (out / f'pass{stage}.png').write_bytes(base64.b64decode(url.split(',')[1]))
    return []
