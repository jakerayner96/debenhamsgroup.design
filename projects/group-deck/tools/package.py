#!/usr/bin/env python3
"""Package the Debenhams Group deck skill from this project folder.

    python3 projects/group-deck/tools/package.py <output folder>            write debenhams-group-deck-skill.zip there
    python3 projects/group-deck/tools/package.py <output folder> --install  and copy the skill into ~/.claude/skills/

The skill is SKILL.md + build.py + template/ and nothing else. The zip holds one top-level folder,
debenhams-group-deck/, which is what Claude (claude.ai, Settings, Capabilities, Skills) and Claude Code
(~/.claude/skills/) both expect. Nothing is deleted: files are written over the top.
"""
import os
import shutil
import sys
import zipfile

NAME = 'debenhams-group-deck'
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEEP = ['SKILL.md', 'build.py', 'template']
SKIP = ('.DS_Store',)


def files():
    for item in KEEP:
        p = os.path.join(HERE, item)
        if os.path.isfile(p):
            yield p, item
        else:
            for root, _, names in os.walk(p):
                for n in sorted(names):
                    if n in SKIP:
                        continue
                    full = os.path.join(root, n)
                    yield full, os.path.relpath(full, HERE)


def main(argv):
    args = [a for a in argv if not a.startswith('--')]
    if not args:
        print(__doc__)
        return 2
    out = os.path.abspath(args[0])
    os.makedirs(out, exist_ok=True)
    zpath = os.path.join(out, NAME + '-skill.zip')
    n = 0
    with zipfile.ZipFile(zpath, 'w', zipfile.ZIP_DEFLATED) as z:
        for full, rel in files():
            z.write(full, os.path.join(NAME, rel))
            n += 1
    print('Zipped %d files to %s (%.1f MB)' % (n, zpath, os.path.getsize(zpath) / 1e6))
    if '--install' in argv:
        dest = os.path.join(os.path.expanduser('~'), '.claude', 'skills', NAME)
        for full, rel in files():
            target = os.path.join(dest, rel)
            os.makedirs(os.path.dirname(target), exist_ok=True)
            shutil.copyfile(full, target)
        print('Installed to ' + dest)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
