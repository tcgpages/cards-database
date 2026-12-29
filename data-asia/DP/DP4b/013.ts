import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "マグマッグ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "ようがんで できた からだを もつ。 たえず うごいていないと からだが ひえて かたまってしまうのだ。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "ひをはく" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "のしかかり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698603,
				tcgplayer: 606866,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698603,
				tcgplayer: 606866,
			},
		},
	],
	rarity: "Common",
	dexId: [218],
}

export default card
