import { Card } from "../../../interfaces"
import Set from "../DPt-EPp"

const card: Card = {
	set: Set,
	name: { ja: "パルキア" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "パルキアが こきゅうを するたびに くうかんは あんていすると される シンオウの でんせつの ポケモン。" },
	stage: "Basic",
	level: 72,

	attacks: [
		{
			name: { ja: "つなみ" },
			damage: 10,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "みずのはどう" },
			damage: 60,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 678476 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678476,
				tcgplayer: 609058,
			},
		},
	],
	rarity: "None",
	dexId: [484],
}

export default card
