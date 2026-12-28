import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ユレイドル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "あたたかい うみの あさせに いる。 しおが ひくと すなはまに もぐった えものを ほりだして たべる。" },
	stage: "Stage2",
	evolveFrom: { ja: "リリーラ" },
	level: 49,

	attacks: [
		{
			name: { ja: "ドレインドレイン" },
			damage: 30,
			cost: ["Grass"],
			effect: {
				ja: "このワザのダメージで、相手の残りHPがなくなったなら、自分のダメージカウンターをすべてとる。のぞむなら、ダメージを与える前に、相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替えてよい（新しく出てきたポケモンにダメージを与える）。",
			},
		},
		{
			name: { ja: "ようかいえき" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698455,
				tcgplayer: 606892,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698455,
				tcgplayer: 606892,
			},
		},
	],
	rarity: "Rare",
	dexId: [346],
}

export default card
