import { Card } from "../../../interfaces"
import Set from "../DPs-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Basic",
	level: 55,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "やぶれかぶれ" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。おたがいのプレイヤーは、それぞれ、自分の手札をすべて山札にもどし、山札を切る。その後、それぞれの山札から、カードを4枚まで引く。（カードを引くのは自分から。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "だいちのちから" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージを、相手のベンチポケモン全員にも、それぞれ与える。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 690552 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690552 },
		},
	],
	rarity: "None",
	dexId: [487],
}

export default card
