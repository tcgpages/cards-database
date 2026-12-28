import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "キュレム" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "強力な 冷凍エネルギーを 体内で 作り出すが 漏れ出した 冷気で 体が 凍っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げきりん" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
		{
			name: { ja: "こごえるせかい" },
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604802,
				cardmarket: 568204,
			},
		},
	],
	rarity: "None",
	dexId: [646],
}

export default card
