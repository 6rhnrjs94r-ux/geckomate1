const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/lizard', (req, res) => {

    const name = req.query.name;
    const age = Number(req.query.age);
    const weight = Number(req.query.weight);
    const dayWithoutFood = Number(req.query.dayWithoutFood);
    const morph = req.query.morph;

    let aiMessage = "";

    // 0~3개월
    if (age <= 3) {

        if (weight < 3) {
            aiMessage += "0~3개월 기준 저체중<br>";
        }
        else if (weight > 7) {
            aiMessage += "0~3개월 기준 과체중<br>";
        }
        else {
            aiMessage += "0~3개월 기준 정상 체중<br>";
        }

    }

    // 4~6개월
    else if (age <= 6) {

        if (weight < 8) {
            aiMessage += "4~6개월 기준 저체중<br>";
        }
        else if (weight > 15) {
            aiMessage += "4~6개월 기준 과체중<br>";
        }
        else {
            aiMessage += "4~6개월 기준 정상 체중<br>";
        }

    }

    // 7~9개월
    else if (age <= 9) {

        if (weight < 16) {
            aiMessage += "7~9개월 기준 저체중<br>";
        }
        else if (weight > 25) {
            aiMessage += "7~9개월 기준 과체중<br>";
        }
        else {
            aiMessage += "7~9개월 기준 정상 체중<br>";
        }

    }

    // 10~12개월
    else if (age <= 12) {

        if (weight < 26) {
            aiMessage += "10~12개월 기준 저체중<br>";
        }
        else if (weight > 35) {
            aiMessage += "10~12개월 기준 과체중<br>";
        }
        else {
            aiMessage += "10~12개월 기준 정상 체중<br>";
        }

    }

    // 12개월 이상
    else {

        if (weight < 35) {
            aiMessage += "성체 기준 저체중<br>";
        }
        else {
            aiMessage += "성체 기준 정상 체중<br>";
        }

    }

    // 급여 상태 분석
    if (dayWithoutFood >= 7) {
        aiMessage += "7일 이상 먹이 기록이 없습니다.<br>";
    }
    else {
        aiMessage += "급여 상태 정상<br>";
    }

res.send(`
    <h1>크레스티드 게코 건강 분석 결과</h1>

    <p>이름 : ${name}</p>
    <p>모프 : ${morph}</p>
    <p>나이 : ${age}개월</p>
    <p>몸무게 : ${weight}g</p>

    <hr>

    <p>${aiMessage}</p>
`);

});

app.listen(PORT, () => {
    console.log(`서버 실행 중: http://localhost:${PORT}`);
});