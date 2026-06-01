import { $AnimationMetadataSection } from "@package/net/minecraft/client/resources/metadata/animation";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $TextureAtlasSprite, $TextureAtlas } from "@package/net/minecraft/client/renderer/texture";
import { $NativeImage } from "@package/com/mojang/blaze3d/platform";
import { $Pair, $Serializer } from "@package/com/supermartijn642/fusion/api/util";

declare module "@package/com/supermartijn642/fusion/api/texture" {
    export class $SpritePreparationContext {
    }
    export interface $SpritePreparationContext {
        getIdentifier(): $ResourceLocation;
        getAnimationMetadata(): $AnimationMetadataSection;
        getOriginalFrameSize(): $Pair<number, number>;
        getOriginalFrameWith(): number;
        getOriginalFrameHeight(): number;
        getTextureWidth(): number;
        getTextureHeight(): number;
        get identifier(): $ResourceLocation;
        get animationMetadata(): $AnimationMetadataSection;
        get originalFrameSize(): $Pair<number, number>;
        get originalFrameWith(): number;
        get originalFrameHeight(): number;
        get textureWidth(): number;
        get textureHeight(): number;
    }
    export class $SpriteCreationContext {
    }
    export interface $SpriteCreationContext {
        createOriginalSprite(): $TextureAtlasSprite;
        getTextureIdentifier(): $ResourceLocation;
        getAtlas(): $TextureAtlas;
        getAtlasWidth(): number;
        getAtlasHeight(): number;
        getSpritePositionX(): number;
        getSpritePositionY(): number;
        getTextureWidth(): number;
        getTextureHeight(): number;
        getTextureBuffers(): $NativeImage[];
        getSpriteWidth(): number;
        getMipmapLevels(): number;
        getSpriteHeight(): number;
        get textureIdentifier(): $ResourceLocation;
        get atlas(): $TextureAtlas;
        get atlasWidth(): number;
        get atlasHeight(): number;
        get spritePositionX(): number;
        get spritePositionY(): number;
        get textureWidth(): number;
        get textureHeight(): number;
        get textureBuffers(): $NativeImage[];
        get spriteWidth(): number;
        get mipmapLevels(): number;
        get spriteHeight(): number;
    }
    export class $TextureType<T> {
    }
    export interface $TextureType<T> extends $Serializer<T> {
        getFrameSize(context: $SpritePreparationContext, data: T): $Pair<number, number>;
        createSprite(context: $SpriteCreationContext, data: T): $TextureAtlasSprite;
    }
}
