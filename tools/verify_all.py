"""Run the offline CourseHub checks from any working directory and report timings."""
import argparse
import os
from pathlib import Path
import runpy
import shutil
import subprocess
from tempfile import TemporaryDirectory
import sys
import zipfile
from time import perf_counter

ROOT = Path(__file__).resolve().parents[1]


def verify_release(directory, python, env):
    builder = runpy.run_path(str(ROOT / 'tools' / 'build_release.py'))
    builder['inspect_existing'](directory)
    archive = directory / builder['ARCHIVE']
    with TemporaryDirectory(prefix='coursehub-verify-') as temporary:
        root = Path(temporary) / 'coursehub'
        builder['verify_archive'](archive, builder['release_files'](), root)
        print(f'Running the portable suites from {archive.name}', flush=True)
        return subprocess.run([*python, 'tools/verify_all.py'], cwd=root, env=env).returncode


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check-release', action='store_true', help='Also extract the actual versioned ZIP, verify its public files and run the portable suites')
    parser.add_argument('--release-dir', type=Path, default=ROOT / 'release', help='Alternative output directory to compare')
    args = parser.parse_args()
    node = shutil.which('node')
    if not node:
        parser.exit(1, 'Node.js is required for the course and harness suites.\n')
    python = [sys.executable, '-I', '-B', '-X', 'utf8']
    commands = [
        ('Site and manifest syntax', [*python, 'tools/validate.py']),
        ('Courses and complete C/C++ snippets', [node, 'tools/check_course.cjs', '--all', '--stats', '--compile-c', '--strict']),
        ('Course content', [node, 'tools/check_content.cjs']),
        ('MFC', [node, 'tools/check_mfc.cjs']),
        ('AC feedback', [node, 'tools/check_ac_feedback.cjs']),
        ('SAS', [node, 'tools/check_sas.cjs']),
        ('Harness', [node, 'tools/check_harness.cjs']),
        ('Local gateway', [*python, 'tools/test_harness_server.py']),
        ('Tier 1 verification', [*python, 'tools/test_tier1_verify.py']),
    ]
    env = os.environ.copy()
    optional_modules = ROOT / '.wave-tools' / 'node_modules'
    if optional_modules.is_dir():
        env['NODE_PATH'] = os.pathsep.join(filter(None, [env.get('NODE_PATH'), str(optional_modules)]))
    begin = perf_counter()
    results = []
    for name, command in commands:
        print(f'\n--- {name} ---', flush=True)
        start = perf_counter()
        status = subprocess.run(command, cwd=ROOT, env=env).returncode
        results.append((name, status, perf_counter() - start))
    if args.check_release:
        print('\n--- Extracted release ---', flush=True)
        start = perf_counter()
        try:
            status = verify_release(args.release_dir.resolve(), python, env)
        except (OSError, ValueError, subprocess.CalledProcessError, zipfile.BadZipFile) as exc:
            print(f'Release verification failed: {exc}', file=sys.stderr)
            status = 1
        results.append(('Extracted release', status, perf_counter() - start))
    print('\nVerification summary')
    for name, status, seconds in results:
        print(f'{"FAIL" if status else "PASS"}  {seconds:6.2f}s  {name}')
    print(f'Total {perf_counter() - begin:.2f}s')
    return int(any(status for _, status, _ in results))


if __name__ == '__main__':
    sys.exit(main())
