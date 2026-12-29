import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ミツハニー" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],

	description: { ja: "よるに なると 100ぴき ほどの ミツハニーが よりそいあって おおきな かたまりで ねむる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いかりのとっこう" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "自分のベンチにダメカンがのっている「ビークイン」がいるなら、60ダメージを追加し、相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669004,
				tcgplayer: 608801,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669004 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669004 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669004 },
		},
	],
	rarity: "Common",
	dexId: [415],
}

export default card
