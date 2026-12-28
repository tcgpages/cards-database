import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "モンジャラ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "あおい ツルに おおわれている。 ツルに かくれている かおを みたものは まだ いない。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "つるでさそう" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "くさむすび" },
			damage: "20+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のにげるエネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698664,
				tcgplayer: 606799,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698664,
				tcgplayer: 606799,
			},
		},
	],
	rarity: "Common",
	dexId: [114],
}

export default card
