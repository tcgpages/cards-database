import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ベロリンガ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Basic",
	level: 30,

	attacks: [
		{
			name: { ja: "のびるベロ" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン1匹に、弱点・抵抗力に関係なく、10ダメージ。" },
		},
		{
			name: { ja: "はたきおとす" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選び、トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678664,
				tcgplayer: 607028,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678664 },
		},
	],
	rarity: "Common",
	dexId: [108],
}

export default card
