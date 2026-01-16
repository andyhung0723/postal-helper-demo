#!/usr/bin/env python3
"""郵遞區號小幫手 - 查詢台灣地址的 6 碼郵遞區號"""

import sys
import urllib.request
import urllib.parse
import json


def get_zipcode6(address: str) -> str | None:
    """查詢地址對應的 6 碼郵遞區號"""
    encoded_address = urllib.parse.quote(address)
    url = f"https://zip5.5432.tw/zip5json.py?adrs={encoded_address}"

    try:
        with urllib.request.urlopen(url) as response:
            data = json.loads(response.read().decode("utf-8"))
            return data.get("zipcode6")
    except Exception as e:
        print(f"查詢失敗: {e}", file=sys.stderr)
        return None


def main():
    if len(sys.argv) < 2:
        print("用法: python postal_helper.py <地址>")
        print("範例: python postal_helper.py 台北市杭州南路一段23號")
        sys.exit(1)

    address = " ".join(sys.argv[1:])
    zipcode = get_zipcode6(address)

    if zipcode:
        print(zipcode)
    else:
        print("找不到對應的郵遞區號", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
