import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "コノハナ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "森の 奥深くに 生息。 頭の 葉っぱで 笛を 作り 不安に させる 音色を 出す。" },
	stage: "Stage1",
	evolveFrom: { ja: "タネボー" },

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Grass"],
		},
		{
			name: { ja: "ひとばらい" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の手札を見て、その中にあるサポートを1枚、相手の山札にもどして切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598306,
				cardmarket: 469729,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [274],
}

export default card
