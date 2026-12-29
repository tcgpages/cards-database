import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ボスゴドラ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "コドラ" },
	level: 53,

	attacks: [
		{
			name: { ja: "なぐりかえす" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "前の相手の番に、自分がワザのダメージを受けていたなら、そのダメージと同じダメージを、相手に与える。" },
		},
		{
			name: { ja: "メタルファング" },
			damage: 40,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の山札を1枚トラッシュしてよい。その場合、自分のダメージカウンターを2個とり、特殊状態をすべて回復させる。" },
		},
		{
			name: { ja: "ヘビーインパクト" },
			damage: 70,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678145,
				tcgplayer: 607180,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678145,
				tcgplayer: 607180,
			},
		},
	],
	rarity: "Rare",
	dexId: [306],
}

export default card
