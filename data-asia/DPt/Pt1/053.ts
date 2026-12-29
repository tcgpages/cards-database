import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ディグダ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "じめんにもぐる" },
			cost: ["Fighting"],
			effect: { ja: "相手のポケモン1匹に、弱点・抵抗力に関係なく、10ダメージ。" },
		},
		{
			name: { ja: "ころばす" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678640,
				tcgplayer: 607022,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678640,
				tcgplayer: 607022,
			},
		},
	],
	rarity: "Common",
	dexId: [50],
}

export default card
