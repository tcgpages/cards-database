import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },

	attacks: [
		{
			name: { ja: "しゃくねつ" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784216 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784216 },
		},
	],
	rarity: "Holo Rare",
	dexId: [59],
}

export default card
