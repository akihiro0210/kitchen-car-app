def main():
    # 1. 初期化: 空のリストを用意
    todo_list = []

    print("--- シンプルTODOリストへようこそ！ ---")

    # 2. 無限ループ開始
    while True:
        print("\n現在のタスク数:", len(todo_list))
        print("1:表示 2:追加 3:削除 4:終了")
        
        choice = input("操作番号を入力してください: ")

        # 3. 条件分岐
        if choice == "1":
            # タスクの表示
            print("\n--- タスク一覧 ---")
            if not todo_list:
                print("現在、タスクはありません。")
            else:
                for i, task in enumerate(todo_list, 1):
                    print(f"{i}. {task}")

        elif choice == "2":
            # タスクの追加
            new_task = input("追加するタスクを入力してください: ")
            todo_list.append(new_task)
            print(f"「{new_task}」を追加しました。")

        elif choice == "3":
            # タスクの削除
            if not todo_list:
                print("削除するタスクがありません。")
                continue
            
            # 一覧を表示して番号を選ばせる
            for i, task in enumerate(todo_list, 1):
                print(f"{i}. {task}")
            
            index_str = input("削除する番号を入力してください: ")
            
            # 文字列を数値に変換して削除（簡易版）
            if index_str.isdigit():
                idx = int(index_str) - 1
                if 0 <= idx < len(todo_list):
                    removed = todo_list.pop(idx)
                    print(f"「{removed}」を削除しました。")
                else:
                    print("その番号は見つかりません。")
            else:
                print("数字で入力してください。")

        elif choice == "4":
            # 終了
            print("プログラムを終了します。お疲れ様でした！")
            break

        else:
            print("1〜4の番号を選んでください。")
    
if __name__ == "__main__":
    main()