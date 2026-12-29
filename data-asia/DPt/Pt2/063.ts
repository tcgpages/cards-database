import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ココドラ" },
	illustrator: "Takao Unno",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],
	stage: "Basic",
	level: 21,

	attacks: [
		{
			name: { ja: "アイアンヘッド" },
			damage: "10×",
			cost: ["Metal"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×10ダメージ。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 678143,
				tcgplayer: 607144,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678143,
				tcgplayer: 607144,
			},
		},
	],
	rarity: "Common",
	dexId: [304],
}

export default card
