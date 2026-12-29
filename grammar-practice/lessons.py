"""Turn short parallel sentences into a worked example and a separate exercise.

Every level starts with an English and Chinese teaching rule. In a sentence,
[answer/wrong/wrong] marks the choice. A vertical bar separates the exercise
from its parallel example, inside a choice or in a {phrase|parallel phrase}.
An optional line starting with ? specifies a more precise task for the level.
Each record is keyed to its stable Marble topic ID.
"""
import re
from pathlib import Path


def expand(text, example=False):
    def pair(match):
        return match.group(2 if example else 1)
    return re.sub(r"{([^{}|]+)\|([^{}|]+)}", pair, text)


def make_card(line):
    source, _, cue = line.partition(" :: ")
    match = re.fullmatch(r"([^\[\]]*)\[([^\[\]]+)\]([^\[\]]*)", source)
    if not match:
        raise ValueError(line)
    left, body, right = match.groups()
    answer, *others = body.split("/")
    if "|" in answer and "{" not in answer:
        answer = "{" + answer + "}"
    options = [expand(choice) for choice in [answer, *others]]
    if len(others) != 2 or len({o.strip() for o in options}) != 3 or any(not o.strip() for o in options):
        raise ValueError(line)
    prompt = expand(left + "___" + right)
    example = expand(left + "[" + answer + "]" + right, True)
    if example.replace("[", "").replace("]", "") == prompt.replace("___", options[0]):
        raise ValueError("Provide a different worked sentence: " + line)
    if any(c in prompt + example + "".join(options) for c in "{}|"):
        raise ValueError(line)
    card = {"model": example, "text": prompt, "choices": options}
    if cue:
        card["hint"] = cue.split(" / ")
        if len(card["hint"]) != 2:
            raise ValueError(cue)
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
                rule = lines.pop(0).split(" / ")
                task = ["Choose the missing part.", "选出空缺的部分。"]
                if lines[0].startswith("? "):
                    task = lines.pop(0)[2:].split(" / ")
                if len(rule) != 2 or len(task) != 2:
                    raise ValueError(node)
                cards = [make_card(lines.pop(0)) for _ in range(5)]
                levels.append({"rule": rule, "goal": task, "cards": cards})
            if lines:
                raise ValueError((node, lines))
            result[node] = levels
    return result
