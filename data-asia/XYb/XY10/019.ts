import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ホワイトキュレム" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "強力な 冷凍エネルギーを 体内で 作り出すが 漏れ出した 冷気で 体が 凍っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もえるつらら" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "このポケモンに炎エネルギーがついているなら、相手のベンチポケモンを2匹選び、そのポケモンにも、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ブリザードバーン" },
			damage: 130,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562961,
				tcgplayer: 602903,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562961,
				tcgplayer: 602903,
			},
		},
	],
	rarity: "Rare",
	dexId: [646],
}

export default card
