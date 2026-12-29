import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "マッスグマ" },
	illustrator: "Nagomi Nijo",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "抜群の 瞬発力と  するどいツメで 獲物を しとめる。  曲がった 道を 走るのは 下手。" },
	stage: "Stage1",
	evolveFrom: { ja: "ジグザグマ" },

	attacks: [
		{
			name: { ja: "ジェットヘッド" },
			damage: 40,
			cost: ["Colorless"],
		},
		{
			name: { ja: "とつげき" },
			damage: 150,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801342,
				tcgplayer: 630253,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [264],
}

export default card
