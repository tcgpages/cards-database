import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンス" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "光や ショックを 嫌う。 攻撃されると 体が ふくらみ 反撃が 強力に なる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かげむすび" },
			damage: "50×",
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンのにげるためのエネルギーの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564921,
				tcgplayer: 599258,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [202],
}

export default card
