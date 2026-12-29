import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "オタチ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "とても しんけいしつな せいかく。 とおくまで みわたせるように しっぽを つかって せのびをする。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "てさぐり" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札のカードを上から2枚見て、どちらか1枚を手札に加える。その後、残りの1枚を、山札の一番下にもどす。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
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
				cardmarket: 698877,
				tcgplayer: 605966,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698877,
				tcgplayer: 605966,
			},
		},
	],
	rarity: "Common",
	dexId: [161],
}

export default card
