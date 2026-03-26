// ==========================================
// 1. 設定・変数準備
// ==========================================
let totalSales = 0;
let orderHistory = [];

const display = document.getElementById("total-display");
const historyList = document.getElementById("history-list");
const summaryDisplay = document.getElementById("summary-display");

// 音源設定
const registerSound = new Audio('cash.mp3');

// ==========================================
// 2. 機能（関数）の定義
// ==========================================

// 2-1. サーバー送信機能
async function syncWithServer(name, price) {
    try {
        const response = await fetch('http://localhost:3000/api/sales', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                item: name,
                amount: price,
                timestamp: new Date().toISOString()
            })
        });
        const result = await response.json();
        console.log("サーバーからの返信:", result.message);
    } catch (error) {
        console.error("サーバー送信失敗:", error);
    }
}

// 2-2. 音を鳴らす機能
function playSound() {
    registerSound.currentTime = 0;
    registerSound.play().catch(e => console.log("再生ブロック中"));
}

// 2-3. 履歴表示の更新
function updateHistory() {
    historyList.innerHTML = "";
    orderHistory.forEach((item, i) => {
        let li = document.createElement("li");
        li.innerText = `${i + 1}件目: ${item}`;
        historyList.appendChild(li);
    });
}

// 2-4. 集計表示の更新
function showSummary() {
    let counts = {};
    orderHistory.forEach(name => {
        counts[name] = (counts[name] || 0) + 1;
    });

    summaryDisplay.innerHTML = "";
    for (let key in counts) {
        let p = document.createElement("p");
        p.innerText = `${key} : ${counts[key]} 個`;
        summaryDisplay.appendChild(p);
    }
}

// 2-5. 【最重要】注文時の共通処理
// これまでの「金額がない」エラーをここで解決します
function handleOrder(name, price) {
    // データ更新
    totalSales += price;
    orderHistory.push(name);

    // 画面更新
    display.innerText = totalSales;
    updateHistory();
    showSummary();

    // 演出・通信
    playSound();
    syncWithServer(name, price); // ここで正しい変数(price)を渡す
}

// ==========================================
// 3. イベント（ボタン）の設定
// ==========================================

document.getElementById("omurice-btn").onclick = function() {
    handleOrder("オムライス", 1000);
};

document.getElementById("curry-btn").onclick = function() {
    handleOrder("特製カレー", 800);
};

document.getElementById("reset-btn").onclick = function() {
    totalSales = 0;
    orderHistory = [];
    display.innerText = totalSales;
    updateHistory();
    showSummary();
    console.log("リセット完了");
};
