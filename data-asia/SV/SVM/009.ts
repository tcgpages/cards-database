import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "タマゲタケ" },
	illustrator: "Saboteri",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "湿った 土地を 好んでいる。 毒の 胞子を 吹き出して 近づく 敵を 追い払う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほうしだま" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801236,
				tcgplayer: 630163,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [590],
}

export default card
