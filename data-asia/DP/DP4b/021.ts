import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "キャモメ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "うみべの だんがいぜっぺきに すを つくる。じょうしょうきりゅうを りようして おおぞらに まいあがる。" },
	stage: "Basic",
	level: 6,

	attacks: [
		{
			name: { ja: "みずきり" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "つばさでうつ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 698611,
				tcgplayer: 606877,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698611,
				tcgplayer: 606877,
			},
		},
	],
	rarity: "Common",
	dexId: [278],
}

export default card
