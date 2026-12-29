import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ウツボット" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "ミツのような かおりの えきたいを くちに ためているが それは なんでも とかす ようかいえきだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ウツドン" },
	level: 40,

	attacks: [
		{
			name: { ja: "やけつくかおり" },
			cost: [],
			effect: {
				ja: "相手をどくとやけどにする。のぞむなら、どくとやけどにする前に、相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替えてよい（新しく出てきたポケモンをどくとやけどにする）。",
			},
		},
		{
			name: { ja: "エナジーようかい" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "次の相手の番の終わりに、このワザを受けた相手のエネルギーを1個トラッシュ。" },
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
				cardmarket: 698447,
				tcgplayer: 606943,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698447,
				tcgplayer: 606943,
			},
		},
	],
	rarity: "Rare",
	dexId: [71],
}

export default card
