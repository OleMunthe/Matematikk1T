(() => {

    const root = document.querySelector("#funksjonsbegrepet");
    if (!root) return;

    const canvas = root.querySelector("#fbCanvas");
    const ctx = canvas.getContext("2d");


    // HTML-elementer

    const sliderX = root.querySelector("#fbX");

    const verdiX = root.querySelector("#fbXVerdi");
    const argument = root.querySelector("#fbArgument");
    const verdiY = root.querySelector("#fbYVerdi");


    // Canvas med høy oppløsning

    const scale = 2;

    const W = canvas.width / scale;
    const H = canvas.height / scale;

    ctx.scale(scale, scale);


    // ----------------------------------------
    // KOORDINATSYSTEM
    // ----------------------------------------

    const xMin = -4.5;
    const xMax = 8;

    const yMin = -7;
    const yMax = 3;

    const venstre = 30;
    const hoyre = W - 20;

    const topp = 20;
    const bunn = H - 25;

    const xSkala =
        (hoyre - venstre) / (xMax - xMin);

    const ySkala =
        (bunn - topp) / (yMax - yMin);


    // Farger

    const grafFarge = "#27805b";
    const punktFarge = "#dc2626";

    const akseFarge = "#334155";
    const rutenettFarge = "#e2e8f0";


    // ----------------------------------------
    // KOORDINATER
    // ----------------------------------------

    function X(x) {

        return venstre + (x - xMin) * xSkala;
    }

    function Y(y) {

        return bunn - (y - yMin) * ySkala;
    }


    // ----------------------------------------
    // FUNKSJONEN
    // ----------------------------------------

    function f(x) {

        return -5 * Math.exp(-x / 4)
            * (1 - (x / 4) ** 2);
    }


    // ----------------------------------------
    // FORMATER TALL
    // ----------------------------------------

    function formatTall(tall, desimaler = 2) {

        if (Math.abs(tall) < 0.000001) {

            tall = 0;
        }

        return tall.toLocaleString("nb-NO", {
            minimumFractionDigits: 0,
            maximumFractionDigits: desimaler
        }).replace("-", "−");
    }


    // ----------------------------------------
    // TEGN LINJE
    // ----------------------------------------

    function tegnLinje(x1, y1, x2, y2, farge, bredde) {

        ctx.strokeStyle = farge;
        ctx.lineWidth = bredde;

        ctx.beginPath();

        ctx.moveTo(X(x1), Y(y1));
        ctx.lineTo(X(x2), Y(y2));

        ctx.stroke();
    }


    // ----------------------------------------
    // TEGN RUTENETT
    // ----------------------------------------

    function tegnRutenett() {

        // Vertikale linjer

        for (let x = Math.ceil(xMin); x <= xMax; x++) {

            tegnLinje(
                x, yMin,
                x, yMax,
                rutenettFarge, 0.8
            );
        }


        // Horisontale linjer

        for (let y = yMin; y <= yMax; y++) {

            tegnLinje(
                xMin, y,
                xMax, y,
                rutenettFarge, 0.8
            );
        }
    }


    // ----------------------------------------
    // TEGN AKSER
    // ----------------------------------------

    function tegnAkser() {

        // x-aksen

        tegnLinje(
            xMin, 0,
            xMax, 0,
            akseFarge, 1.5
        );


        // y-aksen

        tegnLinje(
            0, yMin,
            0, yMax,
            akseFarge, 1.5
        );


        // Pilspiss på x-aksen

        ctx.fillStyle = akseFarge;

        ctx.beginPath();

        ctx.moveTo(X(xMax), Y(0));

        ctx.lineTo(
            X(xMax) - 9,
            Y(0) - 4
        );

        ctx.lineTo(
            X(xMax) - 9,
            Y(0) + 4
        );

        ctx.closePath();
        ctx.fill();


        // Pilspiss på y-aksen

        ctx.beginPath();

        ctx.moveTo(X(0), Y(yMax));

        ctx.lineTo(
            X(0) - 4,
            Y(yMax) + 9
        );

        ctx.lineTo(
            X(0) + 4,
            Y(yMax) + 9
        );

        ctx.closePath();
        ctx.fill();


        // Aksenavn

        ctx.font = "italic 17px Georgia";

        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";

        ctx.fillText(
            "x",
            X(xMax) - 10,
            Y(0) - 12
        );

        ctx.fillText(
            "y",
            X(0) + 12,
            Y(yMax) + 12
        );
    }


    // ----------------------------------------
    // TALL PÅ AKSENE
    // ----------------------------------------

    function tegnTall() {

        ctx.fillStyle = akseFarge;
        ctx.font = "13px Arial";


        // x-aksen

        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        for (let x = Math.ceil(xMin); x <= xMax; x++) {

            if (x === 0) continue;

            ctx.fillText(
                formatTall(x),
                X(x),
                Y(0) + 8
            );
        }


        // y-aksen

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        for (let y = yMin; y <= yMax; y++) {

            if (y === 0) continue;

            ctx.fillText(
                formatTall(y),
                X(0) - 8,
                Y(y)
            );
        }


        // Origo

        ctx.fillText(
            "0",
            X(0) - 8,
            Y(0) + 12
        );
    }


    // ----------------------------------------
    // TEGN FUNKSJONSGRAFEN
    // ----------------------------------------

    function tegnGraf() {

        ctx.save();

        ctx.beginPath();

        ctx.rect(
            venstre,
            topp,
            hoyre - venstre,
            bunn - topp
        );

        ctx.clip();


        ctx.strokeStyle = grafFarge;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";

        ctx.beginPath();

        const antallPunkter = 1500;

        for (let i = 0; i <= antallPunkter; i++) {

            const x =
                xMin + i / antallPunkter
                * (xMax - xMin);

            const y = f(x);

            if (i === 0) {

                ctx.moveTo(X(x), Y(y));

            } else {

                ctx.lineTo(X(x), Y(y));
            }
        }

        ctx.stroke();

        ctx.restore();


        // Navn på grafen

        ctx.fillStyle = grafFarge;
        ctx.font = "italic 20px Georgia";

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";

        ctx.fillText(
    "f(x)",
    X(4) + 15,
    Y(f(4)) - 50
);
    }


    // ----------------------------------------
    // TEGN HJELPELINJER
    // ----------------------------------------

    function tegnHjelpelinjer(x, y) {

        ctx.save();

        ctx.setLineDash([5, 4]);


        // Vertikal linje til x-aksen

        tegnLinje(
            x, 0,
            x, y,
            punktFarge, 1.3
        );


        // Horisontal linje til y-aksen

        tegnLinje(
            0, y,
            x, y,
            punktFarge, 1.3
        );

        ctx.restore();
    }


    // ----------------------------------------
    // TEGN PUNKTET PÅ GRAFEN
    // ----------------------------------------

    function tegnPunkt(x, y) {

        ctx.fillStyle = punktFarge;

        ctx.beginPath();

        ctx.arc(
            X(x),
            Y(y),
            5,
            0,
            2 * Math.PI
        );

        ctx.fill();


        // Hvit kant rundt punktet

        ctx.strokeStyle = "white";
        ctx.lineWidth = 1.2;

        ctx.stroke();
    }


    // ----------------------------------------
    // OPPDATER VERDIENE
    // ----------------------------------------

    function oppdaterVerdier(x, y) {

        verdiX.textContent =
            formatTall(x, 1);

        argument.textContent =
            formatTall(x, 1);

        verdiY.textContent =
            formatTall(y, 1);
    }


    // ----------------------------------------
    // TEGN HELE SIMULERINGEN
    // ----------------------------------------

    function draw() {

        const x = Number(sliderX.value);
        const y = f(x);


        // Oppdater verdiene under glideren

        oppdaterVerdier(x, y);


        // Tøm canvas

        ctx.clearRect(0, 0, W, H);


        // Koordinatsystem

        tegnRutenett();
        tegnAkser();
        tegnTall();


        // Funksjonsgraf

        tegnGraf();


        // Hjelpelinjer og punkt

        tegnHjelpelinjer(x, y);
        tegnPunkt(x, y);
    }


    // ----------------------------------------
    // HENDELSER
    // ----------------------------------------

    sliderX.addEventListener("input", draw);


    // Starttilstand

    draw();

})();