# /// script
# dependencies = ["pillow==12.2.0"]
# ///

from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


WIDTH, HEIGHT = 720, 526
PAPER, WHITE, LINE = "#f5f8f6", "#ffffff", "#cdded9"
INK, MUTED, TEAL, MINT = "#14353b", "#44626a", "#08736d", "#b7efe1"
DEEP, PALE = "#082f3d", "#e6f4ee"
STAGES = ("First dive", "Surface interval", "Second dive")


@lru_cache
def font(size):
    return ImageFont.load_default(size=size)


def text(draw, point, value, size, fill=INK, anchor="lm"):
    draw.text(point, value, font=font(size), fill=fill, anchor=anchor)


def centered(draw, box, value, size, fill=INK):
    left, top, right, bottom = box
    text(draw, ((left + right) // 2, (top + bottom) // 2), value, size, fill, "mm")


def cell(draw, box, value, *, size=30, selected=False, header=False):
    fill = MINT if selected else PALE if header else WHITE
    draw.rectangle(box, fill=fill, outline=TEAL if selected else LINE, width=3 if selected else 1)
    centered(draw, box, value, size)


def card(stage, instruction, result, subtext):
    frame = Image.new("RGB", (WIDTH, HEIGHT), PAPER)
    draw = ImageDraw.Draw(frame)
    draw.rectangle((0, 0, WIDTH, 72), fill=DEEP)
    text(draw, (28, 37), "Read the dive tables", 36, WHITE)
    text(draw, (692, 37), "WORKED EXAMPLE", 23, MINT, "rm")
    for index, label in enumerate(STAGES):
        x = 28 + index * 224
        box = (x, 91, x + 215, 143)
        active = index == stage
        draw.rounded_rectangle(box, radius=8, fill=TEAL if active else PALE)
        centered(draw, box, f"{index + 1}  {label}", 23, WHITE if active else INK)

    text(draw, (28, 182), instruction, 35)
    text(draw, (28, 403), result, 31, TEAL)
    text(draw, (28, 445), subtext, 28, INK)
    text(draw, (28, 498), "Simplified cells · Study example only", 25, MUTED)
    return frame, draw


def first_dive(step):
    captions = (
        ("Find the 18 m row", "Start with your maximum depth.", "This example starts with an 18 m dive."),
        ("Find 40 min in that row", "Match the first dive’s bottom time.", "Now read up to the column heading."),
        ("Read the ending group: G", "Carry G to Table 2.", "G is a pressure group, not cylinder pressure."),
    )
    frame, draw = card(0, *captions[step])
    cell(draw, (28, 227, 208, 286), "Depth", header=True)
    cell(draw, (208, 227, 320, 286), "…", header=True)
    cell(draw, (320, 227, 532, 286), "Group G", header=True, selected=step == 2)
    cell(draw, (532, 227, 692, 286), "…", header=True)
    cell(draw, (28, 286, 208, 357), "18 m", selected=True)
    cell(draw, (208, 286, 320, 357), "…")
    cell(draw, (320, 286, 532, 357), "40 min", selected=step >= 1)
    cell(draw, (532, 286, 692, 357), "…")
    return frame


def surface_interval(step):
    captions = (
        ("Start at group G", "G is your group when you surface.", "The surface interval here is 60 minutes."),
        ("Find the range that includes 60 min", "Use the actual time between dives.", "Look for a range, not an exact 60 min entry."),
        ("Read your new group: F", "Carry F to Table 3.", "F accounts for nitrogen left after the break."),
    )
    frame, draw = card(1, *captions[step])
    cell(draw, (28, 227, 189, 286), "Start", header=True)
    cell(draw, (189, 227, 532, 286), "Surface interval", header=True)
    cell(draw, (532, 227, 692, 286), "New group", header=True)
    cell(draw, (28, 286, 189, 357), "G", selected=True)
    cell(draw, (189, 286, 532, 357), "Range includes 60 min", size=28, selected=step >= 1)
    cell(draw, (532, 286, 692, 357), "F", selected=step == 2)
    return frame


def second_dive(step):
    captions = (
        ("Match 16 m with group F", "Find where the depth and group meet.", "This cell contains two different times."),
        ("Top number: 42 min", "Residual nitrogen time", "The table treats 42 min as already used."),
        ("Bottom number: 28 min", "Adjusted no-decompression limit", "70 min fresh limit - 42 min = 28 min left."),
    )
    frame, draw = card(2, *captions[step])
    cell(draw, (28, 213, 216, 259), "Depth", header=True)
    cell(draw, (216, 213, 322, 259), "…", header=True)
    cell(draw, (322, 213, 544, 259), "Group F", header=True, selected=True)
    cell(draw, (544, 213, 692, 259), "…", header=True)
    cell(draw, (28, 259, 216, 365), "16 m", selected=True)
    cell(draw, (216, 259, 322, 365), "…")
    cell(draw, (322, 259, 544, 312), "42 min", selected=step == 1)
    cell(draw, (322, 312, 544, 365), "28 min", selected=step == 2)
    cell(draw, (544, 259, 692, 365), "…")
    return frame


def main():
    frames = [draw_frame(step) for draw_frame in (first_dive, surface_interval, second_dive) for step in range(3)]
    destination = Path(__file__).resolve().parents[1] / "dive-table-walkthrough.gif"
    frames[0].save(
        destination,
        save_all=True,
        append_images=frames[1:],
        duration=[2000, 2100, 2350, 2000, 2700, 2350, 2550, 3250, 4000],
        optimize=True,
    )


if __name__ == "__main__":
    main()
