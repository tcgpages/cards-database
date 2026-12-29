import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ファイヤー" },
	illustrator: "Shinji Kanda",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "羽ばたくと 翼の 炎が 赤く 美しく きらめく 伝説の 鳥ポケモンの １匹。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れっかのつばさ" },
			damage: "20+",
			cost: ["Fire"],
			effect: { ja: "このポケモンにダメカンがのっているなら、70ダメージ追加。このワザのダメージは弱点を計算しない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681834,
				tcgplayer: 594018,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [146],
}

export default card
