import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "クロバットBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 160,
	types: ["Psychic"],
	stage: "BREAK",
	evolveFrom: { ja: "クロバット" },

	attacks: [
		{
			name: { ja: "サイレントバイト" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、相手のバトルポケモンをマヒにしてよい。その場合、このポケモンと、ついているすべてのカードを、自分の山札にもどす。そして山札を切る。" },
		},
	],

	variants: [{ type: "holo" }],
	rarity: "Promo",
	dexId: [169],
}

export default card
