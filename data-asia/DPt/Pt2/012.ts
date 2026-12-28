import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ヒトデマン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "コスモドロー" },
			cost: ["Colorless"],
			effect: { ja: "相手の場に「進化ポケモン」がいるなら、自分の山札からカードを3枚引く。" },
		},
		{
			name: { ja: "スピードスター" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "このワザは、相手の弱点・抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678092,
				tcgplayer: 607164,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678092,
				tcgplayer: 607164,
			},
		},
	],
	rarity: "Common",
	dexId: [120],
}

export default card
