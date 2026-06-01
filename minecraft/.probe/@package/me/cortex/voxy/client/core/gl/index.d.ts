import { $TrackedObject } from "@package/me/cortex/voxy/common/util";

declare module "@package/me/cortex/voxy/client/core/gl" {
    export class $GlBuffer extends $TrackedObject {
        name(name: string): $GlBuffer;
        size(): number;
        fill(data: number): $GlBuffer;
        static getCount(): number;
        zero(): $GlBuffer;
        zeroRange(offset: number, size: number): $GlBuffer;
        isSparse(): boolean;
        static getTotalSize(): number;
        static TRACK_OBJECT_ALLOCATION_STACKS: boolean;
        static TRACK_OBJECT_ALLOCATIONS: boolean;
        id: number;
        constructor(size: number, flags: number, zero: boolean);
        constructor(size: number, flags: number);
        constructor(size: number, zero: boolean);
        constructor(size: number);
        static get count(): number;
        get sparse(): boolean;
        static get totalSize(): number;
    }
    export class $GlFramebuffer extends $TrackedObject {
        name(name: string): $GlFramebuffer;
        bind(attachment: number, texture: $GlTexture, lvl: number): $GlFramebuffer;
        bind(attachment: number, texture: $GlTexture): $GlFramebuffer;
        bind(attachment: number, buffer: $GlRenderBuffer): $GlFramebuffer;
        verify(): $GlFramebuffer;
        setDrawBuffers(...buffers: number[]): $GlFramebuffer;
        static TRACK_OBJECT_ALLOCATION_STACKS: boolean;
        static TRACK_OBJECT_ALLOCATIONS: boolean;
        id: number;
        constructor();
        set drawBuffers(value: number[]);
    }
    export class $GlTexture extends $TrackedObject {
        name(name: string): $GlTexture;
        store(format: number, levels: number, width: number, height: number): $GlTexture;
        static getCount(): number;
        zero(): $GlTexture;
        getFormat(): number;
        getWidth(): number;
        getHeight(): number;
        createView(): $GlTexture;
        assertAllocated(): void;
        getLevels(): number;
        getPixelTransferFormat(): number;
        static getEstimatedTotalSize(): number;
        static TRACK_OBJECT_ALLOCATION_STACKS: boolean;
        static TRACK_OBJECT_ALLOCATIONS: boolean;
        id: number;
        constructor(type: number);
        constructor();
        static get count(): number;
        get format(): number;
        get width(): number;
        get height(): number;
        get levels(): number;
        get pixelTransferFormat(): number;
        static get estimatedTotalSize(): number;
    }
    export class $GlRenderBuffer extends $TrackedObject {
        static TRACK_OBJECT_ALLOCATION_STACKS: boolean;
        static TRACK_OBJECT_ALLOCATIONS: boolean;
        id: number;
        constructor(format: number, width: number, height: number);
    }
}
