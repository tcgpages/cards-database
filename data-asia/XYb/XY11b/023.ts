import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "フーパ" },
	illustrator: "Yoshinobu Saito",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "6つの リングと6つの 巨大な腕で あらゆるものを 奪うと いわれる。 力を 封じられ 小さな姿に 変えられた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いじげんパンチ" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモンを2匹選び、それぞれに20ダメージ。[ベンチは弱点・抵抗力の計算をしない。]" },
		},
		{
			name: { ja: "シンクホール" },
			damage: 130,
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "次の自分の番、このポケモンは「シンクホール」が使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562582,
				tcgplayer: 603284,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562582,
				tcgplayer: 603284,
			},
		},
	],
	rarity: "Rare",
	dexId: [720],
}

export default card
