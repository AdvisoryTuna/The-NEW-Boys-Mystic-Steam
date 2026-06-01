import { $DepthFramebuffer, $HiZBuffer } from "@package/me/cortex/voxy/client/core/rendering/util";
import { $GlBuffer } from "@package/me/cortex/voxy/client/core/gl";
import { $AbstractRenderPipeline } from "@package/me/cortex/voxy/client/core";
import { $Matrix4fc, $Matrix4f, $Vector4f, $Vector3f, $Vector3i, $FrustumIntersection } from "@package/org/joml";
export * as section from "@package/me/cortex/voxy/client/core/rendering/section";
export * as util from "@package/me/cortex/voxy/client/core/rendering/util";

declare module "@package/me/cortex/voxy/client/core/rendering" {
    export class $Viewport<A extends $Viewport<A>> {
        update(): A;
        "delete"(): void;
        setModelView(modelView: $Matrix4fc): A;
        setProjection(projection: $Matrix4f): A;
        setCamera(x: number, y: number, z: number): A;
        setScreenSize(width: number, height: number): A;
        getRenderList(): $GlBuffer;
        setVanillaProjection(projection: $Matrix4fc): A;
        hiZBuffer: $HiZBuffer;
        depthBoundingBuffer: $DepthFramebuffer;
        frameId: number;
        modelView: $Matrix4f;
        MVP: $Matrix4f;
        frustum: $FrustumIntersection;
        cameraY: number;
        section: $Vector3i;
        cameraZ: number;
        cameraX: number;
        innerTranslation: $Vector3f;
        frustumPlanes: $Vector4f[];
        width: number;
        projection: $Matrix4f;
        vanillaProjection: $Matrix4f;
        height: number;
        get renderList(): $GlBuffer;
    }
    export class $ChunkBoundRenderer {
        reset(): void;
        free(): void;
        addSection(pos: number): void;
        render(viewport: $Viewport<never>): void;
        removeSection(pos: number): void;
        constructor(pipeline: $AbstractRenderPipeline);
    }
}
