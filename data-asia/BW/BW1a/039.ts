import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ギギアル" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "回転方向を 変える ことで 仲間に 気持ちを 伝えている。 怒るほど 回転が 速くなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ギアル" },

	attacks: [
		{
			name: { ja: "しめつける" },
			damage: 10,
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ギアソーサー" },
			damage: "60×",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570029,
				tcgplayer: 600808,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570029,
				tcgplayer: 600808,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [600],
}

export default card
