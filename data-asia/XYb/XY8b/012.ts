import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "バオッキー" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "興奮すると 頭や 尻尾から 火の粉が 舞いあがって 熱くなる。 なぜか 甘いものが 大好物。" },
	stage: "Stage1",
	evolveFrom: { ja: "バオップ" },

	attacks: [
		{
			name: { ja: "ウォータートス" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから水エネルギーを3枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "ハンドスリング" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の手札の枚数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563395,
				tcgplayer: 604114,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563395 },
		},
	],
	rarity: "Common",
	dexId: [514],
}

export default card
