import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ヤンヤンマ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "インサイト" },
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、このポケモンのワザに必要なエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ちょくげきだん" },
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、40ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ソニックブーム" },
			damage: 70,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668790,
				tcgplayer: 608382,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668790 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668790 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668790 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [469],
	suffix: "Prime",
}

export default card
