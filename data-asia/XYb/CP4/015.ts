import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ブリガロンBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Grass"],
	stage: "BREAK",
	evolveFrom: { ja: "ブリガロン" },

	attacks: [
		{
			name: { ja: "タフハンマー" },
			damage: 160,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。相手のベンチポケモンを1匹選び、そのポケモンにも30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562692,
				tcgplayer: 605512,
			},
		},
	],
	rarity: "None",
	dexId: [652],
}

export default card
