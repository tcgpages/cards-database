import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ピジョット" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "うつくしい ハネは ひろげて あいてを いかく するだけでなく マッハ2で そらをとべる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ピジョン" },

	attacks: [
		{
			name: { ja: "むかいかぜ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンのワザに必要なエネルギーは、無2個ぶん多くなる。" },
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668845,
				tcgplayer: 608436,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668845 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668845 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668845 },
		},
	],
	rarity: "Uncommon",
	dexId: [18],
}

export default card
