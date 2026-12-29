import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "サーナイト" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "サイコミラージュ" },
			effect: {
				ja: "このポケモンがいるかぎり、自分の超ポケモンについている「基本超エネルギー」は、それぞれ超エネルギー2個ぶんとしてはたらく。この効果は、この特性を持つポケモンが何匹いても、重ならない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "マインドショック" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 569307 },
		},
	],
	rarity: "Secret Rare",
	dexId: [282],
}

export default card
