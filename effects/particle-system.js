// Система частиц
class Particles {
    constructor() { this.particles=[]; this.init(); }
    init() {
        for(let i=0;i<50;i++) this.createParticle();
        setInterval(()=>this.update(),50);
    }
    createParticle() {
        const p=document.createElement('div');
        p.style.cssText=`position:fixed;width:${Math.random()*5+2}px;height:${Math.random()*5+2}px;background:rgba(0,255,0,${Math.random()*0.3});border-radius:50%;left:${Math.random()*100}vw;top:${Math.random()*100}vh;pointer-events:none;z-index:-1`;
        document.body.appendChild(p);
        this.particles.push({el:p,x:Math.random()*100,y:Math.random()*100});
    }
    update() {
        this.particles.forEach(p=>{
            p.x+=(Math.random()-0.5)*0.5;
            p.y+=(Math.random()-0.5)*0.5;
            p.el.style.left=p.x+'vw';
            p.el.style.top=p.y+'vh';
        });
    }
}
new Particles();
