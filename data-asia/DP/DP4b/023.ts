import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "パールル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Water"],

	description: { ja: "いっしょうに １こだけ つくる しんじゅは サイコパワーを ぞうふくする さようが あるという。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "からではさむ" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "たまのかがやき" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698613,
				tcgplayer: 606824,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698613,
				tcgplayer: 606824,
			},
		},
	],
	rarity: "Common",
	dexId: [366],
}

export default card
