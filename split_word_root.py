import json
from collections import defaultdict
from pathlib import Path


def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)

    with open(path, "w", encoding="utf-8") as file:
        json.dump(data, file, ensure_ascii=False, separators=(",", ":"))


def main():
    script_folder = Path(__file__).resolve().parent
    input_file = script_folder / "word-root.json"
    output_folder = script_folder / "word-roots"

    if not input_file.exists():
        print("ERROR: word-root.json was not found!")
        print("Put word-root.json beside this Python script.")
        input("Press Enter to exit...")
        return

    print("Reading word-root.json...")

    with open(input_file, "r", encoding="utf-8") as file:
        source = json.load(file)

    if source.get("__mishkatSplit") == 1:
        manifest = source
        source = manifest["base"]
        parts_folder = input_file.parent / (input_file.name + ".parts")
        for chunk in manifest["chunks"]:
            with open(parts_folder / chunk["file"], "r", encoding="utf-8") as part_file:
                part = json.load(part_file)
            target = source
            for key in chunk["path"]:
                target = target[key]
            if chunk["mode"] == "array":
                target.extend(part)
            else:
                target.update(part)

    tables = source["tables"]
    root_rows = tables["roots"]["rows"]
    location_rows = tables["root_words"]["rows"]

    roots = {str(row["id"]): row for row in root_rows}
    locations_by_root = defaultdict(list)
    locations_by_surah = defaultdict(dict)

    print("Organizing word locations...")

    for row in location_rows:
        root_id = str(row["root_id"])
        location = str(row["word_location"])
        surah = location.split(":")[0]

        locations_by_root[root_id].append(location)
        locations_by_surah[surah][location] = row["root_id"]

    roots_folder = output_folder / "roots"
    location_folder = output_folder / "location-index"

    print("Creating root files...")

    for root_id, metadata in roots.items():
        write_json(
            roots_folder / f"{root_id}.json",
            {
                "root": metadata,
                "word_locations": locations_by_root.get(root_id, [])
            }
        )

    print("Creating Surah location indexes...")

    for surah, locations in locations_by_surah.items():
        write_json(location_folder / f"{surah}.json", locations)

    print("Creating main index...")

    index = {
        "format_version": 2,
        "roots": root_rows,
        "location_indexes": {
            surah: f"location-index/{surah}.json"
            for surah in sorted(locations_by_surah, key=int)
        }
    }

    write_json(output_folder / "index.json", index)

    print("\nSUCCESS!")
    print(f"Root files: {len(roots)}")
    print(f"Surah indexes: {len(locations_by_surah)}")
    print(f"Word locations: {len(location_rows)}")
    print(f"Output folder: {output_folder}")
    print("\nYour original word-root.json was not changed.")

    input("\nPress Enter to exit...")


if __name__ == "__main__":
    main()
