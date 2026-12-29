import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ヤンヤンマ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",
	level: 22,

	attacks: [
		{
			name: { ja: "ソニックブーム" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "このワザは、相手の弱点・抵抗力に関係なく、ダメージを与える。" },
		},
		{
			name: { ja: "バトンタッチ" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。その場合、自分のエネルギーを好きなだけ選び、新しく出したバトルポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 677531 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 677531,
				tcgplayer: 607469,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [193],
}

export default card
