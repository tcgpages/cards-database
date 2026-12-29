import { Card } from "../../../interfaces"
import Set from "../SVOD"

const card: Card = {
	set: Set,
	name: { ja: "ダイゴのネンドール" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "古代人の 泥人形から  生まれたらしい。 念力を 使い  空中に 浮いて 移動する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダイゴのヤジロン" },

	attacks: [
		{
			name: { ja: "ぶきみなひかり" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "クレイブラスト" },
			damage: 220,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを、すべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812457,
				tcgplayer: 619275,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [344],
}

export default card
