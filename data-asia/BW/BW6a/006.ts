import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ミツハニー" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],

	description: { ja: "３匹セットの ポケモン。 眠るとき ミツハニーが １００匹 集まり 大きな 巣をつくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビーミサイル" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "このポケモンと、ついているすべてのカードを、自分の山札にもどす。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568542,
				tcgplayer: 601551,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568542,
				tcgplayer: 601551,
			},
		},
	],
	rarity: "Common",
	dexId: [415],
}

export default card
