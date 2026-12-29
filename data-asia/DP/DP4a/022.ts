import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ヒンバス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "みすぼらしい すがたで ゆうめい。 せいそくすうは おおいが いっかしょに あつまる しゅうせい。" },
	stage: "Basic",
	level: 4,

	attacks: [
		{
			name: { ja: "はねる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "しんかそくせい" },
			cost: ["Water"],
			effect: { ja: "自分の山札の「進化カード」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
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
				cardmarket: 698682,
				tcgplayer: 606757,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698682,
				tcgplayer: 606757,
			},
		},
	],
	rarity: "Common",
	dexId: [349],
}

export default card
