import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "レアコイル" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "コイル" },

	attacks: [
		{
			name: { ja: "スピードボール" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "トライアタック" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668944,
				tcgplayer: 608629,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [82],
}

export default card
