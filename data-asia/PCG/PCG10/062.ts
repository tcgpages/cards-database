import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "クチート" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、「たねポケモン」を1枚選び出し、自分のベンチに出す。その後、その山札を切る。" },
		},
		{
			name: { ja: "ひきちぎる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の手札が5枚以上なら、相手プレイヤーは、その手札が4枚になるまでカードを選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765737 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765737 },
		},
	],
	rarity: "Rare",
	dexId: [303],
}

export default card
