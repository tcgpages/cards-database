import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "レディバ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "むれを つくらないと ふあんで うごけなくなるほど おくびょう。 においで きもちを つたえあう。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "ちょうおんぱ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698448,
				tcgplayer: 606909,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698448,
				tcgplayer: 606909,
			},
		},
	],
	rarity: "Common",
	dexId: [165],
}

export default card
