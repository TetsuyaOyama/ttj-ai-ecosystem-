"""パッチ用の小道具。"""
def rep(s, old, new, count=1, label=''):
    n = s.count(old)
    assert n == count, f'[{label}] 置き換え前の文字列が {n} 回（期待 {count} 回）: {old[:80]!r}'
    return s.replace(old, new)
def insert_before(s, anchor, add, label=''):
    assert s.count(anchor) == 1, f'[{label}] 目印が {s.count(anchor)} 回: {anchor[:80]!r}'
    return s.replace(anchor, add + anchor)
def insert_after(s, anchor, add, label=''):
    assert s.count(anchor) == 1, f'[{label}] 目印が {s.count(anchor)} 回: {anchor[:80]!r}'
    return s.replace(anchor, anchor + add)
