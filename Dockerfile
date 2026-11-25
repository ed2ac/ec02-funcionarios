# Servidor web simples para desenvolver e testar a página
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
