let stageNum = 0;

const stageEl = document.getElementById("stage");
const hintEl = document.getElementById("hint");
const feedbackEl = document.getElementById("feedback");
const answerEl = document.getElementById("answer");
const submitBtn = document.getElementById("submitBtn");

const mappingTable = `
<table>
<tr>
<td>A=0</td><td>B=1</td><td>C=2</td><td>D=3</td>
<td>E=4</td><td>F=5</td><td>G=6</td><td>H=7</td>
</tr>
<tr>
<td>I=8</td><td>J=9</td><td>K=10</td><td>L=11</td>
<td>M=12</td><td>N=13</td><td>O=14</td><td>P=15</td>
</tr>
<tr>
<td>Q=16</td><td>R=17</td><td>S=18</td><td>T=19</td>
<td>U=20</td><td>V=21</td><td>W=22</td><td>X=23</td>
</tr>
<tr>
<td>Y=24</td><td>Z=25</td>
</tr>
</table>
`;

const xorKey = 57;
const offset = 3;

const enc1 = [98, 110, 105, 126]; 
const enc2 = [124, 106, 118, 97, 111];


const finalMsgEnc = [
    
    127, 75, 72, 83, 76, 93, 78, 65, 86, 93, 78, 85, 75, 72, 79, 22, 26, 101, 75, 65, 26, 82, 93, 64, 81, 26, 95, 76, 75, 79, 79, 81, 94, 26, 78, 82, 81, 26, 94, 85, 83, 85, 78, 93, 86, 26, 67, 93, 86, 86, 22, 26, 115, 75, 26, 78, 75, 26, 78, 82, 81, 26, 72, 81, 93, 76, 81, 79, 78, 26, 95, 75, 93, 79, 78, 93, 86, 26, 95, 85, 78, 69, 22, 26, 126, 75, 72, 19, 78, 26, 80, 75, 76, 83, 81, 78, 26, 78, 82, 81, 26, 93, 86, 26, 67, 78, 26, 79, 75, 26, 95, 76, 81, 26, 81, 78, 26, 78, 65, 93, 72, 78, 26, 64, 78, 26, 78, 75, 26, 64, 78, 26, 78, 75, 26, 81, 78, 93, 72, 26, 93, 75, 26, 78, 81, 26, 64, 78, 26, 78, 75, 26, 64, 78, 26, 78, 75, 26, 81, 78, 93, 72


];

function decrypt(arr) {
    return arr.map(n => String.fromCharCode((n ^ xorKey) - offset)).join('');
}

const stages = [
    {
        content: `
<p>🕶️ Stage 1 — DARK MATRIX</p>
${mappingTable}

<div class="inner-box">
Encrypt: <strong>CRPT</strong>
</div>

<p>Key Matrix:</p>
<table>
<tr><td>3</td><td>1</td></tr>
<tr><td>6</td><td>5</td></tr>
</table>
`,
        hint: "Enter encrypted word",
        check: (input) => input.toUpperCase().trim() === decrypt(enc1)
    },
    {
        content: `
<p>🧬 Stage 2 — DARK SHIFT</p>
${mappingTable}

<div class="inner-box">
(A,1 , C,15 , K,11 , N,1 , S)
</div>

<p>Shift each letter forward</p>
`,
        hint: "Final word only",
        check: (input) => input.toUpperCase().trim() === decrypt(enc2)
    }
];

function showStage() {
    const s = stages[stageNum];
    stageEl.innerHTML = s.content;
    hintEl.innerText = s.hint;
    feedbackEl.innerHTML = "";
    answerEl.value = "";
}

function checkAnswer() {
    const s = stages[stageNum];

    if (s.check(answerEl.value)) {
        feedbackEl.innerHTML = "<p class='success'>✔ ACCESS GRANTED</p>";

        stageNum++;

        if (stageNum < stages.length) {
            setTimeout(showStage, 700);
        } else {
            const msg = decrypt(finalMsgEnc);
            stageEl.innerHTML = `
            <div class="box" style="direction:rtl;text-align:center;">
            <strong>${msg}</strong>
            </div>
            `;
            answerEl.style.display = "none";
            submitBtn.style.display = "none";
            hintEl.innerText = "";
        }

    } else {
        feedbackEl.innerHTML = "<p class='error'>✖ DENIED</p>";
    }
}

submitBtn.onclick = checkAnswer;
answerEl.addEventListener("keypress", e => {
    if (e.key === "Enter") checkAnswer();
});

showStage();
