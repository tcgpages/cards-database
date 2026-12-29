import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ロズレイドC" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Basic",
	level: 58,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しぜんかいふく" },
			effect: { ja: "このポケモンに、手札からエネルギーをつけるたび、このポケモンの特殊状態をすべて回復させる。" },
		},
	],

	attacks: [
		{
			name: { ja: "マジカルリーフ" },
			damage: "40+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加し、自分のダメージカウンターを2個とる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676470 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676470,
				tcgplayer: 608748,
			},
		},
	],
	rarity: "None",
	dexId: [407],
	suffix: "SP",
}

export default card
