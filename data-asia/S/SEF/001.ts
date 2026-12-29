import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 220,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "リーフドレイン" },
			damage: 50,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 190,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 523615,
				tcgplayer: 594303,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [3],
}

export default card
