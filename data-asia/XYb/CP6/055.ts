import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ワンリキー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "全身が 筋肉に なっており 子供ほどの 大きさしかないのに 大人 １００人を 投げ飛ばせる。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "ダブルチョップ" },
			damage: "20×",
			cost: ["Fighting", "Fighting"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562511,
				tcgplayer: 606119,
			},
		},
	],
	rarity: "Common",
	dexId: [66],
}

export default card
