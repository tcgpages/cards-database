import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "タマザラシ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "流氷の 上を コロコロと 転がって 海岸に たどり着く。 泳ぐには 不便な 体型。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっさつころがり" },
			damage: "10+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569086,
				tcgplayer: 601510,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569086 },
		},
	],
	rarity: "Common",
	dexId: [363],
}

export default card
