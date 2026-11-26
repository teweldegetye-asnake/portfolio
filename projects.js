const nav = document.querySelector("nav");
const menu = document.querySelector("#menu");
menu.addEventListener("click",function(){
    nav.classList.toggle("show");
});
const div = $(".div img");
div.on("click",function(){
    $(this).parent().toggleClass("bigger");
    $(this).toggleClass("bigImage");
    }
);
const back = $(".allinone");
back.on("click",function(){
    $(nav).removeClass("show");
});
$(window).on("blur",function(){
    if(document.activeElement.tagName === "IFRAME"){
        $(nav).removeClass("show");
    };
});