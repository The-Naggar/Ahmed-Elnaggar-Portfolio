import * as THREE from "three";

const HIDDEN_SKYSCRAPER_NAMES = new Set(["Object_9", "Object_11", "Object_59"]);

/**
 * Idempotently hides the background skyscraper meshes bundled inside building_2.glb
 * and applies moonlight material calibration regardless of which scene mounts first.
 */
export function prepareBuilding2Scene(scene: THREE.Object3D) {
  scene.traverse((child) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;

    if (
      HIDDEN_SKYSCRAPER_NAMES.has(mesh.name) ||
      (mesh.geometry && HIDDEN_SKYSCRAPER_NAMES.has(mesh.geometry.name))
    ) {
      mesh.visible = false;
    } else if (mesh.geometry) {
      if (!mesh.geometry.boundingBox) {
        mesh.geometry.computeBoundingBox();
      }
      if (mesh.geometry.boundingBox && mesh.geometry.boundingBox.max.y > 2.0) {
        mesh.visible = false;
      }
    }

    if (mesh.material) {
      const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
      if (mat && "roughness" in mat && "metalness" in mat) {
        (mat as THREE.MeshStandardMaterial).roughness = 0.74;
        (mat as THREE.MeshStandardMaterial).metalness = 0.08;
      }
    }
  });
}

export function calibrateBuildingMaterial(
  scene: THREE.Object3D,
  roughness = 0.74,
  metalness = 0.08,
  hideOriginalBillboard = false
) {
  scene.traverse((child) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    if (hideOriginalBillboard && mesh.name.includes("Billboard")) {
      mesh.visible = false;
    }
    if (mesh.material) {
      const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
      if (mat && "roughness" in mat && "metalness" in mat) {
        (mat as THREE.MeshStandardMaterial).roughness = roughness;
        (mat as THREE.MeshStandardMaterial).metalness = metalness;
      }
    }
  });
}
