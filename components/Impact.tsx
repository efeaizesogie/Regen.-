import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Section, FadeIn } from './UI';
import { motion, useSpring, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight, X, ZoomIn, ZoomOut, Compass, Wind, Droplets, TreePine } from 'lucide-react';

/* --- HELPER COMPONENTS --- */
const Counter: React.FC<{ value: number; label: string; suffix?: string }> = ({ value, label, suffix = "" }) => {
  const spring = useSpring(0, { duration: 3000 });
  const display = useTransform(spring, (current) => Math.round(current).toLocaleString());
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  return (
    <div ref={ref} className="text-center group cursor-default">
      <div className="text-4xl md:text-6xl font-serif font-bold text-white mb-2 group-hover:text-nature-400 transition-colors duration-300">
        <motion.span>{display}</motion.span>{suffix}
      </div>
      <div className="text-nature-200 tracking-wider text-sm uppercase">{label}</div>
    </div>
  );
};

/* --- DATA --- */
const projects = [
  { 
    name: "Redwood Restoration", 
    region: "North America", 
    lat: 37, 
    lng: -120,
    description: "Replanting genetically resilient redwood clones to accelerate forest regeneration.",
    stats: { size: "2,500 Acres", carbon: "15k Tons/yr", status: "Active" },
    icon: TreePine
  },
  { 
    name: "Amazon Shield", 
    region: "South America", 
    lat: -3, 
    lng: -60,
    description: "Acoustic sensors protecting 50,000 hectares from illegal logging activities.",
    stats: { size: "50,000 Ha", carbon: "Protected", status: "Expanding" },
    icon: Wind
  },
  { 
    name: "Urban Green Belts", 
    region: "Europe", 
    lat: 48, 
    lng: 12,
    description: "Integrating vertical forests and bio-filtration moss walls into major infrastructure.",
    stats: { size: "12 Cities", carbon: "8k Tons/yr", status: "Active" },
    icon: TreePine
  },
  { 
    name: "Sahara Green Wall", 
    region: "Africa", 
    lat: 15, 
    lng: 10,
    description: "Desertification reversal using drought-resistant acacia and water-retention.",
    stats: { size: "500 km", carbon: "25k Tons/yr", status: "Pilot" },
    icon: Wind
  },
  { 
    name: "Mangrove Revival", 
    region: "Asia", 
    lat: 10, 
    lng: 100,
    description: "Restoring coastal mangrove ecosystems to protect shorelines and marine life.",
    stats: { size: "12k Acres", carbon: "40k Tons/yr", status: "Active" },
    icon: Droplets
  },
  { 
    name: "Coral Reef Tech", 
    region: "Australia", 
    lat: -25, 
    lng: 133,
    description: "Deploying 3D-printed biodegradable reef structures to accelerate colonization.",
    stats: { size: "20 Reefs", carbon: "N/A", status: "Research" },
    icon: Droplets
  },
];

/* --- THREE.JS GLOBE COMPONENT --- */
export const Impact: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const selectedProjectRef = useRef<number | null>(null); // Ref to access state in animation loop
  
  // Three.js References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const globeGroupRef = useRef<THREE.Group | null>(null);
  const markersRef = useRef<{ mesh: THREE.Mesh; ring: THREE.Mesh; id: number }[]>([]);
  const targetCameraPosRef = useRef<THREE.Vector3 | null>(null);
  const isInteractingRef = useRef(false);

  // Sync state to ref
  useEffect(() => {
    selectedProjectRef.current = selectedProject;
  }, [selectedProject]);

  useEffect(() => {
    if (!mountRef.current) return;

    // 1. SETUP
    const width = mountRef.current.offsetWidth;
    const height = mountRef.current.offsetHeight;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 4.5);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.minDistance = 2.5;
    controls.maxDistance = 8;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;
    controlsRef.current = controls;

    // Detect Interaction start/end for auto-rotate logic
    controls.addEventListener('start', () => { isInteractingRef.current = true; });
    controls.addEventListener('end', () => { isInteractingRef.current = false; });

    // 2. LIGHTING
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    const backLight = new THREE.DirectionalLight(0x406040, 0.8);
    backLight.position.set(-5, -3, -10);
    scene.add(backLight);

    // 3. OBJECTS
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);
    globeGroupRef.current = globeGroup;

    // Loader
    const textureLoader = new THREE.TextureLoader();
    const earthMap = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg');
    const earthNormal = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg');
    const earthSpecular = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg');

    const earthGeometry = new THREE.SphereGeometry(1.5, 64, 64);
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthMap,
      normalMap: earthNormal,
      specularMap: earthSpecular,
      specular: new THREE.Color(0x333333),
      shininess: 5,
      color: 0xdddddd
    });
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    globeGroup.add(earth);

    // Atmosphere
    const atmosGeometry = new THREE.SphereGeometry(1.53, 64, 64);
    const atmosMaterial = new THREE.MeshPhongMaterial({
      color: 0x39a463,
      transparent: true,
      opacity: 0.1,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });
    const atmosphere = new THREE.Mesh(atmosGeometry, atmosMaterial);
    globeGroup.add(atmosphere);

    // 4. MARKERS
    const markerGeometry = new THREE.SphereGeometry(0.025, 16, 16);
    const markerMaterial = new THREE.MeshBasicMaterial({ color: 0x4ade80 });
    
    projects.forEach((project, index) => {
      const phi = (90 - project.lat) * (Math.PI / 180);
      const theta = (project.lng + 180) * (Math.PI / 180);
      const r = 1.5;

      const x = -(r * Math.sin(phi) * Math.cos(theta));
      const z = r * Math.sin(phi) * Math.sin(theta);
      const y = r * Math.cos(phi);

      const pinGroup = new THREE.Group();
      pinGroup.position.set(x, y, z);
      pinGroup.lookAt(0, 0, 0);

      const marker = new THREE.Mesh(markerGeometry, markerMaterial.clone());
      marker.userData = { id: index };
      marker.position.set(0, 0, -0.05);
      
      const ringGeo = new THREE.RingGeometry(0.04, 0.05, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide, transparent: true, opacity: 0.6 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(0, 0, -0.05);
      
      pinGroup.add(marker);
      pinGroup.add(ring);
      
      globeGroup.add(pinGroup);
      markersRef.current.push({ mesh: marker, ring: ring, id: index });
    });

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);

      // Recursive intersection to catch markers inside groups
      const intersects = raycaster.intersectObjects(globeGroup.children, true);

      for (let i = 0; i < intersects.length; i++) {
        if (intersects[i].object.userData.id !== undefined) {
           const id = intersects[i].object.userData.id;
           handleProjectSelect(id);
           break;
        }
      }
    };
    
    renderer.domElement.addEventListener('click', onMouseClick);


    // 5. ANIMATION LOOP
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();

      const time = Date.now() * 0.001;

      // Animate Markers
      markersRef.current.forEach((item) => {
        if (selectedProjectRef.current === item.id) {
            // Selected: Pulsing effect
            const scale = 1 + Math.sin(time * 5) * 0.3;
            item.ring.scale.setScalar(scale);
            item.ring.material.opacity = 0.8;
            (item.mesh.material as THREE.MeshBasicMaterial).color.setHex(0xffffff); // Highlight core
        } else {
            // Default
            item.ring.scale.setScalar(1);
            item.ring.material.opacity = 0.3;
            (item.mesh.material as THREE.MeshBasicMaterial).color.setHex(0x4ade80);
        }
      });

      // Camera Fly-To Logic
      if (targetCameraPosRef.current) {
        camera.position.lerp(targetCameraPosRef.current, 0.05);
        controls.autoRotate = false;
        
        if (camera.position.distanceTo(targetCameraPosRef.current) < 0.05) {
           targetCameraPosRef.current = null;
        }
      } 
      // CRITICAL: Check the REF, not the state variable from closure
      else if (selectedProjectRef.current === null && !isInteractingRef.current) {
        controls.autoRotate = true;
      } else {
        controls.autoRotate = false;
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.offsetWidth;
      const h = mountRef.current.offsetHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', onMouseClick);
      if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
      renderer.dispose();
      controls.dispose();
    };
  }, []);

  const flyToProject = (index: number) => {
    if (!cameraRef.current || !controlsRef.current) return;
    const p = projects[index];
    const phi = (90 - p.lat) * (Math.PI / 180);
    const theta = (p.lng + 180) * (Math.PI / 180);
    const distance = 3.5;

    const x = -(distance * Math.sin(phi) * Math.cos(theta));
    const z = distance * Math.sin(phi) * Math.sin(theta);
    const y = distance * Math.cos(phi);

    targetCameraPosRef.current = new THREE.Vector3(x, y, z);
    controlsRef.current.autoRotate = false;
  };

  const handleProjectSelect = (index: number) => {
    setSelectedProject(index);
    flyToProject(index);
  };
  
  const handleZoom = (direction: 'in' | 'out') => {
      if (!cameraRef.current) return;
      const currentDist = cameraRef.current.position.length();
      const newDist = direction === 'in' ? Math.max(currentDist - 0.5, 2.0) : Math.min(currentDist + 0.5, 8.0);
      cameraRef.current.position.setLength(newDist);
  };

  return (
    <Section className="bg-stone-900 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 border-b border-stone-800 pb-16">
          <Counter value={1420} label="Acres Restored" />
          <Counter value={54} label="Carbon Offset (k Tons)" />
          <Counter value={6} label="Global Hubs" />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Interactive List */}
            <FadeIn direction="right" className="lg:col-span-4 h-full flex flex-col justify-center max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                <div className="mb-6 sticky top-0 bg-stone-900 z-10 pb-4">
                    <h3 className="font-serif text-3xl mb-2">Global Impact Network</h3>
                    <p className="text-stone-400">Select a project to explore live data.</p>
                </div>
                
                <div className="space-y-3 pb-4">
                    {projects.map((project, index) => (
                        <motion.button
                            key={index}
                            onClick={() => handleProjectSelect(index)}
                            className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center justify-between group border relative overflow-hidden ${selectedProject === index ? 'bg-stone-800 border-nature-500 shadow-lg shadow-nature-900/20' : 'bg-transparent border-stone-800 hover:border-stone-600 hover:bg-stone-800/50'}`}
                        >
                            <div className="flex items-center gap-4 relative z-10">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${selectedProject === index ? 'bg-nature-500 text-white' : 'bg-stone-800 text-stone-500 group-hover:bg-stone-700'}`}>
                                    <project.icon size={16} />
                                </div>
                                <div>
                                    <div className={`font-bold transition-colors ${selectedProject === index ? 'text-white' : 'text-stone-300'}`}>{project.name}</div>
                                    <div className="text-xs text-stone-500 uppercase tracking-wider">{project.region}</div>
                                </div>
                            </div>
                            <ArrowRight size={16} className={`relative z-10 transition-all duration-300 ${selectedProject === index ? 'text-nature-400 opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} />
                        </motion.button>
                    ))}
                </div>
            </FadeIn>

            {/* Right: Three.js Globe */}
            <div className="lg:col-span-8 relative h-[600px] w-full flex items-center justify-center bg-stone-900/50 rounded-3xl border border-white/5 backdrop-blur-sm shadow-2xl overflow-hidden group">
                <FadeIn delay={0.2} className="w-full h-full relative flex items-center justify-center">
                    
                    {/* The Mount Point */}
                    <div ref={mountRef} className="w-full h-full absolute inset-0 cursor-move" />

                    {/* PREMIUM INTERACTIVE CARD */}
                    <AnimatePresence>
                      {selectedProject !== null && (
                        <motion.div
                          layoutId="info-card"
                          initial={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(10px)" }}
                          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                          exit={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(10px)" }}
                          transition={{ type: "spring", damping: 20, stiffness: 100 }}
                          className="absolute bottom-6 md:right-6 md:w-80 w-[calc(100%-3rem)] bg-stone-900/60 backdrop-blur-xl border border-white/10 p-0 rounded-2xl shadow-2xl z-20 pointer-events-auto overflow-hidden ring-1 ring-white/5"
                        >
                          {/* Shimmer Effect */}
                          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
                          
                          {/* Header */}
                          <div className="p-6 relative">
                             <div className="flex justify-between items-start mb-4">
                                <div>
                                    <motion.div 
                                      initial={{ opacity: 0, x: -10 }} 
                                      animate={{ opacity: 1, x: 0 }} 
                                      transition={{ delay: 0.1 }}
                                      className="flex items-center gap-2 mb-1"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-nature-500 animate-pulse"></div>
                                        <span className="text-xs font-bold text-nature-400 uppercase tracking-wider">Live Monitoring</span>
                                    </motion.div>
                                    <h4 className="text-xl font-bold text-white leading-tight">{projects[selectedProject].name}</h4>
                                </div>
                                <button onClick={() => { setSelectedProject(null); targetCameraPosRef.current = null; }} className="text-stone-400 hover:text-white transition-colors bg-white/5 p-1 rounded-full hover:bg-white/10">
                                  <X size={16} />
                                </button>
                              </div>
                              
                              <p className="text-stone-300 text-sm leading-relaxed mb-6 border-l-2 border-nature-500/50 pl-3">
                                {projects[selectedProject].description}
                              </p>

                              {/* Stats Grid */}
                              <div className="grid grid-cols-2 gap-3">
                                 <div className="bg-stone-800/50 p-3 rounded-lg border border-white/5">
                                    <div className="text-[10px] text-stone-500 uppercase tracking-wider mb-1">Total Scale</div>
                                    <div className="font-mono text-nature-300 font-bold text-sm">{projects[selectedProject].stats.size}</div>
                                 </div>
                                 <div className="bg-stone-800/50 p-3 rounded-lg border border-white/5">
                                    <div className="text-[10px] text-stone-500 uppercase tracking-wider mb-1">Carbon Capture</div>
                                    <div className="font-mono text-nature-300 font-bold text-sm">{projects[selectedProject].stats.carbon}</div>
                                 </div>
                              </div>
                          </div>
                          
                          {/* Footer Action */}
                          <div className="bg-nature-900/30 p-3 border-t border-white/5 flex justify-between items-center px-6">
                             <span className="text-xs text-stone-400">Status: {projects[selectedProject].stats.status}</span>
                             <span className="text-xs text-nature-400 font-bold flex items-center gap-1 cursor-pointer hover:underline">Full Report <ArrowRight size={12}/></span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Controls Overlay */}
                    <div className="absolute top-6 right-6 flex flex-col gap-2 z-10 pointer-events-auto">
                      <div className="bg-stone-800/80 backdrop-blur text-stone-300 p-2 rounded-lg border border-white/10 shadow-lg flex flex-col gap-2">
                         <button className="p-1 hover:text-white hover:bg-white/10 rounded transition-colors" onClick={() => handleZoom('in')} title="Zoom In">
                            <ZoomIn size={20} />
                        </button>
                        <button className="p-1 hover:text-white hover:bg-white/10 rounded transition-colors" onClick={() => handleZoom('out')} title="Zoom Out">
                            <ZoomOut size={20} />
                        </button>
                         <button 
                            className="p-1 hover:text-white hover:bg-white/10 rounded transition-colors" 
                            onClick={() => {
                                setSelectedProject(null);
                                targetCameraPosRef.current = null;
                            }} 
                            title="Reset View"
                         >
                            <Compass size={20} />
                        </button>
                      </div>
                    </div>

                    <div className="absolute bottom-6 left-6 pointer-events-none text-xs text-stone-500 font-mono bg-black/40 px-3 py-1.5 rounded-full border border-white/5 opacity-50 group-hover:opacity-100 transition-opacity">
                      INTERACTIVE 3D • DRAG TO EXPLORE
                    </div>

                </FadeIn>
            </div>
        </div>

      </div>
    </Section>
  );
};