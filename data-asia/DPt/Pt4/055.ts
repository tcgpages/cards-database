import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ミノマダム すなちのミノ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ すなちのミノ" },
	level: 45,

	attacks: [
		{
			name: { ja: "ぶらさがる" },
			damage: 30,
			cost: ["Fighting"],
		},
		{
			name: { ja: "ミノずつき" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分の場に「ミノマダム ゴミのミノ」がいるなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676188,
				tcgplayer: 607732,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676188,
				tcgplayer: 607732,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [413],
}

export default card
