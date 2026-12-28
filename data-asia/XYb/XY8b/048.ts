import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "キバゴ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Dragon"],

	description: { ja: "キバで 樹木に 傷を つけて 縄張りの 目印にする。 キバは 折れても すぐに 生える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "カットサービス" },
			damage: 20,
			cost: ["Metal"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
		{
			name: { ja: "ドラゴンクロー" },
			damage: 40,
			cost: ["Fighting", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563431,
				tcgplayer: 604063,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563431 },
		},
	],
	rarity: "Common",
	dexId: [610],
}

export default card
