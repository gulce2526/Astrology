function getZodiacSign(day, month) {
    const signs = [
        { name: "Capricorn", start: { day: 22, month: 12 }, end: { day: 19, month: 1 } },
        { name: "Aquarius", start: { day: 20, month: 1 }, end: { day: 18, month: 2 } },
        { name: "Pisces", start: { day: 19, month: 2 }, end: { day: 20, month: 3 } },
        { name: "Aries", start: { day: 21, month: 3 }, end: { day: 19, month: 4 } },
        { name: "Taurus", start: { day: 20, month: 4 }, end: { day: 20, month: 5 } },
        { name: "Gemini", start: { day: 21, month: 5 }, end: { day: 20, month: 6 } },
        { name: "Cancer", start: { day: 21, month: 6 }, end: { day: 22, month: 7 } },
        { name: "Leo", start: { day: 23, month: 7 }, end: { day: 22, month: 8 } },
        { name: "Virgo", start: { day: 23, month: 8 }, end: { day: 22, month: 9 } },
        { name: "Libra", start: { day: 23, month: 9 }, end: { day: 22, month: 10 } },
        { name: "Scorpio", start: { day: 23, month: 10 }, end: { day: 21, month: 11 } },
        { name: "Sagittarius", start: { day: 22, month: 11 }, end: { day: 21, month: 12 } },
    ];

    for (const sign of signs) {
        if (
            (month === sign.start.month && day >= sign.start.day) ||
            (month === sign.end.month && day <= sign.end.day)
        ) {
            return sign.name;
        }
    }

    return "Capricorn"; // Default zodiac sign
}

function calculateZodiac() {
    const day = parseInt(document.getElementById("day").value);
    const month = parseInt(document.getElementById("month").value);

    if (!day || !month || day < 1 || day > 31 || month < 1 || month > 12) {
        document.getElementById("result").innerText = "Please enter a valid day and month!";
        return;
    }

    const zodiacSign = getZodiacSign(day, month);
    document.getElementById("result").innerText = `Your Zodiac Sign: ${zodiacSign}`;
}
