import { world, system } from "@minecraft/server";

const KATANA_ID = "realistic_katana:katana";
const EFFECT_DURATION = 35;

world.afterEvents.entityHitEntity.subscribe((event) => {
  const attacker = event.damagingEntity;
  const target = event.hitEntity;

  if (!attacker || attacker.typeId !== "minecraft:player" || !target) {
    return;
  }

  const heldItem = attacker.getComponent("minecraft:inventory")?.container?.getItem(attacker.selectedSlotIndex);
  if (!heldItem || heldItem.typeId !== KATANA_ID) {
    return;
  }

  system.run(() => {
    if (!target.isValid) {
      return;
    }

    target.addEffect("minecraft:slowness", EFFECT_DURATION, {
      amplifier: 0,
      showParticles: true
    });
    target.addEffect("minecraft:weakness", EFFECT_DURATION, {
      amplifier: 0,
      showParticles: true
    });

    const dimension = target.dimension;
    dimension.spawnParticle("minecraft:critical_hit_emitter", target.location);
    dimension.playSound("random.orb", target.location, {
      volume: 0.7,
      pitch: 1.45
    });
  });
});
