import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ワカシャモ" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "戦いに なると 体内の 炎が 激しく 燃え上がる。 キックは 破壊力 抜群だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "アチャモ" },

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "ヒートビーク" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568716 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [256],
}

export default card
