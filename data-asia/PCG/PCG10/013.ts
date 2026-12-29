import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ワカシャモ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "アチャモ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しぜんかいふく" },
			effect: { ja: "このポケモンに、手札から炎エネルギーをつけたとき、このポケモンの特殊状態は、すべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "とびかかる" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765688,
				tcgplayer: 609252,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765688 },
		},
	],
	rarity: "Uncommon",
	dexId: [256],
}

export default card
