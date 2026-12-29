import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "アーケオス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "アーケン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "げんしのちから" },
			effect: { ja: "このポケモンがいるかぎり、おたがいのプレイヤーは、手札からポケモンを出して、進化させられない。" },
		},
	],

	attacks: [
		{
			name: { ja: "いわなだれ" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "相手のベンチポケモンを2匹選び、そのポケモンにも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 569308 },
		},
	],
	rarity: "Secret Rare",
	dexId: [567],
}

export default card
