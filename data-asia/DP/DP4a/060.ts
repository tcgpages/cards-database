import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ドンカラスLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ドンカラス" },
	level: "X",

	attacks: [
		{
			name: { ja: "だましうち" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンの弱点・抵抗力・すべての効果に関係なく、40ダメージ。" },
		},
		{
			name: { ja: "やみのはばたき" },
			damage: 60,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "このワザのダメージで、相手の残りHPがなくなったとき、のぞむなら、自分のトラッシュのカードを1枚、相手プレイヤーに見せてから、手札に加えてよい。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698720,
				tcgplayer: 606763,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698720,
				tcgplayer: 606763,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [430],
}

export default card
