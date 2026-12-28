import { Card } from "../../../interfaces"
import Set from "../Bd"

const card: Card = {
	set: Set,
	name: { ja: "ハヤシガメ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "もりで くらす ハヤシガメは じぶんだけが しっている きれいな わきみずの ばしょが あると いう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナエトル" },

	attacks: [
		{
			name: { ja: "はっぱカッター" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
		{
			name: { ja: "ねむりごな" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669877,
				tcgplayer: 609458,
			},
		},
	],
	rarity: "None",
	dexId: [388],
}

export default card
