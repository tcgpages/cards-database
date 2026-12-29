import { Card } from "../../../interfaces"
import Set from "../20th"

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
			thirdParty: {
				cardmarket: 563068,
				tcgplayer: 605220,
			},
		},
	],
	rarity: "None",
	dexId: [107],
}

export default card
