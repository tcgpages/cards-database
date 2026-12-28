import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "コドラ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "縄張り 争いのため コドラが 鋼の体を ぶつけあうと 文字通り 火花が 飛び散るのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ココドラ" },

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567939 },
		},
	],
	rarity: "None",
	dexId: [305],
}

export default card
