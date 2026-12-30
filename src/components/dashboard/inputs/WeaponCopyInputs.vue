<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue';
import { NFormItem, NInputNumber } from 'naive-ui';
import { LEVELS_BY_ASCENSION } from '../../../store/calculators';
import { validateWeaponCopy } from '../../../validation';
import { WeaponCopy } from '../../../types';

const props = defineProps<{ copy: WeaponCopy }>();

const minLevel = ref(1);
const maxLevel = ref(90);
watchEffect(() => {
	const ascensionLevels = LEVELS_BY_ASCENSION[props.copy.ascension || 0];
	minLevel.value = ascensionLevels[0];
	maxLevel.value = ascensionLevels[ascensionLevels.length - 1];
});

const maxAscension = computed(() => props.copy.copy_of.rarity < 3 ? 4 : 6);
const validation = computed(() => validateWeaponCopy(props.copy));
</script>

<template>
	<n-form-item
		label="Level"
		path="level"
		:validation-status="validation.errors.level ? 'error' : undefined"
		:feedback="validation.errors.level"
	>
		<n-input-number style="width: 100%;" v-model:value="copy.level" :min="minLevel" :max="maxLevel"></n-input-number>
	</n-form-item>
	<n-form-item
		label="Ascension"
		path="ascension"
		:validation-status="validation.errors.ascension ? 'error' : undefined"
		:feedback="validation.errors.ascension"
	>
		<n-input-number style="width: 100%;" v-model:value="copy.ascension" :min="0" :max="maxAscension"></n-input-number>
	</n-form-item>
	<n-form-item
		label="Refinement"
		path="refinement"
		:validation-status="validation.errors.refinement ? 'error' : undefined"
		:feedback="validation.errors.refinement"
	>
		<n-input-number style="width: 100%;" v-model:value="copy.refinement" :min="1" :max="5"></n-input-number>
	</n-form-item>
</template>
