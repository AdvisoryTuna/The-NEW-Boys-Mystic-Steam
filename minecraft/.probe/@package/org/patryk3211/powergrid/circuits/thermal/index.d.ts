import { $Consumer_ } from "@package/java/util/function";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $UUID_, $Collection_, $UUID } from "@package/java/util";
import { $Runnable_ } from "@package/java/lang";
import { $Vec3, $Vec3_ } from "@package/net/minecraft/world/phys";
import { $AbstractElectricWire } from "@package/org/patryk3211/powergrid/electricity/sim";

declare module "@package/org/patryk3211/powergrid/circuits/thermal" {
    export class $ThermalBuilder {
        build(): $ThermalUnit;
        setOverheatTemperature(overheatTemperature: number): $ThermalBuilder;
        withTemperatureCallback(temperatureCallback: $Consumer_<number>): $ThermalBuilder;
        addHeatSource(wire: $AbstractElectricWire): $ThermalBuilder;
        setMaxPower(power: number, temperature: number): $ThermalBuilder;
        setMaxCurrent(current: number, resistance: number, temperature: number): $ThermalBuilder;
        setDissipationFactor(dissipationFactor: number): $ThermalBuilder;
        setThermalMass(thermalMass: number): $ThermalBuilder;
        withOverheatCallback(overheatCallback: $Runnable_): $ThermalBuilder;
        constructor(componentUUID: $UUID_, index: number);
        set overheatTemperature(value: number);
        set dissipationFactor(value: number);
        set thermalMass(value: number);
    }
    export class $ThermalUnit {
        getKey(): string;
        write(nbt: $CompoundTag_): void;
        read(nbt: $CompoundTag_): void;
        getId(): $UUID;
        getPosition(): $Vec3;
        setTemperature(temperature: number): void;
        tick(dissipationMultiplier: number): void;
        getTemperature(): number;
        withPosition(position: $Vec3_): $ThermalUnit;
        hasOverheated(): boolean;
        getOverheatTemperature(): number;
        constructor(componentUUID: $UUID_, index: number, thermalMass: number, dissipationFactor: number, overheatTemperature: number, heatSources: $Collection_<$AbstractElectricWire>, temperatureCallback: $Consumer_<number>, overheatCallback: $Runnable_);
        get key(): string;
        get id(): $UUID;
        get position(): $Vec3;
        get overheatTemperature(): number;
    }
    export class $ThermalBuilder$IEmitter {
    }
    export interface $ThermalBuilder$IEmitter {
        builder(): $ThermalBuilder;
    }
    /**
     * Values that may be interpreted as {@link $ThermalBuilder$IEmitter}.
     */
    export type $ThermalBuilder$IEmitter_ = (() => $ThermalBuilder);
}
