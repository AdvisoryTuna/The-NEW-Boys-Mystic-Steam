import { $SmartAnimalBase } from "@package/travelers/server/animal/entity";
import { $ItemLike, $ItemLike_ } from "@package/net/minecraft/world/level";
import { $Function_, $Supplier } from "@package/java/util/function";
import { $ItemStack, $Item } from "@package/net/minecraft/world/item";
import { $TravelersAnimal } from "@package/travelers/server/animal";
import { $EntityBaseProperties, $EntityAttributeProperties } from "@package/travelers/server/animal/obj/attributes";
import { $HashMap, $Set } from "@package/java/util";
import { $DropObject, $DropObject_ } from "@package/travelers/server/animal/obj/misc";
export * as animation from "@package/travelers/server/animal/obj/animation";
export * as misc from "@package/travelers/server/animal/obj/misc";
export * as attributes from "@package/travelers/server/animal/obj/attributes";

declare module "@package/travelers/server/animal/obj" {
    export class $TravelersAnimalAttributes<T extends $SmartAnimalBase> {
        getModId(): string;
        getAnimalName(): string;
        getEntityAttributeProperties(): $EntityAttributeProperties<T>;
        setEntityAttributeProperties(arg0: $Function_<$EntityAttributeProperties<T>, $EntityAttributeProperties<T>>): $TravelersAnimalAttributes<T>;
        setEntityBaseProperties(arg0: $Function_<$EntityBaseProperties<T>, $EntityBaseProperties<T>>): $TravelersAnimalAttributes<T>;
        getEntityBaseProperties(): $EntityBaseProperties<T>;
        constructor(arg0: string, arg1: string);
        get modId(): string;
        get animalName(): string;
    }
    export class $TravelersItemInterface<T extends $SmartAnimalBase> {
    }
    export interface $TravelersItemInterface<T extends $SmartAnimalBase> {
        init(arg0: $TravelersAnimalAttributes<T>, arg1: $TravelersAnimal<T>): void;
        initDrops(arg0: $TravelersItemInterface<T>, arg1: $HashMap<$ItemLike_, $DropObject_>): $HashMap<$ItemLike, $DropObject>;
        spawnEggs(): $Set<$Supplier<$Item>>;
        getPickItem(arg0: $SmartAnimalBase): $ItemStack;
        getBucketItem(): $ItemStack;
        initSpawnEgg(arg0: $TravelersAnimalAttributes<never>, arg1: $TravelersAnimal<never>): void;
        get bucketItem(): $ItemStack;
    }
    export class $TravelersMoveAnalysis {
        update(): void;
        getCount(): number;
        getIndex(): number;
        getSpeedHistory(): number[];
        getSmoothing(): number;
        getStableCounter(): number;
        isMoving(): boolean;
        getAnimal(): $SmartAnimalBase;
        getLastX(): number;
        getLastZ(): number;
        constructor(arg0: $SmartAnimalBase, arg1: number);
        get count(): number;
        get index(): number;
        get speedHistory(): number[];
        get smoothing(): number;
        get stableCounter(): number;
        get moving(): boolean;
        get animal(): $SmartAnimalBase;
        get lastX(): number;
        get lastZ(): number;
    }
    export class $IAnimalHolder {
    }
    export interface $IAnimalHolder {
        getAnimal(): $TravelersAnimal<never>;
        get animal(): $TravelersAnimal<never>;
    }
    /**
     * Values that may be interpreted as {@link $IAnimalHolder}.
     */
    export type $IAnimalHolder_ = (() => $TravelersAnimal<never>);
}
