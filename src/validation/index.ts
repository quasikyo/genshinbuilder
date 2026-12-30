import { CharacterCopy, WeaponCopy } from '../types';
import { LEVELS_BY_ASCENSION } from '../store/calculators';

export type CharacterCopyValidationErrors = Partial<
	Record<'level' | 'ascension' | 'constellations', string>
>;

export type WeaponCopyValidationErrors = Partial<
	Record<'level' | 'ascension' | 'refinement', string>
>;

export interface CopyValidation<TValidationErrors> {
	valid: boolean;
	errors: TValidationErrors;
}

function isValidInteger(value: number): boolean {
	return typeof value === 'number' && Number.isInteger(value);
}

function isWithinRange(value: number, min: number, max: number): boolean {
	return isValidInteger(value) && value >= min && value <= max;
}

function ascensionLevels(ascension: number): readonly number[] | undefined {
	if (!isValidInteger(ascension) || ascension < 0 || ascension >= LEVELS_BY_ASCENSION.length) {
		return undefined;
	}

	return LEVELS_BY_ASCENSION[ascension];
}

/**
 * Validates the editable fields on a saved character copy.
 * Level must belong to the selected ascension stage, while ascension
 * and constellation counts use the supported in-game ranges.
 */
export function validateCharacterCopy(copy: CharacterCopy): CopyValidation<CharacterCopyValidationErrors> {
	const errors: CharacterCopyValidationErrors = {};
	const { level, ascension, constellations } = copy;

	if (!isWithinRange(ascension, 0, 6)) {
		errors.ascension = 'Ascension must be an integer between 0 and 6.';
	}

	const levels = ascensionLevels(ascension);
	if (!isWithinRange(level, 1, 90)) {
		errors.level = 'Level must be an integer between 1 and 90.';
	} else if (levels && !levels.includes(level)) {
		errors.level = `Level ${level} is not available at ascension ${ascension}.`;
	}

	if (!isWithinRange(constellations, 0, 6)) {
		errors.constellations = 'Constellations must be an integer between 0 and 6.';
	}

	return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Validates the editable fields on a saved weapon copy.
 * Four- and five-star weapons can reach ascension 6; lower-rarity
 * weapons can only reach ascension 4.
 */
export function validateWeaponCopy(copy: WeaponCopy): CopyValidation<WeaponCopyValidationErrors> {
	const errors: WeaponCopyValidationErrors = {};
	const { level, ascension, refinement } = copy;
	const maxAscension = copy.copy_of.rarity < 3 ? 4 : 6;

	if (!isWithinRange(ascension, 0, maxAscension)) {
		errors.ascension = `Ascension must be an integer between 0 and ${maxAscension}.`;
	}

	const levels = ascensionLevels(ascension);
	if (!isWithinRange(level, 1, 90)) {
		errors.level = 'Level must be an integer between 1 and 90.';
	} else if (levels && !levels.includes(level)) {
		errors.level = `Level ${level} is not available at ascension ${ascension}.`;
	}

	if (!isWithinRange(refinement, 1, 5)) {
		errors.refinement = 'Refinement must be an integer between 1 and 5.';
	}

	return { valid: Object.keys(errors).length === 0, errors };
}
