import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "グソクムシャ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "鋭く 巨大な ツメで 一閃。 空気や 海水さえ 一刀両断の 腕前。" },
	stage: "Stage1",
	evolveFrom: { ja: "コソクムシ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "そうこう" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "かくごのツメ" },
			damage: "80+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンGX・EX」なら、70ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598118,
				cardmarket: 468574,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [768],
}

export default card
