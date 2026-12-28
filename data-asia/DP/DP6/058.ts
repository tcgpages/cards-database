import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "サナギラス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ヨーギラス" },
	level: 33,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "エナジープロテクター" },
			effect: { ja: "このポケモンがワザによって受けるダメージは、このポケモンのエネルギー×10ダメージぶん、小さくなる。小さくなるダメージは、エネルギー3個ぶんまで。" },
		},
	],

	attacks: [
		{
			name: { ja: "いわくだき" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690617,
				tcgplayer: 608203,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690617,
				tcgplayer: 608203,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [247],
}

export default card
