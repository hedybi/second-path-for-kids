"""Read bilingual lessons with explicit, independently editable example–puzzle pairs.

A row contains a puzzle with [answer/alternative/alternative] and, after ||,
a worked sentence with [one focus]. Optional << keeps the previous choices
for saved rounds. Optional :: introduces an English / Chinese hint. A line
starting with + explains a level or model and ! explains the solved puzzle.
"""
import re
from pathlib import Path


def choices(body):
    options = body.split("/")
    if len(options) != 3 or len({o.strip() for o in options}) != 3 or any(not o.strip() for o in options):
        raise ValueError("Expected three distinct, nonempty choices: " + body)
    return options


def normalize(value):
    return " ".join(value.casefold().replace("’", "'").split())


def bilingual(line):
    pair = line.split(" / ")
    if len(pair) != 2 or not all(pair):
        raise ValueError("Expected English / Chinese: " + line)
    return pair


def make_card(line):
    source, _, cue = line.partition(" :: ")
    source, _, previous = source.partition(" << ")
    puzzle, _, model = source.partition(" || ")
    slot = re.fullmatch(r"([^\[\]]*)\[([^\[\]]+)\]([^\[\]]*)", puzzle)
    worked = re.fullmatch(r"([^\[\]]*)\[([^\[\]]+)\]([^\[\]]*)", model)
    if not (slot and worked) or any(c in puzzle + model for c in "{}|") or "___" in source:
        raise ValueError("Check the puzzle and worked example: " + line)
    left, body, right = slot.groups()
    options = choices(body)
    answer = normalize(options[0])
    focus = normalize(worked[2])
    if (not focus or "/" in focus or focus == answer
            or normalize("".join(worked.groups())) == normalize(left + options[0] + right)
            or (any(c.isalpha() for c in answer)
                and re.search(r"(?<![\w'])" + re.escape(answer) + r"(?![\w'])", focus))):
        raise ValueError("Give the example a different sentence and answer: " + line)
    card = {"model": model, "text": left + "___" + right, "choices": options}
    if previous:
        card["previousChoices"] = choices(previous)
    if cue:
        card["hint"] = bilingual(cue)
    return card


def read_lessons():
    result = {}
    for path in sorted(Path(__file__).parent.glob("*.lesson")):
        for block in path.read_text(encoding="utf-8").strip().split("\n\n"):
            node, *lines = block.splitlines()
            if node in result or not node.startswith("mt_"):
                raise ValueError(node)
            levels = []
            for _ in range(3):
                rule = bilingual(lines.pop(0))
                # Keep reference tables for hints and feedback when they give away the answer.
                note = bilingual(lines.pop(0)[2:]) if lines[0].startswith("+ ") else None
                task = ["Choose the missing part.", "选出空缺的部分。"]
                if lines[0].startswith("? "):
                    task = bilingual(lines.pop(0)[2:])
                cards = []
                for _ in range(5):
                    card = make_card(lines.pop(0))
                    for prefix, field in (("+ ", "note"), ("! ", "reason")):
                        if lines and lines[0].startswith(prefix):
                            card[field] = bilingual(lines.pop(0)[2:])
                    cards.append(card)
                level = {"rule": rule, "goal": task, "cards": cards}
                if note:
                    level["note"] = note
                levels.append(level)
            if lines:
                raise ValueError((node, lines))
            result[node] = levels
    return result
