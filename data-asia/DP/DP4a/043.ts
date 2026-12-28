import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "オニスズメ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "ちいさな つばさを いそがしく はばたかせて とぶ。くさむらにいる えものを くちばしで さがしだす。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かぎづめ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698703,
				tcgplayer: 606797,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698703,
				tcgplayer: 606797,
			},
		},
	],
	rarity: "Common",
	dexId: [21],
}

export default card
