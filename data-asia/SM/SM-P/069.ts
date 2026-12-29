import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "読み取るだけ ではなく 波動を 操る 力を 手に 入れた。 戦いにも 利用 するぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "みきわめ" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。次の相手の番の終わりまで、このポケモンは、相手のポケモンからワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "サブマリンブロー" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598146,
				cardmarket: 468719,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [448],
}

export default card
