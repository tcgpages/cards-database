import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ガブリアスCLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ガブリアスC" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "いやしのいぶき" },
			effect: { ja: "自分の番に、このカードを手札から出してポケモンをレベルアップさせたとき、1回使える。自分のSPポケモン全員のダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ドラゴンダイブ" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーを2個トラッシュし、相手のポケモン1匹に、80ダメージ。次の自分の番、自分は「ドラゴンダイブ」を使えない。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 676475 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676475,
				tcgplayer: 608753,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [445],
	suffix: "SP",
}

export default card
