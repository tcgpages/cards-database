import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ニンフィア" },
	illustrator: "MINAMINAMI Take",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "触角を なびかせ 軽やかに 舞う 姿は 優雅だが 技は 鋭く 急所を 狙う。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "しんぴのまもり" },
			effect: { ja: "このポケモンは、相手の「ポケモンex」からワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "マジカルショット" },
			damage: 100,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801292,
				tcgplayer: 630204,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [700],
}

export default card
