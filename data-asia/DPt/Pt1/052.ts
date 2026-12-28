import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナ LV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ギラティナ" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "みえざるしょくしゅ" },
			effect: {
				ja: "相手のポケモンは、ワザを使うときに相手プレイヤーが手札を1枚トラッシュしないかぎり、ワザを使えない。自分の場で、すでに別の「みえざるしょくしゅ」がはたらいているなら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ダークロスト" },
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: {
				ja: "相手のポケモン全員に、それぞれ30ダメージ。このワザのダメージで相手のポケモンをきぜつさせたなら、そのポケモンとそのポケモンについているすべてのカードはトラッシュにおかず、相手のロストゾーンにおく。",
			},
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678639 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678639 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [487],
}

export default card
