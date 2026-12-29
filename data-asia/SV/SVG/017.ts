import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "ママンボウ" },
	illustrator: "Shinji Kanda",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "傷ついたり 弱った ポケモンを ヒレで 優しく 抱えながら 特殊な 粘膜で 治すのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なみのり" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "アクアスラッシュ" },
			damage: 120,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 744980 },
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [594],
}

export default card
