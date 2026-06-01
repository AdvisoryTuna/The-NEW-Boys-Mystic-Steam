import { $DepthFramebuffer } from "@package/me/cortex/voxy/client/core/rendering/util";
import { $Viewport, $ChunkBoundRenderer } from "@package/me/cortex/voxy/client/core/rendering";
import { $AbstractSectionRenderer } from "@package/me/cortex/voxy/client/core/rendering/section/backend";
import { $WorldEngine } from "@package/me/cortex/voxy/common/world";
import { $ChunkRenderMatrices_ } from "@package/net/caffeinemc/mods/sodium/client/render/chunk";
import { $TrackedObject } from "@package/me/cortex/voxy/common/util";
import { $ServiceManager } from "@package/me/cortex/voxy/common/thread";
import { $List_ } from "@package/java/util";
import { $ModelBakerySubsystem } from "@package/me/cortex/voxy/client/core/model";
export * as rendering from "@package/me/cortex/voxy/client/core/rendering";
export * as gl from "@package/me/cortex/voxy/client/core/gl";
export * as model from "@package/me/cortex/voxy/client/core/model";

declare module "@package/me/cortex/voxy/client/core" {
    export class $VoxyRenderSystem {
        shutdown(): void;
        setRenderDistance(renderDistance: number): void;
        getEngine(): $WorldEngine;
        getCapturedFogEnd(): number;
        setupViewport(matrices: $ChunkRenderMatrices_, cameraX: number, cameraY: number, cameraZ: number): $Viewport<never>;
        renderOpaque(viewport: $Viewport<never>): void;
        addDebugInfo(debug: $List_<string>): void;
        static getRenderDistance(): number;
        getViewport(): $Viewport<never>;
        setCapturedFog(fogStart: number, fogEnd: number, fogColor: number[]): void;
        getCapturedFogColor(): number[];
        getCapturedFogStart(): number;
        chunkBoundRenderer: $ChunkBoundRenderer;
        constructor(world: $WorldEngine, sm: $ServiceManager);
        get engine(): $WorldEngine;
        get capturedFogEnd(): number;
        get viewport(): $Viewport<never>;
        get capturedFogColor(): number[];
        get capturedFogStart(): number;
    }
    export class $IGetVoxyRenderSystem {
        static getNullable(): $VoxyRenderSystem;
        static get nullable(): $VoxyRenderSystem;
    }
    export interface $IGetVoxyRenderSystem {
        voxy$shutdownRenderer(): void;
        voxy$getRenderSystem(): $VoxyRenderSystem;
        voxy$createRenderer(): void;
    }
    export class $AbstractRenderPipeline extends $TrackedObject {
        addDebug(debug: $List_<string>): void;
        setSectionRenderer(sectionRenderer: $AbstractSectionRenderer<never, never>): void;
        runPipeline(viewport: $Viewport<never>, sourceFrameBuffer: number, srcWidth: number, srcHeight: number): void;
        hasTAA(): boolean;
        setupAndBindOpaque(arg0: $Viewport<never>): void;
        bindUniforms(index: number): void;
        bindUniforms(): void;
        taaFunction(functionName: string): string;
        taaFunction(uboBindingPoint: number, functionName: string): string;
        patchOpaqueShader(renderer: $AbstractSectionRenderer<never, never>, input: string): string;
        patchTranslucentShader(renderer: $AbstractSectionRenderer<never, never>, input: string): string;
        setupAndBindTranslucent(arg0: $Viewport<never>): void;
        getRenderScalingFactor(): number[];
        setupExtraModelBakeryData(modelService: $ModelBakerySubsystem): void;
        preSetup(viewport: $Viewport<never>): void;
        static TRACK_OBJECT_ALLOCATION_STACKS: boolean;
        static TRACK_OBJECT_ALLOCATIONS: boolean;
        fb: $DepthFramebuffer;
        set sectionRenderer(value: $AbstractSectionRenderer<never, never>);
        set upAndBindOpaque(value: $Viewport<never>);
        set upAndBindTranslucent(value: $Viewport<never>);
        get renderScalingFactor(): number[];
        set upExtraModelBakeryData(value: $ModelBakerySubsystem);
    }
}
