import { $AnimatedTextureDuck, $IPotentiallyInvisibleSpriteContents } from "@package/com/railwayteam/railways/mixin_interfaces";
import { $SpriteContentsAnimatedTextureAccessor, $SpriteContentsTickerAccessor as $SpriteContentsTickerAccessor$1, $SpriteContentsAccessor as $SpriteContentsAccessor$2, $TextureAtlasAccessor as $TextureAtlasAccessor$2, $SimpleTextureAccessor, $SpriteContentsFrameInfoAccessor as $SpriteContentsFrameInfoAccessor$2 } from "@package/net/irisshaders/iris/mixin/texture";
import { $SpriteContentsExtension as $SpriteContentsExtension$5, $TextureAtlasSpriteExtension } from "@package/net/caffeinemc/mods/sodium/client/render/chunk/compile/pipeline";
import { $SpriteContentsAccessor as $SpriteContentsAccessor$1, $TextureAtlasAccessor } from "@package/games/enchanted/blockplaceparticles/mixin/accessor";
import { $TextureMetadataSection } from "@package/net/minecraft/client/resources/metadata/texture";
import { $FrameSize_ } from "@package/net/minecraft/client/resources/metadata/animation";
import { $Executor_, $CompletableFuture } from "@package/java/util/concurrent";
import { $SpriteContentsExt } from "@package/com/moulberry/axiom/hooks";
import { $IdentifiableResourceReloadListener } from "@package/net/fabricmc/fabric/api/resource";
import { $CallbackInfo, $CallbackInfoReturnable } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $SpriteContentsFrameInfoAccessor, $AnimatedTextureAccessor } from "@package/net/caffeinemc/mods/sodium/mixin/features/textures/animations/tracking";
import { $ResourceManager, $ResourceMetadata_, $PreparableReloadListener$PreparationBarrier_, $PreparableReloadListener, $ResourceMetadata } from "@package/net/minecraft/server/packs/resources";
import { $Map, $Set, $List, $Map_, $Collection_, $List_, $Collection } from "@package/java/util";
import { $SpriteContentsInvoker } from "@package/net/caffeinemc/mods/sodium/mixin/features/textures";
import { $ResourceTextureAtlasAccessor } from "@package/foundry/veil/mixin/resource/accessor";
import { $SpriteResourceLoader, $SpriteResourceLoader_ } from "@package/net/minecraft/client/renderer/texture/atlas";
import { $TextureType } from "@package/com/supermartijn642/fusion/api/texture";
import { $MetadataSectionSerializer } from "@package/net/minecraft/server/packs/metadata";
import { $Function_ } from "@package/java/util/function";
import { $Operation_ } from "@package/com/llamalad7/mixinextras/injector/wrapoperation";
import { $Path_, $Path } from "@package/java/nio/file";
import { $SpriteExtension } from "@package/me/pepperbell/continuity/client/mixinterface";
import { $PBRAtlasHolder, $PBRSpriteHolder, $SpriteContentsExtension, $TextureAtlasExtension as $TextureAtlasExtension$1 } from "@package/net/irisshaders/iris/pbr/texture";
import { $SpriteContentsTickerAccessor, $SpriteContentsAccessor, $SpriteContentsAnimatedTextureAccessor as $SpriteContentsAnimatedTextureAccessor$1, $SpriteContentsFrameInfoAccessor as $SpriteContentsFrameInfoAccessor$1 } from "@package/net/caffeinemc/mods/sodium/mixin/features/textures/animations/upload";
import { $RuntimeException, $Record, $AutoCloseable, $Runnable_ } from "@package/java/lang";
import { $File_, $File, $IOException, $Closeable } from "@package/java/io";
import { $SpriteContentsExtension as $SpriteContentsExtension$3 } from "@package/net/irisshaders/iris/pbr";
import { $TextureAtlasSpriteExtension as $TextureAtlasSpriteExtension$1, $SpriteContentsExtension as $SpriteContentsExtension$4 } from "@package/com/supermartijn642/fusion/extensions";
import { $Logger } from "@package/org/slf4j";
import { $ProfilerFiller } from "@package/net/minecraft/util/profiling";
import { $HttpTextureAccessor } from "@package/dev/tr7zw/skinlayers/accessor";
import { $IMixinDynamicTexture } from "@package/de/keksuccino/konkrete/mixin/mixins/client";
import { $TextureAtlasExtension, $TextureManagerExtension, $AbstractTextureExtension } from "@package/foundry/veil/ext";
import { $NativeImage } from "@package/com/mojang/blaze3d/platform";
import { $SpriteFinderImpl$SpriteFinderAccess, $SpriteFinderImpl } from "@package/net/fabricmc/fabric/impl/renderer";
import { $IntStream } from "@package/java/util/stream";
import { $IExtendedSimpleTexture } from "@package/io/redspace/ironsspellbooks/render";
import { $TickerExtension, $SpriteContentsExtension as $SpriteContentsExtension$2 } from "@package/dev/simulated_team/simulated/mixin_interface";
import { $ResourceLocation, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $VertexConsumer } from "@package/com/mojang/blaze3d/vertex";
import { $SpriteContentsExtension as $SpriteContentsExtension$1 } from "@package/net/caffeinemc/mods/sodium/client/render/texture";
import { $TextureAtlasAccessor as $TextureAtlasAccessor$1 } from "@package/net/caffeinemc/mods/sodium/mixin/core/render/texture";
import { $Pair } from "@package/com/supermartijn642/fusion/api/util";
export * as atlas from "@package/net/minecraft/client/renderer/texture/atlas";

declare module "@package/net/minecraft/client/renderer/texture" {
    export class $StitcherException extends $RuntimeException {
        getAllSprites(): $Collection<$Stitcher$Entry>;
        constructor(arg0: $Stitcher$Entry, arg1: $Collection_<$Stitcher$Entry>);
        get allSprites(): $Collection<$Stitcher$Entry>;
    }
    export class $Stitcher<T extends $Stitcher$Entry> {
        getWidth(): number;
        getHeight(): number;
        gatherSprites(arg0: $Stitcher$SpriteLoader_<T>): void;
        stitch(): void;
        registerSprite(arg0: T): void;
        static smallestFittingMinTexel(arg0: number, arg1: number): number;
        constructor(arg0: number, arg1: number, arg2: number);
        get width(): number;
        get height(): number;
    }
    export class $SpriteTicker {
    }
    export interface $SpriteTicker extends $AutoCloseable {
        close(): void;
        tickAndUpload(arg0: number, arg1: number): void;
    }
    export class $AbstractTexture implements $AutoCloseable, $AbstractTextureExtension {
        reset(arg0: $TextureManager, arg1: $ResourceManager, arg2: $ResourceLocation_, arg3: $Executor_): void;
        load(arg0: $ResourceManager): void;
        getId(): number;
        close(): void;
        bind(): void;
        setFilter(arg0: boolean, arg1: boolean): void;
        handler$bhn000$veil$bind(arg0: $CallbackInfo): void;
        restoreLastBlurMipmap(): void;
        handler$bhn000$veil$setFilterDSA(arg0: boolean, arg1: boolean, arg2: $CallbackInfo, arg3: number, arg4: number): void;
        setBlurMipmap(arg0: boolean, arg1: boolean): void;
        releaseId(): void;
        getTextureTarget(): number;
        static NOT_ASSIGNED: number;
        mipmap: boolean;
        blur: boolean;
        id: number;
        constructor();
        get textureTarget(): number;
    }
    export class $OverlayTexture implements $AutoCloseable {
        static v(arg0: boolean): number;
        close(): void;
        static u(arg0: number): number;
        static pack(arg0: number, arg1: boolean): number;
        static pack(arg0: number, arg1: number): number;
        setupOverlayColor(): void;
        teardownOverlayColor(): void;
        static NO_WHITE_U: number;
        static WHITE_OVERLAY_V: number;
        static NO_OVERLAY: number;
        static RED_OVERLAY_V: number;
        constructor();
    }
    export class $Dumpable {
    }
    export interface $Dumpable {
        dumpContents(arg0: $ResourceLocation_, arg1: $Path_): void;
    }
    /**
     * Values that may be interpreted as {@link $Dumpable}.
     */
    export type $Dumpable_ = ((arg0: $ResourceLocation, arg1: $Path) => void);
    export class $HttpTexture extends $SimpleTexture implements $HttpTextureAccessor {
        getImage(): $NativeImage;
        processLegacySkin(arg0: $NativeImage): $NativeImage;
        static NOT_ASSIGNED: number;
        file: $File;
        mipmap: boolean;
        blur: boolean;
        static LOGGER: $Logger;
        location: $ResourceLocation;
        id: number;
        constructor(arg0: $File_, arg1: string, arg2: $ResourceLocation_, arg3: boolean, arg4: $Runnable_);
        get image(): $NativeImage;
    }
    export class $SpriteContents$InterpolationData implements $AutoCloseable {
        close(): void;
        handler$djk000$sodium$assignParent(arg0: $SpriteContents, arg1: $CallbackInfo): void;
        uploadInterpolatedFrame(arg0: number, arg1: number, arg2: $SpriteContents$Ticker): void;
        this$0: $SpriteContents;
        constructor(arg0: $SpriteContents);
    }
    export class $SpriteLoader$Preparations extends $Record {
        regions(): $Map<$ResourceLocation, $TextureAtlasSprite>;
        height(): number;
        width(): number;
        missing(): $TextureAtlasSprite;
        mipLevel(): number;
        readyForUpload(): $CompletableFuture<void>;
        waitForUpload(): $CompletableFuture<$SpriteLoader$Preparations>;
        constructor(width: number, height: number, mipLevel: number, missing: $TextureAtlasSprite, regions: $Map_<$ResourceLocation_, $TextureAtlasSprite>, readyForUpload: $CompletableFuture<void>);
    }
    /**
     * Values that may be interpreted as {@link $SpriteLoader$Preparations}.
     */
    export type $SpriteLoader$Preparations_ = { width?: number, missing?: $TextureAtlasSprite, height?: number, regions?: $Map_<$ResourceLocation_, $TextureAtlasSprite>, mipLevel?: number, readyForUpload?: $CompletableFuture<void>,  } | [width?: number, missing?: $TextureAtlasSprite, height?: number, regions?: $Map_<$ResourceLocation_, $TextureAtlasSprite>, mipLevel?: number, readyForUpload?: $CompletableFuture<void>, ];
    export class $Tickable {
    }
    export interface $Tickable {
        tick(): void;
    }
    /**
     * Values that may be interpreted as {@link $Tickable}.
     */
    export type $Tickable_ = (() => void);
    export class $Stitcher$Holder<T extends $Stitcher$Entry> extends $Record {
        entry(): T;
        height(): number;
        width(): number;
        constructor(arg0: T, arg1: number);
        constructor(entry: T, width: number, height: number);
    }
    /**
     * Values that may be interpreted as {@link $Stitcher$Holder}.
     */
    export type $Stitcher$Holder_<T> = { entry?: $Stitcher$Entry, width?: number, height?: number,  } | [entry?: $Stitcher$Entry, width?: number, height?: number, ];
    export class $SpriteLoader {
        static create(arg0: $TextureAtlas): $SpriteLoader;
        static runSpriteSuppliers(arg0: $SpriteResourceLoader_, arg1: $List_<$Function_<$SpriteResourceLoader, $SpriteContents>>, arg2: $Executor_): $CompletableFuture<$List<$SpriteContents>>;
        loadAndStitch(arg0: $ResourceManager, arg1: $ResourceLocation_, arg2: number, arg3: $Executor_): $CompletableFuture<$SpriteLoader$Preparations>;
        loadAndStitch(arg0: $ResourceManager, arg1: $ResourceLocation_, arg2: number, arg3: $Executor_, arg4: $Collection_<$MetadataSectionSerializer<never>>): $CompletableFuture<$SpriteLoader$Preparations>;
        stitch(arg0: $List_<$SpriteContents>, arg1: number, arg2: $Executor_): $SpriteLoader$Preparations;
        handler$hbi000$particlerain$stitch(arg0: $List_<any>, arg1: number, arg2: $Executor_, arg3: $CallbackInfoReturnable<any>): void;
        static DEFAULT_METADATA_SECTIONS: $Set<$MetadataSectionSerializer<never>>;
        spriteContentsList: $List<any>;
        constructor(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number);
    }
    export class $Stitcher$SpriteLoader<T extends $Stitcher$Entry> {
    }
    export interface $Stitcher$SpriteLoader<T extends $Stitcher$Entry> {
        load(arg0: T, arg1: number, arg2: number): void;
    }
    /**
     * Values that may be interpreted as {@link $Stitcher$SpriteLoader}.
     */
    export type $Stitcher$SpriteLoader_<T> = ((arg0: T, arg1: number, arg2: number) => void);
    export class $MissingTextureAtlasSprite {
        static getLocation(): $ResourceLocation;
        static create(): $SpriteContents;
        static getTexture(): $DynamicTexture;
        constructor();
        static get location(): $ResourceLocation;
        static get texture(): $DynamicTexture;
    }
    export class $SpriteContents$FrameInfo implements $SpriteContentsFrameInfoAccessor$2, $SpriteContentsFrameInfoAccessor, $SpriteContentsFrameInfoAccessor$1 {
        getIndex(): number;
        getTime(): number;
        index: number;
        time: number;
        constructor(arg0: number, arg1: number);
    }
    export class $Stitcher$Entry {
    }
    export interface $Stitcher$Entry {
        name(): $ResourceLocation;
        height(): number;
        width(): number;
    }
    export class $PreloadedTexture extends $SimpleTexture {
        getFuture(): $CompletableFuture<void>;
        static NOT_ASSIGNED: number;
        mipmap: boolean;
        blur: boolean;
        static LOGGER: $Logger;
        location: $ResourceLocation;
        id: number;
        constructor(arg0: $ResourceManager, arg1: $ResourceLocation_, arg2: $Executor_);
        get future(): $CompletableFuture<void>;
    }
    export class $SpriteContents$Ticker implements $SpriteTicker, $SpriteContentsTickerAccessor$1, $SpriteContentsTickerAccessor, $TickerExtension {
        close(): void;
        handler$djj000$sodium$assignParent(arg0: $SpriteContents, arg1: $SpriteContents$AnimatedTexture, arg2: $SpriteContents$InterpolationData, arg3: $CallbackInfo): void;
        tickAndUpload(arg0: number, arg1: number): void;
        simulated$isPlaying(): boolean;
        simulated$setPlaying(arg0: boolean): void;
        getFrameIndex(): number;
        setFrame(arg0: number): void;
        getFrame(): number;
        setSubFrame(arg0: number): void;
        getAnimationInfo(): $SpriteContents$AnimatedTexture;
        getFrameTicks(): number;
        getSubFrame(): number;
        subFrame: number;
        animationInfo: $SpriteContents$AnimatedTexture;
        frame: number;
        constructor(arg0: $SpriteContents, arg1: $SpriteContents$AnimatedTexture, arg2: $SpriteContents$InterpolationData);
        get frameIndex(): number;
        get frameTicks(): number;
    }
    export class $SpriteContents implements $Stitcher$Entry, $AutoCloseable, $SpriteContentsExtension$3, $SpriteContentsAccessor$2, $SpriteContentsExtension, $SpriteContentsAccessor$1, $SpriteContentsExtension$4, $SpriteContentsInvoker, $SpriteContentsExtension$1, $SpriteContentsAccessor, $SpriteContentsExtension$5, $SpriteContentsExtension$2, $IPotentiallyInvisibleSpriteContents, $SpriteContentsExt {
        name(): $ResourceLocation;
        close(): void;
        height(): number;
        width(): number;
        getFrameCount(): number;
        metadata(): $ResourceMetadata;
        isTransparent(arg0: number, arg1: number, arg2: number): boolean;
        sodium$isActive(): boolean;
        increaseMipLevel(arg0: number): void;
        sodium$setActive(arg0: boolean): void;
        railways$isVisible(): boolean;
        getCreatedTicker(): $SpriteContents$Ticker;
        createTicker(): $SpriteTicker;
        getUniqueFrames(): $IntStream;
        axiom$setOpacity(opacity: number, x: number, y: number): void;
        getPBRHolder(): $PBRSpriteHolder;
        uploadFirstFrame(arg0: number, arg1: number): void;
        getOrCreatePBRHolder(): $PBRSpriteHolder;
        upload(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $NativeImage[]): void;
        simulated$setTicker(arg0: $SpriteContents$Ticker): void;
        railways$uploadFrame(arg0: boolean): void;
        clearFusionTextureMetadata(): void;
        sodium$hasAnimation(): boolean;
        fusionTextureMetadata(): $Pair<any, any>;
        simulated$getTicker(): $SpriteContents$Ticker;
        getOriginalImage(): $NativeImage;
        sodium$hasTransparentPixels(): boolean;
        sodium$hasTranslucentPixels(): boolean;
        railways$shouldDoInvisibility(): boolean;
        getAnimatedTexture(): $SpriteContents$AnimatedTexture;
        invokeUpload(arg0: number, arg1: number, arg2: number, arg3: number, arg4: $NativeImage[]): void;
        block_place_particle$getOriginalImage(): $NativeImage;
        getImages(): $NativeImage[];
        animatedTexture: $SpriteContents$AnimatedTexture;
        byMipLevel: $NativeImage[];
        originalImage: $NativeImage;
        constructor(arg0: $ResourceLocation_, arg1: $FrameSize_, arg2: $NativeImage, arg3: $ResourceMetadata_);
        get frameCount(): number;
        get createdTicker(): $SpriteContents$Ticker;
        get uniqueFrames(): $IntStream;
        get PBRHolder(): $PBRSpriteHolder;
        get orCreatePBRHolder(): $PBRSpriteHolder;
        get images(): $NativeImage[];
    }
    export class $DynamicTexture extends $AbstractTexture implements $Dumpable, $IMixinDynamicTexture {
        getPixels(): $NativeImage;
        setPixels(arg0: $NativeImage): void;
        wrapOperation$jdb000$moonlight$forceMipMap(arg0: $NativeImage, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: $Operation_<any>): void;
        wrapOperation$jdb000$moonlight$forceMipMap(arg0: number, arg1: number, arg2: number, arg3: $Operation_<any>): void;
        dumpContents(arg0: $ResourceLocation_, arg1: $Path_): void;
        upload(): void;
        getPixelsKonkrete(): $NativeImage;
        setPixelsKonkrete(arg0: $NativeImage): void;
        static NOT_ASSIGNED: number;
        mipmap: boolean;
        blur: boolean;
        id: number;
        constructor(arg0: $NativeImage);
        constructor(arg0: number, arg1: number, arg2: boolean);
    }
    export class $SpriteContents$AnimatedTexture implements $SpriteContentsAnimatedTextureAccessor, $AnimatedTextureAccessor, $SpriteContentsAnimatedTextureAccessor$1, $AnimatedTextureDuck {
        uploadFrame(arg0: number, arg1: number, arg2: number): void;
        createTicker(): $SpriteTicker;
        getUniqueFrames(): $IntStream;
        uploadFirstFrame(arg0: number, arg1: number): void;
        railways$uploadWithVisibility(): void;
        getFrameY(arg0: number): number;
        getFrameX(arg0: number): number;
        getFrames(): $List<$SpriteContents$FrameInfo>;
        invokeUploadFrame(arg0: number, arg1: number, arg2: number): void;
        getFrameRowSize(): number;
        frames: $List<$SpriteContents$FrameInfo>;
        this$0: $SpriteContents;
        get uniqueFrames(): $IntStream;
        get frameRowSize(): number;
    }
    export class $TextureAtlas extends $AbstractTexture implements $Dumpable, $Tickable, $TextureAtlasAccessor$2, $TextureAtlasExtension$1, $ResourceTextureAtlasAccessor, $TextureAtlasExtension, $TextureAtlasAccessor, $TextureAtlasAccessor$1, $SpriteFinderImpl$SpriteFinderAccess {
        location(): $ResourceLocation;
        redirect$zzd000$sodium_extra$sodiumExtra$tickAnimatedSprites(arg0: $TextureAtlasSprite): $TextureAtlasSprite$Ticker;
        tick(): void;
        handler$kfg001$axiom$cycleAnimationFrames(ci: $CallbackInfo): void;
        veil$hasTexture(arg0: $ResourceLocation_): boolean;
        getPBRHolder(): $PBRAtlasHolder;
        clearTextureData(): void;
        updateFilter(arg0: $SpriteLoader$Preparations_): void;
        getTextures(): $Map<$ResourceLocation, $TextureAtlasSprite>;
        dumpContents(arg0: $ResourceLocation_, arg1: $Path_): void;
        getOrCreatePBRHolder(): $PBRAtlasHolder;
        fabric_spriteFinder(): $SpriteFinderImpl;
        maxSupportedTextureSize(): number;
        cycleAnimationFrames(): void;
        upload(arg0: $SpriteLoader$Preparations_): void;
        getSprite(arg0: $ResourceLocation_): $TextureAtlasSprite;
        getWidth(): number;
        getHeight(): number;
        callGetHeight(): number;
        callGetWidth(): number;
        getMipLevel(): number;
        getTexturesByName(): $Map<$ResourceLocation, $TextureAtlasSprite>;
        block_place_particle$getHeight(): number;
        block_place_particle$getWidth(): number;
        static NOT_ASSIGNED: number;
        /**
         * @deprecated
         */
        static LOCATION_BLOCKS: $ResourceLocation;
        mipmap: boolean;
        /**
         * @deprecated
         */
        static LOCATION_PARTICLES: $ResourceLocation;
        texturesByName: $Map<$ResourceLocation, $TextureAtlasSprite>;
        blur: boolean;
        mipLevel: number;
        id: number;
        constructor(arg0: $ResourceLocation_);
        get PBRHolder(): $PBRAtlasHolder;
        get textures(): $Map<$ResourceLocation, $TextureAtlasSprite>;
        get orCreatePBRHolder(): $PBRAtlasHolder;
        get width(): number;
        get height(): number;
    }
    export class $Stitcher$Region<T extends $Stitcher$Entry> {
        walk(arg0: $Stitcher$SpriteLoader_<T>): void;
        add(arg0: $Stitcher$Holder_<T>): boolean;
        getY(): number;
        getX(): number;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number);
        get y(): number;
        get x(): number;
    }
    export class $SimpleTexture extends $AbstractTexture implements $SimpleTextureAccessor, $IExtendedSimpleTexture {
        irons_spellbooks$isRectangular(): boolean;
        getTextureImage(arg0: $ResourceManager): $SimpleTexture$TextureImage;
        handler$jhm000$irons_spellbooks$captureImageData(arg0: $NativeImage, arg1: boolean, arg2: boolean, arg3: $CallbackInfo): void;
        getLocation(): $ResourceLocation;
        static NOT_ASSIGNED: number;
        mipmap: boolean;
        blur: boolean;
        static LOGGER: $Logger;
        location: $ResourceLocation;
        id: number;
        constructor(arg0: $ResourceLocation_);
    }
    export class $TextureManager implements $PreparableReloadListener, $Tickable, $AutoCloseable, $TextureManagerExtension, $IdentifiableResourceReloadListener {
        register(arg0: string, arg1: $DynamicTexture): $ResourceLocation;
        register(arg0: $ResourceLocation_, arg1: $AbstractTexture): void;
        close(): void;
        release(arg0: $ResourceLocation_): void;
        reload(arg0: $PreparableReloadListener$PreparationBarrier_, arg1: $ResourceManager, arg2: $ProfilerFiller, arg3: $ProfilerFiller, arg4: $Executor_, arg5: $Executor_): $CompletableFuture<void>;
        getTexture(arg0: $ResourceLocation_): $AbstractTexture;
        getTexture(arg0: $ResourceLocation_, arg1: $AbstractTexture): $AbstractTexture;
        tick(): void;
        getFabricId(): $ResourceLocation;
        preload(arg0: $ResourceLocation_, arg1: $Executor_): $CompletableFuture<void>;
        getFabricDependencies(): $Collection<any>;
        bindForSetup(arg0: $ResourceLocation_): void;
        dumpAllSheets(arg0: $Path_): void;
        veil$registerPreloadedTexture(arg0: $ResourceLocation_, arg1: $AbstractTexture, arg2: $Executor_): $CompletableFuture<any>;
        modify$bik000$veil$wrap(arg0: $AbstractTexture, arg1: $ResourceLocation_): $AbstractTexture;
        handler$bhd000$veil$applyLabel(arg0: $ResourceLocation_, arg1: $AbstractTexture, arg2: $CallbackInfo): void;
        getName(): string;
        byPath: $Map<$ResourceLocation, $AbstractTexture>;
        static INTENTIONAL_MISSING_TEXTURE: $ResourceLocation;
        constructor(arg0: $ResourceManager);
        get fabricId(): $ResourceLocation;
        get fabricDependencies(): $Collection<any>;
        get name(): string;
    }
    export class $TextureAtlasSprite implements $TextureAtlasSpriteExtension$1, $TextureAtlasSpriteExtension, $SpriteExtension {
        wrap(arg0: $VertexConsumer): $VertexConsumer;
        contents(): $SpriteContents;
        getY(): number;
        uvShrinkRatio(): number;
        getFusionTextureType(): $TextureType<any>;
        setFusionTextureType(type: $TextureType<any>): void;
        createTicker(): $TextureAtlasSprite$Ticker;
        uploadFirstFrame(): void;
        atlasLocation(): $ResourceLocation;
        getPixelRGBA(arg0: number, arg1: number, arg2: number): number;
        getX(): number;
        getU0(): number;
        getU1(): number;
        getV1(): number;
        getV0(): number;
        getV(arg0: number): number;
        getU(arg0: number): number;
        sodium$hasUnknownImageContents(): boolean;
        continuity$setEmissiveSprite(sprite: $TextureAtlasSprite): void;
        continuity$getEmissiveSprite(): $TextureAtlasSprite;
        getVOffset(arg0: number): number;
        getUOffset(arg0: number): number;
        x: number;
        y: number;
        v0: number;
        u0: number;
        v1: number;
        u1: number;
        constructor(arg0: $ResourceLocation_, arg1: $SpriteContents, arg2: number, arg3: number, arg4: number, arg5: number);
    }
    export class $SimpleTexture$TextureImage implements $Closeable {
        static load(arg0: $ResourceManager, arg1: $ResourceLocation_): $SimpleTexture$TextureImage;
        close(): void;
        getImage(): $NativeImage;
        getTextureMetadata(): $TextureMetadataSection;
        throwIfError(): void;
        constructor(arg0: $IOException);
        constructor(arg0: $TextureMetadataSection, arg1: $NativeImage);
        get image(): $NativeImage;
        get textureMetadata(): $TextureMetadataSection;
    }
    export class $MipmapGenerator {
        static generateMipLevels(arg0: $NativeImage[], arg1: number): $NativeImage[];
        static alphaBlend(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): number;
    }
    export class $TextureAtlasSprite$Ticker {
    }
    export interface $TextureAtlasSprite$Ticker extends $AutoCloseable {
        close(): void;
        tickAndUpload(): void;
    }
}
