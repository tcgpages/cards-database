import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ベトベトン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ベトベター" },
	level: 49,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ヘドロセル" },
			effect: { ja: "ポケモンチェックのとき、このポケモンが特殊状態から回復しなかったなら、このポケモンのダメージカウンターを2個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "かわったどくそ" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。ウラなら、自分をどくにする。" },
		},
		{
			name: { ja: "あやしいヘドロ" },
			damage: "50+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "自分がどくなら、20ダメージを追加し、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678627,
				tcgplayer: 607078,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678627,
				tcgplayer: 607078,
			},
		},
	],
	rarity: "Rare",
	dexId: [89],
}

export default card
