import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ブースター" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "サンダース" },

	attacks: [
		{
			name: { ja: "ほのおでこがす" },
			damage: 20,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をやけどにする。" },
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 70,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784217,
				tcgplayer: 612844,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784217 },
		},
	],
	rarity: "Holo Rare",
	dexId: [136],
}

export default card
