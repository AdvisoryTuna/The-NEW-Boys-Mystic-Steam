import { $Fluid_, $Fluid } from "@package/net/minecraft/world/level/material";
import { $NativeImage } from "@package/com/mojang/blaze3d/platform";

declare module "@package/games/enchanted/blockplaceparticles/mixin/accessor" {
    export class $TextureAtlasAccessor {
    }
    export interface $TextureAtlasAccessor {
        block_place_particle$getHeight(): number;
        block_place_particle$getWidth(): number;
    }
    export class $SpriteContentsAccessor {
    }
    export interface $SpriteContentsAccessor {
        block_place_particle$getOriginalImage(): $NativeImage;
    }
    /**
     * Values that may be interpreted as {@link $SpriteContentsAccessor}.
     */
    export type $SpriteContentsAccessor_ = (() => $NativeImage);
    export class $BucketItemAccessor {
    }
    export interface $BucketItemAccessor {
        block_place_particle$getContent(): $Fluid;
    }
    /**
     * Values that may be interpreted as {@link $BucketItemAccessor}.
     */
    export type $BucketItemAccessor_ = (() => $Fluid_);
}
