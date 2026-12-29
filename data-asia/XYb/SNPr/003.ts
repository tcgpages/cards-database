import { Card } from "../../../interfaces"
import Set from "../SNPr"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],
	stage: "BREAK",
	evolveFrom: { ja: "ライチュウ" },

	attacks: [
		{
			name: { ja: "グランボルト" },
			damage: 170,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563266,
				tcgplayer: 606554,
			},
		},
	],
	rarity: "None",
	dexId: [26],
}

export default card
