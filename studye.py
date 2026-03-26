import os

def main():
    # ファイル名を変数で定義
    FILE_NAME = "todo_data.txt"
    
    # 1. 初期化: ファイルがあれば読み込み、なければ空のリストを作成
    todo_list = []
    if os.path.exists(FILE_NAME):
        with open(FILE_NAME, "r", encoding="utf-8") as f:
            # 各行の改行コードを取り除いてリストに格納
            todo_list = [line.strip() for line in f.readlines()]

    print("--- シンプルTODOリスト (保存機能付き) ---")

    while True:
        print("\n現在のタスク数:", len(todo_list))
        print("1:表示 2:追加 3:削除 4:終了")
        
        choice = input("操作番号を入力してください: ")

        if choice == "1":
            print("\n--- タスク一覧 ---")
            if not todo_list:
                print("現在、タスクはありません。")
            else:
                for i, task in enumerate(todo_list, 1):
                    print(f"{i}. {task}")

        elif choice == "2":
            new_task = input("追加するタスクを入力してください: ")
            if new_task.strip(): # 空白のみの入力は防ぐ
                todo_list.append(new_task)
                print(f"「{new_task}」を追加しました。")
            else:
                print("タスク内容を入力してください。")

        elif choice == "3":
            if not todo_list:
                print("削除するタスクがありません。")
                continue
            
            for i, task in enumerate(todo_list, 1):
                print(f"{i}. {task}")
            
            # --- try-except によるエラー対策 ---
            try:
                index_str = input("削除する番号を入力してください: ")
                idx = int(index_str) - 1 # ここで文字を入れると ValueError が発生する
                
                if 0 <= idx < len(todo_list):
                    removed = todo_list.pop(idx)
                    print(f"「{removed}」を削除しました。")
                else:
                    print(f"エラー: 1から{len(todo_list)}の間で指定してください。")
            
            except ValueError:
                print("警告: 数字を入れてください！")

        elif choice == "4":
            # 終了前にファイルへ保存
            with open(FILE_NAME, "w", encoding="utf-8") as f:
                for task in todo_list:
                    f.write(task + "\n")
            
            print(f"データを {FILE_NAME} に保存しました。")
            print("プログラムを終了します。お疲れ様でした！")
            break

        else:
            print("1〜4の番号を選んでください。")
    
if __name__ == "__main__":
    main()