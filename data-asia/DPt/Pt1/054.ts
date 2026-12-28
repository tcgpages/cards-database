import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ダグトリオ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ディグダ" },
	level: 50,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "おとしあな" },
			effect: { ja: "相手のバトルポケモンがにげるでベンチにもどったとき、そのポケモンにダメージカウンターを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "つきとばす" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "マグニチュード" },
			damage: 70,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "おたがいのベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678641,
				tcgplayer: 607069,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678641,
				tcgplayer: 607069,
			},
		},
	],
	rarity: "Rare",
	dexId: [51],
}

export default card
