import { Card } from "../../../interfaces"
import Set from "../XYD"

const card: Card = {
	set: Set,
	name: { ja: "メガレックウザEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Dragon"],
	stage: "MEGA",
	evolveFrom: { ja: "レックウザEX" },
	suffix: "EX",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）ワイルド" },
			effect: { ja: "このポケモンが、相手の草\n炎\n水\n雷ポケモンから受けるワザのダメージは、「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ガリョウテンセイ" },
			damage: 300,
			cost: ["Fire", "Fire", "Fire", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563706,
				tcgplayer: 605187,
			},
		},
	],
	rarity: "None",
	dexId: [384],
}

export default card
