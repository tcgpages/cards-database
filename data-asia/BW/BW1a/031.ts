import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "モグリュー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "地中を 掘り進む スピードは 時速 ５０キロ以上。 地上を 走る 自動車と いい勝負。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つめとぎ" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使うワザのダメージは「+30」される。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570021,
				tcgplayer: 600799,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570021,
				tcgplayer: 600799,
			},
		},
	],
	rarity: "Common",
	dexId: [529],
}

export default card
