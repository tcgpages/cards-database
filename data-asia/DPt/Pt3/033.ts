import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ミロカロス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒンバス" },
	level: 49,

	attacks: [
		{
			name: { ja: "クリアリング" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "のぞむなら、自分の手札を2枚トラッシュしてよい。その場合、自分のポケモン1匹から、ダメージカウンターを4個とる。" },
		},
		{
			name: { ja: "スケイルブロー" },
			damage: "90-",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、自分の手札の枚数×10ダメージぶん、小さくなる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677572,
				tcgplayer: 607457,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677572,
				tcgplayer: 607457,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [350],
}

export default card
