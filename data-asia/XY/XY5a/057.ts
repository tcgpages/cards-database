import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "バッフロン" },
	illustrator: "Hiroki Asanuma",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "激しい 頭突きを 食らわせても ふさふさの 体毛が ダメージを 吸収して くれるのだ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "そうしょく" },
			effect: { ja: "このポケモンが使うワザの、相手の草ポケモンへのダメージは「+40」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "くつがえす" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563891,
				tcgplayer: 603651,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563891,
				tcgplayer: 603651,
			},
		},
	],
	rarity: "Common",
	dexId: [626],
}

export default card
