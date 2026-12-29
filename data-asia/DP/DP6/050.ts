import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ゴーリキー" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ワンリキー" },
	level: 41,

	attacks: [
		{
			name: { ja: "ワンツーパンチ" },
			damage: "20+",
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "かわらわり" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690609,
				tcgplayer: 608175,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690609,
				tcgplayer: 608175,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [67],
}

export default card
