import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "シュバルゴ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "チョボマキから 奪った カラで 体を 覆い ガードしながら ２本の ヤリで 突いてくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "カブルモ" },

	attacks: [
		{
			name: { ja: "つきとおす" },
			damage: 40,
			cost: ["Metal", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 80,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「スラッシュダウン」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567564,
				tcgplayer: 602724,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567564,
				tcgplayer: 602724,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [589],
}

export default card
