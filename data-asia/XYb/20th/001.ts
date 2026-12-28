import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "かえるとび" },
			damage: "40+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
		{
			name: { ja: "ポイズンインパクト" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563032,
				tcgplayer: 605267,
			},
		},
	],
	rarity: "None",
	dexId: [3],
}

export default card
