<template>
  <canvas id="container3D"></canvas>
</template>

<script setup>
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { onMounted, watch, onUnmounted } from 'vue';
import { useAnimationStore } from '../stores/animationBook';
//scene, camera and renderer are the main components of a 3D web
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
camera.position.x=1;
camera.position.y=2;
camera.position.z=3;
let reRender3D;//declare it globally for both mounting and unmounting
onMounted(()=>{
    //Dom exists after mounted!
    const container3D = document.getElementById('container3D');
    const renderer = new THREE.WebGLRenderer({
    alpha: true,
    canvas:  container3D //Option constructor: canvas -> can be thought of as the parent container of the renderer 
});
    //animation renderer needs to be declared before use
    let mixer;
    //renderer is the canvas on the web where the scene is displayed
    renderer.setSize( window.innerWidth, window.innerHeight );
    
    const animationBook = useAnimationStore();
    // let targetPosition = new THREE.Vector3(book.position.x, book.position.y, book.position.z);
    
    let clock = new THREE.Clock();
    let isFlipping = false;


    const loader = new GLTFLoader();
    let book = null;// asynchronous load may trigger error so assign null beforehand
    let targetPosition = new THREE.Vector3();
    let action;
    loader.load('./public/book_animated_book__historical_book.glb',
        function (gltf){
            book = gltf.scene;
            // book.position.x =1;
            book.position.x = 2;
            book.position.y = -2;
            book.position.z = -13;

            targetPosition.copy(book.position); // initialize target position

            //rotation is weird
            // const degToRad = (deg) => deg * (Math.PI / 180);
            // book.rotation.x = degToRad(-180);
            // book.rotation.y = degToRad(0);
            // book.rotation.z = degToRad(0);
            scene.add(book);

            mixer = new THREE.AnimationMixer(book);
            action = mixer.clipAction(gltf.animations[0]);
            action.reset();
            action.play();  
            mixer.update(0); 
            renderer.render(scene, camera);
        },
        function (xhr){},
        function (error){}
    );

    //Add light
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
    scene.add(ambientLight);


    //AxesHelper
    // const axesHelper = new THREE.AxesHelper( 5 );
    // scene.add( axesHelper );

/////////////////////////////////////////////external control//////////////////////////////////////////////////////
    //dynamic adjustment due to window resizing
    window.addEventListener("resize", ()=>{
        renderer.setSize(window.innerWidth, window.innerHeight);
        camera.aspect = window.innerWidth/ window.innerHeight;
        camera.updateProjectionMatrix();
    })

////////////////////////////////////////////reactive listener//////////////////////////////////////////////////////
    watch(
    () => animationBook.isFlipping,   // WHAT to observe
    (val) => {                  // WHAT to do when it changes
        if (val) {
        isFlipping = true;
        action.reset();
        action.setLoop(THREE.LoopOnce);
        action.clampWhenFinished = true;
        animationBook.isFlipping = false;
        }
    }
    )

    watch(
    () => animationBook.focused,
    (val) => {
        if (!book) return; // prevents crash due to the loading time of the 3D object (book)
        if (val) {
            targetPosition.set(1, 0, 0);
        }
        else{
            targetPosition.set(2, -2, -13);
        }
    }
    )
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// /////////////////////////////////////////////Line Visualization///////////////////////////////////////////////////
// const pathPoints = [];
// const EPSILON = 0.001;
// const pathGeometry = new THREE.BufferGeometry();
// const pathMaterial = new THREE.LineBasicMaterial({ color: 0xff0000 });
// const pathLine = new THREE.Line(pathGeometry, pathMaterial);
// scene.add(pathLine);
// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////Frame Update/////////////////////////////////////////////////////////
    reRender3D = ()=>{
        requestAnimationFrame(reRender3D);

        const delta = clock.getDelta();
        //update mixer
        if (mixer && isFlipping) {
            mixer.update(delta);
        }

        // smooth position interpolation
        if (book) {
            // 0.1 is the lerp factor (adjust for speed; closer to 1 = faster)
            book.position.lerp(targetPosition, 0.1);

        // ///////////////////////Line Visualization////////////////////
        //     if (book.position.distanceTo(targetPosition) > EPSILON){
        //     // Store a COPY of the current position
        //     pathPoints.push(book.position.clone());
        //     // Update line geometry
        //     pathLine.geometry.dispose();
        //     pathLine.geometry = new THREE.BufferGeometry().setFromPoints(pathPoints);
        //     }
        // /////////////////////////////////////////////////////////////
    }


        //update renderer
        renderer.render(scene, camera);
    };
    reRender3D();
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    })
onUnmounted(() => {
  cancelAnimationFrame(reRender3D);
  mixer?.stopAllAction();
  renderer.dispose();
})
</script>

<style lang="scss">
#container3D{     
    position: fixed;
    inset: 0;
    z-index: 100;
    pointer-events: none;
}
</style>