"""Package the offline site and its portable tests; use --check for a read-only comparison."""
import argparse
from difflib import SequenceMatcher
import hashlib
from html.parser import HTMLParser
from io import BytesIO
import json
import os
from pathlib import Path, PurePosixPath
import re
import subprocess
import stat
from tempfile import NamedTemporaryFile
from urllib.parse import unquote, urlsplit
import zipfile

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = 'coursehub-v1.0.1.zip'
PUBLIC_DOCS = ('ADDING_A_COURSE', 'AGENT_HARNESS_ARCHITECTURE', 'COGNITIVE_SCIENCE_DESIGN', 'LOCAL_GATEWAY')
PY_TOOLS = ('build_release', 'verify_all', 'validate', 'new_course', 'harness_server', 'sympy_check',
            'test_harness_server', 'test_tier1_verify')
JS_CHECKS = ('check_ac_feedback', 'check_content', 'check_course', 'check_harness', 'check_mfc',
             'check_sas', 'check_phase2_browser', 'check_phase3_browser', 'check_phase4_browser')


def release_files():
    names = {'index.html', 'DESIGN.md', 'LICENSE', '.gitignore', 'README.md', 'start_harness.bat',
             'start_harness.sh', 'assets/vendor/katex/LICENSE', 'assets/vendor/katex/katex.min.css',
             'assets/vendor/katex/katex.min.js', 'assets/vendor/katex/contrib/auto-render.min.js',
             'tools/harness_eval/golden_cases.json', 'tools/harness_eval/run_eval.cjs', 'tools/harness_tests/_load.cjs',
             'courses/registry.js'}
    names.update('docs/' + doc + '.md' for doc in PUBLIC_DOCS)
    names.update('tools/' + name + '.py' for name in PY_TOOLS)
    names.update('tools/' + name + '.cjs' for name in JS_CHECKS)
    names.update('tools/harness_tests/fixtures/baseline/' + name for name in ('app.js', 'hub.js', 'index.html'))
    # Follow only registered scripts and resources, so a draft JS file beside a course is never published.
    page = PageAssets()
    page.feed((ROOT / 'index.html').read_text(encoding='utf8'))
    for url in page.urls:
        if url.startswith('data:'):
            continue
        resource = PurePosixPath(url)
        if not resource.parts or resource.parts[0] not in ('assets', 'courses') or '..' in resource.parts or '\\' in url:
            raise ValueError(f'Unexpected resource path in index.html: {url}')
        names.add(resource.as_posix())
    registry = (ROOT / 'courses/registry.js').read_text(encoding='utf8')
    for directory in re.findall(r'^\s*"(courses/[\w-]+/)"\s*,?\s*$', registry, re.M):
        manifest = directory + 'course.js'
        names.add(manifest)
        text = (ROOT / manifest).read_text(encoding='utf8')
        scripts = re.search(r'\bscripts\s*:\s*\[(.*?)\]', text, re.S)
        if not scripts:
            raise ValueError(f'Missing scripts in {manifest}')
        names.update(directory + script for script in re.findall(r'[\'"]([\w/-]+\.js)[\'"]', scripts[1]))
    for pattern in ('assets/vendor/katex/fonts/KaTeX_*.woff2', 'assets/vendor/katex/fonts/KaTeX_*.woff',
                    'assets/vendor/katex/fonts/KaTeX_*.ttf', 'tools/harness_tests/*.test.cjs'):
        names.update(p.relative_to(ROOT).as_posix() for p in ROOT.glob(pattern))
    files = {}
    for name in sorted(names):
        source = ROOT / name
        if source.resolve() != source or not source.is_file():
            raise ValueError(f'Missing or linked release input: {name}')
        data = source.read_bytes()
        if source.suffix not in ('.ttf', '.woff', '.woff2'):
            data = data.replace(b'\r\n', b'\n')
            if name == 'start_harness.bat':
                data = data.replace(b'\n', b'\r\n')
        files[name] = data
    files['RELEASE.json'] = (json.dumps({'version': '1.0.1', 'privateSourceDirectories': ['lecture note', 'exam paper']}, indent=2) + '\n').encode()
    neutralize_public(files, ROOT)
    check_offline_assets(files)
    return files


class PageAssets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in ('script', 'img') and attrs.get('src'):
            self.urls.append(attrs['src'])
        if tag == 'link' and attrs.get('href'):
            self.urls.append(attrs['href'])


def check_offline_assets(files):
    def require(parent, ref):
        parts = urlsplit(ref)
        if parts.scheme == 'data' or ref.startswith('#'):
            return
        target = (PurePosixPath(parent) / unquote(parts.path)).as_posix()
        if parts.scheme or parts.netloc or target not in files:
            raise ValueError(f'Unavailable offline resource in {parent or "index.html"}: {ref}')

    page = PageAssets()
    page.feed(files['index.html'].decode('utf8'))
    for ref in page.urls:
        require('', ref)
    for name, data in files.items():
        if name.endswith('.css'):
            for ref in re.findall(r'''url\(\s*['"]?([^)'"\s]+)''', data.decode('utf8'), re.I):
                require(PurePosixPath(name).parent, ref)


def zip_bytes(files):
    buffer = BytesIO()
    with zipfile.ZipFile(buffer, 'w') as archive:
        for name, data in sorted(files.items()):
            entry = zipfile.ZipInfo('coursehub/' + name, date_time=(1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = (0o100755 if name == 'start_harness.sh' else 0o100644) << 16
            archive.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    return buffer.getvalue()


LEGACY_ZIP_SHA256 = '045fd0c2d3c7ba4f8323c12da7c6615318621b22d8ba08a57c8dc50414047168'


# Each entry selects published editorial replacements by line in the immutable v1 archive.
# Its digest covers only the corresponding private-source passages approved for replacement.
PUBLIC_EDITS = {
    'courses/c-lang/chapters/ch01.js': ('636,638,641,643,646,652,662,668',
        '7a6c5f4a23d0951431f2b8877be2b924d2dd228f711902e5ba6b06319cddaaa4'),
    'courses/c-lang/chapters/ch02.js': ('627-633,639,642-646,649,656,659,665,668-672,675,682,686',
        '9cd7223eccfa670650d517372cbc116bfeae98a2f1df2db8a65be422020a5c3e'),
    'courses/c-lang/chapters/ch09.js': ('523,581',
        '22444ffbd4f72ac1d2a552843eabe88cba718c2a3b7319cd40a8b0debd612ccf'),
    'courses/c-lang/chapters/ch10.js': ('557,559',
        '3ad2c3f061d22ce68cffec6b5d337f1800346f82b4c9cd213f6afac0812b8f02'),
    'courses/c-lang/chapters/ch11.js': ('442',
        '9b89ee2dc7695ccc63d84f547462047d9a2910ba587f0f6d6f89ef36a85b1eb7'),
    'courses/c-lang/chapters/ch12.js': ('540',
        'f85b84e7a2e2f15306beb93ee6312bab009d0dc404f8350f98751772ef090df9'),
    'courses/c-lang/course.js': ('4-5,18-21,28,95-96,105,122,124',
        '96e3a40ce939589e081cc1b9ea82dd124903ffb785b4345cbd103a234f69fdce'),
    'courses/c-lang/exam_blueprint.js': ('1',
        'b479d54692f5d20ec654a1797744c0afebd11f797de35b6dbbcd5a9f184ac34a'),
    'courses/c-lang/labs.js': ('81,83,89,109,305',
        '661b88e9c3cd1ee88fa5f8dc500fbc84a7b18545317026c07912868df42188ff'),
    'courses/c-lang/past_exams.js': ('2,7-9,11,16-18,20,31-34,41,45,49,51,53,61,63,86,88,108-109,111,113,117,119,127-128,136,152,157-158,166,278-279,720-721,981-982,1268,1273-1276',
        '2c068484647e8922b396a97af8193ba75733c1aa80fd58dd5297832657aa323d'),
    'courses/j1ac/chapters/ch1_sets.js': ('35',
        '8bb972de53ec289e49fbc8154bc854d6db123279847e5af4c516eab68767e7bf'),
    'courses/j1ac/chapters/ch3_complex.js': ('408,416,434-435',
        'c04d6bb5401bf7b8198e4a13281bbcba49036b7351b63c8dd86e4bd7c0d78cdf'),
    'courses/j1ac/course.js': ('18,20-21,29,71,78,113,116,119',
        '2c7c592694e3eb04e4c8a881cb867434e476304b98adb6981c2f9f6debb78791'),
    'courses/j1ac/past_exams.js': ('4-5,12-15,494-495,656-657,819-820,959-960,1031-1034,1041,1054,1082-1083,1169-1170',
        '920ec6e5fa22bbb4226511f26ae448feee7c0364f059cac7c04b98157bae599a'),
    'courses/mfc/chapters/ch13_partials.js': ('12',
        '72255bd8d44d2a558df0da3970439e3b1467ed58f5e251d1c058b276d3f08e42'),
    'courses/mfc/chapters/ch1_sets_functions.js': ('105-106,146,180,276,278',
        '0eb0cef9acb03897fefa4bae1f08d0daf217bc156681f36a5b4f1be3561fdeb5'),
    'courses/mfc/chapters/ch2_sequences.js': ('45,66-67,392',
        'a9d7a1827803156fee82272fa3d63fd13dd9a44ec2c712b71f8f74507cd8b24b'),
    'courses/mfc/chapters/ch4_derivatives.js': ('131',
        '6f590ef3763bb17ab3f88d82e40566833d73ff21881263605fd1d9a7d77b975a'),
    'courses/mfc/course.js': ('17,19-20,28,91,97,195,198',
        '6a8d31a4866c3a318af8e978ebbd8a4f7e9f32a2f7e059a759eaaf869953d2a1'),
    'courses/mfc/past_exams.js': ('7-9,1222,1251,1579,1603,1799,1844,1998,2415,2572,2590,2641,2669,2767,2809,2927,2980,3147,3178,3292,3403,3441,3981-3982,4207-4208,4423-4424,4759-4760',
        '09e997c8955daa1ba71ee35d2e330c5d256f248ba2071e2fb58a89f6f1e58608'),
    'courses/sas/chapters/ch1_foundations.js': ('187,488',
        '6d8fa6483cfdffc9fb2dd84ec2944286c26025c8bbba69e9ab1562478f91f189'),
    'courses/sas/chapters/ch3_sequences_advanced.js': ('4',
        'dd6b080a48c4ca46a878a71fd29369817da5cb586ea64a612a3b162ac20f73c4'),
    'courses/sas/chapters/ch5_series_tests.js': ('485,498',
        'd062f035fe90b0c5980f3f9efb5d8e0de3d40fe02350cbd2741a72d8ddb08c7c'),
    'courses/sas/chapters/ch6_power_series.js': ('1',
        '961d6a538cb8ce8c501cd451295b8369ac0a794ef8075d11b958fb43f1642705'),
    'courses/sas/course.js': ('17-20,28-29,70,76,101,104',
        '581c0b1f3daf188bb224504ddb5af71c12a60d687a6e5b7738200dd166787931'),
    'courses/sas/past_exams.js': ('4-5',
        'af005696fd4b5cf493115b81d00967185df91054fb0b48f55e7060777a9245e6'),
}


def _public_course(name, current, baseline):
    spec, expected = PUBLIC_EDITS[name]
    lines = set()
    for span in spec.split(','):
        first, _, last = span.partition('-')
        lines.update(range(int(first) - 1, int(last or first)))
    newlines = b'\r\n' if b'\r\n' in current else b'\n'
    old = baseline.replace(b'\r\n', b'\n').splitlines(keepends=True)
    new = current.replace(b'\r\n', b'\n').splitlines(keepends=True)
    projected = []
    reviewed = hashlib.sha256()
    def emit(start, end, left, right):
        source = new[left:right]
        selected = [index in lines for index in range(start, end)]
        if any(selected):
            if not all(selected):
                raise ValueError(f'Review overlapping edits in {name} near public line {start + 1}')
            reviewed.update(b''.join(source))
            projected.extend(old[start:end])
        else:
            projected.extend(source)
    for _, start, end, left, right in SequenceMatcher(None, old, new, autojunk=False).get_opcodes():
        if end - start == right - left:
            for index in range(end - start):
                emit(start + index, start + index + 1, left + index, left + index + 1)
        else:
            emit(start, end, left, right)
    if reviewed.hexdigest() != expected:
        raise ValueError(f'Review revised public attribution or examples in {name}')
    return b''.join(projected).replace(b'\n', newlines)


def neutralize_public(files, root):
    # The portable package has already applied these changes and carries the public marker.
    if (root / 'RELEASE.json').is_file():
        return
    original = root / 'release/coursehub-v1.0.0.zip'
    if hashlib.sha256(original.read_bytes()).hexdigest() != LEGACY_ZIP_SHA256:
        raise ValueError('Original public course archive has changed')
    with zipfile.ZipFile(original) as archive:
        for name in PUBLIC_EDITS:
            files[name] = _public_course(name, files[name], archive.read('coursehub/' + name))
    for name in ('assets/core/app.js', 'assets/harness/themes.js', 'tools/harness_tests/phase4_themes.test.cjs'):
        files[name] = re.sub(rb'\b[a-z0-9]+_math_(theme|lang)\b', rb'legacy_course_\1', files[name])
    name = 'tools/new_course.py'
    files[name] = re.sub(rb'(?m)^( +institution: +)"[^"\r\n]*"', rb'\1""', files[name])
    name = 'docs/ADDING_A_COURSE.md'
    files[name] = re.sub(rb'(?m)^[a-zA-Z]:\\[^\r\n]*\\(?=\r?$)', b'coursehub/', files[name])


def inspect_existing(output):
    legacy = output / 'coursehub-v1.0.0.zip'
    if legacy.exists() and hashlib.sha256(legacy.read_bytes()).hexdigest() != LEGACY_ZIP_SHA256:
        raise ValueError(f'Unexpected digest for historical archive: {legacy}')
    checkout = output / 'coursehub'
    if (checkout / '.git').exists():
        cmd = ['git', '--no-optional-locks', '-C', str(checkout), 'status', '--porcelain=v1', '-z',
               '--no-renames', '--untracked-files=all']
        entries = subprocess.check_output(cmd).split(b'\0')
        edited = sorted(os.fsdecode(item[3:]) for item in entries if item)
        print(f'Preserving {checkout} ({len(edited)} changed paths).' + (' ' + ', '.join(edited) if edited else ''))


def verify_archive(archive, files, destination=None):
    """Check every public path and byte before extracting for portable suite execution."""
    if archive.read_bytes() != zip_bytes(files):
        raise ValueError(f'Archive differs from the reproducible build: {archive}')
    with zipfile.ZipFile(archive) as bundle:
        expected = sorted('coursehub/' + name for name in files)
        if bundle.namelist() != expected:
            raise ValueError(f'Incorrect archive inventory or ordering: {archive}')
        for entry in bundle.infolist():
            name = entry.filename.removeprefix('coursehub/')
            data = bundle.read(entry)
            mode = entry.external_attr >> 16
            if (not stat.S_ISREG(mode) or entry.date_time != (1980, 1, 1, 0, 0, 0)
                    or bool(mode & 0o111) != (name == 'start_harness.sh') or data != files[name]):
                raise ValueError(f'Archive contents or metadata differ: {entry.filename}')
            if destination is not None:
                target = destination / name
                target.parent.mkdir(parents=True, exist_ok=True)
                with target.open('xb') as stream:
                    stream.write(data)
                target.chmod(stat.S_IMODE(mode))


def build(output, check=False):
    archive = output / ARCHIVE
    if output == ROOT or output.is_relative_to(ROOT / 'release' / 'coursehub') or archive.is_symlink():
        raise ValueError('Select an output directory separate from the source and public checkout')
    inspect_existing(output)
    files = release_files()
    if check or archive.exists():
        verify_archive(archive, files)
    else:
        output.mkdir(parents=True, exist_ok=True)
        with NamedTemporaryFile(prefix='.coursehub-', suffix='.zip', dir=output, delete=False) as stream:
            staging = Path(stream.name)
        try:
            staging.write_bytes(zip_bytes(files))
            verify_archive(staging, files)
            # Publish only after validation. Both operations fail if a concurrent publisher claimed the name.
            if os.name == 'nt':
                staging.rename(archive)
            else:
                os.link(staging, archive)
        finally:
            staging.unlink(missing_ok=True)
    print(f'{len(files)} files | {archive} | SHA-256 {hashlib.sha256(archive.read_bytes()).hexdigest()}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output-dir', type=Path, default=ROOT / 'release',
                        help='Parent directory for the versioned ZIP (default: release/)')
    parser.add_argument('--check', action='store_true', help='Compare the ZIP against public inputs without writing')
    args = parser.parse_args()
    try:
        build(args.output_dir.resolve(), args.check)
    except (OSError, ValueError, zipfile.BadZipFile, subprocess.CalledProcessError) as exc:
        parser.exit(1, f'Release failed: {exc}\n')


if __name__ == '__main__':
    main()
