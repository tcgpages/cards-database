import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ドヒドイデ" },
	illustrator: "chibi",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "猛毒の トゲを 飛ばして 敵を 攻撃。 近づいてきた 相手は 足の ツメで 薙ぎ払うぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒドイデ" },

	attacks: [
		{
			name: { ja: "とげショット" },
			damage: 70,
			cost: ["Psychic", "Psychic"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564722,
				tcgplayer: 596507,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [748],
}

export default card
