import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "コラッタ" },
	illustrator: "sowsow",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "ありふれた ポケモンだが 注意。  鋭い 前歯は 堅い  材木さえ 簡単に へしおる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きずをかじる" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801333,
				tcgplayer: 630244,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [19],
}

export default card
