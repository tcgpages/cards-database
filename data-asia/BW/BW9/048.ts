import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ココドラ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "鋼の 体を つくるために 鉄鉱石を 食べている。 ときどき レールも 食べてしまう 困りもの。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アイアンヘッド" },
			damage: "10×",
			cost: ["Metal"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×10ダメージ。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567560,
				tcgplayer: 602707,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567560,
				tcgplayer: 602707,
			},
		},
	],
	rarity: "Common",
	dexId: [304],
}

export default card
