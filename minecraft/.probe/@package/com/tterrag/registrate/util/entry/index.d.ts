import { $Level_, $BlockGetter } from "@package/net/minecraft/world/level";
import { $DeferredHolder } from "@package/net/neoforged/neoforge/registries";
import { $Predicate_ } from "@package/java/util/function";
import { $BlockPos_, $Registry } from "@package/net/minecraft/core";
import { $AbstractRegistrate } from "@package/com/tterrag/registrate";
import { $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $ResourceKey_ } from "@package/net/minecraft/resources";
import { $EntityType, $EntityType_, $Entity } from "@package/net/minecraft/world/entity";
import { $NonNullSupplier } from "@package/com/tterrag/registrate/util/nullness";
import { $BlockEntityType_, $BlockEntityType, $BlockEntity } from "@package/net/minecraft/world/level/block/entity";

declare module "@package/com/tterrag/registrate/util/entry" {
    export class $EntityEntry<T extends $Entity> extends $RegistryEntry<$EntityType<never>, $EntityType<T>> {
        static cast<T extends $Entity>(arg0: $RegistryEntry<$EntityType_<never>, $EntityType_<T>>): $EntityEntry<T>;
        create(arg0: $Level_): $EntityType<T>;
        is(arg0: $Entity): boolean;
        constructor(arg0: $AbstractRegistrate<never>, arg1: $DeferredHolder<$EntityType_<never>, $EntityType_<$EntityType_<T>>>);
    }
    export class $RegistryEntry<R, S extends R> extends $DeferredHolder<R, S> implements $NonNullSupplier<S> {
        filter(arg0: $Predicate_<R>): ($RegistryEntry<R, S>) | undefined;
        is<X>(arg0: X): boolean;
        getSibling<X, Y extends X>(arg0: $ResourceKey_<$Registry<X>>): $RegistryEntry<X, Y>;
        getSibling<X, Y extends X>(arg0: $Registry<X>): $RegistryEntry<X, Y>;
        lazy(): $NonNullSupplier<S>;
        constructor(arg0: $AbstractRegistrate<never>, arg1: $DeferredHolder<R, S>);
    }
    export class $BlockEntityEntry<T extends $BlockEntity> extends $RegistryEntry<$BlockEntityType<never>, $BlockEntityType<T>> {
        get(arg0: $BlockGetter, arg1: $BlockPos_): ($BlockEntityType<T>) | undefined;
        static cast<T extends $BlockEntity>(arg0: $RegistryEntry<$BlockEntityType_<never>, $BlockEntityType_<T>>): $BlockEntityEntry<T>;
        create(arg0: $BlockPos_, arg1: $BlockState_): $BlockEntityType<T>;
        is(arg0: $BlockEntity): boolean;
        getNullable(arg0: $BlockGetter, arg1: $BlockPos_): $BlockEntityType<T>;
        constructor(arg0: $AbstractRegistrate<never>, arg1: $DeferredHolder<$BlockEntityType_<never>, $BlockEntityType_<$BlockEntityType_<T>>>);
    }
}
