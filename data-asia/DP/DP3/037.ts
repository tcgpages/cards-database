import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "サニーゴ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "みなみの きれいな うみには たくさんの サニーゴが いる。 よごれた うみでは いきられない。" },
	stage: "Basic",
	level: 32,

	attacks: [
		{
			name: { ja: "みんなあつまれ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、それぞれちがうタイプの「たねポケモン」を3枚まで選び、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "ひっかける" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698805,
				tcgplayer: 605901,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698805,
				tcgplayer: 605901,
			},
		},
	],
	rarity: "Common",
	dexId: [222],
}

export default card
