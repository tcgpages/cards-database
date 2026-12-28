import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "カラミンゴ" },
	illustrator: "kantaro",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "シンクロと呼ばれる 習性により 群れの 全員が 一糸乱れず 一斉に 攻撃してくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はばたく" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "きゅうこうか" },
			damage: 110,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744992,
				tcgplayer: 589035,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [973],
}

export default card
