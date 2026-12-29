import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ノコッチ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "しっぽで じめんを ほって めいろのような すあなを つくる。 はねで すこしだけ とべる。" },
	stage: "Basic",
	level: 21,

	attacks: [
		{
			name: { ja: "へびどり" },
			cost: [],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "かんでひっこむ" },
			damage: 10,
			cost: [],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699083,
				tcgplayer: 605873,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699083,
				tcgplayer: 605873,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [206],
}

export default card
