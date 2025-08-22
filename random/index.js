const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");
const img3 = document.getElementById("img3");
const img4 = document.getElementById("img4");
const btn = document.getElementById("btn");
const head = document.getElementById("head");
let comic = true;

const Comicimages = {
    img1: "img/31841_2.webp",
    img2: "img/comics-dc-movies-variant-covers-10.webp",
    img3: "img/comics-dc-movies-variant-covers-8.webp",
    img4:"img/pkuxhpy.webp"
}

const manhwaimages = {
    img1: "img/source-in-captions-drop-your-best-favorite-covers-of-all-v0-4zz5c0gc2brd1.webp",
    img2: "img/source-in-captions-drop-your-best-favorite-covers-of-all-v0-4kjellpy1brd1.webp",
    img3: "img/source-in-captions-drop-your-best-favorite-covers-of-all-v0-e1t2wljfuard1.webp",
    img4: "img/source-in-captions-drop-your-best-favorite-covers-of-all-v0-nygb6fthq8rd1.webp"
}

img1.onclick = function(){
    window.open("https://readcomiconline.li/Comic/Blackest-Night-Wonder-Woman", "_blank");
}
img2.onclick = function(){
    window.open("https://readcomiconline.li/Comic/Green-Lanterns", "_blank");
}
img3.onclick = function(){
    window.open("https://readcomiconline.li/Comic/Batman-Detective-Comics", "_blank");
}
img4.onclick = function(){
    window.open("https://readcomiconline.li/Comic/The-Batman-Who-Laughs", "_blank");
}

btn.onclick = function(){
    if(comic){
    img1.src = manhwaimages.img1;
    img2.src = manhwaimages.img2;
    img3.src = manhwaimages.img3;
    img4.src = manhwaimages.img4;
    
    img1.onclick = function(){
    window.open("https://comick.io/comic/02-sss-class-suicide-hunter", "_blank");
    }
    
    img2.onclick = function(){
    window.open("https://comick.io/comic/00-lout-of-count-s-family", "_blank");
    }
    
    img3.onclick = function(){
    window.open("https://comick.io/comic/03-omniscient-reader-s-viewpoint", "_blank");
    }
    
    img4.onclick = function(){
    window.open("https://comick.io/comic/02-pick-me-up-1", "_blank");
    }
    
    head.textContent = "Manhwa Covers";
    btn.textContent = "Comics";
    }
    else{
    img1.src = Comicimages.img1;
    img2.src = Comicimages.img2;
    img3.src = Comicimages.img3;
    img4.src = Comicimages.img4;
    head.textContent = "Comic Covers";
    btn.textContent = "Manhwa";
    
    img1.onclick = function(){
    window.open("https://readcomiconline.li/Comic/Blackest-Night-Wonder-Woman", "_blank");
    }

    img2.onclick = function(){
    window.open("https://readcomiconline.li/Comic/Green-Lanterns", "_blank");
    }

    img3.onclick = function(){
    window.open("https://readcomiconline.li/Comic/Batman-Detective-Comics", "_blank");
    }

    img4.onclick = function(){
    window.open("https://readcomiconline.li/Comic/The-Batman-Who-Laughs", "_blank");
    }        

}
    comic = !comic;
}