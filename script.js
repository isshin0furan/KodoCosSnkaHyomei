function generate() {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  const name = document.getElementById("name").value;
  const work = document.getElementById("work").value;
  const chara = document.getElementById("chara").value;
  const cosplay = document.getElementById("cosplay").checked;
  const camera = document.getElementById("camera").checked;
  const file = document.getElementById("photo").files[0];

  const bg = new Image();
  bg.src = "template.png";

  bg.onload = () => {

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";

    // ===== 名前 =====
    let size = fitText(ctx, name, 700, 100);
    ctx.font = `bold ${size}px sans-serif`;
    ctx.fillText(name, 200, 1050);

    // ===== 作品名 =====
    size = fitText(ctx, work, 700, 100);
    ctx.font = `bold ${size}px sans-serif`;
    ctx.fillText(work, 200, 1400);

    // ===== キャラ名 =====
    size = fitText(ctx, chara, 700, 100);
    ctx.font = `bold ${size}px sans-serif`;
    ctx.fillText(chara, 200, 1750);

    // ===== チェック =====
    ctx.font = "bold 50px sans-serif";
    ctx.strokeStyle = "black";
    ctx.lineWidth = 8;

    if (cosplay) {
      ctx.fillStyle = "white";
      ctx.strokeText("✔", 150, 750);
      ctx.fillText("✔", 150, 750);
    }

    if (camera) {
      ctx.fillStyle = "white";
      ctx.strokeText("✔", 590, 750);
      ctx.fillText("✔", 590, 750);
    }

    // ===== 写真 =====
    if (file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = e.target.result;

        img.onload = () => {

          // 枠サイズ
          const frameX = 1070;
          const frameY = 720;
          const frameW = 800;
          const frameH = 1200;

          // 比率
          const imgRatio = img.width / img.height;
          const frameRatio = frameW / frameH;

          let drawWidth, drawHeight;

          if (imgRatio > frameRatio) {
            // 横長
            drawWidth = frameW;
            drawHeight = frameW / imgRatio;
          } else {
            // 縦長
            drawHeight = frameH;
            drawWidth = frameH * imgRatio;
          }

          // 中央寄せ
          const offsetX = (frameW - drawWidth) / 2;
          const offsetY = (frameH - drawHeight) / 2;

          // 背景（余白）白
          ctx.fillStyle = "white";
          ctx.fillRect(frameX, frameY, frameW, frameH);

          // 描画
          ctx.drawImage(
            img,
            frameX + offsetX,
            frameY + offsetY,
            drawWidth,
            drawHeight
          );
        };
      };
      reader.readAsDataURL(file);
    }
  };
}

function download() {
  const canvas = document.getElementById("canvas");

  const link = document.createElement("a");
  link.download = "profile.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function fitText(ctx, text, maxWidth, baseSize) {
  let fontSize = baseSize;

  while (fontSize > 10) {
    ctx.font = `bold ${fontSize}px sans-serif`;
    if (ctx.measureText(text).width <= maxWidth) break;
    fontSize--;
  }

  return fontSize;
}