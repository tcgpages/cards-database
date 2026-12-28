import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ルギアBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],
	stage: "BREAK",
	evolveFrom: { ja: "ルギア" },

	attacks: [
		{
			name: { ja: "はかいのせんこう" },
			damage: 150,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563001 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563001 },
		},
	],
	rarity: "Double rare",
	dexId: [249],
}

export default card
