import { throttle } from "lodash";

let alertCount = 0;
const MAX_ALERTS = 1;

export const renderPredictions = (predictions, ctx) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const font = "16px sans-serif";
    ctx.font = font;
    ctx.textBaseline = "top";

    predictions.forEach((prediction) => {
        const [x, y, width, height] = prediction.bbox;

        //cellphone logic (COCO usually uses "cell phone")
        const isCellPhone =
            prediction.class === "cell phone" ||
            prediction.class === "cellphone";

        // bounding box
        ctx.strokeStyle = isCellPhone ? "#FF0000" : "#00FFFF";
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, width, height);

        // fill color
        ctx.fillStyle = `rgba(255, 0, 0, ${isCellPhone ? 0.2 : 0})`;
        ctx.fillRect(x, y, width, height);

        // label background
        ctx.fillStyle = isCellPhone ? "#FF0000" : "#00FFFF";
        const textWidth = ctx.measureText(prediction.class).width;
        const textHeight = parseInt(font, 10);
        ctx.fillRect(x, y, textWidth + 4, textHeight + 4);

        ctx.fillStyle = "#000000";
        ctx.fillText(prediction.class, x, y);

        //alert logic (max 2 times)
        if (isCellPhone && alertCount < MAX_ALERTS) {
            alert("⚠️ MOBILEEE TIPA RAH BETAAA.");

            setTimeout(() => {
                window.open(
                    "https://humornama.com/wp-content/uploads/2020/10/Padhai-Likhai-Karo-meme-template-of-Mirzapur-series.jpg",
                    "_blank"
                );
            }, 7000);

            alertCount++;
        }
    });
};
