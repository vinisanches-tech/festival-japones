
//biblioteca threejs
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';


//otimização de carregamento do site, passa o carregamento dos elementos 3D para o final
window.addEventListener("load", () => {

    //three js

    //CENA
    const cena = new THREE.Scene();


    //criação do espaço dos objetos
     const divObjetos = document.querySelector(".divObjetos");

    //CAMERA
    const camera = new THREE.PerspectiveCamera(65, divObjetos.clientWidth / divObjetos.clientHeight, 0.1, 1000);
    camera.position.set(0, 2.2, 6); //posicao se visao dos objetos (usando visão 3/4)
    camera.lookAt(0, 0, 0);

    //RENDERIZADOR

    const renderizador = new THREE.WebGLRenderer({
         alpha: true,
        antialias: true
    });

    renderizador.setSize(divObjetos.clientWidth, divObjetos.clientHeight) //tamanho do "canva" (campo do objeto)
    
    divObjetos.appendChild(renderizador.domElement); // chama o objeto


    // armazenando objeto para uso
        let sushi = null;
        let ramen = null;
        let onigiri = null;
        let dango = null;

    //INSERIR OBJETO 3D SUSHI

    const loader = new GLTFLoader(); //cria objetos

    loader.load("media/sushi.glb", (objetoCarregado)=>{
        sushi = objetoCarregado.scene
        
        sushi.scale.set(5.5, 5.5, 5.5); // tamanho do objeto no espaço
        sushi.position.set(-12.5, 0, 0) // posicao do objeto na pagina

        cena.add(sushi);
    });

    //INSERIR OBJETO 3D RAMEN

    loader.load("media/ramen.glb", (objetoCarregado) => {
        ramen = objetoCarregado.scene;

        ramen.scale.set(0.02, 0.02, 0.02); // tamanho do objeto no espaço
        ramen.position.set(-4.7, -1, -1); // posicao do objeto na pagina

        cena.add(ramen);
    }); 

    //INSERIR OBJETO 3D ONIGIRI

    loader.load("media/onigiri.glb", (objetoCarregado) => {
        onigiri = objetoCarregado.scene;

        onigiri.scale.set(0.7, 0.7, 0.7); // tamanho do objeto no espaço
        onigiri.position.set(5, -1, -1); // posicao do objeto na pagina

        cena.add(onigiri);
    }); 

    //INSERIR OBJETO 3D GUIOZA

    loader.load("media/dango.glb", (objetoCarregado) => {
        dango = objetoCarregado.scene;

        dango.scale.set(10, 10, 10); // tamanho do objeto no espaço
        dango.position.set(15, -1, -1); // posicao do objeto na pagina

        cena.add(dango);
    }); 


    
    //INSERIR TEXTURA

    const txtLoader = new THREE.TextureLoader();
    txtLoader.load("media/iluminacao.webp", (texturaCarregada)=>{
        texturaCarregada.mapping = THREE.EquirectangularReflectionMapping; //informar imagem de iluminacao 360°
    const pmrem = new THREE.PMREMGenerator(renderizador) //transformar a imagem em algo a iluminar
    const ambiente = pmrem.fromEquirectangular(texturaCarregada).texture; //transforma imagem em ambiente

    cena.environment = ambiente;
    });

    // 60 hz fluidez / criação de animações de rotação do objeto
    function animate () {
        
        requestAnimationFrame(animate);

        if(sushi !== null) {
            sushi.rotation.y = sushi.rotation.y +0.002;
        }

        if(ramen !== null) {
            ramen.rotation.y = ramen.rotation.y -0.002;
        }

        if(onigiri !== null) {
            onigiri.rotation.y = onigiri.rotation.y +0.002;
        }

        if(dango !== null) {
            dango.rotation.y = dango.rotation.y -0.002;
        }
        
        renderizador.render(cena, camera);
    }

    animate()

     //atualiza camera e renderizador quando a tela é redimensionada, mantendo os objetos dentro do divObjetos
    window.addEventListener("resize", () => {
        camera.aspect = divObjetos.clientWidth / divObjetos.clientHeight;
        camera.updateProjectionMatrix();

        renderizador.setSize(divObjetos.clientWidth, divObjetos.clientHeight);
    });
    
});

