import { Card } from "../../../interfaces"
import Set from "../SM4A"

const card: Card = {
	set: Set,
	name: { ja: "基本水エネルギー" },
	category: "Energy",
	energyType: "Normal",
	rarity: "Secret Rare",

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 572058 },
		},
	],
}

export default card
