import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ダイケンキ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "よろいに 仕込まれた 剣の 一振りで 相手を 倒す。 ひとにらみで 敵を 黙らせる。" },
	stage: "Stage2",
	evolveFrom: { ja: "フタチマル" },

	attacks: [
		{
			name: { ja: "きわみのやいば" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "このワザのダメージで、相手のバトルポケモンの残りHPが「60」以下になったなら、そのポケモンをきぜつさせる。" },
		},
		{
			name: { ja: "ロングスピア" },
			damage: 90,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも30ダメージ。[ベンチは弱点・抵抗力の計算をしない。]" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562635,
				tcgplayer: 603245,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562635 },
		},
	],
	rarity: "Uncommon",
	dexId: [503],
}

export default card
