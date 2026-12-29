import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ニドキング" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],

	description: { ja: "石のように 固い 皮膚と 長く 伸びた 角が 特徴。 角には 毒もあるので 注意。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニドリーノ" },
	level: 48,

	attacks: [
		{
			name: { ja: "じひびき" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "テールスイング" },
			damage: 100,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のベンチのたねポケモン全員にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562499,
				tcgplayer: 606132,
			},
		},
	],
	rarity: "Rare",
	dexId: [34],
}

export default card
