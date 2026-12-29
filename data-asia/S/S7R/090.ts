import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "基本雷エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 577427 },
		},
	],
	rarity: "Secret Rare",
}

export default card
