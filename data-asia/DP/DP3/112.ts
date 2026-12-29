import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ダークライLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ダークライ" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ダークシャドー" },
			effect: {
				ja: "自分の悪ポケモンについている「悪の基本エネルギーカード」はすべて、「このカードをつけているポケモンの、バトルポケモンに与えるワザのダメージは、すべて『+10』される。」という効果を持つ。すでに自分の別のポケモンの「ダークシャドー」がはたらいているなら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "えいえんのやみ" },
			damage: 40,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: {
				ja: "相手をねむりにする。ポケモンチェックのとき、このねむりで投げるコインの数は2回になり、すべてオモテが出ないとねむりから回復せず、すべてウラなら、そのポケモンはきぜつする。",
			},
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698895 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698895,
				tcgplayer: 605904,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [491],
}

export default card
