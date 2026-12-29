import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ジーランス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "深海調査で 発見された 珍しい ポケモン。 １億年の あいだ 姿が 変わっていない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しんかいサーチ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から「ポケモンのどうぐ」を2枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563535,
				tcgplayer: 603969,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563535,
				tcgplayer: 603969,
			},
		},
	],
	rarity: "Common",
	dexId: [369],
}

export default card
