import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ニョロモ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "おなかの うずまきの むきは ちほうによって ことなる。 どうやら せきどうが かんけい するらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札のポケモンを1枚、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ひれカッター" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670011,
				tcgplayer: 608253,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670011 },
		},
	],
	rarity: "Common",
	dexId: [60],
}

export default card
