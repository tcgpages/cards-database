import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ハピナス" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "ハピナスの 産む タマゴには 幸せが つまっていて ひとくち 食べると だれでも 笑顔になれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラッキー" },

	attacks: [
		{
			name: { ja: "おかえしほう" },
			damage: "10×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のベンチポケモン全員にのっているダメカンの数×10ダメージ。" },
		},
		{
			name: { ja: "とつげきとっしん" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、20ダメージを追加してよい。その場合、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564027,
				tcgplayer: 603549,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564027 },
		},
	],
	rarity: "Uncommon",
	dexId: [242],
}

export default card
