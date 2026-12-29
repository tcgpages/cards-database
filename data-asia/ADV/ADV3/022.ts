import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "レアコイル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "コイル" },

	attacks: [
		{
			name: { ja: "マグネットフォース" },
			damage: "10×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分の場のエネルギーの合計×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784342,
				tcgplayer: 612988,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784342,
				tcgplayer: 612988,
			},
		},
	],
	rarity: "Rare",
	dexId: [82],
}

export default card
