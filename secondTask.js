const http = require("http");
const PORT = 3000;

const server = http.createServer((request, response) =>{
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    let htmlContent;
    //Главная
    if (request.url =="/"){
        htmlContent = `
            <h1>Матвеев Егор</h1>
            <p> <a href="/contact">Контакты</a> </p>
            `
    } else if (request.url == "/contact"){ //Контакт
        htmlContent = `
            <p>insajdded204@gmail.com
            <a href="/">Домой</a> </p>
            `
    } else if (request.url == "/api/info"){ 
        response.setHeader("Content_Type", "application/json; charset=utf-8");
        
        const object = 
            {"serverName": "MyPC",
            "version": "1.0.0",
            "status":   "working"};
        
        
        const jsonData = JSON.stringify({object});
        
        htmlContent = `
            <h1>Content-Type:
            application/json.</h1>
        `
        response.write(jsonData);
    
    } else { //404
        htmlContent = `
            <img src="https://avatars.mds.yandex.net/get-entity_search/2400093/1234495068/S600xU_2x">
            `
    };

    response.write(htmlContent);
    response.end();
});

server.listen(PORT);