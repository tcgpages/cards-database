import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ライトニングボム" },
			damage: "100+",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている雷エネルギーを、すべてトラッシュする。その場合、120ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 588125,
				tcgplayer: 596035,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [25],
}

export default card
