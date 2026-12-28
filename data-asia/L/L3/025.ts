import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "ころがって いどう するので じめんが でこぼこ だと ショックで ばくはつ してしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マグネボム" },
			damage: "20+",
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。ウラなら、このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668810,
				tcgplayer: 608401,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668810 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668810,
				tcgplayer: 608482,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668810 },
		},
	],
	rarity: "Common",
	dexId: [100],
}

export default card
