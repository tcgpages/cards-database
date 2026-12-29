import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "イワーク" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "イワークが ちちゅうを ほりすすむと じなりが きこえ じめんが ゆれる。いどうそくどは じそく80キロ。" },
	stage: "Basic",
	level: 22,

	attacks: [
		{
			name: { ja: "ちていいどう" },
			cost: ["Fighting"],
			effect: { ja: "相手のベンチポケモン2匹に、それぞれ10ダメージ。次の自分の番、自分はワザを使えない。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [95],
}

export default card
