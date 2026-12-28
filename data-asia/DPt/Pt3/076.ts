import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "バクオング" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ドゴーム" },
	level: 60,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "クリアサラウンド" },
			effect: { ja: "自分の場のポケモン全員の弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "なぐりとばす" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "はかいこうせん" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677627,
				tcgplayer: 607420,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677627,
				tcgplayer: 607420,
			},
		},
	],
	rarity: "Rare",
	dexId: [295],
}

export default card
