import { Card } from "../../../interfaces"
import Set from "../DPt-EPd"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "よろこびや いかりと いった かんじょうを なみのかたち として みわける ふしぎなちからを もつ。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "なぐる" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "ワンツーパンチ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678489 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678489,
				tcgplayer: 609033,
			},
		},
	],
	rarity: "None",
	dexId: [447],
}

export default card
