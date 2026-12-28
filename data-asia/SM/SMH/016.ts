import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ヒードラン" },
	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "マグマのように 燃えたぎる 血液が 体を 流れている。 火山の 洞穴に 生息する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ガードプレス" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "ボイラーインパクト" },
			damage: 130,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを、2個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564894,
				tcgplayer: 599231,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [485],
}

export default card
