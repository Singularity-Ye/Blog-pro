import * as THREE from 'three';

function createFallbackTexture() {
  const texture = new THREE.DataTexture(
    new Uint8Array([255, 255, 255, 255]),
    1,
    1,
    THREE.RGBAFormat
  );

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

class SafeTextureLoader extends THREE.TextureLoader {
  load(url, onLoad, onProgress) {
    return super.load(
      url,
      onLoad,
      onProgress,
      (event) => {
        console.warn('[HeroSection3D] texture failed, using fallback:', url, event);
        onLoad?.(createFallbackTexture());
      }
    );
  }
}

export default SafeTextureLoader;
