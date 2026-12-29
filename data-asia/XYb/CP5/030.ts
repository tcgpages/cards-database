import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "マギアナ" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "金属質の 体の マギアナは ５００年前に 人の手によって 生み出された 人造ポケモンだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もてなす" },
			cost: ["Colorless"],
			effect: { ja: "自分のベンチポケモンを1匹選び、HPを「40」回復する。" },
		},
		{
			name: { ja: "プリズムウェーブ" },
			damage: "20×",
			cost: ["Metal"],
			effect: { ja: "相手のベンチポケモンのタイプの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560405,
				tcgplayer: 606037,
			},
		},
	],
	rarity: "None",
	dexId: [801],
}

export default card
