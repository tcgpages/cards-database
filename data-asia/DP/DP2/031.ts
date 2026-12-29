import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ワニノコ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "はったつした あごを もち なんにでも かみつく しゅうせい。 トレーナーも ちゅういが ひつよう。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "ひかるキバ" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターがのっているなら、10ダメージを追加。" },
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
				cardmarket: 699025,
				tcgplayer: 605766,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699025,
				tcgplayer: 605766,
			},
		},
	],
	rarity: "Common",
	dexId: [158],
}

export default card
