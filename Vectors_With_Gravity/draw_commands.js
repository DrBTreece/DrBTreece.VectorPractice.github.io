

function draw_Arrow(x0, y0, x1, y1, color='#000000'){
    let THETA = Math.atan2(y1-y0, x1-x0);

    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(x0,y0);
    ctx.lineTo(x1,y1);
    ctx.strokeStyle=color;
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(x1 + 10*Math.cos(THETA + 5*Math.PI/6), y1 + 10*Math.sin(THETA + 5*Math.PI/6));
    ctx.lineTo(x1,y1);
    ctx.lineTo(x1 + 10*Math.cos(THETA - 5*Math.PI/6), y1 + 10*Math.sin(THETA - 5*Math.PI/6));
    ctx.stroke();
    ctx.lineWidth=1;
}

function draw_into_page(x0,y0, color='#000000') {
    ctx.lineWidth=2;

    ctx.beginPath();
    ctx.arc(x0, y0, 8, 0, 2*Math.PI);
    ctx.fillStyle='#FFFFFF';
    ctx.fill();
    ctx.strokeStyle=color;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x0 - 5.656, y0 - 5.656);
    ctx.lineTo(x0 + 5.656, y0 + 5.656);
    ctx.moveTo(x0 + 5.656, y0 - 5.656);
    ctx.lineTo(x0 - 5.656, y0 + 5.656);
    ctx.stroke();

    ctx.lineWidth=1;
}

function draw_out_of_page(x0,y0, color='#000000') {
    ctx.lineWidth=2;

    ctx.beginPath();
    ctx.arc(x0, y0, 8, 0, 2*Math.PI);
    ctx.fillStyle='#FFFFFF';
    ctx.fill();
    ctx.strokeStyle=color;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x0, y0, 3, 0, 2*Math.PI);
    ctx.fillStyle=color;
    ctx.fill();

    ctx.lineWidth=1;
}

function draw_Axes() {
    draw_Arrow(x_to_px(0), y_to_px(0), x_to_px(0.5), y_to_px(0), '#000000');
    ctx.fillStyle='#000000';
    ctx.font='15px AmericanTypewriter';
    ctx.textAlign='left';
    ctx.textBaseline='middle';
    ctx.fillText('x', x_to_px(0.55), y_to_px(0));

    draw_Arrow(x_to_px(0), y_to_px(0), x_to_px(0), y_to_px(0.5), '#000000');
    ctx.textAlign='center';
    ctx.textBaseline='bottom';
    ctx.fillText('y', x_to_px(0), y_to_px(0.55));
}

function draw_Meteor(x,y) {
    ctx.beginPath();
    ctx.arc(x_to_px(x)+17.32, y_to_px(y), 10, 0, 0.5*Math.PI);
    ctx.arc(x_to_px(x), y_to_px(y), 20, 0.1666*Math.PI, Math.PI);
    ctx.arc(x_to_px(x)-5, y_to_px(y), 15, Math.PI, 1.5*Math.PI);
    ctx.arc(x_to_px(x)+7, y_to_px(y)-3, 21, 1.4*Math.PI, 2.12*Math.PI);
    ctx.fillStyle='#888888';
    ctx.fill();

    ctx.fillStyle='#000000';
    ctx.font='18px AmericanTypewriter';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.fillText('(' + xm.toFixed(3) + ' \u00EE + ' + ym.toFixed(3) + ' \u0135) \u00D7 10\u2076 m', x_to_px(x), y_to_px(y)+30);
    ctx.fillText('acceleration?', x_to_px(x), y_to_px(y)-32);
}

function draw_Planet(x, y) {
    ctx.beginPath();
    ctx.arc(x_to_px(x), y_to_px(y), 40, 0, 2*Math.PI);
    ctx.fillStyle='#3366EE';
    ctx.fill();

    ctx.fillStyle='#000000';
    ctx.font='18px AmericanTypewriter';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.fillText('(' + xp.toFixed(3) + ' \u00EE + ' + yp.toFixed(3) + ' \u0135) \u00D7 10\u2076 m', x_to_px(x), y_to_px(y)+50);
    ctx.fillText('Mass: '+ mass.toFixed(3) + ' \u00D7 10\u00B2\u2074 kg', x_to_px(x), y_to_px(y)-50);
}