import { Card } from "../../../interfaces"
import Set from "../DPt-EPd"

const card: Card = {
	set: Set,
	name: { ja: "ノコッチ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "しっぽで じめんを ほって めいろのような すあなを つくる。 はねで すこしだけ とべる。" },
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: [],
			effect: { ja: "自分の山札の「たねポケモン」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "とびだす" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン1匹に、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678492 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678492,
				tcgplayer: 609036,
			},
		},
	],
	rarity: "None",
	dexId: [206],
}

export default card
