import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "グラードンex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "がんせきおとし" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力に関係なく、ダメージを与える。" },
		},
		{
			name: { ja: "マントルクラッシュ" },
			damage: "50+",
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784066 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784066 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [383],
}

export default card
