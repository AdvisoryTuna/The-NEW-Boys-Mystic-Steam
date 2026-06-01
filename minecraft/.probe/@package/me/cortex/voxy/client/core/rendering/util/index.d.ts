import { $GlFramebuffer, $GlTexture } from "@package/me/cortex/voxy/client/core/gl";

declare module "@package/me/cortex/voxy/client/core/rendering/util" {
    export class $HiZBuffer {
        free(): void;
        getHizTextureId(): number;
        getPackedLevels(): number;
        buildMipChain(srcDepthTex: number, width: number, height: number): void;
        constructor();
        constructor(type: number);
        get hizTextureId(): number;
        get packedLevels(): number;
    }
    export class $DepthFramebuffer {
        clear(): void;
        clear(depth: number): void;
        resize(width: number, height: number): boolean;
        free(): void;
        bind(): void;
        getFormat(): number;
        getDepthTex(): $GlTexture;
        clearStencil(to: number): void;
        getDepthAttachmentType(): number;
        framebuffer: $GlFramebuffer;
        constructor();
        constructor(depthType: number);
        get format(): number;
        get depthTex(): $GlTexture;
        get depthAttachmentType(): number;
    }
}
