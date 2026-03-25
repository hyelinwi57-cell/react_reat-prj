const{createProxyMiddleware} = require('http-proxy-middleware');

module.exports = function(app){
  app.use(
    '/api',
    createProxyMiddleware({
      target : 'http://localhost:8080', //서버 url 등
      changeOrigin : true
    })
  );
};