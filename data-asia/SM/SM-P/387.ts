import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "エイパム" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "シッポで いろんなことを していたら 手先は 不器用に なってしまった。 高い 木の上に 巣を 作る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひきぬく" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札を、オモテを見ないで5枚になるまで、トラッシュする。" },
		},
		{
			name: { ja: "テールスマッシュ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598464,
				cardmarket: 471569,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [190],
}

export default card
