import { $FramebufferRenderTargetAccessor } from "@package/foundry/veil/mixin/framebuffer/accessor";
import { $ConcurrentLinkedQueue } from "@package/java/util/concurrent";
import { $CallbackInfoReturnable, $CallbackInfo } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $AdvancedFbo } from "@package/foundry/veil/api/client/render/framebuffer";
import { $Blaze3dRenderTargetExt } from "@package/net/irisshaders/iris/targets";
import { $Enum } from "@package/java/lang";
import { $RenderTargetExtension, $PerformanceRenderTargetExtension } from "@package/foundry/veil/ext";

declare module "@package/com/mojang/blaze3d/pipeline" {
    export class $MainTarget$AttachmentState extends $Enum<$MainTarget$AttachmentState> {
    }
    /**
     * Values that may be interpreted as {@link $MainTarget$AttachmentState}.
     */
    export type $MainTarget$AttachmentState_ = "none" | "color" | "depth" | "color_depth";
    export class $RenderCall {
    }
    export interface $RenderCall {
        execute(): void;
    }
    /**
     * Values that may be interpreted as {@link $RenderCall}.
     */
    export type $RenderCall_ = (() => void);
    export class $RenderTarget implements $Blaze3dRenderTargetExt, $FramebufferRenderTargetAccessor, $PerformanceRenderTargetExtension, $RenderTargetExtension {
        clear(arg0: boolean): void;
        resize(arg0: number, arg1: number, arg2: boolean): void;
        getColorTextureId(): number;
        handler$bii000$veil$bindRead(arg0: $CallbackInfo): void;
        handler$kfn000$axiom$blitToScreen(ci: $CallbackInfo): void;
        handler$bhp000$veil$copyDepthFrom(arg0: $RenderTarget, arg1: $CallbackInfo): void;
        handler$bii000$veil$createBuffers(arg0: $CallbackInfo): void;
        handler$bii000$veil$destroyBuffers(arg0: $CallbackInfo): void;
        handler$dij000$sodium$blitToScreen(arg0: number, arg1: number, arg2: boolean, arg3: $CallbackInfo): void;
        handler$bii000$veil$bindWrite(arg0: boolean, arg1: $CallbackInfo): void;
        unbindRead(): void;
        bindRead(): void;
        enableStencil(): void;
        getDepthTextureId(): number;
        setFilterMode(arg0: number): void;
        createBuffers(arg0: number, arg1: number, arg2: boolean): void;
        isStencilEnabled(): boolean;
        veil$setWrapper(arg0: $AdvancedFbo): void;
        veil$getTexture(arg0: number): number;
        copyDepthFrom(arg0: $RenderTarget): void;
        handler$bii000$veil$getDepthTextureId(arg0: $CallbackInfoReturnable<any>): void;
        handler$bii000$veil$getColorTextureId(arg0: $CallbackInfoReturnable<any>): void;
        setClearColor(arg0: number, arg1: number, arg2: number, arg3: number): void;
        checkStatus(): void;
        unbindWrite(): void;
        blitToScreen(arg0: number, arg1: number): void;
        blitToScreen(arg0: number, arg1: number, arg2: boolean): void;
        destroyBuffers(): void;
        handler$bhp000$veil$clear(arg0: boolean, arg1: $CallbackInfo): void;
        iris$getColorBufferVersion(): number;
        iris$getDepthBufferVersion(): number;
        bindWrite(arg0: boolean): void;
        veil$clearColorBuffer(arg0: boolean): void;
        getClearChannels(): number[];
        useDepth: boolean;
        filterMode: number;
        viewWidth: number;
        frameBufferId: number;
        width: number;
        viewHeight: number;
        height: number;
        constructor(arg0: boolean);
        get colorTextureId(): number;
        get depthTextureId(): number;
        get stencilEnabled(): boolean;
        get clearChannels(): number[];
    }
    export class $MainTarget extends $RenderTarget {
        useDepth: boolean;
        filterMode: number;
        static DEFAULT_HEIGHT: number;
        viewWidth: number;
        frameBufferId: number;
        width: number;
        viewHeight: number;
        static DEFAULT_WIDTH: number;
        height: number;
        constructor(arg0: number, arg1: number);
    }
    export class $RenderPipeline {
        processRecordedQueue(): void;
        beginRecording(): boolean;
        endRecording(): void;
        recordRenderCall(arg0: $RenderCall_): void;
        getProcessedQueue(): $ConcurrentLinkedQueue<$RenderCall>;
        getRecordingQueue(): $ConcurrentLinkedQueue<$RenderCall>;
        beginProcessing(): boolean;
        endProcessing(): void;
        canBeginRecording(): boolean;
        canBeginProcessing(): boolean;
        startRendering(): $ConcurrentLinkedQueue<$RenderCall>;
        constructor();
        get processedQueue(): $ConcurrentLinkedQueue<$RenderCall>;
        get recordingQueue(): $ConcurrentLinkedQueue<$RenderCall>;
    }
    export class $MainTarget$Dimension {
    }
    export class $TextureTarget extends $RenderTarget {
        useDepth: boolean;
        filterMode: number;
        viewWidth: number;
        frameBufferId: number;
        width: number;
        viewHeight: number;
        height: number;
        constructor(arg0: number, arg1: number, arg2: boolean, arg3: boolean);
    }
}
