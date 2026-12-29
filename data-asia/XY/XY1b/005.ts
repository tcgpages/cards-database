import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "レディアン" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "夜空に 星が 瞬くとき 輝く 粉を 振りまきながら ひらひらと 飛んでいく。" },
	stage: "Stage1",
	evolveFrom: { ja: "レディバ" },

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "マッハパンチ" },
			damage: 50,
			cost: ["Grass", "Grass"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564432,
				tcgplayer: 603176,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564432,
				tcgplayer: 603176,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [166],
}

export default card
