import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "コイル" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "マグネボム" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。ウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690625,
				tcgplayer: 608180,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690625,
				tcgplayer: 608180,
			},
		},
	],
	rarity: "Common",
	dexId: [81],
}

export default card
