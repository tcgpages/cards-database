import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ゴニョニョ" },
	illustrator: "Takao Unno",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "ふだんは ささやくような なきごえ。 ふあんになると ジェットきと おなじ おんりょうで なきつづける。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "つぶやく" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "さわぐ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン全員に、それぞれ10ダメージ。" },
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
				cardmarket: 698712,
				tcgplayer: 606813,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698712,
				tcgplayer: 606813,
			},
		},
	],
	rarity: "Common",
	dexId: [293],
}

export default card
