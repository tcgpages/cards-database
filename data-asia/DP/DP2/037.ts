import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ドジョッチ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "ぜんしんが ヌルヌルの たいえきで おおわれているため つかまっても ぬるりと ぬけだすことが できる。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "どろをはく" },
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン全員に、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699031,
				tcgplayer: 605790,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699031,
				tcgplayer: 605790,
			},
		},
	],
	rarity: "Common",
	dexId: [339],
}

export default card
