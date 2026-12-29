import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ボルケニオンEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Fire", "Water"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "スチームアップ" },
			effect: {
				ja: "自分の手札から炎エネルギーを1枚選び、トラッシュする。その場合、この番、自分の炎タイプのたねポケモンが使うワザの、相手のバトルポケモンへのダメージは、「＋30」される。この特性は、自分の番に1回使える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ボルカニックヒート" },
			damage: 130,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562630,
				tcgplayer: 603259,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562630 },
		},
	],
	rarity: "Double rare",
	dexId: [721],
}

export default card
