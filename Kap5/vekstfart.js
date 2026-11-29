(() => {

    const root = document.querySelector("#vekstfart");
    if (!root) return;

    const canvas = root.querySelector("#vfCanvas");
    const ctx = canvas.getContext("2d");


    // HTML-elementer

    const sliderA = root.querySelector("#vfA");
    const verdiA = root.querySelector("#vfAVerdi");

    const deltaXVerdi = root.querySelector("#vfDeltaX");
    const deltaYVerdi = root.querySelector("#vfDeltaY");

    const gjennomsnittligVerdi =
        root.querySelector("#vfGjennomsnittlig");


    // Canvas med høy oppløsning

    const scale = 2;

    const W = canvas.width / scale;
    const H = canvas.height / scale;

    ctx.scale(scale, scale);


    // ----------------------------------------
    // KOORDINATSYSTEM
    // ----------------------------------------

    const xMin = -2;
    const xMax = 5;

    const yMin = -2;
    const yMax = 2.5;

    const venstre = 30;
    const hoyre = W - 25;

    const topp = 15;
    const bunn = H - 20;

    const xSkala =
        (hoyre - venstre) / (xMax - xMin);

    const ySkala =
        (bunn - topp) / (yMax - yMin);


    // Fast punkt

    const x0 = 2;


    // Farger

    const grafFarge = "#27805b";
    const tangentFarge = "#2563eb";
    const sekantFarge = "#dc2626";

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

        return x * x / 6 - x / 6 - 1;
    }


    // ----------------------------------------
    // DEN DERIVERTE
    // ----------------------------------------

    function derivert(x) {

        return x / 3 - 1 / 6;
    }


    // ----------------------------------------
    // TANGENTEN
    // ----------------------------------------

    function tangent(x) {

        return f(x0)
            + derivert(x0) * (x - x0);
    }


    // ----------------------------------------
    // SEKANTEN
    // ----------------------------------------

    function sekant(x, a) {

        const stigningstall =
            (f(a) - f(x0)) / (a - x0);

        return f(x0)
            + stigningstall * (x - x0);
    }


    // ----------------------------------------
    // FORMATER TALL
    // ----------------------------------------

    function formatTall(tall, desimaler = 3) {

        return tall.toLocaleString("nb-NO", {
            minimumFractionDigits: 0,
            maximumFractionDigits: desimaler
        });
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

        for (let x = xMin; x <= xMax; x += 0.5) {

            tegnLinje(
                x, yMin,
                x, yMax,
                rutenettFarge, 0.8
            );
        }

        for (let y = yMin; y <= yMax; y += 0.5) {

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

        tegnLinje(
            xMin, 0,
            xMax, 0,
            akseFarge, 1.5
        );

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

        for (let x = -2; x <= 5; x++) {

            if (x === 0) continue;

            ctx.fillText(
                x,
                X(x),
                Y(0) + 8
            );
        }


        // y-aksen

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        for (let y = -2; y <= 2; y++) {

            if (y === 0) continue;

            ctx.fillText(
                y,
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
    // BEGRENS TEGNEOMRÅDET
    // ----------------------------------------

    function klippGrafikk() {

        ctx.beginPath();

        ctx.rect(
            venstre,
            topp,
            hoyre - venstre,
            bunn - topp
        );

        ctx.clip();
    }


    // ----------------------------------------
    // TEGN FUNKSJONSGRAFEN
    // ----------------------------------------

    function tegnGraf() {

        ctx.save();

        klippGrafikk();

        ctx.strokeStyle = grafFarge;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";

        ctx.beginPath();

        const antallPunkter = 1000;

        for (let i = 0; i <= antallPunkter; i++) {

            const x =
                xMin + i / antallPunkter * (xMax - xMin);

            const y = f(x);

            if (i === 0) {

                ctx.moveTo(X(x), Y(y));

            } else {

                ctx.lineTo(X(x), Y(y));
            }
        }

        ctx.stroke();

        ctx.restore();


        // Navn på funksjonsgrafen

        ctx.fillStyle = grafFarge;
        ctx.font = "italic 20px Georgia";

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        ctx.fillText(
            "f(x)",
            X(4.4) - 12,
            Y(f(4.4)) - 10
        );
    }


    // ----------------------------------------
    // TEGN TANGENTEN
    // ----------------------------------------

    function tegnTangent() {

        ctx.save();

        klippGrafikk();

        tegnLinje(
            xMin, tangent(xMin),
            xMax, tangent(xMax),
            tangentFarge, 2
        );

        ctx.restore();
    }


    // ----------------------------------------
    // TEGN SEKANTEN
    // ----------------------------------------

    function tegnSekant(a) {

        ctx.save();

        klippGrafikk();

        tegnLinje(
            xMin, sekant(xMin, a),
            xMax, sekant(xMax, a),
            sekantFarge, 2
        );

        ctx.restore();
    }


    // ----------------------------------------
    // TEGN DELTA X OG DELTA Y
    // ----------------------------------------

    function tegnDifferanser(a) {

        const y0 = f(x0);
        const ya = f(a);

        ctx.save();

        ctx.setLineDash([5, 4]);


        // Horisontal linje: delta x

        tegnLinje(
            x0, y0,
            a, y0,
            sekantFarge, 1.5
        );


        // Vertikal linje: delta y

        tegnLinje(
            a, y0,
            a, ya,
            sekantFarge, 1.5
        );

        ctx.restore();


        // Tekst ved hjelpelinjene

        ctx.fillStyle = sekantFarge;
        ctx.font = "italic 16px Georgia";

        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        ctx.fillText(
            "Δx",
            X((x0 + a) / 2),
            Y(y0) + 10
        );

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";

        ctx.fillText(
            "Δy",
            X(a) + 10,
            Y((y0 + ya) / 2)
        );
    }


    // ----------------------------------------
    // TEGN PUNKT
    // ----------------------------------------

    function tegnPunkt(x, y, farge) {

        ctx.fillStyle = farge;

        ctx.beginPath();

        ctx.arc(
            X(x),
            Y(y),
            4.5,
            0,
            2 * Math.PI
        );

        ctx.fill();
    }


    // ----------------------------------------
    // TEGN DE TO PUNKTENE
    // ----------------------------------------

function tegnPunkter(a) {

    tegnPunkt(
        x0, f(x0),
        tangentFarge
    );

    tegnPunkt(
        a, f(a),
        sekantFarge
    );
}


    // ----------------------------------------
    // OPPDATER VERDIENE
    // ----------------------------------------

    function oppdaterVerdier(a) {

        const deltaX = a - x0;
        const deltaY = f(a) - f(x0);

        const gjennomsnittlig =
            deltaY / deltaX;


        verdiA.textContent =
            formatTall(a, 1);

        deltaXVerdi.textContent =
            formatTall(deltaX, 1);

        deltaYVerdi.textContent =
            formatTall(deltaY, 4);

        gjennomsnittligVerdi.textContent =
            formatTall(gjennomsnittlig, 3);
    }


    // ----------------------------------------
    // TEGN HELE SIMULERINGEN
    // ----------------------------------------

    function draw() {

        const a = Number(sliderA.value);


        // Oppdater verdiene

        oppdaterVerdier(a);


        // Tøm canvas

        ctx.clearRect(0, 0, W, H);


        // Koordinatsystem

        tegnRutenett();
        tegnAkser();
        tegnTall();


        // Funksjonsgraf

        tegnGraf();


        // Tangent og sekant

        tegnTangent();
        tegnSekant(a);


        // Hjelpelinjer og punkter

        tegnDifferanser(a);
        tegnPunkter(a);
    }


    // ----------------------------------------
    // HENDELSER
    // ----------------------------------------

    sliderA.addEventListener("input", draw);


    // Starttilstand

    draw();

})();