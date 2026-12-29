import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ハリテヤマ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "マクノシタ" },
	level: 42,

	attacks: [
		{
			name: { ja: "おしだし" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "しんくうづき" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手が抵抗力を持っているなら、このワザのダメージは「120」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676186,
				tcgplayer: 607685,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676186,
				tcgplayer: 607685,
			},
		},
	],
	rarity: "Rare",
	dexId: [297],
}

export default card
