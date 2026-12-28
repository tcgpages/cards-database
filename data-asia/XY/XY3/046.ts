import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "エビワラー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "腕を ねじりながら 繰り出す パンチは コンクリートも 粉砕。 ３分 戦うと ひとやすみする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "バレットパンチ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
		{
			name: { ja: "マッハストレート" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564101,
				tcgplayer: 603480,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564101 },
		},
	],
	rarity: "Common",
	dexId: [107],
}

export default card
