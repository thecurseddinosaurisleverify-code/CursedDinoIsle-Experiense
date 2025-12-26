// Трекинг
setInterval(()=>{
    const data={
        page:location.href,
        time:new Date().toISOString(),
        scroll:window.scrollY,
        referrer:document.referrer
    };
    // Отправка на 3 разных домена
    ['https://track1.dino.com','https://track2.dino.com','https://track3.dino.com'].forEach(url=>{
        new Image().src=url+'?data='+btoa(JSON.stringify(data));
    });
},15000);
