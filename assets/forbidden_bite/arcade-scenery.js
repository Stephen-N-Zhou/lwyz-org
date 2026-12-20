/* Decorative scenery stays behind gameplay and never changes hit boxes. */
(function(root){
  'use strict';
  const styles={
    noodle:{kind:'steam',colors:['#fff1cb','#e8dba9'],count:6},
    match:{kind:'petal',colors:['#f2a69c','#f8d0a8'],count:10},
    roadster:{kind:'flag',colors:['#e9b74e','#c94b3f'],count:4},
    trailblazer:{kind:'petal',colors:['#f5ce66','#b4d280'],count:9},
    ace:{kind:'glint',colors:['#ffdb70','#fff0ad'],count:8},
    wok:{kind:'cloud',colors:['#fff2cf','#f2d99e'],count:4},
    lantern:{kind:'lantern',colors:['#d94b37','#f6c85e'],count:4},
    teatoss:{kind:'steam',colors:['#f9e7b7','#f8efce'],count:5},
    sugar:{kind:'kite',colors:['#d94a37','#e7bc4c'],count:5},
    mooncake:{kind:'firefly',colors:['#ffda66','#a9e2ae'],count:12}
  };
  const tau=Math.PI*2;
  function ellipse(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fill()}
  function draw(c,mode,time=0,reduced=false){
    const style=styles[mode];if(!style)return;
    const t=reduced?0:Math.max(0,Number(time)||0);
    c.save();
    for(let i=0;i<style.count;i++){
      const side=i%2===0, phase=i*1.71, edge=side?1:-1;
      const x=side?22+(i%3)*20:938-(i%3)*20;
      const y=48+((i*79+29)%430);
      c.save();c.translate(x,y);
      c.fillStyle=style.colors[i%2];c.strokeStyle=style.colors[i%2];
      c.globalAlpha=.64;
      switch(style.kind){
        case 'steam':
          c.globalAlpha=.37;c.lineWidth=2.3;c.lineCap='round';
          for(let j=-1;j<=1;j++){
            const a=Math.sin(t*1.8+phase+j)*5;
            c.beginPath();c.moveTo(j*6,14);c.bezierCurveTo(j*6-8,5,j*6+9+a,-3,j*6+a,-16);c.stroke()
          }break;
        case 'petal':
          c.translate(edge*Math.sin(t*.8+phase)*10,Math.sin(t*.9+phase)*19);
          c.rotate(Math.sin(t*1.4+phase)*.9);ellipse(c,0,0,5,2.6);break;
        case 'flag':
          c.translate(0,Math.sin(t*2+phase)*4);c.rotate(Math.sin(t*2+phase)*.12);
          c.strokeStyle='#704532';c.lineWidth=2;c.beginPath();c.moveTo(0,18);c.lineTo(0,-16);c.stroke();
          c.beginPath();c.moveTo(0,-16);c.lineTo(edge*19,-12);c.lineTo(edge*13,-5);c.lineTo(0,-7);c.closePath();c.fill();break;
        case 'glint':
          c.globalAlpha=.25+.55*(.5+.5*Math.sin(t*2.6+phase));
          c.beginPath();c.moveTo(0,-9);c.quadraticCurveTo(2,-2,8,0);c.quadraticCurveTo(2,2,0,9);c.quadraticCurveTo(-2,2,-8,0);c.quadraticCurveTo(-2,-2,0,-9);c.fill();break;
        case 'cloud':
          c.translate(Math.sin(t*.35+phase)*9,0);c.globalAlpha=.35;
          ellipse(c,0,0,16,5);ellipse(c,-7,-4,7,5);ellipse(c,5,-5,8,6);break;
        case 'lantern':
          c.translate(0,-20);c.rotate(Math.sin(t*1.6+phase)*.12);
          c.strokeStyle='#e3bd5d';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-15);c.lineTo(0,-4);c.stroke();
          c.beginPath();c.ellipse(0,4,8,10,0,0,tau);c.fill();
          c.strokeStyle='#f7d476';c.lineWidth=1;c.beginPath();c.ellipse(0,4,3,9,0,0,tau);c.stroke();
          c.beginPath();c.moveTo(0,14);c.lineTo(0,21);c.stroke();break;
        case 'kite':
          c.translate(0,Math.sin(t*1.2+phase)*12);c.rotate(Math.sin(t*.9+phase)*.25);
          c.beginPath();c.moveTo(0,-9);c.lineTo(8,0);c.lineTo(0,9);c.lineTo(-8,0);c.closePath();c.fill();
          c.strokeStyle='#f2d68a';c.lineWidth=1.4;c.beginPath();c.moveTo(0,9);c.quadraticCurveTo(8,17,0,22);c.stroke();break;
        case 'firefly':
          c.translate(Math.sin(t*1.3+phase)*9,Math.cos(t*1.1+phase)*12);
          c.globalAlpha=.3+.5*(.5+.5*Math.sin(t*3+phase));ellipse(c,0,0,3,3);break;
      }
      c.restore();
    }
    c.restore();
  }
  root.ForbiddenBiteScenery=Object.freeze({draw,modes:Object.freeze(Object.keys(styles))});
})(window);
