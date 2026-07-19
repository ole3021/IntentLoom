# @intentloom/skills

The official distribution package for IntentLoom skills.

This package contains data only. It does not install a command and does not
provide a runtime process.

## Package layout

```text
dist/
├── manifest.json
└── skills/
    └── <skill-id>/
        └── SKILL.md
```

The editable source of every skill is the repository root `skills/` directory.
The published package is generated from that source during packaging.
