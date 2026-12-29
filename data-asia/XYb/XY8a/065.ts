import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーEX" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "フォトンウェーブ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "サイコバーン" },
			damage: 120,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563383 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563383 },
		},
	],
	rarity: "Secret Rare",
	dexId: [150],
}

export default card
